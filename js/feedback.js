// Geri bildirim: 👍/👎 oyu (Worker) ve özel mesaj (Web3Forms → e-posta).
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

function initForm() {
	const form = document.getElementById("feedback-form");
	if (!FEEDBACK.accessKey) return;
	form.hidden = false;

	const setStatus = statusLine(document.getElementById("feedback-status"));
	const submit = form.querySelector('[type="submit"]');

	form.addEventListener("submit", async (event) => {
		event.preventDefault();
		const data = new FormData(form);
		const tags = data.getAll("tag").join(", ");
		const message = data.get("message").trim();
		if (!tags && !message) {
			setStatus("feedback.empty");
			return;
		}

		const email = data.get("email").trim();
		const body = {
			access_key: FEEDBACK.accessKey,
			subject: "I Fall Suddenly: yeni geri bildirim",
			from_name: "I Fall Suddenly",
			message: message || "-",
			etiketler: tags || "-",
			nick: data.get("nick").trim() || "-",
			yayinlanabilir: data.has("publish") ? "evet" : "hayır",
			botcheck: data.has("botcheck"),
		};
		if (email) body.email = email; // cevap adresi olarak kullanılır

		submit.disabled = true;
		setStatus("feedback.sending");
		try {
			const res = await fetch(ENDPOINT, {
				method: "POST",
				headers: { "Content-Type": "application/json", Accept: "application/json" },
				body: JSON.stringify(body),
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
	initVote();
	initForm();
}
