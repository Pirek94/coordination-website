import { baseOpenGraph } from "@/lib/site";
import type { Metadata } from "next";
import SubpageHeader from "@/components/SubpageHeader/SubpageHeader";
import Prose from "@/components/Prose/Prose";
import Footer from "@/components/Footer/Footer";
import SiteNav from "@/components/SiteNav/SiteNav";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Polityka prywatności serwisu coordination.pl: administrator danych, cele i podstawy prawne przetwarzania, odbiorcy danych, Twoje prawa oraz pliki cookies.",
  alternates: { canonical: "/polityka-prywatnosci" },
  openGraph: {
    ...baseOpenGraph,
    title: "Polityka prywatności | Coordination",
    description:
      "Polityka prywatności serwisu coordination.pl: administrator danych, cele i podstawy prawne przetwarzania, odbiorcy danych, Twoje prawa oraz pliki cookies.",
    url: "/polityka-prywatnosci",
  },
};

export default function PolitykaPrywatnosciPage() {
  return (
    <>
      <SiteNav variant="subpage" />
      <SubpageHeader
        title="Polityka prywatności"
        lead="Informacje o przetwarzaniu danych osobowych w serwisie coordination.pl."
        crumbs={[{ label: "Strona główna", href: "/" }, { label: "Polityka prywatności" }]}
      />

      <Prose>
        <h2>1. Informacje ogólne</h2>
        <p>
          Niniejsza polityka dotyczy serwisu internetowego działającego pod adresem{" "}
          <strong>coordination.pl</strong>.
        </p>
        <p>
          Operatorem serwisu i administratorem danych osobowych jest <strong>Szymon Pirko</strong>,
          Stargard Gubiński 1, 66-620 Gubin, e-mail: <strong>kontakt@coordination.pl</strong>, tel.
          +48 790 485 873.
        </p>
        <p>Administrator przetwarza dane osobowe podane dobrowolnie w serwisie w celu:</p>
        <ul>
          <li>odpowiedzi na wiadomość wysłaną przez formularz kontaktowy lub e-mailem,</li>
          <li>
            przygotowania i opublikowania odpowiedzi na pytanie zadane przez formularz w zakładce
            FAQ,
          </li>
          <li>prowadzenia rozmów o współpracy i realizacji zamówionych usług,</li>
          <li>wysyłania newslettera, jeśli użytkownik wyraził na to zgodę,</li>
          <li>prowadzenia statystyk odwiedzin, jeśli użytkownik wyraził na to zgodę,</li>
          <li>
            zapewnienia bezpieczeństwa i prawidłowego działania serwisu oraz ustalenia, dochodzenia
            lub obrony roszczeń.
          </li>
        </ul>
        <p>Serwis pozyskuje informacje o użytkownikach w następujący sposób:</p>
        <ul>
          <li>
            przez dane wpisane dobrowolnie w formularzach, które trafiają do systemów administratora
            (poczta elektroniczna, system obsługi zapytań, panel serwisu),
          </li>
          <li>
            przez zapisywanie w urządzeniu końcowym plików cookies i podobnych danych (pkt 6),
          </li>
          <li>przez logi serwera prowadzone przez dostawcę hostingu (pkt 2).</li>
        </ul>

        <h2>2. Hosting</h2>
        <p>
          Serwis jest hostowany (technicznie utrzymywany) przez <strong>Cloudflare, Inc.</strong>
        </p>
        <p>
          Dostawca hostingu, aby zapewnić niezawodność i bezpieczeństwo serwisu, prowadzi logi na
          poziomie serwera. Zapisowi mogą podlegać:
        </p>
        <ul>
          <li>adresy żądanych zasobów (stron, plików),</li>
          <li>czas nadejścia zapytania i czas wysłania odpowiedzi,</li>
          <li>informacje o błędach, które wystąpiły przy obsłudze zapytania,</li>
          <li>
            adres strony odwiedzonej poprzednio (referer), jeśli przejście nastąpiło przez odnośnik,
          </li>
          <li>informacje o przeglądarce i urządzeniu,</li>
          <li>adres IP.</li>
        </ul>
        <p>Logi służą wyłącznie do administrowania serwisem i ochrony przed nadużyciami.</p>

        <h2>3. Podstawy prawne, odbiorcy danych i Twoje prawa</h2>
        <p>Dane osobowe są przetwarzane na podstawie:</p>
        <ul>
          <li>
            <strong>art. 6 ust. 1 lit. a RODO</strong> (zgoda): newsletter oraz narzędzia
            analityczne,
          </li>
          <li>
            <strong>art. 6 ust. 1 lit. b RODO</strong>: działania przed zawarciem umowy i jej
            wykonanie,
          </li>
          <li>
            <strong>art. 6 ust. 1 lit. c RODO</strong>: obowiązki prawne administratora, np.
            podatkowe i rachunkowe,
          </li>
          <li>
            <strong>art. 6 ust. 1 lit. f RODO</strong> (prawnie uzasadniony interes administratora):
            odpowiedź na wiadomość lub pytanie, kontakt z użytkownikiem, bezpieczeństwo serwisu oraz
            ustalenie, dochodzenie lub obrona roszczeń.
          </li>
        </ul>
        <p>
          Administrator może przekazywać dane osobowe innym odbiorcom, jeśli jest to niezbędne do
          realizacji powyższych celów. Dotyczy to takich grup odbiorców:
        </p>
        <ul>
          <li>
            dostawca hostingu i infrastruktury serwisu (Cloudflare, Inc.), na zasadzie powierzenia,
          </li>
          <li>
            dostawcy usług poczty elektronicznej i wysyłki wiadomości e-mail (np. Resend, Inc.),
          </li>
          <li>
            dostawca narzędzi analitycznych (Google Ireland Limited), wyłącznie po wyrażeniu zgody,
          </li>
          <li>
            upoważnieni współpracownicy administratora, którzy korzystają z danych w celu realizacji
            celów serwisu.
          </li>
        </ul>
        <p>Dane nie są sprzedawane osobom trzecim.</p>
        <p>
          Niektórzy z tych odbiorców mają siedzibę lub przetwarzają dane w Stanach Zjednoczonych,
          czyli poza Europejskim Obszarem Gospodarczym. Przekazanie odbywa się na podstawie decyzji
          Komisji Europejskiej o odpowiednim stopniu ochrony (EU-U.S. Data Privacy Framework) lub
          standardowych klauzul umownych zatwierdzonych przez Komisję Europejską.
        </p>
        <p>Dane osobowe są przechowywane nie dłużej, niż jest to konieczne:</p>
        <ul>
          <li>
            dane z zapytań i korespondencji: przez czas prowadzenia rozmów, a następnie do upływu
            okresu przedawnienia ewentualnych roszczeń,
          </li>
          <li>
            dane związane z realizacją usług: przez okres wymagany przepisami, np. o rachunkowości,
          </li>
          <li>
            dane przetwarzane na podstawie zgody (newsletter): do jej wycofania, nie dłużej niż 5
            lat,
          </li>
          <li>
            pytania z formularza FAQ: imię i adres e-mail do czasu udzielenia odpowiedzi i
            ewentualnego powiadomienia o niej; sama treść pytania może zostać opublikowana na
            stronie, zawsze bez imienia i danych kontaktowych.
          </li>
        </ul>
        <p>Przysługuje Ci prawo żądania od administratora:</p>
        <ul>
          <li>dostępu do danych osobowych Ciebie dotyczących i otrzymania ich kopii,</li>
          <li>ich sprostowania,</li>
          <li>usunięcia,</li>
          <li>ograniczenia przetwarzania,</li>
          <li>przenoszenia danych.</li>
        </ul>
        <p>
          Przysługuje Ci prawo do wniesienia sprzeciwu wobec przetwarzania danych na podstawie
          prawnie uzasadnionego interesu administratora, przy czym sprzeciw nie będzie mógł być
          uwzględniony, jeśli istnieją ważne prawnie uzasadnione podstawy przetwarzania nadrzędne
          wobec Twoich interesów, praw i wolności, w szczególności ustalenie, dochodzenie lub obrona
          roszczeń.
        </p>
        <p>
          Zgodę możesz wycofać w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania,
          którego dokonano przed jej wycofaniem.
        </p>
        <p>
          Na działania administratora przysługuje skarga do Prezesa Urzędu Ochrony Danych Osobowych,
          ul. Stawki 2, 00-193 Warszawa.
        </p>
        <p>
          Podanie danych osobowych jest dobrowolne, ale niezbędne do odpowiedzi na wiadomość lub
          pytanie i do nawiązania współpracy.
        </p>
        <p>
          Wobec Ciebie nie są podejmowane decyzje oparte wyłącznie na zautomatyzowanym
          przetwarzaniu, w tym profilowaniu, wywołujące skutki prawne lub w podobny sposób istotnie
          na Ciebie wpływające.
        </p>

        <h2>4. Informacje w formularzach</h2>
        <p>
          Serwis zbiera informacje podane dobrowolnie przez użytkownika, w tym dane osobowe, o ile
          zostaną podane:
        </p>
        <ul>
          <li>
            <strong>formularz kontaktowy</strong>: adres e-mail, numer telefonu, treść wiadomości
            oraz informacja o zgodach. Wiadomość trafia na skrzynkę e-mail administratora i do
            systemu obsługi zapytań,
          </li>
          <li>
            <strong>formularz pytania w zakładce FAQ</strong>: treść pytania oraz, jeśli je podasz,
            imię i adres e-mail. Pytanie trafia do panelu serwisu. Odpowiedź może zostać
            opublikowana na stronie, zawsze bez imienia i danych kontaktowych. Jeśli podasz adres
            e-mail, możemy powiadomić Cię o publikacji odpowiedzi.
          </li>
        </ul>
        <p>
          Serwis może zapisać informacje o parametrach połączenia (oznaczenie czasu, adres IP), np.
          w celu ochrony formularzy przed spamem.
        </p>
        <p>
          Dane podane w formularzu są przetwarzane w celu wynikającym z jego funkcji. Każdorazowo
          opis formularza informuje, do czego on służy.
        </p>

        <h2>5. Logi administratora</h2>
        <p>
          Informacje o działaniu serwisu, w tym o błędach i nieudanych próbach wysłania formularzy,
          mogą podlegać logowaniu. Dane te są wykorzystywane wyłącznie w celu administrowania
          serwisem.
        </p>

        <h2>6. Informacja o plikach cookies</h2>
        <p>Serwis korzysta z plików cookies i podobnych technologii (np. pamięci przeglądarki).</p>
        <p>
          Pliki cookies (tzw. „ciasteczka”) to dane informatyczne, w szczególności pliki tekstowe,
          które są przechowywane w urządzeniu końcowym użytkownika i przeznaczone do korzystania ze
          stron internetowych serwisu. Zazwyczaj zawierają nazwę strony, z której pochodzą, czas
          przechowywania w urządzeniu i unikalny numer.
        </p>
        <p>Pliki cookies są wykorzystywane w celu:</p>
        <ul>
          <li>zapewnienia prawidłowego działania i bezpieczeństwa serwisu (cookies niezbędne),</li>
          <li>
            prowadzenia statystyk odwiedzin (cookies analityczne), wyłącznie po wyrażeniu zgody.
          </li>
        </ul>
        <p>
          Stosowane są dwa rodzaje plików cookies: „sesyjne”, przechowywane do czasu opuszczenia
          strony lub zamknięcia przeglądarki, oraz „stałe”, przechowywane przez czas określony w ich
          parametrach lub do czasu ich usunięcia przez użytkownika.
        </p>
        <p>
          Pliki cookies mogą być wykorzystywane również przez współpracujące z administratorem
          podmioty:
        </p>
        <ul>
          <li>
            <strong>Google Analytics 4</strong> (Google Ireland Limited, Google LLC): statystyki
            odwiedzin, np. liczba wejść, źródła ruchu, najczęściej oglądane strony. Uruchamiane
            wyłącznie po wyrażeniu zgody,
          </li>
          <li>
            <strong>odtwarzacze podcastu</strong> (Spotify AB, Apple Inc.) osadzone na stronie
            podcastu, które przy wyświetleniu mogą zapisywać własne pliki cookies zgodnie z
            politykami prywatności tych podmiotów.
          </li>
        </ul>

        <h2>7. Zarządzanie plikami cookies: jak wyrazić i cofnąć zgodę?</h2>
        <p>
          Cookies analityczne są zapisywane wyłącznie po wyrażeniu zgody, którą możesz w każdej
          chwili wycofać.
        </p>
        <p>
          Możesz też zmienić ustawienia plików cookies w przeglądarce: zablokować je lub usunąć.
          Wyłączenie cookies niezbędnych może utrudnić korzystanie z niektórych funkcji serwisu.
          Instrukcje znajdziesz w pomocy przeglądarki: Chrome, Safari, Firefox, Edge, Opera oraz na
          urządzeniach mobilnych (Android, Safari na iOS).
        </p>

        <h2>8. Zmiany polityki prywatności</h2>
        <p>
          Polityka prywatności może być aktualizowana w przypadku zmiany przepisów prawa, sposobu
          działania serwisu lub stosowanych narzędzi. W sprawach związanych z danymi osobowymi
          skontaktuj się z administratorem pod adresem kontakt@coordination.pl.
        </p>
      </Prose>

      <Footer />
    </>
  );
}
