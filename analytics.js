// Visitor counting. Google Analytics loads only after the visitor presses Accept.
(function () {
  var ID = 'G-2NGMW0YEBN', KEY = 'analytics_choice', choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  function load() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  if (choice === 'yes') return load();
  if (choice === 'no') return;
  var b = document.createElement('div');
  b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Visitor counting');
  b.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:999;background:#211D17;color:#EFE9DB;padding:14px 24px;display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center;justify-content:space-between;font:400 15px/1.5 "IBM Plex Sans",system-ui,sans-serif';
  b.innerHTML = '<span style="max-width:680px">Can I count your visit with Google Analytics? No ads. <a href="/privacy.html" style="color:#CDE0CF">Privacy</a></span><span style="display:flex;gap:10px"></span>';
  [['yes', 'Accept', '#F7F3EA', '#211D17'], ['no', 'Decline', 'transparent', '#F7F3EA']].forEach(function (o) {
    var x = document.createElement('button');
    x.type = 'button'; x.textContent = o[1];
    x.style.cssText = 'min-height:44px;padding:0 20px;font:inherit;font-weight:500;cursor:pointer;border:1px solid #F7F3EA;border-radius:2px;background:' + o[2] + ';color:' + o[3];
    x.onclick = function () { try { localStorage.setItem(KEY, o[0]); } catch (e) {} b.remove(); if (o[0] === 'yes') load(); };
    b.lastChild.appendChild(x);
  });
  document.body.appendChild(b);
})();
