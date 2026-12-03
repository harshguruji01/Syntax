(() => {
  // Theme persistence
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('syntax-theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);

  const themeBtn = document.getElementById('themeToggle');
  const updateThemeIcon = () => {
    if (!themeBtn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    themeBtn.textContent = isLight ? '🌙' : '☀️';
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  };
  updateThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('syntax-theme', next);
      updateThemeIcon();
    });
  }

  // Mobile navigation
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Highlight active nav item
  const currentPath = window.location.pathname.replace(/index\.html$/, '');
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath || (href === '/' && (currentPath === '' || currentPath === '/'))) {
      link.classList.add('active');
    }
  });

  // OS detection for Upcoming Download CTA
  const osBadge = document.getElementById('detectedOsText');
  if (osBadge) {
    const ua = navigator.userAgent.toLowerCase();
    let osName = 'Desktop (Windows / macOS / Linux)';
    if (ua.includes('win')) osName = 'Windows (x64 / ARM64)';
    else if (ua.includes('mac')) osName = 'macOS (Apple Silicon & Intel)';
    else if (ua.includes('linux')) osName = 'Linux (.deb & AppImage)';
    osBadge.textContent = `Upcoming Build for ${osName}`;
  }
})();
