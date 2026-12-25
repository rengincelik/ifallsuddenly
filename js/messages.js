// Ana sayfadaki dönen mesaj kutusu. Mesajlar data/messages.json'dan elle yönetilir:
//   [ { "text": "Mesaj", "nick": "isteğe bağlı" }, ... ]
import { t, onLangChange } from "./i18n.js";

const INTERVAL = 5000;
const MIN_COUNT = 3; // daha azında aynı mesaj dönüp durur, kutu gizli kalır

export async function initMessages() {
	let items;
	try {
		const res = await fetch("data/messages.json", { cache: "no-cache" });
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		items = (await res.json()).filter((m) => typeof m?.text === "string" && m.text.trim());
	} catch (err) {
		console.warn("Mesajlar alınamadı:", err.message);
		return;
	}
	if (items.length < MIN_COUNT) return;

	const box = document.getElementById("messages");
	const text = document.getElementById("message-text");
	const nick = document.getElementById("message-nick");
	const dots = document.getElementById("message-dots");
	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	let index = 0;
	let timer = null;
	let stopped = reduceMotion; // noktaya tıklayınca otomatik dönüş durur

	const buttons = items.map((_, i) => {
		const b = document.createElement("button");
		b.type = "button";
		b.addEventListener("click", () => {
			stopped = true;
			pause();
			show(i);
		});
		dots.appendChild(b);
		return b;
	});

	function show(i) {
		index = i;
		text.textContent = items[i].text;
		nick.textContent = items[i].nick ? `— ${items[i].nick}` : "";
		buttons.forEach((b, n) => b.setAttribute("aria-current", String(n === i)));
	}

	function label() {
		buttons.forEach((b, i) => b.setAttribute("aria-label", `${t("messages.title")} ${i + 1}`));
	}

	function pause() {
		clearInterval(timer);
		timer = null;
	}

	function play() {
		if (stopped || timer) return;
		timer = setInterval(() => show((index + 1) % items.length), INTERVAL);
	}

	box.addEventListener("pointerenter", pause);
	box.addEventListener("pointerleave", play);
	box.addEventListener("focusin", pause);
	box.addEventListener("focusout", play);
	onLangChange(label);

	show(0);
	label();
	box.hidden = false;
	play();
}
