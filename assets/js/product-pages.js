(() => {
  "use strict";
  const money = (value) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
  document.querySelectorAll("[data-nc-gallery]").forEach((gallery) => {
    gallery.querySelectorAll("[data-nc-photo]").forEach((button) => {
      button.addEventListener("click", () => {
        const photo = gallery.querySelector("[data-nc-main]");
        photo.src = button.dataset.ncPhoto;
        photo.alt = button.dataset.ncAlt;
        gallery.querySelector("[data-nc-caption]").textContent = button.dataset.ncAlt;
        gallery
          .querySelectorAll("[data-nc-photo]")
          .forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      });
    });
  });
  document.querySelectorAll("[data-nc-buy]").forEach((box) => {
    const variant = box.querySelector("[data-nc-variant]");
    const shipping = box.querySelector("[data-nc-shipping]");
    const generation = box.querySelector("[data-nc-generation]");
    const update = () => {
      const base = Number(variant.value);
      const extras = [...box.querySelectorAll("[data-extra]")];
      for (const field of extras) {
        field.disabled = (field.id === "rear" && base === 10) || (field.id === "trans" && base === 25);
        field.style.display = field.labels[0].style.display = field.disabled ? "none" : "";
      }
      const markets = box.querySelector("#markets");
      if (markets) markets.hidden = base !== 30;
      const specs = extras
        .filter((f) => !f.disabled)
        .map((f) => "\n" + f.labels[0].textContent + ": " + f.value)
        .join("");
      const delivery = Number(shipping.value);
      box.querySelector("[data-nc-price]").textContent = money(base + delivery);
      box.querySelector("[data-nc-delivery]").textContent = delivery
        ? `${money(base)} + $7.50 continental U.S. shipping`
        : "Local pickup · add $7.50 for continental U.S. shipping";
      const body = `I'd like to order: ${box.dataset.product}${generation ? "\nVehicle generation: " + generation.selectedOptions[0].textContent : ""}\nOption: ${variant.selectedOptions[0].textContent}${specs}\nDelivery: ${shipping.selectedOptions[0].textContent}\nPrice: ${money(base + delivery)}\n\nPlease confirm availability and any applicable tax.`;
      box.querySelector("[data-nc-order]").href =
        `mailto:neocadofficial@gmail.com?subject=${encodeURIComponent(box.dataset.product + " order")}&body=${encodeURIComponent(body)}`;
    };
    box.querySelectorAll("[data-extra]").forEach((f) => f.addEventListener("change", update));
    variant.addEventListener("change", () => {
      update();
      if (box.querySelector("#rear"))
        document.querySelectorAll("[data-nc-photo]")[variant.value === "20" ? 2 : 0]?.click();
    });
    if (generation) generation.addEventListener("change", update);
    shipping.addEventListener("change", update);
    update();
  });
})();

const gallery = document.querySelector("[data-nc-gallery]");
if (gallery && typeof HTMLDialogElement !== "undefined") {
  const open = document.createElement("button");
  open.type = "button";
  open.className = "zoom";
  open.textContent = "⤢";
  open.setAttribute("aria-label", "Enlarge product photo");
  const main = gallery.querySelector("[data-nc-main]");
  main.parentNode.append(open);
  const viewer = document.createElement("dialog");
  viewer.className = "photo-view";
  viewer.setAttribute("aria-label", "Enlarged product photos");
  viewer.innerHTML =
    '<img alt=""><div><button aria-label="Previous photo">←</button><span aria-live="polite"></span><button aria-label="Next photo">→</button><button aria-label="Close photo">×</button></div>';
  viewer.querySelector("img").src = main.src;
  document.body.append(viewer);
  const [prev, next, close] = viewer.querySelectorAll("button");
  const photos = [...gallery.querySelectorAll("[data-nc-photo]")];
  let index = 0;
  function show(step) {
    index = (index + step + photos.length) % photos.length;
    const img = viewer.querySelector("img");
    img.src = photos[index].dataset.ncPhoto;
    img.alt = photos[index].dataset.ncAlt;
    viewer.querySelector("span").textContent = index + 1 + " / " + photos.length;
  }
  function enlarge() {
    index = Math.max(
      0,
      photos.findIndex((b) => b.getAttribute("aria-pressed") === "true"),
    );
    show(0);
    viewer.showModal();
    close.focus();
  }
  open.onclick = enlarge;
  main.onclick = enlarge;
  prev.onclick = () => show(-1);
  next.onclick = () => show(1);
  close.onclick = () => viewer.close();
  viewer.addEventListener("click", (e) => {
    if (e.target === viewer) viewer.close();
  });
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(1);
    if (e.key === "ArrowLeft") show(-1);
  });
  viewer.addEventListener("close", () => {
    photos[index].click();
    open.focus({ preventScroll: true });
  });
}
