/*
 * Publication figures: click a thumbnail to enlarge it over a blurred page.
 * Click outside, the X, Esc, or simply scrolling shrinks it back.
 */
(function () {
  var thumbs = document.querySelectorAll('.paper-thumb');
  if (!thumbs.length) return;

  var DURATION = 240; // ms

  var overlay = document.createElement('div');
  overlay.className = 'paper-zoom';
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML =
    '<div class="paper-zoom__backdrop"></div>' +
    '<div class="paper-zoom__card">' +
      '<button class="paper-zoom__close" type="button" aria-label="Close figure">' +
        '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 1.5l11 11m0-11l-11 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '</button>' +
      '<img class="paper-zoom__image" alt="">' +
      '<p class="paper-zoom__caption"></p>' +
    '</div>';
  document.body.appendChild(overlay);

  var backdrop = overlay.querySelector('.paper-zoom__backdrop');
  var card = overlay.querySelector('.paper-zoom__card');
  var closeButton = overlay.querySelector('.paper-zoom__close');
  var image = overlay.querySelector('.paper-zoom__image');
  var caption = overlay.querySelector('.paper-zoom__caption');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var active = null;       // thumbnail that is enlarged
  var closing = false;
  var running = [];        // animations in flight

  // Transform that puts the card exactly over the thumbnail.
  function fromThumb(thumb) {
    var a = thumb.getBoundingClientRect();
    var b = card.getBoundingClientRect();
    var dx = a.left + a.width / 2 - (b.left + b.width / 2);
    var dy = a.top + a.height / 2 - (b.top + b.height / 2);
    return 'translate(' + dx + 'px,' + dy + 'px) scale(' + a.width / b.width + ')';
  }

  function stopAnimations() {
    running.forEach(function (animation) { animation.cancel(); });
    running = [];
  }

  function animate(opening) {
    stopAnimations(); // measure the card in its resting place
    if (reduceMotion.matches || !card.animate) return null;
    var small = { transform: fromThumb(active), opacity: 0.2 };
    var large = { transform: 'none', opacity: 1 };
    var options = { duration: DURATION, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'both' };
    running = [
      card.animate(opening ? [small, large] : [large, small], options),
      backdrop.animate(opening ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], options)
    ];
    return running[0];
  }

  function open(thumb) {
    if (active) return;
    active = thumb;

    var source = thumb.querySelector('img');
    var title = thumb.parentNode.querySelector('.paper-title');
    // Fix the size up front, so the card has its final shape while animating.
    var rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    var scale = Math.min(
      (Math.min(1100, window.innerWidth) - 5 * rem) / source.naturalWidth,
      (window.innerHeight - 10 * rem) / source.naturalHeight
    );
    image.style.width = Math.round(source.naturalWidth * scale) + 'px';
    image.style.height = Math.round(source.naturalHeight * scale) + 'px';
    caption.style.maxWidth = image.style.width;
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    caption.textContent = title ? title.textContent.trim() : '';
    overlay.setAttribute('aria-label', caption.textContent || source.alt);

    overlay.hidden = false;
    animate(true);
    closeButton.focus({ preventScroll: true });
  }

  function close() {
    if (!active || closing) return;
    closing = true;
    var animation = animate(false);

    function finish() {
      if (!closing) return;
      var thumb = active;
      overlay.hidden = true;
      stopAnimations();
      active = null;
      closing = false;
      thumb.focus({ preventScroll: true });
    }

    if (animation) {
      animation.onfinish = finish;
      setTimeout(finish, DURATION + 80); // in case the browser skips the finish event
    } else {
      finish();
    }
  }

  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () { open(thumb); });
  });

  window.addEventListener('scroll', close, { passive: true });
  window.addEventListener('resize', close);

  overlay.addEventListener('click', function (event) {
    if (card.contains(event.target) && !closeButton.contains(event.target)) return;
    close();
  });

  document.addEventListener('keydown', function (event) {
    if (!active) return;
    if (event.key === 'Escape') close();
    if (event.key === 'Tab') {
      event.preventDefault();
      closeButton.focus();
    }
  });
})();
