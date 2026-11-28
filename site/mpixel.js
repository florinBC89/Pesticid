/* AgroSphere — pixelul Meta (Facebook/Instagram): măsoară câte înscrieri („Rezerv loc”) aduc reclamele Meta.
   - Se activează doar cu meta pesticid-mpixel (data-id="<ID pixel>"); fără ea nu face nimic.
   - Scriptul Meta se încarcă DOAR după „Accept” în bannerul de cookie-uri (fără acord: niciun cookie, nicio cerere la Meta).
   - Acordul dat înainte ca bannerul să pomenească Meta nu contează: cere pesticid.consent.meta = yes.
   - Fără evenimente automate (autoConfig oprit) și fără date din formulare: trimitem doar PageView și Lead (planul ales). */
(function () {
  var meta = document.querySelector('meta[name="pesticid-mpixel"]');
  var ID = meta && meta.getAttribute('data-id');
  var activ = !!(ID && /^\d{10,20}$/.test(ID));
  var pornit = false;

  function acord() { try { return localStorage.getItem('pesticid.consent') === 'yes' && localStorage.getItem('pesticid.consent.meta') === 'yes'; } catch (e) { return false; } }
  function porneste() {
    if (!activ || pornit || !acord()) return;
    pornit = true;
    /* codul de bază Meta (fbevents.js), neschimbat */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('set', 'autoConfig', false, ID); /* fără click-uri și câmpuri citite automat */
    window.fbq('init', ID);
    window.fbq('track', 'PageView');
  }

  /* conversia: o înscriere reușită pe lista de așteptare */
  function lead(plan) {
    if (!activ || !acord()) return;
    porneste();
    window.fbq('track', 'Lead', { content_name: plan });
  }

  document.addEventListener('pesticid:consent', porneste);
  if (document.readyState === 'complete') porneste(); else window.addEventListener('load', porneste);
  window.mpixel = { lead: lead, activ: activ };
})();
