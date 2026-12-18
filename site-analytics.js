// MechKeysHub production web stream. Only load after opt-in on the canonical origin.
(() => {
  'use strict';
  const measurementId = 'G-0F2Y8C8SJN';
  const production = location.origin === 'https://mechkeyshub.com';
  const test = !production && location.hostname.endsWith('.vercel.app') &&
    location.hash === '#analytics-test';
  if (!test && (!production || !/^G-[A-Z0-9]{6,20}$/.test(measurementId))) return;
  if (window.mkhAnalyticsLoaded || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  window.mkhAnalyticsLoaded = true;

  const key = 'mkh-analytics-v1';
  const path = location.pathname === '/index.html' ? '/' : location.pathname;
  const title = path === '/search.html' ? 'Search Results | MechKeys Hub' : document.title;
  let referrer = '';
  try { referrer = new URL(document.referrer).origin + '/'; } catch {}
  const page = { page_location: location.origin + path, page_title: title, page_referrer: referrer };
  const type = path === '/' ? 'home' : path.startsWith('/brand/') ? 'brand' :
    path === '/search.html' ? 'search' : path === '/compare.html' ? 'compare' :
    path.startsWith('/compare/') ? 'comparison' : path.startsWith('/guide') ? 'guide' : 'catalog';
  let active = false;
  const panel = document.createElement('section');
  panel.setAttribute('aria-label', 'Analytics preferences');
  panel.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:9999;background:#111b30;color:white;padding:16px;max-width:min(430px,100% - 24px);box-sizing:border-box;border:1px solid #536682;border-radius:14px;box-shadow:0 5px 24px #0005;font:14px/1.5 system-ui;max-height:80vh;overflow:auto';
  panel.innerHTML = '<strong>Allow optional analytics?</strong><p style="margin:6px 0 12px">We use Google Analytics cookies to measure visits, referral sites and which Amazon links you see and click. You can change your choice below in Analytics settings.</p>';
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.style.cssText = 'display:block;margin:12px auto;color:#bfdbfe;text-decoration:underline;font:14px system-ui;background:#111b30;padding:8px;border-radius:6px';
  settings.textContent = 'Analytics settings';
  (document.querySelector('footer') || document.body).append(settings);
  const status = document.createElement('output');
  if (test) {
    status.style.cssText = 'position:fixed;top:0;left:0;background:#111b30;color:white;padding:6px;font:12px system-ui;z-index:9998;pointer-events:none';
    status.textContent = 'Local test · no data sent';
    document.body.append(status);
  }
  document.body.append(panel);
  settings.onclick = () => { panel.hidden = false; panel.querySelector('button').focus(); };

  const counts = { page_view: 0, amazon_impression: 0, amazon_first_click: 0, amazon_click: 0 };
  function tag() {
    if (test) {
      if (arguments[0] === 'event') {
        counts[arguments[1]]++;
        status.textContent = 'Test only · Views ' + counts.page_view + ' · Seen ' + counts.amazon_impression +
          ' · First ' + counts.amazon_first_click + ' · Clicks ' + counts.amazon_click + ' ' + (arguments[2].asin || '');
      }
      return;
    }
    (window.dataLayer ||= []).push(arguments);
  }

  function start() {
    if (active) return;
    active = true;
    tag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied' });
    tag('js', new Date());
    // The config command owns page views. Never send a second manual event.
    tag('config', measurementId, { ...page, send_page_view: true,
      allow_google_signals: false, allow_ad_personalization_signals: false });
    if (test) tag('event', 'page_view', page);
    if (!test) {
      const script = document.createElement('script');
      script.async = true;
      script.referrerPolicy = 'origin';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
      document.head.append(script);
    }
    const seen = new Set(), clicked = new Set();
    const selector = 'a[href^="https://www.amazon.com/dp/"]';
    function record(link, click) {
      const asin = /^https:\/\/www\.amazon\.com\/dp\/([A-Z0-9]{10})\/$/.exec(link.href)?.[1];
      if (!active || !asin || link.getAttribute('aria-disabled') === 'true') return;
      const params = { ...page, asin, page_type: type };
      if (!seen.has(asin)) {
        seen.add(asin);
        tag('event', 'amazon_impression', params);
      }
      if (click) {
        if (!clicked.has(asin)) {
          clicked.add(asin);
          tag('event', 'amazon_first_click', params);
        }
        tag('event', 'amazon_click', params);
      }
    }
    function activate(event) {
      if (event.defaultPrevented || event.button !== (event.type === 'click' ? 0 : 1)) return;
      const link = event.target.closest?.(selector);
      if (link) record(link, true);
    }
    document.addEventListener('click', activate);
    document.addEventListener('auxclick', activate);
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.5 && entry.target.isConnected &&
            document.visibilityState === 'visible' && entry.boundingClientRect.width > 0 &&
            entry.boundingClientRect.height > 0 && getComputedStyle(entry.target).visibility === 'visible') {
          record(entry.target, false);
        }
      }
    }, { threshold: 0.5 });
    function scan(root, method) {
      if (root.nodeType !== 1) return;
      if (root.matches(selector)) observer[method](root);
      root.querySelectorAll(selector).forEach(link => observer[method](link));
    }
    scan(document.body, 'observe');
    new MutationObserver(changes => {
      for (const change of changes) {
        change.removedNodes.forEach(node => scan(node, 'unobserve'));
        change.addedNodes.forEach(node => scan(node, 'observe'));
      }
    }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        observer.disconnect();
        scan(document.body, 'observe');
      }
    });
  }

  function choose(allow) {
    panel.hidden = true;
    if (!test) {
      try { localStorage.setItem(key, allow ? 'yes' : 'no'); } catch {}
    }
    if (allow) start();
    else if (active) {
      active = false;
      if (!test) {
        window['ga-disable-' + measurementId] = true;
        tag('consent', 'update', { analytics_storage: 'denied' });
        for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
          document.cookie = name + '=; Max-Age=0; Path=/; Domain=mechkeyshub.com';
          document.cookie = name + '=; Max-Age=0; Path=/';
        }
        location.reload();
      } else {
        status.textContent = 'Local test · disabled';
        location.reload();
      }
    }
  }
  for (const allow of [false, true]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.style.cssText = 'padding:8px 16px;border:1px solid #93c5fd;color:white;background:#1e3658;border-radius:8px;margin-right:10px';
    button.textContent = allow ? 'Allow' : 'Decline';
    button.onclick = () => choose(allow);
    panel.append(button);
  }
  if (!test) {
    window.addEventListener('storage', event => {
      if (active && (event.key === key || event.key === null) && event.newValue !== 'yes') choose(false);
    });
  }
  let saved;
  if (!test) {
    try { saved = localStorage.getItem(key); } catch {}
  }
  if (saved === 'yes' || saved === 'no') {
    panel.hidden = true;
    if (saved === 'yes') start();
  }
})();
