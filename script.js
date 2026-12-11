"use strict";

// Background playback respects motion preferences and a deliberate pause.
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const film = document.getElementById("hero-film");
const filmToggle = document.getElementById("film-toggle");
let manuallyPaused = false;
let heroVisible = true;
if (film && filmToggle) {
  film.muted = true;
  filmToggle.hidden = false;
  const updateFilmControl = () => {
    filmToggle.dataset.playing = String(!film.paused);
    filmToggle.querySelector(".film-toggle-label").textContent = film.paused ? "背景動画を再生" : "動画を一時停止";
  };
  const playFilm = () => {
    const source = film.querySelector("source");
    if (!source.hasAttribute("src")) {
      source.src = source.dataset.src;
      film.load();
    }
    const playback = film.play();
    if (playback) playback.catch(updateFilmControl);
  };
  const syncFilm = () => {
    if (document.hidden || !heroVisible || motionPreference.matches || manuallyPaused) film.pause();
    else playFilm();
  };
  film.addEventListener("play", updateFilmControl);
  film.addEventListener("pause", updateFilmControl);
  film.addEventListener("error", () => { film.pause(); updateFilmControl(); });
  filmToggle.addEventListener("click", () => {
    if (film.paused) { manuallyPaused = false; playFilm(); }
    else { manuallyPaused = true; film.pause(); }
  });
  document.addEventListener("visibilitychange", syncFilm);
  motionPreference.addEventListener("change", syncFilm);
  if ("IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(entries => {
      heroVisible = entries[0].isIntersecting;
      syncFilm();
    }, { threshold: 0 });
    heroObserver.observe(document.querySelector(".hero"));
  }
  updateFilmControl();
  syncFilm();
}

// Native details remains usable without JavaScript. Opening unfolds one complete sheet.
const revenueScroll = document.getElementById("revenue-scroll");
if (revenueScroll) {
  const summary = revenueScroll.querySelector("summary");
  const sheet = revenueScroll.querySelector(".scroll-sheet");
  let unfolding = null;
  summary.addEventListener("click", event => {
    if (motionPreference.matches || typeof sheet.animate !== "function") return;
    event.preventDefault();
    if (unfolding) return;
    const opening = !revenueScroll.open;
    if (opening) revenueScroll.open = true;
    const height = sheet.scrollHeight;
    unfolding = sheet.animate([
      { height: opening ? "0px" : `${height}px`, opacity: opening ? 0.35 : 1 },
      { height: opening ? `${height}px` : "0px", opacity: opening ? 1 : 0.35 }
    ], { duration: opening ? 950 : 450, easing: "cubic-bezier(.22,.61,.36,1)" });
    unfolding.onfinish = () => {
      if (!opening) revenueScroll.open = false;
      unfolding = null;
    };
  });
  motionPreference.addEventListener("change", event => {
    if (event.matches && unfolding) unfolding.finish();
  });
}

// Content stays visible without JavaScript or when motion is disabled.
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
