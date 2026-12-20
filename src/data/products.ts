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
import rozsJadalnia from '../assets/meble/stol-rozsuwany-debowy-jadalnia.jpg';
import rozsDostawka from '../assets/meble/stol-rozsuwany-debowy-dostawka.jpg';
import rozsRozlozony from '../assets/meble/stol-rozsuwany-debowy-rozlozony.jpg';
import biurkoStelaz from '../assets/meble/biurko-elektryczne-drewniane-czarny-stelaz.jpg';
import biurkoCzarne from '../assets/meble/biurko-elektryczne-drewniane-czarne.jpg';
import biurkoFotel from '../assets/meble/biurko-elektryczne-drewniane-fotel.jpg';
import biurkoBiale from '../assets/meble/biurko-elektryczne-drewniane-bialy-stelaz.jpg';
import biurkoBlat from '../assets/meble/biurko-elektryczne-drewniane-blat.jpg';
import regal from '../assets/meble/regal-na-ksiazki-drewniany.jpg';
import regalBok from '../assets/meble/regal-na-ksiazki-drewniany-bok.jpg';
import regalPusty from '../assets/meble/regal-na-ksiazki-drewniany-pusty.jpg';
import witryna from '../assets/meble/witryna-drewniana-szklana.jpg';
import witrynaFront from '../assets/meble/witryna-drewniana-szklana-front.jpg';
import witrynaPusta from '../assets/meble/witryna-drewniana-szklana-pusta.jpg';
import polkaSciana from '../assets/meble/polka-loft-drewniana-scienna.jpg';
import polkaSalon from '../assets/meble/polka-loft-drewniana-salon.jpg';
import polkaWsporniki from '../assets/meble/polka-loft-drewniana-wsporniki.jpg';
import parapet from '../assets/meble/parapet-drewniany-debowy.jpg';
import parapetBok from '../assets/meble/parapet-drewniany-debowy-bok.jpg';
import parapetFront from '../assets/meble/parapet-drewniany-debowy-front.jpg';
import balkon from '../assets/meble/zabudowa-balkonu-drewniana.jpg';
import biurkoSz from '../assets/meble/biurko-debowe-z-szuflada.jpg';
import biurkoSzFront from '../assets/meble/biurko-debowe-z-szuflada-front.jpg';
import biurkoSzBok from '../assets/meble/biurko-debowe-z-szuflada-bok.jpg';
import biurkoSzProwadnice from '../assets/meble/biurko-debowe-szuflada-prowadnice.jpg';

import komodaG from '../assets/meble/komoda-debowa-z-galkami.jpg';
import komodaGBok from '../assets/meble/komoda-debowa-z-galkami-bok.jpg';
import komodaGSzuflady from '../assets/meble/komoda-debowa-z-galkami-szuflady.jpg';
import komodaM from '../assets/meble/komoda-debowa-masywna.jpg';
import komodaMBok from '../assets/meble/komoda-debowa-masywna-bok.jpg';
import komodaMSkos from '../assets/meble/komoda-debowa-masywna-skos.jpg';
import komodaMBlat from '../assets/meble/komoda-debowa-masywna-blat.jpg';
import stolV from '../assets/meble/stol-debowy-skosne-nogi.jpg';
import stolVDetal from '../assets/meble/stol-debowy-skosne-nogi-detal.jpg';
import stolVJadalnia from '../assets/meble/stol-debowy-skosne-nogi-jadalnia.jpg';

import biurko2 from '../assets/meble/biurko-debowe-dwie-szuflady.jpg';
import biurko2Front from '../assets/meble/biurko-debowe-dwie-szuflady-front.jpg';
import biurko2Otwarte from '../assets/meble/biurko-debowe-dwie-szuflady-otwarte.jpg';

import biurko3 from '../assets/meble/biurko-debowe-na-kozlach.jpg';
import biurko3Bok from '../assets/meble/biurko-debowe-na-kozlach-bok.jpg';
import biurko3Front from '../assets/meble/biurko-debowe-na-kozlach-front.jpg';

/** Kolejność kategorii = kolejność na stronie. */
export const categories = [
  'Stoły',
  'Stoliki kawowe',
  'Biurka',
  'Szafki RTV i komody',
  'Regały i witryny',
  'Półki i parapety',
  'Zabudowy na wymiar',
] as const;
export type Category = (typeof categories)[number];

