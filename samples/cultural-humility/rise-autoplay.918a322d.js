/*
 * Rise 360 narration autoplay (UHN eLearning)
 * When the learner moves forward in the course, the first narration player in the
 * newly shown content starts on its own:
 *   - the down arrow and CONTINUE buttons
 *   - START COURSE / RESUME COURSE on the cover page
 *   - any link that opens a lesson (cover lesson list, side menu)
 * Learners can still pause it with the normal player controls.
 * Only one narration plays at a time.
 */
(function () {
  if (window.__riseAutoplay) return;
  window.__riseAutoplay = true;

  var PLAY_SELECTOR = 'button.audio-player__play';
  var WAIT_MS = 6000;    // how long to look for newly shown players
  var STEP_MS = 150;
  var RETRY_MS = 1200;   // re-start once if the page stops the narration right away
  var lastLearnerClick = 0;

  function isTrigger(el) {
    if (!el) return false;
    var label = (el.innerText || el.getAttribute('aria-label') || '').trim();
    if (label === '↓' || /^continue$/i.test(label)) return true;
    if (/^(start|resume|restart)( course)?$/i.test(label)) return true;
    var href = el.getAttribute && el.getAttribute('href');
    if (href && href.indexOf('#/lessons/') !== -1) return true;
    return !!el.closest('[class*="continue"]');
  }

  function visible(el) {
    var r = el.getBoundingClientRect();
    return el.offsetParent !== null && r.width > 0 && r.height > 0;
  }

  function pauseAll() {
    var list = document.querySelectorAll('audio, video');
    for (var i = 0; i < list.length; i++) { try { list[i].pause(); } catch (e) {} }
  }

  function startPlayer(btn) {
    var clickedAt = Date.now();
    pauseAll();
    btn.click();
    setTimeout(function () {
      var box = btn.closest('.audio-player') || btn.closest('[class*="block-audio"]');
      var audio = box && box.querySelector('audio');
      if (!audio || !document.body.contains(btn)) return;
      // if something stopped it at the very start and the learner hasn't clicked since, try once more
      if (audio.paused && audio.currentTime < 1.5 && lastLearnerClick < clickedAt) {
        pauseAll();
        btn.click();
      }
    }, RETRY_MS);
  }

  document.addEventListener('click', function (e) {
    if (!e.isTrusted) return;            // ignore our own clicks
    lastLearnerClick = Date.now();

    var el = e.target && e.target.closest ? e.target.closest('button, a') : null;
    if (!isTrigger(el)) return;
    if (el.getAttribute('aria-disabled') === 'true' || el.disabled) return;

    var before = new Set(document.querySelectorAll(PLAY_SELECTOR));
    var started = Date.now();

    (function look() {
      var fresh = Array.prototype.filter.call(
        document.querySelectorAll(PLAY_SELECTOR),
        function (b) { return !before.has(b) && visible(b); }
      );
      if (fresh.length) { startPlayer(fresh[0]); return; }
      if (Date.now() - started < WAIT_MS) setTimeout(look, STEP_MS);
    })();
  }, true);
})();
