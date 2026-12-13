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
