/*
 * News: show the latest items first; the button underneath shows or hides the older ones.
 * How many stay visible is set in _sass/_home.scss (.news li:nth-child).
 */
(function () {
  var news = document.querySelector('.news');
  var button = document.querySelector('.news-toggle');
  if (!news || !button) return;

  button.addEventListener('click', function () {
    var top = button.getBoundingClientRect().top;
    var open = news.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Show less' : 'Show all';
    // When folding, keep the button under the mouse instead of letting the page jump.
    if (!open) window.scrollBy(0, button.getBoundingClientRect().top - top);
  });
})();
