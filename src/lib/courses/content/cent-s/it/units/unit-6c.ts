import { md, type Lesson } from '../../../../types';

export const chemLessonsItC: Lesson[] = [
  {
    slug: 'organic-functional-groups-and-applied-chemistry',
    title: 'Idrocarburi, gruppi funzionali e chimica applicata',
    metaTitle: 'Idrocarburi, gruppi e chimica applicata',
    summary: 'Esplora nomenclatura organica, gruppi funzionali, isomeria, tipi di reazione e stechiometria applicata.',
    minutes: 20,
    objectives: [
      'Identificare i principali gruppi funzionali organici, le regole di nomenclatura IUPAC e i tipi di isomeria.',
      'Riconoscere le reazioni organiche fondamentali tra cui sostituzione, addizione ed eliminazione.',
      'Applicare i principi chimici alla chimica ambientale e ai processi industriali.'
    ],
    practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-organic-applied' },
    teachMd: md`
### Chimica Organica e Gruppi Funzionali

La chimica organica si concentra sui composti del carbonio e sui loro gruppi funzionali (*functional groups*). Gli idrocarburi si classificano in sistemi alifatici (alcani, alcheni, alchini) e aromatici (derivati del benzene).
- Alcani (*alkanes*, $\text{C}_n\text{H}_{2n+2}$): idrocarburi saturi caratterizzati da legami singoli $C-C$ e atomi di carbonio ibridati $sp^3$ a geometria tetraedrica.
- Alcheni (*alkenes*, $\text{C}_n\text{H}_{2n}$): idrocarburi insaturi contenenti almeno un doppio legame carbonio-carbonio ($C=C$, ibridazione $sp^2$).
- Alchini (*alkynes*, $\text{C}_n\text{H}_{2n-2}$): idrocarburi insaturi contenenti almeno un triplo legame carbonio-carbonio ($C\equiv C$, ibridazione $sp$).

Principali gruppi funzionali contenenti ossigeno e azoto:
- Alcoli (*alcohols*): contengono il gruppo ossidrilico (*hydroxyl group*, $-OH$), suffisso *-olo*.
- Eteri (*ethers*): contengono un atomo di ossigeno legato a due gruppi alchilici ($R-O-R'$).
- Aldeidi (*aldehydes*) e Chetoni (*ketones*): contengono il gruppo carbonilico (*carbonyl group*, $C=O$), in posizione terminale per le aldeidi (suffisso *-ale*) e interna per i chetoni (suffisso *-one*).
- Acidi Carbossilici (*carboxylic acids*): contengono il gruppo carbossilico (*carboxyl group*, $-COOH$); sono acidi deboli con suffisso *-oico*.
- Ammine (*amines*): derivati organici dell’ammoniaca ($R-NH_2$, $R_2NH$, $R_3N$).

### Isomeria e Tipi di Reazione

Gli isomeri (*isomers*) condividono la stessa formula molecolare ma differiscono nella struttura o nella disposizione spaziale:
- Isomeri costituzionali (*constitutional isomers*): differiscono nella connettività degli atomi.
- Stereoisomeri (*stereoisomers*): presentano la stessa connettività atomica ma diversa orientazione spaziale (ad esempio, isomeri geometrici cis-trans attorno a doppi legami oppure enantiomeri chirali).

Reazioni organiche fondamentali:
- Sostituzione (*substitution*): rimpiazzo di un atomo o di un gruppo con un altro (tipica degli alcani e degli anelli aromatici).
- Addizione (*addition*): aggiunta di atomi attraverso un legame multiplo (caratteristica di alcheni e alchini).
- Eliminazione (*elimination*): rimozione di atomi con formazione di un legame multiplo (ad esempio, la disidratazione degli alcoli ad alcheni).

### Chimica Ambientale e Applicata

Gli argomenti di chimica applicata nel test CEnT-S comprendono la chimica dell’atmosfera, le piogge acide (*acid rain*), i gas serra (*greenhouse gases*) e i principi della chimica verde (*green chemistry*). Anidride carbonica, metano e vapore acqueo agiscono come gas serra assorbendo la radiazione infrarossa. Le piogge acide derivano dalla reazione del biossido di zolfo ($\text{SO}_2$) e degli ossidi di azoto ($\text{NO}_x$) con l’umidità atmosferica per formare acido solforico e acido nitrico.
    `,
    examples: [
      {
        id: 'example-functional-group',
        title: 'Identificazione dei Gruppi Funzionali',
        problemMd: md`Identificare i gruppi funzionali presenti nell'acido acetilsalicilico (aspirina), che presenta un anello benzenico sostituito con un gruppo estere ($\text{-OCOCH}_3$) e un gruppo acido carbossilico ($\text{-COOH}$).`,
        steps: [
          'Analisi della struttura: l’aspirina contiene un nucleo benzenico aromatico.',
          md`Identificazione del sostituente 1: il gruppo $-\text{COOH}$ è un **acido carbossilico** (*carboxylic acid*).`,
          md`Identificazione del sostituente 2: il gruppo $-\text{OCOCH}_3$ legato all’anello tramite l’ossigeno è un **estere** (*ester*).`,
          'Riepilogo dei gruppi funzionali: anello aromatico, acido carbossilico ed estere.'
        ],
        answerMd: md`L'aspirina contiene un anello aromatico, un gruppo acido carbossilico e un gruppo estere.`
      },
      {
        id: 'example-alkene-addition',
        title: 'Previsione dell’Alogenazione degli Alcheni',
        problemMd: md`Prevedere il prodotto organico principale formato quando l'etene ($\text{C}_2\text{H}_4$) reagisce con bromo molecolare ($\text{Br}_2$) in una reazione di addizione.`,
        steps: [
          md`Identificazione dell'insaturazione del reagente: l'etene contiene un doppio legame carbonio-carbonio ($C=C$).`,
          'Determinazione del tipo di reazione: gli alogeni danno addizione elettrofila (*electrophilic addition*) sul doppio legame degli alcheni.',
          'Rottura del legame pi greco e legame degli atomi di bromo: ciascun atomo di carbonio del doppio legame accetta un atomo di bromo.',
          md`Denominazione del prodotto: 1,2-dibromoetano ($\text{CH}_2\text{Br}-\text{CH}_2\text{Br}$).`
        ],
        answerMd: md`Il prodotto è l'1,2-dibromoetano, formato per addizione elettrofila attraverso il doppio legame.`
      }
    ],
    traps: [
      {
        title: 'Confondere gli Alcoli con gli Eteri',
        md: md`Gli alcoli possiedono un gruppo ossidrilico $-\text{OH}$ capace di formare legami a idrogeno, mentre gli eteri presentano un atomo di ossigeno legato tra due catene carboniose ($R-\text{O}-R'$), senza protoni ossidrilici.`
      },
      {
        title: 'Supporre che gli Alcani Diano Reazioni di Addizione',
        md: md`Gli alcani saturi vanno incontro a reazioni di sostituzione radicalica anziché di addizione, perché sono privi di legami $\pi$ disponibili per l'attacco elettrofilo.`
      }
    ],
    check: [
      {
        id: 'check-org-1',
        title: 'Formula molecolare generale degli alcani',
        topic: 'Idrocarburi',
        stemMd: md`Qual è la formula molecolare generale per gli alcani aciclici e saturi?`,
        options: [
          { id: 'A', text: md`$\text{C}_n\text{H}_{2n}$`, note: md`$\text{C}_n\text{H}_{2n}$ rappresenta gli alcheni aciclici con un doppio legame oppure i cicloalcani.` },
          { id: 'B', text: md`$\text{C}_n\text{H}_{2n+2}$`, note: '' },
          { id: 'C', text: md`$\text{C}_n\text{H}_{2n-2}$`, note: md`$\text{C}_n\text{H}_{2n-2}$ rappresenta gli alchini con un triplo legame oppure gli alcadieni.` },
          { id: 'D', text: md`$\text{C}_n\text{H}_{n}$`, note: md`Questa formula corrisponde a unità empiriche come il benzene ($\text{CH}$) anziché agli alcani saturi.` },
          { id: 'E', text: md`$\text{C}_n\text{H}_{2n+n}$`, note: 'Questa è una formula algebrica errata non utilizzata nella classificazione degli idrocarburi.' }
        ],
        answer: 'B',
        workingMd: md`Gli alcani aciclici saturi contengono il numero massimo possibile di atomi di idrogeno per atomo di carbonio, seguendo la formula molecolare generale $\text{C}_n\text{H}_{2n+2}$.`,
        lesson: md`Gli alcani saturi aciclici seguono la formula generale $\text{C}_n\text{H}_{2n+2}$.`
      },
      {
        id: 'check-org-2',
        title: 'Gruppo funzionale degli acidi carbossilici',
        topic: 'Gruppi Funzionali',
        stemMd: md`Quale gruppo funzionale caratterizza gli acidi carbossilici?`,
        options: [
          { id: 'A', text: md`$-\text{OH}$`, note: 'Il gruppo ossidrilico caratterizza gli alcoli, non gli acidi carbossilici.' },
          { id: 'B', text: md`$-\text{CHO}$`, note: 'Questo rappresenta il gruppo funzionale di un’aldeide.' },
          { id: 'C', text: md`$-\text{COOH}$`, note: '' },
          { id: 'D', text: md`$-\text{O}-$`, note: 'Un atomo di ossigeno legato tra due catene carboniose caratterizza gli eteri.' },
          { id: 'E', text: md`$-\text{NH}_2$`, note: 'Un gruppo amminico caratterizza le ammine organiche.' }
        ],
        answer: 'C',
        workingMd: md`Gli acidi carbossilici sono caratterizzati dal gruppo funzionale carbossilico ($\text{-COOH}$), che unisce un gruppo carbonilico ($C=O$) e un gruppo ossidrilico ($-\text{OH}$) sullo stesso atomo di carbonio.`,
        lesson: md`Il gruppo carbossilico ($\text{-COOH}$) definisce gli acidi carbossilici e conferisce proprietà debolmente acide.`
      },
      {
        id: 'check-org-3',
        title: 'Tipo di reazione caratteristica degli alcheni',
        topic: 'Reazioni Organiche',
        stemMd: md`Quale tipo di reazione chimica è caratteristico degli alcheni a causa del loro doppio legame carbonio-carbonio?`,
        options: [
          { id: 'A', text: 'Addizione elettrofila', note: '' },
          { id: 'B', text: 'Sostituzione radicalica', note: 'La sostituzione radicalica è caratteristica degli alcani saturi in presenza di radiazione UV.' },
          { id: 'C', text: 'Condensazione di esterificazione', note: 'L’esterificazione avviene tra acidi carbossilici e alcoli, non come reazione tipica dei semplici alcheni.' },
          { id: 'D', text: 'Scissione per idrolisi', note: 'L’idrolisi scinde legami mediante acqua, come in esteri o ammidi, anziché dare addizione su alcheni.' },
          { id: 'E', text: 'Scissione per saponificazione', note: 'La saponificazione indica l’idrolisi alcalina di grassi e trigliceridi.' }
        ],
        answer: 'A',
        workingMd: md`Gli alcheni possiedono un legame pi greco ($\pi$) reattivo nel loro doppio legame $C=C$, risultando suscettibili all'attacco di specie elettrofile nelle reazioni di addizione elettrofila.`,
        lesson: 'Gli alcheni vanno incontro a caratteristiche reazioni di addizione elettrofila attraverso i loro doppi legami.'
      }
    ],
    takeaways: [
      'Gli idrocarburi si suddividono in alcani saturi e in alcheni e alchini insaturi.',
      'I gruppi funzionali determinano la reattività chimica organica, inclusi alcoli, carbonili, acidi carbossilici e ammine.',
      'Gli isomeri condividono la formula molecolare ma differiscono nella connettività (costituzionali) o nella disposizione 3D (stereoisomeri).',
      md`I temi di chimica applicata includono i gas serra atmosferici e i precursori delle piogge acide come $\text{SO}_2$.`
    ],
    flashcards: [
      { front: 'Qual è il gruppo funzionale di un acido carbossilico?', back: md`$-\text{COOH}$` },
      { front: 'Qual è la formula generale degli alcani aciclici?', back: md`$\text{C}_n\text{H}_{2n+2}$` },
      { front: 'Quale tipo di reazione è tipico degli alcheni?', back: md`Reazioni di addizione attraverso il doppio legame $C=C$` },
      { front: 'Qual è la differenza tra un alcol e un etere?', back: 'Gli alcoli hanno gruppi ossidrilici, mentre gli eteri collegano un atomo di ossigeno tra due catene alchiliche.' },
      { front: 'Cosa provoca le piogge acide?', back: md`Emissioni di $\text{SO}_2$ e $\text{NO}_x$ che reagiscono con l'umidità atmosferica formando acidi.` }
    ],
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
