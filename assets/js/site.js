/*
  assets/js/site.js: the site's only script. Plain JavaScript, no
  libraries. Three features:
    0. Mobile menu button
    1. Filter buttons (All / Coffee / Wine / Science)
    2. Photo gallery arrows (swiping works without this file)
  Without JavaScript the page still works: everything is shown and the
  buttons stay hidden (see .js-only in site.css).
*/
(function () {
  // Tell the CSS that JavaScript is running, so .js-only buttons appear.
  document.documentElement.classList.add('js');

  // --------------------------------------------------------------------
  // 0. MOBILE MENU
  // On narrow screens the navigation hides behind a "Menu" button.
  // Pressing it adds/removes the class "is-open" (site.css shows the
  // list when it is there) and updates aria-expanded for screen readers.
  // --------------------------------------------------------------------
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Close it again with the Escape key and return focus to the button.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // --------------------------------------------------------------------
  // 1. FILTERS
  // Each tile/row has data-categories="coffee wine". Pressing a filter
  // hides every item inside a [data-filterable] list that does not
  // contain that category. "All" shows everything again.
  // --------------------------------------------------------------------
  var buttons = document.querySelectorAll('.filters__btn');
  var items = document.querySelectorAll('[data-filterable] > [data-categories]');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      // Mark only the pressed button as active (for CSS and screen readers).
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });

      items.forEach(function (item) {
        var cats = item.getAttribute('data-categories').split(' ');
        item.hidden = !(filter === 'all' || cats.indexOf(filter) !== -1);
      });

      // A subject filter shows every matching event, not only the first 8.
      if (filter !== 'all') showAllEvents();
      hideEmptyYears();
    });
  });

  // --------------------------------------------------------------------
  // 1b. EVENTS LIST: "Show all" and year headings
  // The list first shows 8 rows (the rest carry class "is-extra", hidden
  // by CSS). The button adds "is-expanded" to the list to show them all.
  // --------------------------------------------------------------------
  var eventList = document.querySelector('[data-event-list]');
  var showAllBtn = document.querySelector('[data-show-all]');

  function showAllEvents() {
    if (!eventList) return;
    eventList.classList.add('is-expanded');
    if (showAllBtn) showAllBtn.hidden = true;   // nothing left to show
  }
  if (showAllBtn) showAllBtn.addEventListener('click', showAllEvents);

  // After filtering, hide a year heading when none of its rows is visible
  // (otherwise "2024" could sit above an empty space).
  function hideEmptyYears() {
    if (!eventList) return;
    eventList.querySelectorAll('.event-list__year').forEach(function (heading) {
      var any = false;
      var el = heading.nextElementSibling;
      while (el && !el.classList.contains('event-list__year')) {   // rows until the next year
        if (!el.hidden) any = true;
        el = el.nextElementSibling;
      }
      heading.hidden = !any;
    });
  }

  // --------------------------------------------------------------------
  // 2. GALLERY
  // The strip scrolls sideways (swipe/trackpad). The arrows scroll it by
  // one photo; the counter shows which photo is at the left edge.
  // --------------------------------------------------------------------
  document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
    var track = gallery.querySelector('.gallery__track');
    var slides = gallery.querySelectorAll('.gallery__slide');
    var count = gallery.querySelector('.gallery__count');
    var prev = gallery.querySelector('[data-dir="-1"]');
    var next = gallery.querySelector('[data-dir="1"]');
    if (!track || !count) return;

    // Which slide is closest to the left edge of the strip right now?
    function currentIndex() {
      var left = track.scrollLeft, best = 0, bestDist = Infinity;
      slides.forEach(function (s, i) {
        var d = Math.abs(s.offsetLeft - track.offsetLeft - left);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      return best;
    }

    // Update the "2 / 5" counter and grey out arrows at either end.
    function update() {
      var i = currentIndex();
      var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      count.textContent = (atEnd ? slides.length : i + 1) + ' / ' + slides.length;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = atEnd;
    }

    function go(dir) {
      var target = slides[Math.min(Math.max(currentIndex() + dir, 0), slides.length - 1)];
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Never ask for more than the strip can actually scroll.
      var max = track.scrollWidth - track.clientWidth;
      var left = Math.min(target.offsetLeft - track.offsetLeft, max);
      track.scrollTo({ left: left, behavior: reduce ? 'auto' : 'smooth' });
    }

    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    // Left/right arrow keys work when the strip has keyboard focus.
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    // Photos load lazily and have no width until they arrive, so measure
    // again each time one finishes loading.
    gallery.querySelectorAll('img').forEach(function (img) {
      if (!img.complete) img.addEventListener('load', update);
    });
    update();
  });

  // ---------------------------------------------------------------
  // "Copy address" button in the invite section (About).
  // Copies the email address to the clipboard and says "Copied" for
  // a moment, instead of opening an email app.
  // ---------------------------------------------------------------
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var note = btn.parentNode.querySelector('.invite-block__copied');
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      // navigator.clipboard = the browser's built-in copy function
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () {
          if (note) { note.textContent = 'Copied'; }
          setTimeout(function () { if (note) { note.textContent = ''; } }, 2000);
        });
      }
    });
  });
})();
