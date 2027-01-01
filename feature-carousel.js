(() => {
  "use strict";
  const carousels = [...document.querySelectorAll("[data-feature-carousel]")];
  if (!carousels.length) return;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  carousels.forEach((carousel) => {
    const slides = [...carousel.querySelectorAll(".feature-slide")];
    const dots = [...carousel.querySelectorAll(".feature-dots i")];
    if (slides.length < 2) return;
    let active = 0;
    let timer = null;
    const show = (next) => {
      active = (next + slides.length) % slides.length;
      slides.forEach((slide, index) => {
        const selected = index === active;
        slide.classList.toggle("is-active", selected);
        slide.setAttribute("aria-hidden", String(!selected));
      });
      dots.forEach((dot, index) => dot.classList.toggle("active", index === active));
    };
    const stop = () => {
      if (timer !== null) window.clearInterval(timer);
      timer = null;
    };
    const start = () => {
      stop();
      if (!reducedMotion && !document.hidden) timer = window.setInterval(() => show(active + 1), 5000);
    };
    show(0);
    start();
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);
    carousel.addEventListener("focusin", stop);
    carousel.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  });
})();
