import type { ImageMetadata } from 'astro';

import stolJadalnia from '../assets/meble/stol-debowy-jadalnia.jpg';
import stolDetal from '../assets/meble/stol-debowy-blat-detal.jpg';
import stolikSalon from '../assets/meble/stolik-kawowy-debowy-salon.jpg';
import stolikSloje from '../assets/meble/stolik-kawowy-blat-sloje.jpg';
import stolikKrawedz from '../assets/meble/stolik-kawowy-naturalna-krawedz.jpg';
import rtvBok from '../assets/meble/szafka-rtv-debowa-bok.jpg';
import rtvFront from '../assets/meble/szafka-rtv-debowa-front.jpg';
import rtvPokoj from '../assets/meble/szafka-rtv-debowa-pokoj.jpg';
import rtvPolki from '../assets/meble/szafka-rtv-debowa-polki.jpg';
import rtvOtwarte from '../assets/meble/szafka-rtv-debowa-otwarte-drzwi.jpg';
import rtvBlat from '../assets/meble/szafka-rtv-debowa-blat.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  /** Krótki opis na listę i do Google (do ~155 znaków) */
  short: string;
  /** Dłuższy opis na stronę produktu (akapity) */
  description: string[];
  features: string[];
  specs: { label: string; value: string }[];
  /** Cena "od" w zł. Zostaw null, jeśli tylko wycena indywidualna. */
  priceFrom: number | null;
  photos: Photo[];
}

// UZUPEŁNIJ: wymiary, wykończenia i ceny to wartości przykładowe – popraw na prawdziwe.
export const products: Product[] = [
  {
    slug: 'stol-debowy-do-jadalni',
    name: 'Stół dębowy do jadalni na metalowych nogach',
    category: 'Stoły',
    short:
      'Stół z litego dębu z grubym blatem i czarnymi stalowymi nogami w kształcie litery U. Robiony na wymiar do jadalni i kuchni.',
    description: [
      'Masywny stół do jadalni z blatu z litego drewna dębowego, sklejanego z szerokich lamel. Naturalny rysunek słojów i sęków sprawia, że każdy egzemplarz jest jedyny w swoim rodzaju.',
      'Blat osadzamy na solidnych stalowych nogach w kształcie litery U, malowanych proszkowo na czarno. Połączenie ciepłego drewna i surowego metalu pasuje zarówno do nowoczesnych, jak i klasycznych wnętrz.',
      'Wymiary, grubość blatu, kolor oleju i kształt nóg dobieramy do Twojego wnętrza.',
    ],
    features: [
      'Lity dąb – bez płyty i okleiny',
      'Wymiar dopasowany do pomieszczenia',
      'Wykończenie olejowoskiem, łatwe do odświeżenia',
      'Stalowe nogi malowane proszkowo',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stal' },
      { label: 'Przykładowy wymiar', value: '180 × 90 cm, wys. 76 cm' },
      { label: 'Grubość blatu', value: 'ok. 4 cm' },
      { label: 'Wykończenie', value: 'Olejowosk naturalny' },
      { label: 'Czas realizacji', value: 'ok. 4–6 tygodni' },
    ],
    priceFrom: null,
    photos: [
      { src: stolJadalnia, alt: 'Dębowy stół na czarnych metalowych nogach w jadalni z kominkiem' },
      { src: stolDetal, alt: 'Zbliżenie na narożnik grubego blatu stołu z litego dębu' },
    ],
  },
  {
    slug: 'stolik-kawowy-debowy-z-polka',
    name: 'Stolik kawowy dębowy z półką',
    category: 'Stoliki kawowe',
    short:
      'Stolik kawowy z litego dębu z naturalną krawędzią, dolną półką i stalową ramą. Ręcznie wykonany do salonu.',
    description: [
      'Stolik kawowy z blatem z litego dębu, z zachowaną naturalną, nieregularną krawędzią drewna. Dolna półka z tego samego drewna daje miejsce na książki i czasopisma.',
      'Konstrukcję tworzy prostokątna rama ze stali malowanej na czarno. Całość wykańczamy olejem, który podkreśla słoje i chroni drewno.',
      'Wykonujemy w dowolnym wymiarze – dopasujemy go do Twojej kanapy i salonu.',
    ],
    features: [
      'Naturalna krawędź blatu (tzw. live edge)',
      'Dodatkowa półka z litego dębu',
      'Stabilna stalowa rama',
      'Każdy egzemplarz ma niepowtarzalny rysunek drewna',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stal' },
      { label: 'Przykładowy wymiar', value: '120 × 60 cm, wys. 45 cm' },
      { label: 'Wykończenie', value: 'Olej naturalny' },
      { label: 'Czas realizacji', value: 'ok. 3–5 tygodni' },
    ],
    priceFrom: null,
    photos: [
      { src: stolikSalon, alt: 'Dębowy stolik kawowy z półką w salonie z różową kanapą' },
      { src: stolikSloje, alt: 'Blat stolika kawowego z widocznymi słojami i sękami dębu' },
      { src: stolikKrawedz, alt: 'Naturalna krawędź blatu dębowego stolika kawowego' },
    ],
  },
  {
    slug: 'szafka-rtv-debowa',
    name: 'Szafka RTV z litego dębu',
    category: 'Szafki RTV i komody',
    short:
      'Niska szafka RTV z litego drewna dębowego z drzwiczkami, otwartymi półkami i metalowymi nóżkami. Wymiar na zamówienie.',
    description: [
      'Szafka pod telewizor wykonana w całości z litego dębu. Łączy zamykane schowki z otwartymi półkami na sprzęt, książki i dekoracje.',
      'Fronty mają widoczny, żywy rysunek drewna, a całość stoi na smukłych, czarnych metalowych nóżkach, dzięki czemu mebel wygląda lekko.',
      'Długość, liczbę drzwiczek i układ półek projektujemy pod Twój telewizor i wnętrze. Ten sam styl możemy zastosować w komodzie lub witrynie.',
    ],
    features: [
      'Korpus i fronty z litego dębu',
      'Układ półek i drzwiczek na zamówienie',
      'Metalowe nóżki ułatwiające sprzątanie',
      'Możliwość wykonania otworów na kable',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stal' },
      { label: 'Przykładowy wymiar', value: '180 × 45 cm, wys. 60 cm' },
      { label: 'Wykończenie', value: 'Olejowosk naturalny' },
      { label: 'Czas realizacji', value: 'ok. 4–6 tygodni' },
    ],
    priceFrom: null,
    photos: [
      { src: rtvBok, alt: 'Szafka RTV z litego dębu z drzwiczkami i otwartymi półkami' },
      { src: rtvFront, alt: 'Dębowa szafka RTV na metalowych nóżkach widziana z przodu' },
      { src: rtvPokoj, alt: 'Szafka RTV z drewna dębowego w pokoju na zielonym dywanie' },
      { src: rtvPolki, alt: 'Otwarte półki i fronty dębowej szafki RTV' },
      { src: rtvOtwarte, alt: 'Dębowa szafka RTV z otwartymi drzwiczkami i półkami w środku' },
      { src: rtvBlat, alt: 'Blat dębowej szafki RTV – zbliżenie na rysunek drewna' },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
