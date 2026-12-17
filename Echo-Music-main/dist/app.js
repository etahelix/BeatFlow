/**
 * BeatFlow Official Portal JavaScript
 * Domain: beatflow.srecieee.org
 * Owner: main
 */

document.addEventListener('DOMContentLoaded', () => {
  initPlatformDetection();
  initDesktopSidebar();
  initMobileAppNav();
  initTabNavigation();
  initMusicShareDeepLinkHandler();
  initCopyButtons();
  initUpdateBadge();
  init3DEffects();
  initGlassSliders();
});

// Position a Liquid Glass Slider behind the active nav item
function moveGlassSlider(container, activeEl) {
  if (!container || !activeEl) return;
  const slider = container.querySelector('.glass-slider');
  if (!slider) return;
  if (activeEl.offsetWidth === 0 || activeEl.offsetHeight === 0) return;

  slider.style.width = `${activeEl.offsetWidth}px`;
  slider.style.height = `${activeEl.offsetHeight}px`;
  slider.style.transform = `translate3d(${activeEl.offsetLeft}px, ${activeEl.offsetTop}px, 0)`;
  slider.style.opacity = '1';
}

function initGlassSliders() {
  const configs = [
    { containerId: 'desktop-sidebar-nav', itemSelector: '.sidebar-link.active' },
    { containerId: 'platform-tabs-nav', itemSelector: '.tab-btn.active' },
    { containerId: 'mobile-bottom-nav', itemSelector: '.mobile-nav-btn.active' }
  ];

  function refreshAll() {
    configs.forEach(({ containerId, itemSelector }) => {
      const container = document.getElementById(containerId);
      if (container) {
        moveGlassSlider(container, container.querySelector(itemSelector));
      }
    });
  }

  requestAnimationFrame(refreshAll);
  window.addEventListener('resize', refreshAll, { passive: true });
}

// Desktop Sidebar Active State & Smooth Scroll
function initDesktopSidebar() {
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  if (!sidebarLinks.length) return;

  const sidebarContainer = document.getElementById('desktop-sidebar-nav');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
      sidebarLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      moveGlassSlider(sidebarContainer, link);
    });
  });

  // Update active sidebar link on scroll
  const sections = ['overview', 'player-studio', 'features', 'download-android', 'download-apple', 'download-mac', 'download-linux', 'download-windows', 'extensions'];
  window.addEventListener('scroll', () => {
    if (window.innerWidth <= 900) return;
    let current = 'overview';
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = id;
        }
      }
    }
    let activeLink = null;
    sidebarLinks.forEach(l => {
      const isMatch = l.getAttribute('data-section') === current;
      l.classList.toggle('active', isMatch);
      if (isMatch) activeLink = l;
    });
    if (activeLink) moveGlassSlider(sidebarContainer, activeLink);
  }, { passive: true });
}

