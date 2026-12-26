// Mesaj onay sayfası. Şifre `ADMIN_KEY` secret'ında durur:  npx wrangler secret put ADMIN_KEY
//   GET  /admin                                  → sayfa
//   GET  /admin/messages                         → tüm mesajlar
//   GET  /admin/counters                         → ifade, görüntülenme ve test sayıları
//   POST /admin/messages/<id>/approve|hide|delete

const PAGE = `<!doctype html>
<html lang="tr">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Mesaj onayı</title>
<style>
  :root { color-scheme: light dark; }
  body { font: 16px/1.5 system-ui, sans-serif; max-width: 36rem; margin: 2rem auto; padding: 0 1rem; }
  input, button { font: inherit; padding: .5rem .8rem; }
  article { border: 1px solid #8886; border-radius: 10px; padding: .8rem; margin: .8rem 0; overflow-wrap: anywhere; }
  article p { margin: 0 0 .5rem; white-space: pre-wrap; }
  small { display: block; margin-bottom: .5rem; opacity: .7; }
  button { margin-right: .5rem; }
  table { border-collapse: collapse; width: 100%; }
  td { border-bottom: 1px solid #8886; padding: .3rem 0; }
  td + td { text-align: right; }
</style>
<h1>Mesaj onayı</h1>
<form id="login">
  <input type="password" id="key" autocomplete="current-password" placeholder="Şifre" required>
  <button>Aç</button>
</form>
<p id="status"></p>
<section id="stats" hidden>
  <h2>Sayılar</h2>
  <table id="counts"></table>
  <h2>Mesajlar</h2>
</section>
<div id="list"></div>
<script>
const $ = (id) => document.getElementById(id);
let key = "";

const LABELS = {
  reaction_up: "👍 Faydalı", reaction_down: "👎 Faydasız", reaction_simple: "✨ Sade",
  reaction_clear: "💡 Anlaşılır", reaction_cluttered: "🌀 Karışık", reaction_long: "📜 Uzun",
  views: "Görüntülenme", test_sns: "Tamamlanan SNS testi", test_ess: "Tamamlanan ESS testi",
};

async function api(path, method = "GET") {
  const res = await fetch("/admin" + path, { method, headers: { Authorization: "Bearer " + key } });
  if (!res.ok) throw new Error(res.status === 401 ? "Şifre yanlış" : "Hata " + res.status);
  return res.json();
}

function el(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

async function loadCounts() {
  const counts = await api("/counters");
  $("counts").replaceChildren(...Object.entries(LABELS).map(([name, label]) => {
    const row = document.createElement("tr");
    row.append(el("td", label), el("td", String(counts[name] ?? 0)));
    return row;
  }));
  $("stats").hidden = false;
}

async function load() {
  await loadCounts();
  const items = await api("/messages");
  $("status").textContent = items.length ? "" : "Mesaj yok.";
  $("list").replaceChildren(...items.map((m) => {
    const card = document.createElement("article");
    card.append(el("p", m.text), el("small", (m.nick || "isimsiz") + " · " + m.created + " · " + (m.approved ? "SİTEDE" : "onay bekliyor")));
    for (const [action, label] of [[m.approved ? "hide" : "approve", m.approved ? "Yayından kaldır" : "Onayla"], ["delete", "Sil"]]) {
      const b = el("button", label);
      b.onclick = () => {
        if (action === "delete" && !confirm("Silinsin mi?")) return;
        api("/messages/" + m.id + "/" + action, "POST").then(load).catch(fail);
      };
      card.append(b);
    }
    return card;
  }));
}

function fail(err) { $("status").textContent = err.message; }

$("login").onsubmit = (e) => {
  e.preventDefault();
  key = $("key").value;
  load().catch(fail);
};
</script>
</html>`;

const ACTIONS = {
  approve: "UPDATE messages SET approved = 1 WHERE id = ?1",
  hide: "UPDATE messages SET approved = 0 WHERE id = ?1",
  delete: "DELETE FROM messages WHERE id = ?1",
};

const reply = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Uzunluktan bağımsız karşılaştırma: iki tarafın özetleri karşılaştırılır
async function sameKey(a, b) {
  const [x, y] = await Promise.all(
    [a, b].map(async (s) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))))
  );
  return x.reduce((diff, v, i) => diff | (v ^ y[i]), 0) === 0;
}

export async function handleAdmin(request, env, url) {
  const path = url.pathname.replace(/\/+$/, "");

  if (request.method === "GET" && path === "/admin") {
    return new Response(PAGE, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Content-Security-Policy":
          "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; form-action 'none'",
      },
    });
  }

  // Şifre deneme sayısı sınırlı
  const { success } = await env.TALLY_LIMITER.limit({
    key: "admin:" + (request.headers.get("CF-Connecting-IP") || "unknown"),
  });
  if (!success) return reply({ error: "rate limit exceeded" }, 429);

  const given = (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
  if (!env.ADMIN_KEY || !(await sameKey(given, env.ADMIN_KEY))) {
    return reply({ error: "unauthorized" }, 401);
  }

  if (request.method === "GET" && path === "/admin/messages") {
    const { results } = await env.DB
      .prepare("SELECT id, text, nick, approved, created FROM messages ORDER BY approved, id DESC LIMIT 300")
      .all();
    return reply(results);
  }

  if (request.method === "GET" && path === "/admin/counters") {
    const { results } = await env.DB.prepare("SELECT name, n FROM counters").all();
    return reply(Object.fromEntries(results.map((r) => [r.name, r.n])));
  }

  const match = path.match(/^\/admin\/messages\/(\d+)\/(approve|hide|delete)$/);
  if (request.method === "POST" && match) {
    await env.DB.prepare(ACTIONS[match[2]]).bind(Number(match[1])).run();
    return reply({ success: true });
  }

  return reply({ error: "not found" }, 404);
}
