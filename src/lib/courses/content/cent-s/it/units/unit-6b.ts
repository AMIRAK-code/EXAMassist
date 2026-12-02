import { md, type Lesson } from '../../../../types';

export const chemLessonsItB: Lesson[] = [
  {
    slug: 'thermodynamics-kinetics-equilibrium-and-solutions',
    title: 'Entalpia, cinetica, equilibrio e molarità',
    summary: md`Padroneggia termochimica, variazioni di entalpia (enthalpy), cinetica, principio di Le Chatelier, costanti di equilibrio e molarità.`,
    minutes: 20,
    objectives: [
      md`Calcolare le variazioni di entalpia di reazione (reaction enthalpy) usando i calori standard di formazione e la legge di Hess.`,
      'Analizzare la velocità di reazione (reaction rate), l’energia di attivazione (activation energy) e i fattori che influenzano la cinetica chimica.',
      md`Scrivere le espressioni delle costanti di equilibrio ($K_c, K_p$) e applicare il principio di Le Chatelier (Le Chatelier's principle).`
    ],
    practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-thermo-kinetics-eq' },
    teachMd: md`
### Termochimica ed entalpia (Thermochemistry and Enthalpy)

La termochimica studia gli scambi di energia che accompagnano le reazioni chimiche e le trasformazioni fisiche.
- Entalpia ($\Delta H$): calore assorbito o rilasciato da un sistema a pressione costante.
- Le reazioni esotermiche (exothermic) rilasciano calore ($\Delta H < 0$), causando un aumento di temperatura dell'ambiente circostante.
- Le reazioni endotermiche (endothermic) assorbono calore ($\Delta H > 0$), causando un raffreddamento dell'ambiente circostante.

La legge di Hess (Hess's Law) stabilisce che se una reazione può essere espressa come somma di due o più stadi, la variazione di entalpia complessiva è la somma delle variazioni di entalpia dei singoli stadi:
$$\Delta H_{\text{rxn}} = \sum \Delta H_f^\circ(\text{prodotti}) - \sum \Delta H_f^\circ(\text{reagenti})$$

### Cinetica chimica ed energia di attivazione (Chemical Kinetics and Activation Energy)

La cinetica chimica studia la velocità di reazione (reaction rate) e i meccanismi di reazione. La velocità dipende dalla concentrazione dei reagenti, dalla temperatura, dalla superficie di contatto e dalla presenza di catalizzatori (catalysts).
- La teoria degli urti (Collision Theory) richiede che le particelle dei reagenti si scontrino con energia sufficiente (energia di attivazione, $E_a$) e con un'orientazione spaziale adeguata.
- I catalizzatori abbassano la barriera dell'energia di attivazione senza essere consumati, aumentando la velocità sia della reazione diretta sia di quella inversa.
- L'equazione di Arrhenius mette in relazione la costante cinetica con la temperatura:
$$k = A e^{-E_a / RT}$$

### Equilibrio chimico e principio di Le Chatelier (Chemical Equilibrium and Le Chatelier's Principle)

Molte reazioni chimiche sono reversibili e procedono in entrambe le direzioni fino al raggiungimento dell'equilibrio dinamico (dynamic equilibrium), in cui la velocità della reazione diretta eguaglia quella della reazione inversa.

Per una generica reazione all'equilibrio:
$$aA + bB \rightleftharpoons cC + dD$$

L'espressione della costante di equilibrio termodinamica ($K_c$) è:
$$K_c = \frac{[C]^c [D]^d}{[A]^a [B]^b}$$

*(Nota: solidi puri e liquidi puri vengono omessi dalle espressioni della costante di equilibrio).*
- $K_c \gg 1$: all'equilibrio i prodotti sono fortemente favoriti.
- $K_c \ll 1$: all'equilibrio i reagenti sono fortemente favoriti.

Il principio di Le Chatelier afferma che se a un sistema all'equilibrio viene applicata una perturbazione (variazione di concentrazione, pressione, volume o temperatura), il sistema si sposta nella direzione che tende ad annullare tale perturbazione.
- Le variazioni di temperatura modificano $K$: nelle reazioni endotermiche il calore agisce come un reagente; nelle reazioni esotermiche il calore agisce come un prodotto.

### Concentrazione delle soluzioni e molarità (Solution Concentrations and Molarity)

Le soluzioni sono miscele omogenee. La molarità ($M$) è l'unità di concentrazione più utilizzata nella stechiometria:
$$M = \frac{\text{moli di soluto } (n)}{\text{volume della soluzione in litri } (V)}$$

I calcoli di diluizione (dilution) sfruttano la conservazione del numero di moli:
$$M_1 V_1 = M_2 V_2$$
    `,
    examples: [
      {
        id: 'example-hess-law',
        title: 'Calcolo dell’entalpia tramite la legge di Hess',
        problemMd: md`Calcola la variazione di entalpia standard per la combustione del metano: $\text{CH}_4(g) + 2\text{O}_2(g) \to \text{CO}_2(g) + 2\text{H}_2\text{O}(l)$, dati i calori standard di formazione: $\Delta H_f^\circ(\text{CH}_4) = -74.8\text{ kJ/mol}$, $\Delta H_f^\circ(\text{CO}_2) = -393.5\text{ kJ/mol}$ e $\Delta H_f^\circ(\text{H}_2\text{O}(l)) = -285.8\text{ kJ/mol}$.`,
        steps: [
          md`Richiama la formula: $\Delta H_{\text{rxn}}^\circ = \sum \Delta H_f^\circ(\text{prodotti}) - \sum \Delta H_f^\circ(\text{reagenti})$.`,
          md`Somma le entalpie dei prodotti: $(1 \times -393.5) + (2 \times -285.8) = -393.5 - 571.6 = -965.1\text{ kJ}$.`,
          md`Somma le entalpie dei reagenti (ricordando che $\Delta H_f^\circ(\text{O}_2) = 0$): $(1 \times -74.8) + (2 \times 0) = -74.8\text{ kJ}$.`,
          md`Sottrai i reagenti dai prodotti: $\Delta H_{\text{rxn}}^\circ = -965.1 - (-74.8) = -890.3\text{ kJ/mol}$.`
        ],
        answerMd: md`L'entalpia standard di combustione è $-890.3\text{ kJ/mol}$, confermando un processo esotermico.`
      },
      {
        id: 'example-equilibrium-shift',
        title: 'Applicazione del principio di Le Chatelier',
        problemMd: md`Considera la reazione esotermica all'equilibrio: $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ ($\Delta H = -92\text{ kJ}$). Prevedi lo spostamento dell'equilibrio se: (a) la temperatura aumenta, (b) la pressione aumenta riducendo il volume.`,
        steps: [
          'Analizza la variazione di temperatura: poiché la reazione diretta è esotermica, il calore viene liberato (prodotto). Aumentando la temperatura si aggiunge calore, spostando l’equilibrio a **sinistra** (verso i reagenti).',
          md`Analizza la variazione di pressione: aumentare la pressione riducendo il volume favorisce il lato con un minor numero di moli gassose. I reagenti hanno $1 + 3 = 4\text{ moli}$, mentre i prodotti hanno $2\text{ moli}$.`,
          'Determina lo spostamento per la pressione: l’equilibrio si sposta a **destra** (verso i prodotti) per ridurre il numero totale di moli di gas.'
        ],
        answerMd: md`L'aumento di temperatura sposta l'equilibrio a sinistra, mentre l'aumento di pressione sposta l'equilibrio a destra verso l'ammoniaca.`
      }
    ],
    traps: [
      {
        title: md`Includere solidi e liquidi puri in $K_c$`,
        md: md`Non includere mai solidi puri ($s$) o liquidi puri ($l$) nelle espressioni della costante di equilibrio, poiché le loro concentrazioni efficaci rimangono costanti durante la reazione.`
      },
      {
        title: 'Confondere il segno del calore esotermico ed endotermico all’equilibrio',
        md: md`Trattare il calore come un prodotto nelle reazioni esotermiche e come un reagente in quelle endotermiche è essenziale per prevedere correttamente gli spostamenti dovuti alla temperatura con il principio di Le Chatelier.`
      }
    ],
    check: [
      {
        id: 'check-thermo-1',
        title: 'Calcolo della molarità di una soluzione',
        topic: 'Soluzioni',
        stemMd: md`Qual è la molarità (molarity) di una soluzione preparata sciogliendo $0.500\text{ moli}$ di $\text{NaCl}$ in acqua fino a ottenere $250\text{ mL}$ di soluzione?`,
        options: [
          { id: 'A', text: md`$0.500\text{ M}$`, note: md`Questa risposta ignora la conversione del volume della soluzione: $0.5\text{ mol}$ in $0.25\text{ L}$ danno una molarità maggiore.` },
          { id: 'B', text: md`$2.00\text{ M}$`, note: '' },
          { id: 'C', text: md`$0.125\text{ M}$`, note: 'Questo valore moltiplica le moli per il volume in litri anziché dividere le moli per i litri.' },
          { id: 'D', text: md`$4.00\text{ M}$`, note: 'Questo risultato inverte erroneamente il rapporto dividendo il volume per le moli.' },
          { id: 'E', text: md`$1.00\text{ M}$`, note: md`Sarebbe corretto per $0.250\text{ moli}$ in $250\text{ mL}$, ma qui sono presenti $0.500\text{ moli}$.` }
        ],
        answer: 'B',
        workingMd: md`La molarità è uguale alle moli di soluto divise per il volume in litri: $M = \frac{0.500\text{ mol}}{0.250\text{ L}} = 2.00\text{ M}$.`,
        lesson: md`Molarità $M = n / V(\text{L})$; convertire sempre i millilitri in litri prima del calcolo.`
      },
      {
        id: 'check-thermo-2',
        title: 'Variazione della costante di equilibrio endotermico con la temperatura',
        topic: 'Equilibrio chimico',
        stemMd: md`Per la reazione endotermica in fase gassosa $\text{A}(g) + \text{B}(g) \rightleftharpoons \text{C}(g)$, cosa accade al valore della costante di equilibrio $K_c$ quando la temperatura viene aumentata?`,
        options: [
          { id: 'A', text: md`$K_c$ aumenta`, note: '' },
          { id: 'B', text: md`$K_c$ diminuisce`, note: md`Una diminuzione di $K_c$ all'aumentare della temperatura avviene nelle reazioni esotermiche, mentre questa reazione è endotermica.` },
          { id: 'C', text: md`$K_c$ rimane completamente invariata`, note: md`Solo le variazioni di temperatura modificano il valore numerico delle costanti di equilibrio; catalizzatori e concentrazioni non alterano $K$.` },
          { id: 'D', text: md`$K_c$ scende a zero`, note: 'Le costanti di equilibrio non scendono a zero a meno che un reagente non sia del tutto assente o esaurito.' },
          { id: 'E', text: md`$K_c$ diventa negativa`, note: 'Le costanti di equilibrio sono rapporti termodinamici positivi e non possono mai assumere valori negativi.' }
        ],
        answer: 'A',
        workingMd: md`Nelle reazioni endotermiche ($\Delta H > 0$), il calore viene assorbito come un reagente. Aumentare la temperatura spinge l'equilibrio verso i prodotti, facendo aumentare il valore numerico di $K_c$.`,
        lesson: md`L'aumento della temperatura fa crescere $K$ nelle reazioni endotermiche e diminuire $K$ in quelle esotermiche.`
      },
      {
        id: 'check-thermo-3',
        title: 'Effetto del catalizzatore sull’equilibrio',
        topic: 'Cinetica chimica',
        stemMd: 'Quale delle seguenti affermazioni descrive l’effetto di un catalizzatore (catalyst) sull’equilibrio chimico?',
        options: [
          { id: 'A', text: 'Sposta la posizione dell’equilibrio verso i prodotti.', note: md`I catalizzatori accelerano in misura uguale le velocità diretta e inversa, lasciando invariati la posizione di equilibrio e $K$.` },
          { id: 'B', text: md`Aumenta la costante di equilibrio $K_c$.`, note: 'I catalizzatori non alterano i valori delle costanti di equilibrio; riducono soltanto la barriera dell’energia di attivazione.' },
          { id: 'C', text: 'Accelera il raggiungimento dell’equilibrio senza modificarne la posizione.', note: '' },
          { id: 'D', text: 'Sposta la posizione dell’equilibrio verso i reagenti.', note: 'I catalizzatori non favoriscono né i reagenti né i prodotti, ma accelerano allo stesso modo entrambe le direzioni.' },
          { id: 'E', text: 'Consuma più rapidamente il reagente limitante.', note: 'I catalizzatori non vengono consumati durante le reazioni chimiche.' }
        ],
        answer: 'C',
        workingMd: md`I catalizzatori accelerano in ugual misura sia la reazione diretta sia quella inversa abbassando l'energia di attivazione. Di conseguenza, l'equilibrio viene raggiunto più velocemente senza alterare la posizione di equilibrio né $K$.`,
        lesson: 'I catalizzatori riducono l’energia di attivazione e accelerano il raggiungimento dell’equilibrio senza spostarne la posizione.'
      }
    ],
    takeaways: [
      md`La variazione di entalpia ($\Delta H$) misura il calore scambiato a pressione costante: è negativa nei processi esotermici e positiva in quelli endotermici.`,
      md`La legge di Hess permette di calcolare l'entalpia di reazione sommando le equazioni dei singoli stadi termochimici.`,
      md`La costante di equilibrio $K_c$ esprime il rapporto tra le concentrazioni dei prodotti e quelle dei reagenti all'equilibrio dinamico.`,
      'Il principio di Le Chatelier prevede qualitativamente lo spostamento dell’equilibrio quando a un sistema viene applicata una perturbazione.'
    ],
    flashcards: [
      { front: md`Qual è l'espressione della costante di equilibrio $K_c$ per $aA + bB \rightleftharpoons cC + dD$?`, back: md`$K_c = \frac{[C]^c [D]^d}{[A]^a [B]^b}$` },
      { front: 'In che modo un catalizzatore influenza l’energia di attivazione?', back: 'Abbassa la barriera dell’energia di attivazione sia per la reazione diretta sia per quella inversa.' },
      { front: 'Qual è la formula della molarità?', back: md`$M = \frac{\text{moli di soluto}}{\text{volume in litri}}$` },
      { front: 'Cosa accade a un equilibrio esotermico quando la temperatura aumenta?', back: 'L’equilibrio si sposta verso sinistra (verso i reagenti).' },
      { front: 'I solidi e i liquidi puri sono inclusi nelle espressioni delle costanti di equilibrio?', back: 'No, le loro attività sono considerate costanti e vengono omesse.' }
    ],
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  },
  {
    slug: 'acids-bases-ph-buffers-and-redox',
    title: 'Acidi, basi, pH, soluzioni tampone e bilanciamento redox',
    metaTitle: 'Acidi, basi, pH, tamponi e redox',
    summary: 'Padroneggia le teorie acido-base, il calcolo del pH, le soluzioni tampone (buffer systems) e il bilanciamento redox.',
    minutes: 20,
    objectives: [
      md`Calcolare pH, pOH, $[\text{H}^+]$ e $[\text{OH}^-]$ per acidi e basi forti e deboli.`,
      'Analizzare le soluzioni tampone (buffer solutions) e le applicazioni dell’equazione di Henderson-Hasselbalch.',
      'Assegnare i numeri di ossidazione (oxidation numbers) e bilanciare le equazioni di ossidoriduzione (redox).'
    ],
    practice: { examKey: 'cent-s', domain: 'cents-chemistry', skill: 'cents-chem-acids-bases-redox' },
    teachMd: md`
### Teorie acido-base e scala del pH (Acid-Base Theories and pH Scale)

La chimica acido-base è fondamentale per i quesiti di chimica del CEnT-S. Tre teorie principali definiscono acidi e basi:
- Teoria di Arrhenius: gli acidi producono ioni $\text{H}^+$ in acqua; le basi producono ioni $\text{OH}^-$.
- Teoria di Brønsted-Lowry: gli acidi sono donatori di protoni ($\text{H}^+$); le basi sono accettori di protoni. Ogni acido forma una base coniugata (conjugate base) cedendo un protone.
- Teoria di Lewis: gli acidi sono accettori di doppietti elettronici; le basi sono donatori di doppietti elettronici.

L'autoionizzazione dell'acqua produce ioni idronio e idrossido, con prodotto ionico dell'acqua $K_w$ a $25^\circ\text{C}$:
$$K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}$$

Definizioni logaritmiche di pH e pOH:
$$\text{pH} = -\log[\text{H}^+], \quad \text{pOH} = -\log[\text{OH}^-], \quad \text{pH} + \text{pOH} = 14.00$$

### Soluzioni tampone ed equazione di Henderson-Hasselbalch (Buffer Solutions)

Una soluzione tampone (buffer solution) si oppone a brusche variazioni di pH in seguito all'aggiunta di piccole quantità di acido forte o base forte. I tamponi sono costituiti da un acido debole e dal suo sale (base coniugata) oppure da una base debole e dal suo sale.

L'equazione di Henderson-Hasselbalch consente di calcolare il pH di un tampone:
$$\text{pH} = \text{p}K_a + \log\left(\frac{[\text{base coniugata}]}{[\text{acido debole}]}\right)$$

Quando $[\text{base coniugata}] = [\text{acido debole}]$, il pH coincide con il $\text{p}K_a$ dell'acido debole.

### Reazioni di ossidoriduzione (Redox Reactions)

Le reazioni redox comportano un trasferimento di elettroni tra specie chimiche.
- Ossidazione (Oxidation): perdita di elettroni, aumento del numero di ossidazione.
- Riduzione (Reduction): acquisto di elettroni, diminuzione del numero di ossidazione.
- Agente ossidante (Oxidizing agent): la specie che si riduce (provoca l'ossidazione di un'altra specie).
- Agente riducente (Reducing agent): la specie che si ossida (provoca la riduzione di un'altra specie).

Regole per assegnare i numeri di ossidazione:
1. Gli elementi liberi allo stato elementare hanno numero di ossidazione pari a $0$ (es. $\text{O}_2$, $\text{Na}$).
2. Gli ioni monoatomici hanno numero di ossidazione uguale alla loro carica ionica (es. $\text{Cl}^- = -1$, $\text{Mg}^{2+} = +2$).
3. L'idrogeno vale $+1$ quando è legato a non metalli e $-1$ quando è legato a metalli (idruri).
4. L'ossigeno vale quasi sempre $-2$ (tranne nei perossidi, dove vale $-1$).
5. La somma dei numeri di ossidazione in un composto neutro è $0$; in uno ione poliatomico eguaglia la carica complessiva dello ione.
    `,
    examples: [
      {
        id: 'example-ph-calc',
        title: 'Calcolo del pH di una soluzione di acido forte',
        problemMd: md`Calcola il pH di una soluzione $0.0050\text{ M}$ di acido solforico ($\text{H}_2\text{SO}_4$), assumendo la dissociazione completa del primo protone e una dissociazione pressoché completa del secondo.`,
        steps: [
          md`Identifica la forza dell'acido: $\text{H}_2\text{SO}_4$ è un acido diprotico forte. Assumendo la dissociazione completa di entrambi i protoni per soluzioni diluite, $[\text{H}^+] = 2 \times c = 2 \times 0.0050\text{ M} = 0.010\text{ M}$.`,
          md`Sostituisci nella formula del pH: $\text{pH} = -\log[\text{H}^+]$.`,
          md`Calcola il logaritmo: $\text{pH} = -\log(0.010) = -\log(10^{-2}) = 2.00$.`
        ],
        answerMd: md`Il pH della soluzione è $2.00$.`
      },
      {
        id: 'example-redox-oxidation-numbers',
        title: 'Assegnazione dei numeri di ossidazione nello ione dicromato',
        problemMd: md`Determina il numero di ossidazione del cromo nello ione dicromato ($\text{Cr}_2\text{O}_7^{2-}$).`,
        steps: [
          md`Applica le regole note di ossidazione: all'ossigeno viene assegnato $-2$ in quasi tutti gli ioni poliatomici.`,
          md`Imposta l'equazione della somma algebrica per lo ione poliatomico: $2(\text{N.O. di Cr}) + 7(-2) = -2$.`,
          md`Risolvi per Cr: $2(\text{Cr}) - 14 = -2 \implies 2(\text{Cr}) = +12 \implies \text{Cr} = +6$.`
        ],
        answerMd: md`Il numero di ossidazione del cromo in $\text{Cr}_2\text{O}_7^{2-}$ è $+6$.`
      }
    ],
    traps: [
      {
        title: 'Dimenticare il fattore moltiplicativo dei protoni negli acidi diprotici',
        md: md`Quando si calcola $[\text{H}^+]$ per acidi diprotici come $\text{H}_2\text{SO}_4$, ricorda che ogni mole di acido può liberare due moli di ioni idrogeno in soluzioni diluite.`
      },
      {
        title: 'Confondere agente ossidante e agente riducente',
        md: md`L'agente ossidante è la specie chimica che si riduce (acquista elettroni), mentre l'agente riducente è la specie che si ossida (perde elettroni).`
      }
    ],
    check: [
      {
        id: 'check-acid-1',
        title: 'Calcolo del pH di una soluzione di base forte',
        topic: 'Scala del pH',
        stemMd: md`Qual è il pH di una soluzione $0.010\text{ M}$ di $\text{NaOH}$ a $25^\circ\text{C}$?`,
        options: [
          { id: 'A', text: md`$2.00$`, note: 'Un pH pari a 2.00 descrive una soluzione fortemente acida, mentre l’idrossido di sodio è una base forte.' },
          { id: 'B', text: md`$12.00$`, note: '' },
          { id: 'C', text: md`$14.00$`, note: md`Un pH di 14.00 corrisponde a una soluzione $1.0\text{ M}$ di base forte, non $0.010\text{ M}$.` },
          { id: 'D', text: md`$7.00$`, note: 'Un pH pari a 7.00 rappresenta una soluzione neutra.' },
          { id: 'E', text: md`$10.00$`, note: 'Questo risultato confonde il pOH con il pH oppure calcola erroneamente il logaritmo negativo.' }
        ],
        answer: 'B',
        workingMd: md`Per una soluzione $0.010\text{ M}$ di $\text{NaOH}$, $[\text{OH}^-] = 10^{-2}\text{ M}$, quindi $\text{pOH} = 2.00$. Poiché $\text{pH} + \text{pOH} = 14.00$, si ottiene $\text{pH} = 14.00 - 2.00 = 12.00$.`,
        lesson: md`Per le basi forti, calcola il pOH dalla concentrazione di ioni idrossido e sottrailo da $14.00$ per ottenere il pH.`
      },
      {
        id: 'check-acid-2',
        title: 'Identificazione della base coniugata',
        topic: 'Acidi di Brønsted-Lowry',
        stemMd: md`Qual è la base coniugata (conjugate base) dello ione diidrogenofosfato ($\text{H}_2\text{PO}_4^-$)?`,
        options: [
          { id: 'A', text: md`$\text{H}_3\text{PO}_4$`, note: 'Rappresenta l’acido fosforico, ossia l’acido coniugato formato acquistando un protone.' },
          { id: 'B', text: md`$\text{HPO}_4^{2-}$`, note: '' },
          { id: 'C', text: md`$\text{PO}_4^{3-}$`, note: 'Lo ione fosfato richiede la perdita di due protoni dal diidrogenofosfato, non di un solo protone.' },
          { id: 'D', text: md`$\text{H}_3\text{O}^+$`, note: 'Lo ione idronio non è una base coniugata delle specie fosfato.' },
          { id: 'E', text: md`$\text{OH}^-$`, note: 'Lo ione idrossido è una base forte, non la base coniugata specifica dello ione diidrogenofosfato.' }
        ],
        answer: 'B',
        workingMd: md`Una base coniugata si forma rimuovendo un singolo protone ($\text{H}^+$) da un acido di Brønsted-Lowry. Rimuovendo $\text{H}^+$ da $\text{H}_2\text{PO}_4^-$ si ottiene $\text{HPO}_4^{2-}$.`,
        lesson: md`Le basi coniugate differiscono per la perdita di un solo ione $\text{H}^+$ e una diminuzione di $1$ unità nella carica netta.`
      },
      {
        id: 'check-acid-3',
        title: 'Identificazione dell’agente riducente in una reazione redox',
        topic: 'Reazioni redox',
        stemMd: md`Nella reazione $\text{Zn} + 2\text{HCl} \to \text{ZnCl}_2 + \text{H}_2$, quale specie agisce come agente riducente (reducing agent)?`,
        options: [
          { id: 'A', text: md`$\text{Zn}$`, note: '' },
          { id: 'B', text: md`$\text{HCl}$`, note: 'L’acido cloridrico fornisce gli ioni idrogeno che si riducono a idrogeno molecolare gassoso.' },
          { id: 'C', text: md`$\text{Zn}^{2+}$`, note: 'Lo ione zinco è il prodotto dell’ossidazione, non il reagente riducente iniziale.' },
          { id: 'D', text: md`$\text{Cl}^-$`, note: 'Lo ione cloruro è uno ione spettatore il cui numero di ossidazione resta invariato a -1.' },
          { id: 'E', text: md`$\text{H}_2$`, note: 'L’idrogeno gassoso è un prodotto del processo di riduzione, non il reagente riducente.' }
        ],
        answer: 'A',
        workingMd: md`Lo zinco metallico parte da un numero di ossidazione pari a $0$ e si ossida a $\text{Zn}^{2+}$ ($+2$), perdendo due elettroni. Poiché lo zinco cede elettroni e provoca la riduzione dell'idrogeno, è l'agente riducente.`,
        lesson: 'L’agente riducente subisce ossidazione perdendo elettroni durante una reazione redox.'
      }
    ],
    takeaways: [
      'Gli acidi di Brønsted-Lowry donano protoni mentre le basi accettano protoni, formando coppie coniugate acido-base.',
      md`Il pH è definito come $-\log[\text{H}^+]$, con $[\text{H}^+][\text{OH}^-] = 10^{-14}$ a $25^\circ\text{C}$.`,
      'Le soluzioni tampone resistono alle variazioni di pH grazie a miscele di acido debole e base coniugata (o base debole e acido coniugato).',
      'Le reazioni redox comportano un trasferimento di elettroni: l’ossidazione è perdita di elettroni, la riduzione è acquisto di elettroni.'
    ],
    flashcards: [
      { front: md`Qual è il prodotto ionico dell'acqua $K_w$ a $25^\circ\text{C}$?`, back: md`$1.0 \times 10^{-14}$` },
      { front: 'Qual è la formula del pH?', back: md`$\text{pH} = -\log[\text{H}^+]$` },
      { front: 'Che cosa fa una soluzione tampone (buffer solution)?', back: 'Si oppone alle variazioni di pH quando vengono aggiunte piccole quantità di acido forte o base forte.' },
      { front: 'Che cos’è l’ossidazione in termini di elettroni?', back: 'La perdita di elettroni (aumento del numero di ossidazione).' },
      { front: 'Qual è il numero di ossidazione dell’ossigeno nella maggior parte dei composti?', back: md`$-2$` }
    ],
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
