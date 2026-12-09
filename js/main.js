(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const SITE = window.SITE || {};
  let lang = "en";

  /* ---------- i18n ---------- */
  const original = {};
  $$("[data-i18n]").forEach((el) => { original[el.dataset.i18n] = el.textContent; });
  $$("[data-i18n-ph]").forEach((el) => { original[el.dataset.i18nPh] = el.placeholder; });
  original["rev.empty"] = "Reviews from our guests will appear here soon.";

  const t = (key) => (window.I18N[lang] && window.I18N[lang][key]) || (window.I18N.en && window.I18N.en[key]) || original[key] || key;

  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$(".lang button").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === l));
    renderReviews();
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $("#navToggle").addEventListener("click", () => {
    $("#navLinks").classList.toggle("is-open");
    nav.classList.toggle("menu-open");
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => {
    $("#navLinks").classList.remove("is-open");
    nav.classList.remove("menu-open");
  }));

  /* ---------- contact links ---------- */
  const wa = (text) => SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}` : "#contact";
  $("#waFloat").href = wa();
  const fmt = (n) => "+" + n.replace(/^(\d{2})(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4");
  const items = [];
  if (SITE.whatsapp) items.push(["💬", `https://wa.me/${SITE.whatsapp}`, fmt(SITE.whatsapp)]);
  if (SITE.whatsapp2) items.push(["💬", `https://wa.me/${SITE.whatsapp2}`, fmt(SITE.whatsapp2)]);
  if (SITE.email) items.push(["✉️", `mailto:${SITE.email}`, SITE.email]);
  if (SITE.facebook) items.push(["👍", SITE.facebook, "Facebook"]);
  items.forEach(([ic, href, label]) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = href;
    if (!href.startsWith("mailto")) { a.target = "_blank"; a.rel = "noopener"; }
    a.innerHTML = `<span class="ic">${ic}</span><span></span>`;
    a.lastChild.textContent = label;
    li.append(a);
    $("#contactList").append(li);
  });

  let via = "whatsapp";
  $$("#contactForm [data-via]").forEach((b) => b.addEventListener("click", () => { via = b.dataset.via; }));
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const text =
      `Hi! I'm ${f.get("name")}.\n` +
      `Experience: ${f.get("type")}\n` +
      `Date: ${f.get("date") || "-"}\n` +
      `Guests: ${f.get("guests")}\n\n` +
      `${f.get("message") || ""}`;
    let href = "";
    if (via === "mail" && SITE.email) {
      href = `mailto:${SITE.email}?subject=${encodeURIComponent("Sardinia Boat Experience – request")}&body=${encodeURIComponent(text)}`;
      try { location.href = href; } catch (err) {}
    } else if (SITE.whatsapp) {
      href = wa(text);
      try { window.open(href, "_blank", "noopener"); } catch (err) {}
    }
    if (href) {
      // Fallback link, in case the browser blocked the automatic opening
      let box = $("#formFallback");
      if (!box) {
        box = document.createElement("p");
        box.id = "formFallback";
        box.className = "form__fallback";
        e.target.append(box);
      }
      box.textContent = t("form.fallback") || "Nothing opened? Tap here:";
      const a = document.createElement("a");
      a.href = href; a.target = "_blank"; a.rel = "noopener";
      a.textContent = via === "mail" ? SITE.email : "WhatsApp";
      box.append(" ", a);
    }
  });

  /* ---------- mark image slots that have a real photo ---------- */
  $$("[style*='background-image']").forEach((el) => {
    const m = el.style.backgroundImage.match(/url\(["']?([^"')]+)/);
    if (!m) return;
    const img = new Image();
    img.onload = () => el.classList.add("has-img");
    img.src = m[1];
  });
  const heroVideo = $(".hero__video");
  const heroSrc = $("source", heroVideo);
  heroSrc.addEventListener("error", () => heroVideo.remove());

  /* ---------- gallery ---------- */
  const grid = $("#galleryGrid");
  (window.GALLERY || []).forEach((item, idx) => {
    const isVideo = /\.(mp4|webm|mov)$/i.test(item.src);
    const box = document.createElement("div");
    box.className = "gallery__item" + (item.size ? " gallery__item--" + item.size : "");
    const media = document.createElement(isVideo ? "video" : "img");
    media.src = item.src;
    if (isVideo) {
      Object.assign(media, { muted: true, loop: true, playsInline: true, preload: "metadata" });
      media.addEventListener("error", () => box.classList.add("is-missing"), true);
      box.addEventListener("mouseenter", () => media.play().catch(() => {}));
      box.addEventListener("mouseleave", () => media.pause());
      const play = document.createElement("div");
      play.className = "play";
      box.append(media, play);
    } else {
      media.alt = "";
      media.loading = "lazy";
      media.onerror = () => box.classList.add("is-missing");
      box.append(media);
    }
    box.addEventListener("click", () => openLightbox(item.src, isVideo));
    if (idx >= 14) box.hidden = true;
    grid.append(box);
  });
  const more = $("#galleryMore");
  if ((window.GALLERY || []).length <= 14) more.parentElement.remove();
  else more.addEventListener("click", () => { $$(".gallery__item[hidden]").forEach((b) => (b.hidden = false)); more.parentElement.remove(); });

  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = '<button class="lightbox__close" aria-label="Close">×</button><div class="lightbox__body"></div>';
  document.body.append(lb);
  function openLightbox(src, isVideo) {
    $(".lightbox__body", lb).innerHTML = isVideo
      ? `<video src="${src}" controls autoplay playsinline></video>`
      : `<img src="${src}" alt="">`;
    lb.classList.add("is-open");
  }
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.classList.contains("lightbox__close")) {
      lb.classList.remove("is-open");
      $(".lightbox__body", lb).innerHTML = "";
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.click(); });

  /* ---------- reviews ---------- */
  function renderReviews() {
    const track = $("#reviewsTrack");
    const list = window.REVIEWS || [];
    track.innerHTML = "";
    track.hidden = !list.length;
    if (!list.length) return;
    list.forEach((r) => {
      const card = document.createElement("figure");
      card.className = "review is-visible";
      const stars = "★".repeat(r.stars || 5);
      card.innerHTML = `
        <div class="review__stars"></div>
        <blockquote class="review__text"></blockquote>
        <figcaption class="review__who"><span class="review__avatar"></span><span><span class="review__name"></span><br><span class="review__src"></span></span></figcaption>`;
      $(".review__stars", card).textContent = stars;
      $(".review__text", card).textContent = "“" + r.text + "”";
      $(".review__avatar", card).textContent = (r.name || "?").charAt(0);
      $(".review__name", card).textContent = r.name || "";
      $(".review__src", card).textContent = r.source || "Facebook";
      track.append(card);
    });
  }

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));

  $("#year").textContent = new Date().getFullYear();

  let saved = "en";
  try { saved = localStorage.getItem("lang") || (navigator.language || "en").slice(0, 2); } catch (e) {}
  setLang(["en", "de", "it"].includes(saved) ? saved : "en");
})();
