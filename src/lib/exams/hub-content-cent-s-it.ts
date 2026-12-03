import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from './hub-content';
import {
  CISIA_CALENDAR,
  CISIA_CENT_PAGE_IT,
  CISIA_CENT_RULES_IT,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE_IT,
  CISIA_CENT_S_UNIVERSITIES_IT,
} from './official-links';

/**
 * Italian translation of the CISIA CEnT-S hub (/it/exams/cisia-cent-s), paired
 * 1:1 with src/lib/exams/hub-content-cent-s.ts so Italian students searching in
 * Italian find a complete native guide while keeping sample formulas, keys and
 * section structure identical.
 */

const centSHubSamplesIt: SampleQuestionSet = {
  sections: [
    {
      id: 'cent-s-hub-samples',
      heading: 'Tre esempi svolti del CEnT-S',
      introMd:
        'Una domanda originale ciascuna per Matematica, Ragionamento su testi e dati e Chimica — cinque opzioni, una sola corretta, nessuna calcolatrice, punteggio +1 / 0 / −0,25. Il giorno della prova i quesiti sono in inglese; qui il testo è tradotto in italiano per lo studio, mentre altri sei esempi in inglese (uno per ciascuna sezione) sono nella [guida agli esempi CEnT-S](/guides/cent-s-sample-questions).',
      questions: [
        {
          id: 'cents-hub-sample-logarithm-domain',
          title: 'Risolvere un’equazione logaritmica senza soluzioni estranee',
          topic: 'Matematica: esponenziali e logaritmi',
          stemMd: 'Quante soluzioni reali ha l’equazione $\\log_3(x + 2) + \\log_3(x - 4) = 3$?',
          options: [
            { id: 'A', text: '$0$', note: 'Esiste una radice reale maggiore di $4$ ($x = 7$), quindi l’equazione non è impossibile.' },
            { id: 'B', text: '$1$', note: '' },
            { id: 'C', text: '$2$', note: 'Conta entrambe le radici di $(x + 2)(x - 4) = 27$ ($x = 7$ e $x = -5$), dimenticando che $\\log_3(x - 4)$ impone $x > 4$.' },
            { id: 'D', text: '$3$', note: 'Confonde il termine noto $3$ con il numero di soluzioni; un’equazione di secondo grado ne ha al massimo due.' },
            { id: 'E', text: 'Infinite', note: 'L’equazione è verificata solo per valori isolati, non su un intervallo.' },
          ],
          answer: 'B',
          workingMd: `Per prima cosa imponi le condizioni di esistenza: entrambi gli argomenti devono essere positivi, quindi $x + 2 > 0$ e $x - 4 > 0$, ossia $x > 4$.

Per $x > 4$ riunisci i logaritmi con $\\log_3 A + \\log_3 B = \\log_3(AB)$:

$$\\log_3\\big[(x + 2)(x - 4)\\big] = 3 \\implies (x + 2)(x - 4) = 3^3 = 27$$

Sviluppando e scomponendo:

$$x^2 - 2x - 8 = 27 \\implies x^2 - 2x - 35 = 0 \\implies (x - 7)(x + 5) = 0$$

Delle due radici algebriche $x = 7$ e $x = -5$, solo $x = 7$ rispetta $x > 4$ (verifica: $\\log_3 9 + \\log_3 3 = 2 + 1 = 3$). C’è quindi **1** sola soluzione reale.`,
          lesson: 'Scrivi sempre il dominio prima di riunire due logaritmi: passare da $\\log(A) + \\log(B)$ a $\\log(AB)$ allarga il dominio dove $A$ e $B$ sono entrambi negativi.',
        },
        {
          id: 'cents-hub-sample-table-rate',
          title: 'Confrontare percentuali e valori assoluti in una tabella',
          topic: 'Ragionamento su testi e dati: interpretazione dei dati',
          stimulusMd: `| Polo | Candidati | Ammessi | Immatricolati |
| --- | ---: | ---: | ---: |
| Nord | 800 | 200 | 150 |
| Centro | 500 | 150 | 120 |
| Porto | 400 | 160 | 104 |`,
          stemMd:
            'La tabella riporta domande presentate, ammissioni e immatricolazioni effettive in tre poli universitari. Ogni immatricolato era stato ammesso. Quale polo ha registrato il più alto **tasso di immatricolazione sugli ammessi** (immatricolati in percentuale sugli ammessi)?',
          options: [
            { id: 'A', text: 'Nord, al 75%', note: ' Al polo Nord il rapporto è $150 / 200 = 75\\%$, inferiore all’$80\\%$ del polo Centro. Il polo Nord ha solo il numero assoluto più alto di immatricolati.' },
            { id: 'B', text: 'Centro, all’80%', note: '' },
            { id: 'C', text: 'Porto, al 65%', note: 'Il polo Porto ha il tasso di ammissione sui candidati più alto ($160 / 400 = 40\\%$), non il tasso di immatricolazione sugli ammessi ($104 / 160 = 65\\%$).' },
            { id: 'D', text: 'Centro, al 24%', note: '$120 / 500 = 24\\%$ divide gli immatricolati per i candidati totali anziché per gli ammessi.' },
            { id: 'E', text: 'Nord e Centro a pari merito al 75%', note: 'Al polo Centro il rapporto è $120 / 150 = 4 / 5 = 80\\%$, non $75\\%$.' },
          ],
          answer: 'B',
          workingMd: `Il testo definisce il tasso richiesto come **immatricolati $\\div$ ammessi**:

- **Nord:** $\\frac{150}{200} = \\frac{3}{4} = 75\\%$
- **Centro:** $\\frac{120}{150} = \\frac{4}{5} = 80\\%$
- **Porto:** $\\frac{104}{160} = \\frac{13}{20} = 65\\%$

Il valore più alto è quello del polo **Centro**, pari all’**80%**.`,
          lesson: 'Individua il denominatore esatto richiesto dal testo prima di dividere: i distrattori sulle tabelle abbinano quasi sempre la riga giusta al denominatore sbagliato.',
        },
        {
          id: 'cents-hub-sample-dilution-ph',
          title: 'Diluizione di un acido forte monoprotico',
          topic: 'Chimica: soluzioni, acidi, basi e pH',
          stemMd:
            'A $25\\,^\\circ\\mathrm{C}$, $10\\,\\mathrm{mL}$ di una soluzione acquosa di $\\mathrm{HCl}$ con $\\mathrm{pH} = 2$ vengono diluiti con acqua pura fino a un volume finale di $1{,}0\\,\\mathrm{L}$. Qual è il $\\mathrm{pH}$ della soluzione finale?',
          options: [
            { id: 'A', text: '$3$', note: 'Un aumento di $1$ unità di $\\mathrm{pH}$ corrisponde a una diluizione di $10$ volte ($10\\,\\mathrm{mL}$ portati a $100\\,\\mathrm{mL}$), non di $100$ volte.' },
            { id: 'B', text: '$4$', note: '' },
            { id: 'C', text: '$5$', note: 'Corrisponde a una diluizione di $1000$ volte ($[\\mathrm{H^+}] = 10^{-5}\\,\\mathrm{M}$), cioè portare $10\\,\\mathrm{mL}$ a $10\\,\\mathrm{L}$.' },
            { id: 'D', text: '$6$', note: 'Aggiunge $4$ unità anziché $2$; $1{,}0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$ è $100 \\times 10\\,\\mathrm{mL}$, non $10\\,000 \\times 10\\,\\mathrm{mL}$.' },
            { id: 'E', text: '$0.02$', note: 'Divide per $100$ il valore stesso del $\\mathrm{pH}$ anziché la concentrazione molare $[\\mathrm{H^+}]$.' },
          ],
          answer: 'B',
          workingMd: `$\\mathrm{HCl}$ è un acido forte monoprotico, quindi a $\\mathrm{pH} = 2$ si ha $[\\mathrm{H^+}]_1 = 10^{-2}\\,\\mathrm{M}$.

Portando i volumi nella stessa unità ($V_1 = 10\\,\\mathrm{mL}$ e $V_2 = 1{,}0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$), il fattore di diluizione è $\\frac{1000}{10} = 100$:

$$[\\mathrm{H^+}]_2 = \\frac{10^{-2}\\,\\mathrm{M}}{100} = 10^{-4}\\,\\mathrm{M}$$

Poiché $10^{-4}\\,\\mathrm{M}$ resta molto superiore al contributo dell’acqua ($10^{-7}\\,\\mathrm{M}$), il nuovo valore è $\\mathrm{pH} = -\\log_{10}(10^{-4}) = 4$.`,
          lesson: 'Ogni diluizione di un fattore $10$ di un acido forte aumenta il $\\mathrm{pH}$ di $1$ unità (finché la concentrazione resta ben sopra $10^{-7}\\,\\mathrm{M}$). Converti millilitri e litri prima di contare le potenze di dieci.',
        },
      ],
    },
  ],
  afterMd: `## Su questi esempi

Scritti e revisionati dal team didattico e di valutazione di UniExamer per questa pagina (1 dicembre 2026). Sono quesiti originali — non provengono dalla banca riservata del CISIA — e non sono inseriti nella banca delle simulazioni. Altri sei esempi in inglese, uno per ogni sezione del test, sono disponibili nella [guida CEnT-S sample questions](/guides/cent-s-sample-questions).`,
};

