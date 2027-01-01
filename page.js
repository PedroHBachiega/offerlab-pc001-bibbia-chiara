const zoom = document.querySelector("#zoom");
if (typeof zoom.showModal === "function") {
  document.querySelectorAll(".preview").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = zoom.querySelector("img");
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      zoom.querySelector("h2").textContent = image.alt;
      zoom.showModal();
    });
  });
}

const commercial = window.bibbiaCommercial;
const https = (value) => {
  try { return new URL(value).protocol === "https:"; } catch { return false; }
};
if (commercial.mode === "live" &&
    ["price", "platform", "paymentTerms", "refundPolicy", "support", "seller"]
      .every((field) => typeof commercial[field] === "string" && commercial[field].trim()) &&
    [commercial.checkoutUrl, ...Object.values(commercial.legalLinks)].every(https)) {
  const offer = document.querySelector("#commercial-details");
  const legal = document.querySelector("#legal-details");
  const paragraph = (container, value) => {
    const p = document.createElement("p");
    p.textContent = value;
    container.append(p);
  };
  paragraph(offer, [commercial.price, commercial.platform, commercial.paymentTerms].join(" · "));
  paragraph(offer, commercial.refundPolicy);
  paragraph(offer, commercial.financingNote);
  paragraph(legal, [commercial.seller, commercial.support].join(" · "));
  const labels = { terms: "Condizioni di vendita", privacy: "Privacy e cookie", refunds: "Garanzia e rimborsi" };
  for (const [key, url] of Object.entries(commercial.legalLinks)) {
    const a = document.createElement("a");
    a.href = url;
    a.textContent = labels[key];
    const p = document.createElement("p");
    p.append(a);
    legal.append(p);
  }
  const button = document.querySelector("#offerta button");
  const checkout = document.createElement("a");
  checkout.className = "cta";
  checkout.href = commercial.checkoutUrl;
  checkout.textContent = "Ricevi il kit completo";
  button.replaceWith(checkout);
  document.querySelector("[data-availability]").hidden = true;
  document.querySelector("[data-offer-review]").hidden = true;
  legal.previousElementSibling.hidden = true;
}