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
 * Primary GRE General Test hub (/it/exams/gre).
 *
 * Every exam fact reflects src/lib/exams/configs/gre.ts, verified against
 * ETS documentation on 2026-09-18.
 */

const greHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'gre-verbal-and-quant-samples',
      heading: 'Tre esempi svolti di domande GRE Verbal e Quantitative',
      introMd:
        'Ciascun esempio svolto corrisponde a una lezione specifica nel nostro [corso gratuito per il GRE General Test](/courses/gre), così puoi esercitarti immediatamente sul metodo se un distrattore ti mette in difficoltà.',
      questions: [
        {
          id: 'gre-hub-sample-text-completion',
          title: 'Uso dei segnali di contrasto per completare una frase',
          topic: 'Verbal Reasoning: Text Completion',
          stemMd:
            'Anche se gli archivisti comunali si aspettavano che i registri portuali ottocenteschi fossero irrimediabilmente _______ dopo un secolo trascorso in scantinati umidi, le rilegature in carta di stracci avevano resistito alla muffa in modo eccezionale, preservando quasi ogni colonna di cifre.',
          options: [
            { id: 'A', text: 'illeggibili', note: '' },
            { id: 'B', text: 'non verificati', note: 'Il fatto che i numeri siano stati controllati in modo indipendente non discende dallo stoccaggio in scantinati umidi; il contrasto si basa sulla leggibilità fisica.' },
            { id: 'C', text: 'lucrativi', note: 'Il valore finanziario non è minacciato da scantinati umidi né è in contrasto con la resistenza alla muffa e la conservazione delle cifre.' },
            { id: 'D', text: 'esaustivi', note: 'Esaustivo significa completo nell’ambito; gli archivisti temevano che l’umidità danneggiasse la leggibilità, non che riducesse la copertura.' },
            { id: 'E', text: 'metodici', note: 'Metodico loda una tenuta dei registri ordinata, in collisione con "irrimediabilmente" e con il contrasto introdotto da "Anche se".' },
          ],
          answer: 'A',
          workingMd: `Osserva prima il perno strutturale **Anche se** e la clausola dopo la virgola: le rilegature in carta di stracci *"avevano resistito alla muffa in modo eccezionale, preservando quasi ogni colonna di cifre."*

Poiché **Anche se** introduce un netto contrasto tra aspettativa e realtà, gli archivisti devono aver previsto che gli scantinati umidi avrebbero reso i registri illeggibili:

- **A (\`illeggibili\`)** corrisponde direttamente a tale aspettativa: rovinati dalla muffa e impossibili da leggere.
- **B (\`non verificati\`)**, **C (\`lucrativi\`)**, **D (\`esaustivi\`)** e **E (\`metodici\`)** smentiscono "irrimediabilmente" oppure ignorano il contrasto con la conservazione fisica.`,
          lesson: 'Predici la tua parola semplice dall’indizio e dalla parola pivot ("anche se", "tuttavia", "nonostante") prima di leggere le cinque opzioni di risposta.',
        },
        {
          id: 'gre-hub-sample-reading-structure',
          title: 'Identificare il ruolo di un meccanismo secondario in un argomento',
          topic: 'Verbal Reasoning: Reading Comprehension',
          stimulusMd:
            'Gli studi sulle isole di calore urbane si sono a lungo concentrati sui pavimenti in asfalto scuro come ragione principale per cui i centri cittadini rimangono di diversi gradi più caldi rispetto ai pascoli rurali dopo il tramonto. Recenti indagini con termografia a infrarossi in dodici città europee di medie dimensioni complicano tale quadro. Sebbene le superfici scure assorbano effettivamente più radiazione solare pomeridiana, i canyon stradali stretti costruiti in pietra e mattone trattengono il calore principalmente perché le pareti circostanti bloccano la radiazione infrarossa in uscita verso il cielo aperto. Ridipingere i tetti di bianco chiaro può ridurre modestamente le temperature superficiali di mezzodì, ma altera a malapena il calore notturno dove le facciate alte intrappolano le emissioni a onda lunga.',
          stemMd:
            'Nel brano, l’autore menziona **ridipingere i tetti di bianco chiaro** principalmente allo scopo di',
          options: [
            { id: 'A', text: 'illustrare perché gli interventi mirati al solo assorbimento solare hanno un effetto limitato sul calore urbano notturno', note: '' },
            { id: 'B', text: 'proporre una politica economicamente vantaggiosa che le città dovrebbero adottare immediatamente insieme all’allargamento dei canyon stradali', note: 'L’autore definisce le misure sui tetti chiari solo modeste di giorno e ampiamente inefficaci di notte, senza mai sostenere l’adozione di politiche.' },
            { id: 'C', text: 'riconciliare misurazioni termografiche contrastanti registrate prima e dopo il tramonto', note: 'La termografia ha stabilito il meccanismo piuttosto che produrre dati contrastanti bisognosi di riconciliazione.' },
            { id: 'D', text: 'sostenere che i pavimenti in asfalto contribuiscono al riscaldamento diurno più delle facciate in mattoni', note: 'La frase confronta i tetti chiari con i canyon stradali stretti, non l’asfalto con il mattone di giorno.' },
            { id: 'E', text: 'respingere le indagini termografiche europee in quanto inapplicabili a città con viali più ampi', note: 'Nulla suggerisce di rifiutare le indagini europee; esse forniscono l’evidenza a sostegno della tesi principale dell’autore.' },
          ],
          answer: 'A',
          workingMd: `Leggi l’ultima frase in relazione a quella immediatamente precedente:

1. Le frasi 2–3 introducono una **complicazione**: il calore notturno proviene principalmente da canyon stradali stretti che bloccano la radiazione infrarossa in uscita, e non unicamente da superfici scure che assorbono la luce solare.
2. La frase 4 mette alla prova tale distinzione su un rimedio familiare (**ridipingere i tetti di bianco chiaro**): poiché la vernice chiara riduce l’assorbimento diurno senza aprire la vista sul cielo, *"altera a malapena il calore notturno"*.

L’opzione **A** descrive esattamente questa funzione strutturale; ogni altra opzione attribuisce una raccomandazione o un disaccordo assenti nel brano.`,
          lesson: 'Per le domande "principalmente allo scopo di", traccia come il dettaglio citato si collega alla precedente affermazione dell’autore anziché valutare il dettaglio in isolamento.',
        },
        {
          id: 'gre-hub-sample-successive-percent',
          title: 'Invertire un aumento percentuale per tornare al prezzo originale',
          topic: 'Quantitative Reasoning: Arithmetic (percents and successive changes)',
          stemMd:
            'Una libreria indipendente ha aumentato il prezzo di un atlante rilegato del $25\\%$ a gennaio, per poi ridurre il prezzo di gennaio del $20\\%$ durante una svendita di primavera. Se il prezzo di saldo è €48, qual era il prezzo originale dell’atlante prima di gennaio?',
          options: [
            { id: 'A', text: '€42', note: 'Presuppone che le due percentuali abbiano generato in qualche modo un incremento netto positivo del $+14\\%$ anziché verificare il prodotto $1.25 \\times 0.80 = 1.00$.' },
            { id: 'B', text: '€45', note: 'Sottrae il $5\\%$ di €48 anziché notare che un rialzo del $25\\%$ seguito da un taglio del $20\\%$ si annulla esattamente tornando al $100\\%$ del valore iniziale.' },
            { id: 'C', text: '€48', note: '' },
            { id: 'D', text: '€50', note: 'Tratta $+25\\%$ e $-20\\%$ come se si applicassero alla stessa base (producendo $+5\\%$), quindi regola €48 in modo impreciso.' },
            { id: 'E', text: '€54', note: 'Inverte male il moltiplicatore di saldo anziché moltiplicare i due fattori di variazione $1.25$ e $0.80$.' },
          ],
          answer: 'C',
          workingMd: `Traduci ogni variazione percentuale in un **moltiplicatore decimale** sul prezzo di partenza $P$:

- Un aumento del $25\\%$ si moltiplica per $1 + 0.25 = 1.25 = \\frac{5}{4}$.
- Una diminuzione del $20\\%$ sul nuovo prezzo si moltiplica per $1 - 0.20 = 0.80 = \\frac{4}{5}$.

Moltiplica i due fattori insieme:

$$P_{\\text{sale}} = P \\times \\frac{5}{4} \\times \\frac{4}{5} = P$$

Le due variazioni si annullano esattamente a vicenda, quindi $P = €48$ (48 euro).`,
          lesson: 'Non sommare o sottrarre mai variazioni percentuali grezze su basi differenti: scrivi $P \\times (1 + r_1)(1 + r_2)$ subito come frazioni o decimali.',
        },
      ],
    },
  ],
  afterMd: `## Informazioni su questi esempi

Scritti e verificati dal team didattico e di valutazione di UniExamer per questo hub. Nessuno di essi è un quesito ETS e nessuno compare nei nostri set di pratica GRE a tempo.`,
};

