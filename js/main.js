// Mobile nav toggle + Lucide icon init. No build step, no framework.
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // Brand Guidelines v1.0: Lucide line icons only, no emoji, no filled icons.
  // lucide.min.js is loaded (deferred) via <script> in <head>; render any
  // <i data-lucide="..."> tags on the page once it's available.
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
});

// Visitor counts: Cloudflare Web Analytics (free, no cookies, no consent banner
// needed). Every page loads this file, so one token here covers the whole site.
// The token comes from Cloudflare > Web Analytics > Manage site. It is public
// (it shows in the page source) and is not a password.
(function () {
  var CF_ANALYTICS_TOKEN = '0fa86b43f24249e79bf52fd6bec87c4e';
  if (!CF_ANALYTICS_TOKEN || CF_ANALYTICS_TOKEN.indexOf('PASTE_') === 0) return;
  if (document.querySelector('script[src*="cloudflareinsights.com/beacon"]')) return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_ANALYTICS_TOKEN }));
  document.body.appendChild(s);
})();
