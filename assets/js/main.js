(() => {
  "use strict";
  const burger = document.querySelector(".nav-burger"),
    nav = document.querySelector(".nav-links");
  burger?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  const overlay = document.querySelector(".search-overlay"),
    input = document.querySelector("#search-input"),
    results = document.querySelector("#search-results");
  const script = document.querySelector('script[src*="assets/js/main.js"]');
  const root = new URL("../../", script.src);
  const pages = [
    ["Shifter Bushing Kit", "shifter-bushing-kit.html", "Front linkage and rear base · BRZ FR-S 86 GR86"],
    ["Shifter + Transmission Bundle", "shifter-transmission-bundle.html", "Both bushing sets · $55 · manual"],
    ["S13 Rear Cupholder", "blog.html#s13-cupholder", "Design preview · in development"],
    ["First product drop", "blog/first-drop.html", "From prototype to bushing set"],
    ["Shop", "shop.html", "Transmission bushings and visor hangers"],
    [
      "Visor Quick-Release Hanger",
      "visor-wheel-hanger.html",
      "Set of two · $15 pickup · black ASA, pink ASA, silver ABS",
    ],
    [
      "Transmission Mount Bushing Set",
      "transmission-mount-bushing.html",
      "BRZ FR-S 86 GR86 · TPU 95A and 72D · Etsy and eBay",
    ],
    ["Work", "work.html", "Gallery · 6G72 covers, hot tub filter adapter, 3000GT trim, S-10 handle, RC plane prop cover, NACA duct, scans"],
    ["Pricing guide", "pricing.html", "Materials, labor and printing estimate"],
    ["Equipment", "equipment.html", "Bambu Lab H2C H2S A1 P1P X2D and Revopoint MetroY Pro scanner · nylon PA6-CF PA612-CF, PP, PPA-CF"],
    ["Build blog", "blog.html", "Projects, S13 cupholder and BRZ"],
    ["FBM Turbo BRZ", "blog/fbm-turbo-brz.html", "Daily driver and drift build"],
  ];
  let previous;
  function render() {
    const q = input.value.toLowerCase().trim();
    results.replaceChildren();
    for (const [title, path, desc] of pages.filter((p) => p.join(" ").toLowerCase().includes(q))) {
      const a = document.createElement("a");
      a.href = new URL(path, root);
      const t = document.createElement("div");
      t.className = "search-result-title";
      t.textContent = title;
      const d = document.createElement("div");
      d.className = "search-result-snippet";
      d.textContent = desc;
      a.append(t, d);
      results.append(a);
    }
    if (!results.children.length) {
      const p = document.createElement("p");
      p.className = "search-empty";
      p.textContent = "No matching pages. Try a product, material or printer name.";
      results.append(p);
    }
  }
  function close() {
    overlay?.classList.remove("is-open");
    previous?.focus();
  }
  if (overlay) {
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Search NeoCAD");
  }
  document.querySelectorAll("[data-search-open]").forEach((b) =>
    b.addEventListener("click", () => {
      previous = b;
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      input.value = "";
      overlay.classList.add("is-open");
      render();
      input.focus();
    }),
  );
  input?.addEventListener("input", render);
  document.querySelector(".search-close")?.addEventListener("click", close);
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (overlay?.classList.contains("is-open")) close();
      nav?.classList.remove("is-open");
      burger?.setAttribute("aria-expanded", "false");
    }
    if (e.key === "Tab" && overlay?.classList.contains("is-open")) {
      const all = [...overlay.querySelectorAll("input,button,a[href]")];
      const first = all[0],
        last = all.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();

const viewer = document.querySelector(".viewer");
if (viewer) {
  const image = viewer.querySelector("#view-image");
  const labels = [
    "Isometric illustration of the transmission mount insert",
    "Printed pink TPU insert and bolt bushing",
    "Transmission mount insert installed under the car",
  ];
  const views = [...viewer.querySelectorAll("[data-view]")];
  views.forEach((button, i) =>
    button.addEventListener("click", () => {
      views.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      image.src = "assets/img/" + button.dataset.view;
      image.alt = labels[i];
      viewer.querySelector(".stage").classList.toggle("photo", i !== 0);
    }),
  );
}

const workLinks = document.querySelectorAll(".work-gallery a");
if (workLinks.length && typeof HTMLDialogElement !== "undefined") {
  const dialog = document.createElement("dialog");
  dialog.className = "photo-view";
  dialog.setAttribute("aria-label", "Enlarged photo");
  dialog.innerHTML = '<img alt=""><button type="button" aria-label="Close photo">×</button>';
  document.body.append(dialog);
  const photo = dialog.querySelector("img");
  workLinks.forEach((link) =>
    link.addEventListener("click", (e) => {
      // Ctrl, Shift or Cmd click still opens the image file in a new tab or window
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      photo.src = link.href;
      photo.alt = link.querySelector("img").alt;
      dialog.showModal();
    }),
  );
  dialog.addEventListener("click", (e) => {
    if (e.target !== photo) dialog.close();
  });
}

// Browsers can show the focus ring after a mouse click when a script moves focus, so track the last input
document.addEventListener("pointerdown", () => document.documentElement.classList.add("by-pointer"), true);
document.addEventListener("keydown", () => document.documentElement.classList.remove("by-pointer"), true);
