import { md, type CourseSlide } from '../../../../types';

export const slidesPart1It: CourseSlide[] = [
  {
    page: 1,
    slug: 'cents-slide-01-architecture',
    unitSlug: 'getting-started',
    lessonSlug: 'format-sections-and-normalised-score',
    title: 'Architettura e Struttura delle Sezioni del CEnT-S 2026/27',
    subtitle: 'Padroneggia il formato a 6 sezioni e 65 quesiti in 140 minuti che sostituisce i TOLC-I, TOLC-E e TOLC-F in lingua inglese per le ammissioni universitarie in Italia.',
    bodyMd: md`
#### Panoramica Strutturale del CEnT-S
L'esame CISIA CEnT-S è strutturato in sei sezioni distinte somministrate in un tempo complessivo di 140 minuti. A differenza dei precedenti esami TOLC, il CEnT-S introduce un sistema di benchmarking nazionale standardizzato.

| Sezione | Quesiti | Tempo Limite | Ambito e Focus |
| :--- | :---: | :---: | :--- |
| **1. Comprensione della lettura (Reading and comprehension)** | 10 | 30 min | Testi CEFR B2, inferenza, coesione, lessico |
| **2. Matematica (Mathematics)** | 15 | 30 min | Algebra, funzioni, geometria, trigonometria, probabilità, statistica |
| **3. Ragionamento su testi e dati (Reasoning on texts and data)** | 15 | 30 min | Logica, insiemi, tabelle, grafici, modellizzazione algebrica |
| **4. Biologia (Biology)** | 10 | 20 min | Biomolecole, cellule, genetica, fisiologia vegetale e animale |
| **5. Chimica (Chemistry)** | 10 | 20 min | Materia, legami, stechiometria, equilibri, pH e chimica organica |
| **6. Fisica (Physics)** | 5 | 10 min | Cinematica, dinamica, fluidi, termodinamica, circuiti in corrente continua e onde |

#### Logistica dell'Esame e Transizione
- **Modalità di Erogazione (Digital Delivery)**: Svolto in presenza presso aule informatiche universitarie autorizzate (CEnT@UNI) oppure da remoto con sorveglianza digitale (CEnT@HOME).
- **Ambito di Sostituzione**: Sostituisce integralmente le precedenti varianti individuali dei TOLC in lingua inglese (TOLC-I, TOLC-E, TOLC-F) per le università italiane aderenti.
- **Regola di Gestione del Tempo (Pacing Rule)**: Ciascuna sezione è rigorosamente cronometrata con blocco indipendente; non è possibile trasferire il tempo residuo da una sezione all'altra.
    `,
    keyBoxMd: md`
#### Regola Fondamentale
La durata totale dell'esame è esattamente di 140 minuti per 65 quesiti. La gestione del tempo per singola sezione è inderogabile, poiché le sezioni non completate si bloccano automaticamente.
    `,
    notesMd: md`
#### Note di Studio del Docente
Il CISIA mette alla prova l'adattamento alla pressione temporale fin dalla sezione di apertura. I candidati si soffermano spesso troppo a lungo sui brani densi di lettura (Reading), ritrovandosi di corsa all'avvio del cronometro da 30 minuti per Matematica. Esercitarsi a mantenere un ritmo rigoroso in cui il ragionamento su testi e dati richieda in media al massimo 2 minuti per quesito.
    `
  },
  {
    page: 2,
    slug: 'cents-slide-02-scoring',
    unitSlug: 'getting-started',
    lessonSlug: 'format-sections-and-normalised-score',
    title: 'Punteggio Grezzo vs Punteggi Normalizzati per Macro-Periodo',
    subtitle: 'Comprendi come i punteggi grezzi si convertono nei punteggi CISIA normalizzati per macro-periodo in base ai coefficienti di difficoltà dei quesiti.',
    bodyMd: md`
#### Meccanica del Punteggio Grezzo (Raw Scoring)
Ciascun quesito attribuisce un punteggio specifico in base alle regole di correttezza e penalità:
- **Risposta Esatta**: +1.00 punto
- **Risposta Omessa**: 0.00 punti (nessuna penalità)
- **Risposta Errata**: -0.25 punti di penalità

#### Formula di Normalizzazione
Il CISIA applica un coefficiente di aggiustamento per macro-periodo per garantire l'equità tra le diverse sessioni:

$$\text{Score} = N - \sum_{i=1}^{k} c_i$$

dove $N$ rappresenta il punteggio aggregato grezzo e $c_i$ denota il coefficiente di facilità o difficoltà della sessione assegnato dai modelli psicometrici CISIA.

| Tipo di Risposta | Punti Assegnati | Azione Strategica |
| :--- | :---: | :--- |
| Esatta (Correct) | +1.00 | Obiettivo in caso di elevata sicurezza |
| Omessa (Omitted) | 0.00 | Ottimale quando la probabilità di indovinare è < 20% |
| Errata (Incorrect) | -0.25 | Evitare di tirare a indovinare alla cieca su 5 opzioni |
    `,
    keyBoxMd: md`
#### Regola di Decisione
Non tirare mai a indovinare alla cieca nei quesiti a scelta multipla a 5 opzioni, poiché il valore atteso di una risposta casuale con penalità di -0.25 è negativo.
    `,
    notesMd: md`
#### Note di Studio del Docente
Nelle verifiche diagnostiche di 2 minuti, i candidati devono saper calcolare rapidamente le soglie grezze. Ad esempio, rispondere a 40 quesiti esatti, 10 errati e 15 omessi produce $40(1) + 10(-0.25) + 15(0) = 40 - 2.5 = 37.5$ punti grezzi prima della normalizzazione.
    `
  },
  {
    page: 3,
    slug: 'cents-slide-03-macro-periods',
    unitSlug: 'getting-started',
    lessonSlug: 'format-sections-and-normalised-score',
    title: 'Macro-Periodi, Regole di Prenotazione e Bandi Universitari',
    subtitle: 'Oriéntati tra le 5 finestre d\'esame annuali, la quota di iscrizione di 55 € e il modo in cui oltre 19 atenei ponderano le sezioni nei bandi di ammissione.',
    bodyMd: md`
#### Macro-Periodi Annuali (Nov-Set)
Il CISIA suddivide il calendario delle ammissioni universitarie in cinque finestre d'esame distinte:
1. **Finestra 1 (Nov-Gen)**: Tentativi anticipati per le ammissioni invernali a scorrimento.
2. **Finestra 2 (Feb-Mar)**: Sessione principale per le coorti primaverili di ingegneria.
3. **Finestra 3 (Apr-Mag)**: Finestra standard di metà anno.
4. **Finestra 4 (Giu-Lug)**: Finestra estiva ad alto afflusso.
5. **Finestra 5 (Ago-Set)**: Ultima finestra di chiusura prima del semestre autunnale.

#### Requisiti dei Bandi Universitari
- **Struttura delle Quote**: La quota standard di prenotazione è pari a 55 € per sessione, pagabile direttamente tramite il portale CISIA.
- **Ponderazione delle Sezioni (Section Weighting)**: I singoli *bandi* universitari applicano moltiplicatori di peso personalizzati alle sezioni di Matematica, Fisica e Logica.
    `,
    keyBoxMd: md`
#### Tranello d'Esame
Dare per scontato che tutte le università ponderino le sezioni in modo identico. Controllare sempre il *bando* specifico dell'ateneo per verificare se Matematica o Logica ricevano un moltiplicatore 2.0x.
    `,
    notesMd: md`
#### Note di Studio del Docente
I candidati possono sostenere il CEnT-S più volte nei diversi macro-periodi, conservando il punteggio normalizzato più alto per la presentazione alle graduatorie universitarie. Un budget di 55 € per tentativo richiede una preparazione strategica piuttosto che sessioni affrontate per tentativi ed errori.
    `
  },
  {
    page: 4,
    slug: 'cents-slide-04-expected-value',
    unitSlug: 'getting-started',
    lessonSlug: 'penalty-pacing-and-section-locks',
    title: 'Matematica del Valore Atteso nell\'Eliminazione delle Opzioni',
    subtitle: 'Calcola il valore atteso matematico esatto quando elimini 1, 2 o 3 distrattori nei quesiti CISIA a 5 opzioni.',
    bodyMd: md`
#### Formula del Valore Atteso (Expected Value)
Il valore atteso $EV$ di una risposta tentata quando restano $k$ opzioni errate su 5 scelte totali è espresso come:

$$EV = P(\text{correct}) \times (+1) + P(\text{incorrect}) \times (-0.25)$$

#### Scenari di Eliminazione
- **Tentativo alla Cieca (0 eliminate)**:

$$EV = \frac{1}{5}(1) + \frac{4}{5}(-0.25) = 0.20 - 0.20 = 0.00$$

- **1 Distrattore Eliminato (4 opzioni restanti)**:

$$EV = \frac{1}{4}(1) + \frac{3}{4}(-0.25) = 0.25 - 0.1875 = +0.0625$$

- **2 Distrattori Eliminati (3 opzioni restanti)**:

$$EV = \frac{1}{3}(1) + \frac{2}{3}(-0.25) = 0.333 - 0.167 = +0.167$$

- **3 Distrattori Eliminati (2 opzioni restanti)**:

$$EV = \frac{1}{2}(1) + \frac{1}{2}(-0.25) = 0.50 - 0.125 = +0.375$$
    `,
    keyBoxMd: md`
#### Regola Fondamentale
Non tirare mai a indovinare alla cieca ($EV = 0$). Tenta la risposta solo quando riesci a escludere almeno un distrattore per portare il valore atteso in territorio positivo.
    `,
    notesMd: md`
#### Note di Studio del Docente
Il CISIA progetta i distrattori per indurre i candidati a tirare a indovinare alla cieca. Nelle esercitazioni a tempo, mostrare agli studenti che l'eliminazione anche di una sola opzione palesemente assurda trasforma una scommessa a valore atteso nullo in un guadagno atteso statisticamente profittevole di +0.0625.
    `
  },
  {
    page: 5,
    slug: 'cents-slide-05-clock-discipline',
    unitSlug: 'getting-started',
    lessonSlug: 'penalty-pacing-and-section-locks',
    title: 'Disciplina del Tempo con Blocco di Sezione e Strategia a Due Passate',
    subtitle: 'Applica solide strategie di allocazione del tempo per gestire i blocchi rigidi di sezione senza fare affidamento sulla calcolatrice.',
    bodyMd: md`
#### Quadro Operativo a Due Passate (Two-Pass Execution)
Per evitare di esaurire il tempo sui quesiti matematici complessi, applicare una rigorosa metodologia a due passate:

| Fase della Passata | Azione Obiettivo | Allocazione Temporale |
| :--- | :--- | :--- |
| **Passata 1: Triage** | Risolvere tutti i quesiti rapidi a richiamo diretto e calcolo immediato | Primo 60% del tempo di sezione |
| **Passata 2: Risoluzione** | Affrontare i problemi logici e algebrici a più passaggi contrassegnati | Restante 40% del tempo di sezione |

#### Vincoli di Calcolo Mentale
- **Divieto di Calcolatrice (No Calculator Policy)**: Tutte le operazioni aritmetiche, le riduzioni di frazioni e i calcoli percentuali devono essere eseguiti a mano.
- **Esercizi di Approssimazione**: Allenarsi ad arrotondare i numeri a 2 cifre significative per stimare istantaneamente rapporti e radici quadrate.
    `,
    keyBoxMd: md`
#### Regola di Decisione
Se un quesito richiede più di 90 secondi nella Passata 1, inserisci una stima ragionata, contrassegnalo e prosegui immediatamente per proteggere la resa complessiva della sezione.
    `,
    notesMd: md`
#### Note di Studio del Docente
I candidati non riescono a completare la sezione di Matematica non per carenze teoriche, ma perché spendono 4 minuti su una singola semplificazione algebrica. Imporre soglie rigorose di 90 secondi durante le simulazioni d'esame.
    `
  },
  {
    page: 6,
    slug: 'cents-slide-06-proctoring-rules',
    unitSlug: 'getting-started',
    lessonSlug: 'penalty-pacing-and-section-locks',
    title: 'Protocolli di Sorveglianza Webex: CEnT@UNI vs CEnT@HOME',
    subtitle: 'Padroneggia i requisiti di configurazione tecnica, l\'angolazione a 45 gradi del dispositivo mobile e le cause di squalifica immediata.',
    bodyMd: md`
#### Confronto tra Ambienti di Sorveglianza (Proctoring)
- **CEnT@UNI (In Presenza)**: Somministrato in laboratori informatici universitari protetti, con postazioni bloccate e sorveglianti in aula.
- **CEnT@HOME (Da Remoto via Webex)**: Richiede un rigoroso monitoraggio a distanza tramite Webex con configurazione a doppia telecamera.

#### Requisiti di Setup e Motivi di Esclusione
- **Angolazione della Telecamera**: Il dispositivo mobile secondario deve essere posizionato a un angolo di 45 gradi alle spalle del candidato, inquadrando entrambe le mani, il piano di lavoro e lo schermo del computer.
- **Fogli per Appunti (Scratch Paper)**: Sono ammessi esclusivamente fogli bianchi approvati dai sorveglianti, da mostrare alla telecamera prima e dopo la prova.
- **Infrazioni da Squalifica**: Distogliere lo sguardo dallo schermo per periodi prolungati, indossare cuffie o tenere appunti non autorizzati comporta l'annullamento immediato dell'esame.
    `,
    keyBoxMd: md`
#### Regola Fondamentale
Qualsiasi violazione dell'inquadratura a 45 gradi o il rilevamento di finestre browser secondarie comporta la squalifica immediata senza possibilità di ricorso.
    `,
    notesMd: md`
#### Note di Studio del Docente
Le squalifiche tecniche incidono per una quota rilevante delle prove da remoto annullate. I candidati devono testare l'esatta disposizione fisica della scrivania, l'illuminazione e il posizionamento del caricabatterie del telefono 48 ore prima del giorno d'esame.
    `
  },
  {
    page: 7,
    slug: 'cents-slide-07-reading-blueprint',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'explicit-claims-and-abstraction',
    title: 'Struttura della Sezione Comprensione della Lettura (CEFR B2)',
    subtitle: 'Affronta il modulo di lettura da 10 quesiti in 30 minuti padroneggiando saggi giornalistici ed estratti letterari.',
    bodyMd: md`
#### Parametri Strutturali del Modulo
- **Finestra Temporale**: 30 minuti per 10 quesiti basati su brani.
- **Generi Testuali**: Saggi accademici, articoli d'opinione giornalistici, saggi di critica culturale e prosa letteraria del XX secolo.
- **Distribuzione dei Quesiti**: Combinazione di individuazione di dettagli espliciti, intento implicito dell'autore, funzione strutturale e lessico nel contesto.

#### Approccio Strategico al Brano
1. **Prima Passata (3 min)**: Scorrere rapidamente titoli, paragrafi introduttivi e frasi conclusive per cogliere la macro-tesi.
2. **Seconda Passata (2 min)**: Leggere i quesiti prima di analizzare nel dettaglio righe specifiche del testo.
3. **Esecuzione (25 min)**: Collegare le richieste dei quesiti ai paragrafi del testo mediante parole chiave di localizzazione.
    `,
    keyBoxMd: md`
#### Regola di Decisione
Non leggere mai l'intero brano denso parola per parola alla prima passata; leggi con intento attivo guidato dalle tracce dei quesiti.
    `,
    notesMd: md`
#### Note di Studio del Docente
I quesiti di Reading del CISIA valutano la capacità di sintesi sotto forte pressione temporale (3 minuti per quesito incluso il tempo di lettura). Allenare gli studenti a individuare i connettivi di transizione (*however*, *consequently*, *conversely*) come indicatori strutturali del discorso.
    `
  },
  {
    page: 8,
    slug: 'cents-slide-08-thesis-vs-illustration',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'explicit-claims-and-abstraction',
    title: 'Distinguere la Tesi Principale dall\'Illustrazione di Supporto',
    subtitle: 'Separa le asserzioni argomentative centrali dagli esempi aneddotici e individua i distrattori per estensione indebita (scope-creep).',
    bodyMd: md`
#### Anatomia Argomentativa
Riconoscere come gli autori articolano le argomentazioni evita di cadere nelle trappole più comuni dei distrattori:

| Elemento Strutturale | Funzione nel Testo | Trappola del Distrattore |
| :--- | :--- | :--- |
| **Tesi Principale (Main Thesis)** | Affermazione centrale portante difesa dall'autore | Scambiare una premessa di supporto secondaria per la conclusione principale |
| **Illustrazione di Supporto** | Aneddoto, dato storico o caso di studio | Generalizzare un esempio specifico elevandolo a legge universale |
| **Controargomentazione** | Concessione a un punto di vista opposto | Interpretare la citazione di un critico da parte dell'autore come condivisione |

#### Rilevamento dello Scope-Creep (Estensione Indebita)
I distrattori introducono frequentemente estrapolazioni estreme che risultano plausibili nel mondo reale ma totalmente prive di supporto testuale.
    `,
    keyBoxMd: md`
#### Tranello d'Esame
Scegliere un'opzione di risposta che enuncia un fatto vero nel mondo reale ma che non è mai stato esplicitamente sostenuto né implicato dall'autore del brano.
    `,
    notesMd: md`
#### Note di Studio del Docente
Durante la correzione delle simulazioni, chiedere agli studenti di sottolineare nel brano l'esatta frase che giustifica la loro scelta. Se nessuna frase ancora l'opzione al testo, si tratta di un distrattore a prescindere da quanto appaia logico.
    `
  },
  {
    page: 9,
    slug: 'cents-slide-09-quantifier-audit',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'explicit-claims-and-abstraction',
    title: 'Verifica dei Quantificatori nelle Opzioni di Lettura',
    subtitle: 'Analizza i modificatori assoluti (*always*, *exclusively*, *primarily*) rispetto ai qualificatori testuali sfumati (*often*, *some*, *tends to*).',
    bodyMd: md`
#### Il Peso dei Modificatori
Gli estensori dei quesiti CISIA inseriscono spesso quantificatori assoluti nelle opzioni errate per renderle falsificabili.

| Classe di Modificatori | Esempi | Trattamento Valutativo |
| :--- | :--- | :--- |
| **Modificatori Assoluti** | *always*, *never*, *all*, *none*, *exclusively* | Altamente sospetti; richiedono una prova universale esplicita nel testo |
| **Modificatori Condizionali** | *generally*, *often*, *frequently*, *tends to* | Probabilità moderata; coerente con la cautela della prosa accademica |
| **Modificatori Restrittivi** | *primarily*, *mostly*, *largely* | Verificare le proporzioni relative effettivamente descritte nel brano |

#### Regola di Verifica
Se un brano afferma che "molti studi scientifici suggeriscono", un'opzione che sostiene che "tutti gli scienziati concordano" è categoricamente falsa.
    `,
    keyBoxMd: md`
#### Regola Fondamentale
Considera i termini assoluti (*always*, *never*, *all*) nelle opzioni di risposta come campanelli d'allarme, a meno che il brano originale non impieghi gli stessi identici termini assoluti.
    `,
    notesMd: md`
#### Note di Studio del Docente
La scrittura accademica nei brani CISIA è intenzionalmente sfumata. Gli autori formulano raramente affermazioni universali perentorie. Individuare un termine assoluto non supportato consente l'eliminazione istantanea di un'opzione in meno di 10 secondi.
    `
  },
  {
    page: 10,
    slug: 'cents-slide-10-textual-inference',
    unitSlug: 'reading-and-comprehension',
    lessonSlug: 'inference-and-implicit-meaning',
    title: 'Inferenza Testuale Necessaria vs Speculazione Plausibile',
    subtitle: 'Distingui le deduzioni testuali logicamente inevitabili dalle speculazioni realistiche ma non dimostrate dal brano.',
    bodyMd: md`
#### Meccanica dell'Inferenza
Un'inferenza è una conclusione logica derivata rigorosamente dalle premesse stabilite nel testo senza ricorrere ad assunzioni esterne.

$$\text{Text Premise } (A) \implies \text{Inference } (B)$$

#### Matrice di Confronto: Inferenze Valide vs Non Valide

| Dimensione | Inferenza Testuale Necessaria | Speculazione Plausibile nel Mondo Reale |
| :--- | :--- | :--- |
| **Derivazione** | Derivata esclusivamente dai fatti dichiarati nel testo | Richiede conoscenze generali esterne o convinzioni personali |
| **Certezza** | Logicamente ineludibile dato quanto affermato nel brano | Probabile nella realtà, ma indimostrabile sulla base del testo |
| **Esito CISIA** | Opzione Corretta | Trappola del Distrattore |

#### Esempio Svolto
Se un testo osserva che "le emissioni industriali di carbonio hanno raggiunto il picco nel 2018 e sono diminuite costantemente in seguito grazie a ordinanze municipali più restrittive", un'inferenza valida è che tali ordinanze abbiano inciso sulle emissioni di carbonio. Una speculazione plausibile — come "i sussidi alle energie rinnovabili hanno causato questo calo" — è errata perché i sussidi non vengono mai menzionati.
    `,
    keyBoxMd: md`
#### Regola di Decisione
L'inferenza corretta deve essere supportata al 100% dal solo testo. Se occorrono conoscenze esterne per giustificare un'opzione, si tratta di un distrattore.
    `,
    notesMd: md`
#### Note di Studio del Docente
Questa è la singola competenza più discriminante valutata nella sezione di comprensione della lettura. Abituare i candidati a chiedersi: "Il testo impone questa conclusione, oppure si limita a renderla compatibile come una tra molte ipotesi possibili?"
    `
  }
];
