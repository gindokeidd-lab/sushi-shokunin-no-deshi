"use strict";

// Keep playback deliberate. Leaving the tab pauses the film; returning never autoplays it.
const film = document.getElementById("sushi-film");
document.addEventListener("visibilitychange", () => {
  if (document.hidden && film && !film.paused) film.pause();
});

// Content stays visible without JavaScript or when motion is disabled.
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const photographs = Array.from(document.querySelectorAll("[data-reveal]"));
if ("IntersectionObserver" in window && !motionPreference.matches) {
  const observers = [];
  const watchPhotographs = (group, options) => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= options.threshold) {
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      });
    }, options);
    observers.push(observer);
    group.forEach(photo => {
      // Observe the stable grid cell; only its inner photo moves and shrinks.
      if (photo.getBoundingClientRect().top >= window.innerHeight) {
        photo.classList.add("reveal-pending");
        observer.observe(photo);
      }
    });
  };
  // Let a quarter of each settled cell enter before the slow descending reveal.
  watchPhotographs(photographs.filter(photo => photo.matches(".floating-dish")), {
    threshold: 0.25,
    rootMargin: "0px 0px -60px 0px"
  });
  watchPhotographs(photographs.filter(photo => !photo.matches(".floating-dish")), {
    threshold: 0.12
  });
  motionPreference.addEventListener("change", event => {
    if (event.matches) {
      photographs.forEach(photo => photo.classList.remove("reveal-pending"));
      observers.forEach(observer => observer.disconnect());
    }
  });
}
