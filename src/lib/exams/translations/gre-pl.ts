import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';

const STRUCTURE_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html';
const CONTENT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content.html';
const AW_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing.html';
const VERBAL_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/verbal-reasoning.html';
const QUANT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/quantitative-reasoning.html';
const SCORES_URL = 'https://www.ets.org/gre/test-takers/general-test/scores/understand-scores.html';
const BULLETIN_PDF = 'https://www.ets.org/content/dam/ets-india/pdfs/gre/gre-info-bulletin.pdf';

/**
 * Główny hub testu GRE General Test (/pl/exams/gre).
 *
 * Każdy fakt dotyczący egzaminu odzwierciedla src/lib/exams/configs/gre.ts, zweryfikowany z
 * dokumentacją ETS w dniu 2026-09-18.
 */

const greHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'gre-verbal-and-quant-samples',
      heading: 'Trzy przykładowe zadania z części słownej (Verbal) i ilościowej (Quantitative) GRE z omówieniem',
      introMd:
        'Każdy rozwiązany przykład odpowiada lekcji w naszym darmowym [kursie GRE General Test](/courses/gre), dzięki czemu możesz od razu przećwiczyć daną metodę, jeśli któryś dystraktor Cię zwiedzie.',
      questions: [
        {
          id: 'gre-hub-sample-text-completion',
          title: 'Użycie sygnałów kontrastu do dokończenia zdania',
          topic: 'Verbal Reasoning: Text Completion',
          stemMd:
            'Chociaż archiwiści miejscy spodziewali się, że dziewiętnastowieczne rejestry portowe będą beznadziejnie _______ po stuleciu spędzonym w wilgotnych piwnicznych sklepieniach, oprawy z papieru szmacianego wyjątkowo dobrze oparły się pleśni i zachowały niemal każdą kolumnę cyfr.',
          options: [
            { id: 'A', text: 'nieczytelne', note: '' },
            { id: 'B', text: 'niezweryfikowane', note: 'To, czy liczby były niezależnie audytowane, nie wynika z przechowywania w wilgotnej piwnicy; kontrast dotyczy fizycznej czytelności.' },
            { id: 'C', text: 'lukratywne', note: 'Wartość finansowa nie jest ani zagrożona przez wilgotne piwnice, ani kontrastowana z odpornością na pleśń i zachowaniem cyfr.' },
            { id: 'D', text: 'wyczerpujące', note: 'Słowo „wyczerpujące” oznacza kompletne pod względem zakresu; archiwiści obawiali się, że wilgoć zniszczy czytelność, a nie zmniejszy zakres.' },
            { id: 'E', text: 'metodyczne', note: 'Określenie „metodyczne” chwali uporządkowane prowadzenie ksiąg, co koliduje ze słowem „beznadziejnie” oraz kontrastem wprowadzonym przez „Chociaż”.' },
          ],
          answer: 'A',
          workingMd: `Najpierw spójrz na spójnik zwrotny **Chociaż** oraz zdanie po przecinku: oprawy z papieru szmacianego *„wyjątkowo dobrze oparły się pleśni i zachowały niemal każdą kolumnę cyfr”.*

Ponieważ **Chociaż** wprowadza ostry kontrast między oczekiwaniami a rzeczywistością, archiwiści musieli spodziewać się, że wilgotne piwnice uczynią rejestry niemożliwymi do odczytania:

- **A ("nieczytelne")** bezpośrednio odpowiada temu oczekiwaniu: zniszczone przez pleśń i niemożliwe do odczytania.
- **B ("niezweryfikowane")**, **C ("lukratywne")**, **D ("wyczerpujące")** oraz **E ("metodyczne")** albo kłócą się ze słowem „beznadziejnie”, albo ignorują kontrast z fizycznym stanem zachowania.`,
          lesson: 'Przewidź własne proste słowo na podstawie wskazówki i spójnika kontrastu („chociaż”, „jednak”, „niemniej”) przed przeczytaniem pięciu opcji odpowiedzi.',
        },
        {
          id: 'gre-hub-sample-reading-structure',
          title: 'Określenie roli mechanizmu pobocznego w argumentacji',
          topic: 'Verbal Reasoning: Reading Comprehension',
          stimulusMd:
            'Badania miejskich wysp ciepła przez długi czas skupiały się na ciemnych nawierzchniach asfaltowych jako głównym powodzie, dla którego centra miast pozostają o kilka stopni cieplejsze niż wiejskie pastwiska po zachodzie słońca. Niedawne pomiary termowizyjne w dwunastu średniej wielkości miastach europejskich komplikują ten obraz. Chociaż ciemne powierzchnie rzeczywiście pochłaniają więcej popołudniowego promieniowania słonecznego, wąskie kaniony uliczne zbudowane z kamienia i cegły zatrzymują ciepło przede wszystkim dlatego, że otaczające ściany blokują ucieczkę promieniowania podczerwonego w stronę otwartego nieba. Przemalowanie dachów na blady odcień bieli może nieznacznie obniżyć temperaturę powierzchni w południe, ale niemal nie zmienia nocnego ciepła tam, gdzie wysokie fasady zatrzymują emisję długofalową.',
          stemMd:
            'W tekście autor wspomina o **przemalowaniu dachów na blady odcień bieli** przede wszystkim po to, aby',
          options: [
            { id: 'A', text: 'zilustrować, dlaczego działania ukierunkowane wyłącznie na pochłanianie promieniowania słonecznego mają ograniczony wpływ na nocne ciepło w miastach', note: '' },
            { id: 'B', text: 'zaproponować opłacalną politykę, którą miasta powinny natychmiast wdrożyć obok poszerzania kanionów ulicznych', note: 'Autor nazywa efekt jasnych dachów jedynie nieznacznym w dzień i niemal bezskutecznym w nocy, nigdzie nie postulując wdrożenia takiej polityki.' },
            { id: 'C', text: 'pogodzić sprzeczne pomiary termowizyjne zarejestrowane przed i po zachodzie słońca', note: 'Obrazowanie termowizyjne wyjaśniło mechanizm, a nie dostarczyło sprzecznych danych wymagających pogodzenia.' },
            { id: 'D', text: 'dowodzić, że nawierzchnie asfaltowe przyczyniają się do dziennego nagrzewania bardziej niż fasady z cegły', note: 'Zdanie zestawia jasne dachy z wąskimi kanionami ulicznymi, a nie asfalt z cegłą w ciągu dnia.' },
            { id: 'E', text: 'odrzucić europejskie badania termowizyjne jako niemające zastosowania do miast z szerszymi alejami', note: 'Nic nie wskazuje na odrzucenie europejskich badań; stanowią one dowód wspierający główną tezę autora.' },
          ],
          answer: 'A',
          workingMd: `Przeczytaj ostatnie zdanie w kontekście zdania bezpośrednio przed nim:

1. Zdania 2–3 wprowadzają **komplikację**: nocne ciepło wynika głównie z tego, że wąskie kaniony uliczne blokują wychodzące promieniowanie podczerwone, a nie wyłącznie z pochłaniania słońca przez ciemne nawierzchnie.
2. Zdanie 4 sprawdza to rozróżnienie na przykładzie znanego środka (**przemalowanie dachów na blady odcień bieli**): ponieważ jasna farba ogranicza dzienne pochłanianie ciepła bez otwierania widoku na niebo, *„niemal nie zmienia nocnego ciepła”*.

Opcja **A** dokładnie opisuje tę funkcję strukturalną; pozostałe odpowiedzi przypisują autorowi zalecenie lub spór, których w tekście nie ma.`,
          lesson: 'W pytaniach typu „przede wszystkim po to, aby” prześledź związek przytoczonego szczegółu z poprzedzającym twierdzeniem autora, zamiast oceniać go w oderwaniu od kontekstu.',
        },
        {
          id: 'gre-hub-sample-successive-percent',
          title: 'Odwrócenie zmiany procentowej z powrotem do ceny wyjściowej',
          topic: 'Quantitative Reasoning: Arithmetic (percents and successive changes)',
          stemMd:
            'Niezależna księgarnia podniosła w styczniu cenę atlasu w twardej oprawie o $25\\%$, a następnie obniżyła styczniową cenę o $20\\%$ podczas wiosennej wyprzedaży. Jeśli cena wyprzedażowa wynosi €48, jaka była pierwotna cena atlasu przed styczniem?',
          options: [
            { id: 'A', text: '€42', note: 'Zakłada, że te dwie zmiany procentowe dały łącznie dodatni wzrost netto $+14\\%$, zamiast sprawdzić iloczyn $1.25 \\times 0.80 = 1.00$.' },
            { id: 'B', text: '€45', note: 'Odejmuje $5\\%$ od €48 zamiast zauważyć, że podwyżka o $25\\%$, po której następuje obniżka o $20\\%$, znosi się dokładnie do $100\\%$ wartości początkowej.' },
            { id: 'C', text: '€48', note: '' },
            { id: 'D', text: '€50', note: 'Traktuje $+25\\%$ i $-20\\%$ tak, jakby odnosiły się do tej samej podstawy (dając $+5\\%$), a następnie niedokładnie przelicza €48.' },
            { id: 'E', text: '€54', note: 'Błędnie odwraca mnożnik wyprzedaży zamiast pomnożyć przez siebie oba czynniki zmiany: $1.25$ oraz $0.80$.' },
          ],
          answer: 'C',
          workingMd: `Przelicz każdą zmianę procentową na **mnożnik dziesiętny** zastosowany do ceny wyjściowej $P$:

- Wzrost o $25\\%$ oznacza mnożenie przez $1 + 0.25 = 1.25 = \\frac{5}{4}$.
- Obniżka nowej ceny o $20\\%$ oznacza mnożenie przez $1 - 0.20 = 0.80 = \\frac{4}{5}$.

Pomnóż oba czynniki przez siebie:

$$P_{\\text{sale}} = P \\times \\frac{5}{4} \\times \\frac{4}{5} = P$$

Obie zmiany znoszą się wzajemnie co do joty, więc $P = €48$ (48 euro).`,
          lesson: 'Nigdy nie dodawaj ani nie odejmuj zmian procentowych obliczanych od różnych podstaw: od razu zapisuj $P \\times (1 + r_1)(1 + r_2)$ jako ułamki zwykłe lub dziesiętne.',
        },
      ],
    },
  ],
  afterMd: `## O tych przykładach

Opracowane i sprawdzone przez zespół edukacyjno-egzaminacyjny UniExamer na potrzeby tego hubu. Żadne z zadań nie pochodzi z materiałów ETS ani nie pojawia się w naszych zestawach próbnych GRE na czas.`,
};

