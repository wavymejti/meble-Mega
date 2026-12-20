import { productsByCategory, type Category } from './products';

/**
 * Teksty SEO stron kategorii (/meble/<kategoria>/).
 * Strona kategorii powstaje tylko wtedy, gdy kategoria ma tu wpis i co najmniej 2 meble.
 * Pozostałe kategorie linkują do kotwicy w katalogu (/meble/#<kategoria>).
 * Piszemy tylko prawdę o tym, co robimy – bez wymyślonych liczb i obietnic.
 */
export interface CategoryPage {
  /** Nagłówek H1 – fraza, którą ludzie wpisują w Google */
  h1: string;
  /** Tytuł w Google (bez " | Meble Mega" – dokleja się sam). Do ~50 znaków. */
  title: string;
  /** Opis w wynikach Google, do ~155 znaków */
  description: string;
  /** Akapity pod nagłówkiem */
  intro: string[];
}

const pages: Partial<Record<Category, CategoryPage>> = {
  Stoły: {
    h1: 'Stoły dębowe na wymiar',
    title: 'Stoły dębowe na wymiar, lity dąb',
    description:
      'Stoły z litego dębu do jadalni i kuchni, robione ręcznie na wymiar – także rozsuwane. Odbiór w Poznaniu lub Jarocinie, wysyłka w całej Polsce.',
    intro: [
      'Robimy stoły do jadalni i kuchni z litego dębu – bez płyty i okleiny. Blat sklejamy z szerokich lamel, więc widać na nim naturalne słoje i sęki, a każdy stół wygląda trochę inaczej.',
      'Długość, szerokość, grubość blatu, odcień wykończenia i rodzaj nóg dobieramy do Twojego wnętrza. Jeśli na co dzień potrzebujesz mniejszego stołu, a od święta większego, zrobimy wersję rozsuwaną z dostawką z tego samego drewna.',
    ],
  },
  Biurka: {
    h1: 'Biurka z litego dębu na wymiar',
    title: 'Biurka z litego dębu na wymiar',
    description:
      'Biurka z litego dębu na wymiar: elektryczne z regulacją wysokości albo klasyczne – z szufladami lub na kozłach. Ręczna robota, odbiór w Poznaniu, wysyłka w całej Polsce.',
    intro: [
      'Biurko z litego dębu jest ciepłe w dotyku i dużo trwalsze od płyty z okleiną, a porysowany blat można po latach przeszlifować i odnowić.',
      'Robimy dwa rodzaje biurek: z blatem dębowym na elektrycznym stelażu do pracy na siedząco i na stojąco oraz klasyczne biurka w całości z drewna – z szufladami albo na dębowych kozłach. Szerokość i głębokość blatu dopasujemy do pokoju i sprzętu.',
    ],
  },
  'Szafki RTV i komody': {
    h1: 'Komody i szafki RTV z litego dębu',
    title: 'Komody i szafki RTV z litego dębu na wymiar',
    description:
      'Komody z szufladami i szafki RTV z litego dębu, robione ręcznie na wymiar. Odbiór w Poznaniu lub Jarocinie, wysyłka w całej Polsce.',
    intro: [
      'Komody i szafki pod telewizor robimy w całości z litego dębu – korpus, fronty i blat. Na frontach dobrze widać naturalny rysunek słojów.',
      'Szerokość, wysokość, liczbę szuflad i szafek oraz rodzaj uchwytów dopasujemy do Twojego pokoju. Komodę, szafkę RTV i regał możemy zrobić w jednym stylu, żeby tworzyły komplet.',
    ],
  },
  'Regały i witryny': {
    h1: 'Regały i witryny z litego dębu',
    title: 'Regały na książki i witryny z litego dębu',
    description:
      'Regały na książki i przeszklone witryny z litego dębu, robione ręcznie na wymiar – także do wnęki. Odbiór w Poznaniu lub Jarocinie, wysyłka w całej Polsce.',
    intro: [
      'Regały na książki i witryny robimy z litego dębu. Grube dębowe półki nie uginają się pod ciężarem książek, a przeszklona witryna pokaże porcelanę i szkło bez zbierania kurzu.',
      'Wysokość, szerokość, liczbę półek i podział frontów dopasujemy do Twojej ściany – także do wnęki lub pod skos. Regał, witrynę i komodę możemy zrobić w jednym stylu, żeby tworzyły komplet.',
    ],
  },
  'Półki i parapety': {
    h1: 'Półki i parapety dębowe na wymiar',
    title: 'Półki ścienne i parapety dębowe na wymiar',
    description:
      'Dębowe półki ścienne w stylu loft i parapety z litego dębu, docięte na wymiar. Ręczna robota, odbiór w Poznaniu lub Jarocinie, wysyłka w całej Polsce.',
    intro: [
      'Z grubych desek z litego dębu robimy półki ścienne na stalowych wspornikach oraz parapety wewnętrzne docięte dokładnie pod wnękę okienną.',
      'Dąb wykańczamy twardym woskiem olejnym Osmo, który podkreśla słoje i chroni drewno, a porysowaną powierzchnię można po latach zeszlifować i odnowić. Długość, głębokość i grubość dobieramy do ściany lub okna.',
    ],
  },
};

export const categoryPages = productsByCategory
  .filter((c) => pages[c.name as Category] && c.items.length >= 2)
  .map((c) => ({ ...c, page: pages[c.name as Category]! }));

/** Link do kategorii: osobna strona, jeśli istnieje, inaczej kotwica w katalogu. */
export const categoryHref = (name: string) => {
  const cat = categoryPages.find((c) => c.name === name);
  return cat ? `/meble/${cat.slug}/` : `/meble/#${productsByCategory.find((c) => c.name === name)?.slug ?? ''}`;
};
