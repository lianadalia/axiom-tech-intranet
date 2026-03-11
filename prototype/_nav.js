/**
 * Axiom Tech Intranet — Shared Navigation
 * Injects top navbar and left sidebar into every page.
 * Auto-detects active page from filename.
 */
(function () {
  // Figma capture script injection
  var _fcs = document.createElement('script');
  _fcs.src = 'https://mcp.figma.com/mcp/html-to-design/capture.js';
  _fcs.async = true;
  document.head.appendChild(_fcs);

  const page = window.location.pathname.split('/').pop() || 'index.html';

  const navItems = [
    { href: 'index.html',            icon: '🏠', label: 'Home',           id: 'index.html' },
    { href: 'search.html',           icon: '🔍', label: 'Search',         id: 'search.html' },
    { href: 'it-help.html',          icon: '💻', label: 'IT Help',        id: 'it-help.html', badge: '2' },
    { href: 'knowledge-article.html',icon: '📚', label: 'Knowledge Base', id: 'knowledge-article.html' },
    { href: 'onboarding.html',       icon: '🚀', label: 'Onboarding',     id: 'onboarding.html' },
    { href: 'profile.html',          icon: '👥', label: 'People',         id: 'profile.html' },
    { href: 'project.html',          icon: '📊', label: 'Projects',       id: 'project.html' },
    { href: 'hr-policies.html',      icon: '📋', label: 'HR & Policies',  id: 'hr-policies.html', badge: '1' },
  ];

  /* ── Navbar ──────────────────────────────────────────────── */
  const navbar = document.createElement('nav');
  navbar.id = 'app-navbar';
  navbar.innerHTML = `
    <a href="index.html" class="navbar-logo">
      <div class="navbar-logo-icon">A</div>
      <span>Axiom</span>
    </a>

    <div class="navbar-search">
      <div class="navbar-search-wrap">
        <span class="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search anything… (Ctrl+K)"
          onkeydown="if(event.key==='Enter'&&this.value){window.location='search.html?q='+encodeURIComponent(this.value);}"
          id="global-search-input"
        />
      </div>
    </div>

    <div class="navbar-actions">
      <button class="navbar-icon-btn" title="My Tools" onclick="alert('My Tools — coming soon')">
        ⊞
      </button>
      <button class="navbar-icon-btn" title="Notifications" onclick="alert('Notifications — 3 unread')">
        🔔
        <span class="navbar-badge">3</span>
      </button>
      <div class="navbar-user" onclick="window.location='profile.html'">
        <div class="avatar avatar-sm av-blue" title="Alex Johnson">AJ</div>
        <div>
          <div class="navbar-user-name">Alex Johnson</div>
          <div class="navbar-user-role">Senior Developer</div>
        </div>
      </div>
    </div>
  `;

  /* ── Sidebar ─────────────────────────────────────────────── */
  const sidebar = document.createElement('aside');
  sidebar.id = 'app-sidebar';

  const navHtml = navItems.map(item => {
    const isActive = (item.id === page) || (page === '' && item.id === 'index.html');
    const badgeHtml = item.badge
      ? `<span class="nav-badge">${item.badge}</span>`
      : '';
    return `
      <a href="${item.href}" class="sidebar-nav-item${isActive ? ' active' : ''}">
        <span class="nav-icon">${item.icon}</span>
        <span>${item.label}</span>
        ${badgeHtml}
      </a>`;
  }).join('');

  sidebar.innerHTML = `
    <div class="sidebar-section">
      <div class="sidebar-section-label">Main</div>
      ${navHtml}
    </div>

    <div class="sidebar-divider"></div>

    <div class="sidebar-section">
      <div class="sidebar-section-label">Quick Links</div>
      <a href="it-help.html#raise" class="sidebar-nav-item">
        <span class="nav-icon">🎫</span>
        <span>Raise a Ticket</span>
      </a>
      <a href="search.html" class="sidebar-nav-item">
        <span class="nav-icon">📁</span>
        <span>My Bookmarks</span>
      </a>
      <a href="it-help.html#tickets" class="sidebar-nav-item">
        <span class="nav-icon">📬</span>
        <span>My Tickets</span>
      </a>
    </div>

    <div class="sidebar-divider"></div>

    <div style="padding: 8px 16px;">
      <div style="background: #EFF6FF; border-radius: 8px; padding: 10px 12px;">
        <div style="font-size: 11px; font-weight: 600; color: #2563EB; margin-bottom: 4px;">💡 Tip</div>
        <div style="font-size: 11px; color: #64748B; line-height: 1.4;">Press <kbd style="background:#E2E8F0;border-radius:3px;padding:1px 4px;font-size:10px;">Ctrl+K</kbd> to search anywhere</div>
      </div>
    </div>

    <div class="sidebar-footer">
      <div style="display:flex;align-items:center;gap:8px;">
        <div class="avatar avatar-sm av-blue">AJ</div>
        <div>
          <div style="font-size:12px;font-weight:600;">Alex Johnson</div>
          <div style="font-size:11px;color:#64748B;">Senior Developer · Platform Eng</div>
        </div>
      </div>
      <div style="margin-top:8px;display:flex;gap:6px;">
        <a href="profile.html" style="font-size:11px;color:#2563EB;">My Profile</a>
        <span style="color:#E2E8F0">·</span>
        <a href="#" style="font-size:11px;color:#64748B;">Settings</a>
        <span style="color:#E2E8F0">·</span>
        <a href="#" style="font-size:11px;color:#64748B;">Sign Out</a>
      </div>
    </div>
  `;

  /* ── Wrap main content ───────────────────────────────────── */
  const existing = document.body.innerHTML;
  document.body.innerHTML = '';
  document.body.appendChild(navbar);
  document.body.appendChild(sidebar);

  const main = document.createElement('main');
  main.id = 'app-main';
  main.innerHTML = existing;
  document.body.appendChild(main);

  /* ── Keyboard shortcut Ctrl+K ────────────────────────────── */
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      const inp = document.getElementById('global-search-input');
      if (inp) inp.focus();
    }
  });
})();
