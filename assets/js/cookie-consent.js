(function () {
  const key = "cookieConsent";
  const hasConsent = localStorage.getItem(key);
  if (hasConsent) return;

  const banner = document.createElement("div");
  banner.id = "cookie-consent";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-live", "polite");
  banner.setAttribute("aria-label", "Cookie-Hinweis");
  banner.innerHTML = `
    <div class="cc-inner">
      <p>
        Diese Website verwendet Cookies für grundlegende Funktionen und anonyme Statistik. 
        Mit deinem Einverständnis verbessern wir dein Nutzungserlebnis.
      </p>
      <div class="cc-actions">
        <button class="button primary" id="cc-accept">Einverstanden</button>
        <button class="button" id="cc-decline">Ablehnen</button>
        <a href="/datenschutz.html" class="button" id="cc-more">Mehr erfahren</a>
      </div>
    </div>`;

  const style = document.createElement("style");
  style.innerHTML = `
    #cookie-consent { position: fixed; left: 0; right: 0; bottom: 0; z-index: 9999; 
      background: #fdfaf6; color: #111111; padding: 1.25em 1em; box-shadow: 0 -4px 20px rgba(0,0,0,0.1); border-top: 1px solid rgba(0,0,0,0.05); }
    #cookie-consent .cc-inner { max-width: 65em; margin: 0 auto; display: flex; align-items: center; gap: 1.25em; flex-wrap: wrap; }
    #cookie-consent p { margin: 0; flex: 1 1 280px; line-height: 1.5; font-weight: 600; font-size: 0.9em; }
    #cookie-consent .cc-actions { display: flex; gap: 0.5em; flex-wrap: wrap; flex: 0 0 auto; justify-content: flex-start; }
    #cookie-consent .button { cursor: pointer; margin: 0; }
    @media (max-width: 640px) {
      #cookie-consent { padding: 1em 0.85em; }
      #cookie-consent .cc-inner { gap: 0.75em; }
      #cookie-consent p { font-size: 0.82em; flex: 1 1 100%; }
      #cookie-consent .cc-actions { width: 100%; }
      #cookie-consent .button { flex: 1 1 auto; padding: 0.6em 0.8em; height: auto; min-height: 2.5em; line-height: 1.25; font-size: 0.75em; text-align: center; }
    }
  `;

  document.addEventListener("DOMContentLoaded", function () {
    document.body.appendChild(style);
    document.body.appendChild(banner);

    document.getElementById("cc-accept").addEventListener("click", function () {
      localStorage.setItem(key, "accepted");
      banner.remove();
    });
    document.getElementById("cc-decline").addEventListener("click", function () {
      localStorage.setItem(key, "declined");
      banner.remove();
    });
  });
})();
