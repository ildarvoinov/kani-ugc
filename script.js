/* =========================================================
   Kani — UGC portfolio
   Edit the VIDEOS and PHOTOS lists below to add / reorder work.
   ========================================================= */

/**
 * categories: any of beauty | maternity | wellness | kitchen | places | vlogs | fashion
 * src:    vertical 9:16 mp4 (720x1280, ~2.5 Mbps)
 * poster: jpg cover frame
 */
const V = "assets/videos/";
const VIDEOS = [
  { title: "Rice glow ritual", brand: "Beauty of Joseon", format: "Skincare routine", categories: ["beauty"], file: "beauty-of-joseon-rice-ritual" },
  { title: "Skincare routine with Anua", brand: "Anua", format: "Skincare routine", categories: ["beauty"], file: "anua-skincare-routine" },
  { title: "Rice morning skincare", brand: "Thank You Farmer", format: "Skincare routine", categories: ["beauty"], file: "thank-you-farmer-rice-skincare" },
  { title: "More than just hydration", brand: "YYY LAB", format: "Product demo", categories: ["beauty"], file: "yyy-lab-serum" },
  { title: "Product → result", brand: "Centellian24", format: "Before / After", categories: ["beauty"], file: "centellian24-product-result" },
  { title: "The easiest makeup removal", brand: "Yadah", format: "Product demo", categories: ["beauty"], file: "yadah-cleansing-balm" },
  { title: "Express makeup, 5 products", brand: "Enjuvie", format: "Tutorial", categories: ["beauty"], file: "enjuvie-express-makeup" },
  { title: "Glossy hair routine", brand: "Fino by Shiseido", format: "Process → result", categories: ["beauty"], file: "fino-hair-routine" },
  { title: "Smooth & shine hair", brand: "Herbal Essences", format: "Hair routine", categories: ["beauty"], file: "herbal-essences-hair" },
  { title: "Skincare unboxing", brand: "Centellian24 & more", format: "Unboxing", categories: ["beauty"], file: "skincare-unboxing" },
  { title: "Getting ready for my newborn", brand: "Pampers", format: "Hospital bag prep", categories: ["maternity"], file: "pampers-newborn-prep" },
  { title: "Soft girl routine, pregnancy edition", brand: "LVR", format: "Routine", categories: ["maternity", "beauty"], file: "soft-girl-pregnancy-routine" },
  { title: "Gut-health smoothie in pregnancy", brand: "rite.", format: "Recipe", categories: ["wellness", "maternity"], file: "rite-gut-health-smoothie" },
  { title: "3 things my body needs", brand: "rite.", format: "Listicle", categories: ["wellness"], file: "rite-three-things" },
  { title: "Workouts as a full-time mom", brand: "Fitness", format: "Home workout", categories: ["wellness"], file: "full-time-mom-workout" },
  { title: "Soft-serve at home", brand: "Nutricook", format: "Family moment", categories: ["kitchen"], file: "nutricook-soft-serve" },
  { title: "Karak frappe at home", brand: "Nutricook", format: "Recipe", categories: ["kitchen"], file: "nutricook-karak-frappe" },
  { title: "Little Italy in Abu Dhabi", brand: "Porto Gina · via The Insidr", format: "Venue review", categories: ["places"], file: "italian-restaurant-abu-dhabi" },
  { title: "Award-winning Japanese spot", brand: "KAIZU · via The Insidr", format: "Venue review", categories: ["places"], file: "japanese-restaurant-review" },
  { title: "UAE’s go-to spot for Asian food", brand: "Wagamama · via The Insidr", format: "Venue review", categories: ["places"], file: "asian-food-spot" },
  { title: "Coffee & chocolate lover’s dream", brand: "Tagahwa Exhibition", format: "Event coverage", categories: ["places"], file: "tagahwa-exhibition" },
  { title: "Morning routine with a toddler", brand: "Abu Dhabi", format: "Day in the life", categories: ["vlogs"], file: "morning-routine-toddler" },
  { title: "Dubai vlog at 8 months", brand: "Dubai", format: "Vlog", categories: ["vlogs"], file: "dubai-vlog-8-months" },
  { title: "A day in my life, 9 months pregnant", brand: "Abu Dhabi", format: "Vlog", categories: ["vlogs"], file: "day-in-my-life-9-months" },
  { title: "Sunday morning vlog", brand: "Abu Dhabi", format: "Vlog", categories: ["vlogs"], file: "sunday-morning-vlog" },
  { title: "What’s in my mom bag", brand: "Accessories", format: "Talking head", categories: ["fashion"], file: "whats-in-my-bag" },
  { title: "What to wear when pregnant", brand: "Momanda", format: "Try-on", categories: ["fashion", "maternity"], file: "momanda-maternity-outfits" },
].map((v) => ({ ...v, src: `${V}${v.file}.mp4`, poster: `${V}${v.file}.jpg` }));

