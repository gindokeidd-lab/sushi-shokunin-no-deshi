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
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("reveal-pending");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  photographs.forEach(photo => {
    if (photo.getBoundingClientRect().top >= window.innerHeight) {
      photo.classList.add("reveal-pending");
      observer.observe(photo);
    }
  });
  motionPreference.addEventListener("change", event => {
    if (event.matches) {
      photographs.forEach(photo => photo.classList.remove("reveal-pending"));
      observer.disconnect();
    }
  });
}
