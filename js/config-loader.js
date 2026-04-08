(function () {
  var config = window.SITE_CONFIG;
  if (!config) return;

  var path = window.location.pathname;
  var filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  var currentSlug = filename.replace('.html', '') || 'index';

  // Apply theme overrides
  if (config.theme) {
    var root = document.documentElement;
    for (var prop in config.theme) {
      if (config.theme[prop]) root.style.setProperty(prop, config.theme[prop]);
    }
  }

  // Set page title
  var pageLabel = '';
  for (var i = 0; i < config.pages.length; i++) {
    if (config.pages[i].slug === currentSlug) {
      pageLabel = config.pages[i].label;
      break;
    }
  }
  document.title = (pageLabel && pageLabel !== 'Home' ? pageLabel + ' | ' : '') + config.businessName;

  // ---- Build Navigation ----
  var navEl = document.getElementById('site-nav');
  if (navEl) {
    var logoHtml = '';
    if (config.logo) {
      logoHtml = '<img src="' + config.logo + '" alt="' + config.businessName + ' logo">';
    }

    var linksHtml = '';
    for (var i = 0; i < config.pages.length; i++) {
      var page = config.pages[i];
      var href = page.slug === 'index' ? 'index.html' : page.slug + '.html';
      var activeClass = page.slug === currentSlug ? ' active' : '';

      if (page.cta) {
        linksHtml += '<a href="' + href + '" class="btn btn-primary btn-sm nav-cta' + activeClass + '">' + page.label + '</a>';
      } else {
        linksHtml += '<a href="' + href + '" class="' + activeClass.trim() + '">' + page.label + '</a>';
      }
    }

    navEl.innerHTML =
      '<header class="site-header">' +
        '<nav class="nav-container">' +
          '<a href="index.html" class="nav-logo">' + logoHtml + '<span>' + config.businessName + '</span></a>' +
          '<div class="nav-links" id="nav-links">' + linksHtml + '</div>' +
          '<button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation menu">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
        '</nav>' +
      '</header>' +
      '<div class="header-spacer"></div>';
  }

  // ---- Build Footer ----
  var footerEl = document.getElementById('site-footer');
  if (footerEl) {
    var footerLinksHtml = '';
    for (var i = 0; i < config.pages.length; i++) {
      var page = config.pages[i];
      var href = page.slug === 'index' ? 'index.html' : page.slug + '.html';
      footerLinksHtml += '<a href="' + href + '">' + page.label + '</a>';
    }

    var socialIcons = {
      facebook:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
      instagram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
      linkedin:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
      twitter:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
    };

    var socialHtml = '';
    for (var platform in config.social) {
      if (config.social[platform]) {
        socialHtml += '<a href="' + config.social[platform] + '" target="_blank" rel="noopener noreferrer" aria-label="' + platform + '">' + (socialIcons[platform] || '') + '</a>';
      }
    }

    var contactHtml = '';
    if (config.address) {
      contactHtml += '<div class="footer-contact-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span>' + config.address + '</span></div>';
    }
    if (config.email) {
      contactHtml += '<div class="footer-contact-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><span><a href="mailto:' + config.email + '" style="color:rgba(255,255,255,.6)">' + config.email + '</a></span></div>';
    }

    footerEl.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              '<h3 class="footer-heading">' + config.businessName + '</h3>' +
              '<p>' + (config.footerTagline || '') + '</p>' +
              (config.footerExtra ? '<p style="margin-top:0">' + config.footerExtra + '</p>' : '') +
              (socialHtml ? '<div class="footer-social">' + socialHtml + '</div>' : '') +
            '</div>' +
            '<div>' +
              '<h4 class="footer-heading">Quick Links</h4>' +
              '<div class="footer-links">' + footerLinksHtml + '</div>' +
            '</div>' +
            '<div>' +
              '<h4 class="footer-heading">Contact</h4>' +
              contactHtml +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<p>&copy; ' + new Date().getFullYear() + ' ' + config.businessName + '. All rights reserved.</p>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }
})();
