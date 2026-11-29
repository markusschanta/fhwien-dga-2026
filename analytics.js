// Google Tag Manager (GTM-K2CBL4P3) für die Reichweitenmessung, siehe datenschutz.html.
// Lädt nur auf GitHub Pages (nicht lokal, nicht beim PDF-Erzeugen) und nicht in eingebetteten
// Seiten (SQL-Editor als iframe in Folien und Skriptum), damit Aufrufe nicht doppelt zählen.
(function () {
  if (location.hostname !== 'markusschanta.github.io' || window.top !== window.self) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-K2CBL4P3';
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
})();
