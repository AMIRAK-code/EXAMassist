import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';
import {
  CISIA_CALENDAR,
  CISIA_CENT_PAGE,
  CISIA_CENT_RULES,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE,
  CISIA_CENT_S_UNIVERSITIES,
} from '../official-links';

/**
 * Główny hub CISIA CEnT-S (/pl/exams/cisia-cent-s).
 *
 * Wszystkie fakty egzaminacyjne zweryfikowane bezpośrednio 1 grudnia 2026 r. wg strony
 * struktury i sylabusu CEnT-S CISIA (poprawki z października 2026 r., cykl 1 listopada
 * 2026 – 31 października 2027), regulaminu CEnT CISIA i oficjalnego pliku PDF z regulacjami
 * (Rules-CEnT.pdf) oraz listy uniwersytetów partnerskich CISIA
 * (docs/research/cisia-cent-s.md).
 */

const centSHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'cent-s-hub-samples',
      heading: 'Trzy szybkie przykłady zadań z CEnT-S z rozwiązaniami',
      introMd:
        'Po jednym oryginalnym pytaniu z matematyki, rozumienia tekstów i danych oraz chemii — pięć opcji, jedna poprawna, bez kalkulatora, punktacja +1 / 0 / −0,25. Sześć kolejnych przykładowych zadań z rozwiązaniami (po jednym z każdej sekcji testu) znajdziesz w naszym [przewodniku z przykładowymi pytaniami do CEnT-S](/guides/cent-s-sample-questions).',
      questions: [
        {
          id: 'cents-hub-sample-logarithm-domain',
          title: 'Rozwiązywanie równania logarytmicznego bez pierwiastków obcych',
          topic: 'Matematyka: funkcje wykładnicze i logarytmiczne',
          stemMd: 'Ile rozwiązań rzeczywistych ma równanie $\\log_3(x + 2) + \\log_3(x - 4) = 3$?',
          options: [
            { id: 'A', text: '$0$', note: 'Pierwiastek rzeczywisty większy niż $4$ istnieje ($x = 7$), więc równanie nie jest sprzeczne.' },
            { id: 'B', text: '$1$', note: '' },
            { id: 'C', text: '$2$', note: 'Uwzględnia oba pierwiastki równania $(x + 2)(x - 4) = 27$ ($x = 7$ oraz $x = -5$), zapominając, że $\\log_3(x - 4)$ wymaga $x > 4$.' },
            { id: 'D', text: '$3$', note: 'Myli prawą stronę równania $3$ z liczbą rozwiązań; równanie kwadratowe ma co najwyżej dwa pierwiastki.' },
            { id: 'E', text: 'Nieskończenie wiele', note: 'Równanie jest tożsamością algebraiczną jedynie w izolowanych punktach, a nie na przedziale.' },
          ],
          answer: 'B',
          workingMd: `Najpierw zapisujemy warunek dziedziny: oba argumenty muszą być dodatnie, więc $x + 2 > 0$ oraz $x - 4 > 0$, co łącznie daje $x > 4$.

Dla $x > 4$ łączymy logarytmy, korzystając z własności $\\log_3 A + \\log_3 B = \\log_3(AB)$:

$$\\log_3\\big[(x + 2)(x - 4)\\big] = 3 \\implies (x + 2)(x - 4) = 3^3 = 27$$

Rozwijamy i rozkładamy na czynniki:

$$x^2 - 2x - 8 = 27 \\implies x^2 - 2x - 35 = 0 \\implies (x - 7)(x + 5) = 0$$

Spośród dwóch pierwiastków algebraicznych $x = 7$ oraz $x = -5$, warunek $x > 4$ spełnia tylko $x = 7$ (sprawdzenie: $\\log_3 9 + \\log_3 3 = 2 + 1 = 3$). Zatem istnieje dokładnie **1** rozwiązanie rzeczywiste.`,
          lesson: 'Przed scaleniem logarytmów zawsze zapisz nierówność dziedziny: scalenie $\\log(A) + \\log(B)$ do $\\log(AB)$ rozszerza dziedzinę tam, gdzie zarówno $A$, jak i $B$ są ujemne.',
        },
        {
          id: 'cents-hub-sample-table-rate',
          title: 'Porównywanie procentów z surowymi sumami w tabeli',
          topic: 'Rozumienie tekstów i danych: interpretacja danych',
          stimulusMd: `| Kampus | Kandydaci | Przyjęci | Zapisani |
| --- | ---: | ---: | ---: |
| Północny | 800 | 200 | 150 |
| Centralny | 500 | 150 | 120 |
| Przystań | 400 | 160 | 104 |`,
          stemMd:
            'Tabela przedstawia zgłoszenia, oferty przyjęcia oraz faktyczne zapisy na trzech kampusach w jednej rekrutacji. Każdy zapisany student posiadał ofertę przyjęcia. Który kampus miał najwyższy **wskaźnik konwersji (yield rate)** (studenci zapisani jako procent studentów przyjętych)?',
          options: [
            { id: 'A', text: 'Północny, na poziomie 75%', note: 'Konwersja kampusu Północnego wynosi $150 / 200 = 75\\%$, co jest wartością niższą niż w przypadku kampusu Centralnego ($120 / 150 = 80\\%$). Północny ma jedynie największą całkowitą liczbę zapisanych studentów.' },
            { id: 'B', text: 'Centralny, na poziomie 80%', note: '' },
            { id: 'C', text: 'Przystań, na poziomie 65%', note: 'Przystań ma najwyższy wskaźnik przyjęć ($160 / 400 = 40\\%$), a nie najwyższy wskaźnik konwersji ($104 / 160 = 65\\%$).' },
            { id: 'D', text: 'Centralny, na poziomie 24%', note: '$120 / 500 = 24\\%$ dzieli liczbę zapisanych studentów przez całkowitą liczbę kandydatów zamiast przez studentów przyjętych.' },
            { id: 'E', text: 'Północny i Centralny remis na poziomie 75%', note: 'Stosunek dla kampusu Centralnego wynosi $120 / 150 = 4 / 5 = 80\\%$, a nie $75\\%$.' },
          ],
          answer: 'B',
          workingMd: `W treści zadania wskaźnik konwersji zdefiniowano jako **zapisani $\\div$ przyjęci**:

- **Północny:** $\\frac{150}{200} = \\frac{3}{4} = 75\\%$
- **Centralny:** $\\frac{120}{150} = \\frac{4}{5} = 80\\%$
- **Przystań:** $\\frac{104}{160} = \\frac{13}{20} = 65\\%$

Kampus Centralny ma najwyższy wskaźnik konwersji, wynoszący **80%**.`,
          lesson: 'Przed podzieleniem zakreśl dokładny mianownik podany w treści: dystraktory w tabelach niemal zawsze łączą właściwy kampus ze złym mianownikiem lub najwyższą surową liczbą.',
        },
        {
          id: 'cents-hub-sample-dilution-ph',
          title: 'Rozcieńczanie mocnego kwasu jednoprotonowego',
          topic: 'Chemia: roztwory, kwasy, zasady i pH',
          stemMd:
            'W temperaturze $25\\,^\\circ\\mathrm{C}$, $10\\,\\mathrm{mL}$ wodnego roztworu $\\mathrm{HCl}$ o $\\mathrm{pH} = 2$ rozcieńczono czystą wodą do objętości końcowej $1,0\\,\\mathrm{L}$. Jakie jest $\\mathrm{pH}$ otrzymanego roztworu?',
          options: [
            { id: 'A', text: '$3$', note: 'Wzrost $\\mathrm{pH}$ o $1$ jednostkę odpowiada $10$-krotnemu rozcieńczeniu ($10\\,\\mathrm{mL}$ do $100\\,\\mathrm{mL}$), a nie $100$-krotnemu rozcieńczeniu do $1,0\\,\\mathrm{L}$.' },
            { id: 'B', text: '$4$', note: '' },
            { id: 'C', text: '$5$', note: 'Odpowiada $1000$-krotnemu rozcieńczeniu ($[\\mathrm{H^+}] = 10^{-5}\\,\\mathrm{M}$), co wymagałoby rozcieńczenia $10\\,\\mathrm{mL}$ do $10\\,\\mathrm{L}$.' },
            { id: 'D', text: '$6$', note: 'Dodaje $4$ jednostki zamiast $2$; $1,0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$ to $100 \\times 10\\,\\mathrm{mL}$, a nie $10\\,000 \\times 10\\,\\mathrm{mL}$.' },
            { id: 'E', text: '$0.02$', note: 'Dzieli przez $100$ samą wartość $\\mathrm{pH}$; rozcieńczenie skaluje stężenie molowe $[\\mathrm{H^+}]$, podczas gdy $\\mathrm{pH} = -\\log_{10}[\\mathrm{H^+}]$ zmienia się addytywnie.' },
          ],
          answer: 'B',
          workingMd: `$\\mathrm{HCl}$ jest mocnym kwasem jednoprotonowym, więc przy $\\mathrm{pH} = 2$ mamy $[\\mathrm{H^+}]_1 = 10^{-2}\\,\\mathrm{M}$.

Przeliczamy obie objętości na tę samą jednostkę: $V_1 = 10\\,\\mathrm{mL}$ oraz $V_2 = 1,0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$. Współczynnik rozcieńczenia wynosi $\\frac{1000}{10} = 100$:

$$[\\mathrm{H^+}]_2 = \\frac{10^{-2}\\,\\mathrm{M}}{100} = 10^{-4}\\,\\mathrm{M}$$

Ponieważ $10^{-4}\\,\\mathrm{M}$ wciąż znajduje się o dwa rzędy wielkości powyżej autoprotolizy wody ($10^{-7}\\,\\mathrm{M}$), $\\mathrm{pH} = -\\log_{10}(10^{-4}) = 4$.`,
          lesson: 'Każde $10$-krotne rozcieńczenie mocnego kwasu podnosi jego $\\mathrm{pH}$ o $1$ jednostkę (pod warunkiem, że stężenie końcowe pozostaje znacznie powyżej $10^{-7}\\,\\mathrm{M}$). Przed zliczeniem potęg dziesiątki przelicz mililitry na litry.',
        },
      ],
    },
  ],
  afterMd: `## Informacje o tych przykładach

Opracowane przez zespół edukacyjno-egzaminacyjny UniExamer na potrzeby tego przewodnika i opublikowane 1 grudnia 2026 r. Są to oryginalne zadania dydaktyczne – nigdy prawdziwe pytania CISIA – i zostały wyłączone z aktywnej bazy pytań, dzięki czemu ich przeczytanie nie psuje żadnej sesji próbnej. Aby rozwiązać jedno przykładowe zadanie ze wszystkich sześciu sekcji CEnT-S, otwórz [przykładowe pytania do CEnT-S z rozwiązaniami krok po kroku](/guides/cent-s-sample-questions).`,
};

