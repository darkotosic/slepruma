const mobileMenu = document.querySelector('.mobile-menu');
mobileMenu?.addEventListener('click', (event) => {
  if (event.target.closest('a')) mobileMenu.open = false;
});
document.addEventListener('click', (event) => {
  if (mobileMenu?.open && !mobileMenu.contains(event.target)) mobileMenu.open = false;
});
mobileMenu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector('summary').focus();
  }
});

const inquiry = document.querySelector('#inquiry');
if (inquiry) {
  const service = inquiry.elements.namedItem('service');
  const pickup = inquiry.elements.namedItem('pickup');
  const vehicle = inquiry.elements.namedItem('vehicle');
  const destination = inquiry.elements.namedItem('destination');
  const locate = document.querySelector('#locate');
  const locationStatus = document.querySelector('#location-status');
  const preview = document.querySelector('#message-preview');
  const send = document.querySelector('#send-message');
  const edit = document.querySelector('#edit-message');
  const message = document.querySelector('#message-body');
  let whatsappDraft;
  const cards = [...document.querySelectorAll('.service-choice')];
  const result = document.querySelector('#detalji-izbora');
  const recommendation = document.querySelector('#izabrana-usluga');
  const advice = document.querySelector('#savet-usluge');
  const serviceDetails = document.querySelector('#vise-o-usluzi');
  const serviceAdvice = {
    auto: 'Javite model, lokaciju i odredište. Ako vozilo ne može da se pomeri ili su točkovi blokirani, navedite to.',
    kombi: 'Pripremite model, približnu masu i visinu. Recite da li je u vozilu teret i ima li mesta za prilaz platforme.',
    autoput: 'Navedite smer, najbližu petlju ili kilometarsku oznaku i gde je vozilo zaustavljeno.',
    pomoc: 'Opišite problem sa gumom, akumulatorom ili zaglavljenim vozilom. Na osnovu toga proveravamo da li je moguća intervencija na licu mesta.',
  };

  function showSelectedService() {
    let selectedCard;
    for (const card of cards) {
      const selected = card.dataset.pick === service.value;
      card.closest('.service-card').classList.toggle('is-selected', selected);
      card.querySelector('.choice-label').textContent = selected ? 'Izabrana usluga' : 'Izaberi uslugu';
      if (selected) {
        card.setAttribute('aria-current', 'true');
        selectedCard = card;
      } else {
        card.removeAttribute('aria-current');
      }
    }
    result.hidden = !selectedCard;
    if (selectedCard) {
      recommendation.textContent = service.selectedOptions[0].textContent;
      advice.textContent = serviceAdvice[service.value];
      serviceDetails.href = selectedCard.href;
    }
  }

  for (const card of cards) {
    card.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      service.value = card.dataset.pick;
      preview.hidden = true;
      showSelectedService();
      recommendation.focus();
    });
  }
  service.addEventListener('change', showSelectedService);
  pickup.addEventListener('input', () => {
    pickup.setCustomValidity('');
    if (!locate.disabled) locationStatus.textContent = '';
  });

  locate.addEventListener('click', () => {
    if (!navigator.geolocation || !window.isSecureContext) {
      locationStatus.textContent = 'Lokacija nije dostupna. Unesite adresu ili orijentir.';
      return;
    }
    const previousPickup = pickup.value;
    locate.disabled = true;
    locationStatus.textContent = 'Proveravamo lokaciju…';
    navigator.geolocation.getCurrentPosition(({coords}) => {
      locate.disabled = false;
      if (pickup.value !== previousPickup || !preview.hidden) {
        locationStatus.textContent = 'Zadržan je ručni unos lokacije.';
        return;
      }
      const coordinates = [coords.latitude, coords.longitude].map(value => value.toFixed(6)).join(',');
      pickup.value = `https://www.google.com/maps/search/?api=1&query=${coordinates}`;
      pickup.setCustomValidity('');
      locationStatus.textContent = 'Lokacija je dodata u poruku.';
    }, (error) => {
      locate.disabled = false;
      locationStatus.textContent = error.code === 1
        ? 'Dozvola za lokaciju je odbijena. Unesite je ručno.'
        : 'Lokacija nije pronađena. Unesite adresu ili orijentir.';
    }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 30000 });
  });

  inquiry.addEventListener('input', () => {
    preview.hidden = true;
  });
  inquiry.addEventListener('submit', (event) => {
    event.preventDefault();
    const pickupText = pickup.value.trim();
    if (!pickupText) {
      pickup.setCustomValidity('Unesite adresu, orijentir ili dodajte lokaciju.');
      pickup.reportValidity();
      return;
    }
    const lines = [
      'Dobar dan, potreban mi je dogovor za intervenciju.',
      `Usluga — ${service.selectedOptions[0].textContent}`,
      `Lokacija vozila — ${pickupText}`,
    ];
    if (vehicle.value.trim()) lines.push(`Vozilo i problem — ${vehicle.value.trim()}`);
    if (destination.value.trim()) lines.push(`Odredište — ${destination.value.trim()}`);
    const body = lines.join('\n');
    message.textContent = body;
    const link = new URL('https://wa.me/381653236574');
    link.searchParams.set('text', body);
    whatsappDraft = link.href;
    preview.hidden = false;
    document.querySelector('#message-heading').focus();
  });
  send.addEventListener('click', () => {
    if (whatsappDraft && !preview.hidden) {
      window.open(whatsappDraft, '_blank', 'noopener,noreferrer');
    }
  });
  edit.addEventListener('click', () => {
    preview.hidden = true;
    pickup.focus();
  });
  inquiry.hidden = false;
}

const dialog = document.querySelector('#photo-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  const photos = [...document.querySelectorAll('[data-gallery]')];
  const enlarged = document.querySelector('#photo-expanded');
  const caption = document.querySelector('#photo-caption');
  const close = dialog.querySelector('.photo-close');
  let current = 0;
  let opener;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    enlarged.src = photo.href;
    enlarged.alt = photo.querySelector('img').alt;
    caption.textContent = photo.closest('figure').querySelector('figcaption').textContent;
  }

  photos.forEach((photo, index) => {
    photo.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = photo;
      showPhoto(index);
      dialog.showModal();
      close.focus();
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus());
  document.querySelector('#photo-previous').addEventListener('click', () => showPhoto(current - 1));
  document.querySelector('#photo-next').addEventListener('click', () => showPhoto(current + 1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
}
