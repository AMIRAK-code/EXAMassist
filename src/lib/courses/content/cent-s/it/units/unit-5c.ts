import { md, type Lesson } from '../../../../types';

export const bioLessonsItC: Lesson[] = [
  {
    slug: 'human-anatomy-organ-systems-and-homeostasis',
    title: 'Tessuti umani, sistemi di organi e omeostasi',
    summary: 'Padroneggia i tipi di tessuti umani e i sistemi cardiovascolare, respiratorio, nervoso, endocrino ed escretore per l’omeostasi.',
    minutes: 18,
    objectives: [
      'Identificare i quattro tipi di tessuti umani primari e le loro funzioni specializzate.',
      'Tracciare il flusso sanguigno attraverso il sistema cardiovascolare umano e lo scambio gassoso negli alveoli.',
      'Spiegare i circuiti omeostatici a feedback negativo (negative feedback) che regolano la temperatura corporea, il glucosio e l’osmoregolazione.'
    ],
    teachMd: md`
### Tessuti umani primari

Il corpo umano è organizzato in quattro tipi di tessuti fondamentali:
1. Tessuto epiteliale (epithelial tissue): strati di cellule strettamente compattate che coprono le superfici corporee e rivestono le cavità interne, specializzati per protezione, secrezione e assorbimento.
2. Tessuto connettivo (connective tissue): cellule immerse in una matrice extracellulare (fibre e sostanza fondamentale), tra cui osso, cartilagine, sangue, tessuto adiposo e tessuto connettivo lasso o denso.
3. Tessuto muscolare (muscle tissue): cellule contrattili contenenti filamenti di actina e miosina, suddivise in muscolo scheletrico (volontario, striato), cardiaco (involontario, striato, con dischi intercalari) e liscio (involontario, non striato).
4. Tessuto nervoso (nervous tissue): neuroni specializzati nella generazione e conduzione di potenziali d’azione elettrici (action potentials), supportati dalle cellule gliali.

| Tipo di Tessuto | Funzione Principale | Esempi Strutturali Chiave |
| :--- | :--- | :--- |
| Epiteliale | Protezione, secrezione, assorbimento | Epidermide della pelle, rivestimento intestinale |
| Connettivo | Supporto, trasporto, riserva energetica | Osso, sangue, tendini, tessuto adiposo |
| Muscolare | Movimento corporeo e propulsione interna | Muscolo scheletrico, cardiaco e liscio |
| Nervoso | Trasmissione ed elaborazione dei segnali | Cervello, midollo spinale, nervi periferici |

### Sistemi cardiovascolare e respiratorio

Il sistema cardiovascolare umano presenta un cuore a quattro camere che alimenta una doppia circolazione (circuiti polmonare e sistemico). Il sangue deossigenato ritorna dal corpo tramite le vene cave nell’atrio destro (right atrium), attraversa la valvola tricuspide (tricuspid valve) entrando nel ventricolo destro (right ventricle) e viene pompato attraverso le arterie polmonari verso i polmoni. Il sangue ossigenato ritorna tramite le vene polmonari nell’atrio sinistro (left atrium), attraversa la valvola bicuspide o mitrale (bicuspid/mitral valve) entrando nel ventricolo sinistro (left ventricle) e viene pompato fuori attraverso l’aorta nella circolazione sistemica.

Lo scambio gassoso (gas exchange) avviene nei polmoni attraverso sottili membrane alveolari per diffusione semplice guidata dai gradienti di pressione parziale di ossigeno e anidride carbonica. L’ossigeno si lega all’emoglobina nei globuli rossi, mentre l’anidride carbonica viene trasportata principalmente sotto forma di ioni bicarbonato ($\text{HCO}_3^-$) nel plasma sanguigno.

### Sistemi nervoso ed endocrino

La coordinazione e l’omeostasi sono mantenute dai sistemi nervoso ed endocrino:
- Sistema nervoso: sistema nervoso centrale (encefalo e midollo spinale) e sistema nervoso periferico. I potenziali d’azione si propagano lungo gli assoni tramite flussi di ioni sodio e potassio, trasmettendo segnali attraverso sinapsi chimiche mediante neurotrasmettitori.
- Sistema endocrino: ghiandole prive di dotti escretori secernono ormoni chimici nel flusso sanguigno per regolare gli organi bersaglio. Ne sono esempio l’insulina e il glucagone prodotti dal pancreas per regolare la glicemia, e l’ADH secreto dall’ipofisi per regolare il riassorbimento idrico nei reni.

### Omeostasi e meccanismi di feedback

L’omeostasi (homeostasis) è il mantenimento di un ambiente fisiologico interno stabile nonostante le fluttuazioni esterne. È regolata principalmente da circuiti a feedback negativo (negative feedback loops), in cui un sensore rileva una deviazione da un valore di riferimento (set point), un integratore (centro di controllo) elabora il segnale e un effettore contrasta il cambiamento per ripristinare l’equilibrio. (I circuiti a feedback positivo, come il rilascio di ossitocina durante il parto, amplificano invece le variazioni anziché invertirle).
    `,
    examples: [
      {
        id: 'example-blood-flow',
        title: 'Tracciare il percorso del sangue attraverso il cuore umano',
        problemMd: md`Traccia il percorso esatto di un globulo rosso mentre ritorna deossigenato dalle vene sistemiche del corpo, attraversa le camere cardiache e i polmoni e rientra nella circolazione sistemica tramite l’aorta.`,
        steps: [
          'Il sangue deossigenato entra nell’atrio destro dalle vene cave superiore e inferiore.',
          'Il sangue attraversa la valvola tricuspide entrando nel ventricolo destro, che lo pompa attraverso la valvola polmonare e le arterie polmonari verso i polmoni.',
          'Nei polmoni, il sangue cede anidride carbonica e assorbe ossigeno, ritornando tramite le vene polmonari nell’atrio sinistro.',
          'Il sangue attraversa la valvola mitrale (bicuspide) entrando nel ventricolo sinistro, che lo pompa attraverso la valvola aortica nell’aorta per la distribuzione sistemica.'
        ],
        answerMd: md`Il percorso è: Vene cave -> Atrio destro -> Valvola tricuspide -> Ventricolo destro -> Valvola polmonare -> Arteria polmonare -> Polmoni -> Vena polmonare -> Atrio sinistro -> Valvola mitrale -> Ventricolo sinistro -> Aorta. Un errore frequente consiste nello scambiare le valvole tricuspide e bicuspide (la tricuspide si trova a destra, la bicuspide/mitrale a sinistra).`
      },
      {
        id: 'example-negative-feedback',
        title: 'Distinguere i circuiti a feedback negativo da quelli a feedback positivo',
        problemMd: md`Quando i livelli di glucosio nel sangue aumentano dopo un pasto, le cellule beta del pancreas rilasciano insulina, che stimola le cellule bersaglio ad assorbire il glucosio, abbassando così la glicemia fino al valore di riferimento (set point). Si tratta di un circuito a feedback negativo o positivo?`,
        steps: [
          'Identificare lo stimolo iniziale: glicemia elevata.',
          'Identificare la risposta: rilascio di insulina che abbassa la concentrazione di glucosio nel sangue.',
          'Determinare se la risposta contrasta o amplifica lo stimolo iniziale.',
          'Concludere che l’opposizione allo stimolo definisce un circuito a feedback negativo (negative feedback loop).'
        ],
        answerMd: md`Si tratta di un circuito a feedback negativo perché la risposta contrasta lo stimolo originale (riportando la glicemia ai livelli basali). Un errore comune è pensare che «negativo» significhi dannoso; in fisiologia, il feedback negativo è indispensabile per la stabilità dell’organismo.`
      }
    ],
    traps: [
      {
        title: 'Confondere lo stato di ossigenazione di arteria e vena polmonare',
        md: md`Non presumere che tutte le arterie trasportino sangue ossigenato. Le arterie polmonari trasportano sangue deossigenato dal ventricolo destro ai polmoni, mentre le vene polmonari trasportano sangue ossigenato dai polmoni all’atrio sinistro.`
      },
      {
        title: 'Confondere le funzioni di insulina e glucagone',
        md: md`L’insulina abbassa la glicemia promuovendo l’assorbimento cellulare e la glicogenosintesi (glycogenesis); il glucagone aumenta la glicemia stimolando la glicogenolisi e la gluconeogenesi nel fegato.`
      }
    ],
    check: [
      {
        id: 'check-anat-1',
        title: 'Identificazione del tipo di tessuto primario',
        topic: 'Anatomia Umana',
        stemMd: md`Quale tipo di tessuto umano primario riveste le superfici corporee, tappezza gli organi cavi interni e forma le ghiandole?`,
        options: [
          { id: 'A', text: 'Tessuto connettivo (Connective tissue)', note: 'Il tessuto connettivo sostiene e collega altri tessuti, ed è caratterizzato da un’estesa matrice extracellulare.' },
          { id: 'B', text: 'Tessuto muscolare (Muscle tissue)', note: 'Il tessuto muscolare è specializzato nella contrazione attiva e nel movimento.' },
          { id: 'C', text: 'Tessuto nervoso (Nervous tissue)', note: 'Il tessuto nervoso genera e trasmette segnali elettrici in tutto il corpo.' },
          { id: 'D', text: 'Tessuto epiteliale (Epithelial tissue)', note: '' },
          { id: 'E', text: 'Tessuto adiposo (Adipose tissue)', note: 'Il tessuto adiposo è un sottotipo specializzato di tessuto connettivo deputato all’accumulo di lipidi.' }
        ],
        answer: 'D',
        workingMd: md`Il tessuto epiteliale è costituito da strati di cellule strettamente adese che rivestono le superfici corporee esterne, tappezzano le cavità interne e i lumi degli organi e formano le ghiandole secretorie.`,
        lesson: 'Il tessuto epiteliale riveste superfici e cavità degli organi, mentre il tessuto connettivo fornisce supporto strutturale.'
      },
      {
        id: 'check-anat-2',
        title: 'Sequenza delle camere e delle valvole cardiache',
        topic: 'Sistema Cardiovascolare',
        stemMd: md`Attraverso quale valvola cardiaca passa il sangue deossigenato quando fluisce dall’atrio destro nel ventricolo destro?`,
        options: [
          { id: 'A', text: 'Valvola aortica (Aortic valve)', note: 'La valvola aortica separa il ventricolo sinistro dall’aorta.' },
          { id: 'B', text: 'Valvola mitrale o bicuspide (Mitral/bicuspid valve)', note: 'La valvola mitrale si trova sul lato sinistro del cuore, tra l’atrio sinistro e il ventricolo sinistro.' },
          { id: 'C', text: 'Valvola tricuspide (Tricuspid valve)', note: '' },
          { id: 'D', text: 'Valvola polmonare (Pulmonary valve)', note: 'La valvola polmonare separa il ventricolo destro dal tronco polmonare.' },
          { id: 'E', text: 'Valvola atrionodale', note: '«Valvola atrionodale» è un distrattore inesistente nella terminologia dell’anatomia cardiaca umana.' }
        ],
        answer: 'C',
        workingMd: md`La valvola atrioventricolare destra possiede tre lembi (cuspidi) ed è chiamata valvola tricuspide; controlla il flusso sanguigno dall’atrio destro al ventricolo destro.`,
        lesson: 'La valvola tricuspide regola l’orifizio atrioventricolare destro, mentre la mitrale/bicuspide regola quello sinistro.'
      },
      {
        id: 'check-anat-3',
        title: 'Tipo di circuito omeostatico a feedback',
        topic: 'Omeostasi',
        stemMd: md`Quale meccanismo fisiologico è principalmente responsabile del mantenimento stabile della temperatura corporea interna e dei livelli di glucosio nel sangue?`,
        options: [
          { id: 'A', text: 'Circuiti a feedback negativo (Negative feedback loops)', note: '' },
          { id: 'B', text: 'Circuiti a feedback positivo (Positive feedback loops)', note: 'I circuiti a feedback positivo amplificano le variazioni allontanandole dal valore di riferimento, come avviene nella coagulazione del sangue o nel parto.' },
          { id: 'C', text: 'Attivazione enzimatica allosterica', note: 'La regolazione allosterica opera a livello molecolare sui singoli enzimi, non per l’omeostasi fisiologica sistemica.' },
          { id: 'D', text: 'Inibizione recettoriale competitiva', note: 'L’inibizione competitiva è un meccanismo farmacologico o biochimico, non un circuito di regolazione omeostatica.' },
          { id: 'E', text: 'Aumento unidirezionale dell’entropia', note: 'L’aumento dell’entropia è un principio termodinamico, non un meccanismo fisiologico di regolazione.' }
        ],
        answer: 'A',
        workingMd: md`I circuiti a feedback negativo contrastano le deviazioni dai valori fisiologici di riferimento (set point), garantendo la stabilità della temperatura corporea, del pH ematico e della glicemia.`,
        lesson: 'I circuiti a feedback negativo mantengono l’omeostasi fisiologica opponendosi alle deviazioni dai valori di riferimento.'
      }
    ],
    takeaways: [
      'I quattro tessuti primari sono epiteliale, connettivo, muscolare e nervoso.',
      'Il cuore alimenta una doppia circolazione: lato destro verso i polmoni, lato sinistro verso il corpo.',
      'Lo scambio gassoso negli alveoli avviene per diffusione semplice secondo i gradienti di pressione parziale.',
      'I circuiti a feedback negativo mantengono l’omeostasi fisiologica in tutti i sistemi di organi.'
    ],
    flashcards: [
      {
        front: md`Qual è la differenza tra arteria polmonare e vena polmonare?`,
        back: md`Le arterie polmonari trasportano sangue deossigenato dal cuore ai polmoni; le vene polmonari trasportano sangue ossigenato dai polmoni al cuore.`
      },
      {
        front: md`Che cosa caratterizza un circuito omeostatico a feedback negativo (negative feedback)?`,
        back: md`La risposta fisiologica contrasta e inverte la deviazione iniziale rispetto al valore di riferimento (set point).`
      },
      {
        front: md`Quali sono i quattro tipi di tessuti primari nell’anatomia umana?`,
        back: md`Tessuto epiteliale, tessuto connettivo, tessuto muscolare e tessuto nervoso.`
      },
      {
        front: md`In che modo l’insulina regola i livelli di glucosio nel sangue?`,
        back: md`L’insulina stimola le cellule bersaglio ad assorbire il glucosio dal circolo sanguigno e promuove la sintesi di glicogeno nel fegato.`
      },
      {
        front: md`Qual è la funzione dei dischi intercalari (intercalated discs) nel muscolo cardiaco?`,
        back: md`Contengono giunzioni comunicanti (gap junctions) che permettono un rapido accoppiamento elettrico e la contrazione sincronizzata dei cardiomiociti.`
      }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-anatomy-physiology' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
