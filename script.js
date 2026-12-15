const CATEGORIES = ["Birthday", "Anniversary", "Thank You", "Personalised"];
const SYMBOLS = { Birthday: "❀", Anniversary: "♡", "Thank You": "✿", Personalised: "✎" };
const wa = text => "https://wa.me/" + SHOP.whatsapp + "?text=" + encodeURIComponent(text);
const $ = id => document.getElementById(id);

// Pretty placeholder shown until you add a real photo
function placeholder(cat) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f9e9e7'/><stop offset='1' stop-color='#f3e5d7'/></linearGradient></defs><rect width='400' height='300' fill='url(#g)'/><g transform='rotate(-4 200 150)'><rect x='140' y='45' width='120' height='210' fill='#fffaf3' stroke='#fff' stroke-width='6'/><text x='200' y='150' font-size='44' text-anchor='middle' fill='#b86f7d'>${SYMBOLS[cat] || "❀"}</text><text x='200' y='195' font-size='13' text-anchor='middle' fill='#92515f' font-family='Georgia'>${cat}</text></g></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function render(filter) {
  const box = $("products");
  box.textContent = "";
  CARDS.filter(c => filter === "All" || c.category === filter).forEach(c => {
    const price = "Rs. " + Number(c.price).toLocaleString("en-PK");
    const el = document.createElement("article");
    el.className = "product";
    const img = document.createElement("img");
    img.alt = c.name + " handmade greeting card";
    img.loading = "lazy";
    img.src = c.image || placeholder(c.category);
    img.onerror = () => { img.onerror = null; img.src = placeholder(c.category); };
    const tag = document.createElement("div"); tag.className = "tag"; tag.textContent = c.category;
    const h = document.createElement("h3"); h.textContent = c.name;
    const p = document.createElement("p"); p.className = "price"; p.textContent = price;
    const n = document.createElement("p"); n.className = "note"; n.textContent = c.description;
    const a = document.createElement("a");
    a.className = "btn"; a.textContent = "Order Now"; a.target = "_blank"; a.rel = "noopener";
    a.href = wa(`Hello Floral Greetings! I'd like to order ${c.name} (${price}). Please share the next steps.`);
    el.append(img, tag, h, p, n, a);
    box.append(el);
  });
}

function buildFilters() {
  const box = $("filters");
  ["All", ...CATEGORIES].forEach((cat, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = cat;
    if (i === 0) b.className = "active";
    b.onclick = () => {
      box.querySelectorAll("button").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      render(cat);
    };
    box.append(b);
  });
}

// Mobile menu
const nav = $("nav"), menuBtn = $("menuBtn");
menuBtn.onclick = () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "✕" : "☰";
};
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "☰";
}));

// Contact form + links
$("contactForm").onsubmit = e => {
  e.preventDefault();
  window.open(wa(`Hello Floral Greetings! I'm ${$("cName").value}. I'm interested in: ${$("cType").value}.\n${$("cMsg").value}`), "_blank", "noopener");
};
$("contactBtn").href = wa("Hello Floral Greetings! I'd like to know more about your handmade cards.");
document.querySelectorAll(".insta").forEach(a => a.href = SHOP.instagram);
$("year").textContent = new Date().getFullYear();

buildFilters();
render("All");
