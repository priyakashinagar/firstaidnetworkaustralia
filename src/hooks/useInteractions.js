import { useEffect } from 'react';

/**
 * Wires up the page behaviours from the original site on the rendered markup:
 * scroll reveal, counters/progress bars, course marquee, trust badge strip,
 * events carousel, training slider, FAQ accordion and (UI only) form submits.
 * Re-runs on every route change and cleans everything up on unmount.
 */
export default function useInteractions(pathname) {
  useEffect(() => {
    const cleanups = [];
    const on = (el, ev, fn, opts) => {
      el.addEventListener(ev, fn, opts);
      cleanups.push(() => el.removeEventListener(ev, fn, opts));
    };
    const loop = (fn) => {
      let id;
      const tick = (t) => {
        fn(t);
        id = requestAnimationFrame(tick);
      };
      id = requestAnimationFrame(tick);
      cleanups.push(() => cancelAnimationFrame(id));
    };
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    /* ---------- Scroll reveal ---------- */
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          if (el.classList.contains('reveal-section') || el.classList.contains('fade-in-reveal')) {
            el.classList.add('visible');
          } else if (el.dataset.reveal === 'class') {
            el.classList.remove('opacity-0');
            el.classList.add('opacity-100');
            el.style.translate = 'none';
          } else {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }
          revealIO.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    cleanups.push(() => revealIO.disconnect());
    $$('[style*="translateY"]')
      .filter((el) => el.style.opacity === '0')
      .forEach((el) => revealIO.observe(el));
    $$('.reveal-section,.fade-in-reveal').forEach((el) => revealIO.observe(el));
    $$('.opacity-0.duration-700').forEach((el) => {
      el.dataset.reveal = 'class';
      revealIO.observe(el);
    });

    /* ---------- Counters & progress bars ---------- */
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          countIO.unobserve(el);
          if (el.dataset.bar) {
            const t = setTimeout(() => (el.style.width = el.dataset.bar + '%'), 100);
            cleanups.push(() => clearTimeout(t));
            return;
          }
          const target = +el.dataset.count;
          const step = target / 60;
          let cur = 0;
          const t = setInterval(() => {
            cur += step;
            const v = cur >= target ? target : Math.floor(cur);
            el.textContent = el.dataset.prefix + v.toLocaleString() + el.dataset.suffix;
            if (cur >= target) clearInterval(t);
          }, 30);
          cleanups.push(() => clearInterval(t));
        });
      },
      { threshold: 0.3 }
    );
    cleanups.push(() => countIO.disconnect());
    $$('[data-count],[data-bar]').forEach((el) => countIO.observe(el));

    /* ---------- Course card marquee (auto scroll + drag + arrows) ---------- */
    $$('.flex.items-stretch.gap-7.will-change-transform').forEach((track) => {
      const wrap = track.parentNode;
      const section = wrap.parentNode;
      let x = 0, paused = false, dragging = false, nudging = false, vel = 0, lastX = 0, startX = 0, startPos = 0, nudgeTimer;
      const wrapPos = () => {
        const third = track.scrollWidth / 3;
        if (x <= -third) x += third;
        if (x >= 0) x -= third;
      };
      loop(() => {
        if (!nudging && !dragging && !paused) {
          if (Math.abs(vel) > 0.1) {
            x += vel;
            vel *= 0.95;
          } else {
            vel = 0;
            x -= 0.35;
          }
          wrapPos();
        }
        track.style.transform = `translate3d(${x}px, 0, 0)`;
      });
      const nudge = (dir) => {
        const from = x, to = dir === 'left' ? x - 380 : x + 380, t0 = performance.now();
        nudging = true;
        clearTimeout(nudgeTimer);
        const step = (now) => {
          const r = Math.min((now - t0) / 500, 1);
          x = from + (to - from) * (1 - Math.pow(1 - r, 3));
          wrapPos();
          if (r < 1) requestAnimationFrame(step);
          else nudgeTimer = setTimeout(() => (nudging = false), 1200);
        };
        requestAnimationFrame(step);
      };
      cleanups.push(() => clearTimeout(nudgeTimer));
      const l = section.querySelector('[aria-label="Scroll left"]');
      const r = section.querySelector('[aria-label="Scroll right"]');
      if (l) on(l, 'click', () => nudge('right'));
      if (r) on(r, 'click', () => nudge('left'));
      on(wrap, 'mouseenter', () => (paused = true));
      on(wrap, 'mouseleave', () => {
        if (!dragging) paused = false;
      });
      const down = (cx) => {
        dragging = true;
        startX = cx;
        startPos = x;
        lastX = cx;
        vel = 0;
      };
      const move = (cx) => {
        if (!dragging) return;
        x = startPos + (cx - startX);
        vel = cx - lastX;
        lastX = cx;
        wrapPos();
      };
      const up = () => {
        if (dragging) {
          dragging = false;
          paused = false;
        }
      };
      on(wrap, 'mousedown', (e) => {
        e.preventDefault();
        down(e.clientX);
      });
      on(window, 'mousemove', (e) => move(e.clientX));
      on(window, 'mouseup', up);
      on(wrap, 'touchstart', (e) => down(e.touches[0].clientX), { passive: true });
      on(wrap, 'touchmove', (e) => move(e.touches[0].clientX), { passive: true });
      on(wrap, 'touchend', up);
      // Don't follow a card link when the user was dragging
      on(
        wrap,
        'click',
        (e) => {
          if (startX && Math.abs(x - startPos) > 5) {
            e.preventDefault();
            e.stopPropagation();
          }
          startX = 0;
        },
        true
      );
    });

    /* ---------- Trust badge strip ---------- */
    $$('.flex.items-center.will-change-transform').forEach((track) => {
      if (track.style.width !== 'max-content') return;
      let x = 0;
      loop(() => {
        x -= 0.6;
        const half = track.scrollWidth / 2;
        if (Math.abs(x) >= half) x += half;
        track.style.transform = `translate3d(${x}px, 0, 0)`;
      });
    });

    /* ---------- Events scroll carousel ---------- */
    $$('.overflow-x-hidden.cursor-grab').forEach((box) => {
      const host = box.closest('.relative') || box.parentNode;
      let hover = false, drag = false, sx = 0, sl = 0, last = 0;
      loop((now) => {
        if (last && !hover && !drag) {
          box.scrollLeft += 0.6 * ((now - last) / 16);
          const half = box.scrollWidth / 2;
          if (box.scrollLeft >= half) box.scrollLeft -= half;
        }
        last = now;
      });
      on(host, 'mouseenter', () => (hover = true));
      on(host, 'mouseleave', () => (hover = false));
      on(box, 'pointerdown', (e) => {
        drag = true;
        sx = e.clientX;
        sl = box.scrollLeft;
        box.setPointerCapture(e.pointerId);
      });
      on(box, 'pointermove', (e) => {
        if (drag) box.scrollLeft = sl - (e.clientX - sx);
      });
      on(box, 'pointerup', () => (drag = false));
      on(box, 'pointercancel', () => (drag = false));
      const l = host.querySelector('[aria-label="Scroll left"]');
      const r = host.querySelector('[aria-label="Scroll right"]');
      if (l) on(l, 'click', () => box.scrollBy({ left: -320, behavior: 'smooth' }));
      if (r) on(r, 'click', () => box.scrollBy({ left: 320, behavior: 'smooth' }));
    });

    /* ---------- Training services slider (homepage) ---------- */
    $$('[style*="min-height: 360px"]').forEach((stage) => {
      const slides = Array.from(stage.children);
      const section = stage.closest('section');
      if (!slides.length || !section) return;
      let cur = 0, dir = 'next';
      const dots = $$('[aria-label^="Go to slide"]', section);
      const render = () => {
        slides.forEach((s, i) => {
          const a = i === cur;
          s.style.opacity = a ? '1' : '0';
          s.style.transform = a ? 'translateX(0) scale(1)' : dir === 'next' ? 'translateX(60px) scale(0.92)' : 'translateX(-60px) scale(0.92)';
          s.style.pointerEvents = a ? 'auto' : 'none';
          s.style.zIndex = a ? '2' : '1';
        });
        dots.forEach((d) => {
          const i = +d.getAttribute('aria-label').replace(/\D/g, '') - 1;
          const a = i === cur;
          const big = d.dataset.big ?? (d.dataset.big = /\bw-8\b|\bw-4\b/.test(d.className) ? '1' : '');
          d.className =
            'h-1.5 rounded-full transition-all duration-500 ' +
            (a ? 'bg-[#ca1254] ' + (big ? 'w-8' : 'w-6') : 'bg-white/20 ' + (big ? 'w-4 hover:bg-white/30' : 'w-3'));
        });
      };
      const go = (i, d) => {
        dir = d;
        cur = (i + slides.length) % slides.length;
        render();
      };
      const timer = setInterval(() => go(cur + 1, 'next'), 4000);
      cleanups.push(() => clearInterval(timer));
      $$('[aria-label="Previous slide"]', section).forEach((b) => on(b, 'click', () => go(cur - 1, 'prev')));
      $$('[aria-label="Next slide"]', section).forEach((b) => on(b, 'click', () => go(cur + 1, 'next')));
      dots.forEach((d) =>
        on(d, 'click', () => {
          const i = +d.getAttribute('aria-label').replace(/\D/g, '') - 1;
          go(i, i > cur ? 'next' : 'prev');
        })
      );
    });

    /* ---------- FAQ accordion ---------- */
    const setItem = (item, open) => {
      const st = open ? 'open' : 'closed';
      const content = item.querySelector('[data-slot="accordion-content"]');
      const btn = item.querySelector('button');
      const was = item.getAttribute('data-state');
      [item, item.querySelector('h3'), btn, content].forEach((el) => el.setAttribute('data-state', st));
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        content.hidden = false;
        content.style.setProperty('--radix-collapsible-content-height', content.scrollHeight + 'px');
      } else if (was === 'open') {
        content.style.setProperty('--radix-collapsible-content-height', content.scrollHeight + 'px');
        setTimeout(() => {
          if (content.getAttribute('data-state') === 'closed') content.hidden = true;
        }, 200);
      }
    };
    $$('[data-slot="accordion-trigger"]').forEach((btn) =>
      on(btn, 'click', () => {
        const item = btn.closest('[data-slot="accordion-item"]');
        const root = btn.closest('[data-slot="accordion"]');
        const willOpen = item.getAttribute('data-state') !== 'open';
        $$('[data-slot="accordion-item"]', root).forEach((it) => setItem(it, false));
        if (willOpen) setItem(item, true);
      })
    );

    /* ---------- Forms (UI only, nothing is sent) ---------- */
    $$('form').forEach((form) =>
      on(form, 'submit', (e) => {
        e.preventDefault();
        if (!form.noValidate && !form.checkValidity()) {
          form.reportValidity();
          return;
        }
        const btn = form.querySelector('[type="submit"]');
        if (!btn || btn.dataset.busy) return;
        const html = btn.innerHTML;
        btn.dataset.busy = '1';
        btn.textContent = /Subscribe/.test(html) ? 'Subscribed!' : 'Thank you! We’ll be in touch.';
        form.reset();
        const t = setTimeout(() => {
          btn.innerHTML = html;
          delete btn.dataset.busy;
        }, 3000);
        cleanups.push(() => clearTimeout(t));
      })
    );

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);
}
