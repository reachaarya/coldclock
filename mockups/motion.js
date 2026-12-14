// Mockup-only motion helpers. The real app will move these into js/ui.js.
// 1. Marks <html> with .js so content is visible without JavaScript.
// 2. Header goes solid after scrolling (data-scrolled).
// 3. Sections fade up once when they enter the screen (IntersectionObserver, never repeats).
// 4. Big stats count up once; screen readers get the final number from a hidden span.
// 5. Chart lines "draw" by measuring each path and animating its dash offset.
// Everything respects prefers-reduced-motion: with it on, content just appears.
(() => {
  const root = document.documentElement;
  root.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || root.classList.contains("lite");

  const onScroll = () => root.toggleAttribute("data-scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.querySelectorAll(".curve, .window-spark .in, .chart .indoor, .chart .past").forEach((p) => {
    if (p.getTotalLength) p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1);
  });

  const countUp = (el) => {
    const end = Number(el.dataset.count), suffix = el.dataset.suffix || "", dur = 900, t0 = performance.now();
    const fmt = (n) => Math.round(n).toLocaleString("en-US") + suffix;
    if (reduce) { el.textContent = fmt(end); return; }
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(end * e);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const targets = document.querySelectorAll(".reveal, [data-draw]");
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-in"));
    document.querySelectorAll("[data-count]").forEach(countUp);
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-in");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    }
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  targets.forEach((el) => io.observe(el));
})();

// Header links glide to their section (same code as js/landing.js on the real page).
(() => {
  const root = document.documentElement;
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches || root.classList.contains("lite");
  let glide = null;
  const stop = () => { if (glide) { cancelAnimationFrame(glide.raf); glide = null; } };
  ["wheel", "touchstart", "keydown"].forEach((t) => addEventListener(t, stop, { passive: true }));
  const targetY = (el) => {
    const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    return Math.max(0, Math.min(root.scrollHeight - innerHeight, el.getBoundingClientRect().top + scrollY - pad));
  };
  const arrive = (el, id) => {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    try { history.pushState(null, "", `#${id}`); } catch { /* optional */ }
  };
  document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener("click", (e) => {
    const id = link.getAttribute("href").slice(1);
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    stop();
    const from = scrollY, to = targetY(el), dist = to - from;
    if (reduce() || Math.abs(dist) < 2) { scrollTo({ top: to, behavior: "instant" }); arrive(el, id); return; }
    const dur = Math.min(1000, Math.max(450, 300 + Math.abs(dist) * 0.35));
    const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      scrollTo({ top: from + dist * ease(k), behavior: "instant" });
      if (k < 1) { glide.raf = requestAnimationFrame(step); return; }
      glide = null; scrollTo({ top: targetY(el), behavior: "instant" }); arrive(el, id);
    };
    glide = { raf: requestAnimationFrame(step) };
  }));
})();
