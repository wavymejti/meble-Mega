// =====================================================================
//  DANE FIRMY – wszystko, co trzeba uzupełnić, jest w tym jednym pliku.
//  Miejsca oznaczone "UZUPEŁNIJ" to dane przykładowe.
// =====================================================================

export const SITE = {
  // Adres strony. Po zakupie domeny zmień na np. "https://www.twojadomena.pl"
  url: 'https://meble-mega.pages.dev',

  name: 'Meble Mega', // UZUPEŁNIJ: pełna nazwa firmy
  tagline: 'Meble z litego drewna robione ręcznie na zamówienie',
  description:
    'Ręcznie robione meble z litego drewna na wymiar: stoły, biurka, regały, witryny, szafki RTV, półki i parapety. Rzemieślnicza stolarnia, darmowa wycena.',

  // UZUPEŁNIJ: dane kontaktowe
  phone: '+48 600 000 000',
  email: 'kontakt@example.pl',
  address: {
    street: 'ul. Przykładowa 1', // UZUPEŁNIJ
    postalCode: '00-000', // UZUPEŁNIJ
    city: 'Miasto', // UZUPEŁNIJ
    region: 'województwo', // UZUPEŁNIJ, np. "mazowieckie"
    country: 'PL',
  },
  // Obszar dostaw / montażu (ważne dla lokalnego SEO)
  areaServed: 'Cała Polska', // UZUPEŁNIJ
  openingHours: 'Pn–Pt 8:00–16:00', // UZUPEŁNIJ
  openingHoursSchema: ['Mo-Fr 08:00-16:00'],
  nip: '', // opcjonalnie
  foundingYear: '', // opcjonalnie, np. "1995"

  // Profile w sieci (zostaw puste, jeśli brak)
  facebook: '',
  instagram: '',

  // Formularz wyceny: darmowy klucz z https://web3forms.com (wpisz e-mail, klucz przyjdzie mailem)
  web3formsKey: 'UZUPEŁNIJ-KLUCZ-WEB3FORMS',
};

export const isPlaceholder = (v: string) =>
  !v || v.includes('UZUPEŁNIJ') || v.includes('example.pl') || v.includes('600 000 000');
