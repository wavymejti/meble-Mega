# Strona Meble Mega

Strona sklepu z ręcznie robionymi meblami z litego drewna. Zbudowana w [Astro](https://astro.build), hostowana za darmo na Cloudflare Pages.

## Gdzie co zmienić

| Co | Plik |
|---|---|
| Nazwa firmy, telefon, e-mail, adres, domena, klucz formularza | `src/config.ts` |
| Meble: nazwy, opisy, wymiary, ceny, zdjęcia | `src/data/products.ts` |
| Zdjęcia | `src/assets/meble/` |
| Tekst „O nas” | `src/pages/o-nas.astro` |
| Polityka prywatności | `src/pages/polityka-prywatnosci.astro` |

Miejsca do uzupełnienia są oznaczone słowem **UZUPEŁNIJ**.

## SEO (gotowe)

- osobna podstrona dla każdego mebla (`/meble/<nazwa>/`)
- dane strukturalne Schema.org: `FurnitureStore` (firma lokalna), `Product`, `BreadcrumbList`, `ItemList`
- automatyczna mapa strony `sitemap-index.xml` i `robots.txt`
- meta opisy, adresy kanoniczne, Open Graph (ładne podglądy na Facebooku/Messengerze)
- zdjęcia automatycznie zmniejszane i konwertowane do AVIF/WebP, z opisami alt

## Cloudflare Pages – ustawienia budowania

- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`
- Wersja Node ustawiona w pliku `.node-version`

## Uruchomienie lokalnie (opcjonalnie)

```bash
npm install
npm run dev
```
