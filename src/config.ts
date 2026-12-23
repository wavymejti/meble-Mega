// =====================================================================
//  DANE FIRMY – wszystko, co trzeba uzupełnić, jest w tym jednym pliku.
//  Miejsca oznaczone "UZUPEŁNIJ" to dane przykładowe.
// =====================================================================

// Godziny w jednym zapisie (brandbook: „codziennie 8:00–22:00”)
const HOURS = 'codziennie 8:00–22:00';

export const SITE = {
  // Adres strony. Po zakupie domeny zmień na np. "https://www.twojadomena.pl"
  url: 'https://meble-mega.pl',

  name: 'Meble Mega',
  tagline: 'Meble z prawdziwego drewna, robione ręcznie i z sercem',
  description:
    'Meble z litego dębu na wymiar: stoły, biurka, regały, szafki RTV, półki i parapety. Ręczna robota, odbiór w Poznaniu, wysyłka w całej Polsce.',

  phone: '+48 665 384 498',
  email: 'kontakt@meble-mega.pl',
  // Ulica i kod są opcjonalne – puste się nie wyświetlają
  address: {
    street: 'os. Rzeczypospolitej 106',
    postalCode: '61-389',
    city: 'Poznań',
    region: 'wielkopolskie',
    country: 'PL',
  },
  // Obszar dostaw / montażu (ważne dla lokalnego SEO)
  areaServed: 'Cała Polska',
  shipping: 'Wysyłka na terenie całej Polski',
  pickup: 'Odbiór osobisty: Poznań lub Jarocin',
  hours: HOURS,
  openingHours: `Telefon: ${HOURS}`,
  openingHoursSchema: ['Mo-Su 08:00-22:00'],
  // Sprzedawca i administrator danych.
  // Pełny adres z numerem mieszkania – tylko polityka prywatności i Kontakt.
  // SITE.address (bez nr mieszkania) jest publiczny: stopka, Schema.org, Profil Google (decyzja właściciela 23.12.2026).
  owner: {
    name: 'Mateusz Szymkowiak',
    address: 'os. Rzeczypospolitej 106/9, 61-389 Poznań',
  },
  nip: '', // opcjonalnie
  foundingYear: '', // opcjonalnie, np. "1995"

  // Profile w sieci (zostaw puste, jeśli brak)
  // Profil Firmy Google (obszar usług, bez adresu). Link z cid nie zawiera adresu domowego.
  googleProfile: 'https://www.google.com/maps?cid=6964517690508366736',
  // Krótki link do wystawienia opinii (Profil Firmy → Poproś o opinie)
  googleReview: 'https://g.page/r/CZDTrJ7w76ZgEBM/review',
  facebook: '',
  instagram: '',

  // Google Analytics 4: identyfikator strumienia danych, np. 'G-ABC123XYZ'. Puste = brak GA i brak banera cookies.
  ga4Id: 'G-706SKB6KSN',

  // Formularz wyceny: darmowy klucz z https://web3forms.com (wpisz e-mail, klucz przyjdzie mailem)
  web3formsKey: '17d3434d-e92c-41c7-bde6-97ef7f843c40',
};

export const isPlaceholder = (v: string) =>
  !v || v.includes('UZUPEŁNIJ') || v.includes('example.pl') || v.includes('600 000 000');
