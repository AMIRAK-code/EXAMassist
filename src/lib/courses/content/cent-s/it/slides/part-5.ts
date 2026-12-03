import { md, type CourseSlide } from '../../../../types';

export const slidesPart5It: CourseSlide[] = [
  {
    page: 41,
    slug: 'cents-slide-41-water-carbs-lipids',
    unitSlug: 'biology',
    lessonSlug: 'biological-molecules-water-and-enzymes',
    title: 'Acqua, Carboidrati e Lipidi nei Sistemi Cellulari',
    subtitle: 'Padroneggiare le strutture molecolari, i legami glicosidici e l\'energetica di condensazione per la biologia del CISIA CEnT-S.',
    bodyMd: md`#### Architettura e Proprietà Molecolari
- **Polarità dell'Acqua (Water Polarity)**: I legami a idrogeno conferiscono un elevato calore specifico, coesione e proprietà di solvente universale.
- **Carboidrati (Carbohydrates)**: I monosaccaridi polimerizzano tramite legami glicosidici. I legami $\alpha$-1,4 formano amido e glicogeno elicoidali; i legami $\beta$-1,4 formano fibrille lineari di cellulosa.
- **Lipidi e Condensazione (Lipids & Condensation)**: I trigliceridi combinano 1 molecola di glicerolo con 3 acidi grassi attraverso 3 reazioni di condensazione, liberando 3 molecole di $H_2O$.

| Macromolecola | Monomero Principale | Tipo di Legame Chiave | Ruolo Biologico |
| :--- | :--- | :--- | :--- |
| Carboidrato | Monosaccaride | Glicosidico ($\alpha$ o $\beta$) | Riserva energetica e struttura |
| Lipide | Acido grasso + Glicerolo | Legame estere (ester linkage) | Doppi strati di membrana e riserva |
| Proteina | Amminoacido | Legame peptidico (peptide bond) | Catalisi e segnalazione |
| Acido Nucleico | Nucleotide | Legame fosfodiesterico | Informazione genetica |`,
    keyBoxMd: md`**Trappola d'Esame CISIA**: La cellulosa non può essere digerita dall'uomo perché i nostri enzimi sono privi del sito catalitico specifico per idrolizzare i legami glicosidici $\beta$-1,4 (scindiamo soltanto i legami $\alpha$-1,4 dell'amido).`,
    notesMd: md`Il CISIA verifica direttamente le proprietà dell'acqua e la stechiometria di condensazione senza calcolatrice. Per contare le molecole d'acqua liberate: la formazione di un polimero di $n$ monomeri comporta il rilascio di $n-1$ molecole di $H_2O$. Per un trigliceride (1 glicerolo + 3 acidi grassi), esattamente 3 reazioni di condensazione liberano 3 molecole di $H_2O$.`
  },
  {
    page: 42,
    slug: 'cents-slide-42-proteins-enzymes-dna-atp',
    unitSlug: 'biology',
    lessonSlug: 'biological-molecules-water-and-enzymes',
    title: 'Proteine, Cinetica Enzimatica, DNA e ATP Cellulare',
    subtitle: 'Analisi dei livelli conformazionali delle proteine, inibizione competitiva e non competitiva e regole di appaiamento delle basi negli acidi nucleici.',
    bodyMd: md`#### Ripiegamento Proteico e Catalisi Enzimatica
- **Struttura delle Proteine**: Primaria (sequenza peptidica), Secondaria ($\alpha$-elica e foglietto $\beta$ stabilizzati da legami a idrogeno), Terziaria (ponti disolfuro tra gruppi R, interazioni idrofobiche), Quaternaria (assemblaggio multi-subunità).
- **Inibizione Enzimatica (Enzyme Inhibition)**: Gli inibitori competitivi si legano al sito attivo (active site), aumentando $K_m$ con $V_{\mathrm{max}}$ invariata; i non competitivi si legano al sito allosterico (allosteric site), riducendo $V_{\mathrm{max}}$ con $K_m$ invariata.
- **Acidi Nucleici e ATP**: La regola di Chargaff stabilisce che $A = T$ e $G = C$ nel DNA a doppio filamento. L'ATP immagazzina energia chimica nei legami fosfoanidridici ad alta energia tra i gruppi fosfato.

| Tipo di Inibizione | Sito di Legame | Effetto su $K_m$ | Effetto su $V_{\mathrm{max}}$ |
| :--- | :--- | :--- | :--- |
| Competitiva (Competitive) | Sito Attivo | Aumenta | Invariata |
| Non Competitiva (Non-Competitive) | Sito Allosterico | Invariata | Diminuisce |`,
    keyBoxMd: md`**Formula e Regola Fondamentale**: La cinetica di saturazione enzimatica segue $v = \frac{V_{\mathrm{max}}[S]}{K_m + [S]}$. Un inibitore competitivo aumenta $K_m$, richiedendo una concentrazione di substrato più elevata per raggiungere la velocità semimassimale.`,
    notesMd: md`In 2 minuti senza calcolatrice, il CISIA verifica le regole di Chargaff: se un campione di DNA contiene il $22\%$ di adenina, deve contenere il $22\%$ di timina, lasciando il $56\%$ ripartito equamente tra guanina ($28\%$) e citosina ($28\%$). Ricorda che nell'RNA l'uracile sostituisce la timina.`
  },
  {
    page: 43,
    slug: 'cents-slide-43-cells-organelles-transport',
    unitSlug: 'biology',
    lessonSlug: 'cell-structure-membranes-and-bioenergetics',
    title: 'Architettura Cellulare, Organuli e Trasporto di Membrana',
    subtitle: 'Confronto tra compartimenti procariotici ed eucariotici, traffico nella via secretoria e meccanismi di trasporto passivo rispetto a quello attivo.',
    bodyMd: md`#### Compartimenti Eucariotici e Trasporto
- **Specializzazione degli Organuli**: Nucleo (conservazione e trascrizione del DNA), Reticolo Endoplasmatico Rugoso (sintesi proteica), Apparato di Golgi (modifica e smistamento), Lisosoma (degradazione acida), Mitocondri (sintesi di ATP).
- **Via Secretoria (Secretory Pathway)**: Il flusso proteico procede dal RE Rugoso $\to$ Vescicola di Trasporto $\to$ Golgi Cis $\to$ Golgi Trans $\to$ Vescicola Secretoria $\to$ Membrana Plasmatica.
- **Trasporto di Membrana**: Diffusione semplice (piccole molecole apolari), diffusione facilitata (canali e carrier), trasporto attivo (pompa primaria $Na^+\text{-}K^+$ ATPasi che sposta ioni contro gradiente).

| Meccanismo di Trasporto | Fonte Energetica ($\text{ATP}$) | Direzione | Esempio |
| :--- | :--- | :--- | :--- |
| Diffusione Semplice (Simple Diffusion) | Nessuna (Entropia) | Secondo gradiente | $O_2, CO_2$ |
| Diffusione Facilitata (Facilitated Diffusion) | Nessuna | Secondo gradiente | Glucosio tramite GLUT |
| Trasporto Attivo Primario (Primary Active) | Richiesta ($\text{ATP}$) | Contro gradiente | Pompa $Na^+\text{-}K^+$ |`,
    keyBoxMd: md`**Regola d'Esame CISIA**: Il trasporto attivo richiede energia metabolica diretta (ATP) per spostare soluti contro il loro gradiente elettrochimico, mentre l'osmosi e la diffusione facilitata sono processi rigorosamente passivi.`,
    notesMd: md`Il CISIA propone spesso quesiti su cellule animali immerse in soluzioni ipertoniche rispetto a soluzioni ipotoniche. In un mezzo ipertonico (hypertonic), l'acqua fuoriesce e la cellula si raggrinzisce (crenazione); in un mezzo ipotonico (hypotonic), l'acqua entra e le cellule animali vanno incontro a lisi, mentre quelle vegetali diventano turgide.`
  },
  {
    page: 44,
    slug: 'cents-slide-44-bioenergetics-glycolysis-krebs-photosynthesis',
    unitSlug: 'biology',
    lessonSlug: 'cell-structure-membranes-and-bioenergetics',
    title: 'Respirazione Cellulare, Fermentazione e Fotosintesi',
    subtitle: 'Tracciamento del flusso elettronico e delle rese di ATP tra glicolisi, ciclo di Krebs, fosforilazione ossidativa e fase luminosa.',
    bodyMd: md`#### Vie Metaboliche e Rese Energetiche
- **Glicolisi (Glycolysis)**: Avviene nel citoplasma; fornisce una resa netta di $2\text{ ATP}$ e $2\text{ NADH}$ per molecola di glucosio senza richiedere $O_2$.
- **Ciclo di Krebs e Catena di Trasporto (ETC)**: Matrice mitocondriale e membrana interna; la fosforilazione ossidativa genera circa $30\text{-}32\text{ ATP}$ per glucosio tramite chemiosmosi.
- **Fotosintesi (Photosynthesis)**: Le reazioni luce-dipendenti producono $ATP$ e $NADPH$ nei tilacoidi; il ciclo di Calvin fissa la $CO_2$ nello stroma grazie all'enzima $RuBisCO$.

| Via Metabolica | Sede Principale | Input Chiave | Prodotti Netti |
| :--- | :--- | :--- | :--- |
| Glicolisi | Citoplasma | Glucosio, $NAD^+$ | $2\text{ ATP}, 2\text{ NADH}, 2\text{ Piruvato}$ |
| Ciclo di Krebs | Matrice Mitocondriale | Acetil-CoA, $NAD^+, FAD$ | $CO_2, NADH, FADH_2, ATP$ |
| Ciclo di Calvin | Stroma del Cloroplasto | $CO_2, ATP, NADPH$ | G3P (Precursore del glucosio) |`,
    keyBoxMd: md`**Regola della Chemiosmosi (Chemiosmosis)**: La traslocazione di protoni ($H^+$) nello spazio intermembrana genera un gradiente elettrochimico. I protoni rifluiscono attraverso l'ATP sintasi guidando la fosforilazione dell'ADP in ATP.`,
    notesMd: md`Quando si valutano le rese complessive della respirazione aerobica al CISIA, ricorda che i procarioti ottengono leggermente più ATP (circa $32$) perché sono privi di mitocondri e non consumano energia per trasferire il NADH citoplasmatico attraverso le membrane mitocondriali.`
  },
  {
    page: 45,
    slug: 'cents-slide-45-cell-division-dna-replication-expression',
    unitSlug: 'biology',
    lessonSlug: 'cell-division-dna-and-mendelian-inheritance',
    title: 'Ciclo Cellulare, Meiosi, Replicazione e Sintesi Proteica',
    subtitle: 'Monitoraggio della ploidia e del numero di cromatidi tra mitosi e meiosi, insieme ai meccanismi di trascrizione e traduzione del DNA.',
    bodyMd: md`#### Continuità Genetica e Dogma Centrale
- **Dinamica del Ciclo Cellulare**: L'interfase ($G_1, S, G_2$) prepara la divisione. La fase S raddoppia il contenuto di DNA (da $2c$ a $4c$, mentre la ploidia resta $2n$).
- **Mitosi vs Meiosi**: La mitosi genera $2\text{ cellule somatiche diploidi}(\text{identiche}, 2n, 2c)$; la meiosi genera $4\text{ gameti aploidi}(\text{ricombinanti}, n, c)$.
- **Dogma Centrale**: Il DNA viene trascritto in mRNA nel nucleo dall'RNA polimerasi; l'mRNA viene tradotto in catene polipeptidiche sui ribosomi mediante gli anticodoni dei tRNA.

| Fase / Processo | Ploidia Cromosomica ($\text{n}$) | Contenuto di DNA ($\text{c}$) | Evento Chiave |
| :--- | :--- | :--- | :--- |
| Fase $G_1$ | $2n$ | $2c$ | Normale metabolismo cellulare |
| Fase $G_2$ | $2n$ | $4c$ | Punto di controllo post-replicativo |
| Post-Meiosi I | $n$ | $2c$ | Separazione dei cromosomi omologhi |
| Post-Meiosi II | $n$ | $c$ | Separazione dei cromatidi fratelli |`,
    keyBoxMd: md`**Trappola d'Esame CISIA**: La meiosi I è riduzionale (separa le coppie di omologhi, riducendo la ploidia da $2n$ a $n$), mentre la meiosi II è equazionale (separa i cromatidi fratelli, in modo analogo alla mitosi).`,
    notesMd: md`Per risolvere i quesiti sulla ploidia in meno di 2 minuti, ricorda: la ploidia ($n$) conta i corredi cromosomici distinti, mentre $c$ indica la massa totale di DNA o il numero di cromatidi. Dopo la fase S e prima dell'anafase I, una cellula umana possiede $46$ cromosomi ma $92$ cromatidi ($2n, 4c$).`
  },
  {
    page: 46,
    slug: 'cents-slide-46-mendelian-genetics-pedigrees-mutations',
    unitSlug: 'biology',
    lessonSlug: 'cell-division-dna-and-mendelian-inheritance',
    title: 'Ereditarietà Mendeliana, Codominanza, Alberi Genealogici e Mutazioni',
    subtitle: 'Risoluzione di incroci monoibridi e diibridi, gruppi sanguigni AB0, modelli di trasmissione legata all\'X e tipi di mutazioni genomiche.',
    bodyMd: md`#### Genetica della Trasmissione e Mutazioni
- **Rapporti Mendeliani**: L'incrocio monoibrido ($Aa \times Aa$) produce un rapporto fenotipico $3:1$ e genotipico $1:2:1$. L'incrocio diibrido produce $9:3:3:1$.
- **Gruppi Sanguigni AB0**: Gli alleli $I^A$ e $I^B$ sono codominanti (codominant); entrambi sono completamente dominanti su $i$. Il gruppo AB è $I^A I^B$, il gruppo 0 è $ii$.
- **Alberi Genealogici (Pedigrees) X-linked**: I maschi affetti trasmettono il carattere a tutte le figlie (portatrici) ma mai ai figli maschi. Le femmine manifestano caratteri recessivi legati all'X solo se omozigoti.

| Tipo di Incrocio | Genotipi Parentali | Rapporto Fenotipico della Progenie |
| :--- | :--- | :--- |
| Monoibrido (Monohybrid) | $Aa \times Aa$ | $3:1$ |
| Diibrido (Dihybrid) | $AaBb \times AaBb$ | $9:3:3:1$ |
| Reincrocio (Test Cross) | $Aa \times aa$ | $1:1$ |
| Dominanza Incompleta | $Rr \times Rr$ | $1:2:1$ (Fenotipo intermedio) |`,
    keyBoxMd: md`**Regola di Lettura degli Alberi Genealogici**: I caratteri recessivi legati all'X saltano le generazioni e colpiscono prevalentemente i maschi. Se un padre affetto ha figlie non affette, il carattere non può essere recessivo legato all'X.`,
    notesMd: md`Nel calcolo delle probabilità per eventi mendeliani indipendenti si moltiplicano le singole probabilità ($\text{AND rule}$). Per esiti mutualmente esclusivi si sommano ($\text{OR rule}$). Ad esempio, la probabilità che due genitori eterozigoti abbiano due figli affetti da un carattere autosomico recessivo è $(\frac{1}{4}) \times (\frac{1}{4}) = \frac{1}{16}$.`
  },
  {
    page: 47,
    slug: 'cents-slide-47-plant-biology-vascular-tissues-transpiration',
    unitSlug: 'biology',
    lessonSlug: 'plant-biology-ecosystems-and-nutrient-cycles',
    title: 'Tessuti Vascolari Vegetali, Stomi e Traspirazione',
    subtitle: 'Esame dei meccanismi di trasporto di xilema e floema, regolazione delle cellule di guardia stomatiche e nutrizione autotrofa delle piante.',
    bodyMd: md`#### Anatomia e Fisiologia Vegetale
- **Tessuti Vascolari**: Lo xilema (xylem) trasporta acqua e ioni inorganici unidirezionalmente verso l'alto grazie al richiamo traspiratorio (transpiration pull) e alla pressione radicale; il floema (phloem) trasporta zuccheri organici bidirezionalmente secondo il modello di flusso di pressione (pressure-flow).
- **Regolazione Stomatica**: Gli ioni potassio ($K^+$) pompati nelle cellule di guardia abbassano il potenziale idrico, l'acqua entra per osmosi, le cellule diventano turgide e la rima stomatica si apre.
- **Nutrizione Autotrofa**: Le piante convertono energia luminosa, $CO_2$ e $H_2O$ in glucosio e $O_2$ mediante la fotosintesi ossigenica.

| Tipo di Tessuto | Sostanza Trasportata | Direzione del Flusso | Forza Motrice |
| :--- | :--- | :--- | :--- |
| Xilema | Acqua e Sali Minerali | Unidirezionale (Radici $\to$ Foglie) | Richiamo Traspiratorio / Coesione |
| Floema | Saccarosio e Ormoni | Bidirezionale (Sorgente $\to$ Pozzo) | Ipotesi del Flusso di Pressione |`,
    keyBoxMd: md`**Trappola d'Esame CISIA**: A maturità funzionale lo xilema è formato da cellule morte, cave e lignificate (tracheidi ed elementi dei vasi), mentre il floema è costituito da elementi dei tubi cribrosi viventi supportati da cellule compagne.`,
    notesMd: md`Il CISIA verifica il meccanismo di tensione-coesione: le molecole d'acqua formano una colonna continua tenuta insieme da legami a idrogeno dalle radici alle foglie. Quando l'acqua evapora dalle cellule del mesofillo fogliare (traspirazione), la tensione negativa richiama l'acqua verso l'alto senza consumo di ATP metabolico da parte della pianta.`
  },
  {
    page: 48,
    slug: 'cents-slide-48-ecosystems-trophic-pyramids-biogeochemical-cycles',
    unitSlug: 'biology',
    lessonSlug: 'plant-biology-ecosystems-and-nutrient-cycles',
    title: 'Ecosistemi, Piramidi Energetiche Trofiche e Cicli Biogeochimici',
    subtitle: 'Analisi della legge ecologica del trasferimento energetico del 10%, interazioni tra popolazioni e cicli biogeochimici di carbonio e azoto.',
    bodyMd: md`#### Ecologia e Flussi Biogeochimici
- **Piramidi Trofiche**: Solo circa il $10\%$ dell'energia viene trasferito da un livello trofico al successivo a causa della dissipazione termica metabolica, della respirazione e della biomassa non consumata.
- **Interazioni tra Popolazioni**: Mutualismo ($+/+$), Commensalismo ($+/0$), Parassitismo/Predazione ($+/-$), Competizione ($-/-$).
- **Cicli dei Nutrienti**: Il carbonio circola tramite fotosintesi e respirazione; l'azoto circola grazie ai batteri azotofissatori ($N_2 \to NH_3$), alla nitrificazione e alla denitrificazione.

| Interazione Ecologica | Effetto Specie 1 | Effetto Specie 2 | Esempio |
| :--- | :--- | :--- | :--- |
| Mutualismo (Mutualism) | Positivo ($+$) | Positivo ($+$) | Funghi micorrizici e radici vegetali |
| Commensalismo (Commensalism) | Positivo ($+$) | Neutro ($0$) | Balani sulle balene |
| Parassitismo / Predazione | Positivo ($+$) | Negativo ($-$) | Zecche sui mammiferi |
| Competizione (Competition) | Negativo ($-$) | Negativo ($-$) | Leoni e iene |`,
    keyBoxMd: md`**Regola Ecologica**: Poiché le piramidi energetiche disperdono il $90\%$ dell'energia a ogni livello trofico, le catene alimentari hanno una lunghezza strettamente limitata (superano raramente i 4 o 5 livelli trofici).`,
    notesMd: md`Per i quesiti quantitativi sull'energia al CISIA: se i produttori primari contengono $10.000\text{ kcal}$ di energia, i consumatori primari ne ricevono $1.000\text{ kcal}$, i consumatori secondari $100\text{ kcal}$ e i consumatori terziari appena $10\text{ kcal}$. Moltiplica o dividi sempre per $0.10$ ad ogni passaggio trofico.`
  },
  {
    page: 49,
    slug: 'cents-slide-49-human-anatomy-circulatory-respiratory-nephron',
    unitSlug: 'biology',
    lessonSlug: 'human-anatomy-organ-systems-and-homeostasis',
    title: 'Apparati Circolatorio, Respiratorio ed Escretore Renale Umano',
    subtitle: 'Tracciamento del flusso ematico attraverso le camere cardiache, dinamica degli scambi gassosi e meccanismi di filtrazione e riassorbimento nel nefrone.',
    bodyMd: md`#### Fisiologia Umana e Omeostasi
- **Circuito Cardiovascolare**: Corpo $\to$ Vena Cava $\to$ Atrio Destro $\to$ Ventricolo Destro $\to$ Arteria Polmonare $\to$ Polmoni $\to$ Vena Polmonare $\to$ Atrio Sinistro $\to$ Ventricolo Sinistro $\to$ Aorta $\to$ Corpo.
- **Scambio Gassoso Respiratorio**: L'$O_2$ diffonde secondo gradiente di pressione parziale dagli alveoli ai capillari polmonari; la $CO_2$ diffonde in direzione opposta.
- **Funzione del Nefrone (Nephron)**: La filtrazione glomerulare separa il plasma; il tubulo contorto prossimale riassorbe glucosio e amminoacidi; l'Ansa di Henle genera gradienti osmotici; il dotto collettore regola il riassorbimento idrico tramite ADH.

| Apparato / Sistema | Struttura Chiave | Funzione Fisiologica Primaria |
| :--- | :--- | :--- |
| Circolatorio | Ventricolo Sinistro | Pompa il sangue ossigenato nell'aorta sistemica |
| Respiratorio | Alveoli | Sede dello scambio gassoso passivo per diffusione |
| Renale | Ansa di Henle | Genera il gradiente osmotico midollare per concentrare l'urina |
| Digerente | Villi / Microvilli | Massimizza la superficie di assorbimento dei nutrienti |`,
    keyBoxMd: md`**Trappola d'Esame CISIA**: Le arterie polmonari trasportano sangue deossigenato dal cuore verso i polmoni, mentre le vene polmonari trasportano sangue ossigenato dai polmoni al cuore (invertendo la consueta regola arteria/vena rispetto all'ossigeno).`,
    notesMd: md`Quando il CISIA interroga sul nefrone, ricorda che in condizioni normali il glucosio viene riassorbito al 100% nel tubulo contorto prossimale mediante cotrasporto attivo. La presenza di glucosio nelle urine (glicosuria) è un classico indicatore diagnostico di diabete mellito.`
  },
  {
    page: 50,
    slug: 'cents-slide-50-nervous-endocrine-immune-muscle',
    unitSlug: 'biology',
    lessonSlug: 'human-anatomy-organ-systems-and-homeostasis',
    title: 'Potenziali d\'Azione Nervosi, Feedback Endocrino e Immunità',
    subtitle: 'Padroneggiare i potenziali di riposo, il feedback endocrino positivo e negativo, l\'immunità adattativa e la contrazione muscolare a scorrimento dei filamenti.',
    bodyMd: md`#### Sistemi di Regolazione ed Effettori
- **Potenziale d'Azione (Action Potential)**: Potenziale di riposo ($-70\text{ mV}$) $\to$ Depolarizzazione (ingresso di $Na^+$) $\to$ Ripolarizzazione (uscita di $K^+$) $\to$ Iperpolarizzazione.
- **Feedback Endocrino**: Il feedback negativo mantiene l'omeostasi (es. gli ormoni tiroidei inibiscono il TSH); il feedback positivo amplifica la risposta (es. l'ossitocina durante il parto).
- **Sistema Immunitario e Muscolare**: I linfociti B producono anticorpi (immunità umorale); i linfociti T distruggono le cellule infette (cellulo-mediata). La contrazione muscolare sfrutta lo scorrimento (sliding filament) di actina e miosina guidato da $Ca^{2+}$ e $ATP$.

| Meccanismo Sistemico | Componente Chiave | Ruolo Regolatorio |
| :--- | :--- | :--- |
| Azione Nervosa | Canali Voltaggio-Dipendenti $Na^+\text{-}K^+$ | Rapida trasmissione del segnale elettrico |
| Feedback Endocrino | Ipotalamo / Ipofisi | Omeostasi ormonale e controllo metabolico |
| Immunità Adattativa | Linfociti B e T | Riconoscimento antigenico specifico e difesa dai patogeni |
| Contrazione Muscolare | Sarcomero ($Ca^{2+}, ATP$) | Teste di miosina che tirano i filamenti di actina |`,
    keyBoxMd: md`**Regola dello Scorrimento dei Filamenti (Sliding Filament)**: La contrazione muscolare accorcia il sarcomero (la zona H e la banda I si riducono; la banda A resta costante) mentre le teste di miosina si legano all'actina, ruotano per idrolisi di ATP e fanno scorrere i filamenti verso il centro.`,
    notesMd: md`In 2 minuti senza calcolatrice, il CISIA verifica i flussi ionici del potenziale d'azione: la depolarizzazione è dovuta all'apertura rapida dei canali del sodio voltaggio-dipendenti ($Na^+$ entra nella cellula), mentre la ripolarizzazione è guidata dall'apertura dei canali del potassio voltaggio-dipendenti ($K^+$ esce dalla cellula).`
  }
];
