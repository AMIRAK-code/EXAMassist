import { md, type CourseSlide } from '../../../../types';

export const slidesPart4It: CourseSlide[] = [
  {
    page: 31,
    slug: 'cents-slide-31-propositional-connectives',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'propositional-logic-quantifiers-and-sets',
    title: 'Connettivi Proposizionali e Regole di Traduzione Condizionale',
    subtitle: 'Padroneggiare le tavole di verità, l\'equivalenza logica e la traduzione di connettivi verbali complessi come "solo se" (only if) e "a meno che" (unless).',
    bodyMd: md`#### Connettivi Proposizionali Fondamentali
La logica booleana costituisce la base del ragionamento analitico nel test CEnT-S. Comprendere la direzione dell'implicazione e la distribuzione della negazione evita costosi errori di traduzione.

#### Regole di Traduzione per Quantificatori Verbali
- **A solo se B (A only if B)**: Si traduce direttamente in $A \implies B$. Il termine $A$ è sufficiente, mentre $B$ è necessario.
- **A meno che (Unless)**: Corrisponde alla negazione della condizione, ovvero $\neg A \implies B$, che equivale a $A \lor B$.
- **Ogni volta che / Se (Whenever / If)**: Stabilisce una rigida sufficienza: l'antecedente implica il conseguente senza eccezioni.

| Connettivo | Simbolo | Condizione di Verità | Trappola Comune |
| :--- | :--- | :--- | :--- |
| Congiunzione | $A \land B$ | Vero solo se entrambi i componenti sono veri | Confusione con la disgiunzione inclusiva |
| Implicazione | $A \implies B$ | Falso solo quando $A$ è vero e $B$ è falso | Assumere che valga il converso $B \implies A$ |
| Bicondizionale | $A \iff B$ | Vero quando entrambi condividono lo stesso valore di verità | Sottovalutare l'esclusività reciproca |`,
    keyBoxMd: md`L'enunciato condizionale $A \implies B$ è logicamente equivalente al suo contropositivo (contrapositive) $\neg B \implies \neg A$. Non va mai confuso con l'inverso $\neg A \implies \neg B$.`,
    notesMd: md`I quesiti in stile CISIA mescolano frequentemente l'ordine delle condizioni nei problemi verbali. Isolare sempre l'espressione *solo se* (*only if*) e collocare la clausola seguente sul lato destro della freccia d'implicazione prima di valutare la validità.`
  },
  {
    page: 32,
    slug: 'cents-slide-32-necessary-sufficient-conditions',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'propositional-logic-quantifiers-and-sets',
    title: 'Condizioni Necessarie e Sufficienti e Fallacie Logiche',
    subtitle: 'Distinguere la causa dal requisito, validare i contropositivi ed evitare le fallacie di conversione (converse) e inversione (inverse).',
    bodyMd: md`#### Anatomia delle Affermazioni Condizionali
Una condizione sufficiente (sufficient condition) garantisce un risultato, mentre una condizione necessaria (necessary condition) è obbligatoria affinché il risultato si verifichi. Confonderle rappresenta una tipica trappola d'esame.

#### Matrice di Validità Logica
- **Modus Ponens**: Dati $A \implies B$ e $A$, si conclude validamente $B$.
- **Modus Tollens**: Dati $A \implies B$ e $\neg B$, si conclude validamente $\neg A$.
- **Fallacia del Converso (Converse Fallacy)**: Dati $A \implies B$ e $B$, dedurre erroneamente $A$.
- **Fallacia dell'Inverso (Inverse Fallacy)**: Dati $A \implies B$ e $\neg A$, dedurre erroneamente $\neg B$.

| Forma Argomentativa | Struttura Simbolica | Stato di Validità |
| :--- | :--- | :--- |
| Affermazione del Conseguente | $(A \implies B) \land B \vdash A$ | Non valida (Fallacia) |
| Negazione dell'Antecedente | $(A \implies B) \land \neg A \vdash \neg B$ | Non valida (Fallacia) |
| Contrapposizione | $(A \implies B) \vdash (\neg B \implies \neg A)$ | Trasformazione Valida |`,
    keyBoxMd: md`Per verificare se una condizione è necessaria, domandarsi: "Il risultato può verificarsi senza questa condizione?" In caso negativo, la condizione è strettamente necessaria.`,
    notesMd: md`Gli autori dei test costruiscono argomenti complessi a più clausole in cui gli studenti accettano l'affermazione del conseguente perché i termini suonano plausibili insieme. Scrivere sempre formalmente le frecce d'implicazione per verificarne la validità.`
  },
  {
    page: 33,
    slug: 'cents-slide-33-quantifiers-and-negation',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'propositional-logic-quantifiers-and-sets',
    title: 'Quantificatori e Regole di Negazione Logica',
    subtitle: 'Padroneggiare la quantificazione universale ed esistenziale, le leggi di De Morgan per i quantificatori e la gestione dello scope (ambito).',
    bodyMd: md`#### Enunciati Universali ed Esistenziali
I quantificatori specificano l'ambito di validità di un dominio. I quantificatori universali ($\forall$) asseriscono proprietà per tutti gli elementi, mentre quelli esistenziali ($\exists$) garantiscono l'esistenza di almeno un elemento.

#### Regole di Trasformazione della Negazione
- **Negazione dell'Universale**: $\neg (\forall x, P(x)) \equiv \exists x, \neg P(x)$ ("Non tutti sono" equivale a "almeno uno non è").
- **Negazione dell'Esistenziale**: $\neg (\exists x, P(x)) \equiv \forall x, \neg P(x)$ ("Non esiste alcun" equivale a "tutti non sono").
- **Sensibilità all'Ordine**: $\forall x \exists y, R(x,y)$ è differente da $\exists y \forall x, R(x,y)$.

| Enunciato Iniziale | Negazione Logica Corretta | Errore Comune dello Studente |
| :--- | :--- | :--- |
| Tutti i cigni sono bianchi | Almeno un cigno non è bianco | Dire "Nessun cigno è bianco" |
| Alcuni studenti hanno superato | Ogni studente non ha superato | Dire "Alcuni studenti non hanno superato" |
| Nessun metallo galleggia | Almeno un metallo galleggia | Dire "Tutti i metalli affondano" |`,
    keyBoxMd: md`La negazione di un'affermazione universale non è mai un'altra affermazione universale; è sempre un'asserzione esistenziale della proprietà esattamente opposta.`,
    notesMd: md`I quesiti in stile CISIA verificano lo scope dei quantificatori in testi verbali articolati. Scomporre le frasi sostituendo i sostantivi astratti con insiemi matematici semplici prima di applicare le regole formali di negazione.`
  },
  {
    page: 34,
    slug: 'cents-slide-34-inclusion-exclusion',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'propositional-logic-quantifiers-and-sets',
    title: 'Teoria degli Insiemi e Principi di Inclusione-Esclusione',
    subtitle: 'Calcolo delle cardinalità per due e tre insiemi sovrapposti, complementi ed estremi di intersezione.',
    bodyMd: md`#### Principio di Inclusione-Esclusione
Nel combinare insiemi, sommare le singole cardinalità conta gli elementi dell'intersezione due volte. Il principio di inclusione-esclusione (Inclusion-Exclusion) corregge questa sovrapposizione con precisione.

#### Formule per Due e Tre Insiemi
- **Due Insiemi**: $|A \cup B| = |A| + |B| - |A \cap B|$
- **Tre Insiemi**: $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$
- **Intersezione Minima**: Per due insiemi in cui $|A| + |B| > \text{Totale}$, la sovrapposizione minima è $(|A| + |B|) - \text{Totale}$.

| Insieme di Parametri | Regola di Calcolo | Applicazione d'Esame |
| :--- | :--- | :--- |
| Unione Massima | $\min(|A| + |B|, \text{Totale})$ | Limite superiore per gruppi combinati |
| Intersezione Minima | $\max(0, |A| + |B| - \text{Totale})$ | Trovare membri simultanei garantiti |
| Differenza Simmetrica | $|A \cup B| - |A \cap B|$ | Elementi appartenenti a un solo insieme |`,
    keyBoxMd: md`Per tre insiemi, ricordarsi di sommare nuovamente la tripla intersezione $|A \cap B \cap C|$ dopo aver sottratto tutte le intersezioni a coppie.`,
    notesMd: md`I quesiti d'esame richiedono spesso il numero minimo di studenti che superano sia fisica che matematica. Utilizzare la formula $\max(0, \text{Superati}_P + \text{Superati}_M - \text{Totale})$ per soluzioni rapide in 30 secondi.`
  },
  {
    page: 35,
    slug: 'cents-slide-35-multi-column-table-audits',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'tables-charts-and-multi-variable-data',
    title: 'Analisi di Tabelle Multicolonna e Calcolo dei Tassi',
    subtitle: 'Navigazione in tabelle di dati complesse, distinzione tra totali assoluti e tassi relativi (relative rates), e individuazione di discrepanze nelle unità di misura.',
    bodyMd: md`#### Analisi di Tabelle Strutturate
Le sezioni di interpretazione dei dati del CEnT-S verificano il rapido incrocio tra righe e colonne. Evitare di calcolare i totali completi delle tabelle; calcolare solo i rapporti richiesti.

#### Procedure Chiave di Controllo
- **Verifica delle Unità**: Confermare se i valori sono espressi in unità grezze, migliaia o quote percentuali.
- **Isolamento del Denominatore**: Assicurarsi che il calcolo dei tassi divida per il subtotale di categoria corretto anziché per il totale generale.
- **Media Ponderata (Weighted Averaging)**: Ricordare che i tassi medi non possono essere mediati direttamente a meno che i pesi dei gruppi non siano uguali.

| Dimensione di Analisi | Errore Comune | Regola Analitica Corretta |
| :--- | :--- | :--- |
| Tasso vs Valore Assoluto | Confrontare numeri grezzi quando le dimensioni dei gruppi differiscono | Calcolare rapporti pro capite o percentuali |
| Dati Mancanti | Assumere che una cella vuota equivalga a zero | Controllare le note a piè di pagina per dati omessi o aggregati |
| Somme tra Righe | Sommare direttamente le colonne percentuali | Ponderare per la popolazione di base prima di aggregare |`,
    keyBoxMd: md`Nel confrontare rapporti tra righe di una tabella, moltiplicare in croce le frazioni ($\frac{a}{b}$ rispetto a $\frac{c}{d}$) per evitare la lenta divisione decimale sotto pressione temporale.`,
    notesMd: md`Gli autori dei test inseriscono colonne distrattrici contenenti somme intermedie. Ignorare le colonne non necessarie e concentrarsi rigorosamente sulle due variabili richieste dal testo del quesito.`
  },
  {
    page: 36,
    slug: 'cents-slide-36-relative-percentage-change',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'tables-charts-and-multi-variable-data',
    title: 'Variazione Percentuale Relativa e Differenza in Punti Percentuali',
    subtitle: md`Padroneggiare i numeri indice ($Base = 100$), la composizione delle variazioni percentuali e le trappole linguistiche nei rapporti sui dati.`,
    bodyMd: md`#### Differenziazione delle Metriche Percentuali
Confondere le variazioni in punti percentuali (percentage points) con le variazioni percentuali relative è una causa principale di perdita di punti nel ragionamento quantitativo.

#### Formule Fondamentali e Numeri Indice
- **Variazione Relativa**: $\frac{\text{Nuovo} - \text{Vecchio}}{\text{Vecchio}} \times 100\%$
- **Punti Percentuali**: Sottrazione assoluta tra due valori percentuali ($15\% - 10\% = 5$ punti percentuali).
- **Numeri Indice (Index Numbers)**: Fissando l'anno di riferimento $t_0 = 100$, i valori successivi sono calcolati come $\frac{V_t}{V_0} \times 100$.

| Tipo di Metrica | Definizione Matematica | Esempio di Interpretazione |
| :--- | :--- | :--- |
| Crescita Relativa | $\Delta\% = \frac{V_2 - V_1}{V_1}$ | Da 50 a 60 rappresenta un incremento del $20\%$ |
| Differenza in Punti | $\Delta_{pp} = P_2 - P_1$ | Da $10\%$ a $15\%$ corrisponde a $5$ punti ($50\%$ relativo) |
| Fattore Moltiplicativo | $F = 1 + \frac{p}{100}$ | Gli incrementi successivi moltiplicano i fattori |`,
    keyBoxMd: md`Un aumento dal $10\%$ al $20\%$ è un incremento relativo del $100\%$ ma una differenza di soli $10$ punti percentuali. Leggere attentamente i quesiti.`,
    notesMd: md`I quesiti presentano spesso tabelle di prezzi pluriennali scaglionate. Quando un prezzo aumenta del $20\%$ e poi diminuisce del $20\%$, la variazione netta è $(1.20 \times 0.80 = 0.96)$, che rappresenta una diminuzione netta del $4\%$, non zero.`
  },
  {
    page: 37,
    slug: 'cents-slide-37-reading-charts-rapidly',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'tables-charts-and-multi-variable-data',
    title: 'Estrazione Rapida di Dati Visivi: Istogrammi e Barre Impilate',
    subtitle: 'Stimare rapidamente valori da distribuzioni grafiche, frequenze cumulate e segmenti proporzionali nei grafici a torta (pie charts).',
    bodyMd: md`#### Strategie di Interpretazione Grafica
I grafici visivi nel CEnT-S sono disegnati in scala ma richiedono una lettura precisa delle intercette sugli assi, dei raggruppamenti di legenda e dei totali cumulativi.

#### Protocollo di Controllo Visivo
- **Scalatura degli Assi**: Verificare se gli assi partono da zero o sono troncati per amplificare le differenze visive.
- **Segmenti di Barre Impilate (Stacked Bars)**: Per trovare il valore di un segmento, sottrarre il confine cumulativo inferiore dal confine superiore anziché stimare ad occhio l'altezza.
- **Quote di Diagrammi a Torta**: Moltiplicare la quota percentuale per la popolazione totale; non confrontare mai direttamente le aree dei settori circolari se i raggi differiscono.

| Tipo di Grafico | Principale Rischio Analitico | Tattica di Mitigazione |
| :--- | :--- | :--- |
| Istogramma Troncato | Esagerare le differenze relative | Leggere le etichette numeriche esatte sopra le barre |
| Barra Impilata | Fraintendere la dimensione del segmento intermedio | Sottrarre sempre le linee di base cumulative |
| Grafico a Linee a Doppio Asse | Confondere le scale dell'asse sinistro e destro | Seguire attentamente le linee della griglia sull'asse corretto |`,
    keyBoxMd: md`Nella lettura di grafici a barre impilate, misurare sempre l'altezza del segmento dalla sua linea di base inferiore immediata, mai dall'asse orizzontale x=0.`,
    notesMd: md`I progettisti dei test inseriscono opzioni distrattrici che corrispondono all'altezza non aggiustata di un componente della barra impilata. Verificare sempre la sottrazione rispetto alla scala degli assi.`
  },
  {
    page: 38,
    slug: 'cents-slide-38-combined-work-pipe-rates',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'rates-proportions-and-algebraic-modelling',
    title: 'Tassi di Lavoro Combinato e Velocità Medie Armoniche',
    subtitle: 'Risolvere tassi di attività collaborative, equazioni di drenaggio di tubi e trappole di velocità media senza algebra laboriosa.',
    bodyMd: md`#### Principio del Reciproco dei Tassi
Quando gli operatori lavorano insieme, i loro tassi si sommano: $R_{\text{totale}} = R_1 + R_2$. Per il tempo di completamento, utilizzare i reciproci: $\frac{1}{T_{\text{totale}}} = \frac{1}{T_1} + \frac{1}{T_2}$.

#### Modelli Algebrici Fondamentali
- **Due Lavoratori**: $T_{\text{totale}} = \frac{T_1 \times T_2}{T_1 + T_2}$
- **Velocità di Andata e Ritorno (Round-Trip Speed)**: La velocità media per distanze uguali alle velocità $v_1$ e $v_2$ è la media armonica (harmonic mean): $v_{\text{media}} = \frac{2v_1 v_2}{v_1 + v_2}$.
- **Equazione di Sorpasso**: Differenza di distanza divisa per la velocità relativa $(v_1 - v_2)$.

| Tipo di Problema | Formula Standard | Scorciatoia d'Esame |
| :--- | :--- | :--- |
| Lavoro Collaborativo | $\frac{1}{t_1} + \frac{1}{t_2} = \frac{1}{t}$ | Prodotto fratto somma per due operatori |
| Velocità di Andata e Ritorno | $\frac{2d}{d/v_1 + d/v_2}$ | Media armonica (indipendente dalla distanza $d$) |
| Riempimento / Svuotamento Vasca | $\frac{1}{T_{\text{in}}} - \frac{1}{T_{\text{out}}} = \frac{1}{T}$ | Sottrarre il tasso di scarico dal tasso di afflusso |`,
    keyBoxMd: md`La velocità media di un viaggio di andata e ritorno dipende unicamente dalla media armonica delle due velocità, indipendentemente dalla distanza totale percorsa o dal tempo impiegato.`,
    notesMd: md`Gli studenti fanno frequentemente la media tra $60 \text{ km/h}$ e $40 \text{ km/h}$ ottenendo $50$. La corretta media armonica è $\frac{2(60)(40)}{60+40} = 48 \text{ km/h}$. Memorizzare questa classica trappola.`
  },
  {
    page: 39,
    slug: 'cents-slide-39-mixture-and-dilution',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'rates-proportions-and-algebraic-modelling',
    title: 'Miscele, Diluizioni e Regola di Alligazione della Media Ponderata',
    subtitle: 'Padroneggiare le equazioni di bilancio di concentrazione e la scorciatoia visiva di alligazione incrociata (cross-alligation) per problemi rapidi su leghe e soluzioni.',
    bodyMd: md`#### Bilancio della Media Ponderata
La combinazione di due soluzioni di concentrazione $c_1$ e $c_2$ con masse $m_1$ e $m_2$ produce una concentrazione finale $C_{\text{mix}} = \frac{m_1 c_1 + m_2 c_2}{m_1 + m_2}$.

#### La Scorciatoia dell'Incrocio di Alligazione
Per trovare il rapporto di massa $m_1 : m_2$ necessario per ottenere la concentrazione obiettivo $C_{\text{target}}$:
- Collocare la concentrazione inferiore $c_1$ in alto a sinistra, la superiore $c_2$ in basso a sinistra e l'obiettivo $C_{\text{target}}$ al centro.
- Sottrarre in diagonale: il rapporto superiore è $|c_2 - C_{\text{target}}|$, il rapporto inferiore è $|c_1 - C_{\text{target}}|$.

| Componente | Concentrazione / Valore | Peso di Alligazione |
| :--- | :--- | :--- |
| Soluzione A | $c_1$ ($<$ Obiettivo) | $c_2 - C_{\text{target}}$ |
| Miscela Obiettivo | $C_{\text{target}}$ | Riferimento centrale |
| Soluzione B | $c_2$ ($>$ Obiettivo) | $C_{\text{target}} - c_1$ |`,
    keyBoxMd: md`La regola dell'alligazione incrociata stabilisce che il rapporto delle masse è inversamente proporzionale alle distanze tra le concentrazioni individuali e la concentrazione obiettivo.`,
    notesMd: md`I quesiti quantitativi verificano spesso l'alligazione con diluizioni di acidi o miscelazione di leghe. Impostare la sottrazione incrociata richiede meno di 30 secondi ed evita pesanti sistemi di equazioni simultanee.`
  },
  {
    page: 40,
    slug: 'cents-slide-40-constraints-and-pigeonhole',
    unitSlug: 'reasoning-on-texts-and-data',
    lessonSlug: 'rates-proportions-and-algebraic-modelling',
    title: 'Vincoli Verbali, Tariffe e Limiti del Principio dei Cassetti',
    subtitle: 'Tradurre rapidamente vincoli di pianificazione complessi, strutture tariffarie a scaglioni e limiti combinatori nello scenario peggiore (worst-case).',
    bodyMd: md`#### Modellazione dei Vincoli e Tariffe
I problemi di logica verbale celano spesso sistemi di disequazioni lineari o funzioni a gradini a tratti (es. tariffe delle utenze, tariffe di parcheggio).

#### Principio Fondamentale: Principio dei Cassetti (Pigeonhole Principle)
- **Forma Base**: Se $n$ oggetti sono collocati in $k$ contenitori e $n > k$, almeno un contenitore contiene più di un oggetto.
- **Forma Generalizzata**: Se $n$ oggetti sono collocati in $k$ contenitori, almeno un contenitore contiene almeno $\lceil n/k \rceil$ oggetti.
- **Tariffe a Scaglioni (Tiered Tariffs)**: Calcolare i costi per blocco in modo incrementale; non applicare mai una tariffa marginale superiore in modo retroattivo ai blocchi inferiori se non diversamente specificato.

| Principio Logico | Regola Matematica | Scenario d'Esame |
| :--- | :--- | :--- |
| Minimo dei Cassetti | $\lfloor (n-1)/k \rfloor + 1$ | Calzini abbinati o punteggi di test garantiti |
| Tariffa a Tratti | $C = \sum \text{Tasso}_i \times \Delta\text{Volume}_i$ | Fatturazione a scaglioni di elettricità o taxi |
| Limiti Lineari | $A x + B y \le \text{BudgetMassimo}$ | Ottimizzazione dell'allocazione delle risorse sotto vincoli |`,
    keyBoxMd: md`Nella risoluzione di problemi nel caso peggiore con il principio dei cassetti, assumere sempre la massima maldistribuzione possibile prima che si verifichi la sovrapposizione garantita.`,
    notesMd: md`I quesiti che chiedono il numero minimo di estrazioni per garantire un paio di scarpe si basano interamente sul principio dei cassetti. Aggiungere uno al numero di categorie per assicurarsi la certezza.`
  }
];
