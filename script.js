(() => {
  'use strict';

  const doc = document;
  const $$ = (sel, root = doc) => Array.from(root.querySelectorAll(sel));

  /* ---------- Год ---------- */
  $$('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Мобильное меню ---------- */
  const toggle = doc.querySelector('[data-menu-toggle]');
  const nav = doc.getElementById('site-nav');

  if (toggle && nav) {
    const setOpen = (open) => {
      doc.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    };

    toggle.addEventListener('click', () => {
      setOpen(!doc.body.classList.contains('menu-open'));
    });

    $$('a', nav).forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    doc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) setOpen(false);
    });
  }

  /* ---------- Появление блоков ---------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = $$('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------- Копирование адреса ---------- */
  const copyButtons = $$('[data-copy]');

  if (copyButtons.length) {
    const toast = doc.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    doc.body.appendChild(toast);

    let timer;

    const showToast = (message) => {
      toast.textContent = message;
      toast.classList.add('is-visible');
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
    };

    const copyText = async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        const field = doc.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        doc.body.appendChild(field);
        field.select();

        let copied = false;
        try {
          copied = doc.execCommand('copy');
        } catch (fallbackError) {
          copied = false;
        }

        field.remove();
        return copied;
      }
    };

    copyButtons.forEach((button) => {
      button.addEventListener('click', async () => {
        const value = button.getAttribute('data-copy') || '';
        const copied = await copyText(value);
        showToast(copied ? 'Адрес скопирован' : value);
      });
    });
  }

  /* ---------- ASCII-чёрная дыра ---------- */
  const initHole = (canvas) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const cols = 56;
    const rows = 34;
    const cellW = W / cols;
    const cellH = H / rows;
    const ramp = ' .:-=+*#%@';
    const fontSize = Math.ceil(cellH * 1.05);

    ctx.font = `${fontSize}px "Cascadia Mono", "SF Mono", Consolas, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const hash = (x, y) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };

    const draw = (time) => {
      ctx.fillStyle = '#0b0b0a';
      ctx.fillRect(0, 0, W, H);

      const ca = Math.cos(-0.35);
      const sa = Math.sin(-0.35);

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const nx = ((x + 0.5) / cols) * 2 - 1;
          const ny = ((y + 0.5) / rows) * 2 - 1;
          const radius = Math.hypot(nx, ny);
          let brightness = 0;

          // Аккреционный диск — плоский эллипс
          const dx = nx * ca - ny * sa;
          const dy = nx * sa + ny * ca;
          const ellipse = Math.hypot(dx, dy / 0.22);

          if (ellipse > 0.5 && ellipse < 1.2) {
            const band = 1 - Math.abs(ellipse - 0.86) / 0.34;
            const angle = Math.atan2(dy / 0.22, dx);
            const turbulence = 0.55 + 0.45 * Math.sin(angle * 3 + ellipse * 24 - time * 1.7);
            brightness += Math.max(0, band) * turbulence * 0.95;
          }

          // Фотонное кольцо
          brightness += Math.exp(-Math.pow((radius - 0.34) / 0.03, 2)) * 1.35;

          // Линзированная дуга над тенью
          if (ny < 0) {
            brightness += Math.exp(-Math.pow((radius - 0.52) / 0.055, 2)) * 0.55;
          }

          // Тень
          if (radius < 0.29) brightness *= 0.02;

          // Звёзды
          const star = hash(x, y);
          if (star > 0.982) {
            brightness += 0.22 + 0.3 * (0.5 + 0.5 * Math.sin(time * 2.2 + star * 90));
          }

          // Виньетка
          brightness *= 1 - Math.max(0, radius - 0.72) * 0.9;
          brightness = Math.max(0, Math.min(1.15, brightness));

          if (brightness < 0.06) continue;

          const index = Math.min(ramp.length - 1, Math.floor(brightness * ramp.length));
          const char = ramp[index];

          if (!char || char === ' ') continue;

          if (brightness > 0.82) {
            ctx.fillStyle = '#ff5a2c';
          } else if (brightness > 0.44) {
            ctx.fillStyle = '#efe9dc';
          } else {
            ctx.fillStyle = '#8b877d';
          }

          ctx.fillText(char, x * cellW + cellW / 2, y * cellH + cellH / 2);
        }
      }
    };

    let visible = true;
    let raf = 0;
    let last = 0;

    const loop = (now) => {
      raf = 0;
      if (!visible) return;

      if (now - last > 80) {
        draw(now / 1000);
        last = now;
      }

      raf = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (!raf && !reduceMotion) raf = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };

    draw(2.4);

    if (!reduceMotion) {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          visible = entries[0].isIntersecting;
          if (visible) start();
          else stop();
        }, { threshold: 0.01 });

        observer.observe(canvas);
      } else {
        start();
      }
    }
  };

  $$('canvas[data-ascii-hole]').forEach(initHole);

  window.__siteReady = true;
})();