export const centSPl: HubContent = {
  headline: 'Przygotowanie do CISIA CEnT-S: format 2026/27, darmowy kurs, prezentacja z 70 slajdami i ponad 500 pytań',
  metaTitle: 'CISIA CEnT-S: Darmowy Kurs, 70 Slajdów i Test Próbny',
  metaDescription:
    'Przygotowanie do egzaminu CISIA CEnT-S (2026/27): darmowy kurs interaktywny, prezentacja 70 slajdów, ponad 500 pytań, symulacja 65 zadań i sylabus.',
  leadMd: `**CEnT-S (*CISIA English Test – Sciences*) to zunifikowany anglojęzyczny egzamin wstępny CISIA na studia licencjackie i jednolite studia magisterskie prowadzone w języku angielskim na włoskich uniwersytetach publicznych.** Wprowadzony w listopadzie 2025 r. w celu zastąpienia dawnych egzaminów English TOLC-I, English TOLC-E oraz English TOLC-F, CEnT-S w roku akademickim 2026/27 składa się z **65 pytań z pięcioma opcjami odpowiedzi podzielonych na sześć osobno mierzonych sekcji w czasie 140 minut**: Czytanie ze zrozumieniem (10 zadań w 30 min), Matematyka (15 w 30 min), Rozumienie tekstów i danych (15 w 30 min), Biologia (10 w 20 min), Chemia (10 w 20 min) oraz Fizyka (5 w 10 min), przy czym **niedozwolone jest korzystanie z kalkulatora**.

Punktacja surowa przyznaje **+1** za odpowiedź poprawną, **0** za brak odpowiedzi oraz **−0,25** za odpowiedź błędną. Na koniec każdego makro-okresu CISIA publikuje również **wynik znormalizowany** skorygowany pod kątem trudności wersji testu, a każda uczelnia uwzględnia wagi sekcji odpowiadające danemu kierunkowi studiów. Zacznij od razu z naszym [darmowym interaktywnym kursem CEnT-S](/courses/cent-s), przeanalizuj powiązaną [prezentację 70 slajdów kursu CEnT-S](/courses/cent-s/slides), przeczytaj [przykładowe pytania z rozwiązaniami dla wszystkich sześciu sekcji](/guides/cent-s-sample-questions) lub rozwiąż darmowy test diagnostyczny składający się z 12 pytań.`,
  translationNote: {
    title: 'Tłumaczenie oczekujące na weryfikację',
    bodyMd: 'Ta strona została opracowana po polsku przez zespół edukacyjno-egzaminacyjny UniExamer na podstawie wersji angielskiej. Jeśli zauważysz błąd językowy lub merytoryczny, [napisz do nas](/pl/about/support). W razie wątpliwości wiążące są oficjalne dokumenty organizatora egzaminu.',
  },
  status: {
    heading: 'Cykl CEnT-S 2026/27: makro-okresy, tryby i zasady potwierdzone przez CISIA',
    checkedOn: '2026-12-01',
    bodyMd: `**Potwierdzone bezpośrednio na stronach CEnT-S CISIA oraz w oficjalnym regulaminie**

- **Cykl przeprowadzania egzaminów:** **od 1 listopada 2026 r. do 31 października 2027 r.** zgodnie z poprawkami CISIA z października 2026 r. ([struktura i sylabus](${CISIA_CENT_S_STRUCTURE})).
- **Pięć makro-okresów i daty publikacji wyników znormalizowanych** ([PDF z regulaminem CEnT](${CISIA_CENT_RULES_PDF}), art. 1.4 i 2):
  1. **Listopad – Grudzień – Styczeń** → wynik znormalizowany opublikowany do **29 stycznia**
  2. **Luty – Marzec** → wynik znormalizowany opublikowany do **31 marca**
  3. **Kwiecień – Maj** → wynik znormalizowany opublikowany do **31 maja**
  4. **Czerwiec – Lipiec** → wynik znormalizowany opublikowany do **30 lipca**
  5. **Sierpień – Wrzesień** → wynik znormalizowany opublikowany do **17 września**
- **Jedno podejście na makro-okres i opłata 55 €:** możesz przystąpić do egzaminu CEnT-S **maksymalnie raz w każdym makro-okresie**, na dowolnej uczelni i w dowolnym trybie, uiszczając bezzwrotną opłatę rejestracyjną w wysokości **55 €** ([zasady CEnT](${CISIA_CENT_RULES})).
- **Dwa formaty przeprowadzania:** **CEnT@UNI** w salach komputerowych uniwersytetów oraz **CEnT@HOME** zdalnie za pośrednictwem wirtualnego pokoju Webex z wykorzystaniem laptopa oraz kamery urządzenia mobilnego umieszczonej za plecami pod kątem około $45^\\circ$, pokazującej biurko, dłonie, krawędź ekranu i zamknięte drzwi pokoju. Zawsze sprawdzaj uczelniany komunikat rekrutacyjny (*bando*): niektóre instytucje – w tym **Politecnico di Torino** od roku 2027/28 – akceptują **wyłącznie CEnT@UNI (stacjonarnie)**.
- **Wynik surowy a znormalizowany:** bezpośrednio po zakończeniu testu widzisz surowe wyniki dla poszczególnych sekcji; następnie, po zamknięciu makro-okresu, CISIA dodaje dla każdej sekcji współczynnik korekty makro-okresu $(N_{\\text{section}} - \\sum \\text{item ease coefficients})$ ([jak działa normalizacja CEnT-S](/guides/cent-s-normalised-score-and-macro-periods)).`,
  },
  routes: {
    heading: 'Które uniwersytety i kierunki wykorzystują CEnT-S (oraz kiedy potrzebujesz TOLC lub IMAT)',
    bodyMd: `[Strona uniwersytetów partnerskich](${CISIA_CENT_S_UNIVERSITIES}) CISIA (zweryfikowana 1 grudnia 2026 r.) wymienia **19 włoskich uniwersytetów publicznych** wykorzystujących CEnT-S w rekrutacji na rok 2026/27 – **Politecnico di Milano, Uniwersytet Rzymski „La Sapienza”, Uniwersytet w Padwie, Uniwersytet w Mediolanie (La Statale), Milano-Bicocca, Piza, Trydent, Florencja, Pawia, Wolny Uniwersytet w Bolzano, Campania Luigi Vanvitelli, Brescia, Mesyna, Perugia, Triest, Udine, Chieti-Pescara, Cassino i Teramo** – do których dołączy **Politecnico di Torino** od rekrutacji międzynarodowej na rok **2027/28** ([przewodnik po transformacji PoliTo](/exams/politecnico-di-torino-til)).

- **Anglojęzyczne studia inżynieryjne, informatyczne, ścisłe, ekonomiczne, farmaceutyczne, biologiczne i psychologiczne:** sprawdź uczelniane *bando*, aby dowiedzieć się, czy wymaga ono egzaminu **CEnT-S**, które sekcje są premiowane (wiele kierunków inżynieryjnych i ekonomicznych kładzie duży nacisk na Matematykę i Rozumienie, ignorując Biologię i Chemię, podczas gdy kierunki farmaceutyczne i przyrodnicze premiują Biologię i Chemię) oraz czy akceptowany jest tryb **CEnT@HOME** obok **CEnT@UNI**.
- **Anglojęzyczne studia medyczne, stomatologiczne i weterynaryjne na uniwersytetach publicznych:** te kierunki **nie** wykorzystują CEnT-S; rekrutacja odbywa się poprzez krajowy egzamin **IMAT** (60 pytań w 100 minut, punktacja +1,5 / 0 / −0,4). Przygotuj się na naszym [hubie IMAT](/pl/exams/imat) i [darmowym kursie IMAT](/courses/imat).
- **Włoskojęzyczne studia licencjackie:** programy prowadzone w języku włoskim nadal korzystają z włoskich testów CISIA **TOLC-I, TOLC-E oraz TOLC-F**. Przygotuj się na naszym [hubie CISIA TOLC](/exams/cisia-tolc).`,
  },
  samples: {
    id: 'samples',
    heading: 'Przykładowe zadania z CEnT-S z rozwiązaniami',
    introMd:
      'Spróbuj rozwiązać każde zadanie z pięcioma opcjami bez użycia kalkulatora, zanim otworzysz wyprowadzenie krok po kroku i analizę dystraktorów.',
    set: centSHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Jak przygotować się do CEnT-S: plan ośmiotygodniowy',
    bodyMd: `**Krok zero: przeczytaj *bando* swojej docelowej uczelni przed rozpoczęciem nauki.** Matematyka (15 pytań) oraz Rozumienie tekstów i danych (15 pytań) dają łącznie **30 z 65 pytań (46%)**, a Czytanie ze zrozumieniem dodaje **kolejne 10 (62% w tych trzech sekcjach)**. Sprawdź, jak Twój kierunek waży Biologię (10), Chemię (10) i Fizykę (5), aby godziny nauki dostosować do formuły rankingu. Żaden wynik próbny nie jest w stanie przewidzieć znormalizowanego wyniku kohortowego CISIA.

1. **Tygodnie 1–2: Podstawy ilościowe i analityczne (bez pomiaru czasu).** Ukończ moduły 1, 3 i 4 naszego [darmowego interaktywnego kursu CEnT-S](/courses/cent-s), przeglądając slajdy 1–40 [prezentacji 70 slajdów CEnT-S](/courses/cent-s/slides), oraz ćwicz zestawy tematów bez limitu czasu z [Matematyki](/pl/practice/cent-s?domain=cents-mathematics) i [Rozumienia tekstów i danych](/pl/practice/cent-s?domain=cents-reasoning-data), używając wyłącznie kartki i długopisu.
2. **Tygodnie 3–4: Czytanie ze zrozumieniem i trzy nauki przyrodnicze.** Przerób moduły 2, 5, 6 i 7 [kursu CEnT-S](/courses/cent-s) (slajdy 41–70 [prezentacji slajdów](/courses/cent-s/slides)), a następnie ćwicz [Czytanie ze zrozumieniem](/pl/practice/cent-s?domain=cents-reading), [Biologię](/pl/practice/cent-s?domain=cents-biology), [Chemię](/pl/practice/cent-s?domain=cents-chemistry) i [Fizykę](/pl/practice/cent-s?domain=cents-physics), priorytetowo traktując nauki najbardziej premiowane w Twoim *bando*.
3. **Tygodnie 5–6: Poszczególne sekcje na czas (ścisłe zegary sekcji).** Rozwiązuj pojedyncze sekcje na czas (` +
      '30 min dla Czytania, Matematyki i Rozumienia; 20 min dla Biologii i Chemii; 10 min dla Fizyki' +
      `). Ponieważ niewykorzystane minuty nigdy nie przechodzą na kolejną sekcję, wypracuj dwuetapowy rytm w każdej sekcji: najpierw rozwiąż pewne zadania wymagające 90 sekund, odłóż wieloetapowe obliczenia na pozostałe minuty i odpowiadaj zawsze wtedy, gdy wyeliminujesz co najmniej jedną opcję ([przewodnik po zgadywaniu i normalizacji](/guides/cent-s-normalised-score-and-macro-periods)).
4. **Tygodnie 7–8: Pełne symulacje 65 pytań w 140 minut i analiza błędów.** Przeprowadź dwie lub trzy pełne symulacje CEnT-S w ramach jednej 140-minutowej sesji w warunkach egzaminacyjnych (czysta kartka + długopis, zero kalkulatora), przeanalizuj każde pomylone pytanie w swoim notesie błędów i wykorzystaj [prezentację 70 slajdów CEnT-S](/courses/cent-s/slides) jako ostateczną listę wzorów i pułapek na 48 godzin przed egzaminem. Pamiętaj: przysługuje Ci **jedno podejście na makro-okres**, dlatego zarezerwuj swój docelowy makro-okres w odpowiednim czasie w [kalendarzu CISIA](${CISIA_CALENDAR}).`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'Struktura i sylabus CEnT-S (poprawki z października 2026 r., cykl 2026/27)', url: CISIA_CENT_S_STRUCTURE, publisher: 'CISIA' },
    { label: 'Zasady CEnT – oficjalny regulamin w formacie PDF (punktacja, normalizacja, makro-okresy, zasady postępowania)', url: CISIA_CENT_RULES_PDF, publisher: 'CISIA' },
    { label: 'Zasady CEnT (podejścia na makro-okres, opłata 55 € i zasady rezerwacji)', url: CISIA_CENT_RULES, publisher: 'CISIA' },
    { label: 'Wszystko o CEnT (cel, zastąpione angielskie TOLC, CEnT@UNI i CEnT@HOME)', url: CISIA_CENT_PAGE, publisher: 'CISIA' },
    { label: 'Uniwersytety akceptujące CEnT-S', url: CISIA_CENT_S_UNIVERSITIES, publisher: 'CISIA' },
    { label: 'Kalendarz testów CISIA CEnT i TOLC', url: CISIA_CALENDAR, publisher: 'CISIA' },
  ],
};
