(function () {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  // Theme toggle
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Fade blocks in as they scroll into view
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Top bar border after scrolling; reading progress on blog posts
  var bar = document.querySelector('.topbar');
  var progress = document.querySelector('.read-progress');
  var article = document.querySelector('.post');
  var onScroll = function () {
    if (bar) bar.classList.toggle('is-scrolled', window.scrollY > 8);
    if (progress && article) {
      var r = article.getBoundingClientRect();
      var total = r.height - window.innerHeight + r.top + window.scrollY;
      var p = total > 0 ? Math.min(Math.max(window.scrollY / total, 0), 1) : 1;
      progress.style.setProperty('--progress', p.toFixed(4));
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  // Soft glow behind the cursor
  if (!reduceMotion && finePointer) {
    var raf = 0;
    window.addEventListener('pointermove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        root.style.setProperty('--mx', e.clientX + 'px');
        root.style.setProperty('--my', e.clientY + 'px');
        raf = 0;
      });
    }, { passive: true });
  }

  // Cursor spotlight on project cards
  if (finePointer) {
    document.querySelectorAll('.spot').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--x', (e.clientX - r.left) + 'px');
        card.style.setProperty('--y', (e.clientY - r.top) + 'px');
      });
    });
  }

  // Code blocks: language label + copy button
  var labels = document.body.dataset;
  var copyIcon = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
  var doneIcon = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  document.querySelectorAll('.prose .highlight').forEach(function (block) {
    var code = block.querySelector('code');
    if (!code) return;
    var lang = code.dataset.lang;
    if (lang) {
      var tag = document.createElement('span');
      tag.className = 'code-lang';
      tag.textContent = lang;
      block.appendChild(tag);
    }
    if (!navigator.clipboard) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.title = labels.copy;
    btn.setAttribute('aria-label', labels.copy);
    btn.innerHTML = copyIcon;
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(code.innerText.replace(/\n$/, '')).then(function () {
        btn.classList.add('is-done');
        btn.innerHTML = doneIcon;
        btn.title = labels.copied;
        setTimeout(function () {
          btn.classList.remove('is-done');
          btn.innerHTML = copyIcon;
          btn.title = labels.copy;
        }, 1600);
      });
    });
    block.appendChild(btn);
  });
})();
