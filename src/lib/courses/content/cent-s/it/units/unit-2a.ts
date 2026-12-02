import { md, type Lesson } from '../../../../types';

export const readingUnitMetaIt = {
  slug: 'reading-and-comprehension',
  title: 'Comprensione del testo',
  summary: 'Dieci quesiti QCER B2 in 30 minuti su saggistica, prosa letteraria dal tardo Ottocento e giornalismo degli ultimi dieci anni.'
};

export const readingLessonsItA: Lesson[] = [
  {
    slug: 'explicit-claims-and-abstraction',
    title: 'Affermazioni esplicite, tesi centrali e limiti di portata',
    metaTitle: 'Affermazioni esplicite, tesi e limiti',
    summary: 'Individua asserzioni esplicite, tesi argomentative centrali e precisi limiti di portata nei testi saggistici di livello QCER B2.',
    minutes: 20,
    objectives: [
      'Individuare dettagli espliciti e asserzioni dirette senza fraintenderne i limiti di validità.',
      'Distinguere tra la tesi centrale (main thesis) e gli esempi probatori di supporto.',
      'Riconoscere i modificatori restrittivi che delimitano la portata di un\'affermazione dell\'autore.'
    ],
    teachMd: md`
### Comprendere affermazioni esplicite e limiti di portata

Nella prova di *Reading and Comprehension* del CEnT-S, i candidati si confrontano spesso con brani di saggistica adattati da saggi culturali, editoriali e sintesi accademiche. Un requisito fondamentale è distinguere ciò che un testo asserisce esplicitamente da ciò che il lettore potrebbe dedurre o dare per scontato. Ogni affermazione esplicita vale soltanto entro i confini precisi fissati dall'autore.

Quando analizzi un brano per individuare la tesi principale (*main thesis*) e le affermazioni esplicite (*explicit claims*), segui un metodo sistematico:
1. Esamina rapidamente il paragrafo iniziale e quello finale per isolare la tesi portante o il problema centrale.
2. Sottolinea o annota i qualificatori espliciti come $ \text{largely} $ (in larga misura), $ \text{predominantly} $ (prevalentemente), $ \text{under specific conditions} $ (in condizioni specifiche), oppure termini assoluti come $ \text{never} $ (mai) e $ \text{always} $ (sempre).
3. Controlla se l'affermazione proposta in un'opzione sia dichiarata direttamente nel testo o se trasformi in modo indebito un dettaglio circoscritto in una regola universale.

| Elemento del testo | Funzione nell'argomentazione | Trabocchetto CEnT-S da evitare |
| :--- | :--- | :--- |
| **Tesi iniziale** | Stabilisce l'asserzione centrale e l'orientamento | Trattare un contesto storico come legge immutabile |
| **Clausola qualificativa** | Limita la portata (es. $ \text{in urban economies} $) | Ignorare la restrizione e scegliere un'opzione troppo estesa |
| **Dettaglio probatorio** | Sostiene la tesi con un esempio specifico | Scambiare un caso studio illustrativo per la tesi principale |

### Metodo senza calcolatrice

Poiché il CEnT-S è un test al computer a tempo, devi evitare di rileggere interamente i paragrafi. Prima di osservare il brano, leggi attentamente la domanda (*question stem*). Individua subito se il quesito richiede un fatto dichiarato esplicitamente (*according to the text*) oppure l'argomento principale (*the author's primary assertion*).

Se la domanda riguarda un dettaglio esplicito, individua la frase esatta che contiene la parola chiave e verifica che l'opzione rispecchi fedelmente il significato senza alterare i modificatori. Se invece la domanda riguarda la tesi principale, sintetizza le affermazioni di apertura e chiusura tralasciando gli aneddoti intermedi.
    `,
    examples: [
      {
        id: 'example-explicit-thesis',
        title: 'Individuare la tesi centrale in un saggio culturale',
        problemMd: md`
Leggi il seguente estratto da un saggio culturale contemporaneo:
> "While digital archives have democratized access to rare manuscripts, they have concurrently transformed historical scholarship from a tactile engagement with physical artifacts into an exercise in remote metadata retrieval. Scholars no longer experience the tactile resistance of paper, yet this loss is largely compensated by unprecedented breadth of comparison."
>
> **Domanda:** Secondo l'estratto, qual è la posizione principale dell'autore riguardo agli archivi digitali?
        `,
        steps: [
          'Individua la duplice valutazione dell\'autore: democratizzazione e ampiezza di confronto rispetto alla perdita del contatto tattile.',
          'Esamina il connettore di bilanciamento "While... yet this loss is largely compensated by...".',
          'Concludi che l\'autore considera la trasformazione nel complesso compensata positivamente anziché un declino assoluto.'
        ],
        answerMd: md`
L'autore afferma che, sebbene il contatto fisico con i manoscritti vada perduto, questo cambiamento è ampiamente compensato da una possibilità di confronto senza precedenti. L'errore tipico è scegliere un'opzione secondo cui gli archivi digitali avrebbero rovinato del tutto la ricerca storica, ignorando l'esplicita qualificazione compensativa espressa dall'autore.
        `
      },
      {
        id: 'example-scope-boundary',
        title: 'Riconoscere i limiti di portata nella prosa saggistica',
        problemMd: md`
Leggi il seguente segmento di testo:
> "In post-war industrial economies across Western Europe, urbanization accelerated labor migration, generating severe housing deficits that municipal authorities struggled to address before 1960."
>
> **Domanda:** Quale delle seguenti affermazioni è esplicitamente supportata dal testo?
        `,
        steps: [
          'Individua i precisi confini geografici e temporali: economie industriali dell\'Europa occidentale nel dopoguerra, prima del 1960.',
          'Valuta le opzioni distinguendo le generalizzazioni arbitrarie dalle corrispondenze testuali esatte.',
          'Seleziona l\'opzione che circoscrive la carenza di alloggi alle autorità municipali dell\'Europa occidentale prima del 1960.'
        ],
        answerMd: md`
Le carenze abitative si verificarono nei centri urbani delle economie industriali dell'Europa occidentale del dopoguerra prima del 1960. L'errore più comune consiste nell'estendere questa situazione a scala globale o a decenni successivi non menzionati nel brano.
        `
      }
    ],
    traps: [
      {
        title: 'Estendere prove locali a regole universali',
        md: md`
I candidati cadono spesso nella trappola di opzioni che isolano un esempio specifico o un caso studio citato in un paragrafo presentandolo come una legge universale valida per l'intero testo. Verifica sempre se l'autore abbia introdotto il punto soltanto come caso illustrativo.
        `
      },
      {
        title: 'Ignorare modificatori e qualificatori',
        md: md`
I distrattori eliminano spesso qualificatori decisivi come $ \text{frequently} $ (frequentemente), $ \text{some} $ (alcuni) o $ \text{in certain contexts} $ (in certi contesti), trasformando un'osservazione sfumata dell'autore in un'affermazione assoluta e quindi falsa.
        `
      }
    ],
    check: [
      {
        id: 'check-explicit-1',
        title: 'Verifica di dettagli espliciti e limiti di portata',
        topic: 'Lettura - Affermazioni esplicite',
        stimulusMd: md`
Leggi il breve estratto:
> "Although municipal recycling initiatives in Northern European capitals achieved high participation rates during the 1990s, industrial waste reduction policies lagged behind residential schemes until stricter European Union directives took effect in 2005."
        `,
        stemMd: md`
Secondo il testo, che cosa era vero riguardo alle politiche di riduzione dei rifiuti industriali prima del 2005?
        `,
        options: [
          { id: 'A', text: 'Procedevano di pari passo con i piani di riciclaggio residenziale in tutte le regioni europee.', note: 'Contraddetto dal testo, secondo cui le politiche industriali erano rimaste indietro rispetto ai piani residenziali.' },
          { id: 'B', text: 'Erano in ritardo rispetto ai piani di riciclaggio residenziale fino all\'entrata in vigore delle direttive dell\'Unione Europea.', note: '' },
          { id: 'C', text: 'Furono completamente abbandonate dalle autorità municipali dell\'Europa settentrionale.', note: 'Il testo afferma che erano in ritardo, non che fossero state abbandonate.' },
          { id: 'D', text: 'Raggiunsero tassi di partecipazione più elevati rispetto alle iniziative di riciclaggio residenziale.', note: 'Questa opzione inverte il rapporto dichiarato esplicitamente nel brano.' },
          { id: 'E', text: 'Erano regolate direttamente dalle iniziative municipali di riciclaggio a partire dal 1990.', note: 'Le iniziative municipali riguardavano la partecipazione residenziale, mentre il cambiamento industriale fu spinto dalle direttive UE.' }
        ],
        answer: 'B',
        workingMd: md`
Il brano afferma esplicitamente che "industrial waste reduction policies lagged behind residential schemes until stricter European Union directives took effect in 2005". L'opzione B riproduce fedelmente questa affermazione senza alterarne i confini temporali.
        `,
        lesson: 'Fai sempre corrispondere esattamente i qualificatori temporali e relazionali tra il brano e l\'opzione corretta.'
      },
      {
        id: 'check-explicit-2',
        title: 'Distinguere la tesi dall\'esempio',
        topic: 'Lettura - Tesi principale',
        stimulusMd: md`
Leggi il breve estratto:
> "While the introduction of the movable-type printing press in the fifteenth century accelerated vernacular literacy across merchant classes, its immediate effect on rural agrarian communities was negligible. The overarching transformation of European literacy remained tied to broader schooling reforms over the following two centuries."
        `,
        stemMd: md`
Quale delle seguenti opzioni esprime meglio la tesi principale dell'estratto?
        `,
        options: [
          { id: 'A', text: 'La stampa a caratteri mobili eliminò immediatamente l\'analfabetismo in tutta l\'Europa rurale.', note: 'Contraddetto dal testo, che precisa come l\'effetto immediato sulle comunità rurali fu trascurabile.' },
          { id: 'B', text: 'I ceti mercantili rifiutarono la letteratura in volgare a favore dei manoscritti latini.', note: 'Il testo afferma al contrario che l\'alfabetizzazione in volgare tra i mercanti fu accelerata.' },
          { id: 'C', text: 'La trasformazione complessiva dell\'alfabetizzazione dipese dalle successive riforme scolastiche più che dalla sola stampa.', note: '' },
          { id: 'D', text: 'Le stamperie del XV secolo erano destinate esclusivamente alle comunità agrarie rurali.', note: 'Le comunità rurali ebbero benefici immediati trascurabili e il testo non dice che la stampa fosse destinata a loro.' },
          { id: 'E', text: 'Le riforme scolastiche precedettero di due secoli l\'invenzione della stampa a caratteri mobili.', note: 'Il testo colloca le riforme scolastiche nei due secoli successivi all\'introduzione della stampa.' }
        ],
        answer: 'C',
        workingMd: md`
La concessione iniziale sull'alfabetizzazione dei ceti mercantili ha valore illustrativo, mentre la frase finale stabilisce la tesi principale: la trasformazione su larga scala dell'alfabetizzazione europea dipese dalle successive riforme scolastiche.
        `,
        lesson: 'Distingui tra esempi storici circoscritti e la conclusione generale formulata dall\'autore.'
      },
      {
        id: 'check-explicit-3',
        title: 'Valutare le condizioni qualificative',
        topic: 'Lettura - Limiti di portata',
        stimulusMd: md`
Leggi il breve estratto:
> "Public libraries in nineteenth-century industrial towns functioned primarily as moral anchors for working-class men, whereas twentieth-century municipal branches evolved into open educational resource centers serving diverse demographic segments."
        `,
        stemMd: md`
Secondo il testo, in che modo le biblioteche pubbliche dell'Ottocento differivano dalle sedi comunali del Novecento?
        `,
        options: [
          { id: 'A', text: 'Le biblioteche ottocentesche servivano in modo equo fasce demografiche eterogenee.', note: 'Furono le sedi del Novecento a servire fasce diverse; quelle dell\'Ottocento si rivolgevano soprattutto agli operai.' },
          { id: 'B', text: 'Le biblioteche del Novecento abbandonarono del tutto la missione educativa.', note: 'Il testo afferma invece che si evolvettero in centri aperti di risorse educative.' },
          { id: 'C', text: 'Le biblioteche dell\'Ottocento fungevano principalmente da punti di riferimento morali per gli uomini della classe operaia.', note: '' },
          { id: 'D', text: 'Le sedi comunali del Novecento operavano esclusivamente in centri agrari rurali.', note: 'Il testo le contrappone alle città industriali ottocentesche senza confinare le sedi del Novecento alle aree rurali.' },
          { id: 'E', text: 'Le biblioteche pubbliche non subirono alcuna evoluzione funzionale tra Ottocento e Novecento.', note: 'Contraddetto dal contrasto esplicito descritto nel testo tra le funzioni dei due secoli.' }
        ],
        answer: 'C',
        workingMd: md`
Il testo definisce esplicitamente le biblioteche ottocentesche come istituzioni che fungevano principalmente da punti di riferimento morali ("moral anchors") per gli uomini della classe operaia, rispecchiando alla lettera l'opzione C.
        `,
        lesson: 'Controlla i contrasti comparativi nel testo per verificare l\'esatta corrispondenza degli attributi.'
      }
    ],
    takeaways: [
      'Leggi sempre la domanda prima di analizzare nel dettaglio il brano.',
      md`Diffida delle opzioni che sopprimono qualificatori restrittivi come $ \text{largely} $ o $ \text{in certain contexts} $.`,
      'Distingui chiaramente tra la tesi centrale e i dettagli illustrativi di supporto.',
      'Non estrapolare mai un esempio storico locale trasformandolo in una regola universale.'
    ],
    flashcards: [
      {
        front: 'Come conviene affrontare le domande sui dettagli espliciti nella lettura CEnT-S?',
        back: 'Individua la frase esatta contenente la parola chiave e verifica che l\'opzione mantenga invariati i modificatori senza esagerazioni.'
      },
      {
        front: 'Qual è il rischio di affidarsi alle conoscenze pregresse nella comprensione del testo?',
        back: 'Le nozioni esterne possono contraddire il brano o oltrepassare i rigorosi confini di portata stabiliti dall\'autore.'
      },
      {
        front: 'In che modo le clausole qualificative incidono su un\'affermazione dell\'autore?',
        back: 'Delimitano la portata dell\'asserzione (ad esempio a determinate aree geografiche o periodi), impedendo letture universali.'
      },
      {
        front: 'Che cosa distingue un dettaglio probatorio dalla tesi principale?',
        back: 'Un dettaglio probatorio sostiene l\'argomento con un caso specifico, mentre la tesi sintetizza la conclusione complessiva.'
      },
      {
        front: 'Perché durante una prova a tempo è sconsigliato rileggere interi paragrafi?',
        back: 'Fa sprecare tempo prezioso; la scansione mirata tramite le parole chiave della domanda è molto più rapida e precisa.'
      }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-reading', skill: 'cents-read-stated-detail' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  },
  {
    slug: 'inference-and-implicit-meaning',
    title: 'Inferenza rigorosa e assunzioni implicite nei testi B2',
    metaTitle: 'Inferenza rigorosa e assunzioni nei testi B2',
    summary: 'Impara a trarre inferenze rigorose e logicamente valide da brani di lettura QCER B2 senza introdurre premesse esterne speculative.',
    minutes: 20,
    objectives: [
      'Distinguere tra affermazioni dirette e implicazioni logiche valide a valle del testo.',
      'Individuare le assunzioni implicite dell\'autore che collegano premesse e conclusioni.',
      'Scartare inferenze allettanti che oltrepassano i vincoli logici del brano.'
    ],
    teachMd: md`
### Padroneggiare l'inferenza rigorosa nei testi QCER B2

Nei test di lettura del CEnT-S, i quesiti di inferenza (*inference questions*) richiedono di dedurre ciò che il testo implica senza dichiararlo apertamente. Un'inferenza valida non è una congettura arbitraria né un'estrapolazione creativa: è una conseguenza logicamente necessaria dei fatti e del tono stabiliti nel brano.

Quando valuti possibili inferenze, applica il criterio della necessità rigorosa: se la premessa $ A $ è vera e l'autore adotta un determinato tono valutativo, che cosa deve necessariamente seguirne?

| Tipo di inferenza | Criterio di validità | Trabocchetto non valido |
| :--- | :--- | :--- |
| **Implicazione deduttiva** | Garantita logicamente dalle premesse esplicite | Introdurre fatti esterni non implicati dal testo |
| **Posizione dell'autore (stance)** | Ricavata dalle scelte retoriche e dal tono | Attribuire stati emotivi estremi non giustificati dal lessico |
| **Proiezione causale** | Segue direttamente la relazione antecedente-conseguente | Dare per certo un evento futuro non menzionato |

### Metodo senza calcolatrice

1. Leggi il brano stimolo e isola le affermazioni principali insieme al tono dell'autore (ad esempio scettico, favorevole, cauto).
2. Esamina le opzioni ed escludi qualsiasi enunciato che introduca nuove entità indipendenti, fatti storici scollegati o certezze assolute dove il testo mantiene invece sfumature.
3. Scegli l'opzione che costituisce una parafrasi diretta di un corollario logico. Se il testo osserva che $ \text{resource scarcity constrained architectural innovation} $ (la scarsità di risorse ha limitato l'innovazione architettonica), un'inferenza valida è che $ \text{abundant resources would have permitted different architectural choices} $ (risorse abbondanti avrebbero consentito scelte architettoniche diverse).
    `,
    examples: [
      {
        id: 'example-inference-stance',
        title: 'Dedurre l\'atteggiamento dell\'autore dalle scelte stilistiche',
        problemMd: md`
Leggi il seguente estratto di prosa letteraria:
> "The village elders deliberated for three days over the petition to pave the central marketplace, consulting weather-stained ledgers that recorded every drought since 1880, while ignoring the modern hydraulic engineering reports stacked neatly on the windowsill."
>
> **Domanda:** Che cosa si può inferire riguardo agli anziani del villaggio dall'estratto?
        `,
        steps: [
          'Analizza il contrasto tra la consultazione di registri ingialliti che documentano ogni siccità dal 1880 e l\'aver ignorato i moderni rapporti di ingegneria idraulica.',
          'Valuta la preferenza degli anziani per i precedenti storici tradizionali rispetto ai dati tecnici contemporanei.',
          'Formula l\'inferenza relativa al loro conservatorismo istituzionale o al ricorso prioritario alla tradizione.'
        ],
        answerMd: md`
Gli anziani ripongono maggiore fiducia nelle consuetudini storiche e nei registri locali che nei moderni rapporti di ingegneria tecnica. L'errore tipico è presumere che gli anziani siano analfabeti o incapaci di leggere i rapporti, circostanza né dichiarata né logicamente necessaria.
        `
      },
      {
        id: 'example-causal-inference',
        title: 'Ricostruire conseguenze logiche nella prosa giornalistica',
        problemMd: md`
Leggi il seguente estratto giornalistico:
> "When international commodity prices spiked by forty percent in 2022, boutique coffee roasters absorbed the surcharge rather than alienating their urban clientele, accepting razor-thin profit margins for six consecutive quarters."
>
> **Domanda:** Quale delle seguenti è un'inferenza valida riguardo alle torrefazioni artigianali in questo periodo?
        `,
        steps: [
          'Rileva i due dati: i prezzi internazionali delle materie prime sono saliti del 40% e le torrefazioni hanno assorbito il rincaro invece di alzare i listini.',
          'Deduci l\'effetto finanziario: assorbire i sovrapprezzi mantenendo invariati i prezzi per sei trimestri riduce inevitabilmente i margini di utile.',
          'Seleziona l\'opzione che riflette una redditività compressa dovuta a una scelta deliberata di contenimento dei prezzi.'
        ],
        answerMd: md`
Durante l'impennata dei prezzi, le torrefazioni hanno privilegiato la fidelizzazione della clientela rispetto alla redditività nel breve periodo. L'errore comune è supporre che le torrefazioni siano fallite, affermazione che eccede il dato esplicito di margini ridotti all'osso (*razor-thin*).
        `
      }
    ],
    traps: [
      {
        title: 'La trappola del fatto esterno plausibile',
        md: md`
Un'opzione può enunciare qualcosa di pienamente vero nel mondo reale ma indeducibile dal brano. Nel CEnT-S, se un'affermazione è fattualmente corretta al di fuori del testo ma priva di appoggio nelle premesse del brano, è sbagliata.
        `
      },
      {
        title: 'Trasformare la sfumatura in estremo',
        md: md`
Riprendere una critica cauta dell'autore e piegarla in una condanna radicale è un distrattore classico. Assicurati che l'inferenza rispetti esattamente il grado di cautela o scetticismo presente nel testo.
        `
      }
    ],
    check: [
      {
        id: 'check-inference-1',
        title: 'Dedurre le priorità istituzionali',
        topic: 'Lettura - Inferenza rigorosa',
        stimulusMd: md`
Leggi il breve estratto:
> "During the university expansion of the 1970s, faculty senates fiercely debated curriculum revisions while administrators quietly acquired adjacent commercial real estate to secure future campus boundaries."
        `,
        stemMd: md`
Che cosa si può inferire validamente riguardo agli amministratori universitari dall'estratto?
        `,
        options: [
          { id: 'A', text: 'Partecipavano attivamente ai dibattiti dei docenti sulle riforme dei piani di studio.', note: 'Il testo contrappone il dibattito dei docenti all\'azione silenziosa degli amministratori sugli immobili, indicando priorità diverse.' },
          { id: 'B', text: 'Diedero priorità all\'espansione territoriale di lungo periodo e all\'acquisizione di immobili rispetto alle dispute sui curricula.', note: '' },
          { id: 'C', text: 'Si opposero a ogni forma di riorganizzazione accademica nel corso degli anni Settanta.', note: 'Non vi è prova che gli amministratori osteggiassero la riorganizzazione; il loro impegno era rivolto agli immobili.' },
          { id: 'D', text: 'Finanziarono le revisioni dei piani di studio vendendo proprietà immobiliari commerciali.', note: 'Il testo descrive l\'acquisto di immobili, non la loro vendita per finanziare la didattica.' },
          { id: 'E', text: 'Ignoravano che i senati accademici stessero discutendo modifiche ai curricula.', note: 'La simultaneità delle due azioni descritta nel brano non implica che gli amministratori fossero all\'oscuro del dibattito.' }
        ],
        answer: 'B',
        workingMd: md`
Mentre i docenti discutevano animatamente dei piani di studio, gli amministratori concentravano gli sforzi sull'acquisto di immobili commerciali adiacenti per garantire i futuri confini del campus: ciò sostiene l'inferenza che essi privilegiassero l'espansione fisica e patrimoniale.
        `,
        lesson: 'Confronta azioni simultanee di gruppi diversi per dedurre priorità istituzionali distinte.'
      },
      {
        id: 'check-inference-2',
        title: 'Inferire motivazioni economiche',
        topic: 'Lettura - Significato implicito',
        stimulusMd: md`
Leggi il breve estratto:
> "Despite a severe downturn in regional tourism, family-run guesthouses in the alpine valley maintained their standard seasonal pricing and refused to offer discounted packages, relying instead on returning loyal guests."
        `,
        stemMd: md`
Quale delle seguenti affermazioni si può inferire riguardo alle pensioni a conduzione familiare?
        `,
        options: [
          { id: 'A', text: 'Ritenevano che abbassare le tariffe non avrebbe attratto nuovi turisti durante una fase di contrazione.', note: '' },
          { id: 'B', text: 'Registrarono un incremento dei ricavi complessivi rispetto agli anni di massima affluenza precedenti.', note: 'Il turismo regionale subiva un grave calo, rendendo incoerente dedurre un aumento dei ricavi totali.' },
          { id: 'C', text: 'Ricevevano sussidi finanziari dalle autorità municipali della regione.', note: 'Nel brano non compare alcun riferimento a contributi o sussidi pubblici.' },
          { id: 'D', text: 'Intendevano abolire in modo permanente le tariffe stagionali.', note: 'Mantenere i prezzi standard durante una crisi non implica voler abolire per sempre i listini stagionali.' },
          { id: 'E', text: 'Dipendevano esclusivamente da viaggiatori stranieri alla loro prima visita.', note: 'Il testo dichiara che contavano su ospiti abituali fedeli, contraddicendo la dipendenza da nuovi visitatori.' }
        ],
        answer: 'A',
        workingMd: md`
Mantenendo i prezzi stagionali ordinari durante un forte calo turistico e puntando sulla clientela abituale, le pensioni agirono sul presupposto che gli sconti sarebbero stati inefficaci o superflui per il loro pubblico di riferimento.
        `,
        lesson: 'Ricerca la logica strategica sottostante a scelte comportamentali coerenti nel tempo.'
      },
      {
        id: 'check-inference-3',
        title: 'Valutare tono e posizione dell\'autore',
        topic: 'Lettura - Inferenza attitudinale',
        stimulusMd: md`
Leggi il breve estratto:
> "The architectural committee praised the minimalist facade of the new civic center, highlighting its austere concrete panels as a triumph of modern restraint, though local residents frequently complained about its forbidding, fortress-like appearance."
        `,
        stemMd: md`
Che cosa si può inferire riguardo alla divergenza tra il comitato e i residenti locali?
        `,
        options: [
          { id: 'A', text: 'Gli esperti di architettura e i residenti giudicarono l\'edificio secondo criteri estetici contrastanti.', note: '' },
          { id: 'B', text: 'Il comitato modificò infine la facciata per accogliere le lamentele dei cittadini.', note: 'Il brano riporta le proteste ma non fornisce alcun indizio di modifiche successive.' },
          { id: 'C', text: 'I residenti possedevano una preparazione formale nella teoria architettonica modernista.', note: 'Poiché lo percepivano come ostile e simile a una fortezza, emerge semmai una distanza dal gusto modernista specialistico.' },
          { id: 'D', text: 'Il centro civico fu edificato impiegando materiali costruttivi di scarsa qualità.', note: 'I pannelli austeri in cemento furono elogiati dagli esperti; dedurne una scarsa qualità è arbitrario.' },
          { id: 'E', text: 'Il comitato architettonico condivideva pienamente la valutazione dei residenti.', note: 'Il comitato elogiò la facciata come un trionfo, in netto contrasto con le critiche dei residenti.' }
        ],
        answer: 'A',
        workingMd: md`
Il comitato interpretò il cemento austero attraverso una prospettiva modernista specialistica ("triumph of modern restraint"), mentre i residenti lo percepirono come ostile e simile a una fortezza, rivelando quadri di valutazione estetica in conflitto.
        `,
        lesson: 'Reazioni opposte davanti al medesimo oggetto rivelano differenze profonde nei criteri di giudizio.'
      }
    ],
    takeaways: [
      'Un\'inferenza deve risultare logicamente necessaria, non semplicemente possibile o plausibile in astratto.',
      'Diffida dei fatti esterni che sono veri nella realtà ma non trovano fondamento nel brano.',
      'Presta attenzione ai contrasti stilistici e al tono dell\'autore per ricavarne l\'atteggiamento implicito.',
      'Verifica che le conclusioni inferite non amplifichino i limiti prudenti stabiliti dal testo.'
    ],
    flashcards: [
      {
        front: 'Che cosa definisce un\'inferenza valida nella comprensione del testo CEnT-S?',
        back: 'Una conclusione logica direttamente imposta dalle premesse e dal tono del testo, priva di speculazioni esterne.'
      },
      {
        front: 'Perché affermazioni vere nel mondo reale sono spesso errate nei quesiti di inferenza?',
        back: 'Perché non possono essere dedotte in modo rigoroso dalle sole premesse presenti nel brano.'
      },
      {
        front: 'Come si ricava il tono dell\'autore dalla prosa descrittiva?',
        back: 'Analizzando la scelta degli aggettivi, i contrasti strutturali e ciò che viene messo in risalto oppure omesso.'
      },
      {
        front: 'Qual è il rischio di estremizzare le sfumature nelle opzioni di inferenza?',
        back: 'Trasformare una critica moderata dell\'autore in una condanna radicale che distorce il senso del brano.'
      },
      {
        front: 'Come valutare azioni simultanee compiute da gruppi diversi in un brano?',
        back: 'Cerca priorità contrastanti o divisioni complementari di compiti implicate dai rispettivi comportamenti.'
      }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-reading', skill: 'cents-read-inference-implied' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