/** size: tall | sq | wide  (photos are cropped to that shape in the grid) */
const P = "assets/photos/";
const PHOTOS = [
  { file: "herbal-essences-flatlay", alt: "Herbal Essences chamomile shampoo, conditioner and spray on a wooden tray", size: "tall" },
  { file: "yyy-lab-duo",         alt: "YYY LAB serum and cream on a wooden tray", size: "tall" },
  { file: "wagamama-table",      alt: "Kani smiling over a table of dishes at Wagamama", size: "tall" },
  { file: "herbal-essences-tray", alt: "Herbal Essences Smooth & Shine set in warm sunlight", size: "tall" },
  { file: "fino-flatlay",        alt: "Fino Premium Touch shampoo, conditioner and hair mask on linen", size: "tall" },
  { file: "anua-in-hand",        alt: "Anua rice 70+ toner held over a heart-print blanket",           size: "sq" },
  { file: "boj-duo",             alt: "Beauty of Joseon rice milk toner and rice mask",                 size: "wide" },
  { file: "promenade-portrait",  alt: "Kani on the Abu Dhabi waterfront",                               size: "tall" },
  { file: "centellian24-tray",   alt: "Centellian24 Madeca Cream on a wooden tray",                     size: "sq" },
  { file: "celimax-sun",         alt: "Celimax sunscreen in warm sunlight",                             size: "tall" },
  { file: "boj-mask-hand",       alt: "Beauty of Joseon rice and honey mask in hand",                   size: "tall" },
  { file: "anua-tray",           alt: "Anua toner with its box on a wooden tray",                        size: "sq" },
  { file: "cafe-coffee-bag",     alt: "Latte and white handbag at a café",                              size: "tall" },
  { file: "eye-cream-360",       alt: "PDRN lifting eye cream on a wooden tray",                        size: "wide" },
  { file: "fino-hearts",         alt: "Fino hair care on a heart-print blanket",                        size: "tall" },
  { file: "cafe-mom-baby",       alt: "Kani and her daughter ordering at a juice bar",                  size: "tall" },
  { file: "centellian24-madeca", alt: "Centellian24 Madeca Cream ZERO standing on a tray",              size: "sq" },
  { file: "cafe-pastry-bag",     alt: "Pecan pastry, latte and burgundy bag",                           size: "sq" },
  { file: "boj-rice-milk",       alt: "Beauty of Joseon rice milk toner in hand",                       size: "tall" },
  { file: "ramen",               alt: "Ramen bowl at a Japanese restaurant",                            size: "sq" },
  { file: "anua-toner",          alt: "Anua 70+ toner close-up",                                        size: "wide" },
  { file: "sushi-smoke",         alt: "Sushi platter with dry-ice smoke",                               size: "tall" },
].map((p) => ({ ...p, src: `${P}${p.file}.jpg` }));

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- render videos ---------- */
function renderVideos() {
  $("#workGrid").innerHTML = VIDEOS.map((v, i) => `
      <figure class="vcard reveal" data-categories="${esc(v.categories.join(" "))}">
        <button class="vcard__media" data-index="${i}" aria-label="Play: ${esc(v.title)} — ${esc(v.brand)}">
          <img src="${esc(v.poster)}" alt="" loading="lazy" />
          <span class="vcard__play" aria-hidden="true"></span>
          <span class="vcard__format">${esc(v.format)}</span>
        </button>
        <figcaption>
          <span class="vcard__title">${esc(v.title)}</span>
          <span class="vcard__brand">${esc(v.brand.split(" · via ")[0])}</span>${v.brand.includes(" · via ") ? `<span class="vcard__via">via ${esc(v.brand.split(" · via ")[1])}</span>` : ""}
        </figcaption>
      </figure>`).join("");

  // Desktop: silent preview on hover (video is only created on first hover, so nothing heavy loads up front)
  if (!canHover || reduceMotion) return;
  $$(".vcard__media").forEach((btn) => {
    const v = VIDEOS[+btn.dataset.index];
    let vid;
    btn.addEventListener("mouseenter", () => {
      if (!vid) {
        vid = document.createElement("video");
        Object.assign(vid, { src: v.src, muted: true, loop: true, playsInline: true, preload: "auto" });
        vid.className = "vcard__preview";
        btn.insertBefore(vid, btn.querySelector(".vcard__play"));
      }
      vid.play().then(() => btn.classList.add("is-previewing")).catch(() => {});
    });
    btn.addEventListener("mouseleave", () => {
      btn.classList.remove("is-previewing");
      if (vid) vid.pause();
    });
  });
}

