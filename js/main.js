/**
 * ConsultSafe · Interações da landing page
 * - Revelação suave das seções ao entrar na viewport
 * - Contagem animada dos indicadores estatísticos
 * Respeita a preferência do sistema `prefers-reduced-motion`.
 */
(() => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const revealElements = document.querySelectorAll(".rv");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el, index) => {
      const mod = index % 3;
      if (mod === 1) el.classList.add("rv-d1");
      if (mod === 2) el.classList.add("rv-d2");
      revealObserver.observe(el);
    });
  }

  const formatNumber = (value, decimals) =>
    value.toFixed(decimals).replace(".", ",");

  const counters = document.querySelectorAll("[data-count]");
  if (!prefersReducedMotion && "IntersectionObserver" in window && counters.length) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          countObserver.unobserve(entry.target);

          const el = entry.target;
          const target = parseFloat(el.dataset.count || "0");
          const decimals = Number(el.dataset.dec || "0");
          const suffix = el.dataset.suf || "";
          const startTime = performance.now();
          const duration = 1400;

          const animate = (now) => {
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = formatNumber(target * eased, decimals) + suffix;
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => countObserver.observe(el));
  }
})();
