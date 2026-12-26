
// Sayaç Worker'ı (Cloudflare Workers + D1).
// views, test ve ifade sayaçlarını, bir de "Herkes" seçilen mesajları saklar.
//
// GET  /tally            → { views, tests, byTest }
// POST /tally/view       → views +1
// POST /tally/test/<id>  → test_<id> +1
// POST /tally/reaction/<id> → reaction_<id> +1
// GET  /messages          → onaylı mesajlar
// POST /messages          → onay bekleyen mesaj ekler
// GET  /admin             → onay sayfası (ADMIN_KEY secret'ı ile)
//
// IP, ziyaretçi kimliği, cevap veya dil D1 veritabanına kaydedilmez.
// Origin kontrolü bir güvenlik duvarı değil, temel bir CORS filtresidir.

const TEST_IDS = ["sns", "ess"];
const REACTION_IDS = ["up", "down", "simple", "clear", "cluttered", "long"];

function json(body, status, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

async function totals(db, incrementName) {
  const statements = [];

  if (incrementName) {
    statements.push(
      db
        .prepare(
          "INSERT INTO counters (name, n) VALUES (?1, 1) ON CONFLICT(name) DO UPDATE SET n = n + 1"
        )
        .bind(incrementName)
    );
  }

  statements.push(db.prepare("SELECT name, n FROM counters"));

  const results = await db.batch(statements);
  const rows = results[results.length - 1].results;

  const out = { views: 0, tests: 0, byTest: {} };

  for (const id of TEST_IDS) {
    out.byTest[id] = 0;
  }

  for (const { name, n } of rows) {
    if (name === "views") {
      out.views = n;
    } else if (
      name.startsWith("test_") &&
      Object.hasOwn(out.byTest, name.slice(5))
    ) {
      out.byTest[name.slice(5)] = n;
      out.tests += n;
    }
  }

  return out;
}

import { handleAdmin } from "./admin.js";

async function addMessage(request, db) {
  let data;
  try {
    data = await request.json();
  } catch {
    return [{ error: "bad request" }, 400];
  }
  const text = typeof data?.message === "string" ? data.message.trim() : "";
  const nick = typeof data?.nick === "string" ? data.nick.trim() : "";
  if (!text || text.length > 300 || nick.length > 30) {
    return [{ error: "bad request" }, 400];
  }
  // Onay kuyruğu sınırsız büyümesin
  const pending = await db
    .prepare("SELECT COUNT(*) AS n FROM messages WHERE approved = 0")
    .first("n");
  if (pending >= 200) {
    return [{ error: "queue full" }, 503];
  }
  await db
    .prepare("INSERT INTO messages (text, nick) VALUES (?1, ?2)")
    .bind(text, nick)
    .run();
  return [{ success: true }, 201];
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");

    const allowed = (env.ALLOWED_ORIGINS || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    // Onay sayfası Worker'ın kendi adresinde çalışır, CORS gerekmez
    if (url.pathname === "/admin" || url.pathname.startsWith("/admin/")) {
      try {
        return await handleAdmin(request, env, url);
      } catch (err) {
        console.error(err);
        return json({ error: "server error" }, 500);
      }
    }

    const originOk = origin !== null && allowed.includes(origin);

    const cors = {
      Vary: "Origin",
      ...(originOk ? { "Access-Control-Allow-Origin": origin } : {}),
    };

    if (request.method === "OPTIONS") {
      if (!originOk) {
        return new Response(null, { status: 403 });
      }

      return new Response(null, {
        status: 204,
        headers: {
          ...cors,
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
        },
      });
    }

    const path = url.pathname.replace(/\/+$/, "");

    try {
      if (request.method === "GET" && path === "/tally") {
        return json(await totals(env.DB), 200, cors);
      }

      if (path === "/messages" && request.method === "GET") {
        const { results } = await env.DB
          .prepare("SELECT text, nick FROM messages WHERE approved = 1 ORDER BY id DESC LIMIT 20")
          .all();
        return json(results, 200, cors);
      }

      if (path === "/messages" && request.method === "POST") {
        if (!originOk) {
          return json({ error: "forbidden" }, 403, cors);
        }
        if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("Content-Type") || "")) {
          return json({ error: "unsupported media type" }, 415, cors);
        }
        const { success } = await env.TALLY_LIMITER.limit({
          key: request.headers.get("CF-Connecting-IP") || "unknown",
        });
        if (!success) {
          return json({ error: "rate limit exceeded" }, 429, { ...cors, "Retry-After": "60" });
        }
        const [body, status] = await addMessage(request, env.DB);
        return json(body, status, cors);
      }

      if (request.method === "POST" && path.startsWith("/tally/")) {
        const rest = path.slice("/tally/".length);

        let counter = null;

        if (rest === "view") {
          counter = "views";
        } else if (
          rest.startsWith("test/") &&
          TEST_IDS.includes(rest.slice("test/".length))
        ) {
          counter = `test_${rest.slice("test/".length)}`;
        } else if (
          rest.startsWith("reaction/") &&
          REACTION_IDS.includes(rest.slice("reaction/".length))
        ) {
          counter = `reaction_${rest.slice("reaction/".length)}`;
        }

        if (!counter) {
          return json({ error: "not found" }, 404, cors);
        }

        if (!originOk) {
          return json({ error: "forbidden" }, 403, cors);
        }

        if (
          !/^application\/json(?:\s*;|$)/i.test(
            request.headers.get("Content-Type") || ""
          )
        ) {
          return json({ error: "unsupported media type" }, 415, cors);
        }

        const { success } = await env.TALLY_LIMITER.limit({
          key: request.headers.get("CF-Connecting-IP") || "unknown",
        });

        if (!success) {
          return json(
            { error: "rate limit exceeded" },
            429,
            { ...cors, "Retry-After": "60" }
          );
        }

        return json(await totals(env.DB, counter), 200, cors);
      }

      return json({ error: "not found" }, 404, cors);
    } catch (err) {
      console.error(err);
      return json({ error: "server error" }, 500, cors);
    }
  },
}