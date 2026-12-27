// Kaynak (alıntı) destekli metin.
//   [@anahtar]  → üst simge numara (sayfa içi link). Numara, kutu içindeki ilk geçiş sırasına göre verilir.
//   "## Başlık" → (sadece liste modunda) h3 başlık
// Kaynak listesi kutunun altındaki [data-refs] alanına yazılır. Her kutu (data-rich-block) kendi numaralarını tutar.
//
// HTML:
//   [data-rich-block="id"]          kutu (scroll-box)
//     [data-i18n-rich="anahtar"]    tek metin (dil dosyasında string)
//     [data-i18n-rich-list="anahtar"]  paragraf listesi (dil dosyasında dizi)
//     [data-i18n-rich-cards="anahtar"] açılır kartlar (dil dosyasında [{ title, body: [] }])
//     [data-i18n-rich-map="anahtar"]  dairesel şema ({ nodes: [{id,title}], cards: [{node,title,body}] })
//     [data-refs]                   kaynak listesi alanı
import { REFERENCES } from "./references.js";
import { t, get, onLangChange } from "./i18n.js";

const TOKEN = /\[@([\w-]+)\]/g;
const SAFE_URL = /^https?:\/\//i;

export function appendRich(el, text, cited, blockId) {
  let last = 0;
  for (const m of String(text).matchAll(TOKEN)) {
    if (m.index > last) el.append(text.slice(last, m.index));

    const key = m[1];
    if (!REFERENCES[key]) {
      console.warn(`Tanımsız kaynak: ${key} (js/references.js içine ekle)`);
      el.append(m[0]);
    } else {
      if (!cited.has(key)) cited.set(key, cited.size + 1);
      const n = cited.get(key);

      const sup = document.createElement("sup");
      const a = document.createElement("a");
      a.className = "cite";
      a.href = `#ref-${blockId}-${n}`;
      a.textContent = String(n);
      a.setAttribute("aria-label", t("refs.cite", { n }));
      sup.appendChild(a);
      el.appendChild(sup);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) el.append(text.slice(last));
}
const NO_MOTION = "(prefers-reduced-motion: reduce)";

// Başlık şeridi: kutudaki "## " başlıklarına atlayan, kutunun içinde yapışık butonlar
function buildToc(block, headings) {
	block.querySelector(":scope > .toc")?.remove();
	if (headings.length < 2) return; // başlığı olmayan kutuda (Hakkımda) şerit çizilmez

	const toc = document.createElement("div");
	toc.className = "toc";
	toc.setAttribute("role", "group");
	toc.setAttribute("aria-label", t("narcolepsy.tocLabel"));

	for (const { node, label } of headings) {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "toc-btn";
		btn.textContent = label;
		btn.addEventListener("click", () => scrollToHeading(block, toc, node));
		toc.appendChild(btn);
	}
	block.prepend(toc);
}

function scrollToHeading(block, toc, node) {
	const reduce = window.matchMedia(NO_MOTION).matches;
	// Yapışık şerit başlığı örteceği için yüksekliği çıkarılır
	const top =
		node.getBoundingClientRect().top - block.getBoundingClientRect().top +
		block.scrollTop - toc.offsetHeight - 8;
	block.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
}
export function renderRefs(block, blockId, cited) {
  const box = block.querySelector("[data-refs]");
  if (!box) return;

  if (!cited.size) {
    box.replaceChildren();
    box.hidden = true;
    return;
  }

  const title = document.createElement("h3");
  title.className = "refs-title";
  title.textContent = t("refs.title");

  const ol = document.createElement("ol");
  let n = 0;
  for (const key of cited.keys()) {
    n += 1; // Map ekleme sırasını korur, numara = sıra
    const ref = REFERENCES[key];
    const li = document.createElement("li");
    li.id = `ref-${blockId}-${n}`;

    if (ref.url && SAFE_URL.test(ref.url)) {
      const a = document.createElement("a");
      a.href = ref.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = ref.text;
      li.appendChild(a);
    } else {
      li.textContent = ref.text;
    }
    ol.appendChild(li);
  }

  box.replaceChildren(title, ol);
  box.hidden = false;
}

// Dairesel şema: ortada "hub", çevresinde düğmeler; seçilen düğümün kartları altta görünür.
// Bütün paneller baştan yazılır (gizli), böylece kaynak numaraları sabit kalır.
function renderMap(el, data, cited, blockId) {
	const nodes = Array.isArray(data?.nodes) ? data.nodes : [];
	const cards = Array.isArray(data?.cards) ? data.cards : [];
	const ring = document.createElement("div");
	ring.className = "orexin-ring";
	const panels = document.createElement("div");
	const around = nodes.filter((n) => n.id !== "hub");
	const buttons = [];

	const show = (id) => {
		el.dataset.selected = id; // dil değişince seçim korunur
		for (const b of buttons) b.setAttribute("aria-expanded", String(b.dataset.node === id));
		for (const p of panels.children) p.hidden = p.dataset.node !== id;
	};

	for (const node of nodes) {
		const button = document.createElement("button");
		button.type = "button";
		button.dataset.node = node.id;
		button.setAttribute("aria-controls", `orexin-${node.id}`);
		button.style.setProperty("--i", buttons.length); // nabız sırası
		button.addEventListener("click", () => {
			el.dataset.touched = "1"; // ilk dokunuştan sonra nabız bir daha oynamaz
			ring.classList.remove("is-inviting");
			show(el.dataset.selected === node.id ? "" : node.id);
		});

		if (node.id === "hub") {
			button.className = "orexin-hub";
			button.textContent = node.title;
		} else {
			const angle = (around.indexOf(node) / around.length) * 2 * Math.PI;
			button.className = "orexin-item";
			button.style.left = `${50 + 37 * Math.sin(angle)}%`;
			button.style.top = `${50 - 39 * Math.cos(angle)}%`;
			const img = document.createElement("img");
			img.src = `assets/beyond/${node.id}.png`;
			img.alt = "";
			button.append(img, node.title);
		}
		buttons.push(button);
		ring.appendChild(button);

		const panel = document.createElement("div");
		panel.className = "orexin-panel";
		panel.id = `orexin-${node.id}`;
		panel.dataset.node = node.id;
		for (const card of cards.filter((c) => c.node === node.id)) {
			const h = document.createElement("h3");
			h.textContent = card.title;
			panel.appendChild(h);
			for (const text of card.body) {
				const p = document.createElement("p");
				appendRich(p, text, cited, blockId);
				panel.appendChild(p);
			}
		}
		panels.appendChild(panel);
	}

	el.replaceChildren(ring, panels);
	show(el.dataset.selected ?? "sleep");
	inviteOnce(el, ring);
}

// Şema ekrana gelince yuvarlaklar sırayla bir kez nabız atar
function inviteOnce(el, ring) {
	if (el.dataset.touched || !("IntersectionObserver" in window)) return;
	const observer = new IntersectionObserver(([entry]) => {
		if (!entry.isIntersecting) return;
		observer.disconnect();
		if (!el.dataset.touched) ring.classList.add("is-inviting");
	}, { threshold: 0.6 });
	observer.observe(ring);
}

function renderBlock(block) {
	const blockId = block.dataset.richBlock;
	const cited = new Map();
	const headings = [];

	block.querySelectorAll("[data-i18n-rich], [data-i18n-rich-list], [data-i18n-rich-cards], [data-i18n-rich-map]").forEach((el) => {
		if (el.dataset.i18nRich) {
			el.replaceChildren();
			appendRich(el, t(el.dataset.i18nRich), cited, blockId);
			return;
		}

		if (el.dataset.i18nRichMap) {
			renderMap(el, get(el.dataset.i18nRichMap), cited, blockId);
			return;
		}

		if (el.dataset.i18nRichCards) {
			const cards = get(el.dataset.i18nRichCards);
			el.replaceChildren(...(Array.isArray(cards) ? cards : []).map((card) => {
				const details = document.createElement("details");
				details.className = "info-card";
				const summary = document.createElement("summary");
				summary.textContent = card.title;
				details.append(summary, ...card.body.map((text) => {
					const p = document.createElement("p");
					appendRich(p, text, cited, blockId);
					return p;
				}));
				return details;
			}));
			return;
		}

		const items = get(el.dataset.i18nRichList);
		const nodes = (Array.isArray(items) ? items : []).map((item) => {
			const isHeading = /^##\s+/.test(item);
			const asCards = el.hasAttribute("data-rich-cards");
			const node = document.createElement(isHeading ? "h3" : "p");
			const text = isHeading ? item.replace(/^##\s+/, "") : item;
			appendRich(node, text, cited, blockId);
			if (isHeading && !asCards) { // kartlarda başlık şeridine gerek yok
				node.id = `${blockId}-s${headings.length + 1}`;
				// Etiket: başlık metni, varsa [@alıntı] işaretleri atılmış hâliyle
				headings.push({ node, label: text.replace(TOKEN, "").trim() });
			}
			return node;
		});
		if (!el.hasAttribute("data-rich-cards")) {
			el.replaceChildren(...nodes);
			return;
		}
		// Her "## " başlığı ve altındaki paragraflar bir açılır kart olur
		let card = null;
		el.replaceChildren();
		for (const node of nodes) {
			if (node.tagName === "H3") {
				card = document.createElement("details");
				card.className = "info-card";
				const summary = document.createElement("summary");
				summary.textContent = node.textContent;
				card.appendChild(summary);
				el.appendChild(card);
			} else {
				(card ?? el).appendChild(node);
			}
		}
	});

	renderRefs(block, blockId, cited);
	buildToc(block, headings);
}
// Numaraya tıklayınca sayfa adresi değişmeden kutu içinde kaynağa kaydırır
export function onCiteClick(e) {
  const a = e.target.closest("a.cite");
  if (!a) return;
  e.preventDefault();

  const target = document.getElementById(a.hash.slice(1));
  if (!target) return;

	const details = target.closest("details");
	if (details && !details.open) {
		details.open = true;
	}

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	// DOM'un yeni yüksekliği hesaplaması için bir kare (frame) bekleyip kaydır
	requestAnimationFrame(() => {
		target.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
		target.classList.add("flash");
		setTimeout(() => target.classList.remove("flash"), 1600);
	});
}

export function initRichText() {
  const blocks = [...document.querySelectorAll("[data-rich-block]")];
  blocks.forEach((b) => b.addEventListener("click", onCiteClick));

  const renderAll = () => blocks.forEach(renderBlock);
  renderAll();
  onLangChange(renderAll);
}