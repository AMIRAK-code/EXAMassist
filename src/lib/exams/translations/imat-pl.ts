import type { HubContent } from '../hub-content';
import {
  IMAT_REFORM_EXCLUSION,
  MUR_IMAT_ANNEXES_2026,
  MUR_IMAT_DECREE_2026,
  MUR_IMAT_PLACES_2026,
  MUR_IMAT_PLACES_UPDATE_2026,
  MUR_IMAT_SYLLABUS_2026,
  UNIVERSITALY,
} from '../official-links';

/**
 * The IMAT hub in Polish: the same facts and plan as the English page
 * (src/lib/exams/hub-content-imat.ts), written for Polish readers, with natural
 * Polish terminology. Practice links point to /pl/practice/... and guides remain
 * unprefixed.
 */

export const imatPl: HubContent = {
  headline: 'Przygotowanie do IMAT: test wstępny na studia medyczne w języku angielskim',
  metaTitle: 'Przygotowanie do IMAT: Zasady, Kurs i Miejsca',
  metaDescription:
    'Przygotowanie do IMAT dla studiów medycznych po angielsku: darmowy kurs, struktura testu 60 pytań, punkty i limity miejsc MUR 2026/27.',
  translationNote: {
    title: 'Tłumaczenie oczekujące na weryfikację',
    bodyMd:
      'Ta strona została opracowana po polsku przez zespół edukacyjno-egzaminacyjny UniExamer na podstawie wersji angielskiej. Jeśli zauważysz błąd językowy lub merytoryczny, [napisz do nas](/pl/about/support). W razie wątpliwości wiążące są oficjalne dokumenty organizatora egzaminu.',
  },
  leadMd: `**IMAT to test wstępny na anglojęzyczne kierunki studiów z zakresu medycyny i chirurgii, stomatologii oraz medycyny weterynaryjnej na włoskich uniwersytetach.** Jest to jednoczęściowy test pisemny składający się z 60 pytań z pięcioma opcjami odpowiedzi, trwający 100 minut, przygotowywany w języku angielskim przez Ministerstwo Szkolnictwa Wyższego i Badań Naukowych (MUR) i przeprowadzany przez CINECA: 4 pytania z zakresu umiejętności czytania i wiedzy zdobytej podczas nauki, 5 z rozumowania logicznego i rozwiązywania problemów, 23 z biologii, 15 z chemii oraz 13 z fizyki i matematyki. Poprawna odpowiedź daje 1,5 punktu, błędna −0,4, a brak odpowiedzi 0, z maksymalnych 90 punktów. Kandydaci z UE oraz kandydaci spoza UE mieszkający we Włoszech muszą uzyskać co najmniej 20 punktów, aby znaleźć się na liście rankingowej; miejsca są następnie przydzielane według rankingu krajowego.

Reforma z 2025 roku, która zastąpiła test wstępny otwartym pierwszym semestrem (*semestre filtro*), dotyczy wyłącznie kierunków prowadzonych w języku włoskim. Egzamin IMAT na rok akademicki 2026/27 odbył się 29 września 2026 r.; zasady na rok 2027/28 nie zostały jeszcze opublikowane w momencie naszej ostatniej weryfikacji w dniu 3 listopada 2026 r.`,
  status: {
    heading: 'Rekrutacja 2027/28: co jest potwierdzone, a co nie',
    checkedOn: '2026-11-03',
    bodyMd: `**Potwierdzone przez ministerstwo**

- Kierunki prowadzone w języku angielskim pozostają poza reformą z 2025 roku: dekret wprowadzający *semestre filtro* stanowi, że jego przepisy nie mają zastosowania do programów nauczanych w języku angielskim ([D.Lgs. 71/2025, art. 8, w jęz. włoskim](${IMAT_REFORM_EXCLUSION})).
- W roku 2026/27 rekrutacja odbywała się na podstawie IMAT zgodnie z [D.M. 1005 z 6 sierpnia 2026 r.](${MUR_IMAT_DECREE_2026}), przy zachowaniu tej samej struktury, systemu punktacji i [programu nauczania](${MUR_IMAT_SYLLABUS_2026}) co w roku 2025/26.
- Nowość w roku 2026/27: podczas rejestracji każdy kandydat wybierał medycynę i chirurgię wraz ze stomatologią **lub** medycynę weterynaryjną i nie mógł zmienić tego wyboru po zamknięciu rejestracji. Utworzono dwa rankingi krajowe – po jednym dla każdej ścieżki.
- Test odbył się 29 września 2026 r. o godzinie 13:30 czasu włoskiego, po rejestracji na platformie [Universitaly](${UNIVERSITALY}) w dniach od 26 sierpnia do 9 września.

**Nieopublikowane jeszcze**

- Dekret na rok 2027/28: data, okno rejestracyjne, liczba miejsc oraz ewentualne zmiany w formule, punktacji lub progu 20 punktów. Dekrety na lata 2025 i 2026 zostały podpisane na początku sierpnia, około siedem tygodni przed testem.
- Opłata rejestracyjna, ogłaszana na platformie Universitaly w momencie otwarcia rejestracji.`,
  },
  routes: {
    heading: 'Kierunki i uniwersytety przyjmujące na podstawie IMAT',
    bodyMd: `Jeden test służy wszystkim trzem kierunkom i jest identyczny w każdym ośrodku egzaminacyjnym. W roku 2026/27 [tabela miejsc](${MUR_IMAT_PLACES_2026}) ministerstwa wymieniała:

- **Medycyna i chirurgia:** 28 pozycji: Bari, Bolonia, Cagliari, Campania Vanvitelli (Neapol), Katania, Cattolica (Rzym i Bolzano), Florencja, Humanitas (Pieve Emanuele, dwie pozycje), Mesyna, Mediolan, Milano-Bicocca (Bergamo), Neapol Federico II, Neuromed (Pozzilli), Padwa (Padwa MedTech i Wenecja), Parma (Piacenza), Pawia, Politecnica delle Marche (Ancona), Rzym La Sapienza, Rzym Tor Vergata (Rzym i Tirana), Turyn (Orbassano), UniCamillus (Rzym), San Raffaele (Mediolan) oraz Campus Bio-Medico (Rzym, dwa programy). Łącznie 2 430 miejsc dla kandydatów z UE oraz kandydatów spoza UE mieszkających we Włoszech oraz 1 362 miejsca dla kandydatów spoza UE mieszkających za granicą; [D.M. 1472 z 30 października 2026 r.](${MUR_IMAT_PLACES_UPDATE_2026}) dodał 5 kolejnych miejsc we Florencji, co według naszych obliczeń daje 1 367.
- **Stomatologia:** Rzym La Sapienza i Siena, 49 miejsc oraz 11 dla kandydatów spoza UE mieszkających za granicą.
- **Medycyna weterynaryjna:** Bolonia (Ozzano dell'Emilia) i Neapol Federico II, 63 miejsca oraz 7.

Niektóre programy były jeszcze w trakcie akredytacji, a ich limity miejsc zależały od jej wyniku. Kandydaci spoza UE mieszkający za granicą potrzebują wyniku powyżej 0 zamiast 20 punktów i konkurują wyłącznie o miejsca na uniwersytecie, w którym dokonali rejestracji wstępnej. Każdy uniwersytet publikuje własny regulamin rekrutacji przed testem – zapoznaj się z nim dla wybranego kierunku.`,
  },
  detailsNote: {
    title: 'Oto zasady na rok 2026/27',
    bodyMd: `Poniższe szczegóły pochodzą z [D.M. 1005 z 6 sierpnia 2026 r.](${MUR_IMAT_DECREE_2026}) oraz [jego załączników](${MUR_IMAT_ANNEXES_2026}) dla testu przeprowadzonego 29 września 2026 r. Do momentu pojawienia się dekretu na rok 2027/28 stanowią one najlepszy przewodnik po kolejnym teście, lecz nie stanowią jego gwarancji.`,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Przygotowanie do IMAT: ośmiotygodniowy plan nauki',
    bodyMd: `**Biologia i chemia to 38 z 60 pytań**, dlatego na nie poświęcisz najwięcej czasu. Test odbywa się w języku angielskim: jeśli uczyłeś się przedmiotów ścisłych po włosku, poznawaj angielską terminologię na bieżąco. Nasze pytania ćwiczeniowe mogą być wyświetlane po włosku podczas nauki, jednak pełna symulacja odbywa się zawsze po angielsku, tak jak prawdziwy test. Żaden wynik z ćwiczeń, w tym nasz, nie przesądza o Twoim wyniku na IMAT ani o miejscu w rankingu.

1. **Tygodnie 1–3: biologia i chemia, bez limitu czasu.** Przejdź przez [program nauczania](${MUR_IMAT_SYLLABUS_2026}) oraz nasz [darmowy kurs IMAT](/courses/imat) temat po temacie, ćwicząc na bieżąco: [biologia](/pl/practice/imat?domain=imat-biology) i [chemia](/pl/practice/imat?domain=imat-chemistry). Zapisuj przyczyny każdego błędu, a nie tylko sam fakt, że odpowiedź była błędna.
2. **Tygodnie 4–5: fizyka, matematyka i rozumowanie.** Ćwicz [fizykę i matematykę](/pl/practice/imat?domain=imat-physics-maths), [rozumowanie logiczne](/pl/practice/imat?domain=imat-logic) oraz [czytanie i wiedzę ogólną](/pl/practice/imat?domain=imat-reading-knowledge). Wykonuj wszystkie obliczenia ręcznie: kalkulator jest zabroniony.
3. **Tygodnie 6–7: zestawy mieszane na czas.** Prawdziwe tempo to 100 minut na 60 pytań: około 1 minuta i 40 sekund na pytanie. Ustal swoją zasadę zgadywania już teraz: strzał w ciemno wśród pięciu opcji daje średnio −0,02 punktu, ale gdy potrafisz odrzucić jedną opcję, strzał wart jest +0,075, więc odpowiadaj zawsze, gdy możesz coś wyeliminować.
4. **Tydzień 8: pełne symulacje.** Dwie symulacje po 60 pytań w 100 minut, każda na jednym posiedzeniu, w odstępie kilku dni, z taką samą analizą błędów po teście. Nasze [opracowane przykłady IMAT](/guides/imat-sample-questions) pokazują, jak wygląda dobra analiza.

Jeśli masz mniej czasu, zachowaj kolejność i skróć każdy etap: najpierw główne przedmioty, w drugiej kolejności praca na czas, a na końcu pełna symulacja.`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'D.M. 1005 z 6 sierpnia 2026 r.: IMAT 2026/27 (w jęz. włoskim)', url: MUR_IMAT_DECREE_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1005/2026, Załączniki 1–3: przebieg testu, rejestracja i rankingi', url: MUR_IMAT_ANNEXES_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1005/2026, Załącznik A: program nauczania', url: MUR_IMAT_SYLLABUS_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1005/2026, Tabela B: miejsca', url: MUR_IMAT_PLACES_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1472 z 30 października 2026 r.: pięć dodatkowych miejsc we Florencji', url: MUR_IMAT_PLACES_UPDATE_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.Lgs. 71/2025, art. 8: reforma nie dotyczy kierunków prowadzonych po angielsku', url: IMAT_REFORM_EXCLUSION, publisher: 'Normattiva' },
    { label: 'Universitaly: rejestracja, wyniki i rankingi', url: UNIVERSITALY, publisher: 'Ministero dell’Università e della Ricerca' },
  ],
};
