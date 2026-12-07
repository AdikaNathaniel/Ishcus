// Adika's-Ishcus Farms site script
const WHATSAPP_NUMBER = "233535425920"; // 0535425920 in international format
const FEED_PRICE = 250; // GH₵ per 25kg bag

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Order form
const form = document.getElementById("orderForm");
const productSelect = document.getElementById("productSelect");
const qtyLabel = document.getElementById("qtyLabel");
const qtyInput = form.elements.qty;
const totalLine = document.getElementById("totalLine");

function updateForm() {
  const product = productSelect.value;
  const isFeed = product.startsWith("Catfish Feed");
  const isFish = product === "Catfish";
  qtyLabel.classList.toggle("hidden", !(isFeed || isFish));
  qtyLabel.firstChild.textContent = isFeed ? "Number of bags " : "Quantity (kg or number of fish) ";
  totalLine.classList.toggle("hidden", !isFeed);
  const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
  totalLine.querySelector("strong").textContent = "GH₵" + (qty * FEED_PRICE).toLocaleString();
}
productSelect.addEventListener("change", updateForm);
qtyInput.addEventListener("input", updateForm);

// Buttons that preselect a product
document.querySelectorAll("[data-product]").forEach(btn =>
  btn.addEventListener("click", () => {
    productSelect.value = btn.dataset.product;
    updateForm();
  })
);

form.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(form);
  const product = d.get("product");
  const lines = [
    "Hello Adika's-Ishcus Farms,",
    "",
    `Name: ${d.get("name")}`,
    `Request: ${product}`,
  ];
  if (!qtyLabel.classList.contains("hidden")) lines.push(`Quantity: ${d.get("qty")}`);
  if (product.startsWith("Catfish Feed")) {
    lines.push(`Estimated total: GH₵${(Math.max(1, +d.get("qty") || 1) * FEED_PRICE).toLocaleString()}`);
  }
  lines.push(`Location: ${d.get("location")}`);
  if (d.get("notes").trim()) lines.push(`Notes: ${d.get("notes").trim()}`);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  const fallback = document.getElementById("waFallback");
  fallback.querySelector("a").href = url;
  fallback.classList.remove("hidden");
  try { window.open(url, "_blank", "noopener"); } catch (_) { /* fallback link is shown */ }
});

updateForm();

// Reveal sections on scroll
const revealEls = document.querySelectorAll(".section .container, .card");
revealEls.forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));