// Phone UI Bottom Navigation (Active on <= 900px)
function initMobileAppNav() {
  const navBtns = document.querySelectorAll('.mobile-nav-btn');
  const views = document.querySelectorAll('.mobile-view');
  if (!navBtns.length || !views.length) return;

  const mobileNavContainer = document.getElementById('mobile-bottom-nav');
  function switchMobileTab(tabName) {
    let activeBtn = null;
    navBtns.forEach(btn => {
      const isMatch = btn.getAttribute('data-mobile-tab') === tabName;
      btn.classList.toggle('active', isMatch);
      if (isMatch) activeBtn = btn;
    });
    if (activeBtn) moveGlassSlider(mobileNavContainer, activeBtn);

    views.forEach(view => {
      view.classList.toggle('active-mobile-view', view.getAttribute('data-mobile-view') === tabName);
    });
    if (tabName === 'apps') {
      const tabsContainer = document.getElementById('platform-tabs-nav');
      if (tabsContainer) {
        requestAnimationFrame(() => moveGlassSlider(tabsContainer, tabsContainer.querySelector('.tab-btn.active')));
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-mobile-tab');
      switchMobileTab(targetTab);
    });
  });

  // Quick jump buttons on mobile & quick OS matrix (e.g., "All Platforms", "Apple iOS")
  document.querySelectorAll('[data-jump-mobile]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        const targetTab = el.getAttribute('data-jump-mobile');
        switchMobileTab(targetTab);
      }
    });
  });

  document.querySelectorAll('[data-jump-platform]').forEach(el => {
    el.addEventListener('click', (e) => {
      const targetId = el.getAttribute('data-jump-platform');
      if (window.innerWidth <= 900) {
        e.preventDefault();
        switchMobileTab('apps');
        setTimeout(() => {
          const targetEl = document.getElementById(targetId);
          if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    });
  });

  const mobileHeaderDl = document.getElementById('mobile-header-dl');
  if (mobileHeaderDl) {
    mobileHeaderDl.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        switchMobileTab('apps');
        setTimeout(() => {
          const androidSec = document.getElementById('download-android');
          if (androidSec) androidSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    });
  }

  const heroPrimaryBtn = document.getElementById('hero-primary-download');
  if (heroPrimaryBtn) {
    heroPrimaryBtn.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        const href = heroPrimaryBtn.getAttribute('href') || '#download-android';
        switchMobileTab('apps');
        setTimeout(() => {
          const targetEl = document.querySelector(href);
          if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    });
  }
}

// Working 3D Tilt (Mouse + Phone Touch + Gyroscope) & 3D Scroll Reveal
function init3DEffects() {
  const heroDevice = document.getElementById('hero-3d-device');
  const tiltTargets = document.querySelectorAll('.tilt-3d, .card, .feature-item');

  function applyTilt(el, clientX, clientY, maxDeg) {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    const rotY = (x * maxDeg * 2).toFixed(2);
    const rotX = (-y * maxDeg * 2).toFixed(2);
    el.style.animation = 'none';
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
  }

  function resetTilt(el) {
    el.style.transform = '';
    if (el.id === 'hero-3d-device') {
      el.style.animation = 'float3d 6s ease-in-out infinite';
    }
  }

  tiltTargets.forEach(el => {
    const maxDeg = el.id === 'hero-3d-device' ? 10 : 5;

    el.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') {
        applyTilt(el, e.clientX, e.clientY, maxDeg);
      }
    });
    el.addEventListener('pointerleave', () => resetTilt(el));

    // Phone touch 3D tilt
    el.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        applyTilt(el, e.touches[0].clientX, e.touches[0].clientY, maxDeg);
      }
    }, { passive: true });

    el.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        applyTilt(el, e.touches[0].clientX, e.touches[0].clientY, maxDeg);
      }
    }, { passive: true });

    el.addEventListener('touchend', () => resetTilt(el), { passive: true });
  });

  // Subtle Phone Gyroscope 3D Parallax on Hero Device
  if (heroDevice && window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
      if (e.gamma === null || e.beta === null) return;
      const rotY = Math.max(-10, Math.min(10, e.gamma * 0.25)).toFixed(2);
      const rotX = Math.max(-10, Math.min(10, (e.beta - 45) * 0.2)).toFixed(2);
      heroDevice.style.animation = 'none';
      heroDevice.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    }, { passive: true });
  }

  // 3D Scroll Reveal for Cards & Features
  const revealItems = document.querySelectorAll('.card, .feature-item');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealItems.forEach(item => {
      item.classList.add('reveal-3d');
      observer.observe(item);
    });
  }
}

// Detect User's Operating System & Device
function initPlatformDetection() {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  let detectedPlatform = 'android';

  if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
    detectedPlatform = 'apple';
  } else if (/Macintosh|Mac OS X/.test(userAgent)) {
    detectedPlatform = 'mac';
  } else if (/Windows/.test(userAgent)) {
    detectedPlatform = 'windows';
  } else if (/Linux/.test(userAgent) && !/Android/.test(userAgent)) {
    detectedPlatform = 'linux';
  } else if (/Android/.test(userAgent)) {
    detectedPlatform = 'android';
  }

  const config = {
    android: { label: 'Download APK for Android', short: 'Get APK', href: '#download-android' },
    apple: { label: 'Get BeatFlow for Apple iOS', short: 'Get iOS', href: '#download-apple' },
    mac: { label: 'Download for Apple Mac', short: 'Get Mac', href: '#download-mac' },
    linux: { label: 'Download for Linux', short: 'Get Linux', href: '#download-linux' },
    windows: { label: 'Download for Windows', short: 'Get Win', href: '#download-windows' }
  };

  const target = config[detectedPlatform] || config.android;

  const heroPrimaryBtn = document.getElementById('hero-primary-download');
  if (heroPrimaryBtn) {
    heroPrimaryBtn.innerHTML = `<span>${target.label}</span>`;
    heroPrimaryBtn.setAttribute('href', target.href);
  }

  const sidebarQuickDl = document.getElementById('sidebar-quick-dl');
  if (sidebarQuickDl) {
    sidebarQuickDl.textContent = target.label;
    sidebarQuickDl.setAttribute('href', target.href);
  }

  const mobileHeaderDl = document.getElementById('mobile-header-dl');
  if (mobileHeaderDl) {
    mobileHeaderDl.textContent = target.short;
    mobileHeaderDl.setAttribute('href', target.href);
  }
}

