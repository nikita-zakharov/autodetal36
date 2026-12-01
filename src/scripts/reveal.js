if (
  "IntersectionObserver" in window &&
  window.matchMedia("(prefers-reduced-motion: no-preference)").matches
) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      observer.unobserve(entry.target);
      entry.target.dataset.reveal = "visible";
    }
  });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    element.dataset.reveal = "pending";
    observer.observe(element);
  }
}
