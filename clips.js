// Plays a clip while it is on screen. A tap stops it or starts it again. With reduced motion only a tap starts it.
(function () {
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var watcher = "IntersectionObserver" in window && !calm ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (!entry.isIntersecting) video.pause();
      else if (!video.dataset.stopped) start(video);
    });
  }, { threshold: 0.4 }) : null;
  function start(video) {
    var playing = video.play();
    if (playing) playing.catch(function () {}); // The browser may refuse, for example to save power. The picture stays.
  }
  document.querySelectorAll(".phone").forEach(function (button) {
    var video = button.querySelector("video");
    button.addEventListener("click", function () {
      if (video.paused) { delete video.dataset.stopped; start(video); } else { video.dataset.stopped = "yes"; video.pause(); }
    });
    if (watcher) watcher.observe(video);
  });
})();