export const greIt: HubContent = {
  headline: 'Preparazione GRE General Test: formato più breve, corso gratuito, esempi svolti ed esercitazioni',
  metaTitle: 'GRE General Test: Corso, Formato e Pratica',
  metaDescription:
    'Preparati al GRE General Test da 1h58m: sezioni di Verbal, Quant e Analytical Writing, punteggio 130–170, corso gratuito, esempi svolti ed esercitazioni.',
  leadMd: `**L’attuale e più breve GRE General Test (somministrato da ETS) dura 1 ora e 58 minuti (118 minuti) distribuiti su cinque sezioni a tempo, senza intervallo programmato e senza alcuna sezione di ricerca non valutata.** Il test si apre sempre con una prova di **Analytical Writing** ("Analyze an Issue") da 30 minuti, valutata da **0 a 6** con incrementi di mezzo punto, seguita da due sezioni di **Verbal Reasoning** (12 domande in 18 minuti, poi 15 domande in 23 minuti; punteggio **130–170**) e due sezioni di **Quantitative Reasoning** (12 domande in 21 minuti, poi 15 domande in 26 minuti; punteggio **130–170**, con calcolatrice di base a schermo).

Le sezioni Verbal e Quantitative sono **adaptive a livello di sezione**: la tua performance nella prima sezione di una misura determina la difficoltà della seconda, e **non vi è alcuna penalità per le risposte errate**, quindi non lasciare mai una domanda in bianco. Studia passo dopo passo con il nostro [corso gratuito per il GRE General Test](/courses/gre) (che copre Verbal, Quant e il saggio Issue) e acquisisci ritmo con le [sessioni a tempo di Verbal, Quant e diagnostica](/it/practice/gre).`,
  status: {
    heading: 'Regole del GRE abbreviato: cosa pubblica ETS e perché la nostra pratica si svolge sezione per sezione',
    checkedOn: '2026-09-18',
    bodyMd: `**Confermato rispetto alle specifiche d’esame ETS**

- **Durata totale e sezioni (118 minuti):** Analytical Writing (1 compito Issue / 30 min), Verbal 1 (12 domande / 18 min), Verbal 2 (15 / 23), Quantitative 1 (12 / 21), Quantitative 2 (15 / 26) ([Struttura del test GRE](${STRUCTURE_URL})).
- **Navigazione intra-sezione e assenza di penalità per le risposte errate:** muoviti liberamente avanti e indietro, contrassegna gli elementi con Mark/Review e modifica le risposte all’interno della sezione attiva; i punteggi premiano le risposte corrette senza alcuna sottrazione per gli errori ([Strategie GRE](https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html), [Comprensione dei punteggi GRE](${SCORES_URL})).
- **Calcolatrice di base a schermo solo in Quant:** supporta parentesi, radice quadrata, tasti di memoria e display a otto cifre con trasferimento del display (Transfer Display) per l’inserimento numerico in casella singola ([Panoramica di Quantitative Reasoning](${QUANT_URL})).

**Perché offriamo sezioni a tempo e un test diagnostico anziché una simulazione integrale a cinque sezioni**

- L’Analytical Writing non può essere valutato automaticamente in modo fedele in una fascia da 0 a 6, e l’ETS non pubblica garanzie sull’ordine delle sezioni né tabelle di conversione da punteggio grezzo ad adaptive 130–170. Piuttosto che ipotizzare regole non pubblicate, UniExamer fornisce sezioni integrali a tempo di Verbal (12 / 15) e Quant (12 / 15) insieme alla nostra diagnostica trasversale.`,
  },
  routes: {
    heading: 'Scegliere il test post-laurea ideale: GRE, GMAT Focus Edition o test Master Bocconi',
    bodyMd: `- **Programmi di Master, PhD e doppi titoli in tutto il mondo:** il GRE General Test è accettato da facoltà di STEM, economia, scienze sociali, discipline umanistiche e politiche pubbliche, nonché dalla stragrande maggioranza dei programmi MBA e Master specialistici in Finanza / Management.
- **Scuole di business che richiedono un’alternativa incentrata sul business:** confronta la struttura e la ponderazione dei dati rispetto al [GMAT Focus Edition](/exams/gmat).
- **Programmi di MSc Bocconi:** la Bocconi accetta i punteggi GRE o GMAT per molti percorsi di specializzazione accanto al proprio test di selezione; confronta i tipi di domanda e la tempistica sul nostro [hub dei test post-laurea Bocconi](/exams/bocconi-master).`,
  },
  samples: {
    id: 'gre-samples',
    heading: 'Esempi svolti di domande GRE Verbal e Quantitative',
    introMd:
      'Risolvi tutte e tre le domande prima di espandere lo svolgimento. Ciascun esempio si collega direttamente alla lezione corrispondente all’interno del nostro corso GRE gratuito.',
    set: greHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Piano di studio di otto settimane per il GRE General Test',
    bodyMd: `Una routine efficace per il GRE unisce le lezioni concettuali all’esecuzione di sezioni a tempo, in modo che né le sfumature di vocabolario né le trappole quantitative rubino minuti preziosi il giorno dell’esame.

1. **Settimane 1–2: Diagnostica + Fondamenti di Quantitative.** Svolgi la nostra diagnostica trasversale in [Pratica GRE](/it/practice/gre), affronta poi i moduli di Aritmetica e Algebra nel [corso gratuito per il GRE](/courses/gre) ed esercitati su [Aritmetica](/it/practice/gre?domain=quant-arithmetic) e [Algebra](/it/practice/gre?domain=quant-algebra), prestando particolare attenzione alla strategia di Quantitative Comparison.
2. **Settimane 3–4: Text Completion, Sentence Equivalence & Geometria/Dati.** Completa i moduli di Verbal del [corso GRE](/courses/gre), pratica la previsione delle parole-segnale in [Text Completion](/it/practice/gre?domain=verbal-text-completion) e [Sentence Equivalence](/it/practice/gre?domain=verbal-sentence-equivalence), ed esercitati su [Geometria](/it/practice/gre?domain=quant-geometry) e [Analisi dei dati](/it/practice/gre?domain=quant-data-analysis).
3. **Settimane 5–6: Reading Comprehension & Struttura del saggio Issue.** Esercitati sulle domande di ruolo degli argomenti e inferenza in [Reading Comprehension](/it/practice/gre?domain=verbal-reading-comprehension) insieme a schemi di 30 minuti per [Analyze an Issue](/it/practice/gre?domain=aw-analyze-an-issue) utilizzando il nostro modulo di Analytical Writing.
4. **Settimane 7–8: Sezioni a tempo da 12 e 15 domande.** Esegui i modelli completi a tempo di Verbal (18 min / 23 min) e Quantitative (21 min / 26 min) in [Pratica GRE](/it/practice/gre), allenando la rapida selezione in due passaggi e assicurandoti di non lasciare caselle in bianco prima che l’orologio segni zero.`,
  },
  translationNote: {
    title: 'Traduzione in attesa di revisione',
    bodyMd: 'Questa pagina è stata scritta in italiano dal team didattico e di valutazione di UniExamer partendo da quella inglese. Se trovi un errore di lingua o di contenuto, [scrivici](/it/about/support). In caso di dubbio fanno fede le fonti ufficiali dell’ente che eroga il test.',
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'Struttura e tempistiche del GRE General Test', url: STRUCTURE_URL, publisher: 'ETS' },
    { label: 'Panoramica dei contenuti del GRE General Test', url: CONTENT_URL, publisher: 'ETS' },
    { label: 'Misura di Analytical Writing del GRE', url: AW_URL, publisher: 'ETS' },
    { label: 'Misura di Verbal Reasoning del GRE', url: VERBAL_URL, publisher: 'ETS' },
    { label: 'Misura di Quantitative Reasoning del GRE', url: QUANT_URL, publisher: 'ETS' },
    { label: 'Comprendere i punteggi del GRE General Test', url: SCORES_URL, publisher: 'ETS' },
    { label: 'Strategie e consigli per il GRE General Test', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html', publisher: 'ETS' },
    { label: 'Bollettino informativo GRE (PDF)', url: BULLETIN_PDF, publisher: 'ETS' },
  ],
};
