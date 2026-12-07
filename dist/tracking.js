(() => {
  if (window.location.hostname !== 'slepsluzbaruma.com') return;

  const storageKey = 'slep_privacy_v1';
  const layer = window.dataLayer = window.dataLayer || [];
  function gtag() { layer.push(arguments); }
  window.gtag = gtag;

  let consent;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (typeof saved?.analytics === 'boolean' && typeof saved?.ads === 'boolean') consent = saved;
  } catch {
    // Analytics stays off when browser storage is unavailable.
  }

  const denied = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', denied);
  let loaded = false;
  function applyConsent(value) {
    gtag('consent', 'update', {
      analytics_storage: value.analytics ? 'granted' : 'denied',
      ad_storage: value.ads ? 'granted' : 'denied',
      ad_user_data: value.ads ? 'granted' : 'denied',
      ad_personalization: 'denied',
    });
    if (!(value.analytics || value.ads) || loaded) return;

    loaded = true;
    layer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-MD2HT88Z';
    document.head.append(script);
  }
  if (consent) applyConsent(consent);

  const panel = document.createElement('section');
  panel.className = 'consent-panel';
  panel.hidden = Boolean(consent);
  panel.setAttribute('aria-labelledby', 'privacy-heading');
  panel.innerHTML = `
    <h2 id="privacy-heading" tabindex="-1">Podešavanja privatnosti</h2>
    <p>Možete da izaberete da li želite da dozvolite analitiku poseta i merenje oglasa. <a href="/politika-privatnosti/">Više o privatnosti</a></p>
    <div class="consent-options">
      <label><input type="checkbox" data-analytics> Analitika</label>
      <label><input type="checkbox" data-ads> Merenje oglasa</label>
    </div>
    <div class="consent-actions">
      <button type="button" class="button button-neutral" data-reject>Odbij sve</button>
      <button type="button" class="button button-neutral" data-save>Sačuvaj izbor</button>
      <button type="button" class="button button-primary" data-accept>Prihvati sve</button>
    </div>`;
  document.body.append(panel);

  const analytics = panel.querySelector('[data-analytics]');
  const ads = panel.querySelector('[data-ads]');
  let opener;
  for (const button of document.querySelectorAll('[data-consent-open]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      opener = button;
      analytics.checked = Boolean(consent?.analytics);
      ads.checked = Boolean(consent?.ads);
      panel.hidden = false;
      panel.querySelector('h2').focus();
    });
  }

  function save(value) {
    const previous = consent;
    const wasLoaded = loaded;
    let persisted = false;
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
      persisted = true;
    } catch {}
    consent = value;
    applyConsent(value);
    panel.hidden = true;
    opener?.focus();
    if (wasLoaded && persisted && ((previous?.analytics && !value.analytics) || (previous?.ads && !value.ads))) {
      location.reload();
    }
  }

  panel.querySelector('[data-reject]').addEventListener('click', () => save({ analytics: false, ads: false }));
  panel.querySelector('[data-save]').addEventListener('click', () => save({ analytics: analytics.checked, ads: ads.checked }));
  panel.querySelector('[data-accept]').addEventListener('click', () => save({ analytics: true, ads: true }));

  document.addEventListener('click', (click) => {
    if (!(consent?.analytics || consent?.ads)) return;
    const link = click.target.closest('a[href]');
    const href = link?.getAttribute('href') ?? '';
    let channel = '';
    if (href === 'tel:+381653236574') channel = 'phone';
    else if (click.target.closest('[data-contact="whatsapp"]') || href.startsWith('https://wa.me/')) channel = 'whatsapp';
    else if (href.startsWith('viber:')) channel = 'viber';
    else if (/^https:\/\/(maps\.app\.goo\.gl\/|www\.google\.com\/maps\/)/i.test(href)) channel = 'maps';
    if (channel) layer.push({ event: channel + '_click', contact_channel: channel, page_path: location.pathname });
  });
})();
