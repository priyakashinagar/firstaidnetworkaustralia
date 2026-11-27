/* First Aid Network Australia – static UI behaviour (menus, carousels, reveals, counters, FAQ, forms) */
(function () {
  'use strict';

  // Relative prefix to site root, derived from this script's src
  var me = document.currentScript;
  var ROOT = me ? me.getAttribute('src').replace(/assets\/js\/site\.js$/, '') : '';
  var url = function (p) { return ROOT + p; };

  var courses = [
    ['HLTAID009 Provide CPR', 'services/cpr-training.html'],
    ['HLTAID011 Provide First Aid', 'services/provide-first-aid.html'],
    ['HLTAID012 First Aid in Education & Care', 'services/first-aid-education-care.html'],
    ['Anaphylaxis & Asthma Management', 'services/anaphylaxis-asthma-training.html'],
    ['RAMOAP Training for NSW Teachers', 'services/ramoap-training.html']
  ];
  var services = [
    ['Drug and Alcohol Testing', 'services/drug-alcohol-testing.html'],
    ['Event Medical Services', 'services/event-medics.html'],
    ['First Aid Medic and Onsite Support', 'services/medicine-onsite-support.html'],
    ['Custom and Tailored Training', 'services/custom-training.html']
  ];
  var chevron = function (cls) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="' + cls + '" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';
  };
  var esc = function (s) { return s.replace(/&/g, '&amp;'); };
  var partner = function (small) {
    return '<div class="' + (small ? 'my-2 border-t border-gray-200/60 mx-4' : 'mt-3 mb-3 border-t border-gray-200/60') + '"></div>' +
      '<div class="' + (small ? 'px-4 py-1' : 'px-3 pb-1') + '"><p class="' + (small ? 'text-[10px]' : 'text-[11px]') + ' text-gray-500 tracking-wider uppercase font-semibold mb-1 opacity-80">In partnership with Healthcorp RTO 91222</p>' +
      '<a href="' + url('services/community-clinical-awareness.html') + '" class="block py-2 ' + (small ? 'rounded-lg' : 'rounded-xl') + ' group"><div class="text-sm ' + (small ? 'text-[#666666]' : 'text-[#333333] font-semibold leading-relaxed') + ' group-hover:text-[#3b3f69] transition-colors">Community Clinical Awareness</div></a></div>';
  };

  /* ---------- Header ---------- */
  var header = document.querySelector('header');
  if (header) {
    var onScroll = function () {
      var s = window.scrollY > 20;
      header.className = 'sticky top-0 z-50 w-full transition-all duration-300 ' +
        (s ? 'bg-white/90 backdrop-blur-lg shadow-sm border-b border-gray-100' : 'bg-white/70 backdrop-blur-md border-b border-transparent');
    };
    window.addEventListener('scroll', onScroll); onScroll();

    var nav = header.querySelector('nav');
    var btnBase = 'inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ';
    var btnIdle = 'text-[#333333] hover:text-[#3b3f69] hover:bg-[#3b3f69]/5', btnOpen = 'text-[#3b3f69] bg-[#3b3f69]/5';
    var dropdowns = [];
    nav.querySelectorAll('.hidden.lg\\:flex.lg\\:gap-x-2 > .relative > button').forEach(function (btn) {
      var isCourses = /Courses/.test(btn.textContent);
      var panel = document.createElement('div');
      panel.className = 'absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 animate-slide-down';
      panel.hidden = true;
      if (isCourses) {
        panel.innerHTML = '<div class="bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-white/40 p-5 w-[640px] max-w-[90vw]"><div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">' +
          courses.map(function (c) { return '<a href="' + url(c[1]) + '" class="block px-3 py-2.5 rounded-xl text-sm text-[#333333] hover:bg-[#3b3f69]/5 hover:text-[#3b3f69] transition-all duration-200 font-semibold leading-relaxed">' + esc(c[0]) + '</a>'; }).join('') +
          '</div>' + partner(false) + '</div>';
      } else {
        panel.innerHTML = '<div class="bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-white/40 p-3 w-[460px]"><div class="grid grid-cols-2 gap-2">' +
          services.map(function (c) { return '<a href="' + url(c[1]) + '" class="block px-4 py-3 rounded-xl text-sm text-[#333333] hover:bg-[#3b3f69]/5 hover:text-[#3b3f69] transition-all duration-200 font-semibold leading-relaxed">' + esc(c[0]) + '</a>'; }).join('') +
          '</div></div>';
      }
      btn.parentNode.appendChild(panel);
      dropdowns.push({ btn: btn, panel: panel });
      btn.addEventListener('click', function () {
        var open = panel.hidden;
        closeAll();
        if (open) setOpen(btn, panel, true);
      });
    });
    function setOpen(btn, panel, open) {
      panel.hidden = !open;
      btn.className = btnBase + (open ? btnOpen : btnIdle);
      var svg = btn.querySelector('svg');
      if (svg) svg.classList.toggle('rotate-180', open);
    }
    function closeAll() { dropdowns.forEach(function (d) { setOpen(d.btn, d.panel, false); }); }
    document.addEventListener('mousedown', function (e) { if (!nav.contains(e.target)) closeAll(); });

    // Mobile menu
    var burger = nav.querySelector('.lg\\:hidden button');
    var logo = nav.querySelector('img');
    var mobile = document.createElement('div');
    mobile.className = 'lg:hidden';
    mobile.hidden = true;
    var mItem = 'block rounded-lg px-4 py-3 text-base font-medium text-[#333333] hover:bg-[#F5F5F5] hover:text-[#3b3f69] transition-colors';
    var sub = function (list) {
      return list.map(function (c) { return '<a href="' + url(c[1]) + '" class="block rounded-lg px-4 py-2.5 text-sm text-[#666666] hover:bg-[#F5F5F5] hover:text-[#3b3f69] transition-colors">' + esc(c[0]) + '</a>'; }).join('');
    };
    var group = function (name, inner) {
      return '<div><button type="button" data-mgroup class="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-[#333333] hover:bg-[#F5F5F5] transition-colors">' + name + chevron('w-4 h-4 transition-transform duration-200') + '</button><div class="ml-4 space-y-1 animate-slide-down" hidden>' + inner + '</div></div>';
    };
    mobile.innerHTML =
      '<div class="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm" data-mclose></div>' +
      '<div class="fixed inset-y-0 right-0 z-[70] w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-200 animate-slide-in">' +
      '<div class="flex items-center justify-between"><a href="' + url('index.html') + '" class="-m-1.5 p-1.5"><img alt="First Aid Network Australia" width="220" height="50" class="h-[50px] w-auto" src="' + (logo ? logo.getAttribute('src') : '') + '"></a>' +
      '<button type="button" data-mclose class="-m-2.5 rounded-lg p-2.5 text-[#333333] hover:bg-[#F5F5F5] transition-colors"><span class="sr-only">Close menu</span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>' +
      '<div class="mt-8 flow-root"><div class="space-y-1">' +
      '<div><a href="' + url('index.html') + '" class="' + mItem + '">Home</a></div>' +
      group('Courses', sub(courses) + partner(true)) +
      group('Services', sub(services)) +
      '<div><a href="' + url('statistics.html') + '" class="' + mItem + '">Statistics</a></div>' +
      '<div><a href="' + url('about.html') + '" class="' + mItem + '">About Us</a></div>' +
      '<div><a href="' + url('contact.html') + '" class="' + mItem + '">Contact</a></div>' +
      '</div><div class="mt-8 pt-6 border-t border-gray-200"><a data-slot="button" href="' + url('book-training.html') + '" class="inline-flex items-center justify-center gap-2 whitespace-nowrap w-full bg-[#ca1254] hover:bg-[#a50f42] text-white font-semibold rounded-full py-6 text-base h-9 px-4">Book Training</a></div></div></div>';
    header.parentNode.insertBefore(mobile, header.nextSibling);
    var setMobile = function (open) { mobile.hidden = !open; document.body.style.overflow = open ? 'hidden' : ''; };
    if (burger) burger.addEventListener('click', function () { setMobile(mobile.hidden); });
    mobile.querySelectorAll('[data-mclose]').forEach(function (el) { el.addEventListener('click', function () { setMobile(false); }); });
    var groups = mobile.querySelectorAll('[data-mgroup]');
    groups.forEach(function (g) {
      g.addEventListener('click', function () {
        var open = g.nextElementSibling.hidden;
        groups.forEach(function (o) { o.nextElementSibling.hidden = true; o.querySelector('svg').classList.remove('rotate-180'); });
        g.nextElementSibling.hidden = !open;
        g.querySelector('svg').classList.toggle('rotate-180', open);
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      if (el.classList.contains('reveal-section') || el.classList.contains('fade-in-reveal')) {
        el.classList.add('visible');
      } else if (el.dataset.reveal === 'class') {
        el.classList.remove('opacity-0'); el.classList.add('opacity-100');
        el.style.translate = 'none';
      } else {
        el.style.opacity = '1'; el.style.transform = 'translateY(0)';
      }
      revealIO.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[style*="opacity:0;transform:translateY"]').forEach(function (el) { revealIO.observe(el); });
  document.querySelectorAll('.reveal-section,.fade-in-reveal').forEach(function (el) { revealIO.observe(el); });
  document.querySelectorAll('.opacity-0.duration-700').forEach(function (el) { el.dataset.reveal = 'class'; revealIO.observe(el); });

  /* ---------- Counters & progress bars ---------- */
  var countIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; countIO.unobserve(el);
      if (el.dataset.bar) { setTimeout(function () { el.style.width = el.dataset.bar + '%'; }, 100); return; }
      var target = +el.dataset.count, step = target / 60, cur = 0;
      var t = setInterval(function () {
        cur += step;
        var v = cur >= target ? target : Math.floor(cur);
        el.textContent = el.dataset.prefix + v.toLocaleString() + el.dataset.suffix;
        if (cur >= target) clearInterval(t);
      }, 30);
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('[data-count],[data-bar]').forEach(function (el) { countIO.observe(el); });

  /* ---------- Course card marquee (drag + arrows + auto scroll) ---------- */
  document.querySelectorAll('.flex.items-stretch.gap-7.will-change-transform').forEach(function (track) {
    var wrap = track.parentNode, section = wrap.parentNode;
    var x = 0, paused = false, dragging = false, nudging = false, vel = 0, lastX = 0, startX = 0, startPos = 0, nudgeTimer;
    var wrapPos = function () {
      var third = track.scrollWidth / 3;
      if (x <= -third) x += third;
      if (x >= 0) x -= third;
    };
    (function tick() {
      if (!nudging && !dragging && !paused) {
        if (Math.abs(vel) > 0.1) { x += vel; vel *= 0.95; } else { vel = 0; x -= 0.35; }
        wrapPos();
      }
      track.style.transform = 'translate3d(' + x + 'px, 0, 0)';
      requestAnimationFrame(tick);
    })();
    var nudge = function (dir) {
      var from = x, to = dir === 'left' ? x - 380 : x + 380, t0 = performance.now();
      nudging = true; clearTimeout(nudgeTimer);
      requestAnimationFrame(function step(now) {
        var r = Math.min((now - t0) / 500, 1);
        x = from + (to - from) * (1 - Math.pow(1 - r, 3)); wrapPos();
        if (r < 1) requestAnimationFrame(step); else nudgeTimer = setTimeout(function () { nudging = false; }, 1200);
      });
    };
    var l = section.querySelector('[aria-label="Scroll left"]'), r = section.querySelector('[aria-label="Scroll right"]');
    if (l) l.addEventListener('click', function () { nudge('right'); });
    if (r) r.addEventListener('click', function () { nudge('left'); });
    wrap.addEventListener('mouseenter', function () { paused = true; });
    wrap.addEventListener('mouseleave', function () { if (!dragging) paused = false; });
    var down = function (cx) { dragging = true; startX = cx; startPos = x; lastX = cx; vel = 0; };
    var move = function (cx) { if (!dragging) return; x = startPos + (cx - startX); vel = cx - lastX; lastX = cx; wrapPos(); };
    var up = function () { if (dragging) { dragging = false; paused = false; } };
    wrap.addEventListener('mousedown', function (e) { e.preventDefault(); down(e.clientX); });
    window.addEventListener('mousemove', function (e) { move(e.clientX); });
    window.addEventListener('mouseup', up);
    wrap.addEventListener('touchstart', function (e) { down(e.touches[0].clientX); }, { passive: true });
    wrap.addEventListener('touchmove', function (e) { move(e.touches[0].clientX); }, { passive: true });
    wrap.addEventListener('touchend', up);
    // Prevent link click after a drag
    wrap.addEventListener('click', function (e) { if (Math.abs(x - startPos) > 5 && startX) { e.preventDefault(); } startX = 0; }, true);
  });

  /* ---------- Trust badge strip ---------- */
  document.querySelectorAll('.flex.items-center.will-change-transform[style*="max-content"]').forEach(function (track) {
    var x = 0;
    (function tick() {
      x -= 0.6;
      var half = track.scrollWidth / 2;
      if (Math.abs(x) >= half) x += half;
      track.style.transform = 'translate3d(' + x + 'px, 0, 0)';
      requestAnimationFrame(tick);
    })();
  });

  /* ---------- Events scroll carousel ---------- */
  document.querySelectorAll('.overflow-x-hidden.cursor-grab').forEach(function (box) {
    var host = box.closest('.relative') || box.parentNode, hover = false, drag = false, sx = 0, sl = 0, last = 0;
    requestAnimationFrame(function tick(now) {
      if (last && !hover && !drag) {
        box.scrollLeft += 0.6 * ((now - last) / 16);
        var half = box.scrollWidth / 2;
        if (box.scrollLeft >= half) box.scrollLeft -= half;
      }
      last = now; requestAnimationFrame(tick);
    });
    host.addEventListener('mouseenter', function () { hover = true; });
    host.addEventListener('mouseleave', function () { hover = false; });
    box.addEventListener('pointerdown', function (e) { drag = true; sx = e.clientX; sl = box.scrollLeft; box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointermove', function (e) { if (drag) box.scrollLeft = sl - (e.clientX - sx); });
    box.addEventListener('pointerup', function () { drag = false; });
    box.addEventListener('pointercancel', function () { drag = false; });
    var l = host.querySelector('[aria-label="Scroll left"]'), r = host.querySelector('[aria-label="Scroll right"]');
    if (l) l.addEventListener('click', function () { box.scrollBy({ left: -320, behavior: 'smooth' }); });
    if (r) r.addEventListener('click', function () { box.scrollBy({ left: 320, behavior: 'smooth' }); });
  });

  /* ---------- Training services slider (homepage) ---------- */
  document.querySelectorAll('[style*="min-height:360px"]').forEach(function (stage) {
    var slides = Array.prototype.slice.call(stage.children);
    var section = stage.closest('section');
    if (!slides.length || !section) return;
    var cur = 0, dir = 'next';
    var render = function () {
      slides.forEach(function (s, i) {
        var a = i === cur;
        s.style.opacity = a ? '1' : '0';
        s.style.transform = a ? 'translateX(0) scale(1)' : (dir === 'next' ? 'translateX(60px) scale(0.92)' : 'translateX(-60px) scale(0.92)');
        s.style.pointerEvents = a ? 'auto' : 'none';
        s.style.zIndex = a ? '2' : '1';
      });
      section.querySelectorAll('[aria-label^="Go to slide"]').forEach(function (d) {
        var i = +d.getAttribute('aria-label').replace(/\D/g, '') - 1, a = i === cur, big = /\bw-8\b|\bw-4\b/.test(d.className);
        d.className = 'h-1.5 rounded-full transition-all duration-500 ' + (a ? 'bg-[#ca1254] ' + (big ? 'w-8' : 'w-6') : 'bg-white/20 ' + (big ? 'w-4 hover:bg-white/30' : 'w-3'));
      });
    };
    var go = function (i, d) { dir = d; cur = (i + slides.length) % slides.length; render(); };
    var timer = setInterval(function () { go(cur + 1, 'next'); }, 4000);
    section.querySelectorAll('[aria-label="Previous slide"]').forEach(function (b) { b.addEventListener('click', function () { go(cur - 1, 'prev'); }); });
    section.querySelectorAll('[aria-label="Next slide"]').forEach(function (b) { b.addEventListener('click', function () { go(cur + 1, 'next'); }); });
    section.querySelectorAll('[aria-label^="Go to slide"]').forEach(function (d) {
      d.addEventListener('click', function () { var i = +d.getAttribute('aria-label').replace(/\D/g, '') - 1; go(i, i > cur ? 'next' : 'prev'); });
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('[data-slot="accordion-trigger"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('[data-slot="accordion-item"]');
      var root = btn.closest('[data-slot="accordion"]');
      var willOpen = item.getAttribute('data-state') !== 'open';
      root.querySelectorAll('[data-slot="accordion-item"]').forEach(function (it) { setItem(it, false); });
      if (willOpen) setItem(item, true);
    });
  });
  function setItem(item, open) {
    var st = open ? 'open' : 'closed';
    var content = item.querySelector('[data-slot="accordion-content"]');
    var was = item.getAttribute('data-state');
    [item, item.querySelector('h3'), item.querySelector('button'), content].forEach(function (el) { el.setAttribute('data-state', st); });
    item.querySelector('button').setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      content.hidden = false;
      content.style.setProperty('--radix-collapsible-content-height', content.scrollHeight + 'px');
    } else if (was === 'open') {
      content.style.setProperty('--radix-collapsible-content-height', content.scrollHeight + 'px');
      setTimeout(function () { if (content.getAttribute('data-state') === 'closed') content.hidden = true; }, 200);
    }
  }

  /* ---------- Forms (UI only) ---------- */
  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.hasAttribute('novalidate') && !form.checkValidity()) { form.reportValidity(); return; }
      var btn = form.querySelector('[type="submit"]');
      if (!btn || btn.dataset.busy) return;
      var html = btn.innerHTML; btn.dataset.busy = '1';
      btn.textContent = /Subscribe/.test(html) ? 'Subscribed!' : 'Thank you! We’ll be in touch.';
      form.reset();
      setTimeout(function () { btn.innerHTML = html; delete btn.dataset.busy; }, 3000);
    });
  });
})();
