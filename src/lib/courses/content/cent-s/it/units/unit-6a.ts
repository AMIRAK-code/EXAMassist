import { md, type Lesson } from '../../../../types';

export const chemUnitMetaIt = {
  slug: 'chemistry',
  title: 'Chimica',
  summary:
    'Dieci quesiti in 20 minuti sui nuclei di chimica CISIA: leggi dei gas, legami, trend periodici, stechiometria, equilibrio, soluzioni, pH, redox e organica.'
};

export const chemLessonsItA: Lesson[] = [
  {
    slug: 'matter-gas-laws-atoms-and-periodic-trends',
    title: 'Materia, gas ideali, orbitali e trend periodici',
    metaTitle: 'Materia, gas ideali, orbitali e trend',
    summary:
      'Esplora gli stati della materia, la legge dei gas ideali, i numeri quantici, gli orbitali atomici e i trend periodici.',
    minutes: 20,
    objectives: [
      'Applicare le leggi dei gas ideali ai calcoli di pressione, volume, temperatura e massa molare (*ideal gas laws*).',
      'Descrivere i numeri quantici (*quantum numbers*), le configurazioni elettroniche e le forme degli orbitali atomici.',
      'Analizzare i trend periodici (*periodic trends*), inclusi elettronegatività, energia di ionizzazione e raggio atomico.'
    ],
    practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-matter-laws' },
    teachMd: md`
### Stati della materia e leggi dei gas

La chimica inizia dallo studio della natura particellare della materia. I gas (*gases*) sono caratterizzati da elevata comprimibilità, bassa densità e rapida diffusione. L’equazione di stato dei gas ideali (*ideal gas law*) riunisce le leggi di Boyle, Charles e Avogadro in un’unica relazione universale:
$$PV = nRT$$

Dove $P$ è la pressione in atmosfere ($\text{atm}$), $V$ è il volume in litri ($\text{L}$), $n$ è il numero di moli, $R = 0.08206\text{ L}\cdot\text{atm}/(\text{mol}\cdot\text{K})$ è la costante universale dei gas e $T$ è la temperatura assoluta in Kelvin ($\text{K} = ^\circ\text{C} + 273.15$).

Per una quantità fissa di gas soggetta a variazioni di stato, si applica la legge combinata dei gas (*combined gas law*):
$$\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$$

La legge delle pressioni parziali di Dalton (*Dalton's Law of Partial Pressures*) afferma che la pressione totale di una miscela gassosa è uguale alla somma delle pressioni parziali di ciascun gas componente:
$$P_{\text{total}} = P_A + P_B + P_C + \dots$$

### Numeri quantici e struttura atomica

Negli atomi polielettronici, gli elettroni occupano livelli energetici discreti descritti da quattro numeri quantici (*quantum numbers*):
- Numero quantico principale (*principal quantum number*, $n = 1, 2, 3, \dots$): determina le dimensioni del guscio (*shell*) e il livello energetico primario.
- Numero quantico azimutale o secondario (*azimuthal quantum number*, $l = 0$ fino a $n-1$): determina il tipo di sottolivello ($s, p, d, f$).
- Numero quantico magnetico (*magnetic quantum number*, $m_l = -l$ fino a $+l$): specifica l’orientamento spaziale del singolo orbitale.
- Numero quantico di spin (*spin quantum number*, $m_s = +\frac{1}{2}$ oppure $-\frac{1}{2}$): descrive lo spin intrinseco dell’elettrone.

Il principio di esclusione di Pauli (*Pauli Exclusion Principle*) stabilisce che due elettroni nello stesso atomo non possono possedere la medesima quaterna di numeri quantici. La regola di Hund (*Hund's Rule*) afferma che gli orbitali degeneri vengono occupati dapprima singolarmente da elettroni con spin paralleli, prima che qualsiasi orbitale venga completato con un secondo elettrone.

### Trend periodici e proprietà atomiche

Le proprietà periodiche variano in modo sistematico lungo la tavola periodica in funzione della carica nucleare efficace ($Z_{\text{eff}}$, *effective nuclear charge*) e dell’effetto schermo (*atomic shielding*):
- Raggio atomico (*Atomic Radius*): diminuisce lungo un periodo (da sinistra a destra) per l’aumento di $Z_{\text{eff}}$ e aumenta scendendo lungo un gruppo per l’aggiunta di nuovi gusci principali.
- Energia di ionizzazione ($IE$, *Ionization Energy*): l’energia necessaria per rimuovere un elettrone da un atomo isolato in fase gassosa. Aumenta lungo un periodo e diminuisce lungo un gruppo.
- Affinità elettronica ($EA$, *Electron Affinity*): la variazione di energia quando un atomo gassoso acquista un elettrone. Diventa più esotermica (negativa) procedendo lungo un periodo.
- Elettronegatività (*Electronegativity*): la misura della capacità di un atomo di attrarre gli elettroni condivisi in un legame chimico. Il fluoro è l’elemento più elettronegativo.
    `,
    examples: [
      {
        id: 'example-ideal-gas-law',
        title: 'Calcolo della massa molare con la legge dei gas ideali',
        problemMd: md`Un liquido volatile del peso di $0.450\text{ g}$ viene vaporizzato completamente in un pallone da $250\text{ mL}$ a $100^\circ\text{C}$ e $750\text{ torr}$. Qual è la massa molare (*molar mass*) del vapore?`,
        steps: [
          md`Converti le variabili nelle unità standard: $P = \frac{750}{760}\text{ atm} = 0.9868\text{ atm}$, $V = 0.250\text{ L}$, $T = 100 + 273.15 = 373.15\text{ K}$.`,
          md`Calcola le moli $n$ tramite $PV = nRT$: $n = \frac{PV}{RT} = \frac{0.9868 \times 0.250}{0.08206 \times 373.15} = 0.00805\text{ mol}$.`,
          md`Calcola la massa molare $\mathcal{M} = \frac{m}{n}$: $\mathcal{M} = \frac{0.450\text{ g}}{0.00805\text{ mol}} = 55.9\text{ g/mol}$.`
        ],
        answerMd: md`La massa molare del gas è $55.9\text{ g/mol}$. Assicurati sempre che la temperatura sia espressa in Kelvin e che la pressione sia coerente con le unità della costante $R$ prima di eseguire i calcoli.`
      },
      {
        id: 'example-periodic-trends',
        title: 'Confronto delle energie di ionizzazione',
        problemMd: md`Disponi i seguenti atomi in ordine crescente di prima energia di ionizzazione (*first ionization energy*): $\text{Na}$, $\text{Mg}$, $\text{Al}$, $\text{P}$.`,
        steps: [
          md`Individua tutti e quattro gli elementi nel Periodo 3 della tavola periodica: $\text{Na}$ (gruppo 1), $\text{Mg}$ (gruppo 2), $\text{Al}$ (gruppo 13), $\text{P}$ (gruppo 15).`,
          'Ricorda il trend periodico generale: la prima energia di ionizzazione aumenta lungo un periodo da sinistra a destra all’aumentare della carica nucleare.',
          md`Considera le anomalie dei sottolivelli: $\text{Mg}$ ($3s^2$) ha un’energia di ionizzazione maggiore di $\text{Al}$ ($3s^2 3p^1$) perché rimuovere un elettrone $s$ accoppiato richiede di rompere un sottolivello completo e stabile.`,
          md`Stabilisci la sequenza finale: $\text{Na} < \text{Al} < \text{Mg} < \text{P}$.`
        ],
        answerMd: md`L’ordine crescente corretto è $\text{Na} < \text{Al} < \text{Mg} < \text{P}$. Le anomalie legate alla stabilità dei sottolivelli, come il confronto tra $\text{Mg}$ e $\text{Al}$, sono frequentemente oggetto di verifica nel CEnT-S.`
      }
    ],
    traps: [
      {
        title: 'Dimenticare la conversione in Kelvin',
        md: md`Inserire direttamente le temperature in gradi Celsius nell’equazione dei gas ideali $PV = nRT$ è un errore fatale. Aggiungi sempre $273.15$ per convertire in Kelvin.`
      },
      {
        title: 'Ignorare le anomalie di stabilità dei sottolivelli',
        md: md`Non dare per scontato che l’energia di ionizzazione cresca in modo strettamente monotono a ogni passo lungo il periodo. Tra il Gruppo 2 e il 13 e tra il Gruppo 15 e il 16 si osservano cali dovuti all’accoppiamento elettronico e alla suddivisione degli orbitali $p$.`
      }
    ],
    check: [
      {
        id: 'check-gas-1',
        title: 'Volume di un gas ideale in condizioni STP',
        topic: 'Leggi dei gas',
        stemMd: md`Qual è il volume occupato da $2.00\text{ moli}$ di un gas ideale in condizioni STP ($0^\circ\text{C}$ e $1\text{ atm}$)?`,
        options: [
          {
            id: 'A',
            text: md`$22.4\text{ L}$`,
            note: md`Questo valore rappresenta il volume molare di $1\text{ mole}$ di gas a STP, non di $2\text{ moli}$, che richiede di moltiplicare per due.`
          },
          { id: 'B', text: md`$44.8\text{ L}$`, note: '' },
          {
            id: 'C',
            text: md`$11.2\text{ L}$`,
            note: md`Questo sarebbe il volume per $0.5\text{ moli}$ di gas, ottenuto dividendo erroneamente invece di moltiplicare per la quantità di moli.`
          },
          {
            id: 'D',
            text: md`$2.00\text{ L}$`,
            note: 'Questa risposta ignora del tutto il volume molare standard ed equipara direttamente le moli ai litri senza applicare la legge di Avogadro.'
          },
          {
            id: 'E',
            text: md`$67.2\text{ L}$`,
            note: md`Questo valore corrisponde a $3\text{ moli}$ di gas a STP anziché alla quantità specificata di $2\text{ moli}$.`
          }
        ],
        answer: 'B',
        workingMd: md`A temperatura e pressione standard (STP), una mole di qualsiasi gas ideale occupa $22.4\text{ L}$. Per $2.00\text{ moli}$, si moltiplica $2.00 \times 22.4\text{ L} = 44.8\text{ L}$.`,
        lesson: md`Una mole di gas ideale occupa $22.4\text{ L}$ a STP; scala proporzionalmente per quantità multi-mole.`
      },
      {
        id: 'check-gas-2',
        title: 'Trend periodico del raggio atomico',
        topic: 'Trend periodici',
        stemMd: md`Quale dei seguenti atomi presenta il raggio atomico maggiore?`,
        options: [
          {
            id: 'A',
            text: md`$\text{F}$`,
            note: 'Il fluoro si trova in alto a destra nella tavola periodica, dove il raggio atomico è minimo a causa dell’elevata carica nucleare efficace.'
          },
          {
            id: 'B',
            text: md`$\text{C}$`,
            note: 'Il carbonio appartiene al Periodo 2 e al Gruppo 14, con un raggio nettamente inferiore rispetto agli elementi del Periodo 3 o 4.'
          },
          {
            id: 'C',
            text: md`$\text{Si}$`,
            note: 'Il silicio si trova nel Periodo 3: è più grande degli elementi del Periodo 2 ma più piccolo dei congeneri più pesanti posti più in basso nel Gruppo 14.'
          },
          { id: 'D', text: md`$\text{Ge}$`, note: '' },
          {
            id: 'E',
            text: md`$\text{N}$`,
            note: md`L’azoto è un elemento del blocco $p$ del Periodo 2 con un raggio atomico piccolo rispetto agli elementi più pesanti dei gruppi 14 e 15.`
          }
        ],
        answer: 'D',
        workingMd: md`Il raggio atomico aumenta scendendo lungo un gruppo per l’aggiunta di gusci energetici principali e diminuisce lungo un periodo. Il germanio ($\text{Ge}$) si trova nel Periodo 4 del Gruppo 14, risultando quindi più grande di $\text{F}$, $\text{C}$, $\text{N}$ e $\text{Si}$.`,
        lesson: 'Il raggio atomico aumenta lungo un gruppo dall’alto verso il basso e diminuisce lungo un periodo da sinistra a destra.'
      },
      {
        id: 'check-gas-3',
        title: 'Capacità elettronica di un guscio principale',
        topic: 'Numeri quantici',
        stemMd: md`Qual è il numero massimo di elettroni che può occupare il guscio principale $n = 3$?`,
        options: [
          {
            id: 'A',
            text: md`$8$`,
            note: md`Otto elettroni corrispondono all’ottetto di valenza per $n=2$ o a specifici sottolivelli, non alla capacità totale di $n=3$.`
          },
          { id: 'B', text: md`$18$`, note: '' },
          {
            id: 'C',
            text: md`$32$`,
            note: md`Trentadue elettroni costituiscono la capacità massima per il quarto guscio principale ($n=4$), calcolata con la formula $2n^2$.`
          },
          {
            id: 'D',
            text: md`$6$`,
            note: md`Sei elettroni rappresentano la capacità massima di un singolo sottolivello $p$ ($l=1$), non dell’intero guscio energetico principale.`
          },
          {
            id: 'E',
            text: md`$10$`,
            note: md`Dieci elettroni corrispondono alla capacità massima di un sottolivello $d$ ($l=2$), trascurando i sottolivelli $3s$ e $3p$ presenti in $n=3$.`
          }
        ],
        answer: 'B',
        workingMd: md`La capacità elettronica massima di qualsiasi guscio quantico principale $n$ è data da $2n^2$. Per $n = 3$, la capacità vale $2(3)^2 = 2(9) = 18$ elettroni ($3s^2 3p^6 3d^{10}$).`,
        lesson: md`La capacità elettronica di un guscio principale segue la regola $2n^2$, ospitando $2, 8, 18, 32$ elettroni per $n = 1, 2, 3, 4$.`
      }
    ],
    takeaways: [
      md`La legge dei gas ideali $PV = nRT$ richiede la pressione in atm, il volume in litri e la temperatura assoluta in Kelvin.`,
      'La legge di Dalton collega la pressione totale alla somma delle pressioni parziali dei singoli gas in un contenitore rigido.',
      md`Quattro numeri quantici ($n, l, m_l, m_s$) identificano univocamente gli stati orbitali degli elettroni nelle funzioni d’onda atomiche.`,
      'Trend periodici quali raggio atomico ed energia di ionizzazione riflettono la carica nucleare efficace e l’effetto schermo dei gusci.'
    ],
    flashcards: [
      { front: 'Qual è l’equazione della legge dei gas ideali?', back: md`$PV = nRT$` },
      {
        front: md`Quali sono il valore e le unità della costante dei gas ideali $R$?`,
        back: md`$R = 0.08206\text{ L}\cdot\text{atm}/(\text{mol}\cdot\text{K})$`
      },
      { front: md`Cosa determina il numero quantico principale $n$?`, back: 'Il livello energetico primario o le dimensioni del guscio.' },
      {
        front: 'Come varia il raggio atomico lungo un periodo da sinistra a destra?',
        back: md`Diminuisce a causa dell’aumento della carica nucleare efficace $Z_{\text{eff}}$.`
      },
      {
        front: 'Che cosa afferma il principio di esclusione di Pauli?',
        back: 'Due elettroni in uno stesso atomo non possono avere lo stesso insieme di tutti e quattro i numeri quantici.'
      }
    ],
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  },
  {
    slug: 'chemical-bonding-geometry-and-stoichiometry',
    title: 'Legami, geometria VSEPR, moli e reagente limitante',
    metaTitle: 'Legami, geometria VSEPR e stechiometria',
    summary:
      'Padroneggia legame ionico e covalente, strutture di Lewis, geometria VSEPR, moli e stechiometria del reagente limitante.',
    minutes: 20,
    objectives: [
      'Disegnare le strutture di Lewis (*Lewis structures*) e prevedere le geometrie molecolari tramite la teoria VSEPR.',
      'Determinare gli stati di ibridazione (*hybridization*) e la polarità dei legami (*bond polarity*) nelle molecole.',
      'Eseguire conversioni stechiometriche in moli e calcolare reagenti limitanti (*limiting reagents*) e rese percentuali (*percent yields*).'
    ],
    practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-bonding-structure' },
    teachMd: md`
### Legame chimico e strutture di Lewis

Il legame chimico (*chemical bonding*) nasce dalla tendenza degli atomi a raggiungere configurazioni elettroniche di valenza stabili (tipicamente l’ottetto).
- Legame ionico (*Ionic Bonding*): attrazione elettrostatica tra ioni di carica opposta formati dal trasferimento completo di elettroni da un metallo a un nonmetallo.
- Legame covalente (*Covalent Bonding*): condivisione di coppie di elettroni tra atomi non metallici, caratterizzata da legami sigma ($\sigma$) e pi greco ($\pi$). I legami singoli contengono un legame $\sigma$; i doppi legami contengono un legame $\sigma$ e un legame $\pi$; i tripli legami contengono un legame $\sigma$ e due legami $\pi$.

Per disegnare le strutture di Lewis:
1. Conta il numero totale di elettroni di valenza per tutti gli atomi.
2. Collega gli atomi con legami singoli (coppie di legame).
3. Distribuisci gli elettroni rimanenti come coppie solitarie (*lone pairs*) per completare gli ottetti (o i duetti per l’idrogeno).
4. Forma legami multipli se l’atomo centrale non ha ancora raggiunto l’ottetto.

### Teoria VSEPR e geometria molecolare

La teoria VSEPR (*Valence Shell Electron Pair Repulsion*) prevede la geometria molecolare tridimensionale minimizzando la repulsione elettrostatica tra i domini elettronici (coppie di legame e coppie solitarie) attorno a un atomo centrale:
- Lineare (*Linear*, $2$ domini, $180^\circ$, es. $\text{CO}_2$ o $\text{BeCl}_2$).
- Trigonale planare (*Trigonal Planar*, $3$ domini, $120^\circ$, es. $\text{BF}_3$).
- Tetraedrica (*Tetrahedral*, $4$ domini, $109.5^\circ$, es. $\text{CH}_4$).
- Trigonale piramidale (*Trigonal Pyramidal*, $3$ coppie di legame, $1$ coppia solitaria, $\sim107^\circ$, es. $\text{NH}_3$).
- Angolata o piegata (*Bent*, $2$ coppie di legame, $2$ coppie solitarie, $\sim104.5^\circ$, es. $\text{H}_2\text{O}$).
- Trigonale bipiramidale (*Trigonal Bipyramidal*, $5$ domini, $90^\circ$ e $120^\circ$, es. $\text{PCl}_5$).
- Ottaedrica (*Octahedral*, $6$ domini, $90^\circ$, es. $\text{SF}_6$).

L’ibridazione (*hybridization*) corrisponde direttamente al numero sterico (*steric number*): $2 \to sp$, $3 \to sp^2$, $4 \to sp^3$, $5 \to sp^3d$, $6 \to sp^3d^2$.

### Stechiometria e reagenti limitanti

La stechiometria (*stoichiometry*) regola i rapporti quantitativi di massa e moli nelle reazioni chimiche bilanciate. Il numero di Avogadro ($N_A = 6.022 \times 10^{23}\text{ particelle/mol}$) collega la scala microscopica degli atomi a quella macroscopica delle moli.

Quando i reagenti non sono mescolati in proporzioni stechiometriche esatte:
1. Converti tutte le masse dei reagenti in moli.
2. Dividi le moli per i rispettivi coefficienti stechiometrici per valutarne la disponibilità relativa.
3. Il reagente che produce il minor numero di moli di prodotto è il **reagente limitante** (*limiting reagent*), che determina la resa teorica (*theoretical yield*).
4. La resa percentuale (*percent yield*) si calcola come:
$$\text{Resa percentuale} = \left(\frac{\text{Resa effettiva}}{\text{Resa teorica}}\right) \times 100\%$$
    `,
    examples: [
      {
        id: 'example-vsepr-shape',
        title: md`Previsione della geometria molecolare di $\text{SO}_2$`,
        problemMd: md`Determina la geometria dei domini elettronici (*electron-domain geometry*), la forma molecolare e l’ibridazione dell’atomo di zolfo nel diossido di zolfo ($\text{SO}_2$).`,
        steps: [
          md`Conta gli elettroni di valenza: $\text{S}$ ha $6$ elettroni e ogni $\text{O}$ ne ha $6$, per un totale di $6 + 2(6) = 18$ elettroni di valenza.`,
          md`Disegna la struttura di Lewis: l’atomo centrale di $\text{S}$ è legato ai due atomi di $\text{O}$ mediante un doppio legame e un legame singolo, lasciando $1$ coppia solitaria su $\text{S}$ ($3$ domini elettronici totali).`,
          md`Determina la geometria: la geometria dei domini elettronici è trigonale planare ($120^\circ$), ma la forma molecolare è **angolata** (*bent*) per effetto della repulsione della coppia solitaria.`,
          md`Identifica l’ibridazione: un numero sterico pari a $3$ corrisponde all’ibridazione $sp^2$.`
        ],
        answerMd: md`$\text{SO}_2$ ha forma molecolare angolata, ibridazione $sp^2$ e un angolo di legame leggermente inferiore a $120^\circ$.`
      },
      {
        id: 'example-limiting-reagent',
        title: 'Calcolo del reagente limitante e della massa di prodotto',
        problemMd: md`Se $10.0\text{ g}$ di $\text{Na}$ reagiscono con $10.0\text{ g}$ di $\text{Cl}_2$ per formare cloruro di sodio secondo la reazione $2\text{Na} + \text{Cl}_2 \to 2\text{NaCl}$, qual è la massa teorica di $\text{NaCl}$ prodotta? (Masse molari: $\text{Na} = 23.0$, $\text{Cl} = 35.45\text{ g/mol}$).`,
        steps: [
          md`Calcola le moli dei reagenti: $n_{\text{Na}} = \frac{10.0}{23.0} = 0.4348\text{ mol}$, $n_{\text{Cl}_2} = \frac{10.0}{70.90} = 0.1410\text{ mol}$.`,
          md`Determina i rapporti stechiometrici richiesti: $2\text{ mol Na}$ richiedono $1\text{ mol Cl}_2$. Pertanto $0.4348\text{ mol Na}$ richiedono $\frac{0.4348}{2} = 0.2174\text{ mol Cl}_2$, ma sono disponibili solo $0.1410\text{ mol Cl}_2$.`,
          md`Individua il reagente limitante: $\text{Cl}_2$ è il reagente limitante.`,
          md`Calcola la massa di prodotto: $0.1410\text{ mol Cl}_2 \times \frac{2\text{ mol NaCl}}{1\text{ mol Cl}_2} \times 58.44\text{ g/mol} = 16.48\text{ g}$.`
        ],
        answerMd: md`La massa teorica di $\text{NaCl}$ prodotta è $16.48\text{ g}$. Il cloro gassoso viene consumato interamente per primo.`
      }
    ],
    traps: [
      {
        title: 'Confondere la geometria elettronica con la forma molecolare',
        md: md`La geometria dei domini elettronici (*electron-domain geometry*) include tutte le coppie solitarie e i legami, mentre la forma molecolare descrive soltanto le posizioni relative degli atomi legati. Ad esempio, $\text{H}_2\text{O}$ ha geometria elettronica tetraedrica ma forma molecolare angolata.`
      },
      {
        title: 'Applicare la stechiometria usando i grammi anziché le moli',
        md: md`Non confrontare mai direttamente le masse dei reagenti senza averle prima convertite in moli. I coefficienti stechiometrici nelle equazioni bilanciate esprimono rapporti molari, non rapporti in massa.`
      }
    ],
    check: [
      {
        id: 'check-bond-1',
        title: 'Geometria molecolare del diossido di carbonio',
        topic: 'Teoria VSEPR',
        stemMd: md`Qual è la geometria molecolare e l’angolo di legame ideale del diossido di carbonio ($\text{CO}_2$)?`,
        options: [
          { id: 'A', text: md`Lineare, $180^\circ$`, note: '' },
          {
            id: 'B',
            text: md`Angolata, $104.5^\circ$`,
            note: 'La geometria angolata si presenta quando l’atomo centrale possiede coppie solitarie, mentre il diossido di carbonio ha due doppi legami e zero coppie solitarie sul carbonio.'
          },
          {
            id: 'C',
            text: md`Trigonale planare, $120^\circ$`,
            note: md`La geometria trigonale planare richiede tre domini elettronici attorno all’atomo centrale, mentre $\text{CO}_2$ ne possiede solo due.`
          },
          {
            id: 'D',
            text: md`Tetraedrica, $109.5^\circ$`,
            note: md`La geometria tetraedrica richiede quattro domini elettronici, come nel metano ($\text{CH}_4$).`
          },
          {
            id: 'E',
            text: md`Trigonale piramidale, $107^\circ$`,
            note: 'La geometria trigonale piramidale descrive molecole come l’ammoniaca con tre legami e una coppia solitaria.'
          }
        ],
        answer: 'A',
        workingMd: md`Il diossido di carbonio presenta due doppi legami attorno all’atomo centrale di carbonio e nessuna coppia solitaria, con un numero sterico pari a $2$ e una geometria lineare caratterizzata da un angolo di legame di $180^\circ$.`,
        lesson: md`Le molecole con due domini elettronici e zero coppie solitarie sono lineari con angoli di legame di $180^\circ$.`
      },
      {
        id: 'check-bond-2',
        title: 'Ibridazione del carbonio nel metano',
        topic: 'Ibridazione',
        stemMd: md`Qual è l’ibridazione dell’atomo di carbonio centrale nel metano ($\text{CH}_4$)?`,
        options: [
          {
            id: 'A',
            text: md`$sp$`,
            note: md`L’ibridazione $sp$ corrisponde a molecole lineari con due domini elettronici, non quattro.`
          },
          {
            id: 'B',
            text: md`$sp^2$`,
            note: md`L’ibridazione $sp^2$ corrisponde a molecole trigonali planari con tre domini elettronici.`
          },
          { id: 'C', text: md`$sp^3$`, note: '' },
          {
            id: 'D',
            text: md`$sp^3d$`,
            note: md`L’ibridazione $sp^3d$ descrive la geometria elettronica trigonale bipiramidale con cinque domini.`
          },
          {
            id: 'E',
            text: md`$p^3$`,
            note: md`Le configurazioni di orbitali $p$ puri non descrivono l’ibridazione covalente dell’atomo centrale negli alcani organici.`
          }
        ],
        answer: 'C',
        workingMd: md`Il metano possiede quattro legami covalenti singoli equivalenti disposti tetraedricamente attorno al carbonio, corrispondenti a un numero sterico di $4$ e a un’ibridazione $sp^3$.`,
        lesson: md`Gli atomi di carbonio tetraedrici con quattro legami singoli mostrano ibridazione $sp^3$.`
      },
      {
        id: 'check-bond-3',
        title: 'Legami sigma e pi greco nell’acetilene',
        topic: 'Legame covalente',
        stemMd: md`Quanti legami sigma ($\sigma$) e pi greco ($\pi$) sono presenti in una molecola di acetilene ($\text{C}_2\text{H}_2$)?`,
        options: [
          { id: 'A', text: md`$3\text{ }\sigma\text{ e } 2\text{ }\pi$`, note: '' },
          {
            id: 'B',
            text: md`$3\text{ }\sigma\text{ e } 3\text{ }\pi$`,
            note: 'Il numero totale dei legami non rispetta la formula molecolare dell’acetilene e le regole di valenza.'
          },
          {
            id: 'C',
            text: md`$5\text{ }\sigma\text{ e } 0\text{ }\pi$`,
            note: 'L’acetilene contiene un triplo legame carbonio-carbonio che include necessariamente legami pi greco anziché zero.'
          },
          {
            id: 'D',
            text: md`$2\text{ }\sigma\text{ e } 3\text{ }\pi$`,
            note: 'Questa opzione inverte il corretto conteggio dei legami sigma e pi greco nella struttura del triplo legame.'
          },
          {
            id: 'E',
            text: md`$4\text{ }\sigma\text{ e } 1\text{ }\pi$`,
            note: 'Questa opzione conteggia in modo errato la distribuzione di legami singoli e multipli nella molecola di acetilene.'
          }
        ],
        answer: 'A',
        workingMd: md`L’acetilene ($\text{H-C}\equiv\text{C-H}$) contiene due legami singoli $\sigma$ carbonio-idrogeno e un triplo legame carbonio-carbonio composto da un legame $\sigma$ e due legami $\pi$, per un totale di $3\text{ }\sigma$ e $2\text{ }\pi$ legami.`,
        lesson: md`I legami singoli contengono $1\text{ }\sigma$, i doppi legami contengono $1\text{ }\sigma$ e $1\text{ }\pi$, mentre i tripli legami contengono $1\text{ }\sigma$ e $2\text{ }\pi$.`
      }
    ],
    takeaways: [
      'I legami ionici si basano sull’attrazione elettrostatica tra ioni; i legami covalenti sulla condivisione di coppie di elettroni.',
      'La teoria VSEPR prevede la forma molecolare 3D minimizzando la repulsione tra i domini elettronici dell’atomo centrale.',
      md`Il numero sterico determina l’ibridazione: $2 \to sp$, $3 \to sp^2$, $4 \to sp^3$.`,
      'I calcoli stechiometrici richiedono la conversione in moli e l’individuazione del reagente limitante per determinare la resa teorica.'
    ],
    flashcards: [
      {
        front: md`Qual è la geometria molecolare di una molecola con $4$ coppie di legame e $0$ coppie solitarie?`,
        back: md`Tetraedrica ($109.5^\circ$)`
      },
      {
        front: 'Qual è l’ibridazione di un atomo di carbonio coinvolto in un triplo legame?',
        back: md`Ibridazione $sp$`
      },
      { front: 'Qual è il valore del numero di Avogadro?', back: md`$6.022 \times 10^{23}\text{ particelle/mol}$` },
      {
        front: 'Come si identifica il reagente limitante?',
        back: 'Si dividono le moli di ogni reagente per il rispettivo coefficiente stechiometrico; il valore minore limita la reazione.'
      },
      {
        front: md`Che cos’è un legame sigma ($\sigma$)?`,
        back: 'Un legame covalente formato dalla sovrapposizione frontale di orbitali lungo l’asse internucleare.'
      }
    ],
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