export const centSIt: HubContent = {
  headline: 'Preparazione CISIA CEnT-S: struttura 2026/27, corso gratuito, 70 slide e 500+ quesiti',
  metaTitle: 'Preparazione CISIA CEnT-S: corso, 70 slide e simulazione',
  metaDescription:
    'Preparazione al test CISIA CEnT-S 2026/27: corso interattivo gratuito, 70 slide, oltre 500 domande in inglese, simulazione da 65 quesiti e regole ufficiali.',
  translationNote: {
    title: 'Traduzione in italiano disponibile',
    bodyMd:
      'Questa guida, il [corso interattivo CISIA CEnT-S](/it/courses/cent-s) (29 lezioni) e la [presentazione da 70 slide](/it/courses/cent-s/slides) sono disponibili sia in italiano sia in inglese. Il giorno della prova il test CEnT-S e le simulazioni si svolgono interamente in lingua inglese, quindi le lezioni riportano anche i termini chiave in inglese. Se noti un’imprecisione, [scrivici](/it/about/support); fanno sempre fede il regolamento CISIA e il bando del tuo ateneo.',
  },
  leadMd: `**Il CEnT-S (*CISIA English Test – Sciences*) è il test di ammissione unificato in lingua inglese del CISIA per i corsi di laurea triennale e a ciclo unico erogati in inglese nelle università pubbliche italiane.** Introdotto da novembre 2025 al posto degli ex English TOLC-I, English TOLC-E ed English TOLC-F, nel ciclo 2026/27 prevede **65 domande a cinque opzioni suddivise in sei sezioni consecutive a tempo per un totale di 140 minuti**: Lettura e comprensione (10 in 30 min), Matematica (15 in 30 min), Ragionamento su testi e dati (15 in 30 min), Biologia (10 in 20 min), Chimica (10 in 20 min) e Fisica (5 in 10 min), **senza calcolatrice**.

Il punteggio grezzo assegna **+1** per ogni risposta esatta, **0** per ogni risposta omessa e **−0,25** per ogni risposta errata; al termine di ciascun macro-periodo il CISIA pubblica inoltre il **punteggio normalizzato**, e ogni ateneo pondera le sezioni nel proprio bando. Inizia subito con il [corso interattivo gratuito sul CEnT-S in italiano](/it/courses/cent-s), sfoglia la [presentazione del corso da 70 slide in italiano](/it/courses/cent-s/slides) (anche stampabile in PDF) o affronta il test diagnostico gratuito da 12 domande.`,
  status: {
    heading: 'Ciclo CEnT-S 2026/27: macro-periodi, modalità e regole confermate dal CISIA',
    checkedOn: '2026-12-01',
    bodyMd: `**Confermato sulle pagine ufficiali CISIA e nel Regolamento CEnT**

- **Periodo di erogazione:** **1° novembre 2026 – 31 ottobre 2027**, secondo gli aggiornamenti CISIA di ottobre 2026 ([struttura e sillabo](${CISIA_CENT_S_STRUCTURE_IT})).
- **Cinque macro-periodi e date di pubblicazione del punteggio normalizzato** ([Rules-CEnT.pdf](${CISIA_CENT_RULES_PDF}), artt. 1.4 e 2):
  1. **Novembre – Dicembre – Gennaio** → punteggio normalizzato entro il **29 gennaio**
  2. **Febbraio – Marzo** → punteggio normalizzato entro il **31 marzo**
  3. **Aprile – Maggio** → punteggio normalizzato entro il **31 maggio**
  4. **Giugno – Luglio** → punteggio normalizzato entro il **30 luglio**
  5. **Agosto – Settembre** → punteggio normalizzato entro il **17 settembre**
- **Limite di tentativi e contributo:** puoi sostenere il CEnT-S **al massimo una volta per ciascun macro-periodo**, indipendentemente dall’ateneo e dalla modalità scelta, con un contributo di iscrizione di **55 €** ([regolamento CEnT](${CISIA_CENT_RULES_IT})).
- **Modalità CEnT@UNI e CEnT@HOME (CEnT@CASA):** in presenza nelle aule informatiche universitarie (**CEnT@UNI**) oppure a distanza da casa su aula virtuale Webex (**CEnT@HOME**), con PC per la prova e dispositivo mobile alle spalle a circa $45^\\circ$ che inquadri scrivania, mani, schermo e porta chiusa. Verifica sempre il bando: alcuni atenei — come il **Politecnico di Torino** dal 2027/28 — accettano esclusivamente la prova **in presenza (@UNI)**.`,
  },
  routes: {
    heading: 'Quali università usano il CEnT-S (e quando servono invece TOLC o IMAT)',
    bodyMd: `L’[elenco CISIA degli atenei aderenti al CEnT-S](${CISIA_CENT_S_UNIVERSITIES_IT}) (verificato il 1° dicembre 2026) comprende **19 università statali e libere**: **Politecnico di Milano, Sapienza Università di Roma, Padova, Statale di Milano, Milano-Bicocca, Pisa, Trento, Firenze, Pavia, Libera Università di Bolzano, Campania Luigi Vanvitelli, Brescia, Messina, Perugia, Trieste, Udine, Chieti-Pescara, Cassino e Teramo**, a cui si aggiunge dal **2027/28** il **Politecnico di Torino** per i candidati internazionali ([guida sul passaggio dal TIL al CISIA](/it/exams/politecnico-di-torino-til)).

- **Lauree in inglese in Ingegneria, Informatica, Scienze, Economia, Farmacia, Biologia e Psicologia:** controlla nel bando quali sezioni del CEnT-S vengono pesate (spesso Matematica e Ragionamento per ingegneria ed economia; Biologia e Chimica per farmacia e scienze della vita) e se è ammesso il CEnT@HOME.
- **Medicina, Odontoiatria e Veterinaria in lingua inglese:** non usano il CEnT-S ma il test ministeriale **IMAT** (60 quesiti in 100 minuti, +1,5 / 0 / −0,4): vai alla [pagina di preparazione IMAT](/it/exams/imat) e al [corso IMAT in italiano](/it/courses/imat).
- **Corsi di laurea erogati in italiano:** continuano a utilizzare i **TOLC-I, TOLC-E e TOLC-F** in lingua italiana: vai alla [pagina CISIA TOLC](/it/exams/cisia-tolc).`,
  },
  samples: {
    id: 'samples',
    heading: 'Esempi di domande CEnT-S svolti',
    introMd:
      'Prova ogni quesito a cinque opzioni senza calcolatrice prima di aprire lo svolgimento passo per passo e l’analisi dei distrattori.',
    set: centSHubSamplesIt,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Come prepararsi al CEnT-S: un piano di otto settimane',
    bodyMd: `**Prima di iniziare, leggi il bando del tuo corso di laurea.** Matematica (15 domande) e Ragionamento su testi e dati (15 domande) valgono da sole **30 domande su 65 (il 46%)**, e con Lettura e comprensione (10 domande) arrivano a **40 su 65**. Tutta l’esercitazione qui sotto si svolge in inglese, la lingua reale del test.

1. **Settimane 1–2: Matematica, logica e dati (senza cronometro).** Studia le Unità 1, 3 e 4 del [corso interattivo gratuito CEnT-S](/it/courses/cent-s) insieme alle Slide 1–40 delle [70 slide del corso CEnT-S](/it/courses/cent-s/slides), poi esercitati senza tempo in [Mathematics](/it/practice/cent-s?domain=cents-mathematics) e [Reasoning on texts and data](/it/practice/cent-s?domain=cents-reasoning-data) usando solo carta e penna.
2. **Settimane 3–4: Comprensione del testo B2 e scienze.** Completa le Unità 2, 5, 6 e 7 del [corso CEnT-S](/it/courses/cent-s) (Slide 41–70 della [presentazione](/it/courses/cent-s/slides)) e fai pratica mirata in [Reading and comprehension](/it/practice/cent-s?domain=cents-reading), [Biology](/it/practice/cent-s?domain=cents-biology), [Chemistry](/it/practice/cent-s?domain=cents-chemistry) e [Physics](/it/practice/cent-s?domain=cents-physics), imparando il lessico scientifico inglese.
3. **Settimane 5–6: Sezioni singole a tempo.** Allenati con i timer reali di ciascuna sezione (30 min per Lettura, Matematica e Ragionamento; 20 min per Biologia e Chimica; 10 min per Fisica). I minuti avanzati in una sezione non passano alla successiva; rispondi ogni volta che riesci a escludere almeno un’opzione errata (valore atteso $+0{,}0625$).
4. **Settimane 7–8: Simulazioni complete da 65 domande in 140 minuti.** Svolgi due o tre simulazioni complete in un’unica seduta da 140 minuti, rivedi ogni errore nel quaderno degli errori e ripassa formule e trappole sulle [70 slide del corso CEnT-S](/it/courses/cent-s/slides). Prenota per tempo sul [calendario CISIA](${CISIA_CALENDAR}): hai un solo tentativo per macro-periodo.`,
  },
  updatedOn: '2026-12-01',
  sources: [
    { label: 'Struttura della prova e sillabo CEnT-S (aggiornamenti ottobre 2026)', url: CISIA_CENT_S_STRUCTURE_IT, publisher: 'CISIA' },
    { label: 'Rules-CEnT.pdf — regolamento ufficiale CEnT (punteggio, normalizzazione, macro-periodi)', url: CISIA_CENT_RULES_PDF, publisher: 'CISIA' },
    { label: 'Regolamento CEnT (tentativi per macro-periodo, quota di 55 € e prenotazione)', url: CISIA_CENT_RULES_IT, publisher: 'CISIA' },
    { label: 'Tutto sul CEnT (finalità, CEnT@UNI e CEnT@CASA)', url: CISIA_CENT_PAGE_IT, publisher: 'CISIA' },
    { label: 'Atenei aderenti al CEnT-S', url: CISIA_CENT_S_UNIVERSITIES_IT, publisher: 'CISIA' },
    { label: 'Calendario delle prove CISIA CEnT e TOLC', url: CISIA_CALENDAR, publisher: 'CISIA' },
  ],
};
