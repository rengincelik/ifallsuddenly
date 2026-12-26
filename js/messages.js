// Ana sayfadaki dönen mesaj kutusu. Yalnızca Worker'ın /admin sayfasından onaylanan mesajlar gelir.
import { STATS } from "./config.js";
import { t, onLangChange } from "./i18n.js";

const INTERVAL = 5000;

export async function initMessages() {
	let items;
	try {
		const res = await fetch(`${STATS.workerUrl}/messages`, { cache: "no-store" });
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		items = (await res.json()).filter((m) => typeof m?.text === "string" && m.text.trim());
	} catch (err) {
		console.warn("Mesajlar alınamadı:", err.message);
		return;
	}
	if (!items.length) return;
	const single = items.length === 1; // tek mesajda ok, nokta ve dönüş yok

	const box = document.getElementById("messages");
	const card = document.getElementById("message-card");
	const dots = document.getElementById("message-dots");
	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	let index = 0;
	let timer = null;
	let stopped = reduceMotion || single; // noktaya tıklayınca otomatik dönüş durur

	// Tüm mesajlar üst üste durur: kutu en uzun mesaja göre boyanır, sayfa her geçişte oynamaz
	const slides = items.map((item) => {
		const figure = document.createElement("figure");
		const quote = document.createElement("blockquote");
		quote.textContent = item.text;
		const caption = document.createElement("figcaption");
		caption.className = "muted";
		caption.textContent = item.nick ? `— ${item.nick}` : "";
		figure.append(quote, caption);
		card.appendChild(figure);
		return figure;
	});

	// Elle geçiş (ok ya da nokta) otomatik dönüşü durdurur
	function go(i) {
		stopped = true;
		pause();
		show((i + items.length) % items.length);
	}

	const buttons = items.map((_, i) => {
		const b = document.createElement("button");
		b.type = "button";
		b.addEventListener("click", () => go(i));
		dots.appendChild(b);
		return b;
	});

	box.querySelectorAll("[data-message-step]").forEach((b) => {
		b.addEventListener("click", () => go(index + Number(b.dataset.messageStep)));
	});

	function show(i) {
		index = i;
		slides.forEach((f, n) => f.classList.toggle("is-active", n === i));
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

	dots.hidden = single;
	box.querySelectorAll("[data-message-step]").forEach((b) => { b.hidden = single; });

	show(0);
	label();
	box.hidden = false;
	play();
}
