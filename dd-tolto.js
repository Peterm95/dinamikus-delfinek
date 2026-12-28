/* Dinamikus Delfinek – egységes töltő: táncoló Dini fehér dobozban */
(function () {
  if (window.DDTolto) return;
  var KEP = '/dini-toltes.webp?v=1';
  var css = document.createElement('style');
  css.textContent =
    '#dd-tolto,#loadingOverlay,#tj-loading,#loading{position:fixed;inset:0;align-items:center;justify-content:center;z-index:100000;background:rgba(6,30,80,.45)!important;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}' +
    '#dd-tolto{display:none;z-index:100001}#dd-tolto.on{display:flex}' +
    '.dd-doboz{display:flex!important;flex-direction:column;align-items:center;gap:6px;box-sizing:border-box;width:auto;min-width:220px;max-width:calc(100vw - 48px);padding:22px 30px 20px!important;background:#fff!important;border-radius:28px!important;box-shadow:0 24px 60px rgba(6,30,80,.3)!important;text-align:center}' +
    '.dd-doboz img{display:block;width:140px;height:140px;object-fit:contain}' +
    '.dd-doboz>div,.dd-doboz>span{font:800 17px/1.3 "Baloo 2",Nunito,sans-serif;color:#0a3075}' +
    '.dd-belso{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px;text-align:center}.dd-belso img{width:120px;height:120px}';
  document.head.appendChild(css);
  new Image().src = KEP;

  var el, idozito;
  function doboz() {
    if (el) return el;
    el = document.createElement('div'); el.id = 'dd-tolto'; el.setAttribute('role', 'status');
    el.innerHTML = '<div class="dd-doboz"><img src="' + KEP + '" alt=""><div></div></div>';
    document.body.appendChild(el); return el;
  }
  function be(szoveg) { var d = doboz(); d.querySelector('.dd-doboz>div').textContent = szoveg || 'Betöltés…'; d.classList.add('on'); }
  function ki() { clearTimeout(idozito); if (el) el.classList.remove('on'); }
  window.DDTolto = { be: be, ki: ki };

  /* oldalbetöltés: csak ha 300 ms alatt nem lett kész, és legfeljebb 3 mp-ig */
  if (document.readyState !== 'complete') {
    idozito = setTimeout(function () { be('Betöltés…'); idozito = setTimeout(ki, 2700); }, 300);
    window.addEventListener('load', ki);
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) ki(); });

  /* felugró dokumentumok: a „betöltődik” szöveg helyett is Dini */
  document.addEventListener('DOMContentLoaded', function () {
    /* a küldés-töltő mindig a teljes képernyőt takarja, ne a szekció vágja le */
    var tj = document.getElementById('tj-loading'); if (tj) document.body.appendChild(tj);
    ['policy-modal-body', 'policy-body'].forEach(function (id) {
      var t = document.getElementById(id); if (!t) return;
      function csere() {
        var s = t.textContent.trim();
        if (t.querySelector('.dd-belso') || s.length > 90 || !/betölt|beolvas/i.test(s)) return;
        t.innerHTML = '<div class="dd-belso"><img src="' + KEP + '" alt=""><span></span></div>';
        t.querySelector('span').textContent = s;
      }
      csere(); new MutationObserver(csere).observe(t, { childList: true });
    });
  });
})();
