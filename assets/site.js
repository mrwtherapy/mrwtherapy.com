(function () {
  var EMAIL = 'mike@mrwtherapy.com';

  /* Google Analytics 4. It loads only on mrwtherapy.com and the GitHub Pages address that the domain redirects to
     (mrwtherapy.github.io), so previews and test addresses never count as visits.
     Each page load is a page view. Clicks on the appointment link and the email link, and the contact form
     button, are sent as events. No form text is ever sent. GTM_ID loads the Tag Manager container; events are also pushed to the dataLayer for it. */
  /* One measurement ID for every page, so a visit that spans pages counts as one visit and
     new users, sources and conversions add up across the whole site. */
  var GA_ID = 'G-34WV07EQ7F';
  var GTM_ID = 'GTM-PHTJ58KB';
  var live = /(^|\.)mrwtherapy\.com$/.test(location.hostname) || location.hostname === 'mrwtherapy.github.io';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function loadTag(src) { var g = document.createElement('script'); g.async = true; g.src = src; document.head.appendChild(g); }
  if (live && GA_ID) {
    loadTag('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID));
    gtag('js', new Date());
    gtag('config', GA_ID);
  }
  if (live && GTM_ID) {
    window.dataLayer.push({ page_key: document.body.getAttribute('data-view') });
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    loadTag('https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID));
  }
  function track(name, params) {
    if (!live) return;
    if (GA_ID) gtag('event', name, params || {});
    if (GTM_ID) { var o = { event: name }; for (var k in (params || {})) o[k] = params[k]; window.dataLayer.push(o); }
  }

  var wide = window.matchMedia('(min-width:900px)');
  var menu = document.getElementById('menu');
  var menuBtn = document.querySelector('.menu-btn');

  function closeMenu() {
    if (!menu) return;
    menu.hidden = true;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }
  if (menu && menuBtn) {
    menuBtn.addEventListener('click', function () {
      menu.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      var first = menu.querySelector('a');
      if (first) first.focus();
    });
    menu.querySelector('.menu-close').addEventListener('click', closeMenu);
    addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  /* Evidence based practice cards: on a phone every card starts closed; on a wide screen the first one starts open. */
  var cards = document.querySelectorAll('.card');
  function fitCards() {
    closeMenu();
    if (!cards.length) return;
    if (wide.matches) { if (!document.querySelector('.card[open]')) cards[0].setAttribute('open', ''); }
    else { [].forEach.call(cards, function (c) { c.removeAttribute('open'); }); }
  }
  if (wide.addEventListener) wide.addEventListener('change', fitCards); else if (wide.addListener) wide.addListener(fitCards);
  fitCards();

  /* Where a page cannot embed YouTube, drop the player and keep the "Watch on YouTube" card. */
  document.addEventListener('securitypolicyviolation', function (e) {
    if (/frame|child/.test(e.violatedDirective)) {
      var f = document.getElementById('yt');
      if (f && f.parentNode) f.parentNode.removeChild(f);
    }
  });

  /* Conversions */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    if (/psychologytoday\.com/.test(a.href)) track('appointment_request_click');
    else if (/^mailto:/.test(a.href)) track('email_click');
  });

  var form = document.getElementById('cf');
  if (form) {
    var status = document.getElementById('f-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = document.getElementById('f-name').value, em = document.getElementById('f-email').value, m = document.getElementById('f-msg').value;
      var a = document.createElement('a');
      a.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Appointment request from ' + n) + '&body=' + encodeURIComponent('Name: ' + n + '\nEmail: ' + em + '\n\n' + m);
      a.target = '_blank'; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      track('contact_form_submit');
      status.textContent = 'Your email app should open with this message ready to send. If it doesn’t, write to ' + EMAIL + '.';
    });
  }
})();
