import { md, type Lesson } from '../../../../types';

export const bioUnitMetaIt = {
  slug: 'biology',
  title: 'Biologia',
  summary:
    'Dieci quesiti in 20 minuti su molecole biologiche, struttura cellulare e bioenergetica, divisione ed ereditarietà, biologia vegetale, ecologia e fisiologia.'
};

export const bioLessonsItA: Lesson[] = [
  {
    slug: 'biological-molecules-water-and-enzymes',
    title: 'Molecole biologiche, proprietà dell’acqua ed enzimi',
    metaTitle: 'Molecole biologiche, acqua ed enzimi',
    summary:
      'Padroneggia le strutture delle macromolecole, i legami a idrogeno dell’acqua e la cinetica enzimatica senza calcolatrice.',
    minutes: 18,
    objectives: [
      'Identificare le unità monomeriche e i legami glicosidici (glycosidic), peptidici (peptide) e fosfodiesterici (phosphodiester) nelle biomolecole.',
      'Spiegare la capacità termica, la coesione e le proprietà solventi dell’acqua tramite il legame a idrogeno (hydrogen bonding).',
      'Analizzare la catalisi enzimatica, l’abbassamento dell’energia di attivazione (activation energy) e l’inibizione competitiva rispetto a quella non competitiva.'
    ],
    teachMd: md`
### Struttura e funzione delle macromolecole biologiche

I sistemi viventi sono costituiti da quattro classi principali di macromolecole biologiche: carboidrati (*carbohydrates*), lipidi (*lipids*), proteine (*proteins*) e acidi nucleici (*nucleic acids*). Ciascuna classe è formata da specifiche subunità monomeriche unite da reazioni di condensazione (*condensation* o sintesi per disidratazione) che liberano molecole d’acqua, e vengono degradate mediante reazioni di idrolisi (*hydrolysis*) che consumano acqua.

I carboidrati fungono da fonti energetiche e supporti strutturali. I monosaccaridi come il glucosio ($\text{C}_6\text{H}_{12}\text{O}_6$) polimerizzano attraverso legami glicosidici ($\alpha\text{-1,4}$ e $\alpha\text{-1,6}$ nel glicogeno e nell’amido; $\beta\text{-1,4}$ nella cellulosa). I lipidi sono molecole idrofobiche prive di veri polimeri ripetitivi: i trigliceridi sono costituiti da glicerolo esterificato con tre acidi grassi, i fosfolipidi formano doppi strati con teste fosfato polari e code apolari, e gli steroidi presentano quattro anelli carboniosi fusi.

Le proteine sono polimeri di amminoacidi (*amino acids*) uniti da legami peptidici tra l’azoto amminico e il carbonio carbossilico. Ogni amminoacido possiede un carbonio alfa centrale legato a un gruppo amminico ($\text{-NH}_2$), a un gruppo carbossilico ($\text{-COOH}$), a un atomo di idrogeno e a una catena laterale variabile (gruppo $\text{R}$). Gli acidi nucleici (DNA e RNA) sono composti da monomeri nucleotidici contenenti uno zucchero pentoso, un gruppo fosfato e una base azotata (adenina, timina, citosina, guanina, uracile), uniti da legami fosfodiesterici che formano uno scheletro con direzione $5'\text{ }\rightarrow\text{ }3'$.

| Macromolecola | Monomero principale | Legame caratteristico | Ruolo biologico principale |
| :--- | :--- | :--- | :--- |
| Carboidrato | Monosaccaride | Legame glicosidico (*glycosidic bond*) | Riserva energetica e struttura della parete cellulare |
| Lipide | Acido grasso e glicerolo | Legame estere (*ester bond*) | Integrità di membrana ed energia a lungo termine |
| Proteina | Amminoacido | Legame peptidico (*peptide bond*) | Catalisi, trasporto e supporto strutturale |
| Acido nucleico | Nucleotide | Legame fosfodiesterico (*phosphodiester bond*) | Deposito e trasmissione dell’informazione genetica |

### Proprietà fisico-chimiche uniche dell’acqua

L’acqua ($\text{H}_2\text{O}$) è il mezzo biologico della vita e presenta proprietà eccezionali grazie alla sua polarità molecolare e alla fitta rete di legami a idrogeno (*hydrogen bonds*). L’ossigeno è significativamente più elettronegativo dell’idrogeno: attrae più fortemente gli elettroni condivisi, creando un dipolo permanente con una carica parziale negativa sull’ossigeno e cariche parziali positive sugli idrogeni.

Ogni molecola d’acqua può formare fino a quattro legami a idrogeno con le molecole adiacenti. Questo elevato grado di legami a idrogeno conferisce:
1. Elevata capacità termica specifica (*specific heat capacity*): l’acqua assorbe grandi quantità di energia termica con variazioni minime di temperatura, stabilizzando gli ambienti cellulari e globali.
2. Elevato calore latente di vaporizzazione (*latent heat of vaporization*): la sudorazione e la traspirazione forniscono un raffreddamento efficace grazie alla rottura dei legami a idrogeno durante il passaggio di stato.
3. Coesione e adesione (*cohesion and adhesion*): le molecole d’acqua aderiscono tra loro mediante legami a idrogeno (generando tensione superficiale) e si legano a superfici idrofile (permettendo la risalita capillare nello xilema).
4. Azione di solvente universale: i soluti polari e ionici si sciolgono facilmente poiché gli involucri di idratazione dell’acqua circondano e separano gli ioni.

### Catalisi enzimatica e meccanismi di inibizione

Gli enzimi (*enzymes*) sono catalizzatori biologici (prevalentemente proteine globulari, talvolta ribozimi catalitici a RNA) che accelerano le reazioni chimiche senza essere consumati. Agiscono abbassando la barriera dell’energia di attivazione ($E_a$) di una reazione, aumentando così la velocità di reazione di diversi ordini di grandezza a temperatura e pH fisiologici.

Il substrato si lega al sito attivo (*active site*) dell’enzima attraverso interazioni non covalenti, formando un complesso enzima-substrato. Il modello dell’adattamento indotto (*induced fit model*) descrive come l’enzima subisca un cambiamento conformazionale al momento del legame con il substrato per ottimizzare la stabilizzazione dello stato di transizione. L’attività enzimatica è regolata da fattori ambientali (valori estremi di temperatura e pH denaturano le proteine alterandone la struttura terziaria) e da specifici inibitori:
- Gli inibitori competitivi (*competitive inhibitors*) somigliano al substrato e si legano reversibilmente al sito attivo, aumentando la $K_m$ apparente mentre lasciano invariata la $V_{\max}$.
- Gli inibitori non competitivi o allosterici (*non-competitive inhibitors*) si legano a un sito alternativo, inducendo una variazione conformazionale che riduce la $V_{\max}$ senza alterare la $K_m$ del substrato.
    `,
    examples: [
      {
        id: 'example-enzyme-inhibition',
        title: 'Distinguere l’inibizione competitiva da quella non competitiva',
        problemMd: md`Un saggio enzimatico viene condotto in presenza e in assenza di un inibitore. In presenza dell’inibitore X, la velocità massima di reazione ($V_{\max}$) rimane costante mentre la costante di Michaelis ($K_m$) aumenta. Che tipo di inibitore è X e come interagisce con l’enzima?`,
        steps: [
          md`Analizza i parametri cinetici: una $V_{\max}$ invariata indica che alte concentrazioni di substrato riescono a spiazzare l’inibitore.`,
          md`Osserva che $K_m$ aumenta, cioè è necessaria una maggiore concentrazione di substrato per raggiungere metà della velocità massima.`,
          'Concludi che l’inibitore X è un inibitore competitivo che si lega direttamente al sito attivo.',
          'Seleziona il meccanismo corretto: occupazione reversibile del sito attivo che può essere superata aggiungendo substrato in eccesso.'
        ],
        answerMd: md`L’inibitore X è un inibitore competitivo (*competitive inhibitor*). La $V_{\max}$ invariata dimostra che non compromette il turnover catalitico, mentre l’aumento di $K_m$ conferma la competizione per il sito attivo. Un errore comune è confonderlo con l’inibizione non competitiva, che riduce la $V_{\max}$ perché gli inibitori allosterici non possono essere spiazzati da un eccesso di substrato.`
      },
      {
        id: 'example-water-bonds',
        title: 'Calcolare la capacità di legame a idrogeno nei cluster d’acqua',
        problemMd: md`Considera un aggregato chiuso di 5 molecole d’acqua che interagiscono in fase liquida. Ipotizzando una geometria ideale di coordinazione tetraedrica in cui ciascuna molecola può partecipare al legame a idrogeno sia come donatore sia come accettore, qual è l’ordine di grandezza dei legami a idrogeno intermolecolari distinti per molecola?`,
        steps: [
          'Ogni molecola d’acqua possiede due atomi di idrogeno (potenziali donatori) e due coppie solitarie sull’ossigeno (potenziali accettori).',
          'Un legame a idrogeno intermolecolare richiede un donatore e un accettore appartenenti a due molecole distinte.',
          md`Per $n$ molecole, valuta le interazioni a coppie massime senza doppi conteggi, rispettando i limiti di valenza.`,
          'Applica il modello di coordinazione tetraedrica per verificare che ciascuna molecola d’acqua può formare in media fino a 4 legami a idrogeno.'
        ],
        answerMd: md`Le molecole d’acqua formano una rete dinamica in cui ciascuna molecola stabilisce in media fino a 4 legami a idrogeno. Un errore comune è contare i legami covalenti interni oppure supporre un solo legame per molecola, ignorando la doppia capacità dell’acqua di agire da donatore e da accettore.`
      }
    ],
    traps: [
      {
        title: md`Confondere i legami glicosidici $\alpha$ e $\beta$`,
        md: md`Spesso si confonde l’amido (legami $\alpha\text{-1,4}$ digeribili dall’uomo) con la cellulosa (legami $\beta\text{-1,4}$ non digeribili dall’uomo). Ricorda che i legami $\beta$ richiedono enzimi cellulasi specifici posseduti dai microrganismi simbionti, non le amilasi dei mammiferi.`
      },
      {
        title: 'Interpretare male l’inibizione non competitiva sui grafici',
        md: md`Non presumere che tutti gli inibitori riducano la $V_{\max}$. Gli inibitori competitivi spostano l’intercetta sull’asse x del grafico di Lineweaver-Burk ($-\frac{1}{K_m}$) più vicino all’origine, mantenendo fissa l’intercetta sull’asse y ($\frac{1}{V_{\max}}$).`
      }
    ],
    check: [
      {
        id: 'check-bio-1',
        title: 'Identificazione dei legami nelle macromolecole',
        topic: 'Molecole biologiche',
        stemMd: md`Quale legame chimico unisce amminoacidi successivi nella struttura primaria di una catena polipeptidica?`,
        options: [
          {
            id: 'A',
            text: 'Legame fosfodiesterico',
            note: 'I legami fosfodiesterici uniscono i monomeri nucleotidici negli scheletri di DNA e RNA, non gli amminoacidi.'
          },
          {
            id: 'B',
            text: 'Legame glicosidico',
            note: 'I legami glicosidici uniscono covalentemente le unità monosaccaridiche nei carboidrati come disaccaridi e polisaccaridi.'
          },
          { id: 'C', text: 'Legame peptidico', note: '' },
          {
            id: 'D',
            text: 'Legame estere',
            note: 'I legami estere uniscono gli acidi grassi allo scheletro del glicerolo nei trigliceridi e nei fosfolipidi.'
          },
          {
            id: 'E',
            text: 'Legame a idrogeno',
            note: 'I legami a idrogeno stabilizzano le strutture secondarie e terziarie delle proteine (alfa eliche e foglietti beta) anziché la catena primaria.'
          }
        ],
        answer: 'C',
        workingMd: md`Gli amminoacidi polimerizzano tramite reazioni di condensazione in cui il gruppo $\alpha$-carbossilico di un amminoacido reagisce con il gruppo $\alpha$-amminico del successivo, liberando acqua e formando un legame ammidico covalente noto come legame peptidico ($\text{-CO-NH-}$).`,
        lesson: 'I legami peptidici uniscono gli amminoacidi nelle proteine, mentre i legami fosfodiesterici uniscono i nucleotidi e i legami glicosidici gli zuccheri.'
      },
      {
        id: 'check-bio-2',
        title: 'Variazione dei parametri nella cinetica enzimatica',
        topic: 'Enzimi',
        stemMd: md`Quale effetto cinetico esercita un inibitore competitivo puro su una reazione catalizzata da un enzima?`,
        options: [
          {
            id: 'A',
            text: 'Riduce Vmax e aumenta Km',
            note: 'La riduzione di Vmax combinata all’aumento di Km descrive un’inibizione mista, non un’inibizione competitiva pura.'
          },
          { id: 'B', text: 'Aumenta Km lasciando invariata Vmax', note: '' },
          {
            id: 'C',
            text: 'Riduce sia Vmax sia Km',
            note: 'L’inibizione competitiva pura non riduce Vmax; la velocità massima resta raggiungibile ad alte concentrazioni di substrato.'
          },
          {
            id: 'D',
            text: 'Riduce Vmax lasciando invariata Km',
            note: 'La riduzione di Vmax con Km invariata descrive l’inibizione non competitiva pura.'
          },
          {
            id: 'E',
            text: 'Aumenta sia Vmax sia Km',
            note: 'L’inibizione competitiva aumenta la Km apparente perché occorre più substrato per raggiungere metà della velocità massima, ma Vmax resta costante.'
          }
        ],
        answer: 'B',
        workingMd: md`Un inibitore competitivo si lega reversibilmente al sito attivo. Poiché può essere spiazzato da elevate concentrazioni di substrato, $V_{\max}$ non cambia. Tuttavia, è necessaria una maggiore concentrazione di substrato per raggiungere $0{,}5\,V_{\max}$, quindi $K_m$ aumenta ($K_{m,\text{app}} > K_m$).`,
        lesson: 'Gli inibitori competitivi aumentano Km senza alterare Vmax perché un eccesso di substrato supera il blocco del sito attivo.'
      },
      {
        id: 'check-bio-3',
        title: 'Proprietà termiche dell’acqua',
        topic: 'Acqua',
        stemMd: md`Quale proprietà dell’acqua è principalmente responsabile della sua capacità di moderare le temperature ambientali e stabilizzare il contenuto cellulare?`,
        options: [
          {
            id: 'A',
            text: 'Elevato calore specifico dovuto all’estesa rete di legami a idrogeno',
            note: ''
          },
          {
            id: 'B',
            text: 'Basso peso molecolare che favorisce una rapida diffusione del vapore',
            note: 'Il basso peso molecolare da solo non spiega la stabilizzazione termica; il fattore determinante è il legame a idrogeno.'
          },
          {
            id: 'C',
            text: 'Struttura di legame covalente apolare',
            note: 'L’acqua è fortemente polare, non apolare; la sua polarità guida le proprietà solventi e i legami a idrogeno.'
          },
          {
            id: 'D',
            text: 'Elevata comprimibilità a pressione atmosferica',
            note: 'L’acqua è pressoché incomprimibile, caratteristica ben distinta dalla sua capacità termica.'
          },
          {
            id: 'E',
            text: 'Basso punto di ebollizione rispetto agli idruri molecolari simili',
            note: md`L’acqua ha un punto di ebollizione insolitamente alto ($100\ ^\circ\text{C}$) rispetto a idruri analoghi come $\text{H}_2\text{S}$ proprio grazie ai legami a idrogeno.`
          }
        ],
        answer: 'A',
        workingMd: md`L’acqua possiede un’elevata capacità termica specifica ($\approx 4{,}184\ \text{J}/(\text{g}\cdot^\circ\text{C})$) perché una frazione consistente dell’energia termica fornita deve prima rompere i legami a idrogeno intermolecolari prima di aumentare il moto cinetico e la temperatura.`,
        lesson: 'L’esteso legame a idrogeno conferisce all’acqua un calore specifico eccezionalmente alto, stabilizzando le temperature.'
      }
    ],
    takeaways: [
      'Le macromolecole si formano per condensazione e si scindono per idrolisi.',
      'I legami a idrogeno dell’acqua generano elevato calore specifico, coesione e potere solvente.',
      'Gli enzimi abbassano l’energia di attivazione; gli inibitori competitivi aumentano la Km apparente.',
      'La struttura proteica spazia dalle catene peptidiche primarie agli assemblaggi quaternari di subunità.'
    ],
    flashcards: [
      {
        front: md`Qual è la differenza tra i legami glicosidici $\alpha\text{-1,4}$ e $\beta\text{-1,4}$?`,
        back: md`I legami $\alpha\text{-1,4}$ (in amido e glicogeno) formano strutture elicoidali digeribili dall’uomo; i legami $\beta\text{-1,4}$ (nella cellulosa) formano fibre rigide che richiedono specifici enzimi microbici per essere digerite.`
      },
      {
        front: md`Come influiscono gli inibitori competitivi e non competitivi su $V_{\max}$ e $K_m$?`,
        back: md`Gli inibitori competitivi aumentano $K_m$ e lasciano $V_{\max}$ invariata. Gli inibitori non competitivi riducono $V_{\max}$ e lasciano $K_m$ invariata.`
      },
      {
        front: md`Quale legame chimico unisce i nucleotidi in un filamento di acido nucleico?`,
        back: md`I legami fosfodiesterici che connettono il carbonio $3'$ di uno zucchero pentoso al carbonio $5'$ del successivo tramite un gruppo fosfato.`
      },
      {
        front: md`Perché l’acqua possiede un punto di ebollizione insolitamente alto per il suo peso molecolare?`,
        back: md`L’estesa rete di legami a idrogeno intermolecolari richiede un notevole apporto di energia termica per separare le molecole nella fase gassosa.`
      },
      {
        front: md`Qual è il ruolo di un enzima in una reazione biochimica?`,
        back: md`Accelera la velocità di reazione abbassando la barriera dell’energia di attivazione senza modificare la variazione complessiva di energia libera di Gibbs ($\Delta G$).`
      }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-molecules' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  },
  {
    slug: 'cell-structure-membranes-and-bioenergetics',
    title: 'Cellule, trasporto di membrana, respirazione e plastidi',
    metaTitle: 'Cellule, trasporto, respirazione e plastidi',
    summary:
      'Esplora organuli procariotici ed eucariotici, trasporto di membrana a mosaico fluido, respirazione cellulare e fotosintesi.',
    minutes: 18,
    objectives: [
      'Confrontare l’organizzazione cellulare procariotica (prokaryotic) ed eucariotica (eukaryotic) e le funzioni degli organuli.',
      'Distinguere diffusione semplice, diffusione facilitata (facilitated diffusion) e trasporto attivo (active transport) attraverso le membrane.',
      'Seguire il flusso energetico attraverso glicolisi (glycolysis), ciclo di Krebs, fosforilazione ossidativa e fotosintesi.'
    ],
    teachMd: md`
### Architettura cellulare procariotica ed eucariotica

Tutte le cellule viventi si dividono in procarioti (Batteri e Archei) ed eucarioti (Protisti, Funghi, Piante e Animali). Le cellule procariotiche sono prive di un vero nucleo delimitato da membrana: il loro DNA circolare risiede libero in una regione detta nucleoide (*nucleoid*) e mancano di organuli membranosi come mitocondri, reticolo endoplasmatico o apparato di Golgi. I loro ribosomi sono più piccoli ($70\text{S}$).

Le cellule eucariotiche presentano un nucleo avvolto da membrana che contiene cromosomi lineari associati a proteine istoniche (*histones*), un esteso sistema di endomembrane e organuli trasduttori di energia. Le strutture eucariotiche fondamentali includono:
- Nucleo (*Nucleus*): sede del materiale genetico, della trascrizione e dell’assemblaggio delle subunità ribosomiali.
- Reticolo Endoplasmatico (*Endoplasmic Reticulum*, ER): l’ER rugoso, associato a ribosomi, sintetizza proteine di membrana e secretorie; l’ER liscio sintetizza lipidi e detossifica gli xenobiotici.
- Apparato di Golgi (*Golgi Apparatus*): modifica, smista e impacchetta in vescicole le proteine ricevute dall’ER rugoso per il trasporto mirato.
- Mitocondri (*Mitochondria*): sedi della respirazione cellulare aerobica e della sintesi di ATP mediante il ciclo dell’acido citrico e la fosforilazione ossidativa.
- Cloroplasti (*Chloroplasts*): sedi della fotosintesi nelle piante e nelle alghe, dotati di membrane tilacoidali e stroma.

| Organulo / Caratteristica | Procarioti | Eucarioti |
| :--- | :--- | :--- |
| Nucleo | Assente (regione del nucleoide) | Presente (doppia membrana) |
| Ribosomi | $70\text{S}$ ($30\text{S} + 50\text{S}$) | $80\text{S}$ ($40\text{S} + 60\text{S}$) nel citosol |
| Mitocondri | Assenti | Presenti |
| Divisione cellulare | Scissione binaria (*binary fission*) | Mitosi e meiosi |

### Trasporto di membrana e modello a mosaico fluido

Le membrane biologiche sono organizzate come doppi strati lipidici fluidi in cui sono immerse proteine periferiche e integrali, secondo il modello a mosaico fluido (*fluid mosaic model*). L’interno idrofobico limita il passaggio di molecole polari e ioni, rendendo necessari meccanismi di trasporto specializzati.

I processi di trasporto si suddividono in passivi e attivi:
1. Diffusione semplice (*simple diffusion*): piccole molecole apolari ($\text{O}_2$, $\text{CO}_2$) e soluti idrofobici attraversano direttamente la membrana secondo il proprio gradiente elettrochimico senza dispendio energetico.
2. Diffusione facilitata (*facilitated diffusion*): molecole polari e ioni attraversano la membrana secondo gradiente mediante proteine canale o proteine carrier transmembrana senza consumo di ATP.
3. Trasporto attivo (*active transport*): i soluti si muovono contro il proprio gradiente elettrochimico utilizzando energia derivata direttamente dall’idrolisi di ATP (trasporto attivo primario, es. $\text{Na}^+/\text{K}^+\text{-ATPasi}$) oppure indirettamente tramite cotrasporto accoppiato (trasporto attivo secondario tramite simporti o antiporti).
4. Trasporto di massa (*bulk transport*): endocitosi (fagocitosi e pinocitosi) ed esocitosi trasportano grandi macromolecole o particelle tramite fusione vescicolare.

### Respirazione cellulare e bioenergetica

La respirazione cellulare (*cellular respiration*) estrae energia dal glucosio per sintetizzare ATP attraverso quattro stadi metabolici accoppiati:
1. Glicolisi (*glycolysis*): avviene nel citoplasma in condizioni anaerobiche. Una molecola di glucosio ($\text{C}_6$) viene scissa in due molecole di piruvato ($\text{C}_3$), con una resa netta di $2\ \text{ATP}$ e $2\ \text{NADH}$.
2. Ossidazione del piruvato (*pyruvate oxidation*): il piruvato entra nella matrice mitocondriale e viene convertito in acetil-CoA, liberando $\text{CO}_2$ e producendo $1\ \text{NADH}$ per piruvato.
3. Ciclo dell’acido citrico / Ciclo di Krebs (*citric acid cycle*): l’acetil-CoA entra nella matrice mitocondriale generando $\text{CO}_2$, $3\ \text{NADH}$, $1\ \text{FADH}_2$ e $1\ \text{ATP}$ (o GTP) per giro.
4. Fosforilazione ossidativa (*oxidative phosphorylation*): $\text{NADH}$ e $\text{FADH}_2$ cedono elettroni ad alta energia alla catena di trasporto degli elettroni (ETC) sulla membrana mitocondriale interna. Il pompaggio protonico crea un gradiente elettrochimico transmembrana; il rientro dei protoni attraverso l’ATP sintasi (chemiosmosi) guida la fosforilazione dell’ADP in ATP, generando complessivamente circa $32\text{-}38\ \text{ATP}$ per molecola di glucosio.

In assenza di ossigeno, le cellule ricorrono alla fermentazione (fermentazione lattica negli animali, fermentazione alcolica nei lieviti) per rigenerare $\text{NAD}^+$ da $\text{NADH}$ e mantenere attiva la glicolisi.

### Fotosintesi nei cloroplasti

La fotosintesi (*photosynthesis*) converte l’energia luminosa in energia chimica in due fasi sequenziali all’interno dei cloroplasti:
- Reazioni luce-dipendenti (membrana dei tilacoidi): i pigmenti di clorofilla assorbono fotoni, eccitando elettroni che fluiscono attraverso il Fotosistema II e il Fotosistema I. La fotolisi dell’acqua libera ossigeno ($\text{O}_2$), protoni ed elettroni, producendo $\text{ATP}$ e $\text{NADPH}$.
- Reazioni indipendenti dalla luce / Ciclo di Calvin (stroma): la $\text{CO}_2$ viene fissata dall’enzima rubisco sul ribulosio bisfosfato (RuBP), e $\text{ATP}$ e $\text{NADPH}$ vengono consumati per sintetizzare gliceraldeide-3-fosfato (G3P), successivamente convertita in glucosio e altri carboidrati.
    `,
    examples: [
      {
        id: 'example-active-transport',
        title: 'Distinguere il trasporto attivo dalla diffusione facilitata',
        problemMd: md`Una molecola di glucosio entra in una cellula della mucosa intestinale contro il proprio gradiente di concentrazione mediante cotrasporto accoppiato a ioni sodio ($\text{Na}^+$). Quale meccanismo di trasporto opera sul glucosio e dove viene spesa direttamente l’energia?`,
        steps: [
          'Osserva che il glucosio si muove contro il proprio gradiente di concentrazione, escludendo quindi la diffusione semplice o facilitata.',
          md`Nota che il trasporto del glucosio è accoppiato al gradiente elettrochimico favorevole in ingresso di $\text{Na}^+$, identificando un trasporto attivo secondario (simporto).`,
          md`Riconosci che il trasporto attivo primario ($\text{Na}^+/\text{K}^+\text{-ATPasi}$) in un altro punto della membrana cellulare stabilisce e mantiene il gradiente di $\text{Na}^+$ consumando ATP.`,
          'Concludi che l’ingresso del glucosio è un trasporto attivo secondario alimentato indirettamente dall’ATP.'
        ],
        answerMd: md`Si tratta di trasporto attivo secondario (simporto, *symport*). L’energia immediata deriva dal gradiente del sodio generato dal trasporto attivo primario (idrolisi di ATP). Un errore frequente è ritenere che qualsiasi trasporto mediato da proteine sia una diffusione facilitata passiva.`
      },
      {
        id: 'example-respiration-yield',
        title: 'Tracciare i trasportatori di elettroni nella respirazione aerobica',
        problemMd: md`Partendo da una molecola di glucosio sottoposta a respirazione aerobica completa attraverso glicolisi, ossidazione del piruvato e ciclo dell’acido citrico, quante molecole totali di $\text{NADH}$ vengono prodotte prima della fosforilazione ossidativa?`,
        steps: [
          md`La glicolisi produce $2\ \text{NADH}$ nel citoplasma per ogni molecola di glucosio.`,
          md`L’ossidazione di due molecole di piruvato genera $2\ \text{NADH}$ nella matrice mitocondriale.`,
          md`Il ciclo dell’acido citrico compie due giri per molecola di glucosio (uno per ciascun acetil-CoA), producendo $3\ \text{NADH}$ per giro, per un totale di $6\ \text{NADH}$.`,
          md`Somma i singoli contributi: $2 + 2 + 6 = 10\ \text{NADH}$ totali.`
        ],
        answerMd: md`Il totale di $\text{NADH}$ prodotto è 10 ($2$ dalla glicolisi, $2$ dall’ossidazione del piruvato, $6$ dal ciclo di Krebs). Un errore comune consiste nel dimenticare che ogni glucosio genera due molecole di piruvato, omettendo di raddoppiare le rese dell’ossidazione del piruvato e del ciclo di Krebs.`
      }
    ],
    traps: [
      {
        title: 'Localizzare erroneamente la glicolisi nei mitocondri',
        md: md`La glicolisi si svolge esclusivamente nel citoplasma, non all’interno dei mitocondri. Solo l’ossidazione del piruvato, il ciclo di Krebs e la fosforilazione ossidativa avvengono nei compartimenti mitocondriali.`
      },
      {
        title: 'Supporre che l’ossigeno sia un reagente del ciclo di Calvin',
        md: md`L’ossigeno viene prodotto durante le reazioni luce-dipendenti mediante fotolisi dell’acqua. Il ciclo di Calvin consuma anidride carbonica ($\text{CO}_2$), $\text{ATP}$ e $\text{NADPH}$, mentre l’ossigeno inibisce l’efficienza della rubisco tramite la fotorespirazione.`
      }
    ],
    check: [
      {
        id: 'check-cell-1',
        title: 'Caratteristiche procariotiche ed eucariotiche',
        topic: 'Struttura cellulare',
        stemMd: md`Quale delle seguenti strutture cellulari è presente nelle cellule procariotiche?`,
        options: [
          {
            id: 'A',
            text: 'Mitocondri',
            note: 'I mitocondri sono organuli delimitati da membrana presenti esclusivamente nelle cellule eucariotiche.'
          },
          {
            id: 'B',
            text: 'Nucleolo',
            note: 'Il nucleolo è un sottocompartimento denso all’interno del nucleo eucariotico deputato all’assemblaggio dei ribosomi.'
          },
          { id: 'C', text: 'Ribosomi 70S', note: '' },
          {
            id: 'D',
            text: 'Reticolo endoplasmatico',
            note: 'Il reticolo endoplasmatico è un esteso sistema di endomembrane esclusivo degli eucarioti.'
          },
          {
            id: 'E',
            text: 'Cromosomi lineari associati a istoni',
            note: 'I procarioti possiedono tipicamente un singolo cromosoma circolare privo di proteine istoniche.'
          }
        ],
        answer: 'C',
        workingMd: md`Le cellule procariotiche sono prive di organuli delimitati da membrana (nucleo, mitocondri, ER, Golgi) e di cromosomi lineari con istoni. Tuttavia, devono sintetizzare proteine e possiedono perciò ribosomi $70\text{S}$ (subunità $30\text{S}$ e $50\text{S}$).`,
        lesson: 'I procarioti mancano di organuli membranosi e istoni, ma contengono ribosomi 70S e DNA circolare.'
      },
      {
        id: 'check-cell-2',
        title: 'Classificazione del trasporto di membrana',
        topic: 'Trasporto di membrana',
        stemMd: md`Quale meccanismo di trasporto sposta le molecole secondo il loro gradiente di concentrazione utilizzando specifiche proteine carrier transmembrana senza consumare ATP?`,
        options: [
          {
            id: 'A',
            text: 'Trasporto attivo primario',
            note: 'Il trasporto attivo primario sposta i soluti contro gradiente e idrolizza direttamente ATP.'
          },
          { id: 'B', text: 'Diffusione facilitata', note: '' },
          {
            id: 'C',
            text: 'Pinocitosi',
            note: 'La pinocitosi è una forma di endocitosi di massa che consuma ATP per inglobare gocce di fluido in vescicole.'
          },
          {
            id: 'D',
            text: 'Diffusione semplice',
            note: 'La diffusione semplice avviene direttamente attraverso il doppio strato lipidico senza l’ausilio di proteine carrier.'
          },
          {
            id: 'E',
            text: 'Trasporto attivo secondario',
            note: 'Il trasporto attivo secondario sposta i soluti contro gradiente sfruttando gradienti elettrochimici preesistenti.'
          }
        ],
        answer: 'B',
        workingMd: md`La diffusione facilitata è un processo di trasporto passivo in cui molecole idrofile o polari attraversano la membrana secondo il proprio gradiente elettrochimico grazie a proteine canale o carrier transmembrana, senza consumo di energia metabolica (ATP).`,
        lesson: 'La diffusione facilitata è un trasporto passivo secondo gradiente mediato da proteine canale o carrier.'
      },
      {
        id: 'check-cell-3',
        title: 'Origine della resa di ATP nella respirazione cellulare',
        topic: 'Bioenergetica',
        stemMd: md`Durante la respirazione aerobica, dove viene sintetizzata la stragrande maggioranza dell’ATP?`,
        options: [
          {
            id: 'A',
            text: 'Nella glicolisi nel citosol',
            note: 'La glicolisi produce un guadagno netto di sole 2 molecole di ATP per glucosio.'
          },
          {
            id: 'B',
            text: 'Nell’ossidazione del piruvato nella matrice',
            note: 'L’ossidazione del piruvato non produce alcuna molecola diretta di ATP, ma solo NADH e acetil-CoA.'
          },
          { id: 'C', text: 'Nella fosforilazione ossidativa tramite ATP sintasi', note: '' },
          {
            id: 'D',
            text: 'Nel ciclo di Calvin nello stroma',
            note: 'Il ciclo di Calvin avviene nei cloroplasti durante la fotosintesi, non nella respirazione cellulare.'
          },
          {
            id: 'E',
            text: 'Nella fosforilazione a livello del substrato nel ciclo di Krebs',
            note: 'Il ciclo di Krebs produce solo 2 ATP/GTP per molecola di glucosio tramite fosforilazione a livello del substrato.'
          }
        ],
        answer: 'C',
        workingMd: md`La fosforilazione ossidativa, guidata dal pompaggio protonico della catena di trasporto degli elettroni e dalla chemiosmosi attraverso l’ATP sintasi sulla membrana mitocondriale interna, genera circa $26\text{-}34$ dei $32\text{-}38$ ATP totali prodotti per glucosio.`,
        lesson: 'La fosforilazione ossidativa per chemiosmosi genera la stragrande maggioranza dell’ATP cellulare.'
      }
    ],
    takeaways: [
      'I procarioti sono privi di nucleo e organuli delimitati da membrana, a differenza degli eucarioti.',
      'La diffusione semplice non richiede proteine né energia; il trasporto attivo richiede energia.',
      'La glicolisi avviene nel citoplasma, mentre ciclo di Krebs e fosforilazione ossidativa avvengono nei mitocondri.',
      'La fotosintesi accoppia le reazioni luce-dipendenti nei tilacoidi alla fissazione del carbonio del ciclo di Calvin nello stroma.'
    ],
    flashcards: [
      {
        front: md`Qual è la differenza tra trasporto attivo primario e secondario?`,
        back: md`Il trasporto attivo primario idrolizza direttamente ATP per spostare soluti contro gradiente; il trasporto attivo secondario sfrutta un gradiente elettrochimico preesistente creato dal trasporto primario.`
      },
      {
        front: md`Dove avvengono la glicolisi e il ciclo di Krebs in una cellula eucariotica?`,
        back: md`La glicolisi avviene nel citoplasma; il ciclo di Krebs avviene nella matrice mitocondriale.`
      },
      {
        front: md`Qual è la funzione dell’enzima rubisco nella fotosintesi?`,
        back: md`Catalizza la fase di fissazione del carbonio nel ciclo di Calvin, legando la $\text{CO}_2$ al ribulosio bisfosfato (RuBP).`
      },
      {
        front: md`Come differiscono il trasporto passivo facilitato e il trasporto attivo mediati da proteine?`,
        back: md`Le proteine della diffusione facilitata spostano le molecole passivamente secondo gradiente, mentre il trasporto attivo le pompa contro gradiente consumando energia.`
      },
      {
        front: md`Qual è la resa netta di ATP dalla glicolisi di una singola molecola di glucosio?`,
        back: md`Una resa netta di 2 molecole di ATP (4 ATP lordi prodotti meno 2 ATP consumati nella fase di investimento energetico).`
      }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-cells' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
