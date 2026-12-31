/* Shared helpers for the preview pages in _mock/.
   These pages are not linked from the real site. */
(function () {
  const root = "../";

  function up(href) {
    if (!href) return href;
    if (/^(#|mailto:|https?:|\/\/|\.\.\/)/.test(href)) return href;
    return root + href;
  }

  function fixSiteLinks() {
    document.querySelectorAll(".menu a, .manu-word, .home-logo, .to-manu, .rr-tabs a").forEach(a => {
      const href = a.getAttribute("href");
      if (href) a.setAttribute("href", up(href));
    });
  }

  function rrchiveHeader() {
    document.querySelector(".manu-word")?.remove();
    if (document.querySelector(".home-logo")) return;
    const logo = document.createElement("a");
    logo.className = "home-logo";
    logo.href = "../shop.html";
    logo.setAttribute("aria-label", "ЯRchive, home");
    logo.innerHTML = `<span class="logo-mark" aria-hidden="true"></span>`;
    logo.style.setProperty("--logo", `url("${new URL("../images/rrchive-logo.png", location.href).href}")`);
    const manu = document.createElement("a");
    manu.className = "to-manu";
    manu.href = "../index.html";
    manu.textContent = "MANU";
    manu.setAttribute("aria-label", "Back to Manu");
    const tabs = document.createElement("nav");
    tabs.className = "rr-tabs";
    tabs.setAttribute("aria-label", "ЯRchive");
    [
      ["Current Catalog", "../shop.html"],
      ["Archive", "../archive.html"],
      ["Commissions", "../commissions.html"],
      ["Experimental Fashion ↗", "../fashion-works.html"]
    ].forEach(([label, href]) => {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      tabs.appendChild(a);
    });
    document.body.append(logo, manu, tabs);
  }

  function stitch(selector) {
    const els = [...document.querySelectorAll(selector)];
    if (!els.length) return;
    const motionOff = document.documentElement.classList.contains("motion-off")
      || matchMedia("(prefers-reduced-motion: reduce)").matches;
    els.forEach(el => el.classList.add("fx-stitch"));
    const size = () => els.forEach(el => {
      const n = Math.max(4, Math.round(el.offsetWidth / 12));
      el.style.setProperty("--st-n", n);
      el.style.setProperty("--st-dur", Math.min(7, Math.max(2, n * 0.08)).toFixed(2) + "s");
    });
    size();
    addEventListener("resize", size);
    if (motionOff) {
      els.forEach(el => el.classList.add("fx-sewn"));
      return;
    }
    const io = new IntersectionObserver(list => list.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      setTimeout(() => e.target.classList.add("fx-sewn"), 450);
    }), { threshold: 0, rootMargin: "0px 0px -28% 0px" });
    els.forEach(el => io.observe(el));
  }

  function boot() {
    fixSiteLinks();
    if (document.body.dataset.previewLabel === "rrchive") rrchiveHeader();
    stitch("[data-stitch]");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