/** Kotwica kategorii w katalogu, np. "regaly-i-witryny" */
export const categorySlug = (c: string) =>
  c
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: Category;
  /** Materiał do Schema.org (Google). Domyślnie lite drewno dębowe. */
  material?: string;
  /** Krótki opis na listę i do Google (do ~155 znaków) */
  short: string;
  /** Dłuższy opis na stronę produktu (akapity) */
  description: string[];
  features: string[];
  specs: { label: string; value: string }[];
  /** Cena "od" w zł (zatwierdzona przez właściciela). null = tylko wycena indywidualna. */
  priceFrom: number | null;
  photos: Photo[];
}

// Ceny, wymiary i grubości od właściciela (panel /panel/, 20.12.2026). Brak wymiaru = „na zamówienie”.
const list: Product[] = [
  {
    slug: 'stol-debowy-do-jadalni',
    name: 'Stół dębowy do jadalni na metalowych nogach',
    category: 'Stoły',
    short:
      'Stół z litego dębu z grubym blatem i czarnymi stalowymi nogami w kształcie litery U. Robiony na wymiar do jadalni i kuchni.',
    description: [
      'Masywny stół do jadalni z blatu z litego dębu, sklejanego z szerokich lamel. Naturalny rysunek słojów i sęków sprawia, że każdy egzemplarz jest jedyny w swoim rodzaju.',
      'Blat osadzamy na solidnych stalowych nogach w kształcie litery U, malowanych proszkowo na czarno. Połączenie ciepłego drewna i surowego metalu pasuje zarówno do nowoczesnych, jak i klasycznych wnętrz.',
      'Wymiary, grubość blatu, odcień wykończenia i kształt nóg dobieramy do Twojego wnętrza.',
    ],
    features: [
      'Lity dąb – bez płyty i okleiny',
      'Wymiar dopasowany do pomieszczenia',
      'Wykończenie twardym woskiem olejnym Osmo, łatwe do odświeżenia',
      'Stalowe nogi malowane proszkowo',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stal' },
      { label: 'Standardowy wymiar', value: '160 × 80 cm, wys. 72 cm' },
      { label: 'Grubość blatu', value: '4 cm' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 1799,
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
      'Konstrukcję tworzy prostokątna rama ze stali malowanej na czarno. Drewno wykańczamy twardym woskiem olejnym Osmo, który podkreśla słoje i chroni blat.',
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
      { label: 'Wymiar', value: 'na zamówienie' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 1200,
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
      'Niska szafka RTV z litego dębu z drzwiczkami, otwartymi półkami i metalowymi nóżkami. Wymiar na zamówienie.',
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
      { label: 'Wymiar', value: 'na zamówienie' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 2099,
    photos: [
      { src: rtvBok, alt: 'Szafka RTV z litego dębu z drzwiczkami i otwartymi półkami' },
      { src: rtvFront, alt: 'Dębowa szafka RTV na metalowych nóżkach widziana z przodu' },
      { src: rtvPokoj, alt: 'Szafka RTV z drewna dębowego w pokoju na zielonym dywanie' },
      { src: rtvPolki, alt: 'Otwarte półki i fronty dębowej szafki RTV' },
      { src: rtvOtwarte, alt: 'Dębowa szafka RTV z otwartymi drzwiczkami i półkami w środku' },
      { src: rtvBlat, alt: 'Blat dębowej szafki RTV – zbliżenie na rysunek drewna' },
    ],
  },
  {
    slug: 'stol-rozsuwany-debowy',
    name: 'Duży stół rozsuwany z litego dębu',
    category: 'Stoły',
    short:
      'Duży stół z litego dębu z wysuwaną dostawką i czarnymi stalowymi nogami. Na co dzień dla rodziny, po rozsunięciu dla gości.',
    description: [
      'Duży stół do jadalni z blatem z litego dębu, który w kilka sekund powiększysz o wysuwaną dostawkę. Na co dzień zajmuje mniej miejsca, a na święta i rodzinne obiady pomieści więcej osób.',
      'Dostawka jest wykonana z tego samego drewna co blat i chowa się pod nim, dzięki czemu po złożeniu stół wygląda jak jednolita deska. Całość stoi na stabilnych stalowych nogach w kształcie płozy, malowanych proszkowo na czarno.',
      'Długość stołu, wielkość dostawki i odcień wykończenia dobieramy do Twojej jadalni.',
    ],
    features: [
      'Wysuwana dostawka z litego dębu',
      'Mechanizm chowany pod blatem',
      'Stabilne stalowe nogi w kształcie płozy',
      'Wymiar dopasowany do jadalni',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stal' },
      { label: 'Standardowy wymiar', value: '180 × 80 cm, wys. 74 cm' },
      { label: 'Grubość blatu', value: '4 cm' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 2299,
    photos: [
      { src: rozsRozlozony, alt: 'Rozsunięty stół z litego dębu widziany pod kątem' },
      { src: rozsJadalnia, alt: 'Duży dębowy stół na czarnych stalowych nogach w jadalni z krzesłami' },
      { src: rozsDostawka, alt: 'Dębowy stół z wysuniętą dostawką po prawej stronie blatu' },
    ],
  },
  {
    slug: 'biurko-elektryczne-z-drewnianym-blatem',
    name: 'Biurko elektryczne z blatem z litego dębu',
    category: 'Biurka',
    short:
      'Biurko z regulacją wysokości i blatem z litego dębu. Elektryczny stelaż czarny lub biały – pracuj na siedząco i na stojąco.',
    description: [
      'Biurko do domowego biura z blatem z litego dębu osadzonym na elektrycznym stelażu. Jednym przyciskiem podniesiesz blat do pracy na stojąco i opuścisz go z powrotem do pracy na siedząco.',
      'Dębowy blat jest ciepły w dotyku i dużo trwalszy od płyty z okleiną. Stelaż dostępny w kolorze czarnym lub białym, z panelem sterowania zamontowanym pod blatem.',
      'Szerokość i głębokość blatu dopasujemy do Twojego pokoju i sprzętu, np. dwóch monitorów.',
    ],
    features: [
      'Elektryczna regulacja wysokości',
      'Blat z litego dębu zamiast płyty',
      'Stelaż czarny lub biały',
      'Wymiar blatu na zamówienie',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stelaż stalowy' },
      { label: 'Wymiar', value: 'na zamówienie' },
      { label: 'Regulacja wysokości', value: 'elektryczna' },
      { label: 'Kolor stelaża', value: 'czarny lub biały' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 1499,
    material: 'Lite drewno dębowe, stal',
    photos: [
      { src: biurkoStelaz, alt: 'Biurko elektryczne z dębowym blatem na czarnym stelażu, z monitorem i fotelem' },
      { src: biurkoCzarne, alt: 'Dębowe biurko z regulacją wysokości na czarnym stelażu w domowym biurze' },
      { src: biurkoFotel, alt: 'Biurko z litego dębu na czarnym stelażu i skórzany fotel biurowy' },
      { src: biurkoBiale, alt: 'Biurko elektryczne z dębowym blatem na białym stelażu' },
      { src: biurkoBlat, alt: 'Blat z litego dębu biurka elektrycznego na białym stelażu z panelem sterowania' },
    ],
  },
  {
    slug: 'biurko-debowe-z-szuflada',
    name: 'Biurko z litego dębu z szufladą',
    category: 'Biurka',
    short:
      'Klasyczne biurko z litego dębu z wysuwaną szufladą i smukłymi, zwężanymi nogami. Do domowego biura lub pokoju ucznia.',
    description: [
      'Proste, ponadczasowe biurko wykonane w całości z litego dębu – blat, rama i nogi. Smukłe nogi zwężające się ku dołowi sprawiają, że mebel wygląda lekko i pasuje do niewielkich pokoi.',
      'Pod blatem jest pojemna szuflada na dokumenty, ładowarki i drobiazgi. Chodzi na metalowych prowadnicach, dzięki czemu wysuwa się lekko i równo.',
      'Szerokość i głębokość blatu, wysokość oraz liczbę szuflad dopasujemy do Twojego pokoju.',
    ],
    features: [
      'W całości z litego dębu',
      'Szuflada na metalowych prowadnicach',
      'Smukłe, zwężane nogi',
      'Wymiar na zamówienie',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb' },
      { label: 'Wymiar', value: 'na zamówienie' },
      { label: 'Szuflada', value: '1, na metalowych prowadnicach' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 950,
    photos: [
      { src: biurkoSz, alt: 'Biurko z litego dębu z wysuniętą szufladą przy oknie' },
      { src: biurkoSzFront, alt: 'Dębowe biurko z szufladą i zwężanymi nogami widziane z przodu' },
      { src: biurkoSzBok, alt: 'Biurko z litego dębu z otwartą szufladą widziane z boku' },
      { src: biurkoSzProwadnice, alt: 'Wysunięta szuflada dębowego biurka na metalowych prowadnicach – zbliżenie' },
    ],
  },
  {
    slug: 'regal-na-ksiazki-drewniany',
    name: 'Regał na książki z litego dębu',
    category: 'Regały i witryny',
    short:
      'Wysoki regał na książki z litego dębu z otwartymi półkami i zamykaną szafką na dole. Na metalowych nóżkach, wymiar na zamówienie.',
    description: [
      'Wysoki regał na książki wykonany z litego dębu. Górna część to otwarte półki na książki i dekoracje, a dolna – szafka z dwojgiem drzwiczek na rzeczy, których nie chcesz mieć na widoku.',
      'Solidne półki z litego dębu. Regał stoi na czarnych metalowych nóżkach, które nadają mu lekkości i ułatwiają sprzątanie.',
      'Wysokość, szerokość i liczbę półek dopasujemy do Twojej ściany – także do wnęki lub pod skos.',
    ],
    features: [
      'Półki z litego dębu',
      'Zamykana szafka w dolnej części',
      'Metalowe nóżki',
      'Wymiar i układ półek na zamówienie',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stal' },
      { label: 'Standardowy wymiar', value: '80 × 32 cm, wys. 180 cm' },
      { label: 'Grubość drewna', value: '2 cm' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 3500,
    photos: [
      { src: regal, alt: 'Regał na książki z litego dębu z otwartymi półkami i szafką na dole' },
      { src: regalBok, alt: 'Dębowy regał z książkami na czarnych metalowych nóżkach widziany z boku' },
      { src: regalPusty, alt: 'Pusty regał z litego dębu – widoczny rysunek drewna na tylnej ściance' },
    ],
  },
  {
    slug: 'witryna-drewniana-przeszklona',
    name: 'Witryna z litego dębu z przeszkleniem',
    category: 'Regały i witryny',
    short:
      'Przeszklona witryna z litego dębu na porcelanę i szkło, ze szklanymi półkami, szufladą i szafką. Ręcznie robiona na wymiar.',
    description: [
      'Witryna do salonu lub jadalni z korpusem z litego dębu i przeszkloną górną częścią. Szklane półki i szklane ścianki sprawiają, że porcelana, kieliszki i pamiątki są dobrze widoczne i nie zbierają kurzu.',
      'W dolnej części jest szuflada i szafka z dwojgiem drzwiczek na obrusy i zastawę. Całość stoi na metalowych nóżkach.',
      'Wymiary, liczbę półek i podział frontów dopasujemy do Twojego wnętrza. W tym samym stylu wykonamy regał lub komodę, żeby meble tworzyły komplet.',
    ],
    features: [
      'Przeszklona górna część ze szklanymi półkami',
      'Szuflada i zamykana szafka na dole',
      'Korpus i fronty z litego dębu',
      'Może tworzyć komplet z regałem i komodą',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, szkło, stal' },
      { label: 'Standardowy wymiar', value: '80 × 32 cm, wys. 180 cm' },
      { label: 'Grubość drewna', value: '2 cm' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 4500,
    material: 'Lite drewno dębowe, szkło',
    photos: [
      { src: witryna, alt: 'Dębowa witryna z przeszkleniem i porcelaną na szklanych półkach w salonie' },
      { src: witrynaFront, alt: 'Witryna z litego dębu z filiżankami i dzbankiem za szkłem, widok z przodu' },
      { src: witrynaPusta, alt: 'Pusta przeszklona witryna z litego dębu z szufladą i szafką' },
    ],
  },
  {
    slug: 'polka-loft-drewniana',
    name: 'Dębowa półka ścienna w stylu loft',
    category: 'Półki i parapety',
    short:
      'Długa półka z litej deski dębowej na czarnych stalowych wspornikach w stylu loft. Na książki i dekoracje, długość na zamówienie.',
    description: [
      'Półka ścienna z grubej deski z litego dębu, zawieszona na czarnych stalowych wspornikach. Surowa stal i ciepły dąb to klasyczne połączenie stylu industrialnego i loftowego.',
      'Wsporniki mocujemy do ściany, a półka utrzyma książki, rośliny i dekoracje – nawet przy dużej długości.',
      'Długość, głębokość i liczbę wsporników dopasujemy do ściany, np. nad kanapą, biurkiem lub w kuchni.',
    ],
    features: [
      'Gruba deska z litego dębu',
      'Stalowe wsporniki malowane na czarno',
      'Długość na zamówienie',
      'Pasuje nad kanapę, biurko i do kuchni',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stal' },
      { label: 'Standardowy wymiar', value: '160 × 25 cm' },
      { label: 'Grubość deski', value: '3 cm' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 650,
    material: 'Lite drewno dębowe, stal',
    photos: [
      { src: polkaSciana, alt: 'Długa dębowa półka loft na czarnych wspornikach z książkami i kotem' },
      { src: polkaSalon, alt: 'Półka ścienna w stylu loft nad szarą narożną kanapą w salonie' },
      { src: polkaWsporniki, alt: 'Dębowa półka na trzech stalowych wspornikach – zbliżenie' },
    ],
  },
  {
    slug: 'parapet-drewniany',
    name: 'Parapet z litego dębu',
    category: 'Półki i parapety',
    short:
      'Parapet wewnętrzny z litego dębu, docięty do okna. Ciepły w dotyku, odporny i łatwy do odnowienia.',
    description: [
      'Parapet wewnętrzny z deski z litego dębu. Zastępuje zimny parapet z konglomeratu lub PCV i od razu ociepla wygląd całego okna.',
      'Wycinamy go dokładnie pod wymiar wnęki okiennej, z wysięgiem nad grzejnikiem. Wosk twardy olejny Osmo chroni drewno przed wilgocią z doniczek, a porysowaną powierzchnię można po latach zeszlifować i odnowić.',
      'Szerokość, grubość i kształt krawędzi dobieramy do okna i reszty wnętrza.',
    ],
    features: [
      'Deska z litego dębu',
      'Docięty do wymiaru wnęki',
      'Wykończenie odporne na wilgoć',
      'Można go odnowić szlifowaniem',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb' },
      { label: 'Standardowy wymiar', value: '120 × 25 cm' },
      { label: 'Grubość', value: '2 cm' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 799,
    photos: [
      { src: parapet, alt: 'Dębowy parapet z doniczkami nad grzejnikiem' },
      { src: parapetBok, alt: 'Parapet z litego dębu widziany z boku – grubość deski' },
      { src: parapetFront, alt: 'Dębowy parapet z roślinami i kotem na tle okna' },
    ],
  },
  {
    slug: 'stol-debowy-na-skosnych-nogach',
    name: 'Stół dębowy na skośnych stalowych nogach',
    category: 'Stoły',
    short:
      'Stół z litego dębu na czarnych stalowych nogach ustawionych skośnie w kształt litery V. Robiony na wymiar do jadalni i kuchni.',
    description: [
      'Stół do jadalni z grubym blatem z litego dębu, sklejanym z szerokich lamel. Na blacie widać naturalne słoje i sęki, więc każdy egzemplarz wygląda trochę inaczej.',
      'Każda noga to dwa stalowe płaskowniki zbiegające się ku dołowi w kształt litery V, malowane proszkowo na czarno. Skośne nogi dodają stołowi lekkości i zostawiają wygodne miejsce na krzesła.',
      'Wymiary, grubość blatu i odcień wykończenia dobieramy do Twojego wnętrza.',
    ],
    features: [
      'Gruby blat z litego dębu',
      'Skośne stalowe nogi w kształcie litery V',
      'Wykończenie twardym woskiem olejnym Osmo',
      'Wymiar na zamówienie',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stal' },
      { label: 'Wymiar', value: 'na zamówienie' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 1899,
    photos: [
      { src: stolV, alt: 'Stół z litego dębu na czarnych skośnych nogach z krzesłami w jadalni' },
      { src: stolVDetal, alt: 'Stalowe nogi stołu w kształcie litery V pod grubym dębowym blatem' },
      { src: stolVJadalnia, alt: 'Dębowy stół na skośnych nogach przy oknie w jadalni' },
    ],
  },
  {
    slug: 'komoda-debowa-z-galkami',
    name: 'Komoda dębowa z szufladami i mosiężnymi gałkami',
    category: 'Szafki RTV i komody',
    short:
      'Komoda z litego dębu z trzema szufladami, dwiema szafkami i mosiężnymi gałkami, na skośnych drewnianych nóżkach. Wymiar na zamówienie.',
    description: [
      'Komoda w całości z litego dębu. Na środku ma trzy szuflady, a po bokach dwie szafki zamykane drzwiczkami. Fronty dobieramy tak, żeby rysunek słojów był dobrze widoczny.',
      'Małe okrągłe gałki w kolorze mosiądzu i skośne drewniane nóżki nadają jej lekki wygląd w stylu lat 60.',
      'Szerokość, wysokość i podział na szuflady i szafki dopasujemy do Twojego pokoju.',
    ],
    features: [
      'Korpus i fronty z litego dębu',
      'Trzy szuflady i dwie szafki',
      'Mosiężne gałki',
      'Skośne nóżki z dębu',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb' },
      { label: 'Standardowy wymiar', value: '120 × 35 cm, wys. 80 cm' },
      { label: 'Grubość blatu', value: '2 cm' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 2000,
    photos: [
      { src: komodaG, alt: 'Komoda z litego dębu z trzema szufladami, dwiema szafkami i mosiężnymi gałkami' },
      { src: komodaGBok, alt: 'Dębowa komoda na skośnych nóżkach przy oknie' },
      { src: komodaGSzuflady, alt: 'Fronty szuflad dębowej komody z wyraźnym rysunkiem słojów' },
    ],
  },
  {
    slug: 'komoda-debowa-masywna',
    name: 'Masywna komoda dębowa z czarnymi uchwytami',
    category: 'Szafki RTV i komody',
    short:
      'Masywna komoda z litego dębu z trzema szufladami, dwiema szafkami i czarnymi uchwytami. Wymiar na zamówienie.',
    description: [
      'Komoda z litego dębu o mocnej, prostej formie. Blat wystaje lekko poza korpus, a nogi są przedłużeniem grubych narożnych słupków.',
      'Trzy szuflady na środku i dwie szafki po bokach mają długie czarne metalowe uchwyty, które dobrze kontrastują z jasnym dębem.',
      'Szerokość, wysokość i podział frontów dopasujemy do Twojego wnętrza.',
    ],
    features: [
      'Blat z litego dębu',
      'Trzy szuflady i dwie szafki',
      'Czarne metalowe uchwyty',
      'Solidna konstrukcja na narożnych słupkach',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb, stal' },
      { label: 'Standardowy wymiar', value: '180 × 35 cm, wys. 80 cm' },
      { label: 'Grubość blatu', value: '2 cm' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 3599,
    photos: [
      { src: komodaM, alt: 'Masywna komoda z litego dębu z czarnymi uchwytami' },
      { src: komodaMBok, alt: 'Dębowa komoda z litego dębu widziana z boku' },
      { src: komodaMSkos, alt: 'Komoda z litego dębu z trzema szufladami i dwiema szafkami' },
      { src: komodaMBlat, alt: 'Zbliżenie na dębowy blat komody i czarny uchwyt szuflady' },
    ],
  },
  {
    slug: 'biurko-debowe-z-dwiema-szufladami',
    name: 'Biurko dębowe z dwiema szufladami na ramowych nogach',
    category: 'Biurka',
    short:
      'Biurko z litego dębu z dwiema szufladami bez uchwytów i nogami z zamkniętych dębowych ram. Do domowego biura i pokoju ucznia.',
    description: [
      'Biurko w całości z litego dębu – blat, szuflady i nogi. Po obu stronach nogi tworzą zamkniętą prostokątną ramę, dzięki czemu biurko stoi stabilnie i ma prostą, nowoczesną formę.',
      'Pod blatem są dwie szuflady bez wystających uchwytów, więc fronty tworzą gładką, jednolitą linię z widocznym rysunkiem drewna.',
      'Szerokość i głębokość blatu, wysokość oraz liczbę szuflad dopasujemy do Twojego pokoju.',
    ],
    features: [
      'Blat, szuflady i nogi z litego dębu',
      'Dwie szuflady z gładkimi frontami',
      'Nogi z zamkniętych dębowych ram',
      'Wymiar na zamówienie',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb' },
      { label: 'Standardowy wymiar', value: '120 × 52 cm, wys. 72 cm' },
      { label: 'Grubość blatu', value: '2 cm' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 1400,
    photos: [
      { src: biurko2, alt: 'Biurko z litego dębu z dwiema szufladami przy oknie' },
      { src: biurko2Front, alt: 'Dębowe biurko z dwiema szufladami i nogami w kształcie ramy, widok z przodu' },
      { src: biurko2Otwarte, alt: 'Dębowe biurko z wysuniętą szufladą' },
    ],
  },
  {
    slug: 'biurko-debowe-na-kozlach',
    name: 'Biurko dębowe na kozłach z półkami',
    category: 'Biurka',
    short:
      'Duże biurko z litego dębu na dwóch dębowych kozłach z półkami u dołu. Szeroki blat do pracy, rysowania i szycia.',
    description: [
      'Biurko w całości z litego dębu: szeroki blat oparty na dwóch kozłach z rozstawionymi nogami. Prosta konstrukcja daje dużo miejsca na nogi i krzesło.',
      'W każdym kozle jest dolna półka z dębu – na książki, segregatory albo pudełko z drobiazgami.',
      'Długość i głębokość blatu oraz wysokość biurka dopasujemy do Twojego pokoju.',
    ],
    features: [
      'Blat i kozły z litego dębu',
      'Dwie dolne półki w kozłach',
      'Dużo miejsca na nogi',
      'Wymiar na zamówienie',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb' },
      { label: 'Wymiar', value: 'na zamówienie' },
      { label: 'Wykończenie', value: 'Wosk twardy olejny Osmo' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: 1200,
    photos: [
      { src: biurko3, alt: 'Duże biurko z litego dębu na dwóch kozłach z dolnymi półkami' },
      { src: biurko3Bok, alt: 'Dębowe biurko na kozłach widziane pod kątem' },
      { src: biurko3Front, alt: 'Biurko z litego dębu na kozłach, widok z przodu' },
    ],
  },
  {
    slug: 'zabudowa-balkonu-drewniana',
    name: 'Dębowa zabudowa balkonu',
    category: 'Zabudowy na wymiar',
    short:
      'Dębowa zabudowa balkonu na wymiar: osłona balustrady, ścianka z listew i podłoga. Prywatność i ciepły wygląd balkonu.',
    description: [
      'Zabudowa balkonu z litego dębu wykonana na wymiar. Osłona balustrady z poziomych desek daje prywatność, ścianka z listew zasłania widok od sąsiadów, a dębowa podłoga zamienia betonową płytę w przyjemne miejsce do odpoczynku.',
      'Dąb jest twardy i bardzo trwały, a dodatkowo zabezpieczamy go do pracy na zewnątrz, żeby dobrze znosiło deszcz, słońce i mróz.',
      'Każdy balkon jest inny, dlatego przed wyceną mierzymy go i dobieramy zakres prac: samą osłonę, ściankę, podłogę lub komplet.',
    ],
    features: [
      'Osłona balustrady z litego dębu',
      'Ścianka z listew dla prywatności',
      'Dębowa podłoga balkonowa',
      'Dąb zabezpieczony do pracy na zewnątrz',
    ],
    specs: [
      { label: 'Materiał', value: 'Lity dąb zabezpieczony do użytku na zewnątrz' },
      { label: 'Zakres', value: 'osłona, ścianka, podłoga – do wyboru' },
      { label: 'Czas realizacji', value: 'ok. 2–3 tygodnie' },
    ],
    priceFrom: null,
    photos: [
      { src: balkon, alt: 'Balkon z dębową osłoną balustrady, ścianką z listew i dębową podłogą' },
    ],
  },
];

/** Produkty ułożone według kolejności kategorii. */
export const products: Product[] = categories.flatMap((c) => list.filter((p) => p.category === c));

export const productsByCategory = categories
  .map((name) => ({ name, slug: categorySlug(name), items: products.filter((p) => p.category === name) }))
  .filter((c) => c.items.length > 0);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Najniższa cena „od” spośród mebli z ceną – liczona sama, żeby „Ceny od …” i priceRange w Schema zgadzały się z kartami. */
export const lowestPrice = Math.min(
  ...products.map((p) => p.priceFrom).filter((n): n is number => typeof n === 'number'),
);

/** Najwyższa cena „od” – do priceRange w Schema („650–4500 zł”). */
export const highestPrice = Math.max(
  ...products.map((p) => p.priceFrom).filter((n): n is number => typeof n === 'number'),
);
