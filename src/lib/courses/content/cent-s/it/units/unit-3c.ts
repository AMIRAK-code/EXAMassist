import { md, type Lesson } from '../../../../types';

export const mathLessonsItC: Lesson[] = [
  {
    slug: 'combinatorics-and-probability',
    title: 'Principi di conteggio, combinazioni e probabilità',
    metaTitle: 'Conteggio, combinazioni e probabilità',
    summary: 'Padroneggia disposizioni, combinazioni, principio di moltiplicazione e assiomi fondamentali della probabilità.',
    minutes: 18,
    objectives: [
      'Applicare il principio fondamentale del conteggio (fundamental counting principle) e le formule con i fattoriali.',
      'Distinguere tra disposizioni/permutazioni (permutations, con ordine) e combinazioni (combinations, senza ordine).',
      'Calcolare probabilità teoriche di eventi composti e condizionati (conditional events).'
    ],
    teachMd: md`
### Principi di conteggio (Counting Principles)

I quesiti di calcolo combinatorio nel CEnT-S verificano la capacità di enumerare o calcolare sistematicamente lo spazio campionario (sample space) senza elencare ogni singolo caso possibile.
- Principio fondamentale del conteggio (Multiplication Principle): se un processo consiste di $k$ fasi successive con rispettivamente $n_1, n_2, \dots, n_k$ scelte possibili, il numero totale di esiti è $n_1 \times n_2 \times \dots \times n_k$.
- Disposizioni semplici (Permutations — l'ordine conta): il numero di modi per ordinare $k$ elementi scelti tra $n$ elementi distinti è:
$$P(n, k) = \frac{n!}{(n - k)!}$$
- Combinazioni semplici (Combinations — l'ordine non conta): il numero di modi per selezionare un sottoinsieme non ordinato di $k$ elementi da un insieme di $n$ elementi è:
$$C(n, k) = \binom{n}{k} = \frac{n!}{k!(n - k)!}$$

### Assiomi della probabilità (Probability Axioms)

La probabilità $P(A)$ di un evento $A$ in uno spazio campionario finito ed equiprobabile è data da:
$$P(A) = \frac{\text{Numero di casi favorevoli}}{\text{Numero totale di casi possibili}}$$

Regole fondamentali della probabilità:
- Regola dell'evento complementare (Complement rule): $P(A^c) = 1 - P(A)$ (particolarmente rapida per i quesiti con "almeno uno" tramite $1 - P(\text{nessuno})$).
- Regola della somma / probabilità totale (Addition rule): $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

### Eventi indipendenti, incompatibili e condizionati

Due trappole ricorrenti nel CEnT-S consistono nel confondere **eventi incompatibili o mutuamente esclusivi** (*mutually exclusive*, $P(A \cap B) = 0$) con **eventi indipendenti** (*independent*, $P(A \cap B) = P(A) \cdot P(B)$). Se due eventi hanno probabilità positiva e non possono verificarsi insieme, sono fortemente dipendenti: sapere che $A$ si è verificato garantisce che $B$ non si sia verificato. Al contrario, estrazioni successive *senza reimmissione* (*without replacement*) sono dipendenti perché lo spazio campionario si riduce dopo ogni passaggio, mentre le estrazioni *con reimmissione* (*with replacement*) restano indipendenti. Per qualsiasi evento $B$ con $P(B) > 0$, la probabilità condizionata (*conditional probability*) è definita da:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$
`,
    examples: [
      {
        id: 'example-combination',
        title: 'Selezione di un comitato con le combinazioni',
        problemMd: md`Un comitato di 3 persone deve essere scelto da un gruppo di 6 uomini e 4 donne. Quanti comitati diversi possono essere formati con esattamente 2 uomini e 1 donna?`,
        steps: [
          md`Calcola il numero di modi per scegliere 2 uomini tra 6: $\binom{6}{2} = \frac{6 \cdot 5}{2 \cdot 1} = 15$.`,
          md`Calcola il numero di modi per scegliere 1 donna tra 4: $\binom{4}{1} = 4$.`,
          md`Moltiplica le scelte indipendenti per il principio fondamentale del conteggio: $15 \times 4 = 60$.`
        ],
        answerMd: md`Possono essere formati 60 comitati. Sommare le combinazioni invece di moltiplicarle è un errore frequente.`
      },
      {
        id: 'example-probability',
        title: 'Calcolo della probabilità con le carte',
        problemMd: md`Una carta viene estratta a caso da un mazzo standard di 52 carte. Qual è la probabilità che sia un Asso oppure una carta di cuori?`,
        steps: [
          md`Calcola la probabilità di estrarre un Asso: $P(\text{Asso}) = \frac{4}{52} = \frac{1}{13}$.`,
          md`Calcola la probabilità di estrarre una carta di cuori: $P(\text{Cuori}) = \frac{13}{52} = \frac{1}{4}$.`,
          md`Calcola la probabilità di estrarre l'Asso di cuori (intersezione): $P(\text{Asso} \cap \text{Cuori}) = \frac{1}{52}$.`,
          md`Applica la regola di inclusione-esclusione: $P(\text{Asso} \cup \text{Cuori}) = \frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}$.`
        ],
        answerMd: md`La probabilità è $\frac{4}{13}$. Dimenticare di sottrarre l'intersezione costituita dall'Asso di cuori è l'errore più comune.`
      }
    ],
    traps: [
      {
        title: 'Confondere disposizioni (permutations) e combinazioni',
        md: md`Chiediti sempre se l'ordine conta. Se devi mettere in fila delle persone, usa le disposizioni (o permutazioni); se devi formare un comitato senza ruoli distinti, usa le combinazioni.`
      },
      {
        title: 'Omettere l\'intersezione nella formula di inclusione-esclusione',
        md: md`Quando calcoli $P(A \cup B)$, non dimenticare mai di sottrarre la sovrapposizione $P(A \cap B)$, a meno che gli eventi non siano incompatibili.`
      }
    ],
    check: [
      {
        id: 'check-prob-1',
        title: 'Calcolo di una squadra tramite combinazioni',
        topic: 'Calcolo combinatorio (Combinatorics)',
        stemMd: md`Quante squadre diverse di 4 membri possono essere formate a partire da un gruppo di 8 studenti disponibili?`,
        options: [
          { id: 'A', text: md`$1680$`, note: md`Questo valore calcola le disposizioni $P(8,4)$, assumendo erroneamente che l'ordine dei membri nella squadra conti.` },
          { id: 'B', text: md`$70$`, note: '' },
          { id: 'C', text: md`$35$`, note: 'Valore troppo basso: deriva da un errore aritmetico nella divisione dei fattoriali.' },
          { id: 'D', text: md`$512$`, note: md`Corrisponde a $2^9$, che non ha attinenza con le combinazioni di 4 elementi su 8.` },
          { id: 'E', text: md`$24$`, note: md`Corrisponde a $4!$, ovvero al solo numero di permutazioni interne di 4 elementi.` }
        ],
        answer: 'B',
        workingMd: md`Usa le combinazioni poiché l'ordine non conta: $\binom{8}{4} = \frac{8 \cdot 7 \cdot 6 \cdot 5}{4 \cdot 3 \cdot 2 \cdot 1} = \frac{1680}{24} = 70$.`,
        lesson: md`Usa le combinazioni $\binom{n}{k}$ quando selezioni sottoinsiemi non ordinati.`
      },
      {
        id: 'check-prob-2',
        title: 'Regola dell\'evento complementare',
        topic: 'Probabilità (Probability)',
        stemMd: md`Se la probabilità che uno studente superi la sezione di matematica del CEnT-S è $0.75$, qual è la probabilità che non la superi?`,
        options: [
          { id: 'A', text: md`$0.75$`, note: 'Rappresenta la probabilità originaria di superare la prova, non il suo complementare.' },
          { id: 'B', text: md`$0.25$`, note: '' },
          { id: 'C', text: md`$0.50$`, note: 'Presuppone erroneamente una ripartizione al 50% tra i due esiti.' },
          { id: 'D', text: md`$1.25$`, note: 'Una probabilità non può mai essere maggiore di 1.' },
          { id: 'E', text: md`$0.05$`, note: 'Valore decimale arbitrario ottenuto da una sottrazione errata.' }
        ],
        answer: 'B',
        workingMd: md`Per la regola del complementare: $P(\text{insuccesso}) = 1 - P(\text{successo}) = 1 - 0.75 = 0.25$.`,
        lesson: md`La probabilità dell'evento complementare è sempre $1 - P(A)$.`
      },
      {
        id: 'check-prob-3',
        title: 'Calcolo della probabilità condizionata',
        topic: 'Probabilità condizionata (Conditional Probability)',
        stemMd: md`Un sacchetto contiene 3 biglie rosse e 2 biglie blu. Due biglie vengono estratte in successione senza reimmissione (without replacement). Qual è la probabilità che entrambe le biglie estratte siano rosse?`,
        options: [
          { id: 'A', text: md`$\frac{9}{25}$`, note: 'Assume un\'estrazione con reimmissione, mantenendo costante a 5 il denominatore.' },
          { id: 'B', text: md`$\frac{3}{10}$`, note: '' },
          { id: 'C', text: md`$\frac{3}{5}$`, note: 'È soltanto la probabilità di estrarre una singola biglia rossa al primo tentativo.' },
          { id: 'D', text: md`$\frac{1}{10}$`, note: 'Valore troppo piccolo che sottostima la probabilità congiunta delle due estrazioni.' },
          { id: 'E', text: md`$\frac{6}{25}$`, note: 'Errore di calcolo nel prodotto delle frazioni dipendenti successive.' }
        ],
        answer: 'B',
        workingMd: md`Prima estrazione rossa: $\frac{3}{5}$. Seconda estrazione rossa senza reimmissione: $\frac{2}{4} = \frac{1}{2}$. Probabilità congiunta: $\frac{3}{5} \cdot \frac{1}{2} = \frac{3}{10}$.`,
        lesson: 'Senza reimmissione, le estrazioni successive hanno denominatori dello spazio campionario decrescenti.'
      }
    ],
    takeaways: [
      'Usa le disposizioni/permutazioni quando l\'ordine degli elementi conta.',
      'Usa le combinazioni quando selezioni sottoinsiemi non ordinati.',
      md`La regola dell'evento complementare stabilisce che $P(A^c) = 1 - P(A)$.`,
      'Le estrazioni successive dipendenti richiedono di aggiornare il denominatore dello spazio campionario.'
    ],
    flashcards: [
      { front: md`Qual è la formula per le combinazioni $\binom{n}{k}$?`, back: md`$\frac{n!}{k!(n-k)!}$` },
      { front: md`Qual è la formula per le disposizioni semplici $P(n,k)$?`, back: md`$\frac{n!}{(n-k)!}$` },
      { front: md`Qual è la regola della probabilità complementare $P(A^c)$?`, back: md`$1 - P(A)$` },
      { front: md`Enuncia la regola della somma (inclusione-esclusione) per la probabilità.`, back: md`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$` },
      { front: md`Che cos'è la probabilità condizionata $P(A \mid B)$?`, back: md`$\frac{P(A \cap B)}{P(B)}$` }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-combinatorics-prob' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  },
  {
    slug: 'descriptive-statistics-means-and-spread',
    title: 'Statistica descrittiva: medie, mediana e varianza',
    metaTitle: 'Statistica descrittiva: medie e varianza',
    summary: 'Calcola media aritmetica, mediana, moda e intervallo di variazione, interpretando distribuzione e dispersione dei dati.',
    minutes: 18,
    objectives: [
      'Calcolare media aritmetica (arithmetic mean), media ponderata (weighted mean) e media geometrica dalle frequenze dei dati.',
      'Determinare mediana (median) e moda (mode) per insiemi di dati raggruppati e non raggruppati.',
      'Interpretare la dispersione dei dati tramite campo di variazione (range), varianza (variance) e deviazione standard (standard deviation).'
    ],
    teachMd: md`
### Indici di posizione centrale (Measures of Central Tendency)

La statistica descrittiva sintetizza gli insiemi di dati mediante valori centrali e indici di dispersione:
- Media aritmetica (Arithmetic Mean): $\bar{x} = \frac{1}{n} \sum_{i=1}^n x_i = \frac{x_1 + x_2 + \dots + x_n}{n}$
- Media ponderata (Weighted Mean): $\bar{x}_w = \frac{\sum w_i x_i}{\sum w_i}$
- Mediana (Median): il valore centrale quando i dati sono ordinati in senso crescente. Se $n$ è pari, la mediana è la media aritmetica dei due elementi centrali.
- Moda (Mode): il valore che si presenta con maggiore frequenza nell'insieme di dati.

### Indici di dispersione (Measures of Dispersion)

Gli indici di dispersione quantificano quanto i valori siano distribuiti attorno al centro:
- Campo di variazione (Range): differenza tra il valore massimo e quello minimo: $\text{Max} - \text{Min}$.
- Varianza (Variance, $\sigma^2$): media degli scarti quadratici dalla media:
$$\sigma^2 = \frac{1}{n} \sum_{i=1}^n (x_i - \bar{x})^2$$
- Deviazione standard o scarto quadratico medio (Standard Deviation, $\sigma$): radice quadrata della varianza: $\sigma = \sqrt{\sigma^2}$.

### Interpretazione di distribuzioni simmetriche e asimmetriche (Skewed Distributions)

In una distribuzione perfettamente simmetrica a campana, media, mediana e moda coincidono. Nelle distribuzioni asimmetriche positive o oblique a destra (*right-skewed*), la media è maggiore della mediana perché i valori anomali elevati (*outliers*) trascinano la media verso l'alto. Nelle distribuzioni oblique a sinistra (*left-skewed*), la media è minore della mediana.
`,
    examples: [
      {
        id: 'example-weighted-mean',
        title: 'Calcolo della media ponderata',
        problemMd: md`Uno studente ottiene 70 in un esame con peso 30%, 80 in un esame con peso 30% e 90 in un esame con peso 40%. Qual è la media ponderata dei punteggi?`,
        steps: [
          md`Individua pesi e valori: $x_1 = 70, w_1 = 0.3$ ; $x_2 = 80, w_2 = 0.3$ ; $x_3 = 90, w_3 = 0.4$.`,
          md`Calcola la somma ponderata: $\sum w_i x_i = (0.3 \cdot 70) + (0.3 \cdot 80) + (0.4 \cdot 90) = 21 + 24 + 36 = 81$.`,
          md`Dividi per la somma dei pesi ($0.3 + 0.3 + 0.4 = 1.0$): $\bar{x}_w = \frac{81}{1.0} = 81$.`
        ],
        answerMd: md`Il punteggio medio ponderato è $81$. Dividere semplicemente per il numero delle prove ignorando i pesi è un errore tipico.`
      },
      {
        id: 'example-median',
        title: 'Calcolo della mediana con numero pari di dati',
        problemMd: md`Trova la mediana dell'insieme di dati: $\{12, 4, 19, 8, 22, 15\}$.`,
        steps: [
          md`Ordina l'insieme in senso crescente: $\{4, 8, 12, 15, 19, 22\}$.`,
          md`Conta gli elementi: $n = 6$ (pari). Le due posizioni centrali sono il 3° e il 4° elemento.`,
          md`Fai la media tra il 3° e il 4° elemento ($12$ e $15$): $\frac{12 + 15}{2} = \frac{27}{2} = 13.5$.`
        ],
        answerMd: md`La mediana è $13.5$. Dimenticare di ordinare i dati prima di cercare il valore centrale è l'errore più frequente.`
      }
    ],
    traps: [
      {
        title: 'Dimenticare di ordinare i dati prima della mediana',
        md: md`Ordina sempre i valori in senso crescente prima di individuare l'elemento centrale per la mediana.`
      },
      {
        title: 'Confondere media e mediana in dati asimmetrici',
        md: md`Nelle distribuzioni asimmetriche, i valori anomali estremi spostano la media aritmetica verso la coda, mentre la mediana rimane robusta.`
      }
    ],
    check: [
      {
        id: 'check-stat-1',
        title: 'Calcolo della media aritmetica',
        topic: 'Statistica descrittiva (Descriptive Statistics)',
        stemMd: md`Qual è la media aritmetica dell'insieme di dati $\{5, 12, 16, 20, 27\}$?`,
        options: [
          { id: 'A', text: md`$15$`, note: 'Valore vicino ma non corrisponde alla verifica esatta della somma divisa per 5.' },
          { id: 'B', text: md`$16$`, note: '' },
          { id: 'C', text: md`$17$`, note: 'Errore aritmetico nella somma o nella divisione finale.' },
          { id: 'D', text: md`$20$`, note: 'Rappresenta un singolo elemento dell\'insieme e non la media complessiva.' },
          { id: 'E', text: md`$12$`, note: 'Valore troppo basso rispetto alla distribuzione dei dati.' }
        ],
        answer: 'B',
        workingMd: md`Somma i valori: $5 + 12 + 16 + 20 + 27 = 80$. Dividi per il numero di elementi $n = 5$: $\frac{80}{5} = 16$.`,
        lesson: md`Dividi la somma esatta degli elementi per il numero totale $n$ per trovare la media aritmetica.`
      },
      {
        id: 'check-stat-2',
        title: 'Mediana di un insieme ordinato',
        topic: 'Mediana (Median)',
        stemMd: md`Qual è la mediana dell'insieme di dati $\{7, 3, 14, 19, 2, 11\}$?`,
        options: [
          { id: 'A', text: md`$11$`, note: 'È il quarto elemento dell\'insieme ordinato, non la media dei due valori centrali.' },
          { id: 'B', text: md`$9$`, note: '' },
          { id: 'C', text: md`$10.5$`, note: 'Calcola la media tra 7 e 14 senza aver prima ordinato i dati.' },
          { id: 'D', text: md`$7$`, note: 'Corrisponde a un valore centrale della lista non ordinata, quindi non è valido.' },
          { id: 'E', text: md`$9.5$`, note: 'Errore aritmetico nella media dei due termini centrali.' }
        ],
        answer: 'B',
        workingMd: md`Ordina in senso crescente: $\{2, 3, 7, 11, 14, 19\}$. I due elementi centrali sono 7 e 11. La loro media è $\frac{7 + 11}{2} = 9$.`,
        lesson: md`Ordina sempre i dati prima di cercare la mediana; se $n$ è pari occorre fare la media dei due valori centrali.`
      },
      {
        id: 'check-stat-3',
        title: 'Calcolo del voto medio ponderato',
        topic: 'Media ponderata (Weighted Mean)',
        stemMd: md`Uno studente ha una media dei quiz pari a 70 (peso 0.2), una media delle prove intermedie pari a 80 (peso 0.3) e un voto all'esame finale pari a 90 (peso 0.5). Qual è il voto complessivo ponderato?`,
        options: [
          { id: 'A', text: md`$80$`, note: 'Presuppone una semplice media aritmetica non ponderata dei tre voti.' },
          { id: 'B', text: md`$83$`, note: '' },
          { id: 'C', text: md`$85$`, note: 'Valore troppo elevato rispetto ai pesi assegnati alle componenti.' },
          { id: 'D', text: md`$78$`, note: 'Errore aritmetico nella moltiplicazione tra voti e rispettivi pesi.' },
          { id: 'E', text: md`$81$`, note: 'Lieve imprecisione di calcolo nella somma ponderata.' }
        ],
        answer: 'B',
        workingMd: md`Calcola la somma ponderata: $(0.2 \cdot 70) + (0.3 \cdot 80) + (0.5 \cdot 90) = 14 + 24 + 45 = 83$.`,
        lesson: 'La media ponderata moltiplica ciascun punteggio per il proprio peso proporzionale prima di sommare.'
      }
    ],
    takeaways: [
      md`La media aritmetica è la somma dei valori divisa per il conteggio $n$.`,
      'Ordina sempre i dati in senso crescente prima di individuare la mediana.',
      'La media ponderata tiene conto della diversa importanza o frequenza dei componenti.',
      'La varianza misura la media degli scarti quadratici dalla media aritmetica.'
    ],
    flashcards: [
      { front: md`Qual è la formula della media aritmetica $\bar{x}$?`, back: md`$\frac{1}{n} \sum x_i$` },
      { front: md`Come si calcola la mediana per un insieme di dimensione pari $n$?`, back: md`Si fa la media dei due elementi centrali dopo aver ordinato i dati.` },
      { front: md`Qual è la formula della media ponderata?`, back: md`$\frac{\sum w_i x_i}{\sum w_i}$` },
      { front: md`Che cos'è concettualmente la varianza $\sigma^2$?`, back: md`La media degli scarti quadratici rispetto alla media aritmetica.` },
      { front: md`Come è collegata la deviazione standard alla varianza?`, back: md`La deviazione standard è la radice quadrata della varianza: $\sigma = \sqrt{\sigma^2}$.` }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-statistics' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
