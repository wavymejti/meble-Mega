// =====================================================================
//  DANE FIRMY – wszystko, co trzeba uzupełnić, jest w tym jednym pliku.
//  Miejsca oznaczone "UZUPEŁNIJ" to dane przykładowe.
// =====================================================================

export const SITE = {
  // Adres strony. Po zakupie domeny zmień na np. "https://www.twojadomena.pl"
  url: 'https://meble-mega.pages.dev',

  name: 'Meble Mega',
  tagline: 'Meble z prawdziwego drewna, robione ręcznie i z sercem',
  description:
    'Ręcznie robione meble z litego dębu na wymiar: stoły, biurka, regały, witryny, szafki RTV, półki i parapety. Rzemieślnicza stolarnia, darmowa wycena.',

  phone: '+48 665 384 498',
  // UZUPEŁNIJ: e-mail firmy (puste = nie wyświetla się na stronie)
  email: '',
  // Ulica i kod są opcjonalne – puste się nie wyświetlają
  address: {
    street: '',
    postalCode: '',
    city: 'Poznań',
    region: 'wielkopolskie',
    country: 'PL',
  },
  // Obszar dostaw / montażu (ważne dla lokalnego SEO)
  areaServed: 'Cała Polska',
  shipping: 'Wysyłka na terenie całej Polski',
  pickup: 'Odbiór osobisty: Poznań lub Jarocin',
  openingHours: 'Telefon: codziennie 8:00–22:00',
  openingHoursSchema: ['Mo-Su 08:00-22:00'],
  // Najniższa cena mebla w zł (pokazywana jako "Ceny od …")
  priceFrom: 699,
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
