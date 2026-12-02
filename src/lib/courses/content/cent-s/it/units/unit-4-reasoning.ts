import { md, type Unit } from '../../../../types';

export const reasoningUnitIt: Unit = {
  slug: 'reasoning-on-texts-and-data',
  title: 'Ragionamento su testi e dati',
  summary: 'Quindici quesiti in 30 minuti su logica deduttiva formale, tabelle e grafici multi-variabili e modellazione quantitativa senza calcolatrice.',
  lessons: [
    {
      slug: 'propositional-logic-quantifiers-and-sets',
      title: 'Condizionali, contropositive, quantificatori e insiemi',
      metaTitle: 'Logica, condizionali e insiemi',
      summary: 'Padroneggia la logica deduttiva formale, le proposizioni condizionali, l\'equivalenza contropositiva, i quantificatori e gli insiemi per il CEnT-S.',
      minutes: 20,
      objectives: [
        'Tradurre argomenti in linguaggio naturale in enunciati condizionali formali e identificare l\'equivalenza logica.',
        'Applicare le regole di contrapposizione per negare e invertire proposizioni condizionali senza fallacie logiche.',
        'Valutare quantificatori universali ed esistenziali insieme alle intersezioni tra insiemi nei diagrammi di Venn.'
      ],
      teachMd: md`
### Logica Deduttiva Formale e Condizionali

La sezione di ragionamento del test CEnT-S valuta frequentemente la logica deduttiva (*deductive logic*). Una proposizione condizionale della forma $P \implies Q$ stabilisce che $P$ è una condizione sufficiente (*sufficient condition*) per $Q$, e che $Q$ è una condizione necessaria (*necessary condition*) per $P$. Nell'analisi logica, l'enunciato $P \implies Q$ è strettamente equivalente alla sua contropositiva (*contrapositive*) $\neg Q \implies \neg P$. I candidati incorrono spesso nella fallacia dell'inverso (*inverse fallacy*, assumendo $\neg P \implies \neg Q$) o nella fallacia del converso (*converse fallacy*, assumendo $Q \implies P$).

| Tipo di Proposizione | Forma Simbolica | Relazione Logica | Equivalenza / Stato di Verità |
| :--- | :--- | :--- | :--- |
| **Condizionale (Conditional)** | $P \implies Q$ | Se $P$, allora $Q$ | Enunciato originale |
| **Contropositiva (Contrapositive)** | $\neg Q \implies \neg P$ | Se non $Q$, allora non $P$ | **Logicamente equivalente** a $P \implies Q$ |
| **Converso (Converse)** | $Q \implies P$ | Se $Q$, allora $P$ | Non logicamente equivalente (fallacia) |
| **Inverso (Inverse)** | $\neg P \implies \neg Q$ | Se non $P$, allora non $Q$ | Non logicamente equivalente (fallacia) |

### Quantificatori e Relazioni tra Insiemi

Gli enunciati quantificati determinano inclusioni ed esclusioni di sottoinsiemi. I quantificatori universali (*universal quantifiers*, "tutti gli $A$ sono $B$") indicano che l'insieme $A$ è interamente contenuto nell'insieme $B$ ($A \subseteq B$). I quantificatori esistenziali (*existential quantifiers*, "alcuni $A$ sono $B$") indicano che l'intersezione tra $A$ e $B$ non è vuota ($A \cap B \neq \emptyset$).

Per negare un quantificatore universale si utilizza un quantificatore esistenziale: la negazione di "Tutti gli ingegneri sono analitici" è "Almeno un ingegnere non è analitico" ($\exists x \in \text{Ingegneri},\ \neg\text{Analitico}(x)$).

### Risoluzione Senza Calcolatrice

I quesiti di ragionamento del CEnT-S richiedono una lettura rigorosa piuttosto che calcoli numerici complessi. Quando valuti problemi logici a più condizioni, costruisci una griglia o una tabella di verità sul foglio di brutta copia. Elimina le opzioni che violano anche una sola condizione necessaria prima di verificare la sufficienza.
      `,
      examples: [
        {
          id: 'example-contrapositive-logic',
          title: 'Identificazione di Equivalenze Logiche',
          problemMd: md`
Quale delle seguenti affermazioni è logicamente equivalente a: *"Se uno studente supera il test di ammissione, allora ha frequentato il corso di preparazione"*?
          `,
          steps: [
            md`Definisci la proposizione $P$ come "Uno studente supera il test di ammissione" e $Q$ come "Ha frequentato il corso di preparazione". L'enunciato è $P \implies Q$.`,
            md`Ricorda che la contropositiva di $P \implies Q$ è $\neg Q \implies \neg P$.`,
            md`Traduci $\neg Q \implies \neg P$ in linguaggio naturale: "Se uno studente non ha frequentato il corso di preparazione, allora non ha superato il test di ammissione".`,
            'Conferma che le formulazioni del converso e dell\'inverso non preservano l\'equivalenza logica.'
          ],
          answerMd: md`
L'enunciato equivalente corretto è la contropositiva: *"Se uno studente non ha frequentato il corso di preparazione, allora non ha superato il test di ammissione"*. Gli errori comuni consistono nel confondere la contropositiva con l'inverso o il converso.
          `
        },
        {
          id: 'example-quantifier-negation',
          title: 'Negazione di Enunciati Quantificati',
          problemMd: md`
Qual è l'esatta negazione logica dell'affermazione: *"Tutti i numeri primi maggiori di 2 sono dispari"*?
          `,
          steps: [
            md`Identifica il quantificatore e la condizione nell'enunciato universale: $\forall x \in \text{Primi}\ (>2),\ \text{èDispari}(x)$.`,
            md`Applica le regole di negazione per i quantificatori universali: $\neg(\forall x, P(x)) \equiv \exists x, \neg P(x)$.`,
            md`Formula la negazione esistenziale: "Esiste almeno un numero primo maggiore di 2 che non è dispari".`,
            md`Verifica che affermare "Nessun numero primo è dispari" o "Tutti i numeri primi sono pari" ecceda l'ambito della negazione.`
          ],
          answerMd: md`
La negazione è *"Esiste un numero primo maggiore di 2 che non è dispari"*. L'errore comune consiste nel trasformare l'enunciato universale in un altro enunciato universale anziché in una negazione esistenziale.
          `
        }
      ],
      traps: [
        {
          title: 'Confondere Necessità e Sufficienza',
          md: md`
Una trappola comune nei quesiti di logica CEnT-S consiste nell'invertire condizioni necessarie e sufficienti. Se $A$ è richiesta per $B$, allora $B$ implica $A$ ($B \implies A$), non il contrario. Identifica sempre con attenzione la direzione delle frecce prima di scegliere la risposta.
          `
        },
        {
          title: 'Sovra-negazione dei Quantificatori',
          md: md`
Quando viene chiesto di negare $\text{"Tutti gli X sono Y"}$, i candidati selezionano spesso $\text{"Nessun X è Y"}$. La negazione corretta è più debole: $\text{"Almeno un X non è Y"}$. Non passare da un'affermazione universale a una negazione universale.
          `
        }
      ],
      check: [
        {
          id: 'check-logic-1',
          title: 'Inferenza Deduttiva Valida',
          topic: 'Logica Proposizionale',
          stemMd: md`
Considera le premesse vere: "Ogni volta che il laboratorio è chiuso a chiave, gli allarmi di sicurezza vengono attivati" e "Gli allarmi di sicurezza non sono attivati". Quale conclusione deduttiva valida ne consegue?
          `,
          options: [
            { id: 'A', text: 'Il laboratorio è chiuso a chiave.', note: 'Commette la fallacia dell\'inverso negando l\'antecedente e attendendosi la negazione del conseguente.' },
            { id: 'B', text: 'Il laboratorio non è chiuso a chiave.', note: '' },
            { id: 'C', text: 'Gli allarmi di sicurezza sono stati attivati in precedenza.', note: 'Introduce assunzioni temporali non supportate dalla premessa statica.' },
            { id: 'D', text: 'Il laboratorio potrebbe essere chiuso a chiave.', note: 'La logica produce una certezza deduttiva definitiva, non una semplice possibilità.' },
            { id: 'E', text: 'Gli allarmi di sicurezza sono guasti.', note: 'Ipotizza un guasto esterno alle apparecchiature oltre l\'ambito della premessa fornita.' }
          ],
          answer: 'B',
          workingMd: md`
Sia $L$ "Il laboratorio è chiuso a chiave" e $A$ "Gli allarmi di sicurezza sono attivati". La premessa stabilisce $L \implies A$. La seconda premessa stabilisce $\neg A$. Per *modus tollens*, $\neg A \implies \neg L$. Pertanto, il laboratorio non è chiuso a chiave.
          `,
          lesson: md`Il *modus tollens* stabilisce che se $P \implies Q$ e $\neg Q$ sono vere, allora $\neg P$ deve essere vera.`
        },
        {
          id: 'check-logic-2',
          title: 'Analisi delle Intersezioni tra Insiemi',
          topic: 'Teoria degli Insiemi',
          stemMd: md`
In una coorte di 120 candidati universitari, 70 hanno superato Matematica, 50 hanno superato Fisica e 20 non hanno superato nessuna delle due materie. Quanti candidati hanno superato entrambe le materie?
          `,
          options: [
            { id: 'A', text: '10', note: 'Deriva da un\'aritmetica di inclusione-esclusione errata o dall\'omissione del gruppo esterno.' },
            { id: 'B', text: '15', note: 'Sottostima la sovrapposizione necessaria per rispettare la dimensione totale della coorte.' },
            { id: 'C', text: '20', note: '' },
            { id: 'D', text: '25', note: 'Le sovrapposizioni superano il limite corretto se calcolate in modo errato.' },
            { id: 'E', text: '30', note: 'Omette di sottrarre i non partecipanti esterni dal totale dell\'universo.' }
          ],
          answer: 'C',
          workingMd: md`
Candidati totali $N = 120$. I candidati che hanno superato almeno una materia sono $120 - 20 = 100$. Per il principio di inclusione-esclusione (*inclusion-exclusion principle*): $|M \cup F| = |M| + |F| - |M \cap F|$. Quindi $100 = 70 + 50 - |M \cap F| \implies 100 = 120 - |M \cap F| \implies |M \cap F| = 20$.
          `,
          lesson: 'La dimensione dell\'unione è uguale alla somma delle dimensioni dei singoli insiemi meno la loro intersezione.'
        },
        {
          id: 'check-logic-3',
          title: 'Validità del Sillogismo',
          topic: 'Sillogismi Categorici',
          stemMd: md`
Date le premesse: "Tutti i chimici sono scienziati" e "Alcuni ricercatori sono chimici". Quale affermazione è necessariamente vera?
          `,
          options: [
            { id: 'A', text: 'Tutti i ricercatori sono scienziati.', note: 'Presuppone un\'inclusione universale bidirezionale dove è data solo un\'inclusione unidirezionale.' },
            { id: 'B', text: 'Alcuni scienziati sono ricercatori.', note: '' },
            { id: 'C', text: 'Nessuno scienziato è ricercatore.', note: 'Contraddice la premessa secondo cui alcuni ricercatori sono chimici, i quali sono scienziati.' },
            { id: 'D', text: 'Tutti gli scienziati sono chimici.', note: 'Inverte la premessa di inclusione universale.' },
            { id: 'E', text: 'Alcuni chimici non sono ricercatori.', note: 'Non può essere dedotto rigorosamente dalla premessa esistenziale fornita.' }
          ],
          answer: 'B',
          workingMd: md`
Siano $C = \text{Chimici}$, $S = \text{Scienziati}$ e $R = \text{Ricercatori}$. Abbiamo $C \subseteq S$ e $R \cap C \neq \emptyset$. Poiché alcuni ricercatori appartengono a $C$, e tutti i $C$ appartengono a $S$, gli stessi ricercatori devono appartenere anche a $S$. Pertanto, alcuni scienziati sono ricercatori ($S \cap R \neq \emptyset$).
          `,
          lesson: 'L\'intersezione esistenziale combinata con l\'inclusione universale garantisce una sovrapposizione non vuota con l\'insieme più ampio.'
        }
      ],
      takeaways: [
        md`Le proposizioni condizionali $P \implies Q$ sono strettamente equivalenti alla loro contropositiva $\neg Q \implies \neg P$.`,
        md`I quantificatori universali sono negati da enunciati esistenziali: $\neg(\forall x, P(x)) \equiv \exists x, \neg P(x)$.`,
        'L\'inclusione tra insiemi e i diagrammi di Venn risolvono condizioni sovrapposte senza ricorrere a formule algebriche.',
        'Verifica sempre la validità deduttiva testando le contropositive ed evitando le fallacie dell\'inverso e del converso.'
      ],
      flashcards: [
        {
          front: md`Qual è la contropositiva (*contrapositive*) di $P \implies Q$?`,
          back: md`$\neg Q \implies \neg P$ (logicamente equivalente all'enunciato originale).`
        },
        {
          front: md`Come si nega $\text{"Tutti gli A sono B"}$?`,
          back: md`$\text{"Almeno un A non è B"}$ ($\exists x \in A, \neg B(x)$).`
        },
        {
          front: md`Che cos'è il *Modus Tollens*?`,
          back: md`Da $P \implies Q$ e $\neg Q$, si conclude $\neg P$.`
        },
        {
          front: md`Qual è la formula di inclusione-esclusione per due insiemi?`,
          back: md`$|A \cup B| = |A| + |B| - |A \cap B|$.`
        },
        {
          front: md`Perché il converso $Q \implies P$ non è equivalente a $P \implies Q$?`,
          back: md`Perché $Q$ può essere vero indipendentemente da $P$ (condizione non sufficiente).`
        }
      ],
      practice: {
        examKey: 'cent-s',
        domain: 'cents-reasoning-data',
        skill: 'cents-reas-logic-deduction'
      },
      review: {
        aiAssisted: true,
        independentCheckOn: '2026-12-01',
        expertReview: null
      }
    },
    {
      slug: 'tables-charts-and-multi-variable-data',
      title: 'Lettura di tabelle, grafici, quote e punti percentuali',
      metaTitle: 'Tabelle, grafici e punti percentuali',
      summary: 'Interpreta tabelle e grafici multi-variabili, calcolando quote percentuali, rapporti, tassi di crescita e punti percentuali senza calcolatrice.',
      minutes: 20,
      objectives: [
        'Estrarre dati numerici in modo efficiente da tabelle multi-variabili e grafici.',
        'Calcolare quote percentuali, rapporti e tassi di crescita relativi utilizzando approssimazioni di calcolo mentale.',
        'Distinguere chiaramente tra variazioni percentuali e differenze assolute in punti percentuali.'
      ],
      teachMd: md`
### Estrazione di Dati Multi-Variabili

I quesiti di ragionamento sui dati (*data reasoning*) del CEnT-S presentano informazioni in tabelle strutturate, grafici a barre e grafici a torta. I candidati devono analizzare rapidamente ampi insiemi di dati sotto stretti vincoli di tempo. Controlla sempre le intestazioni delle tabelle, le etichette delle righe e le note a piè di pagina relative alle unità di misura (ad esempio migliaia, percentuali, rapporti) prima di valutare le richieste del quesito.

| Regione | Popolazione (M) | Budget R&S (€ Mrd) | Quota sul Budget Totale |
| :--- | :---: | :---: | :---: |
| Nord | 12 | 3,0 | 30% |
| Centro | 15 | 4,5 | 45% |
| Sud | 13 | 2,5 | 25% |
| **Totale** | **40** | **10,0** | **100%** |

### Quote Percentuali e Punti Percentuali

Un frequente motivo di confusione è la distinzione tra **variazione percentuale** (*percentage change*) e **punti percentuali** (*percentage points*).
- Se una metrica aumenta dal $20\%$ al $25\%$, la differenza assoluta è $25 - 20 = 5$ **punti percentuali**.
- L'incremento percentuale relativo è $\frac{25 - 20}{20} = \frac{5}{20} = 25\%$.

### Strategie di Calcolo Mentale per i Dati CEnT-S

Poiché la calcolatrice non è ammessa, approssima le frazioni utilizzando divisori puliti:
- $12,5\% = \frac{1}{8}$
- $16,67\% = \frac{1}{6}$
- $20\% = \frac{1}{5}$
- $25\% = \frac{1}{4}$
- $33,33\% = \frac{1}{3}$
- $50\% = \frac{1}{2}$

Quando confronti rapporti tra righe diverse, moltiplica in croce o semplifica le frazioni portandole a denominatori comuni anziché eseguire divisioni lunghe.
      `,
      examples: [
        {
          id: 'example-percentage-points',
          title: 'Calcolo dell\'Incremento in Punti Percentuali vs Percentuale',
          problemMd: md`
Nel 2024, i ricavi da esportazione di un'azienda rappresentavano il $40\%$ del fatturato totale. Nel 2025, i ricavi da esportazione sono saliti al $50\%$ del fatturato totale. Qual è l'aumento assoluto in punti percentuali e qual è l'incremento percentuale relativo della quota di esportazione?
          `,
          steps: [
            md`Calcola la differenza assoluta: $50\% - 40\% = 10$ punti percentuali.`,
            md`Calcola l'incremento percentuale relativo: $\frac{50 - 40}{40} = \frac{10}{40} = \frac{1}{4} = 25\%$.`,
            'Verifica che i punti assoluti riflettano la differenza diretta, mentre l\'incremento relativo confronti la crescita rispetto al valore iniziale di riferimento.'
          ],
          answerMd: md`
L'aumento assoluto è di $10$ punti percentuali e l'incremento relativo è del $25\%$. Un errore comune consiste nell'affermare che la quota di esportazione sia aumentata del $50\%$ o del $10\%$ senza distinguere tra base relativa e base assoluta.
          `
        },
        {
          id: 'example-table-ratio',
          title: 'Valutazione dei Rapporti Pro Capite da Tabelle di Dati',
          problemMd: md`
Utilizzando la tabella regionale precedente (Nord: Pop 12M, R&S 3,0 Mrd €; Centro: Pop 15M, R&S 4,5 Mrd €), quale regione presenta un budget di R&S pro capite (*per capita*) più elevato e qual è il valore?
          `,
          steps: [
            md`Calcola la R&S pro capite del Nord: $\frac{3,0 \text{ miliardi}}{12 \text{ milioni}} = \frac{3000}{12} = 250$ €/persona.`,
            md`Calcola la R&S pro capite del Centro: $\frac{4,5 \text{ miliardi}}{15 \text{ milioni}} = \frac{4500}{15} = 300$ €/persona.`,
            md`Confronta i valori: il Centro ha $300$ €/persona contro i $250$ €/persona del Nord. Il Centro è più alto.`
          ],
          answerMd: md`
Il Centro ha il budget di R&S pro capite più elevato, pari a $300$ €/persona rispetto ai $250$ €/persona del Nord. L'errore comune consiste nel dividere la popolazione per il budget anziché il budget per la popolazione.
          `
        }
      ],
      traps: [
        {
          title: 'Confondere i Punti Percentuali con la Crescita Percentuale',
          md: md`
Se un'aliquota fiscale passa dal $10\%$ al $12\%$, l'aumento è di $2$ punti percentuali, ma corrisponde a una crescita relativa del $20\%$. I distrattori del CEnT-S mescolano sistematicamente questi due concetti. Controlla sempre se il quesito chiede punti assoluti o crescita relativa.
          `
        },
        {
          title: 'Ignorare le Unità di Scala nelle Intestazioni',
          md: md`
Le tabelle riportano spesso valori in milioni, miliardi o migliaia. Omettere la conversione a scale omogenee quando si calcolano rapporti o differenze provoca errori di ordini di grandezza.
          `
        }
      ],
      check: [
        {
          id: 'check-data-1',
          title: 'Interpretazione dei Tassi di Crescita Settoriali',
          topic: 'Tabelle di Dati',
          stemMd: md`
Il budget di un dipartimento aziendale è cresciuto da 80.000 € a 100.000 €. Qual è l'incremento percentuale del budget?
          `,
          options: [
            { id: 'A', text: '20%', note: 'Calcola l\'aumento rispetto al valore finale (100k €) anziché alla base iniziale.' },
            { id: 'B', text: '25%', note: '' },
            { id: 'C', text: '30%', note: 'Sovrastima la differenza proporzionale rispetto al valore iniziale.' },
            { id: 'D', text: '20.000%', note: 'Confonde le unità monetarie assolute con la scala percentuale.' },
            { id: 'E', text: '80%', note: 'Usa impropriamente il rapporto rispetto al valore iniziale come incremento.' }
          ],
          answer: 'B',
          workingMd: md`
L'incremento assoluto è $100.000 - 80.000 = 20.000$. L'incremento percentuale è $\frac{20.000}{80.000} = \frac{1}{4} = 25\%$.
          `,
          lesson: 'La crescita percentuale si calcola sempre dividendo la variazione assoluta per il valore iniziale di riferimento.'
        },
        {
          id: 'check-data-2',
          title: 'Composizione della Media Ponderata',
          topic: 'Medie Ponderate',
          stemMd: md`
La classe A ha 30 studenti con un punteggio medio di 80. La classe B ha 20 studenti con un punteggio medio di 90. Qual è il punteggio medio combinato su tutti i 50 studenti?
          `,
          options: [
            { id: 'A', text: '84', note: '' },
            { id: 'B', text: '85', note: 'Calcola la media semplice tra 80 e 90 senza ponderare per la numerosità dei gruppi (30 vs 20).' },
            { id: 'C', text: '86', note: 'Attribuisce erroneamente alla classe B un peso maggiore rispetto alla classe A.' },
            { id: 'D', text: '82', note: 'Sottopesa il contributo della classe più piccola con punteggio più elevato.' },
            { id: 'E', text: '88', note: 'Presuppone che quasi tutto il peso appartenga alla classe B.' }
          ],
          answer: 'A',
          workingMd: md`
Punteggio totale classe A $= 30 \times 80 = 2400$. Punteggio totale classe B $= 20 \times 90 = 1800$. Totale combinato $= 2400 + 1800 = 4200$. Studenti totali $= 30 + 20 = 50$. Media combinata (*weighted average*) $= \frac{4200}{50} = 84$.
          `,
          lesson: 'Le medie combinate richiedono la somma cumulativa totale divisa per il numero complessivo di elementi, mai una media non ponderata delle medie.'
        },
        {
          id: 'check-data-3',
          title: 'Interpretazione delle Differenze nei Grafici a Barre',
          topic: 'Dati Grafici',
          stemMd: md`
Le vendite di un prodotto nel primo trimestre (Q1) sono state pari a 450 mila € e nel secondo trimestre (Q2) a 540 mila €. Di quale percentuale sono aumentate le vendite dal Q1 al Q2?
          `,
          options: [
            { id: 'A', text: '15%', note: 'Sottostima la crescita frazionaria relativa rispetto al valore iniziale di 450.' },
            { id: 'B', text: '18%', note: 'Approssima in modo errato usando il valore finale al denominatore.' },
            { id: 'C', text: '20%', note: '' },
            { id: 'D', text: '25%', note: 'Sovrastima il fattore di crescita percentuale.' },
            { id: 'E', text: '90%', note: 'Confonde la differenza assoluta (90 mila €) con la percentuale.' }
          ],
          answer: 'C',
          workingMd: md`
Incremento $= 540 - 450 = 90$. Incremento percentuale $= \frac{90}{450} = \frac{1}{5} = 20\%$.
          `,
          lesson: 'Un passaggio da 450 a 540 rappresenta esattamente un aumento di un quinto (20%).'
        }
      ],
      takeaways: [
        'Verifica sempre le scale delle tabelle, le unità di misura e le note prima di estrarre i valori.',
        'Distingui chiaramente tra variazioni assolute in punti percentuali e tassi di crescita percentuali relativi.',
        'Approssima frazioni complesse usando riferimenti standard di calcolo mentale (1/4, 1/5, 1/3).',
        'Le medie ponderate richiedono la somma aggregata totale divisa per la numerosità complessiva della popolazione.'
      ],
      flashcards: [
        {
          front: md`Qual è la differenza tra punti percentuali (*percentage points*) e incremento percentuale (*percentage increase*)?`,
          back: md`I punti percentuali sono differenze aritmetiche dirette; l'incremento percentuale è relativo al valore iniziale.`
        },
        {
          front: md`Come si calcola la crescita percentuale?`,
          back: md`$\frac{\text{Nuovo} - \text{Vecchio}}{\text{Vecchio}} \times 100\%$.`
        },
        {
          front: md`A quale frazione corrisponde il $12,5\%$?`,
          back: md`$\frac{1}{8}$.`
        },
        {
          front: md`Come si trova una media ponderata combinata?`,
          back: md`Si divide la somma di tutti i valori individuali (o totali di gruppo) per il numero totale di elementi.`
        },
        {
          front: md`Qual è la frazione corrispondente al $33,33\%$?`,
          back: md`$\frac{1}{3}$.`
        }
      ],
      practice: {
        examKey: 'cent-s',
        domain: 'cents-reasoning-data',
        skill: 'cents-reas-data-tables-charts'
      },
      review: {
        aiAssisted: true,
        independentCheckOn: '2026-12-01',
        expertReview: null
      }
    },
    {
      slug: 'rates-proportions-and-algebraic-modelling',
      title: 'Tassi di lavoro, miscele e modellazione algebrica',
      metaTitle: 'Tassi di lavoro e modellazione algebrica',
      summary: 'Padroneggia la traduzione algebrica di problemi verbali, tassi di lavoro, riempimento di vasche, miscele e relazioni velocità-spazio-tempo.',
      minutes: 25,
      objectives: [
        'Tradurre narrazioni complesse di problemi verbali in equazioni algebriche lineari e quadratiche pulite.',
        'Risolvere problemi di tassi di lavoro combinati e riempimento di tubature usando la somma dei tassi reciproci.',
        'Modellare le concentrazioni di miscele chimiche e finanziarie mediante equazioni di bilancio di massa a media ponderata.'
      ],
      teachMd: md`
### Modellazione Algebrica di Problemi Verbali

Il ragionamento e la matematica del CEnT-S si sovrappongono ampiamente nei problemi verbali algebrici (*algebraic word problems*). Il successo dipende dalla definizione di variabili chiare e dalla traduzione priva di errori delle descrizioni in linguaggio naturale in equazioni matematiche.

### Tassi di Lavoro Combinati

Quando due agenti lavorano insieme (ad esempio, operai che costruiscono una struttura o condutture che riempiono un serbatoio), i rispettivi tassi di lavoro (*work rates*) individuali si sommano. Se l'operatore A completa un lavoro in $a$ ore e l'operatore B in $b$ ore, il loro tasso orario combinato (*combined rate*) è:

$$\text{Tasso}_{\text{combinato}} = \frac{1}{a} + \frac{1}{b} = \frac{a + b}{ab}$$

Il tempo totale richiesto per completare il lavoro insieme è il reciproco del tasso combinato:

$$T_{\text{totale}} = \frac{ab}{a + b}$$

### Problemi di Miscele e Concentrazioni

Per le miscele (*mixtures*) che coinvolgono soluzioni o leghe, utilizza equazioni di bilancio di massa (*mass balance*). Se $V_1$ litri a concentrazione $C_1$ vengono mescolati con $V_2$ litri a concentrazione $C_2$, la concentrazione finale $C_{\text{finale}}$ è:

$$C_{\text{finale}} = \frac{V_1 C_1 + V_2 C_2}{V_1 + V_2}$$

### Risoluzione Senza Calcolatrice

Evita calcoli decimali pesanti fattorizzando i numeri o usando forme frazionarie. Ad esempio, $37,5\% = \frac{3}{8}$ e $62,5\% = \frac{5}{8}$. Quando imposti equazioni di secondo grado a partire da problemi verbali, scomponi immediatamente il trinomio quando esistono radici intere invece di applicare la formula risolutiva completa.
      `,
      examples: [
        {
          id: 'example-work-rate',
          title: 'Calcolo del Tasso di Lavoro Combinato',
          problemMd: md`
La pompa A può svuotare da sola una cantina allagata in $4$ ore. La pompa B può svuotare da sola la stessa cantina in $6$ ore. Quante ore impiegheranno entrambe le pompe in funzione contemporaneamente per svuotare la cantina?
          `,
          steps: [
            md`Determina i tassi orari individuali: la pompa A svuota $\frac{1}{4}$ all'ora; la pompa B svuota $\frac{1}{6}$ all'ora.`,
            md`Somma i tassi: $\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}$ della cantina all'ora.`,
            md`Calcola il tempo totale reciproco: $T = \frac{12}{5} = 2,4$ ore (ovvero 2 ore e 24 minuti).`
          ],
          answerMd: md`
Occorrono $2,4$ ore (o 2 ore e 24 minuti). Un errore comune consiste nel calcolare semplicemente la media delle ore ($\frac{4+6}{2} = 5$ ore), operazione logicamente errata.
          `
        },
        {
          id: 'example-mixture-concentration',
          title: 'Bilancio di Concentrazione di una Soluzione Chimica',
          problemMd: md`
Quanti litri di acido puro ($100\%$) devono essere aggiunti a $20$ litri di una soluzione acida al $20\%$ per ottenere una soluzione acida al $40\%$?
          `,
          steps: [
            md`Sia $x$ il numero di litri di acido puro aggiunto. Il volume di acido puro aggiunto è $1,00x$.`,
            md`Il volume iniziale di acido nella soluzione da $20$ litri è $20 \times 0,20 = 4$ litri.`,
            md`Imposta l'equazione della concentrazione finale: $\frac{4 + x}{20 + x} = 0,40$.`,
            md`Risolvi algebricamente: $4 + x = 0,40(20 + x) \implies 4 + x = 8 + 0,40x \implies 0,60x = 4 \implies x = \frac{4}{0,60} = \frac{20}{3} = 6,67$ litri.`
          ],
          answerMd: md`
Devono essere aggiunti $6,67$ litri (o $\frac{20}{3}$ litri) di acido puro. L'errore comune consiste nel ponderare i volumi in modo errato trascurando la variazione del denominatore totale.
          `
        }
      ],
      traps: [
        {
          title: 'Fare la Media dei Tassi Anziché Sommarli',
          md: md`
Quando due operatori completano un compito in $a$ e $b$ ore, i candidati calcolano spesso $\frac{a+b}{2}$. I tassi non si mediano linearmente: si sommano i loro reciproci. Converti sempre prima nei tassi unitari orari.
          `
        },
        {
          title: 'Dimenticare le Variazioni del Denominatore nelle Miscele',
          md: md`
Quando si aggiunge soluto o solvente a una miscela, cambiano sia il numeratore (sostanza pura) sia il denominatore (volume totale). Non aggiornare il denominatore $V_1 + V_2$ compromette immediatamente il risultato.
          `
        }
      ],
      check: [
        {
          id: 'check-rate-1',
          title: 'Tempo di Riempimento Combinato di Tubature',
          topic: 'Tassi di Lavoro',
          stemMd: md`
Il tubo A riempie un serbatoio in 3 ore e il tubo B riempie lo stesso serbatoio in 6 ore. Se entrambi i tubi restano aperti insieme, quante ore occorrono per riempire il serbatoio?
          `,
          options: [
            { id: 'A', text: '2 ore', note: '' },
            { id: 'B', text: '2,5 ore', note: 'Deriva da una somma errata delle frazioni.' },
            { id: 'C', text: '4,5 ore', note: 'Calcola la media delle ore invece di usare i tassi di lavoro reciproci.' },
            { id: 'D', text: '9 ore', note: 'Somma direttamente i tempi (3 + 6) invece di sommare i tassi.' },
            { id: 'E', text: '1,5 ore', note: 'Sottostima il tempo necessario effettuando una divisione errata.' }
          ],
          answer: 'A',
          workingMd: md`
Tasso A $= \frac{1}{3}$, Tasso B $= \frac{1}{6}$. Tasso combinato $= \frac{1}{3} + \frac{1}{6} = \frac{2+1}{6} = \frac{3}{6} = \frac{1}{2}$ serbatoio/ora. Tempo totale $= \frac{1}{1/2} = 2$ ore.
          `,
          lesson: 'I tassi reciproci per 3 e 6 sommati valgono 1/2, producendo esattamente 2 ore complessive.'
        },
        {
          id: 'check-rate-2',
          title: 'Velocità, Distanza e Velocità Media',
          topic: 'Problemi di Cinematica',
          stemMd: md`
Un automobilista percorre 60 km a una velocità media di 60 km/h e poi altri 60 km a una velocità media di 30 km/h. Qual è la velocità media complessiva (*average speed*) sull'intero tragitto di 120 km?
          `,
          options: [
            { id: 'A', text: '40 km/h', note: '' },
            { id: 'B', text: '45 km/h', note: 'Media direttamente le due velocità (60 + 30)/2 = 45 senza tenere conto dei tempi.' },
            { id: 'C', text: '50 km/h', note: 'Stima errata della media armonica delle velocità.' },
            { id: 'D', text: '35 km/h', note: 'Sottostima la velocità media complessiva sul percorso.' },
            { id: 'E', text: '48 km/h', note: 'Errore aritmetico nella divisione per il tempo totale.' }
          ],
          answer: 'A',
          workingMd: md`
Tempo per la prima tratta $= \frac{60\text{ km}}{60\text{ km/h}} = 1$ ora. Tempo per la seconda tratta $= \frac{60\text{ km}}{30\text{ km/h}} = 2$ ore. Distanza totale $= 60 + 60 = 120$ km. Tempo totale $= 1 + 2 = 3$ ore. Velocità media $= \frac{120\text{ km}}{3\text{ ore}} = 40$ km/h.
          `,
          lesson: 'La velocità media è sempre la distanza totale divisa per il tempo totale, mai la media aritmetica delle velocità.'
        },
        {
          id: 'check-rate-3',
          title: 'Diluizione Percentuale di una Miscela',
          topic: 'Miscele Algebriche',
          stemMd: md`
Quanti litri di acqua devono essere aggiunti a 10 litri di una soluzione salina al 30% per diluirla fino a una soluzione salina al 20%?
          `,
          options: [
            { id: 'A', text: '3 litri', note: 'Sottostima il volume di diluizione necessario.' },
            { id: 'B', text: '5 litri', note: '' },
            { id: 'C', text: '6 litri', note: 'Sovrastima il volume di acqua richiesto.' },
            { id: 'D', text: '10 litri', note: 'Raddoppia il volume totale senza verificare il bilancio di massa.' },
            { id: 'E', text: '2 litri', note: 'Diluizione insufficiente per raggiungere il 20%.' }
          ],
          answer: 'B',
          workingMd: md`
Quantità di sale puro $= 10 \times 0,30 = 3$ litri equivalenti di sale. Sia $w$ l'acqua aggiunta. Il volume totale diventa $10 + w$. Equazione di concentrazione: $\frac{3}{10 + w} = 0,20 = \frac{1}{5}$. Moltiplicando in croce: $15 = 10 + w \implies w = 5$ litri.
          `,
          lesson: 'Nei problemi di diluizione la massa del soluto rimane costante mentre aumenta il volume totale della soluzione.'
        }
      ],
      takeaways: [
        'I tassi di lavoro combinati si risolvono sommando i tassi unitari individuali (reciproci) e invertendo la somma.',
        'La velocità media è sempre la distanza totale divisa per il tempo totale, mai la media delle velocità.',
        'I problemi sulle miscele richiedono un rigoroso bilancio di massa che eguagli la massa del soluto prima e dopo la miscelazione.',
        'Traduci i problemi verbali in equazioni lineari definendo chiaramente le variabili incognite.'
      ],
      flashcards: [
        {
          front: md`Qual è la formula del tempo di lavoro combinato per i tempi $a$ e $b$?`,
          back: md`$\frac{ab}{a + b}$`
        },
        {
          front: md`Come viene definita la velocità media (*average speed*)?`,
          back: md`$\frac{\text{Distanza Totale}}{\text{Tempo Totale}}$`
        },
        {
          front: md`Cosa rimane costante quando si diluisce una soluzione con acqua pura?`,
          back: md`La massa o il volume assoluto del soluto.`
        },
        {
          front: md`Se il tubo A impiega 2 ore e il tubo B 3 ore, qual è il loro tasso combinato?`,
          back: md`$\frac{1}{2} + \frac{1}{3} = \frac{5}{6}$ del serbatoio all'ora.`
        },
        {
          front: md`Perché le velocità su distanze uguali non possono essere mediate direttamente?`,
          back: md`Perché si trascorre più tempo viaggiando alla velocità inferiore, rendendo la media armonica inferiore alla media aritmetica.`
        }
      ],
      practice: {
        examKey: 'cent-s',
        domain: 'cents-reasoning-data',
        skill: 'cents-reas-problem-modelling'
      },
      review: {
        aiAssisted: true,
        independentCheckOn: '2026-12-01',
        expertReview: null
      }
    }
  ]
};