/* ---------- render photos ---------- */
function renderPhotos() {
  $("#photoGrid").innerHTML = PHOTOS.map((p, i) => `
      <figure class="ptile ptile--${esc(p.size)} reveal">
        <button class="ptile__btn" data-index="${i}" aria-label="Open photo: ${esc(p.alt)}">
          <img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" />
        </button>
      </figure>`).join("");
}

/* ---------- filters ---------- */
function initFilters() {
  const buttons = $$(".filter");
  buttons.forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      buttons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on);
      });
      $$(".vcard").forEach((card) => {
        const show = f === "all" || card.dataset.categories.split(" ").includes(f);
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-in");
      });
    })
  );
}

/* ---------- modal: video player + photo viewer ---------- */
function initModal() {
  const modal = $("#videoModal");
  const body = $("#modalBody");

  const open = (html, kind) => {
    body.innerHTML = html;
    modal.dataset.kind = kind;
    modal.showModal();
  };
  const close = () => {
    const vid = $("video", body);
    if (vid) vid.pause();
    modal.close();
    body.innerHTML = "";
  };

  $("#workGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".vcard__media");
    if (!btn) return;
    const v = VIDEOS[+btn.dataset.index];
    open(`<video src="${esc(v.src)}" poster="${esc(v.poster)}" controls autoplay playsinline></video>`, "video");
  });

  $("#photoGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".ptile__btn");
    if (!btn) return;
    const p = PHOTOS[+btn.dataset.index];
    open(`<img src="${esc(p.src)}" alt="${esc(p.alt)}" />`, "photo");
  });

  $("#modalClose").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  modal.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
}

/* ---------- nav ---------- */
function initNav() {
  const nav = $("#nav");
  const burger = $("#burger");
  const links = $("#navLinks");

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setOpen = (open) => {
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setOpen(!links.classList.contains("is-open")));
  $$("a", links).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

/* ---------- reveal on scroll ---------- */
function initReveal() {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  els.forEach((el) => io.observe(el));
}

/* ---------- count-up stats ---------- */
function initCounters() {
  $$("[data-count]").forEach((el) => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const start = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ---------- init ---------- */
renderVideos();
renderPhotos();
initFilters();
initModal();
initNav();
initReveal();
initCounters();
$("#year").textContent = new Date().getFullYear();
