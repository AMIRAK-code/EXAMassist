import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';

const DIRECTIONS_PDF = 'https://satsuite.collegeboard.org/media/pdf/english-sat-test-directions-bb.pdf';
const FRAMEWORK_PDF = 'https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf';
const SPEC_OVERVIEW_PDF = 'https://satsuite.collegeboard.org/media/pdf/digital-sat-test-spec-overview.pdf';
const WHAT_TO_EXPECT = 'https://satsuite.collegeboard.org/sat/what-to-bring-do/what-to-expect';
const STRUCTURE_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/structure';
const CALCULATOR_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/math/calculator-use';
const HOW_SCORES_CALCULATED = 'https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated';
const BLUEBOOK_TOOLS = 'https://bluebook.collegeboard.org/students/tools';

/**
 * Primary Digital SAT hub (/exams/digital-sat) - Polish translation.
 */

const digitalSatHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'sat-rw-and-math-samples',
      heading: 'Trzy przykładowe zadania z Digital SAT z rozwiązaniami',
      introMd:
        'Jedno dyskretne zadanie z zakresu czytania i pisania (Reading and Writing) oraz dwa zadania matematyczne reprezentujące strukturę pytań w Bluebook. Cztery opcje wielokrotnego wyboru (lub dokładna wartość wpisywana przez studenta w zadaniach otwarto-numerycznych), brak kalkulatora w części humanistycznej, dostępny kalkulator graficzny Desmos przez cały czas trwania części matematycznej oraz brak kar za błędne odpowiedzi.',
      questions: [
        {
          id: 'sat-hub-sample-words-in-context',
          title: 'Dobór najbardziej precyzyjnego słowa na podstawie kontekstu',
          topic: 'Reading and Writing: Craft and Structure (Words in Context)',
          stimulusMd:
            'Historycy architektury zakładali kiedyś, że XIII-wieczne sklepienia ceglane w północnych Niemczech opierały się na jednym bałtyckim wzorcu. Ostatnie skanowanie laserowe spoin zaprawy w Lubece i Wismarze opowiada subtelniejszą historię: lokalni murarze wielokrotnie dostosowywali krzywiznę żebrowania w połowie rozpiętości za każdym razem, gdy drewniane deskowanie osiadało nierównomiernie, co sugeruje, że stabilność konstrukcyjna zawdzięczała równie wiele _______ rozwiązywaniu problemów na placu budowy, co jakimkolwiek odziedziczonym podręcznikom.',
          stemMd:
            'Które uzupełnienie najlogiczniej i najbardziej precyzyjnie dopełnia tekst?',
          options: [
            { id: 'A', text: 'improwizowanemu', note: '' },
            { id: 'B', text: 'ceremonialnemu', note: 'Ceremonialny odnosi się do formalnej ekspozycji rytualnej, podczas gdy dostosowywanie krzywizny żeber w momencie osiadania drewna opisuje praktyczną adaptację konstrukcyjną.' },
            { id: 'C', text: 'zbędnemu', note: 'Zbędny oznacza niepotrzebny lub powtórzony, co przeczy twierdzeniu tekstu, że korekty te były kluczowe dla stabilności.' },
            { id: 'D', text: 'z góry ustalonemu', note: 'Z góry ustalony oznacza określony z góry, co jest dokładnym przeciwieństwem dostosowywania w połowie rozpiętości w reakcji na nierównomierne osiadanie.' },
          ],
          answer: 'A',
          workingMd: `Kontrast po dwukropku przedstawia dwa przeciwstawne wyjaśnienia: opieranie się na „jednym bałtyckim wzorcu” lub „odziedziczonym podręczniku” w kontrapunkcie do dostosowywania krzywizny żeber **w połowie rozpiętości za każdym razem, gdy drewniane deskowanie osiadało nierównomiernie**.

Aby pasować do tego kontrastu, luka musi oznaczać spontaniczne lub dostosowane na miejscu działanie:

- **A (\`improwizowanemu\`)**: bezpośrednio oddaje dostosowywanie w połowie rozpiętości w odpowiedzi na nieoczekiwane osiadanie zamiast polegania na stałej instrukcji.
- **B (\`ceremonialnemu\`)**, **C (\`zbędnemu\`)** oraz **D (\`z góry ustalonemu\`)** pomijają lub odwracają opisaną praktyczną adaptację na miejscu.`,
          lesson: 'W zadaniach typu Words in Context w sekcji SAT należy najpierw przeczytać tekst za dwukropkiem lub słowem przejściowym: zdanie prawie zawsze parafrazuje dokładne znaczenie wymagane w luce.',
        },
        {
          id: 'sat-hub-sample-linear-balance',
          title: 'Określanie warunku nieskończenie wielu rozwiązań układu równań liniowych',
          topic: 'Math: Algebra (systems of two linear equations)',
          stemMd:
            'W układzie współrzędnych $xy$ poniższy układ składa się z dwóch równań liniowych, w których $k$ oraz $m$ są stałymi:\n\n$$6x - 9y = 15$$\n$$kx + 6y = m$$\n\nJeśli układ ten ma nieskończenie wiele rozwiązań, jaka jest wartość $k + m$?',
          options: [
            { id: 'A', text: '$-14$', note: '' },
            { id: 'B', text: '$-6$', note: 'Odpowiada prawidłowemu zachowaniu $k = -4$, przy jednoczesnej zmianie znaku $m$ na $-2$ zamiast $-10$ (poprzez odejmowanie zamiast pomnożenia $15$ przez $-2/3$).' },
            { id: 'C', text: '$4$', note: 'Dodaje $+4$ zamiast $-4$ dla $k$ i myli znaki współczynników przy dopasowywaniu $+6y$ do $-9y$.' },
            { id: 'D', text: '$14$', note: 'Ma właściwą wartość bezwzględną, ale odwraca oba znaki: pomnożenie $6x - 9y = 15$ przez $-2/3$ daje ujemne $k$ oraz ujemne $m$.' },
          ],
          answer: 'A',
          workingMd: `Dwa równania liniowe z niewiadomymi $x$ i $y$ mają nieskończenie wiele rozwiązań, gdy reprezentują **tą samą prostą**, co oznacza, że jedno równanie jest wielokrotnością stałą $c$ drugiego.

Porównaj współczynniki przy $y$:

$$-9c = 6 \\implies c = -\\frac{6}{9} = -\\frac{2}{3}$$

Pomnóż całe pierwsze równanie $6x - 9y = 15$ przez $c = -\\frac{2}{3}$:

$$k = 6 \\left(-\\frac{2}{3}\\right) = -4, \\qquad m = 15 \\left(-\\frac{2}{3}\\right) = -10$$

Stąd $k + m = -4 + (-10) = -14$.`,
          lesson: 'W przypadku nieskończenie wielu rozwiązań w równaniu postaci $ax + by = d$ najpierw dopasuj znaną parę współczynników, aby znaleźć dokładnie współczynnik skalujący, a następnie zastosuj ten sam czynnik (wraz ze znakiem) do każdego wyrazu.',
        },
        {
          id: 'sat-hub-sample-parabola-minimum',
          title: 'Odczytywanie minimum funkcji kwadratowej z postaci iloczynowej',
          topic: 'Math: Advanced Math (quadratic functions and vertex form)',
          stemMd:
            'Funkcja kwadratowa $g$ jest określona wzorem $g(x) = 2(x + 3)(x - 5)$. Jaka jest wartość minimalna funkcji $g(x)$?',
          options: [
            { id: 'A', text: '$-32$', note: '' },
            { id: 'B', text: '$-30$', note: 'Oblicza wartość $g(0) = 2(3)(-5) = -30$, czyli punkt przecięcia z osią $y$, zamiast minimum w osi symetrii $x = 1$.' },
            { id: 'C', text: '$-16$', note: 'Poprawnie wyznacza $(1 + 3)(1 - 5) = -16$, ale zapomina pomnożyć przez współczynnik kierunkowy $2$.' },
            { id: 'D', text: '$1$', note: 'Podaje współrzędną $x$, w której występuje minimum ($x = 1$), a nie wartość minimalną $g(1)$.' },
          ],
          answer: 'A',
          workingMd: `Ponieważ współczynnik kierunkowy $2$ jest dodatni, parabola skierowana jest ramionami do góry i osiąga swoją wartość minimalną w wierzchołku.

1. Znajdź współrzędną $x$ wierzchołka jako środek odcinka łączącego miejsca zerowe $x = -3$ oraz $x = 5$:
   $$h = \\frac{-3 + 5}{2} = 1$$
2. Podstaw $x = 1$ do wzoru funkcji $g(x)$:
   $$g(1) = 2(1 + 3)(1 - 5) = 2(4)(-4) = -32$$

Zauważ również, że treść zadania pyta o **wartość minimalną $g(x)$**, czyli współrzędną $y$ ($-32$), a nie współrzędną $x$ ($1$).`,
          lesson: 'Gdy funkcja kwadratowa jest już zapisana w postaci iloczynowej $a(x - r_1)(x - r_2)$, uśrednij bezpośrednio jej miejsca zerowe, aby uzyskać $h = (r_1 + r_2)/2$ zamiast rozwijać ją do postaci ogólnej.',
        },
      ],
    },
  ],
  afterMd: `## Informacje o tych przykładach

Opracowane i zweryfikowane specjalnie dla tej strony przez zespół edukacyjno-egzaminacyjny UniExamer. Są to oryginalne zadania dydaktyczne – nigdy prawdziwe pytania College Board – i znajdują się poza naszym ocenianym bankiem pytań praktycznych, dzięki czemu praca z nimi nie marnuje żadnej symulacji czasowej.`,
};

