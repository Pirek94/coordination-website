# SEO: co sprawdzić po deployu

Krótka lista do Google Search Console (usługa `coordination.pl`). Szczegóły przekierowań są w README, w sekcji „SEO techniczne”.

## Od razu po deployu

1. **Sprawdź kilka adresów w przeglądarce lub `curl -I`:**
   - `http://coordination.pl/wiedza` → 301 na `https://coordination.pl/wiedza`,
   - `https://www.coordination.pl/faq` → 301 na `https://coordination.pl/faq` (wymaga rekordu DNS `www`),
   - `https://coordination.pl/?p=<id wpisu z WordPressa>` → 301 na wpis,
   - `https://coordination.pl/category/cokolwiek`, `/author/cokolwiek`, `/o-nas`, `/doradztwo-dla-firm` → 301 na właściwą stronę,
   - `https://coordination.pl/nie-istnieje` → 404, bez canonicala strony głównej,
   - `https://coordination.pl/robots.txt` i `/sitemap.xml` → 200.
2. **Mapy witryn:** w „Mapy witryn” wyślij ponownie `https://coordination.pl/sitemap.xml` i sprawdź, że status to „Powodzenie”, a liczba wykrytych adresów zgadza się z liczbą wpisów i stron.

## W kolejnych dniach

3. **Strony → „Dlaczego strony nie są indeksowane”:** przy błędach, których dotyczyły poprawki („Nie znaleziono (404)”, „Strona zawiera przekierowanie”, „Duplikat, użytkownik nie oznaczył strony kanonicznej”, „Alternatywna strona zawierająca prawidłowy tag kanoniczny”), kliknij **„Sprawdź poprawkę”**. Walidacja trwa zwykle do kilku tygodni.
4. **Sprawdzanie adresu URL:** wklej kilka adresów i obejrzyj „Wyświetl sprawdzoną stronę”:
   - wpis (np. `https://coordination.pl/<slug>`): kanoniczny wybrany przez Google = zadeklarowany, dane strukturalne „Nawigacja okruszkowa” bez błędów,
   - stronę z listy „Wykryta – obecnie nie zindeksowana”: po sprawdzeniu użyj **„Poproś o zindeksowanie”** (dzienny limit jest mały, wybierz najważniejsze),
   - stary adres, np. `https://coordination.pl/?p=123` lub `/category/cokolwiek`: ma pokazać przekierowanie.
5. **Ulepszenia / dane strukturalne:** raport „Menu nawigacyjne” (breadcrumbs) i „Fragmenty rozszerzone” nie powinny mieć błędów.
6. **Ustawienia → Statystyki indeksowania:** udział odpowiedzi 404 i 403 powinien spadać, a 301 rosnąć przez kilka tygodni, potem też spaść.

## Po zmianie reguły WAF dla `/wp-content/uploads/`

7. Sprawdź `curl -I https://coordination.pl/wp-content/uploads/<rok>/<miesiąc>/<plik>`: 301 na `/media/...` albo 410. Jeśli dalej 403, reguła „Block scanners” nadal łapie te ścieżki.
