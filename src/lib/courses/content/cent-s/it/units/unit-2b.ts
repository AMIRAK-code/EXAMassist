import { md, type Lesson } from '../../../../types';

export const readingLessonsItB: Lesson[] = [
  {
    slug: 'cohesion-connectors-and-argument-flow',
    title: 'Connettivi discorsivi, riferimento e ruoli dei paragrafi',
    metaTitle: 'Connettivi discorsivi e coesione testuale',
    summary: 'Analizza la struttura dei paragrafi, i legami di coesione e i marcatori discorsivi che guidano il flusso argomentativo.',
    minutes: 20,
    objectives: [
      'Identificare il ruolo funzionale di specifici paragrafi all\'interno di un\'argomentazione complessiva.',
      'Tracciare le catene di riferimento di pronomi e dimostrativi oltre i confini delle frasi.',
      'Interpretare i marcatori discorsivi di concessione, contrasto e conseguenza logica.'
    ],
    teachMd: md`
### Analisi del flusso discorsivo e della coesione

La coesione (*cohesion*) si riferisce ai legami grammaticali e lessicali che uniscono le frasi in un testo unitario. Nei brani di lettura del CEnT-S, comprendere come i paragrafi si relazionano tra loro — attraverso concessione (*concession*), confutazione (*refutation*), esemplificazione o elaborazione — è fondamentale per rispondere alle domande sulla struttura complessiva del testo (*paragraph roles*).

I connettivi discorsivi (*discourse connectors*) segnalano la direzione dell'argomentazione. Riconoscere questi marcatori evita di interpretare erroneamente una svolta logica o un cambio di prospettiva dell'autore.

| Tipo di connettivo | Esempi comuni in inglese | Funzione logica |
| :--- | :--- | :--- |
| **Concessione** | $ \text{Although} $, $ \text{While} $, $ \text{Admittedly} $ | Riconosce un contro-punto prima di confutarlo o bilanciarlo |
| **Contrasto** | $ \text{However} $, $ \text{In contrast} $, $ \text{Conversely} $ | Sposta la direzione per presentare prove o prospettive opposte |
| **Elaborazione** | $ \text{Furthermore} $, $ \text{Indeed} $, $ \text{Moreover} $ | Rafforza il punto precedente con ulteriori prove |

### Metodo senza calcolatrice

Quando viene chiesta la funzione di un paragrafo o di una frase specifica:
1. Identifica la frase immediatamente precedente e quella immediatamente successiva al segmento analizzato.
2. Osserva il connettore di apertura della sezione bersaglio (ad esempio, $ \text{Consequently} $ indica una conseguenza; $ \text{Nevertheless} $ introduce un controargomento o una qualificazione).
3. Determina se la sezione introduce una nuova tesi, fornisce prove a supporto del paragrafo precedente oppure circoscrive e qualifica una generalizzazione precedente.
    `,
    examples: [
      {
        id: 'example-paragraph-role',
        title: 'Determinare la funzione di un paragrafo in un saggio',
        problemMd: md`
Leggi la seguente struttura di estratto in due paragrafi:
> **Paragrafo 1:** "For decades, economic historians argued that the Industrial Revolution was driven exclusively by sudden technological breakthroughs in textile machinery." *(Per decenni, gli storici dell'economia hanno sostenuto che la Rivoluzione Industriale fosse guidata esclusivamente da improvvise scoperte tecnologiche nei macchinari tessili.)*
> **Paragrafo 2:** "Recent archival studies, however, complicate this neat narrative by demonstrating that gradual improvements in transport infrastructure and domestic trade credit played an equally decisive role." *(Recenti studi d'archivio, tuttavia, complicano questa narrazione lineare dimostrando che progressi graduali nelle infrastrutture di trasporto e nel credito commerciale interno hanno svolto un ruolo altrettanto decisivo.)*
>
> **Domanda:** Qual è la funzione principale del Paragrafo 2 in relazione al Paragrafo 1?
        `,
        steps: [
          'Analizza il Paragrafo 1: stabilisce il consenso accademico tradizionale (le scoperte tecnologiche).',
          'Analizza il Paragrafo 2: si apre con "however" (tuttavia) e introduce studi d\'archivio che complicano la narrazione.',
          'Determina la relazione strutturale: il Paragrafo 2 qualifica e mette in discussione la visione tradizionale presentata nel Paragrafo 1.'
        ],
        answerMd: md`
Il Paragrafo 2 introduce controprove che modificano e sfidano il consenso storiografico tradizionale stabilito nel Paragrafo 1. L'errore comune è supporre che il Paragrafo 2 confuti completamente il Paragrafo 1, mentre in realtà ne complica e amplia la narrazione.
        `
      },
      {
        id: 'example-reference-chain',
        title: 'Tracciamento dei riferimenti dei pronomi dimostrativi',
        problemMd: md`
Leggi il seguente estratto:
> "Early cartographers relied heavily on travelers' oral accounts to map uncharted coastlines, knowing full well that these merchants often exaggerated distances. This methodological vulnerability persisted until standardized maritime chronometers were adopted." *(I primi cartografi facevano grande affidamento sui resoconti orali dei viaggiatori per mappare coste inesplorate, ben sapendo che tali mercanti esageravano spesso le distanze. Questa vulnerabilità metodologica persistette finché non furono adottati cronometri marittimi standardizzati.)*
>
> **Domanda:** Nel contesto, a cosa si riferisce "This methodological vulnerability"?
        `,
        steps: [
          'Individua l\'espressione dimostrativa "This methodological vulnerability" nella seconda frase.',
          'Risali alla frase precedente per identificare la debolezza della cartografia antica.',
          'Individua l\'affidamento a resoconti orali esagerati forniti dai mercanti in viaggio.'
        ],
        answerMd: md`
Si riferisce alla dipendenza dei cartografi dai resoconti orali esagerati dei mercanti nella mappatura delle coste. L'errore comune è collegarlo all'adozione dei cronometri, che in realtà risolse tale vulnerabilità.
        `
      }
    ],
    traps: [
      {
        title: 'Confondere la concessione con la confutazione',
        md: md`
Quando un autore scrive $ \text{While it is true that X, Y} $, sta concedendo X per rafforzare Y. I candidati scambiano spesso la proposizione concessiva per l'argomento principale dell'autore, finendo per selezionare l'esatto opposto della tesi del brano.
        `
      },
      {
        title: 'Errata identificazione degli antecedenti dei pronomi',
        md: md`
I pronomi e i sintagmi dimostrativi come $ \text{this} $ o $ \text{such methods} $ riassumono spesso un'intera proposizione precedente. Assicurati di ricondurre l'antecedente alla proposizione corretta anziché al solo sostantivo immediatamente precedente.
        `
      }
    ],
    check: [
      {
        id: 'check-cohesion-1',
        title: 'Funzione dei paragrafi di transizione',
        topic: 'Lettura - Ruoli dei paragrafi',
        stimulusMd: md`
Leggi l'estratto strutturale:
> **Paragrafo 1:** "Traditional aesthetic theory categorized art primarily through its capacity to imitate natural beauty with faithful precision." *(La teoria estetica tradizionale categorizzava l'arte principalmente attraverso la sua capacità di imitare la bellezza naturale con fedele precisione.)*
> **Paragrafo 2:** "Yet with the advent of photography in the nineteenth century, mimetic representation ceased to be the defining benchmark of artistic mastery." *(Tuttavia, con l'avvento della fotografia nel XIX secolo, la rappresentazione mimetica cessò di essere il parametro di riferimento della maestria artistica.)*
        `,
        stemMd: md`
In che modo il Paragrafo 2 funziona in relazione al Paragrafo 1?
        `,
        options: [
          { id: 'A', text: 'Fornisce ulteriori esempi biografici di artisti tradizionali.', note: 'Il Paragrafo 2 introduce la fotografia e si discosta dall\'imitazione tradizionale, non presenta esempi biografici.' },
          { id: 'B', text: 'Introduce un catalizzatore storico che ha scardinato la teoria estetica tradizionale esposta nel Paragrafo 1.', note: '' },
          { id: 'C', text: 'Ribadisce le affermazioni del Paragrafo 1 usando una terminologia identica.', note: 'Il Paragrafo 2 introduce una tendenza contraria (la fotografia) che modifica il criterio di riferimento.' },
          { id: 'D', text: 'Dimostra che la teoria estetica tradizionale è rimasta indiscussa per tutto il XIX secolo.', note: 'È contraddetto dal testo, secondo cui la rappresentazione mimetica cessò di essere il parametro di riferimento.' },
          { id: 'E', text: 'Delinea una teoria economica della valutazione del mercato dell\'arte.', note: 'Il brano riguarda la teoria estetica e la maestria artistica, non la valutazione economica di mercato.' }
        ],
        answer: 'B',
        workingMd: md`
Il Paragrafo 1 espone la teoria tradizionale (imitazione), mentre il Paragrafo 2 introduce un catalizzatore storico (la fotografia), introdotto da "Yet", che scardina questa premessa.
        `,
        lesson: 'Riconosci come i cambiamenti tecnologici esterni mettano in discussione i paradigmi teorici consolidati.'
      },
      {
        id: 'check-cohesion-2',
        title: 'Interpretazione dei marcatori concessivi',
        topic: 'Lettura - Connettivi discorsivi',
        stimulusMd: md`
Leggi il breve estratto:
> "Admittedly, centralized bureaucratic planning accelerated heavy infrastructure development in the post-war decades; however, it consistently stifled grassroots regional innovation." *(Bisogna ammettere che la pianificazione burocratica centralizzata accelerò lo sviluppo delle infrastrutture pesanti nei decenni del dopoguerra; tuttavia, soffocò costantemente l'innovazione regionale di base.)*
        `,
        stemMd: md`
Qual è il principale scopo retorico dell'autore in questa frase?
        `,
        options: [
          { id: 'A', text: 'Elogiare incondizionatamente la pianificazione burocratica centralizzata come un successo totale.', note: 'L\'autore limita subito il merito con un netto contrasto ("however... stifled innovation").' },
          { id: 'B', text: 'Riconoscere un beneficio limitato della pianificazione centrale evidenziandone al contempo una grave conseguenza negativa.', note: '' },
          { id: 'C', text: 'Dimostrare che lo sviluppo infrastrutturale e l\'innovazione regionale siano processi identici.', note: 'Il testo li pone in opposizione: infrastrutture accelerate contro innovazione soffocata.' },
          { id: 'D', text: 'Sostenere che nei decenni del dopoguerra non vi sia stato alcuno sviluppo infrastrutturale.', note: 'È contraddetto dalla concessione esplicita secondo cui lo sviluppo delle infrastrutture fu accelerato.' },
          { id: 'E', text: 'Liquidare la pianificazione burocratica del dopoguerra come interamente fittizia.', note: 'L\'autore tratta la pianificazione come un fenomeno storico reale con esiti contrastanti.' }
        ],
        answer: 'B',
        workingMd: md`
I connettori "Admittedly... however" strutturano una concessione (accelerazione delle infrastrutture) seguita dalla critica centrale (soffocamento dell'innovazione).
        `,
        lesson: 'I marcatori concessivi bilanciano ammissioni circoscritte rispetto alle argomentazioni critiche principali.'
      },
      {
        id: 'check-cohesion-3',
        title: 'Risoluzione dei riferimenti pronominali',
        topic: 'Lettura - Legami di coesione',
        stimulusMd: md`
Leggi il breve estratto:
> "Early twentieth-century novelists frequently abandoned linear chronological plotting in favor of stream-of-consciousness interior monologues. This stylistic rebellion alienated conservative literary critics but galvanized avant-garde circles." *(I romanzieri dell'inizio del XX secolo abbandonarono frequentemente la trama cronologica lineare a favore di monologhi interiori in flusso di coscienza. Questa ribellione stilistica alienò i critici letterari conservatori, ma galvanizzò i circoli d'avanguardia.)*
        `,
        stemMd: md`
Nel contesto, a cosa si riferisce "This stylistic rebellion"?
        `,
        options: [
          { id: 'A', text: 'All\'abbandono della trama cronologica lineare a favore dei monologhi in flusso di coscienza.', note: '' },
          { id: 'B', text: 'Ai critici letterari conservatori che difendevano le strutture del romanzo vittoriano tradizionale.', note: 'I critici furono alienati dalla ribellione, non costituiscono la ribellione stessa.' },
          { id: 'C', text: 'Alle accademie istituzionali che regolavano gli standard editoriali del Novecento.', note: 'Le istituzioni non sono menzionate; l\'espressione si riferisce alla nuova tecnica narrativa.' },
          { id: 'D', text: 'Al collasso finanziario delle case editrici all\'inizio del ventesimo secolo.', note: 'L\'estratto tratta stile e forma letteraria, non il collasso finanziario dell\'editoria.' },
          { id: 'E', text: 'Alla rinascita delle trame cronologiche lineari nei circoli d\'avanguardia.', note: 'I romanzieri abbandonarono la trama lineare, non la rilanciarono.' }
        ],
        answer: 'A',
        workingMd: md`
"This stylistic rebellion" riassume l'azione precedente: l'abbandono della trama cronologica lineare a favore dei monologhi interiori in flusso di coscienza.
        `,
        lesson: 'Risolvi sempre le espressioni riassuntive dimostrative risalendo all\'azione centrale descritta nella frase precedente.'
      }
    ],
    takeaways: [
      md`I connettivi discorsivi come $ \text{however} $ e $ \text{although} $ determinano lo snodo logico di un'argomentazione.`,
      'Le relazioni tra paragrafi comportano spesso la messa in discussione, la qualificazione o l\'esemplificazione di affermazioni precedenti.',
      'I pronomi dimostrativi riassumono intere proposizioni anziché singoli sostantivi isolati.',
      'Non confondere mai una proposizione introduttiva concessiva con la conclusione finale dell\'autore.'
    ],
    flashcards: [
      {
        front: 'Qual è la funzione di un marcatore concessivo come "Admittedly" o "While"?',
        back: 'Riconoscere un contro-punto parziale prima di introdurre l\'argomentazione principale o il bilanciamento dell\'autore.'
      },
      {
        front: 'Come si determina il ruolo strutturale di un paragrafo?',
        back: 'Esaminando il connettore di apertura transizionale e il modo in cui sviluppa o modifica il paragrafo precedente.'
      },
      {
        front: 'A cosa si riferisce di norma un sintagma dimostrativo come "This shift"?',
        back: 'All\'azione principale o alla transizione concettuale descritta nella frase o proposizione immediatamente precedente.'
      },
      {
        front: 'Perché i connettori di contrasto sono cruciali nella comprensione del testo?',
        back: 'Segnalano una svolta netta nell\'argomentazione dell\'autore, separando il consenso di fondo dalle nuove critiche.'
      },
      {
        front: 'Come influenzano il flusso di un saggio i marcatori di elaborazione?',
        back: 'Rafforzano il punto precedente con ulteriori prove di supporto o riformulazioni più incisive.'
      }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-reading', skill: 'cents-read-structure-relations' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  },
  {
    slug: 'vocabulary-register-and-figurative-sense',
    title: 'Lessico nel contesto, registro e sfumatura figurativa',
    metaTitle: 'Lessico, registro e sfumatura figurativa',
    summary: 'Deduci i significati precisi nel contesto, valuta i registri formali e giornalistici e interpreta le espressioni figurative.',
    minutes: 20,
    objectives: [
      'Determinare la definizione contestuale precisa di parole polisemiche in testi letterari e giornalistici.',
      'Distinguere tra registri accademici formali ed espressioni colloquiali o giornalistiche.',
      'Interpretare metafore e immagini figurative evitando fraintendimenti letterali.'
    ],
    teachMd: md`
### Lessico, registro e sfumatura figurativa

Nella comprensione del testo del CEnT-S, i quesiti lessicali (*vocabulary in context*) raramente verificano definizioni rare da dizionario; piuttosto, valutano la capacità di stabilire che cosa significhi una parola comune o specialistica *nello specifico contesto* del brano. Inoltre, i testi spaziano tra diversi registri (*register*) — dalla prosa letteraria ottocentesca ai saggi giornalistici contemporanei — richiedendo attenzione al tono e alla connotazione.

Nell'analizzare il lessico nel contesto, applica la tecnica della sostituzione: inserisci ciascuna opzione al posto della parola bersaglio e verifica quale scelta conservi sia l'esatta denotazione sia il tono valutativo della frase.

| Tipo di registro | Caratteristiche | Contesto tipico nel CEnT-S |
| :--- | :--- | :--- |
| **Letterario / Poetico** | Immagini figurative (*figurative imagery*), sintassi elevata, metafora | Estratti di prosa della fine del XIX o del XX secolo |
| **Giornalistico** | Diretto, persuasivo, analitico, contemporaneo | Editoriali e saggi culturali dell'ultimo decennio |
| **Accademico** | Terminologia precisa, qualificatori oggettivi, stile formale | Sintesi di saggistica scientifica o storica |

### Metodo senza calcolatrice

1. Individua la parola bersaglio nel brano e leggi una frase intera prima e una dopo per definire il suo campo semantico locale.
2. Scarta le opzioni che propongono significati letterali da dizionario incompatibili con la metafora figurativa presente nel testo.
3. Verifica l'opzione scelta rileggendo la frase con il termine sostituito per accertare la coerenza sintattica e semantica.
    `,
    examples: [
      {
        id: 'example-vocab-context',
        title: 'Interpretare parole polisemiche nella prosa letteraria',
        problemMd: md`
Leggi il seguente estratto letterario:
> "As the negotiations dragged into their fourth week, the diplomat's initial optimism began to **erode**, leaving behind a hardened skepticism that brooked no compromise." *(Mentre i negoziati si protraevano nella quarta settimana, l'ottimismo iniziale del diplomatico iniziò a erodersi, lasciando spazio a un duro scetticismo che non ammetteva compromessi.)*
>
> **Domanda:** Nel contesto dell'estratto, che cosa significa più approssimativamente il termine **erode**?
        `,
        steps: [
          'Esamina il contesto: l\'ottimismo è sottoposto a logoramento durante quattro settimane di negoziati.',
          'Valuta l\'immagine metaforica dell\'erosione (consumo graduale di terra o roccia).',
          'Seleziona la definizione corrispondente a una diminuzione o a un indebolimento graduale.'
        ],
        answerMd: md`
Significa consumarsi o diminuire gradualmente. L'errore frequente è scegliere un'accezione di distruzione fisica immediata, come demolire o frantumare, trascurando la sfumatura progressiva legata al logoramento diplomatico.
        `
      },
      {
        id: 'example-figurative-nuance',
        title: 'Decodificare immagini metaforiche nel giornalismo',
        problemMd: md`
Leggi il seguente estratto giornalistico:
> "Central bank interventions acted as a financial **scaffolding** during the crisis, propping up distressed institutions until market liquidity could naturally stabilize." *(Gli interventi della banca centrale agirono come un'impalcatura finanziaria durante la crisi, sostenendo le istituzioni in difficoltà finché la liquidità di mercato non poté stabilizzarsi naturalmente.)*
>
> **Domanda:** Nel contesto, che cosa esprime la metafora di **scaffolding**?
        `,
        steps: [
          'Analizza la funzione fisica di uno scaffolding (impalcatura): struttura di sostegno temporanea durante una costruzione o riparazione.',
          'Trasferisci tale funzione agli interventi della banca centrale durante una crisi finanziaria.',
          'Stabilisci che gli interventi fornirono un supporto strutturale temporaneo ed essenziale, non una sostituzione permanente.'
        ],
        answerMd: md`
"Scaffolding" esprime un sostegno temporaneo e di rinforzo in una fase di vulnerabilità strutturale. L'errore comune è ritenere che si riferisca a una ricostruzione architettonica permanente o a una facciata decorativa.
        `
      }
    ],
    traps: [
      {
        title: 'La trappola della prima definizione del dizionario',
        md: md`
Chi sostiene il test sceglie spesso la definizione da dizionario più diffusa di un termine anziché l'accezione contestuale specifica richiesta dal brano. Verifica sempre la parola nell'immediato contesto della frase.
        `
      },
      {
        title: 'Fraintendimento letterale delle metafore',
        md: md`
Quando l'autore usa un linguaggio figurativo (*figurative language*), i distrattori propongono spesso interpretazioni letterali che ignorano il trasferimento metaforico di significato.
        `
      }
    ],
    check: [
      {
        id: 'check-vocab-1',
        title: 'Significato contestuale nel giornalismo',
        topic: 'Lettura - Lessico nel contesto',
        stimulusMd: md`
Leggi il breve estratto:
> "Despite mounting public skepticism, the investigative committee decided to **pierce** the veil of corporate secrecy surrounding supply chain audits." *(Nonostante il crescente scetticismo pubblico, la commissione d'inchiesta decise di squarciare il velo di segretezza aziendale attorno alle verifiche sulla filiera.)*
        `,
        stemMd: md`
Come usato nell'estratto, che cosa significa più approssimativamente il verbo **pierce**?
        `,
        options: [
          { id: 'A', text: 'Forare fisicamente con uno strumento chirurgico affilato.', note: 'La perforazione fisica letterale è errata nel contesto metaforico di un\'indagine sulla segretezza aziendale.' },
          { id: 'B', text: 'Penetrare e svelare ciò che è occultato o nascosto.', note: '' },
          { id: 'C', text: 'Costruire una barriera fisica attorno ai documenti riservati.', note: 'Squarciare un velo significa rimuovere le barriere, non costruirle.' },
          { id: 'D', text: 'Amplificare le campagne pubblicitarie aziendali.', note: 'La commissione ha indagato sulla segretezza, non ha amplificato la pubblicità.' },
          { id: 'E', text: 'Sciogliere definitivamente le strutture societarie legali.', note: 'Superare la segretezza è un atto d\'indagine, non lo scioglimento giuridico delle società.' }
        ],
        answer: 'B',
        workingMd: md`
"Pierce the veil" è un'espressione figurativa che indica il penetrare una barriera che occulta e il rivelare informazioni nascoste, in accordo con l'Opzione B.
        `,
        lesson: 'Guarda oltre i significati letterali per cogliere l\'immagine metaforica dello svelamento di informazioni nascoste.'
      },
      {
        id: 'check-vocab-2',
        title: 'Valutazione del registro e del tono',
        topic: 'Lettura - Analisi del registro',
        stimulusMd: md`
Leggi il breve estratto:
> "The essayist deploys a biting, polemical prose style that brooks no dissent, treating opposing philosophical schools with undisguised contempt." *(Il saggista impiega uno stile di prosa tagliente e polemico che non ammette dissenso, trattando le scuole filosofiche avverse con disprezzo palese.)*
        `,
        stemMd: md`
Quale delle seguenti opzioni descrive meglio il registro e il tono dello stile esaminato?
        `,
        options: [
          { id: 'A', text: 'Resoconto scientifico distaccato, clinico e rigorosamente oggettivo.', note: 'È contraddetto dai riferimenti a uno stile polemico tagliente e a un disprezzo palese.' },
          { id: 'B', text: 'Aggressivamente argomentativo e inflessibile nella propria posizione di parte.', note: '' },
          { id: 'C', text: 'Indagine accademica esitante, speculativa e modesta.', note: 'Uno stile che non tollera dissenso e usa una polemica tagliente non è né esitante né modesto.' },
          { id: 'D', text: 'Narrazione colloquiale e umoristica pensata per l\'infanzia.', note: 'La polemica filosofica è formale e conflittuale, non un racconto per bambini.' },
          { id: 'E', text: 'Sintesi biografica neutrale priva di giudizi di valore.', note: 'Il testo evidenzia polemica tagliente e disprezzo, elementi fortemente valutativi.' }
        ],
        answer: 'B',
        workingMd: md`
Termini come "polemical" (polemico), "brooks no dissent" (non ammette dissenso) e "contempt" (disprezzo) indicano un registro aggressivo, inflessibile e polemico.
        `,
        lesson: 'Collega gli aggettivi descrittivi del testo (polemico, disprezzo) ai corrispondenti toni valutativi nelle opzioni.'
      },
      {
        id: 'check-vocab-3',
        title: 'Interpretazione della sfumatura figurativa',
        topic: 'Lettura - Linguaggio figurativo',
        stimulusMd: md`
Leggi il breve estratto:
> "Her literary criticism was not a blunt axe meant to fell opposing theories, but a scalpel designed to dissect the delicate tendons of their underlying arguments." *(La sua critica letteraria non era una scure smussata destinata ad abbattere le teorie avverse, ma un bisturi concepito per dissezionare i delicati tendini delle loro argomentazioni di fondo.)*
        `,
        stemMd: md`
Che cosa trasmette il contrasto tra una scure e un bisturi riguardo al suo approccio critico?
        `,
        options: [
          { id: 'A', text: 'Era distruttivo e indiscriminatamente rovinoso verso tutta la letteratura.', note: 'Una scure distrugge indiscriminatamente, ma il testo contrappone il suo metodo proprio a una scure.' },
          { id: 'B', text: 'Era preciso, analitico e meticoloso invece che rozzamente conflittuale.', note: '' },
          { id: 'C', text: 'Si basava soprattutto su dati medici empirici anziché sull\'analisi testuale.', note: 'Il bisturi è una metafora della dissezione testuale accurata, non di vera chirurgia medica.' },
          { id: 'D', text: 'Era lento, esitante e infine inefficace nel modificare le opinioni accademiche.', note: 'Un bisturi seziona con destrezza e precisione, non in modo inefficace.' },
          { id: 'E', text: 'Si concentrava esclusivamente sui trattati chirurgici del XIX secolo.', note: 'Gli strumenti citati sono metafore riferite alla critica letteraria delle teorie.' }
        ],
        answer: 'B',
        workingMd: md`
La scure rappresenta attacchi rozzi e distruttivi, mentre il bisturi rappresenta un'analisi intellettuale precisa e meticolosa. L'Opzione B coglie questo contrasto figurativo.
        `,
        lesson: 'I confronti metaforici contrappongono la distruzione grossolana alla raffinata precisione analitica.'
      }
    ],
    takeaways: [
      'Valuta sempre i vocaboli nel loro specifico contesto locale anziché affidarti solo alla prima definizione del dizionario.',
      'Riconosci i registri che spaziano dalla prosa accademica formale al giornalismo polemico e alla metafora letteraria.',
      'Interpreta le immagini figurative trasferendo le proprietà fisiche a concetti intellettuali astratti.',
      'Verifica le definizioni candidate sostituendole direttamente nella frase originale.'
    ],
    flashcards: [
      {
        front: 'Perché affidarsi solo alla definizione principale del dizionario è rischioso nei test di lettura?',
        back: 'Molte parole sono polisemiche e assumono sfumature contestuali specifiche diverse dalla loro accezione più comune.'
      },
      {
        front: 'Come conviene affrontare le espressioni metaforiche nella comprensione del testo?',
        back: 'Traducendo le proprietà fisiche della metafora (ad esempio impalcatura o bisturi) nei corrispondenti significati concettuali astratti.'
      },
      {
        front: 'Che cosa distingue un registro accademico da un registro giornalistico polemico?',
        back: 'La prosa accademica ricerca una qualificazione oggettiva, mentre il giornalismo polemico impiega una presa di posizione tagliente e conflittuale.'
      },
      {
        front: 'Come si verifica se una sostituzione lessicale è corretta?',
        back: 'Rileggendo la frase con il termine sostituito per confermare sia l\'esattezza denotativa sia il mantenimento del tono.'
      },
      {
        front: 'Che cosa richiede l\'analisi di una parola polisemica?',
        back: 'La lettura delle frasi circostanti per individuare l\'esatto campo semantico inteso dall\'autore.'
      }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-reading', skill: 'cents-read-vocabulary-register' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