export const grePl: HubContent = {
  headline: 'Przygotowanie do GRE General Test: krótszy format, darmowy kurs, przykłady z omówieniem i testy',
  metaTitle: 'GRE General Test: Kurs, Format i Zadania',
  metaDescription:
    'Przygotuj się do trwającego 1h58m GRE General Test: format Verbal, Quant i Analytical Writing, punktacja 130–170, darmowy kurs, przykłady i testy.',
  leadMd: `**Obecny, krótszy egzamin GRE General Test (przeprowadzany przez ETS) trwa 1 godzinę i 58 minut (118 minut) i obejmuje pięć sekcji na czas, bez zaplanowanej przerwy i bez niepunktowanej sekcji badawczej.** Test zawsze rozpoczyna się od jednego 30-minutowego zadania pisemnego **Analytical Writing** („Analyze an Issue”) ocenianego w skali **0–6** co pół punktu, po którym następują dwie sekcje **Verbal Reasoning** (12 pytań w 18 minut, następnie 15 pytań w 23 minuty; skala **130–170**) oraz dwie sekcje **Quantitative Reasoning** (12 pytań w 21 minut, następnie 15 pytań w 26 minut; skala **130–170**, z podstawowym kalkulatorem ekranowym).

Części Verbal i Quantitative są **adaptacyjne na poziomie sekcji**: Twój wynik w pierwszej sekcji danego obszaru wyznacza poziom trudności drugiej sekcji, a za błędne odpowiedzi **nie ma punktów ujemnych**, więc nigdy nie zostawiaj pytania bez odpowiedzi. Ucz się krok po kroku z naszym [darmowym kursem GRE General Test](/courses/gre) (obejmującym Verbal, Quant i esej Issue) oraz trenuj tempo na [zestawach na czas i teście diagnostycznym z części Verbal i Quant](/pl/practice/gre).`,
  status: {
    heading: 'Zasady krótszego GRE: co publikuje ETS i dlaczego nasze testy ćwiczą sekcja po sekcji',
    checkedOn: '2026-09-18',
    bodyMd: `**Potwierdzone ze specyfikacją egzaminacyjną ETS**

- **Łączny czas i sekcje (118 minut):** Analytical Writing (1 esej Issue / 30 min), Verbal 1 (12 pytań / 18 min), Verbal 2 (15 / 23), Quantitative 1 (12 / 21), Quantitative 2 (15 / 26) ([struktura testu GRE](${STRUCTURE_URL})).
- **Nawigacja wewnątrz sekcji i brak kar za błędy:** w ramach aktywnej sekcji możesz swobodnie cofać się i przechodzić dalej, oznaczać zadania opcją Mark/Review oraz zmieniać odpowiedzi; punkty przyznawane są za poprawne odpowiedzi bez potrąceń za pomyłki ([strategie GRE](https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html), [jak rozumieć wyniki GRE](${SCORES_URL})).
- **Podstawowy kalkulator ekranowy wyłącznie w części Quant:** obsługuje nawiasy, pierwiastek kwadratowy, pamięć oraz ośmiocyfrowy wyświetlacz z funkcją Transfer Display dla jednopolowych zadań Numeric Entry ([przegląd Quantitative Reasoning](${QUANT_URL})).

**Dlaczego udostępniamy sekcje na czas i diagnostykę zamiast pełnego pięciosekcyjnego egzaminu próbnego**

- Część Analytical Writing nie może być wiernie oceniona automatycznie w skali 0–6, a ETS nie publikuje gwarancji kolejności sekcji ani tabel przeliczeniowych wyniku surowego na adaptacyjną skalę 130–170. Zamiast zgadywać nieujawnione reguły, UniExamer zapewnia pełnowymiarowe sekcje na czas Verbal (12 / 15) i Quant (12 / 15) oraz nasz test diagnostyczny łączący oba obszary.`,
  },
  routes: {
    heading: 'Wybór właściwego egzaminu na studia magisterskie: GRE, GMAT Focus Edition czy test Bocconi Master',
    bodyMd: `- **Studia magisterskie, doktoranckie i programy dual-degree na całym świecie:** GRE General Test jest uznawany na wydziałach STEM, ekonomii, nauk społecznych, humanistycznych i polityki publicznej, a także na większości programów MBA oraz kierunkach Master in Finance / Management.
- **Szkoły biznesowe wymagające alternatywy typowo biznesowej:** porównaj strukturę oraz wagę analizy danych z egzaminem [GMAT Focus Edition](/exams/gmat).
- **Programy MSc na Uniwersytecie Bocconi:** Bocconi akceptuje wyniki GRE lub GMAT na wielu ścieżkach magisterskich równolegle z własnym testem rekrutacyjnym; porównaj typy zadań i limity czasu w naszym [przewodniku po teście magisterskim Bocconi](/exams/bocconi-master).`,
  },
  samples: {
    id: 'gre-samples',
    heading: 'Przykładowe zadania z części słownej i ilościowej GRE z omówieniem',
    introMd:
      'Rozwiąż wszystkie trzy pytania przed rozwinięciem rozwiązań. Każdy przykład odsyła bezpośrednio do odpowiedniej lekcji w naszym darmowym kursie GRE.',
    set: greHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Ośmiotygodniowy plan nauki do GRE General Test',
    bodyMd: `Skuteczny plan przygotowań do GRE łączy lekcje teoretyczne z pracą na czas w poszczególnych sekcjach, dzięki czemu ani niuanse słownictwa, ani pułapki rachunkowe nie zabierają cennych minut w dniu egzaminu.

1. **Tygodnie 1–2: Diagnostyka + fundamenty ilościowe.** Rozwiąż nasz test diagnostyczny w sekcji [ćwiczeń GRE](/pl/practice/gre), następnie przerób działy z arytmetyki i algebry w [darmowym kursie GRE](/courses/gre) i przećwicz [Arytmetykę](/pl/practice/gre?domain=quant-arithmetic) oraz [Algebrę](/pl/practice/gre?domain=quant-algebra), zwracając szczególną uwagę na strategię pytań Quantitative Comparison.
2. **Tygodnie 3–4: Text Completion, Sentence Equivalence oraz Geometria i Dane.** Ukończ lekcje części słownej w [kursie GRE](/courses/gre), ćwicz przewidywanie na podstawie słów sygnałowych w zadaniach [Text Completion](/pl/practice/gre?domain=verbal-text-completion) oraz [Sentence Equivalence](/pl/practice/gre?domain=verbal-sentence-equivalence), a także trenuj [Geometrię](/pl/practice/gre?domain=quant-geometry) i [Analizę danych](/pl/practice/gre?domain=quant-data-analysis).
3. **Tygodnie 5–6: Reading Comprehension i struktura eseju Issue.** Przećwicz pytania o rolę argumentu i wnioskowanie w dziale [Reading Comprehension](/pl/practice/gre?domain=verbal-reading-comprehension) równolegle z 30-minutowym szkicowaniem esejów [Analyze an Issue](/pl/practice/gre?domain=aw-analyze-an-issue) przy pomocy naszego modułu Analytical Writing.
4. **Tygodnie 7–8: Sekcje na czas (12 i 15 pytań).** Przerób pełne, limitowane czasowo zestawy Verbal (18 min / 23 min) oraz Quantitative (21 min / 26 min) w [ćwiczeniach GRE](/pl/practice/gre), trenując szybkie przejście dwuetapowe i pilnując, aby przed wyzerowaniem zegara nie zostało ani jedno puste pole.`,
  },
  translationNote: {
    title: 'Tłumaczenie oczekujące na weryfikację',
    bodyMd: 'Ta strona została opracowana po polsku przez zespół edukacyjno-egzaminacyjny UniExamer na podstawie wersji angielskiej. Jeśli zauważysz błąd językowy lub merytoryczny, [napisz do nas](/pl/about/support). W razie wątpliwości wiążące są oficjalne dokumenty organizatora egzaminu.',
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'Struktura i czas trwania GRE General Test', url: STRUCTURE_URL, publisher: 'ETS' },
    { label: 'Przegląd zawartości GRE General Test', url: CONTENT_URL, publisher: 'ETS' },
    { label: 'Część Analytical Writing w GRE', url: AW_URL, publisher: 'ETS' },
    { label: 'Część Verbal Reasoning w GRE', url: VERBAL_URL, publisher: 'ETS' },
    { label: 'Część Quantitative Reasoning w GRE', url: QUANT_URL, publisher: 'ETS' },
    { label: 'Jak rozumieć wyniki GRE General Test', url: SCORES_URL, publisher: 'ETS' },
    { label: 'Strategie i wskazówki do GRE General Test', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html', publisher: 'ETS' },
    { label: 'Biuletyn informacyjny GRE (PDF)', url: BULLETIN_PDF, publisher: 'ETS' },
  ],
};
