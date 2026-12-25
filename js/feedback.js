// İletişim: tek seçimlik ifade (Worker sayacı) ve mesaj formu (Web3Forms → e-posta).
import { FEEDBACK } from "./config.js";
import { t, onLangChange } from "./i18n.js";
import { sendReaction } from "./stats.js";

const REACTION_KEY = "ifs-reaction"; // tarayıcı başına bir ifade
const ENDPOINT = "https://api.web3forms.com/submit";

function readReaction() {
	try { return localStorage.getItem(REACTION_KEY); } catch { return null; }
}

function storeReaction(value) {
	try { localStorage.setItem(REACTION_KEY, value); } catch { /* özel pencere vb. */ }
}

// Durum satırı: metin yerine anahtar tutulur, dil değişince yeniden yazılır
function statusLine(el) {
	let key = null;
	const render = () => { el.textContent = key ? t(key) : ""; };
	onLangChange(render);
	return (next) => { key = next; render(); };
}

function initReactions() {
	const buttons = [...document.querySelectorAll("[data-reaction]")];
	const setStatus = statusLine(document.getElementById("reaction-status"));

	const lock = (value) => buttons.forEach((b) => {
		b.disabled = value !== null;
		b.setAttribute("aria-pressed", String(b.dataset.reaction === value));
	});

	const previous = readReaction();
	if (previous) {
		lock(previous);
		setStatus("feedback.thanks");
	}

	buttons.forEach((button) => button.addEventListener("click", async () => {
		const value = button.dataset.reaction;
		lock(value);
		try {
			await sendReaction(value);
			storeReaction(value);
			setStatus("feedback.thanks");
		} catch (err) {
			console.warn("İfade gönderilemedi:", err.message);
			lock(null);
			setStatus("feedback.reactError");
		}
	}));
}

function initForm() {
	const form = document.getElementById("message-form");
	if (!FEEDBACK.accessKey) return;
	form.hidden = false;

	const setStatus = statusLine(form.querySelector("[data-status]"));
	const submit = form.querySelector('[type="submit"]');

	form.addEventListener("submit", async (event) => {
		event.preventDefault();
		const data = new FormData(form);
		const message = data.get("message").trim();
		if (!message) {
			setStatus("note.empty");
			return;
		}
		const isPublic = data.get("visibility") === "public";

		submit.disabled = true;
		setStatus("feedback.sending");
		try {
			const res = await fetch(ENDPOINT, {
				method: "POST",
				headers: { "Content-Type": "application/json", Accept: "application/json" },
				body: JSON.stringify({
					access_key: FEEDBACK.accessKey,
					from_name: "I Fall Suddenly",
					botcheck: data.has("botcheck"),
					// Konu satırı özel mi yayınlanabilir mi gösterir
					subject: `I Fall Suddenly: ${isPublic ? "SİTE mesajı (yayınlanabilir)" : "ÖZEL mesaj"}`,
					message,
					nick: data.get("nick").trim() || "-",
				}),
			});
			const out = await res.json();
			if (!res.ok || !out.success) throw new Error(out.message || `HTTP ${res.status}`);
			form.reset();
			setStatus("feedback.sent");
		} catch (err) {
			console.warn("Mesaj gönderilemedi:", err.message);
			setStatus("feedback.error");
		} finally {
			submit.disabled = false;
		}
	});
}

export function initFeedback() {
	initReactions();
	initForm();
}
