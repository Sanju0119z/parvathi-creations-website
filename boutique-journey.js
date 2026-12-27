(() => {
  "use strict";
  const section = document.querySelector(".boutique-journey");
  if (!section) return;
  const cards = [...section.querySelectorAll(".journey-step")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const index = cards.indexOf(entry.target);
        window.setTimeout(() => entry.target.classList.add("is-visible"), index * 130);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16 });
    cards.forEach(card => observer.observe(card));
  } else {
    cards.forEach(card => card.classList.add("is-visible"));
  }
  const cursor = section.querySelector(".journey-cursor");
  if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
    section.addEventListener("pointermove", event => {
      const bounds = section.getBoundingClientRect();
      cursor.style.transform = "translate(" + (event.clientX - bounds.left) + "px," + (event.clientY - bounds.top) + "px)";
    }, { passive: true });
  }
})();