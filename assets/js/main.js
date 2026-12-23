/* ============================================================
   PRIYANSHU LOHAR — MOTION ENGINE & INTERACTIVITY
   Soft sage/buttercream canvas, transitions, modals & reveals
   ============================================================ */

(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const savedMotion = localStorage.getItem('pl_motion_pref');
  let isReducedMotion = savedMotion ? savedMotion === 'reduced' : prefersReduced;

  function applyMotionState() {
    document.body.classList.toggle('motion-reduced', isReducedMotion);
    document.querySelectorAll('.motion-toggle').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(!isReducedMotion));
      const label = btn.querySelector('.motion-toggle__text');
      if (label) label.textContent = isReducedMotion ? 'Motion: Subtle' : 'Motion: On';
    });
  }

  /* ----------------------------------------------------------
     1. PAGE TRANSITION CURTAIN
     ---------------------------------------------------------- */
  function initPageTransitions() {
    const curtain = document.querySelector('.page-transition');
    if (!curtain) return;

    if (sessionStorage.getItem('pl_transitioning') === '1') {
      sessionStorage.removeItem('pl_transitioning');
      curtain.classList.add('is-entering');
      const titleEl = curtain.querySelector('.page-transition__title');
      if (titleEl) titleEl.textContent = document.body.dataset.pageTitle || 'Loading';
      requestAnimationFrame(() => {
        setTimeout(() => {
          curtain.classList.remove('is-entering');
          curtain.classList.add('is-leaving');
          setTimeout(() => curtain.classList.remove('is-leaving'), 500);
        }, 110);
      });
    }

    document.querySelectorAll('a[data-transition]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') {
          return;
        }
        const currentFile = window.location.pathname.split('/').pop() || 'index.html';
        if (href === currentFile || isReducedMotion) return;

        e.preventDefault();
        const label = link.dataset.transition || link.textContent.trim();
        const titleEl = curtain.querySelector('.page-transition__title');
        if (titleEl) titleEl.textContent = label;

        curtain.classList.remove('is-leaving');
        curtain.classList.add('is-entering');
        sessionStorage.setItem('pl_transitioning', '1');

        setTimeout(() => {
          window.location.href = href;
        }, 400);
      });
    });
  }

  /* ----------------------------------------------------------
     2. SUBTLE SAGE & GOLD INTERACTIVE CANVAS
     ---------------------------------------------------------- */
  function initCanvas() {
    const canvas = document.getElementById('motion-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: -9999, y: -9999, active: false };
    const count = Math.min(36, Math.max(18, Math.floor(width / 42)));

    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      r: Math.random() * 2 + 1.4,
      tint: i % 3 === 0 ? 'yellow' : 'green'
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouse.active = false;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      if (!isReducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 150 && dist > 1) {
              n.x += (dx / dist) * 0.14;
              n.y += (dy / dist) * 0.14;
            }
          }

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 140) {
              const alpha = (1 - dist / 140) * 0.14;
              ctx.strokeStyle = `rgba(46, 111, 74, ${alpha})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = n.tint === 'yellow' ? 'rgba(220, 180, 62, 0.45)' : 'rgba(65, 138, 92, 0.35)';
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ----------------------------------------------------------
     3. SCROLL PROGRESS & TIMELINE RAIL
     ---------------------------------------------------------- */
  function initScrollEffects() {
    const header = document.querySelector('.site-header');
    const progressBar = document.querySelector('.scroll-progress');
    const timeline = document.querySelector('.timeline');
    const timelineProgress = document.querySelector('.timeline__progress');

    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (header) header.classList.toggle('is-scrolled', scrollTop > 20);
      if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

      if (timeline && timelineProgress) {
        const rect = timeline.getBoundingClientRect();
        const viewMid = window.innerHeight * 0.65;
        const filled = Math.min(rect.height, Math.max(0, viewMid - rect.top));
        timelineProgress.style.height = `${filled}px`;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------------------------------------
     4. SCROLL REVEAL & SKILL BARS
     ---------------------------------------------------------- */
  function initReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (isReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      document.querySelectorAll('.skill-bar__fill').forEach((bar) => {
        bar.style.width = bar.dataset.level || '85%';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.querySelectorAll('.skill-bar__fill').forEach((bar) => {
              bar.style.width = bar.dataset.level || '85%';
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));

    document.querySelectorAll('.skill-bar__fill').forEach((bar) => {
      if (!bar.closest('.reveal')) {
        setTimeout(() => (bar.style.width = bar.dataset.level || '85%'), 220);
      }
    });
  }

  /* ----------------------------------------------------------
     5. SPOTLIGHT, SOFT TILT & MAGNETIC BUTTONS
     ---------------------------------------------------------- */
  function initInteractiveSurfaces() {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);

        if (card.hasAttribute('data-tilt') && !isReducedMotion) {
          const rx = ((e.clientY - rect.top - rect.height / 2) / rect.height) * -3.5;
          const ry = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 3.5;
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        }
      });
      card.addEventListener('mouseleave', () => {
        if (card.hasAttribute('data-tilt')) card.style.transform = '';
      });
    });

    document.querySelectorAll('.btn--magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        if (isReducedMotion) return;
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------
     6. MOBILE MENU
     ---------------------------------------------------------- */
  function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ----------------------------------------------------------
     7. HERO ROLE TICKER
     ---------------------------------------------------------- */
  function initHeroWidgets() {
    const roleEl = document.getElementById('role-ticker');
    const roles = window.PORTFOLIO_DATA?.profile?.roles || ['AI Application Developer'];
    if (!roleEl) return;

    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx];
      if (isReducedMotion) {
        roleEl.textContent = roles[0];
        return;
      }
      if (!deleting) {
        roleEl.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 55);
      } else {
        roleEl.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 30);
      }
    }
    tick();
  }

  /* ----------------------------------------------------------
     8. PROJECTS FILTER & IN-DEPTH MODAL WITH GALLERY
     ---------------------------------------------------------- */
  function initProjects() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card[data-category]');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.dataset.filter;
        cards.forEach((card) => {
          const cats = (card.dataset.category || '').split(/\s+/);
          const group = card.dataset.group || '';
          const match = filter === 'all' || cats.includes(filter) || group === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) card.classList.add('is-visible');
        });

        document.querySelectorAll('[data-project-section]').forEach((section) => {
          const visibleCount = section.querySelectorAll('.project-card:not(.is-hidden)').length;
          section.style.display = visibleCount > 0 ? '' : 'none';
        });
      });
    });

    const backdrop = document.getElementById('project-modal');
    if (!backdrop) return;
    const modalBody = document.getElementById('modal-body');
    const closeBtn = backdrop.querySelector('.modal-close');

    function closeModal() {
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    function openModal(projectId) {
      const p = window.PORTFOLIO_DATA?.projects?.find((item) => item.id === projectId);
      if (!p || !modalBody) return;

      const badgeClass = p.statusType === 'live' ? 'tag tag--live' : 'tag tag--yellow';
      const galleryHtml = p.gallery && p.gallery.length
        ? `<div class="modal-gallery">${p.gallery.map((g) => `<figure><img src="${g.src}" alt="${g.caption}" /><figcaption>${g.caption}</figcaption></figure>`).join('')}</div>`
        : '';

      const workflowHtml = p.workflow
        .map((step, i) =>
          i < p.workflow.length - 1
            ? `<span class="modal-flow__step">${step}</span><span class="modal-flow__arrow">→</span>`
            : `<span class="modal-flow__step">${step}</span>`
        )
        .join('');

      const approachHtml = p.approach.map((a) => `<li>${a}</li>`).join('');
      const techHtml = p.tech.map((t) => `<span class="tag tag--green">${t}</span>`).join('');

      const liveBtn = p.liveUrl
        ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">${p.liveLabel || 'Open Live Demo'} <span class="btn__arrow">↗</span></a>`
        : '';
      const ghBtn = p.githubUrl
        ? `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--yellow">View GitHub Repo ↗</a>`
        : '';

      modalBody.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <span class="tag">${p.categoryLabel}</span>
          <span class="${badgeClass}">${p.status}</span>
        </div>
        <h2 style="font-family:var(--font-display);font-size:clamp(1.6rem,3.4vw,2.2rem);line-height:1.15;letter-spacing:-0.025em;padding-right:40px;">${p.title}</h2>
        <p style="margin-top:12px;color:var(--text-secondary);font-size:0.99rem;">${p.summary}</p>
        ${galleryHtml}

        <div class="modal-section">
          <h4>The Challenge</h4>
          <p style="color:var(--text-secondary);font-size:0.95rem;">${p.challenge}</p>
        </div>

        <div class="modal-section">
          <h4>Architecture &amp; Solution</h4>
          <p style="color:var(--text-secondary);font-size:0.95rem;">${p.solution}</p>
          <div class="modal-flow">${workflowHtml}</div>
        </div>

        <div class="modal-section">
          <h4>Key Implementation Details</h4>
          <ul class="detail-list" style="margin-top:6px;">${approachHtml}</ul>
        </div>

        <div class="modal-section">
          <h4>Outcome</h4>
          <p style="color:var(--green-dark);background:var(--surface-green);padding:12px 16px;border-radius:12px;border-left:3px solid var(--green);font-size:0.94rem;">${p.outcome}</p>
        </div>

        <div class="modal-section">
          <h4>Tech Stack</h4>
          <div class="tag-list">${techHtml}</div>
        </div>

        <div class="modal-section" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
          ${liveBtn}
          ${ghBtn}
          <a href="contact.html" class="btn btn--secondary" data-transition="Contact">Discuss This Project</a>
        </div>
      `;

      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    document.querySelectorAll('[data-project-id]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openModal(el.dataset.projectId);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal();
    });
  }

  /* ----------------------------------------------------------
     9. TOAST, COPY & CONTACT FORM
     ---------------------------------------------------------- */
  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('is-visible'), 2500);
  }

  function initContact() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const text = btn.dataset.copy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast(`Copied: ${text}`));
        } else {
          showToast(`Selected: ${text}`);
        }
      });
    });

    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (form && feedback) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = form.querySelector('#name').value.trim();
        const email = form.querySelector('#email').value.trim();
        const message = form.querySelector('#message').value.trim();
        if (!name || !email || !message) return;

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
        const mailto = `mailto:priyanshulohar18@gmail.com?subject=${encodeURIComponent(
          `Portfolio Inquiry from ${name}`
        )}&body=${encodeURIComponent(`Hi Priyanshu,\n\n${message}\n\n- ${name} (${email})`)}`;

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }
        feedback.className = 'form-feedback';
        feedback.innerHTML = '';

        try {
          const response = await fetch('https://formsubmit.co/ajax/priyanshulohar18@gmail.com', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              name,
              email,
              message,
              _subject: `Portfolio Inquiry from ${name}`,
              _template: 'table',
              _captcha: 'false'
            })
          });

          const result = await response.json().catch(() => ({}));
          if (!response.ok || result.success === 'false' || result.success === false) {
            throw new Error(result.message || 'Unable to send message right now.');
          }

          feedback.className = 'form-feedback is-success';
          feedback.innerHTML = `Thanks, <strong>${name.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</strong>! Your message has been sent to <strong>priyanshulohar18@gmail.com</strong>. I'll get back to you soon.`;
          showToast('Message sent successfully!');
          form.reset();
        } catch (err) {
          feedback.className = 'form-feedback is-error';
          feedback.innerHTML = `Could not send automatically. Please <a href="${mailto}" style="text-decoration:underline;font-weight:700;color:inherit;">send it via your email app</a> or try again.`;
          showToast('Could not send message. Please try again.');
          console.error('Contact form submission failed:', err);
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
        }
      });
    }
  }
  /* ----------------------------------------------------------
     10. MOTION TOGGLE & BOOT
     ---------------------------------------------------------- */
  function initMotionToggle() {
    document.querySelectorAll('.motion-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        isReducedMotion = !isReducedMotion;
        localStorage.setItem('pl_motion_pref', isReducedMotion ? 'reduced' : 'on');
        applyMotionState();
        showToast(isReducedMotion ? 'Subtle motion mode enabled' : 'Full motion effects enabled');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyMotionState();
    initPageTransitions();
    initCanvas();
    initScrollEffects();
    initReveals();
    initInteractiveSurfaces();
    initMobileMenu();
    initHeroWidgets();
    initProjects();
    initContact();
    initMotionToggle();
  });
})();
