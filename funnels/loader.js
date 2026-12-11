/* Accredited Interchange — lead funnel loader.
   Every lead funnel page in GHL (partner and internal, step 1 and step 2) holds the same embed:
     <div id="acl-root"></div>
     <script src="https://mylaunchpartner.github.io/accredited-interchange/funnels/loader.js"></script>
   This script reads the page URL, picks the partner from partners.json, loads
   lead-form.html or lead-received.html from this repo and runs it.
   Edit those files in GitHub; changes go live in about a minute. */
(function () {
  var mount = document.getElementById('acl-root');
  if (!mount || mount.getAttribute('data-acl-loaded')) return;
  mount.setAttribute('data-acl-loaded', '1');

  var self = document.currentScript;
  var BASE = self.src.replace(/[?#].*$/, '').replace(/[^\/]*$/, '');
  var BUST = 'v=' + Math.floor(Date.now() / 60000); // new cache key every minute

  // ?acl-path=/partner-lead-attestly-received lets the GitHub Pages preview act like any funnel URL
  var override = (location.search.match(/[?&]acl-path=([^&]+)/) || [])[1];
  var path = (override ? decodeURIComponent(override) : location.pathname).toLowerCase().replace(/\/+$/, '');
  var internal = /^\/internal-lead/.test(path);
  var received = /-received/.test(path);

  mount.style.minHeight = '100vh';
  mount.style.visibility = 'hidden';
  var revealTimer = setTimeout(reveal, 4000);
  function reveal() { mount.style.visibility = ''; mount.style.minHeight = ''; }

  function get(p) {
    return fetch(BASE + p + '?' + BUST).then(function (r) {
      if (!r.ok) throw new Error(p + ' → ' + r.status);
      return r;
    });
  }

  function runScripts(root) {
    var list = Array.prototype.slice.call(root.querySelectorAll('script'));
    return list.reduce(function (chain, old) {
      return chain.then(function () {
        return new Promise(function (done) {
          var s = document.createElement('script');
          for (var i = 0; i < old.attributes.length; i++) s.setAttribute(old.attributes[i].name, old.attributes[i].value);
          if (old.src) { s.onload = s.onerror = done; } else { s.textContent = old.textContent; }
          old.parentNode.replaceChild(s, old);
          if (!old.src) done();
        });
      });
    }, Promise.resolve());
  }

  // v2 application documents (Dec 9, 2026): /application-documents and /application-documents-received.
  // One page for every merchant, no partner lookup; the page itself reads the business from the Team Hub.
  if (/^\/application-documents/.test(path)) {
    get(received ? 'app-docs-received.html' : 'app-docs.html').then(function (r) { return r.text(); }).then(function (html) {
      mount.innerHTML = html;
      requestAnimationFrame(function () { requestAnimationFrame(function () { clearTimeout(revealTimer); reveal(); }); });
      return runScripts(mount);
    }).catch(function (err) {
      if (window.console) console.error('[ACL loader]', err);
      clearTimeout(revealTimer); reveal();
      mount.innerHTML = '<p style="padding:80px 24px;text-align:center;font:16px/1.6 -apple-system,sans-serif;color:#141433">' +
        'Sorry, this page didn’t load. Please refresh, or email <a href="mailto:support@accreditedpci.com">support@accreditedpci.com</a>.</p>';
    });
    return;
  }

  Promise.all([
    get('partners.json').then(function (r) { return r.json(); }),
    get(received ? 'lead-received.html' : 'lead-form.html').then(function (r) { return r.text(); })
  ]).then(function (res) {
    var partners = res[0], slug = 'internal';
    // Our team submits its own leads in the portal too (Samantha, Dec 9, 2026, 3:00 PM MST): the old internal lead page
    // opens the portal's Internal Team New lead screen (sign-in first if needed).
    if (internal && partners.internal && partners.internal.portalV2) {
      location.replace('https://partners.accreditedinterchange.com/?as=internal#new');
      return new Promise(function () {});
    }
    if (!internal) {
      // /partner-lead-<slug>, /partner-lead-<slug>-received, /partner-lead-<slug>-received-page, ...
      var seg = (path.match(/partner-lead-([a-z0-9-]+)/) || [])[1] || '';
      slug = '';
      Object.keys(partners).forEach(function (k) {
        // longest match wins, so "red-line-bio" beats a shorter slug that is also a prefix
        if (k !== 'internal' && (seg === k || seg.indexOf(k + '-') === 0) && k.length > slug.length) slug = k;
      });
      // Unknown partner link: never fall back to another partner's form (leads would be credited to them)
      if (!slug) throw new Error('No partner in partners.json for "' + seg + '". Add it, then reload.');
      // Partner Portal v2 partners add leads only in the portal (Samantha, Dec 8, 2026): an old bookmarked lead page
      // goes straight to the portal's New lead screen (sign-in first if needed). No external form for them.
      if (partners[slug] && partners[slug].portalV2) {
        location.replace('https://partners.accreditedinterchange.com/#new');
        return new Promise(function () {});
      }
    }
    window.ACL = { slug: slug, partner: partners[slug], internal: internal, received: received, partners: partners };
    mount.innerHTML = res[1];
    requestAnimationFrame(function () { requestAnimationFrame(function () { clearTimeout(revealTimer); reveal(); }); });
    return runScripts(mount);
  }).catch(function (err) {
    if (window.console) console.error('[ACL loader]', err);
    clearTimeout(revealTimer); reveal();
    mount.innerHTML = '<p style="padding:80px 24px;text-align:center;font:16px/1.6 -apple-system,sans-serif;color:#141433">' +
      'Sorry, this page didn’t load. Please refresh, or email <a href="mailto:support@accreditedpci.com">support@accreditedpci.com</a>.</p>';
  });
})();
