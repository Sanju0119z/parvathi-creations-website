/* Parvathi Creations: small, joyful interactions.
   No data, image URLs, translations, or Supabase behaviour is changed. */
(function () {
  "use strict";
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function tapFeedback(target) {
    if (!target || reducedMotion) return;
    target.classList.remove("pc-tap-pop");
    void target.offsetWidth;
    target.classList.add("pc-tap-pop");
    window.setTimeout(() => target.classList.remove("pc-tap-pop"), 420);
  }

  document.addEventListener("click", function (event) {
    const filter = event.target.closest(".gallery-filters button, .gallery-tools button, .language-welcome-options button, .hero-slide-arrow");
    if (filter) tapFeedback(filter);

    const like = event.target.closest(".design-like");
    if (like) {
      like.classList.remove("pc-heart-pop");
      void like.offsetWidth;
      like.classList.add("pc-heart-pop");
      window.setTimeout(() => like.classList.remove("pc-heart-pop"), 620);
    }

    const imageTrigger = event.target.closest(".design-image-trigger");
    if (imageTrigger && !reducedMotion) {
      imageTrigger.classList.remove("pc-image-open");
      void imageTrigger.offsetWidth;
      imageTrigger.classList.add("pc-image-open");
      window.setTimeout(() => imageTrigger.classList.remove("pc-image-open"), 480);
    }
  });

  const search = document.getElementById("gallerySearch");
  if (search) {
    const syncSearch = () => search.classList.toggle("pc-search-active", document.activeElement === search || !!search.value);
    search.addEventListener("focus", syncSearch);
    search.addEventListener("blur", syncSearch);
    search.addEventListener("input", syncSearch);
    syncSearch();
  }

  if (finePointer && !reducedMotion) {
    const magneticTargets = document.querySelectorAll(".header-cta, .hero-copy .button, .contact-band .button, .design-enquire");
    magneticTargets.forEach((target) => {
      target.addEventListener("pointermove", (event) => {
        const rect = target.getBoundingClientRect();
        const dx = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const dy = (event.clientY - rect.top - rect.height / 2) / rect.height;
        target.style.setProperty("--pc-mx", (dx * 5).toFixed(1) + "px");
        target.style.setProperty("--pc-my", (dy * 4).toFixed(1) + "px");
        target.classList.add("pc-magnetic-active");
      });
      target.addEventListener("pointerleave", () => {
        target.classList.remove("pc-magnetic-active");
        target.style.removeProperty("--pc-mx");
        target.style.removeProperty("--pc-my");
      });
    });
  }

  // Add a gentle press response to newly-rendered gallery controls too.
  const filters = document.getElementById("galleryFilters");
  if (filters && window.MutationObserver) {
    new MutationObserver(() => {
      filters.querySelectorAll("button").forEach((button) => {
        button.classList.add("pc-filter-ready");
      });
    }).observe(filters, { childList: true, subtree: true });
  }
})();
