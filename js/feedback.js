// Geri bildirim: 👍/👎 oyu (Worker), sayfa yorumu ve mesaj formu (Web3Forms → e-posta).
import { FEEDBACK } from "./config.js";
import { t, onLangChange } from "./i18n.js";
import { sendVote } from "./stats.js";

const VOTE_KEY = "ifs-vote"; // tarayıcı başına bir oy
const ENDPOINT = "https://api.web3forms.com/submit";

function readVote() {
	try { return localStorage.getItem(VOTE_KEY); } catch { return null; }
}

function storeVote(value) {
	try { localStorage.setItem(VOTE_KEY, value); } catch { /* özel pencere vb. */ }
}

// Durum satırı: metin yerine anahtar tutulur, dil değişince yeniden yazılır
function statusLine(el) {
	let key = null;
	const render = () => { el.textContent = key ? t(key) : ""; };
	onLangChange(render);
	return (next) => { key = next; render(); };
}

function initVote() {
	const buttons = [...document.querySelectorAll("[data-vote]")];
	const setStatus = statusLine(document.getElementById("vote-status"));

	const lock = (value) => buttons.forEach((b) => {
		b.disabled = value !== null;
		b.setAttribute("aria-pressed", String(b.dataset.vote === value));
	});

	const previous = readVote();
	if (previous) {
		lock(previous);
		setStatus("feedback.thanks");
	}

	buttons.forEach((button) => button.addEventListener("click", async () => {
		const value = button.dataset.vote;
		lock(value);
		try {
			await sendVote(value);
			storeVote(value);
			setStatus("feedback.thanks");
		} catch (err) {
			console.warn("Oy gönderilemedi:", err.message);
			lock(null);
			setStatus("feedback.voteError");
		}
	}));
}

// İki formun ortak gönderimi. build(data) null dönerse gönderilmez.
function initForm(id, emptyKey, build) {
	const form = document.getElementById(id);
	if (!FEEDBACK.accessKey) return;
	form.hidden = false;

	const setStatus = statusLine(form.querySelector("[data-status]"));
	const submit = form.querySelector('[type="submit"]');

	form.addEventListener("submit", async (event) => {
		event.preventDefault();
		const data = new FormData(form);
		const fields = build(data);
		if (!fields) {
			setStatus(emptyKey);
			return;
		}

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
					...fields,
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

// Sayfa hakkında geri bildirim (her zaman özel)
const pageFeedback = (data) => {
	const tags = data.getAll("tag").join(", ");
	const message = data.get("message").trim();
	if (!tags && !message) return null;
	return {
		subject: "I Fall Suddenly: sayfa geri bildirimi",
		message: message || "-",
		etiketler: tags || "-",
	};
};

// Mesaj: konu satırı özel mi yayınlanabilir mi gösterir
const note = (data) => {
	const message = data.get("message").trim();
	if (!message) return null;
	const isPublic = data.get("visibility") === "public";
	return {
		subject: `I Fall Suddenly: ${isPublic ? "SİTE mesajı (yayınlanabilir)" : "ÖZEL mesaj"}`,
		message,
		nick: data.get("nick").trim() || "-",
	};
};

export function initFeedback() {
	initVote();
	initForm("feedback-form", "feedback.empty", pageFeedback);
	initForm("message-form", "note.empty", note);
}
