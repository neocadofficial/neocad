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

const emailButtons = document.querySelectorAll('a.btn[href^="mailto:"]');
if (emailButtons.length && typeof HTMLDialogElement !== "undefined") {
  const box = document.createElement("dialog");
  box.className = "email-box";
  box.setAttribute("aria-labelledby", "email-box-title");
  box.innerHTML = `<h2 id="email-box-title"></h2>
    <div data-request>
      <a class="btn btn-primary" target="_blank" rel="noopener" href="https://docs.google.com/forms/d/e/1FAIpQLSfrYidO9qPT6kF_TWW9HWz_6OMVs-EHSp1DuxVFwleV5QASOg/viewform">Open request form</a>
      <p>Lets you attach photos and CAD files. Needs a Google sign-in.</p>
    </div>
    <p>If your email app didn’t open, write to this address:</p>
    <p class="email-address"></p>
    <div>
      <a class="btn" data-gmail target="_blank" rel="noopener">Open in Gmail</a>
      <button type="button" class="btn btn-outline" data-copy="address">Copy address</button>
      <button type="button" class="btn btn-outline" data-copy="message">Copy message</button>
    </div>
    <p class="email-status" role="status"></p>
    <button type="button" class="email-close" aria-label="Close">×</button>`;
  document.body.append(box);
  const status = box.querySelector(".email-status");
  const gmail = box.querySelector("[data-gmail]");
  const copy = {};
  // The link still opens the email app. Nothing visible happens when a visitor has none, so the box always shows.
  emailButtons.forEach((link) =>
    link.addEventListener("click", () => {
      const mail = new URL(link.href);
      const subject = mail.searchParams.get("subject") || "";
      const custom = "requestForm" in link.dataset;
      box.querySelector("h2").textContent = custom ? "Discuss a part" : "Email NeoCAD";
      box.querySelector("[data-request]").hidden = !custom;
      gmail.classList.toggle("btn-primary", !custom);
      gmail.classList.toggle("btn-outline", custom);
      copy.address = mail.pathname;
      copy.message = mail.searchParams.get("body") || "";
      box.querySelector(".email-address").textContent = copy.address;
      box.querySelector('[data-copy="message"]').hidden = !copy.message;
      gmail.href =
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(copy.address)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(copy.message)}`;
      status.textContent = "";
      box.showModal();
    }),
  );
  box.querySelectorAll("[data-copy]").forEach((button) =>
    button.addEventListener("click", async () => {
      const kind = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(copy[kind]);
        status.textContent = kind === "address" ? "Address copied." : "Message copied. Paste it into your email.";
      } catch {
        status.textContent = "Copying is blocked in this browser. Select the address above instead.";
      }
    }),
  );
  box.querySelector(".email-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => {
    if (e.target === box) box.close();
  });
}

// Browsers can show the focus ring after a mouse click when a script moves focus, so track the last input
document.addEventListener("pointerdown", () => document.documentElement.classList.add("by-pointer"), true);
document.addEventListener("keydown", () => document.documentElement.classList.remove("by-pointer"), true);
