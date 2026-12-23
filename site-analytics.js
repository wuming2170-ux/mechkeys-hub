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

  const key = 'mkh-analytics-v1'; // Keep previous declines. Renew opt-in for expanded measurement.
  const path = location.pathname === '/index.html' ? '/' : location.pathname;
  const title = path === '/search.html' ? 'Search Results | MechKeys Hub' : document.title;
  let referrer = '';
  try { referrer = new URL(document.referrer).origin + '/'; } catch {}
  const page = { page_location: location.origin + path, page_title: title, page_referrer: referrer };
  const type = path === '/keyboard-finder.html' ? 'finder' : path === '/' ? 'home' : path.startsWith('/brand/') ? 'brand' :
    path === '/search.html' ? 'search' : path === '/compare.html' ? 'compare' :
    path.startsWith('/compare/') ? 'comparison' : path.startsWith('/guide') ? 'guide' : 'catalog';
  let active = false;
  const panel = document.createElement('section');
  panel.setAttribute('aria-label', 'Analytics preferences');
  panel.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:9999;background:#111b30;color:white;padding:16px;max-width:min(430px,100% - 24px);box-sizing:border-box;border:1px solid #536682;border-radius:14px;box-shadow:0 5px 24px #0005;font:14px/1.5 system-ui;max-height:80vh;overflow:auto';
  panel.innerHTML = '<strong>Allow optional analytics?</strong><p style="margin:6px 0 12px">We use Google Analytics cookies to measure visits, referral sites, tool use, comparisons, next steps and which Amazon links you see and click. Tool events omit search text and entered measurements. You can change your choice below in Analytics settings.</p>';
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.style.cssText = 'display:block;margin:12px auto;color:#bfdbfe;text-decoration:underline;font:14px system-ui;background:#111b30;padding:8px;border-radius:6px';
  settings.textContent = 'Analytics settings';
  (document.querySelector('footer') || document.body).append(settings);
  const status = document.createElement('output');
  if (test) {
    status.style.cssText = 'position:fixed;top:0;left:0;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere;background:#111b30;color:white;padding:6px;font:12px system-ui;z-index:9998;pointer-events:none';
    status.textContent = 'Local test · no data sent';
    document.body.append(status);
  }
  document.body.append(panel);
  settings.onclick = () => { panel.hidden = false; panel.querySelector('button').focus(); };

  const counts = { tool_open: 0, tool_check: 0, page_view: 0, amazon_impression: 0, amazon_first_click: 0, amazon_click: 0,
    tool_start: 0, tool_result: 0, tool_next: 0, tool_empty: 0, compare_three: 0 };
  function tag() {
    if (test) {
      if (arguments[0] === 'event') {
        counts[arguments[1]]++;
        status.textContent = 'Test only · Views ' + counts.page_view + ' · Seen ' + counts.amazon_impression +
          ' · First ' + counts.amazon_first_click + ' · Clicks ' + counts.amazon_click + ' ' + (arguments[2].asin || '') +
          ' · Start ' + counts.tool_start + ' · Result ' + counts.tool_result + ' · Next ' + counts.tool_next +
          ' · Empty ' + counts.tool_empty + ' · Open ' + counts.tool_open + ' · Check ' + counts.tool_check + ' · Three ' + counts.compare_three +
          ' · ' + [arguments[2].tool_id, arguments[2].result_type, arguments[2].next_type].filter(Boolean).join(' / ');
      }
      return;
    }
    (window.dataLayer ||= []).push(arguments);
  }

  // First milestones per tool per document. Only fixed categories leave the page.
  function trackTools() {
    const get = id => document.getElementById(id);
    const sent = new Set();
    let last = null, timer, pending;
    function emit(name, tool, result, next) {
      const key = name + ':' + tool + (name === 'tool_next' || name === 'tool_open' ? ':' + next : '');
      if (!active || sent.has(key)) return;
      sent.add(key);
      const params = { ...page, page_type: type, tool_id: tool };
      if (result) params.result_type = result;
      if (next) params.next_type = next;
      tag('event', name, params);
    }
    function settle() {
      clearTimeout(timer);
      const task = pending;
      pending = null;
      if (!task || !active) return;
      const { tool, read } = task;
      const result = read();
      if (!result) return;
      if (tool === 'switch_finder' && result === 'check_fit') {
        emit('tool_check', tool, result);
        return;
      }
      if (result === 'empty') {
        emit('tool_empty', tool, result);
        return;
      }
      last = { tool, result };
      emit('tool_result', tool, result);
      if (result === 'three_boards') emit('compare_three', tool, result);
    }
    function use(tool, read, delay = 0) {
      if (!active) return;
      if (pending && pending.tool !== tool) settle();
      clearTimeout(timer);
      last = null;
      emit('tool_start', tool);
      pending = { tool, read };
      if (delay) timer = setTimeout(settle, delay);
      else settle();
    }
    const value = id => get(id)?.value?.trim();
    const text = id => get(id)?.textContent?.trim() || '';
    const valid = ids => ids.every(id => value(id) && get(id).validity.valid &&
      get(id).getAttribute('aria-invalid') !== 'true');
    function bind(ids, tool, read, debounce = false) {
      for (const id of ids) {
        const el = get(id);
        if (!el) continue;
        const typing = el.tagName === 'INPUT' && el.type !== 'checkbox';
        const eventName = el.tagName === 'BUTTON' ? 'click' : typing ? 'input' : 'change';
        // Bubble after the page's own renderer, even when the renderer was bound later.
        document.addEventListener(eventName, ev => {
          if (!ev.isTrusted || ev.isComposing || !el.contains(ev.target)) return;
          use(tool, read, typing && debounce ? 450 : 0);
        });
      }
    }
    if (path === '/desk-space-calculator.html' && get('desk-form')) {
      const form = get('desk-form');
      const id = 'desk_space';
      document.addEventListener('input', ev => {
        if (!ev.isTrusted || !form.contains(ev.target)) return;
        last = null;
        emit('tool_start', id);
      });
      document.addEventListener('reset', ev => {
        if (ev.target === form) last = null;
      });
      document.addEventListener('submit', ev => {
        if (ev.target !== form || !ev.isTrusted) return;
        const result = form.getAttribute('data-fit');
        if (['fits','exact','width_short','depth_short','both_short'].includes(result)) {
          use(id, () => result);
        }
      });
    }
    function calculator(ids, out, tool) {
      bind(ids, tool, () => valid(ids) && text(out) && 'calculated', true);
    }
    calculator(['width-clear','width-case','width-mouse'], 'fit', 'desk_fit');
    calculator(['width-mm','depth-mm'], 'answer', 'desk_fit');
    calculator(['wide12','deep12'], 'room12', 'desk_fit');
    const costs = ['board','packs','caps','fees'];
    bind([...costs,'limit','kit','assembled'], 'budget', () =>
      valid(costs) && text('total').startsWith('Total ') && 'calculated', true);
    bind(['daily'], 'layout_picker', () => text('layout-result') && 'recommendation');
    const decisionId = path === '/60_percent.html' ? 'shortcut_lookup' :
      path === '/silent-linear-vs-silent-tactile.html' ? 'silent_version' : null;
    if (decisionId) {
      const form = get('decision-form');
      const output = get('decision-output');
      document.addEventListener('change', ev => {
        if (!ev.isTrusted || !form || ev.target.form !== form) return;
        if (pending) settle();
        last = null;
        emit('tool_start', decisionId);
      });
      document.addEventListener('submit', ev => {
        if (!ev.isTrusted || ev.target !== form || !output) return;
        const outcome = output.dataset.outcome;
        if (outcome === 'empty' || outcome === (decisionId === 'shortcut_lookup' ? 'shortcut' : 'version')) {
          use(decisionId, () => outcome);
        }
      });
    }
    bind(['fn-map','map-zoom','compare-60','spaced75','pad-switch','kc-frame'], 'layout_map', () => 'diagram');
    bind(['position12','tech12','holes12','part12'], 'switch_fit', () => {
      if (!text('verdict12')) return;
      if (value('position12') === 'fixed') return 'fixed';
      if (value('position12') !== 'socket') return;
      if (value('tech12') === 'special') return 'check_maker';
      if (value('tech12') !== 'mx') return;
      const part = value('part12'), board = value('holes12');
      if (part === 'other') return 'mismatch';
      if (!part || !board) return;
      return board === '3' && part === '5' ? 'mismatch' : 'pin_pattern';
    });
    function filter(ids, output, tool) {
      bind(ids, tool, () => {
        if (!ids.some(value)) return;
        const summary = text(output);
        if (/^No matches/.test(summary)) return 'empty';
        if (/^(Showing )?[1-9]\d* of /.test(summary)) return 'matches';
      }, true);
    }
    if (path === '/guide-layouts.html') {
      bind(['lv-first', 'lv-second', 'lv-scene', 'lv-unit', 'lv-swap'], 'layout_visualizer',
        () => get('lv-result')?.dataset?.ready === 'yes' && text('lv-summary') ? 'comparison' : undefined);
    }
    filter(['catalog-query'], 'catalog-status', 'catalog_filter');
    filter(['brand-query'], 'brand-status', 'brand_directory');
    for (const prefix of ['kc','lg','rz','cs','ss']) {
      const ids = ['query','search','series-filter','series','switch','layout']
        .map(suffix => prefix + '-' + suffix).filter(get);
      if (ids.length) filter(ids, prefix + '-count', 'brand_filter');
    }
    if (path === '/search.html') {
      // Ignore initial q, unrendered results and errors. Never send the term.
      function searchResult() {
        if (!value('search-input')) return;
        const match = /^Found (\d+) catalog results?(?: and (\d+) guide picks?)? for /.exec(text('search-summary'));
        if (match) return Number(match[1]) ? 'matches' : Number(match[2]) ? 'guides' : 'empty';
      }
      bind(['search-input'], 'search', searchResult, true);
      document.addEventListener('submit', ev => {
        if (ev.isTrusted && ev.target.id === 'search-page-form' && value('search-input')) use('search', searchResult);
      });
    }
    if (path === '/keyboard-finder.html') {
      const form = get('finder');
      const id = 'keyboard_finder';
      document.addEventListener('input', ev => {
        if (ev.isTrusted && ev.target.form === form) {
          last = null;
          emit('tool_start', id);
        }
      });
      document.addEventListener('reset', ev => { if (ev.target === form) last = null; });
      document.addEventListener('submit', ev => {
        if (!ev.isTrusted || ev.target !== form) return;
        const outcome = form.dataset.outcome;
        if (outcome === 'matches' || outcome === 'empty') use(id, () => outcome);
      });
    }
    if (path === '/switches.html' && get('sf-form')) {
      const finder = get('sf-form');
      document.addEventListener('change', ev => {
        if (!ev.isTrusted) return;
        if (finder.contains(ev.target)) {
          settle();
          last = null;
          emit('tool_start', 'switch_finder');
        } else if (ev.target === get('sf-first') || ev.target === get('sf-second')) {
          use('switch_compare', () => 'pair');
        }
      });
      document.addEventListener('reset', ev => {
        if (ev.target === finder) last = null;
      });
      document.addEventListener('submit', ev => {
        if (!ev.isTrusted || ev.target !== finder) return;
        const outcome = finder.getAttribute('data-outcome');
        if (['matches', 'empty', 'check_fit'].includes(outcome)) {
          use('switch_finder', () => outcome);
        }
      });
    }
    function comparison() {
      const count = document.querySelectorAll('#compareHead th').length - 1;
      if (!get('compareSection')?.classList.contains('hidden') && get('compareBody')?.rows.length) {
        if (count === 2) return 'two_boards';
        if (count === 3) return 'three_boards';
      }
    }
    // Only fixed destinations. Never include a fragment, profile or measurement in GA4.
    function destination(url) {
      if (url.origin !== location.origin) return;
      const p = url.pathname, h = url.hash;
      if (p === '/guides.html' && h === '#tools') return 'tools_hub';
      if (p === '/keyboard-finder.html') return 'finder';
      if (p === '/desk-space-calculator.html') return 'desk_space';
      if (p === '/switches.html' && h === '#switch-finder') return 'switch_finder';
      if (p === '/60_percent.html' && h === '#shortcut-lookup') return 'shortcut_lookup';
      if (p === '/silent-linear-vs-silent-tactile.html' && /^#silent-versions(?:-linear|-tactile)?$/.test(h)) return 'silent_version';
      if (p === '/guide-layouts.html' && (h === '#layout-visualizer' || h.startsWith('#sizes-'))) return 'layout_visualizer';
    }
    function follow(ev) {
      if (!active || !ev.isTrusted || ev.defaultPrevented || ev.button !== (ev.type === 'click' ? 0 : 1)) return;
      const target = ev.target;
      if (path === '/compare.html' && target.closest('.product-select-btn')) {
        use('compare', comparison);
        return;
      }
      if (target.closest('#brand-reset,#kc-clear,#lg-clear,#rz-clear,#cs-clear,#ss-clear,button[onclick="clearComparison()"]')) {
        clearTimeout(timer);
        pending = last = null;
        return;
      }
      const link = target.closest('a[href]');
      if (!link || link.closest('header,footer,nav') || link.getAttribute('aria-disabled') === 'true') return;
      const url = new URL(link.href, location.href);
      if (path === '/switches.html' && link.matches('[data-filter],a[href="#renewed"]')) {
        if (ev.type !== 'click' || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
        use('switch_filter', () => {
          if (location.hash !== url.hash) return;
          if (get('no-products') && !get('no-products').classList.contains('hidden')) return 'empty';
          if (get('keyboard-grid')?.childElementCount) return 'matches';
        }, 150);
        return;
      }
      if (pending && pending.tool !== 'search') settle();
      const dest = destination(url);
      if (dest && (link.closest('#tools') || dest === 'tools_hub')) {
        emit('tool_open', dest === 'tools_hub' ? 'home' : 'tools_hub', null, dest);
        return;
      }
      if (!last) return;
      let next;
      if (/^https:\/\/www\.amazon\.com\/dp\/[A-Z0-9]{10}\/$/.test(link.href)) next = 'amazon';
      else if (url.origin === location.origin && url.pathname !== path) {
        const to = url.pathname;
        next = dest || (to === '/compare.html' ? 'compare' : to.startsWith('/compare/') ? 'comparison' :
          to.startsWith('/guide') ? 'guide' : to.startsWith('/brand/') ? 'brand' :
          to === '/search.html' ? 'search' : to === '/' ? 'home' : 'catalog');
      }
      if (next) emit('tool_next', last.tool, last.result, next);
    }
    document.addEventListener('click', follow);
    document.addEventListener('auxclick', follow);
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
    trackTools();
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
      try { localStorage.setItem(key, allow ? 'yes-tools' : 'no'); } catch {}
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
      if (active && (event.key === key || event.key === null) && event.newValue !== 'yes-tools') choose(false);
    });
  }
  let saved;
  if (!test) {
    try { saved = localStorage.getItem(key); } catch {}
  }
  if (saved === 'yes-tools' || saved === 'no') {
    panel.hidden = true;
    if (saved === 'yes-tools') start();
  }
})();
