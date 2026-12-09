document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. 開場幕簾 (Preloader) 與 Hero 進場啟動
  // ==========================================
  const preloader = document.getElementById('preloader');
  const percentEl = document.getElementById('preloaderPercent');
  const progressEl = document.getElementById('preloaderProgress');

  function triggerHeroEntrance() {
    document.body.classList.add('hero-ready');
  }

  if (preloader && percentEl && progressEl) {
    let progress = 0;
    // 放慢讀數推進節奏 (約 1.1 ~ 1.2 秒完成)
    const timer = setInterval(() => {
      progress += Math.floor(Math.random() * 9) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(timer);

        percentEl.textContent = '100%';
        progressEl.style.width = '100%';

        // 讀到 100% 後停頓 0.32 秒，再緩緩拉開上下雙門
        setTimeout(() => {
          preloader.classList.add('is-opening');
          triggerHeroEntrance();

          // 配合 CSS 的 1.2s 轉場時間後移除幕簾
          setTimeout(() => {
            preloader.classList.add('is-done');
            preloader.style.display = 'none';
          }, 1250);
        }, 320);
      } else {
        percentEl.textContent = `${String(progress).padStart(2, '0')}%`;
        progressEl.style.width = `${progress}%`;
      }
    }, 65);
  } else {
    requestAnimationFrame(triggerHeroEntrance);
  }

  // ==========================================
  // 2. 滾動揭示動畫 (Scroll Reveal)
  // ==========================================
  const revealTargets = document.querySelectorAll(
    '.section-header, .service-item, .manifesto-title, .about-text-grid, .stats-row, .marquee-section-wrapper, .featured-showcase-wrapper, .footer-cta, .footer-bottom'
  );

  revealTargets.forEach((el) => {
    el.classList.add('reveal-up');
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));

  // ==========================================
  // 3. About 數據指標跳動 (1996 / 360°) - 放慢至 2.2 秒
  // ==========================================
  const statNums = document.querySelectorAll('.stat-num');
  let statsAnimated = false;

  function animateNumber(el, start, end, suffix = '', duration = 2200) {
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo 減速定格曲線
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(start + (end - start) * ease);

      el.textContent = `${currentVal}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = `${end}${suffix}`;
      }
    }

    requestAnimationFrame(update);
  }

  const statsRow = document.querySelector('.stats-row');
  if (statsRow && statNums.length) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
          statsAnimated = true;
          statNums.forEach((numEl) => {
            const rawText = numEl.textContent.trim();
            if (rawText === '1996') {
              animateNumber(numEl, 1920, 1996, '', 2200);
            } else if (rawText === '360°') {
              animateNumber(numEl, 0, 360, '°', 2400);
            }
          });
          statsObserver.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    statsObserver.observe(statsRow);
  }

  // ==========================================
  // 4. Navbar 滾動樣式 & 行動版漢堡選單
  // ==========================================
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileMenuBtn.classList.toggle('open');
      mobileDrawer.classList.toggle('open');
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('open');
        mobileDrawer.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (navbar && !navbar.contains(e.target)) {
        mobileMenuBtn.classList.remove('open');
        mobileDrawer.classList.remove('open');
      }
    });
  }

  // ==========================================
  // 5. Featured Works 輪播切換
  // ==========================================
  const slides = document.querySelectorAll('.featured-slide');
  const prevBtn = document.getElementById('prevWorkBtn');
  const nextBtn = document.getElementById('nextWorkBtn');
  const counter = document.getElementById('workCounter');
  let currentIndex = 0;

  function updateSlider(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    if (counter) {
      counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }
  }

  if (slides.length && prevBtn && nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider(currentIndex);
    });

    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlider(currentIndex);
    });
  }

  // ==========================================
  // 6. 統一管理 Scroll 監聽 (Navbar + Back to Top)
  // ==========================================
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener(
    'scroll',
    () => {
      const scrollY = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', scrollY > 50);
      if (backToTopBtn) backToTopBtn.classList.toggle('show', scrollY > 300);
    },
    { passive: true }
  );

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
	
	// ==========================================
  // 7. 工業精密十字準星游標 (Custom Cursor)
  // ==========================================
  const cursorWrapper = document.getElementById('customCursor');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (cursorWrapper && cursorDot && cursorRing && isFinePointer) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let isCursorVisible = false;

    // 追蹤滑鼠即時座標
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isCursorVisible) {
        isCursorVisible = true;
        cursorWrapper.classList.add('is-active');
      }

      // 中心點即時跟隨
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }, { passive: true });

    // 外框使用 Lerp 慣性平滑跟隨
    function renderCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;

      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    // 滑鼠移出/移入視窗時淡出/淡入
    document.addEventListener('mouseleave', () => {
      isCursorVisible = false;
      cursorWrapper.classList.remove('is-active');
    });

    document.addEventListener('mouseenter', () => {
      isCursorVisible = true;
      cursorWrapper.classList.add('is-active');
    });

    // 點擊按壓回饋
    document.addEventListener('mousedown', () => cursorWrapper.classList.add('is-pressed'));
    document.addEventListener('mouseup', () => cursorWrapper.classList.remove('is-pressed'));

    // 情境互動偵測 (利用事件委派，動態元素也有效)
    document.addEventListener('mouseover', (e) => {
      const viewTarget = e.target.closest('.marquee-card, .featured-img');
      const interactiveTarget = e.target.closest('a, button, .slider-btn');

      if (viewTarget) {
        cursorWrapper.classList.add('is-view');
        cursorWrapper.classList.remove('is-hover');
      } else if (interactiveTarget) {
        cursorWrapper.classList.add('is-hover');
        cursorWrapper.classList.remove('is-view');
      } else {
        cursorWrapper.classList.remove('is-hover', 'is-view');
      }
    });
  }
});