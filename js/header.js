// Header aşağı kaydırınca saklanır, biraz yukarı kaydırınca geri gelir.
const DELTA = 8; // bundan küçük titremeler yok sayılır

export function initHeader() {
	const header = document.querySelector(".site-header");
	let last = window.scrollY;

	window.addEventListener("scroll", () => {
		const y = Math.max(0, window.scrollY); // iOS yaylanması eksiye düşebilir
		if (y <= header.offsetHeight) {
			header.classList.remove("is-hidden");
		} else if (Math.abs(y - last) < DELTA) {
			return; // last güncellenmez: yavaş kaydırma birikir
		} else {
			header.classList.toggle("is-hidden", y > last);
		}
		last = y;
	}, { passive: true });
}
