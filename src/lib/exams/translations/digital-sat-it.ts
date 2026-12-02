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

const digitalSatHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'sat-rw-and-math-samples',
      heading: 'Tre domande d’esempio svolte per il Digital SAT',
      introMd:
        'Un quesito isolato di Reading and Writing e due di Math che rappresentano il mix di domande di Bluebook. Quattro opzioni a scelta multipla (o valore esatto inserito dallo studente in griglia per Math), nessun calcolatore in Reading and Writing, calcolatrice Desmos disponibile in tutta la sezione Math e nessuna penalità per le risposte errate.',
      questions: [
        {
          id: 'sat-hub-sample-words-in-context',
          title: 'Scelta della parola più precisa in base al contesto',
          topic: 'Reading and Writing: Craft and Structure (Words in Context)',
          stimulusMd:
            'Gli storici dell’architettura un tempo presumevano che le volte in mattoni del XIII secolo nel nord della Germania seguissero un unico progetto baltico. Recenti scansioni laser delle malte a Lubecca e Wismar raccontano una storia più sfumata: i muratori locali hanno ripetutamente regolato la curvatura delle costole a metà campata ogni volta che l’armatura in legno cedeva in modo disomogeneo, suggerendo che la stabilità strutturale dovesse tanto a una risoluzione dei problemi in loco _______ quanto a qualsiasi manuale tramandato.',
          stemMd:
            'Quale scelta completa il testo con la parola o la frase più logica e precisa?',
          options: [
            { id: 'A', text: 'improvvisata', note: '' },
            { id: 'B', text: 'cerimoniale', note: 'Cerimoniale si riferisce a una mostra rituale formale, mentre la regolazione della curvatura delle costole quando il legno cede descrive un adattamento strutturale pratico.' },
            { id: 'C', text: 'ridondante', note: 'Ridondante significa non necessario o duplicato, il che contraddice l’affermazione del brano secondo cui queste regolazioni erano vitali per la stabilità.' },
            { id: 'D', text: 'predeterminata', note: 'Predeterminata significa fissata in anticipo, l’esatto opposto di regolare a metà campata in risposta a un cedimento disomogeneo.' },
          ],
          answer: 'A',
          workingMd: `Il contrasto dopo i due punti introduce due spiegazioni opposte: seguire un "unico progetto baltico" o un "manuale tramandato" rispetto all’adattare la curvatura delle costole **a metà campata ogni volta che l’armatura in legno cedeva in modo disomogeneo**.

Per adattarsi a tale contrasto, lo spazio vuoto deve indicare qualcosa di spontaneo o adattato sul momento:

- **A (\`improvvisata\`)**: cattura direttamente la regolazione a metà campata in risposta a un cedimento inatteso anziché fare affidamento su un manuale fisso.
- **B (\`cerimoniale\`)**, **C (\`ridondante\`)** e **D (\`predeterminata\`)** mancano o invertono l’adattamento pratico sul momento descritto.`,
          lesson: 'Nei quesiti SAT di tipo "Words in Context", leggi prima oltre i due punti o la parola di transizione: la frase parafrasa quasi sempre l’esatto significato richiesto nello spazio vuoto.',
        },
        {
          id: 'sat-hub-sample-linear-balance',
          title: 'Determinare quando un sistema lineare ha infinite soluzioni',
          topic: 'Math: Algebra (sistemi di due equazioni lineari)',
          stemMd:
            'Nel piano $xy$, il sistema sottostante è costituito da due equazioni lineari in cui $k$ ed $m$ sono costanti:\n\n$$6x - 9y = 15$$\n$$kx + 6y = m$$\n\nSe il sistema ha infinite soluzioni, qual è il valore di $k + m$?',
          options: [
            { id: 'A', text: '$-14$', note: '' },
            { id: 'B', text: '$-6$', note: 'Corrisponde al mantenimento corretto di $k = -4$ ma invertendo il segno di $m$ a $-2$ anziché $-10$ (usando la sottrazione invece di scalare $15$ per $-2/3$).' },
            { id: 'C', text: '$4$', note: 'Aggiunge $+4$ anziché $-4$ per $k$ e mescola i segni dei coefficienti quando si confronta $+6y$ con $-9y$.' },
            { id: 'D', text: '$14$', note: 'Ha l’ordine di grandezza corretto ma inverte entrambi i segni: moltiplicando $6x - 9y = 15$ per $-2/3$ si ottengono $k$ e $m$ negativi.' },
          ],
          answer: 'A',
          workingMd: `Due equazioni lineari in $x$ ed $y$ hanno infinite soluzioni quando rappresentano la **stessa retta**, il che significa che un’equazione è un multiplo costante $c$ dell’altra.

Confronta i coefficienti di $y$:

$$-9c = 6 \\implies c = -\\frac{6}{9} = -\\frac{2}{3}$$

Moltiplica l’intera prima equazione $6x - 9y = 15$ per $c = -\\frac{2}{3}$:

$$k = 6 \\left(-\\frac{2}{3}\\right) = -4, \\qquad m = 15 \\left(-\\frac{2}{3}\\right) = -10$$

Pertanto $k + m = -4 + (-10) = -14$.`,
          lesson: 'Per ottenere infinite soluzioni in $ax + by = d$, confronta prima la coppia di coefficienti nota per trovare il fattore di scala esatto, quindi applica lo stesso fattore (segno incluso) a ciascun termine.',
        },
        {
          id: 'sat-hub-sample-parabola-minimum',
          title: 'Leggere il minimo di una parabola dalle radici fattorizzate',
          topic: 'Math: Advanced Math (funzioni quadratiche e forma del vertice)',
          stemMd:
            'La funzione quadratica $g$ è definita da $g(x) = 2(x + 3)(x - 5)$. Qual è il valore minimo di $g(x)$?',
          options: [
            { id: 'A', text: '$-32$', note: '' },
            { id: 'B', text: '$-30$', note: 'Valuta $g(0) = 2(3)(-5) = -30$, ovvero l’intercetta $y$, anziché il valore minimo in corrispondenza dell’asse di simmetria $x = 1$.' },
            { id: 'C', text: '$-16$', note: 'Calcola correttamente $(1 + 3)(1 - 5) = -16$, dimenticando poi di moltiplicare per il coefficiente direttivo $2$.' },
            { id: 'D', text: '$1$', note: 'Fornisce la coordinata $x$ in cui si verifica il minimo ($x = 1$), non il valore minimo $g(1)$.' },
          ],
          answer: 'A',
          workingMd: `Poiché il coefficiente direttivo $2$ è positivo, la parabola si apre verso l’alto e raggiunge il suo valore minimo nel vertice.

1. Trova la coordinata $x$ del vertice come punto medio delle radici $x = -3$ ed $x = 5$:
   $$h = \\frac{-3 + 5}{2} = 1$$
2. Sostituisci $x = 1$ in $g(x)$:
   $$g(1) = 2(1 + 3)(1 - 5) = 2(4)(-4) = -32$$

Nota inoltre che la richiesta chiede il **valore minimo di $g(x)$**, che corrisponde al valore $y$ ($-32$), e non alla coordinata $x$ ($1$).`,
          lesson: 'Quando una funzione quadratica è già fattorizzata come $a(x - r_1)(x - r_2)$, calcola direttamente la media delle radici per ottenere $h = (r_1 + r_2)/2$ anziché svilupparla in forma standard.',
        },
      ],
    },
  ],
  afterMd: `## Informazioni su questi esempi

Scritti e verificati dal team didattico e di valutazione di UniExamer specificamente per questa pagina. Si tratta di quesiti didattici originali — mai domande reali del College Board — e rimangono esterni al nostro archivio di pratica valutata, così da non compromettere alcuna sessione a tempo.`,
};

