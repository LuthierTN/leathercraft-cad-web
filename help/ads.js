// Ad slots on the help pages (HELP_PAGES.md「広告」). The pages carry empty <aside class="ad" data-slot="top|bottom|mid">.
// With an id left empty, that slot shows nothing; with all of them empty nothing is loaded from Google.
// Ad units (AdSense › Ads › By ad unit): "LCAD Web help - top / bottom / index", responsive display;
// "LCAD Web help - side", a vertical display unit, sits beside the article on wide screens only (data-slot="side").
// "LCAD Web help - in-article", an in-article unit, fills every data-slot="in" (section breaks of long pages and the FAQ).
// To look at the layout without loading ads, add ?adpreview=1 to a help page's address: grey boxes stand in for the ads.
(function () {
  var CLIENT = 'ca-pub-2199122458098686';                                  // 'ca-pub-…' (the publisher id in coffee-craft.net/ads.txt)
  var SLOTS = { top: '1731648247', bottom: '1093867341', mid: '9418566573', 'in': '2960794421', side: '8241041266' };     // data-ad-slot of each ad unit; an empty one stays hidden
  var els = document.querySelectorAll('aside.ad');
  if (!els.length) return;
  var preview = /[?&]adpreview=1(&|$)/.test(location.search);
  var live = false;
  for (var i = 0; i < els.length; i++) {
    var el = els[i], name = el.getAttribute('data-slot'), slot = SLOTS[name];
    // The side slot needs room beside the 780px article: on a narrower screen it is not requested at all.
    if (name === 'side' && !(window.matchMedia && window.matchMedia('(min-width: 1220px) and (min-height: 740px)').matches)) continue;
    if (preview) {                                     // ?adpreview=1: grey boxes only, nothing is requested
      el.className += ' on demo';
    } else if (CLIENT && slot) {
      var ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'block';
      ins.setAttribute('data-ad-client', CLIENT);
      ins.setAttribute('data-ad-slot', slot);
      if (name === 'side') {
        ins.setAttribute('data-ad-format', 'vertical');
      } else if (name === 'in') {       // in-article unit: its own layout
        ins.style.textAlign = 'center';
        ins.setAttribute('data-ad-layout', 'in-article');
        ins.setAttribute('data-ad-format', 'fluid');
      } else {
        ins.setAttribute('data-ad-format', 'auto');
        ins.setAttribute('data-full-width-responsive', 'true');
      }
      el.appendChild(ins);
      el.className += ' on';
      live = true;
    }
  }
  if (!live) return;
  var s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(CLIENT);
  s.onload = function () {
    var n = document.querySelectorAll('aside.ad.on ins.adsbygoogle').length;
    for (var k = 0; k < n; k++) (window.adsbygoogle = window.adsbygoogle || []).push({});
  };
  document.head.appendChild(s);
})();
