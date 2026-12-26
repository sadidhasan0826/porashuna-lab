(() => {
  const $ = (s) => document.querySelector(s);
  const grid = $("#products"), filters = $("#filters"), note = $("#category-note"), dialog = $("#detail");

  const esc = (v) => String(v).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const price = (p) => `${esc(STORE.currency)} ${p.price.toLocaleString("en-US")}`;
  const hasNumber = /^\d{8,15}$/.test(STORE.whatsappNumber);

  const format = (p) => p.format ? `<p class="muted">${esc(p.format)}</p>` : "";

  function orderButton(p) {
    if (!hasNumber) return `<a class="btn" aria-disabled="true" title="WhatsApp number not set yet">Order on WhatsApp</a>`;
    const text = `Hello PORASHONA LAB, I'd like to order: ${p.name} (${STORE.currency} ${p.price}).`;
    const url = `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(text)}`;
    return `<a class="btn" href="${url}" target="_blank" rel="noopener">Order on WhatsApp</a>`;
  }

  // Shows a button only for an https link or a .pdf file in your repository.
  // A product has one "sample" link, or a "samples" list of labelled links.
  function sampleButton(p) {
    return (p.samples || [{ label: "Try Sample", url: p.sample }]).map(({ label, url }) => {
      const link = (url || "").trim();
      if (!/^(https:\/\/\S+|(?![a-z]+:|\/)\S+\.pdf)$/i.test(link)) return "";
      return `<a class="btn ghost" href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
    }).join("");
  }

  const cover = (p) => `<div class="cover">${p.cover
    ? `<img src="${esc(p.cover)}" alt="${esc(p.name)} cover">`
    : `<span>${esc(p.name)}</span>`}</div>`;

  function render(category) {
    const list = PRODUCTS.filter((p) => category === "ALL" || p.category === category);
    note.textContent = CATEGORIES[category] || "";
    grid.innerHTML = list.map((p) => `
      <article class="card">
        ${cover(p)}
        <div class="card-body">
          <small class="muted">${esc(p.category)}</small>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.summary)}</p>
          ${format(p)}
          <p class="price">${price(p)}</p>
          <div class="actions">
            <a class="btn ghost" href="#product=${esc(p.id)}">View details</a>
            ${sampleButton(p)}
            ${orderButton(p)}
          </div>
        </div>
      </article>`).join("") || `<p>No products in ${esc(category)} yet.</p>`;

    filters.querySelectorAll("button").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.category === category));
  }

  function showFromHash() {
    const p = PRODUCTS.find((x) => location.hash === `#product=${x.id}`);
    if (!p) { if (dialog.open) dialog.close(); return; }
    const previews = p.previews.length
      ? `<div class="previews">${p.previews.map((src, i) =>
          `<img src="${esc(src)}" alt="${esc(p.name)} preview ${i + 1}" loading="lazy">`).join("")}</div>`
      : `<p class="muted">Preview images are not available yet.</p>`;
    dialog.innerHTML = `
      <button class="btn ghost close" type="button">Close</button>
      <h2 id="detail-title">${esc(p.name)}</h2>
      <p class="price">${price(p)}</p>
      ${p.format ? `<p>${esc(p.summary)}</p>` : ""}
      ${format(p)}
      <h3>What’s included</h3>
      <ul>${p.includes.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      ${previews}
      <div class="actions">${sampleButton(p)}${orderButton(p)}</div>`;
    dialog.querySelector(".close").onclick = () => dialog.close();
    if (!dialog.open) dialog.showModal();
  }

  // A missing image file falls back to a text cover, or is left out of the previews.
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName !== "IMG") return;
    const box = img.parentElement;
    if (box.classList.contains("cover")) {
      const name = document.createElement("span");
      name.textContent = img.alt.replace(/ cover$/, "");
      img.replaceWith(name);
    } else if (box.classList.contains("previews")) {
      img.remove();
      if (!box.children.length) box.innerHTML = `<p class="muted">Preview images are not available yet.</p>`;
    }
  }, true);

  filters.innerHTML = ["ALL", ...Object.keys(CATEGORIES)].map((c) =>
    `<button type="button" data-category="${c}">${c}</button>`).join("");
  filters.onclick = (e) => {
    if (e.target.dataset.category) render(e.target.dataset.category);
  };
  dialog.addEventListener("close", () => {
    if (location.hash.startsWith("#product=")) history.replaceState(null, "", "#shop");
  });
  window.addEventListener("hashchange", showFromHash);

  render("ALL");
  showFromHash();
})();