export const digitalSatPl: HubContent = {
  headline: 'Przygotowanie do Digital SAT: format Bluebook, adaptacyjny system oceniania, przykłady z rozwiązaniami i testy',
  metaTitle: 'Przygotowanie do Digital SAT: Format, Wyniki i Przykłady',
  metaDescription:
    'Przygotuj się do Digital SAT: adaptacyjny format Bluebook na 98 pytań, skala IRT 400–1600, przykłady z języka i matematyki oraz pełne symulacje.',
  leadMd: `**Digital SAT to dwustopniowy, adaptacyjny egzamin wstępny na uniwersytety organizowany przez College Board w aplikacji Bluebook: 98 pytań w 2 godziny i 14 minut (134 minuty czasu egzaminacyjnego) plus jedna 10-minutowa przerwa.** Każdy test składa się z dwóch sekcji podzielonych na oddzielnie mierzone moduły: **Reading and Writing** (2 moduły × 27 pytań w 32 minuty = 54 pytania w 64 minuty, pytania wielokrotnego wyboru z czterema opcjami, z krótkimi tekstami liczącymi 25–150 słów oraz bez kalkulatora) oraz **Math** (2 moduły × 22 pytania w 35 minut = 44 pytania w 70 minut, ok. 75% pytań wielokrotnego wyboru i ok. 25% odpowiedzi wpisywanych przez studenta, z wbudowanym kalkulatorem graficznym **Desmos** oraz kartą wzorów dostępną przy każdym zadaniu).

W każdej sekcji wyniki z Modułu 1 kierują zdającego do trudniejszego lub łatwiejszego Modułu 2, a każdy moduł zawiera **2 punkty testowe (pytania próbne) bez wpływu na wynik** (25 operacyjnych + 2 próbne w każdym module RW; 20 operacyjnych + 2 próbne w module Math). Wyniki mieszczą się w zakresie **od 400 do 1600** (**200–800** na sekcję) przy użyciu teorii odpowiedzi na pozycje testowe (IRT) **bez kar za błędne odpowiedzi**, dlatego nigdy nie należy pozostawiać żadnego pytania bez odpowiedzi. Rozpocznij [moduł z limitem czasu, pełną symulację 98 pytań lub test diagnostyczny](/pl/practice/digital-sat) już teraz.`,
  status: {
    heading: 'Aktualne zasady egzaminu Bluebook: co jest zweryfikowane i jak nasza symulacja je odzwierciedla',
    checkedOn: '2026-09-18',
    bodyMd: `**Opublikowane przez College Board**

- **Cztery oddzielnie odmierzane moduły z 10-minutową przerwą:** Reading and Writing, Moduł 1 (27 pytań / 32 min), Reading and Writing, Moduł 2 (27 / 32), 10-minutowa przerwa, Math, Moduł 1 (22 / 35), Math, Moduł 2 (22 / 35) ([struktura SAT](${STRUCTURE_PAGE})).
- **Swobodna nawigacja wewnątrz modułu, ścisła blokada między modułami:** możesz pomijać, oznaczać i wracać do dowolnego pytania w ramach aktywnego modułu, ale po przesłaniu modułu nie można do niego powrócić ([wskazówki dot. testu Bluebook](${DIRECTIONS_PDF})).
- **Kalkulator Desmos przez całą część matematyczną:** kalkulatory są zabronione w sekcji Reading and Writing, a dozwolone przy każdym zadaniu matematycznym ([zasady korzystania z kalkulatora](${CALCULATOR_PAGE})).
- **Brak kary za zgadywanie i 2 zadania próbne na moduł:** wyniki odzwierciedlają szacunki zdolności IRT na podstawie zadań operacyjnych; pominięte i błędne odpowiedzi są punktowane tak samo ([jak obliczane są wyniki SAT](${HOW_SCORES_CALCULATED})).

**Co UniExamer deklaruje w sposób transparentny**

- College Board nie publikuje swoich numerycznych progów routingu dla Modułu 1 ani tabel przeliczeniowych wyników surowych na skalę 400–1600 IRT, dlatego nasza pełna symulacja wykorzystuje własny próg routingu wynoszący 60% i raportuje dokładność surową, dokładność w domenach oraz tempo odpowiadania zamiast sztucznie wyliczonego przeskalowanego wyniku SAT.`,
  },
  routes: {
    heading: 'Gdzie ma zastosowanie Digital SAT: uczelnie w USA i europejskie kierunki prowadzone w języku angielskim',
    bodyMd: `- **Stany Zjednoczone i globalna rekrutacja na studia licencjackie w języku angielskim:** powszechnie stosowany w rekrutacji na amerykańskie studia licencjackie (bachelor's), uczelnie honorowe (honours colleges) oraz stypendia naukowe obok średniej ocen (GPA) i esejów.
- **Włoskie uczelnie prywatne (takie jak Bocconi):** Uniwersytet Bocconi akceptuje wynik SAT obok własnego testu selekcyjnego; porównaj formaty testów na naszym [hubie Bocconi Online Test](/pl/exams/bocconi-online-test).
- **Europejskie publiczne studia techniczne i inżynierskie:** niektóre europejskie uczelnie techniczne akceptują wyniki SAT (na przykład Politechnika w Turynie wymieniła SAT jako alternatywną ścieżkę rekrutacji inżynierskiej na rok 2026/27 na naszym [hubie Politecnico di Torino](/exams/politecnico-di-torino-til)), podczas gdy publiczne włoskie programy naukowe, inżynierskie i ekonomiczne prowadzone po angielsku korzystają centralnie z [CISIA CEnT-S](/pl/exams/cisia-cent-s).`,
  },
  samples: {
    id: 'digital-sat-samples',
    heading: 'Przykładowe zadania z Digital SAT z rozwiązaniami',
    introMd:
      'Rozwiąż najpierw każde zadanie, a następnie otwórz pełne wyprowadzenie i uwagi dotyczące dystraktorów, aby zobaczyć, w jaki sposób błędne odpowiedzi pułapkują pośpiesznych czytelników.',
    set: digitalSatHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Sześciotygodniowy plan przygotowań do Digital SAT',
    bodyMd: `Ponieważ Digital SAT nigdy nie karze za błędne odpowiedzi i łączy krótkie teksty z zadaniami algebraicznymi o wysokim stopniu trudności, łączenie ukierunkowanych zestawów domenowych z limitowanymi czasowo pojedynczymi modułami buduje dokładność przed pełną próbą wytrzymałościową.

1. **Tydzień 1: Diagnostyka bazowa i dziennik błędów.** Rozwiąż nasz [16-pytaniowy test diagnostyczny Digital SAT](/pl/practice/digital-sat) obejmujący wszystkie osiem domen treści, aby ustalić, czy to szybkość, czy braki w podstawach kosztują Cię najwięcej punktów.
2. **Tygodnie 2–3: Precyzja w Reading and Writing.** Ćwicz bez limitu czasu zadania z zakresu [Craft and Structure](/pl/practice/digital-sat?domain=craft-and-structure), [Information and Ideas](/pl/practice/digital-sat?domain=information-and-ideas), [Standard English Conventions](/pl/practice/digital-sat?domain=standard-english-conventions) oraz [Expression of Ideas](/pl/practice/digital-sat?domain=expression-of-ideas), ucząc się identyfikować granice zdań i role słów przejściowych przed sprawdzeniem opcji.
3. **Tygodnie 4–5: Algebra, zaawansowana matematyka i dokładność w zadaniach otwartych.** Przećwicz [Algebra](/pl/practice/digital-sat?domain=algebra), [Advanced Math](/pl/practice/digital-sat?domain=advanced-math), [Problem-Solving and Data Analysis](/pl/practice/digital-sat?domain=problem-solving-and-data-analysis) oraz [Geometry and Trigonometry](/pl/practice/digital-sat?domain=geometry-and-trigonometry), ćwicząc zarówno konstruowanie równań algebraicznych, jak i szybką weryfikację graficzną.
4. **Tydzień 6: Moduły na czas (27 i 22 pytania) + pełne 134-minutowe próby generalne.** Przejdź do pojedynczych modułów na czas w sekcji [Digital SAT practice](/pl/practice/digital-sat) i zakończ przygotowania dwiema pełnymi adaptacyjnymi symulacjami na 98 pytań, aby utrwalić tempo pracy, dyscyplinę przerw oraz zgadywanie przy oznaczonych pytaniach przed dniem egzaminu.`,
  },
  translationNote: {
    title: 'Tłumaczenie oczekujące na weryfikację',
    bodyMd: 'Ta strona została opracowana po polsku przez zespół edukacyjno-egzaminacyjny UniExamer na podstawie wersji angielskiej. Jeśli zauważysz błąd językowy lub merytoryczny, [napisz do nas](/pl/about/support). W razie wątpliwości wiążące są oficjalne dokumenty organizatora egzaminu.',
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'Struktura testu SAT: dwie sekcje, czas trwania modułów i 10-minutowa przerwa', url: STRUCTURE_PAGE, publisher: 'College Board' },
    { label: 'Wskazówki dot. testu Bluebook: liczba modułów, blokada modułów i odpowiedzi wpisywane przez studenta', url: DIRECTIONS_PDF, publisher: 'College Board' },
    { label: 'Ramy oceny dla pakietu testów Digital SAT (Assessment Framework)', url: FRAMEWORK_PDF, publisher: 'College Board' },
    { label: 'Przegląd specyfikacji testu Digital SAT', url: SPEC_OVERVIEW_PDF, publisher: 'College Board' },
    { label: 'Jak obliczane są wyniki SAT', url: HOW_SCORES_CALCULATED, publisher: 'College Board' },
    { label: 'Czego się spodziewać w dniu egzaminu SAT', url: WHAT_TO_EXPECT, publisher: 'College Board' },
    { label: 'Zasady korzystania z kalkulatora w SAT Math i wbudowany kalkulator Desmos', url: CALCULATOR_PAGE, publisher: 'College Board' },
    { label: 'Narzędzia testowe dla uczniów w aplikacji Bluebook', url: BLUEBOOK_TOOLS, publisher: 'College Board' },
  ],
};
