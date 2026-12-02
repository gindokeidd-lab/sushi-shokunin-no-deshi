"use strict";

// Keep playback deliberate. Leaving the tab pauses the film; returning never autoplays it.
const film = document.getElementById("sushi-film");
document.addEventListener("visibilitychange", () => {
  if (document.hidden && film && !film.paused) film.pause();
});
