(function (window, document) {
  'use strict';

  // One initializer for both React and standalone articles. Preview builds
  // must not send traffic into the production property.
  if (!['dailydisspatch.com', 'www.dailydisspatch.com'].includes(window.location.hostname)) return;

  // Headless browsers and automation were inflating GA4. Skip the tag
  // entirely when navigator.webdriver or another obvious bot signal is set.
  var nav = window.navigator || {};
  var ua = String(nav.userAgent || '');
  var root = document.documentElement;
  var markedWebdriver = root && typeof root.getAttribute === 'function' && root.getAttribute('webdriver');
  var automated = nav.webdriver === true
    || /HeadlessChrome|PhantomJS|SlimerJS/i.test(ua)
    || window.callPhantom
    || window._phantom
    || window.__nightmare
    || window.domAutomation
    || window.domAutomationController
    || markedWebdriver;
  if (automated) return;

  if (window.__dailyDisspatchAnalyticsInitialized) return;
  window.__dailyDisspatchAnalyticsInitialized = true;

  var measurementId = 'G-E90B5KHBVV';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  if (!document.querySelector('script[src="https://www.googletagmanager.com/gtag/js?id=' + measurementId + '"]')) {
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(script);
  }
})(window, document);