export const digitalSatIt: HubContent = {
  headline: 'Preparazione al Digital SAT: formato Bluebook, punteggio adattivo, esempi svolti e pratica',
  metaTitle: 'Preparazione Digital SAT: Formato, Punteggi & Pratica',
  metaDescription:
    'Preparati al Digital SAT: formato adattivo Bluebook da 98 domande, punteggio IRT 400-1600, esempi di lettura e matematica svolti e simulazioni complete.',
  leadMd: `**Il Digital SAT è l’esame di ammissione universitaria adattivo in due fasi del College Board somministrato tramite l’app Bluebook: 98 domande in 2 ore e 14 minuti (134 minuti di tempo effettivo di test) più una pausa di 10 minuti.** Ogni test presenta due sezioni divise in due moduli a tempo separato: **Reading and Writing** (2 moduli × 27 domande in 32 minuti = 54 domande in 64 minuti, scelta multipla a quattro opzioni con passaggi autonomi di 25–150 parole e nessun calcolatore) e **Math** (2 moduli × 22 domande in 35 minuti = 44 domande in 70 minuti, ~75% a scelta multipla e ~25% a risposta prodotta dallo studente, con calcolatrice grafica **Desmos** integrata e formulario su ogni quesito).

In ciascuna sezione, la prestazione nel Modulo 1 indirizza a un Modulo 2 di difficoltà superiore o inferiore, e ciascun modulo include **2 domande preliminari non valutate** (25 operative + 2 preliminari per modulo RW; 20 operative + 2 preliminari per modulo Math). I punteggi vanno da **400 a 1600** (**200–800** per sezione) tramite la teoria di risposta all’item (IRT) con **nessuna penalità per le risposte errate**, quindi non lasciare mai alcuna domanda in bianco. Avvia subito una [simulazione a tempo, prova completa di 98 domande o test diagnostico](/it/practice/digital-sat).`,
  status: {
    heading: 'Regole attuali del test Bluebook: cosa è verificato e come la nostra simulazione si allinea',
    checkedOn: '2026-09-18',
    bodyMd: `**Pubblicato dal College Board**

- **Quattro moduli a tempo separato con un intervallo di 10 minuti:** Reading and Writing Modulo 1 (27 domande / 32 min), Reading and Writing Modulo 2 (27 / 32), pausa di 10 minuti, Math Modulo 1 (22 / 35), Math Modulo 2 (22 / 35) ([struttura del SAT](${STRUCTURE_PAGE})).
- **Navigazione libera all’interno di un modulo, blocco rigoroso tra i moduli:** puoi saltare, contrassegnare e rivedere qualsiasi domanda all’interno del modulo attivo, ma una volta inviato un modulo non è possibile tornarci ([istruzioni del test Bluebook](${DIRECTIONS_PDF})).
- **Calcolatrice Desmos in tutta la sezione Math:** le calcolatrici non sono ammesse in Reading and Writing e sono consentite su ogni quesito di Math ([politica sulla calcolatrice](${CALCULATOR_PAGE})).
- **Nessuna penalità per tentativi e 2 quesiti preliminari per modulo:** i punteggi riflettono le stime di abilità IRT sugli item operativi; risposte omesse e errate ricevono lo stesso punteggio ([come vengono calcolati i punteggi SAT](${HOW_SCORES_CALCULATED})).

**Cosa dichiara in modo trasparente UniExamer**

- Il College Board non pubblica le soglie numeriche di instradamento del Modulo 1 o le tabelle di conversione da grezzo a IRT 400–1600, pertanto la nostra simulazione completa utilizza una soglia di instradamento proprietaria del 60% e riporta l’accuratezza grezza, l’accuratezza per dominio e il ritmo per singolo quesito anziché un punteggio SAT scalato inventato.`,
  },
  routes: {
    heading: 'Dove si applica il Digital SAT: università statunitensi e corsi di laurea in lingua inglese in Europa',
    bodyMd: `- **Ammissioni universitarie negli Stati Uniti e globali in lingua inglese:** ampiamente utilizzato per candidature a corsi di bachelor negli Stati Uniti, college d’onore e borse di studio al merito insieme a GPA e saggi.
- **Università private italiane (come la Bocconi):** L’Università Bocconi accetta il SAT insieme al proprio test di selezione; confronta i formati dei test sul nostro [hub del Bocconi Online Test](/it/exams/bocconi-online-test).
- **Corsi di laurea europei in ingegneria e scienze tecniche:** alcune scuole di ingegneria europee accettano i punteggi SAT (ad esempio, il Politecnico di Torino ha inserito il SAT come percorso alternativo per l’ammissione a ingegneria 2026/27 sul nostro [hub del Politecnico di Torino](/exams/politecnico-di-torino-til)), mentre i corsi pubblici italiani in lingua inglese di scienze, ingegneria ed economia utilizzano centralmente il [CISIA CEnT-S](/it/exams/cisia-cent-s).`,
  },
  samples: {
    id: 'digital-sat-samples',
    heading: 'Domande d’esempio svolte per il Digital SAT',
    introMd:
      'Risolvi ciascun quesito prima, quindi apri la spiegazione completa e le note sui distrattori per capire perché le risposte errate traggono in inganno i lettori frettolosi.',
    set: digitalSatHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Piano di preparazione al Digital SAT in sei settimane',
    bodyMd: `Poiché il Digital SAT non penalizza mai le risposte errate e unisce brevi passaggi discreti a problemi di matematica avanzata, abbinare insiemi di argomenti mirati a singoli moduli a tempo sviluppa precisione prima della resistenza completa.

1. **Settimana 1: Diagnostica iniziale e registro degli errori.** Esegui il nostro [test diagnostico di 16 domande per il Digital SAT](/it/practice/digital-sat) su tutti gli otto domini di contenuto per individuare se la velocità o le lacune di base costano più punti.
2. **Settimane 2–3: Precisione in Reading and Writing.** Esercitati con sessioni non a tempo su [Craft and Structure](/it/practice/digital-sat?domain=craft-and-structure), [Information and Ideas](/it/practice/digital-sat?domain=information-and-ideas), [Standard English Conventions](/it/practice/digital-sat?domain=standard-english-conventions) e [Expression of Ideas](/it/practice/digital-sat?domain=expression-of-ideas), allenandoti a identificare i confini delle proposizioni e i ruoli di transizione prima di verificare le opzioni.
3. **Settimane 4–5: Algebra, Advanced Math e precisione nelle risposte a griglia.** Esercitati su [Algebra](/it/practice/digital-sat?domain=algebra), [Advanced Math](/it/practice/digital-sat?domain=advanced-math), [Problem-Solving and Data Analysis](/it/practice/digital-sat?domain=problem-solving-and-data-analysis) e [Geometry and Trigonometry](/it/practice/digital-sat?domain=geometry-and-trigonometry), allenando sia l’impostazione algebrica sia la rapida verifica grafica.
4. **Settimana 6: Moduli a tempo da 27 e 22 domande + prove generali complete di 134 minuti.** Passa a singoli moduli a tempo nella [sezione di pratica del Digital SAT](/it/practice/digital-sat) e concludi con due simulazioni adattive complete di 98 domande per consolidare ritmo, gestione delle pause e tentativi sulle domande contrassegnate prima del giorno del test.`,
  },
  updatedOn: '2026-12-02',
  translationNote: {
    title: 'Traduzione in attesa di revisione',
    bodyMd: 'Questa pagina è stata scritta in italiano dal team didattico e di valutazione di UniExamer partendo da quella inglese. Se trovi un errore di lingua o di contenuto, [scrivici](/it/about/support). In caso di dubbio fanno fede le fonti ufficiali dell’ente che eroga il test.',
  },
  sources: [
    { label: 'Struttura del test SAT: due sezioni, tempistiche dei moduli e pausa di 10 minuti', url: STRUCTURE_PAGE, publisher: 'College Board' },
    { label: 'Istruzioni del test Bluebook: conteggio dei moduli, blocco dei moduli e risposte prodotte dallo studente', url: DIRECTIONS_PDF, publisher: 'College Board' },
    { label: 'Quadro di valutazione per la suite Digital SAT', url: FRAMEWORK_PDF, publisher: 'College Board' },
    { label: 'Panoramica delle specifiche del test Digital SAT', url: SPEC_OVERVIEW_PDF, publisher: 'College Board' },
    { label: 'Come vengono calcolati i punteggi SAT', url: HOW_SCORES_CALCULATED, publisher: 'College Board' },
    { label: 'Cosa aspettarsi il giorno del test SAT', url: WHAT_TO_EXPECT, publisher: 'College Board' },
    { label: 'Politica sulla calcolatrice per SAT Math e Desmos integrata', url: CALCULATOR_PAGE, publisher: 'College Board' },
    { label: 'Strumenti di test per studenti Bluebook', url: BLUEBOOK_TOOLS, publisher: 'College Board' },
  ],
};