// Category & Platform Tab Switching
function initTabNavigation() {
  const tabs = document.querySelectorAll('.tab-btn');
  const sections = document.querySelectorAll('.downloads-group .platform-section');

  const tabsContainer = document.getElementById('platform-tabs-nav');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetCategory = tab.getAttribute('data-target');

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      moveGlassSlider(tabsContainer, tab);

      if (targetCategory === 'all') {
        sections.forEach(sec => { sec.style.display = 'block'; });
      } else {
        sections.forEach(sec => {
          if (sec.id === targetCategory) {
            sec.style.display = 'block';
            sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            sec.style.display = 'none';
          }
        });
      }
    });
  });
}

// Music Sharing Deep Link & Web Player Handler
function initMusicShareDeepLinkHandler() {
  const urlParams = new URLSearchParams(window.location.search);
  const videoId = urlParams.get('v');
  const playlistId = urlParams.get('list');
  const banner = document.getElementById('shared-music-banner');
  const sharedTitle = document.getElementById('shared-title');
  const openAppBtn = document.getElementById('shared-open-app-btn');
  const playWebBtn = document.getElementById('shared-play-web-btn');

  if (videoId || playlistId) {
    if (banner) banner.style.display = 'flex';
    const trackText = videoId ? `Shared Track: ${videoId}` : `Shared Playlist: ${playlistId}`;
    if (sharedTitle) sharedTitle.textContent = trackText;

    if (openAppBtn) {
      const targetParam = videoId ? `watch?v=${videoId}` : `playlist?list=${playlistId}`;
      openAppBtn.href = `intent://beatflow.srecieee.org/${targetParam}#Intent;scheme=https;package=echo.music.iad1tya;end`;
      openAppBtn.addEventListener('click', () => {
        showToast('Opening BeatFlow Mobile App...');
      });
    }

    if (playWebBtn && videoId) {
      playWebBtn.addEventListener('click', () => {
        openWebAudioPreview(videoId);
      });
    }
  }
}

// Interactive Audio Preview Player (inline inside Web Player card)
function openWebAudioPreview(videoId) {
  const embedBox = document.getElementById('inline-player-embed');
  const iframe = document.getElementById('inline-player-iframe');
  const titleEl = document.getElementById('inline-player-title');
  const openAppLink = document.getElementById('inline-open-app-link');
  const closeBtn = document.getElementById('inline-close-btn');

  if (embedBox && iframe) {
    if (titleEl) titleEl.textContent = `Playing · ${videoId}`;
    if (openAppLink) {
      openAppLink.href = `intent://beatflow.srecieee.org/watch?v=${videoId}#Intent;scheme=https;package=echo.music.iad1tya;end`;
    }
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
    embedBox.style.display = 'block';

    if (closeBtn && !closeBtn.dataset.bound) {
      closeBtn.dataset.bound = 'true';
      closeBtn.addEventListener('click', () => {
        iframe.src = '';
        embedBox.style.display = 'none';
      });
    }
    return;
  }
}

// Copy-to-Clipboard functionality
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetText = btn.getAttribute('data-copy');
      if (targetText) {
        navigator.clipboard.writeText(targetText).then(() => {
          showToast('Copied to clipboard!');
          const origText = btn.textContent;
          btn.textContent = '✓ Copied';
          setTimeout(() => {
            btn.textContent = origText;
          }, 2000);
        });
      }
    });
  });
}

// Dynamic Update & Version Badge
function initUpdateBadge() {
  fetch('/api/updates/latest.json')
    .then(res => res.json())
    .then(data => {
      if (data && data.tag_name) {
        const versionBadges = document.querySelectorAll('.dynamic-version-tag');
        versionBadges.forEach(badge => {
          badge.textContent = data.tag_name;
        });
      }
    })
    .catch(() => {
      // Fallback: remains v1.4.10
    });
}

// Custom Toast notification
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Trigger APK / Software Download
function downloadPackage(filename, platformName) {
  showToast(`Downloading ${platformName} package (${filename})...`);
}

// Lossless Mode Toggle for Web Media Player
let isLosslessModeOn = true;
function toggleLosslessMode() {
  isLosslessModeOn = !isLosslessModeOn;
  const btn = document.getElementById('btn-lossless-toggle');
  const badge = document.getElementById('player-quality-badge');
  const bitrate = document.getElementById('player-bitrate-label');

  if (btn) btn.classList.toggle('active', isLosslessModeOn);
  if (badge) {
    badge.textContent = isLosslessModeOn ? 'FLAC 24-BIT LOSSLESS' : '320 KBPS HIGH QUALITY';
    badge.classList.toggle('lossless', isLosslessModeOn);
  }
  if (bitrate) {
    bitrate.textContent = isLosslessModeOn ? '1411 kbps FLAC' : '320 kbps AAC/Opus';
    bitrate.style.color = isLosslessModeOn ? '#00e676' : '#ff375f';
  }
  showToast(isLosslessModeOn ? '✓ Lossless Mode Enabled (Hi-Res FLAC)' : 'Lossless Mode Off (320 kbps)');
}
