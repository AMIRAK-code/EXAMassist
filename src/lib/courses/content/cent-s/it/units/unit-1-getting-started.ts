import { md, type Unit } from '../../../../types';

export const gettingStartedUnitIt: Unit = {
  slug: 'getting-started',
  title: 'Formato, normalizzazione e strategia d’esame',
  summary:
    'Come funzionano le 65 domande e i 140 minuti del CEnT-S 2026/27: 6 sezioni a tempo, punteggio +1 / 0 / −0,25, normalizzazione e regole CEnT@UNI e CEnT@HOME.',
  lessons: [
    {
      slug: 'format-sections-and-normalised-score',
      title: 'Le sei sezioni del CEnT-S e il punteggio normalizzato CISIA',
      metaTitle: 'Sezioni e punteggio normalizzato CEnT-S',
      summary:
        'Scopri le 6 sezioni del CEnT-S, il numero di domande, i tempi, le regole del punteggio grezzo e la formula di normalizzazione per macroperiodo.',
      minutes: 20,
      objectives: [
        'Comprendere la struttura e la sequenza delle sei sezioni del CEnT-S e i rispettivi limiti di tempo.',
        'Calcolare il punteggio grezzo (raw score) applicando lo schema +1, 0 e −0,25 per risposte corrette, omesse ed errate.',
        'Applicare i coefficienti di facilità dei quesiti per ottenere il punteggio normalizzato (normalised score) nei macroperiodi dell’anno accademico.'
      ],
      teachMd: md`
### Struttura e tempistiche del CEnT-S

Il CISIA CEnT-S (*CISIA English Test – Sciences*) è la prova di ammissione standardizzata in lingua inglese per i corsi di laurea scientifici e ingegneristici, che sostituisce i precedenti formati TOLC-I, TOLC-E e TOLC-F in inglese. L'esame si svolge in modalità digitale, presso le sedi universitarie (CEnT@UNI) oppure a distanza con sorveglianza remota (CEnT@HOME). La prova comprende esattamente **65 domande** suddivise in **sei sezioni con temporizzazione separata**, da completare in un ordine sequenziale rigoroso.

| Sezione | Argomento (Topic) | Domande | Tempo limite | Tempo cumulato |
| :--- | :--- | :---: | :---: | :---: |
| **1** | Comprensione del testo (*Reading and Comprehension*) | 10 | 30 min | 30 min |
| **2** | Matematica (*Mathematics*) | 15 | 30 min | 60 min |
| **3** | Ragionamento su testi e dati (*Reasoning on texts and data*) | 15 | 30 min | 90 min |
| **4** | Biologia (*Biology*) | 10 | 20 min | 110 min |
| **5** | Chimica (*Chemistry*) | 10 | 20 min | 130 min |
| **6** | Fisica (*Physics*) | 5 | 10 min | 140 min |

### Meccanica del punteggio grezzo (*raw score*)

Ogni quesito del CEnT-S presenta cinque opzioni a scelta multipla (A, B, C, D, E) con esattamente una risposta corretta. Il punteggio grezzo ($S_{\text{raw}}$) viene calcolato per singola sezione e aggregato sull'intera prova secondo la formula standard CISIA:

$S_{\text{raw}} = (+1 \times N_{\text{correct}}) + (0 \times N_{\text{omitted}}) + (-0,25 \times N_{\text{wrong}})$

- **Risposta corretta**: aggiunge $+1,00$ punto.
- **Risposta omessa**: aggiunge $0,00$ punti (nessuna penalità).
- **Risposta errata**: sottrae $-0,25$ punti.

Sull'intera prova da 65 domande, il punteggio grezzo massimo conseguibile è $+65,00$ e il minimo teorico assoluto è $-16,25$.

### Normalizzazione per macroperiodo

Poiché la difficoltà può variare tra le diverse sessioni d'esame nel corso dell'anno accademico, il CISIA applica una normalizzazione per macroperiodo (*macro-period normalisation*) per garantire equità di valutazione. Il ciclo annuale di erogazione è suddiviso in cinque macroperiodi:
1. **Nov – Gen**
2. **Feb – Mar**
3. **Apr – Mag**
4. **Giu – Lug**
5. **Ago – Set**

Il punteggio normalizzato ($S_{\text{norm}}$) di ciascuna sezione rettifica il punteggio grezzo sottraendo la somma dei coefficienti di facilità (*item ease coefficients*) $c_i$ relativi agli specifici quesiti somministrati al candidato in quella sessione:

$S_{\text{norm}} = S_{\text{raw}} - \sum_{i \in \text{questions}} c_i$

I candidati possono sostenere **1 tentativo per macroperiodo**. Il contributo di iscrizione è pari a 55 € per tentativo. Le università stabiliscono pesi specifici per ciascuna sezione all'interno dei rispettivi bandi di concorso.
      `,
      examples: [
        {
          id: 'example-raw-score-calc',
          title: 'Calcolo del punteggio grezzo di sezione con penalità',
          problemMd: md`Uno studente svolge la sezione di Matematica (15 domande). Risponde correttamente a 11 domande, lascia 2 domande omesse e risponde in modo errato a 2 domande. Calcola il suo esatto punteggio grezzo per questa sezione.`,
          steps: [
            md`Individua il numero di risposte corrette $N_{\text{correct}} = 11$ e applica il moltiplicatore $+1$.`,
            md`Individua il numero di risposte omesse $N_{\text{omitted}} = 2$ e applica il moltiplicatore $0$.`,
            md`Individua il numero di risposte errate $N_{\text{wrong}} = 2$ e applica il moltiplicatore di penalità $-0,25$.`,
            md`Somma tutte le componenti per ottenere $S_{\text{raw}} = (11 \times 1) + (2 \times 0) + (2 \times -0,25) = 11 - 0,5 = 10,5$.`
          ],
          answerMd: md`Il punteggio grezzo è $10,50$. Un errore comune consiste nel dimenticare di sottrarre $0,25$ per le risposte sbagliate, assumendo erroneamente che gli errori valgano $0$ punti come le omissioni.`
        },
        {
          id: 'example-macro-normalisation',
          title: 'Applicazione dei coefficienti di facilità di coorte',
          problemMd: md`In una sezione di Chimica composta da 10 domande, uno studente ottiene un punteggio grezzo di $7,25$. La somma dei coefficienti di facilità $\sum c_i$ per il suo specifico set di quesiti è $-1,25$. Calcola il punteggio di sezione normalizzato finale.`,
          steps: [
            md`Richiama la formula di normalizzazione: $S_{\text{norm}} = S_{\text{raw}} - \sum c_i$.`,
            md`Sostituisci il punteggio grezzo $S_{\text{raw}} = 7,25$ e $\sum c_i = -1,25$.`,
            md`Esegui la sottrazione: $7,25 - (-1,25) = 7,25 + 1,25 = 8,50$.`,
            md`Concludi che il punteggio normalizzato della sezione è $8,50$.`
          ],
          answerMd: md`Il punteggio normalizzato è $8,50$. Un errore frequente è sommare il coefficiente di facilità anziché sottrarlo, oppure interpretare i coefficienti di facilità negativi come penalità positive.`
        }
      ],
      traps: [
        {
          title: 'Dare per scontato che tutte le sezioni abbiano lo stesso peso',
          md: md`Non presumere mai che ogni ateneo attribuisca lo stesso peso alle sezioni del CEnT-S. Sebbene il formato della prova sia standardizzato dal CISIA, i singoli corsi di laurea pubblicano *bandi* distinti che applicano coefficienti moltiplicativi specifici (ad esempio, pesando maggiormente Matematica e Fisica per Ingegneria, oppure Biologia e Chimica per i corsi di area biomedica).`
        },
        {
          title: 'Confondere i limiti dei macroperiodi',
          md: md`I candidati ritengono spesso di poter ripetere il test con cadenza settimanale. In realtà, il CISIA impone rigidamente il limite di **un solo tentativo per macroperiodo**, rendendo indispensabile un'attenta pianificazione del calendario nella finestra da novembre a settembre.`
        }
      ],
      check: [
        {
          id: 'check-total-questions-time',
          title: 'Durata totale del test e numero di domande',
          topic: 'Formato CEnT-S',
          stemMd: md`Qual è il numero totale esatto di domande e la durata complessiva dell'esame CEnT-S?`,
          options: [
            { id: 'A', text: '60 domande in 120 minuti', note: 'Corrisponde ai vecchi formati TOLC, ma non è corretto per l’attuale struttura del CEnT-S.' },
            { id: 'B', text: '65 domande in 140 minuti', note: '' },
            { id: 'C', text: '70 domande in 150 minuti', note: 'Supera sia il numero di domande sia il limite di tempo previsti dal regolamento del CEnT-S.' },
            { id: 'D', text: '50 domande in 100 minuti', note: 'Sottostima l’estensione complessiva delle sei sezioni che compongono il CEnT-S.' },
            { id: 'E', text: '80 domande in 160 minuti', note: 'Sovrastima in modo significativo la durata dell’esame CEnT-S, che prevede 65 quesiti.' }
          ],
          answer: 'B',
          workingMd: md`Sommando le sezioni: Comprensione del testo (10d/30m) + Matematica (15d/30m) + Ragionamento (15d/30m) + Biologia (10d/20m) + Chimica (10d/20m) + Fisica (5d/10m) si ottengono esattamente 65 domande e 140 minuti.`,
          lesson: 'Il CEnT-S è composto da 65 domande in 140 minuti suddivise in sei sezioni a tempo rigoroso.'
        },
        {
          id: 'check-raw-score-penalty',
          title: 'Valore della penalità per risposta errata',
          topic: 'Regole di punteggio',
          stemMd: md`Qual è l'esatta detrazione di punteggio applicata per una risposta errata nel CEnT-S?`,
          options: [
            { id: 'A', text: '0,00 punti (nessuna penalità)', note: 'Errato. A differenza di altri test, il CEnT-S applica una penalità negativa per scoraggiare le risposte casuali.' },
            { id: 'B', text: '0,50 punti', note: 'Errato. La penalità corrisponde alla metà di questo valore; 0,50 risulterebbe eccessivamente punitivo.' },
            { id: 'C', text: 'Detrazione di 0,25 punti (−0,25)', note: '' },
            { id: 'D', text: 'Detrazione di 1,00 punto (−1,00)', note: 'Errato. Una penalità di −1,00 annullerebbe interamente una risposta esatta, il che non corrisponde alla regola del CEnT-S.' },
            { id: 'E', text: 'Detrazione di 0,10 punti (−0,10)', note: 'Errato. La penalità standard CISIA prevista per il CEnT-S è pari a −0,25 per ciascun errore.' }
          ],
          answer: 'C',
          workingMd: md`La formula di punteggio CISIA assegna $+1$ per ogni risposta corretta, $0$ per ogni risposta omessa e $-0,25$ per ogni risposta errata.`,
          lesson: md`Le risposte errate comportano una penalità di $-0,25$ punti.`
        },
        {
          id: 'check-macro-periods',
          title: 'Numero di macroperiodi accademici',
          topic: 'Calendario delle prove',
          stemMd: md`In quanti macroperiodi è suddiviso il ciclo annuale di somministrazione del CEnT-S?`,
          options: [
            { id: 'A', text: 'Tre macroperiodi', note: 'Errato. L’anno accademico di test è suddiviso in cinque distinti macroperiodi, non in tre.' },
            { id: 'B', text: 'Quattro macroperiodi', note: 'Errato. Quattro finestre non corrispondono alla scansione bimestrale stabilita dal CISIA.' },
            { id: 'C', text: 'Cinque macroperiodi', note: '' },
            { id: 'D', text: 'Sei macroperiodi', note: 'Errato. Sebbene le sezioni della prova siano sei, i macroperiodi nell’anno accademico sono cinque.' },
            { id: 'E', text: 'Dodici periodi mensili', note: 'Errato. Le finestre di test sono accorpate in macroperiodi, anziché in singole sessioni mensili.' }
          ],
          answer: 'C',
          workingMd: md`Il CISIA suddivide l'anno accademico in 5 macroperiodi: Nov–Gen, Feb–Mar, Apr–Mag, Giu–Lug e Ago–Set.`,
          lesson: 'L’anno di test CEnT-S è articolato in 5 macroperiodi con un massimo di un tentativo per periodo.'
        }
      ],
      takeaways: [
        'Il CEnT-S comprende 65 domande in 140 minuti suddivise in 6 sezioni rigorosamente sequenziali.',
        'Il punteggio grezzo assegna +1 per le risposte corrette, 0 per le omesse e −0,25 per le errate.',
        'La normalizzazione rettifica il punteggio grezzo mediante i coefficienti di facilità di coorte su 5 macroperiodi.',
        'Le commissioni di ammissione valutano i punteggi applicando regole di ponderazione specifiche per singolo corso di laurea.'
      ],
      flashcards: [
        {
          front: md`Qual è il numero totale di domande e di minuti nel CEnT-S?`,
          back: md`65 domande in 140 minuti distribuite su sei sezioni temporizzate separatamente.`
        },
        {
          front: md`Qual è la formula del punteggio grezzo (*raw score*) nel CEnT-S?`,
          back: md`$S_{\text{raw}} = (+1 \times N_{\text{correct}}) + (0 \times N_{\text{omitted}}) + (-0,25 \times N_{\text{wrong}})$`
        },
        {
          front: md`Quanti macroperiodi prevede il calendario dei test CEnT-S?`,
          back: md`Cinque macroperiodi (Nov–Gen, Feb–Mar, Apr–Mag, Giu–Lug, Ago–Set) con 1 tentativo consentito per periodo.`
        },
        {
          front: md`Qual è il contributo di iscrizione per ogni tentativo al CEnT-S?`,
          back: md`55 € per ciascun tentativo.`
        },
        {
          front: md`Come si ricava il punteggio normalizzato dal punteggio grezzo?`,
          back: md`$S_{\text{norm}} = S_{\text{raw}} - \sum c_i$ utilizzando i coefficienti di facilità dei quesiti.`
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
    },
    {
      slug: 'penalty-pacing-and-section-locks',
      title: 'Matematica dell’eliminazione, timer di sezione e regole CEnT@HOME',
      metaTitle: 'Eliminazione, timer e regole CEnT@HOME',
      summary:
        'Padroneggia le strategie di risposta basate sul valore atteso, i blocchi di sezione, il ritmo senza calcolatrice e le regole Webex CEnT@HOME.',
      minutes: 20,
      objectives: [
        'Calcolare il valore atteso (expected value) con lo schema +1 / 0 / −0,25 quando si escludono opzioni a scelta multipla.',
        'Gestire i timer rigorosi di sezione e affrontare il blocco irreversibile senza sprecare tempo utile.',
        'Rispettare i requisiti tecnici Webex per CEnT@HOME, l’inquadratura delle telecamere e la preparazione della postazione.'
      ],
      teachMd: md`
### Matematica dell'eliminazione e valore atteso (*expected value*)

Poiché le risposte errate comportano una penalità di $-0,25$, rispondere completamente a caso (*blind guess*) tra 5 opzioni produce un valore atteso pari esattamente a $0$:

$$\text{EV} = \left(\frac{1}{5} \times 1\right) + \left(\frac{4}{5} \times (-0,25)\right) = +0,20 - 0,20 = 0,00$$

Tuttavia, quando riesci a escludere logicamente alcune opzioni errate, tentare la risposta diventa matematicamente vantaggioso. Sia $k$ il numero di opzioni plausibili rimanenti dopo l'eliminazione:

| Opzioni eliminate | Opzioni rimanenti $k$ | Calcolo del valore atteso | Valore atteso ($\text{EV}$) |
| :---: | :---: | :--- | :---: |
| **0** (Scelta casuale pura) | 5 | $\frac{1}{5}(1) + \frac{4}{5}(-0,25)$ | $0,00$ |
| **1** | 4 | $\frac{1}{4}(1) + \frac{3}{4}(-0,25)$ | $+0,0625$ |
| **2** | 3 | $\frac{1}{3}(1) + \frac{2}{3}(-0,25)$ | $+0,1667$ |
| **3** | 2 | $\frac{1}{2}(1) + \frac{1}{2}(-0,25)$ | $+0,3750$ |

Ogni volta che escludi almeno un'opzione errata, il valore atteso risulta strettamente positivo, rendendo ottimale una scelta ragionata tra le alternative rimaste.

### Timer rigorosi e blocchi di sezione (*section locks*)

La piattaforma CEnT-S applica rigorosi **blocchi di sezione**. Nel momento in cui scade il timer di una sezione, oppure se decidi di chiuderla manualmente in anticipo, **quella sezione si blocca in modo definitivo**.
- Il tempo residuo non utilizzato in una sezione completata **non può essere trasferito** alle sezioni successive.
- Non è mai possibile tornare indietro a una sezione precedente per rivedere o modificare le risposte dopo l'invio.
- Una gestione efficace del tempo richiede un ritmo (*pacing*) calibrato per quesito (ad esempio, esattamente 2 minuti per quesito di Matematica e 1 minuto per quesito di Fisica).

### Sorveglianza CEnT@HOME e configurazione della stanza

Quando si sostiene l'esame in modalità CEnT@HOME, i candidati devono utilizzare Cisco Webex e attenersi a rigidi protocolli di sicurezza:
1. **Configurazione a doppia telecamera**: una webcam principale del computer rivolta frontalmente verso il candidato e una telecamera secondaria da dispositivo mobile posizionata a un'angolazione di $45^\circ$, che inquadri la scrivania, le mani, il bordo dello schermo e la porta della stanza.
2. **Ambiente**: una stanza silenziosa e privata, con pareti libere e priva di altre persone.
3. **Materiali**: sono ammessi esclusivamente fogli bianchi per appunti e penne. Calcolatrici, smartwatch, libri di testo e auricolari sono severamente vietati.
      `,
      examples: [
        {
          id: 'example-ev-calculation',
          title: 'Calcolo del valore atteso dopo aver eliminato due opzioni',
          problemMd: md`Sei indeciso su una domanda del CEnT-S, ma riesci a escludere con certezza due opzioni chiaramente errate, lasciando tre alternative valide. Calcola il valore atteso scegliendo a caso tra le tre opzioni rimanenti.`,
          steps: [
            md`Individua il numero di opzioni rimanenti $k = 3$. La probabilità di indovinare è $\frac{1}{3}$ e la probabilità di sbagliare è $\frac{2}{3}$.`,
            md`Imposta la formula del valore atteso: $\text{EV} = \left(\frac{1}{3} \times 1\right) + \left(\frac{2}{3} \times (-0,25)\right)$.`,
            md`Calcola i singoli termini: $\frac{1}{3} \approx +0,3333$ e $\frac{2}{3} \times -0,25 = \frac{-0,50}{3} \approx -0,1667$.`,
            md`Esegui la sottrazione: $0,3333 - 0,1667 = +0,1667$ punti.`
          ],
          answerMd: md`Il valore atteso è $+0,1667$ punti per quesito. Un errore frequente è credere che tentare la risposta sia sempre penalizzante; escludere anche due sole opzioni trasforma la scelta in una strategia a valore atteso positivo.`
        },
        {
          id: 'example-pacing-allocation',
          title: 'Pianificazione del ritmo (pacing) per la sezione di Matematica',
          problemMd: md`La sezione di Matematica comprende 15 domande in 30 minuti. Calcola il tempo medio disponibile per quesito e determina quanto margine rimane se dedichi 90 secondi a ciascuna delle prime 14 domande.`,
          steps: [
            md`Calcola il tempo medio di base per quesito: $30 \text{ min} / 15 \text{ domande} = 2,0 \text{ minuti} = 120 \text{ secondi}$ a domanda.`,
            md`Calcola il tempo complessivo impiegato per le prime 14 domande a 90 secondi ciascuna: $14 \times 90 = 1260 \text{ secondi} = 21 \text{ minuti}$.`,
            md`Determina il tempo residuo per la quindicesima domanda: $30 \text{ minuti} - 21 \text{ minuti} = 9 \text{ minuti} = 540 \text{ secondi}$.`,
            md`Concludi che mantenere un ritmo snello nelle prime fasi garantisce un ampio margine di $9$ minuti per l'ultimo problema complesso.`
          ],
          answerMd: md`Rimangono $9$ minuti per l'ultima domanda. Un errore comune consiste nell'impiegare $4$ minuti nei primi passaggi algebrici, esaurendo il tempo utile per i quesiti successivi.`
        }
      ],
      traps: [
        {
          title: 'Lasciare in bianco le domande dopo aver escluso delle opzioni',
          md: md`Spesso i candidati lasciano i quesiti in bianco per timore della penalità di $-0,25$, persino dopo aver eliminato due o tre opzioni. Come dimostra il calcolo del valore atteso, escludere $\ge 1$ opzione rende statisticamente vantaggioso rispondere.`
        },
        {
          title: 'Tentare di riaprire sezioni già chiuse',
          md: md`Chi sostiene la prova conclude talvolta una sezione in anticipo aspettandosi di poter conservare i minuti avanzati o di tornare indietro per rivedere un dubbio. La piattaforma CEnT-S chiude le sezioni in modo irreversibile alla consegna o allo scadere del tempo.`
        }
      ],
      check: [
        {
          id: 'check-blind-guess-ev',
          title: 'Valore atteso di una risposta alla cieca',
          topic: 'Strategia di eliminazione',
          stemMd: md`Qual è il valore atteso matematico di una risposta completamente casuale tra 5 opzioni con sistema di punteggio +1 / 0 / −0,25?`,
          options: [
            { id: 'A', text: '+0,20 punti', note: 'Errato. Considera soltanto il guadagno della risposta corretta senza sottrarre la penalità delle 4 opzioni errate.' },
            { id: 'B', text: '+0,0625 punti', note: 'Errato. Questo valore corrisponde all’eliminazione di 1 opzione, non a una scelta casuale tra tutte e 5.' },
            { id: 'C', text: '0,00 punti', note: '' },
            { id: 'D', text: '−0,25 punti', note: 'Errato. Rappresenta la penalità di un singolo errore, non il valore atteso complessivo.' },
            { id: 'E', text: '+0,10 punti', note: 'Errato. Il valore atteso di un tentativo alla cieca su 5 opzioni è esattamente pari a zero.' }
          ],
          answer: 'C',
          workingMd: md`$\text{EV} = (1/5)(1) + (4/5)(-0,25) = 0,20 - 0,20 = 0,00$.`,
          lesson: 'Una risposta puramente casuale su 5 opzioni ha un valore atteso esattamente pari a zero.'
        },
        {
          id: 'check-section-lock-rule',
          title: 'Comportamento delle sezioni completate',
          topic: 'Gestione delle sezioni',
          stemMd: md`Che cosa accade a una sezione d'esame una volta scaduto il suo tempo o dopo averla inviata in anticipo?`,
          options: [
            { id: 'A', text: 'Rimane aperta fino al termine dell’intero esame di 140 minuti.', note: 'Errato. Le sezioni si chiudono in modo indipendente allo scadere di ciascun timer individuale.' },
            { id: 'B', text: 'Il tempo non utilizzato viene trasferito automaticamente alla sezione di Fisica.', note: 'Errato. Il tempo residuo non è mai trasferibile da una sezione all’altra in nessuna circostanza.' },
            { id: 'C', text: 'Si blocca in modo permanente e non può essere riaperta né modificata.', note: '' },
            { id: 'D', text: 'Può essere sbloccata versando una quota amministrativa di ripristino.', note: 'Errato. I blocchi di sezione costituiscono vincoli digitali permanenti e irreversibili.' },
            { id: 'E', text: 'È possibile rivedere le risposte alla fine della prova in una fase di controllo finale.', note: 'Errato. Non esiste alcuna fase conclusiva di revisione cumulativa al termine del CEnT-S.' }
          ],
          answer: 'C',
          workingMd: md`La piattaforma CEnT-S impone blocchi di sezione rigorosi: una volta chiusa, la sezione non è più accessibile.`,
          lesson: 'Le sezioni chiuse non possono mai essere riaperte e il tempo avanzato non si accumula.'
        },
        {
          id: 'check-cent-home-camera',
          title: 'Posizione della telecamera secondaria per CEnT@HOME',
          topic: 'Proctoring da remoto',
          stemMd: md`Qual è la posizione richiesta per la telecamera mobile secondaria durante una sessione d'esame CEnT@HOME tramite Webex?`,
          options: [
            { id: 'A', text: 'Posizionata direttamente dietro il monitor e rivolta verso il viso.', note: 'Errato. La webcam principale svolge già la ripresa frontale; la telecamera secondaria richiede un’inquadratura laterale.' },
            { id: 'B', text: 'Posizionata con un’angolazione di 45 gradi che mostri scrivania, mani, bordo dello schermo e porta.', note: '' },
            { id: 'C', text: 'Appoggiata a faccia in giù sul pavimento sotto la scrivania.', note: 'Errato. La telecamera deve riprendere attivamente la postazione di lavoro e le mani del candidato.' },
            { id: 'D', text: 'Fissata al soffitto e puntata perpendicolarmente verso il basso.', note: 'Errato. Il montaggio a soffitto non è previsto né pratico per le normali postazioni domestiche.' },
            { id: 'E', text: 'Tenuta in mano per effettuare una scansione della stanza ogni 10 minuti.', note: 'Errato. La telecamera secondaria deve restare fissa a un’angolazione di 45 gradi per tutta la prova.' }
          ],
          answer: 'B',
          workingMd: md`Le disposizioni CISIA per la sorveglianza remota richiedono una seconda telecamera mobile a 45 gradi che inquadri piano di lavoro, mani, bordo del monitor e porta della stanza.`,
          lesson: 'La modalità CEnT@HOME richiede una configurazione a doppia telecamera con angolazione laterale a 45 gradi.'
        }
      ],
      takeaways: [
        'Escludere anche una sola opzione errata trasforma la scelta in una strategia a valore atteso positivo.',
        'I blocchi di sezione rigorosi impediscono di riportare il tempo residuo o di riaprire sezioni già concluse.',
        'Il ritmo di svolgimento va calibrato con precisione per ciascuna sezione (ad es. 2 minuti per quesito di Matematica).',
        'CEnT@HOME richiede Cisco Webex, doppia telecamera a 45 gradi ed esclusivamente fogli bianchi per appunti.'
      ],
      flashcards: [
        {
          front: md`Qual è il valore atteso di una risposta alla cieca su 5 opzioni?`,
          back: md`$0,00$ punti $(1/5 \times 1 + 4/5 \times -0,25 = 0)$.`
        },
        {
          front: md`Qual è il valore atteso dopo aver eliminato 2 opzioni su 5?`,
          back: md`$+0,1667$ punti $(1/3 \times 1 + 2/3 \times -0,25)$.`
        },
        {
          front: md`Il tempo non utilizzato in Matematica può essere speso nella sezione di Fisica?`,
          back: md`No. Ogni sezione dispone di un timer isolato e si blocca in modo permanente alla scadenza o alla consegna.`
        },
        {
          front: md`Quale piattaforma video è obbligatoria per la sorveglianza CEnT@HOME?`,
          back: md`Cisco Webex con monitoraggio a doppia telecamera.`
        },
        {
          front: md`Quali supporti per scrivere sono consentiti durante il CEnT-S?`,
          back: md`Esclusivamente fogli di brutta copia bianchi e penne conformi alle indicazioni di sorveglianza.`
        }
      ],
      practice: {
        examKey: 'cent-s',
        domain: 'cents-mathematics',
        skill: 'cents-math-combinatorics-prob'
      },
      review: {
        aiAssisted: true,
        independentCheckOn: '2026-12-01',
        expertReview: null
      }
    }
  ]
};
