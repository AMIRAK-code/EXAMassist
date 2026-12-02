import { md, type Lesson } from '../../../../types';

export const mathLessonsItB: Lesson[] = [
  {
    slug: 'functions-domains-inverses-and-transformations',
    title: 'Funzioni, domini, inverse e trasformazioni',
    summary: 'Analizza i domini naturali delle funzioni, le funzioni composte, le funzioni inverse e le trasformazioni dei grafici.',
    minutes: 18,
    objectives: [
      'Determinare il dominio naturale (natural domain) di funzioni algebriche, irrazionali e logaritmiche.',
      'Calcolare algebricamente funzioni composte (composite functions) e funzioni inverse (inverse functions).',
      'Identificare traslazioni orizzontali e verticali, dilatazioni e simmetrie (reflections) dei grafici.'
    ],
    teachMd: md`
### Domini di funzioni e condizioni di esistenza

Il dominio naturale (natural domain) di una funzione $f(x)$ è il più ampio sottoinsieme dei numeri reali per cui l'espressione analitica è ben definita. Le principali condizioni di esistenza (domain restrictions) includono:
- I denominatori devono essere diversi da zero: $\frac{P(x)}{Q(x)} \implies Q(x) \neq 0$.
- I radicali con indice pari richiedono radicandi non negativi: $\sqrt[2k]{P(x)} \implies P(x) \ge 0$.
- I logaritmi richiedono argomenti strettamente positivi: $\log_b(P(x)) \implies P(x) > 0$.

### Funzioni composte e funzioni inverse

La composizione di funzioni $f \circ g$ (composite function) è definita come $(f \circ g)(x) = f(g(x))$. Si noti che la composizione non è in generale commutativa ($f \circ g \neq g \circ f$).

Per determinare la funzione inversa $f^{-1}(x)$ (inverse function):
1. Sostituisci $f(x)$ con $y$.
2. Scambia le variabili $x$ e $y$.
3. Risolvi l'equazione risultante rispetto a $y$.
4. Verifica che la funzione sia iniettiva (one-to-one / monotonic) sul proprio dominio.

### Trasformazioni geometriche dei grafici

Data una funzione elementare $y = f(x)$, le trasformazioni modificano il grafico (graph shifts and reflections) nel modo seguente:
- Traslazione verticale (vertical shift): $f(x) + c$ (verso l'alto di $c$ unità)
- Traslazione orizzontale (horizontal shift): $f(x - c)$ (verso destra di $c$ unità)
- Dilatazione o compressione verticale (vertical stretch/compression): $a \cdot f(x)$
- Simmetria rispetto all'asse $x$ (reflection across x-axis): $-f(x)$
- Simmetria rispetto all'asse $y$ (reflection across y-axis): $f(-x)$

### Verifica rapida per il CEnT-S

Prima di selezionare una risposta su domini o trasformazioni, verifica sempre un valore di frontiera e un punto interno al dominio. Controllare se le parentesi invertono l'ordine della composizione $f(g(x))$ rispetto a $g(f(x))$ permette di evitare i due errori più frequenti di segno e di inversione senza dover tracciare l'intero grafico punto per punto.`,
    examples: [
      {
        id: 'example-domain',
        title: 'Determinazione del dominio naturale di una funzione',
        problemMd: md`Determina il dominio naturale della funzione $f(x) = \frac{\sqrt{x - 2}}{x - 5}$.`,
        steps: [
          md`Individua la condizione sul radicale: il radicando deve essere non negativo, quindi $x - 2 \ge 0 \implies x \ge 2$.`,
          md`Individua la condizione sul denominatore: il denominatore non può annullarsi, quindi $x - 5 \neq 0 \implies x \neq 5$.`,
          md`Unisci le due condizioni: $x \ge 2$ e $x \neq 5$ si esprime in notazione a intervalli come $[2, 5) \cup (5, \infty)$.`
        ],
        answerMd: md`Il dominio è $[2, 5) \cup (5, \infty)$. Dimenticare di escludere lo zero del denominatore $x = 5$ è un errore ricorrente.`
      },
      {
        id: 'example-inverse',
        title: 'Calcolo di una funzione inversa',
        problemMd: md`Determina la funzione inversa $f^{-1}(x)$ di $f(x) = 3x - 5$.`,
        steps: [
          md`Poni $y = 3x - 5$.`,
          md`Scambia $x$ e $y$: $x = 3y - 5$.`,
          md`Risolvi rispetto a $y$: $x + 5 = 3y \implies y = \frac{x + 5}{3}$.`
        ],
        answerMd: md`La funzione inversa è $f^{-1}(x) = \frac{x + 5}{3}$. Gli errori di segno nell'isolamento di $y$ sono molto comuni.`
      }
    ],
    traps: [
      {
        title: 'Confusione tra le condizioni di esistenza',
        md: md`Ricorda che le radici con indice pari richiedono $\ge 0$, mentre gli argomenti dei logaritmi richiedono strettamente $> 0$.`
      },
      {
        title: 'Verso della traslazione orizzontale',
        md: md`In $f(x - c)$, un valore positivo $c > 0$ sposta il grafico verso destra, non verso sinistra.`
      }
    ],
    check: [
      {
        id: 'check-func-1',
        title: 'Dominio di una funzione logaritmica',
        topic: 'Dominio di funzioni (Functions Domain)',
        stemMd: md`Qual è il dominio naturale di $f(x) = \ln(x - 3)$?`,
        options: [
          { id: 'A', text: md`$[3, \infty)$`, note: 'I logaritmi non sono definiti in zero; l’argomento deve essere strettamente maggiore di 3.' },
          { id: 'B', text: md`$(3, \infty)$`, note: '' },
          { id: 'C', text: md`$(-\infty, 3)$`, note: 'Questo intervallo include valori per cui l’argomento è negativo, il che non è valido per i logaritmi.' },
          { id: 'D', text: md`$[0, \infty)$`, note: 'Questa risposta ignora la traslazione orizzontale presente nell’argomento del logaritmo.' },
          { id: 'E', text: md`$\mathbb{R} \setminus \{3\}$`, note: 'Questo insieme ammette valori minori di 3, che producono argomenti negativi non ammessi nei reali.' }
        ],
        answer: 'B',
        workingMd: md`L'argomento del logaritmo deve essere strettamente positivo: $x - 3 > 0 \implies x > 3$, ovvero l'intervallo $(3, \infty)$.`,
        lesson: 'Gli argomenti dei logaritmi devono essere strettamente positivi, escludendo gli estremi in cui si annullano.'
      },
      {
        id: 'check-func-2',
        title: 'Valutazione di una funzione composta',
        topic: 'Funzioni composte (Composite Functions)',
        stemMd: md`Se $f(x) = x^2 + 1$ e $g(x) = 2x - 3$, qual è il valore di $(f \circ g)(2)$?`,
        options: [
          { id: 'A', text: md`$2$`, note: '' },
          { id: 'B', text: md`$5$`, note: md`Questo valore corrisponde al calcolo di $f(2)$ anziché della funzione composta.` },
          { id: 'C', text: md`$10$`, note: 'Errore aritmetico nell’elevare al quadrato il risultato della funzione interna.' },
          { id: 'D', text: md`$17$`, note: md`Questo calcola $(g \circ f)(2)$ invertendo l’ordine di composizione.` },
          { id: 'E', text: md`$0$`, note: 'Valutazione errata dei termini della funzione interna.' }
        ],
        answer: 'A',
        workingMd: md`Calcola prima la funzione interna: $g(2) = 2(2) - 3 = 1$. Poi applica la funzione esterna: $f(1) = 1^2 + 1 = 2$.`,
        lesson: md`Valuta le funzioni composte procedendo dall'interno verso l'esterno: $(f \circ g)(x) = f(g(x))$.`
      },
      {
        id: 'check-func-3',
        title: 'Simmetria e traslazione del grafico',
        topic: 'Trasformazioni di funzioni (Function Transformations)',
        stemMd: md`Come si trasforma il grafico di $y = f(x)$ per ottenere $y = -f(x) + 2$?`,
        options: [
          { id: 'A', text: 'Simmetrico rispetto all’asse x e traslato verso l’alto di 2 unità', note: '' },
          { id: 'B', text: 'Simmetrico rispetto all’asse y e traslato verso l’alto di 2 unità', note: md`La simmetria rispetto all’asse $y$ richiede $f(-x)$, non $-f(x)$.` },
          { id: 'C', text: 'Simmetrico rispetto all’asse x e traslato verso il basso di 2 unità', note: 'Una costante positiva sommata all’esterno sposta il grafico verso l’alto.' },
          { id: 'D', text: 'Dilatato verticalmente e traslato a destra di 2 unità', note: 'Questa opzione interpreta erroneamente una costante esterna come traslazione orizzontale.' },
          { id: 'E', text: 'Simmetrico rispetto all’origine', note: md`La simmetria rispetto all’origine richiede entrambe le negazioni, cioè $-f(-x)$.` }
        ],
        answer: 'A',
        workingMd: md`Il segno meno esterno $-f(x)$ riflette verticalmente il grafico rispetto all'asse $x$. L'aggiunta di $+2$ trasla l'intero grafico verso l'alto di 2 unità.`,
        lesson: md`La negazione esterna $-f(x)$ produce una simmetria verticale; la somma esterna $+c$ produce una traslazione verticale.`
      }
    ],
    takeaways: [
      'Denominatore non nullo, radicando non negativo e argomento logaritmico positivo definiscono il dominio naturale.',
      'Le funzioni composte si valutano rigorosamente dall’interno verso l’esterno.',
      md`Per trovare una funzione inversa, scambia $x$ e $y$ e risolvi rispetto a $y$.`,
      'Le operazioni esterne alla funzione modificano la posizione verticale e producono simmetrie rispetto all’asse x.'
    ],
    flashcards: [
      { front: md`Qual è la condizione di esistenza per $\ln(x)$?`, back: md`$x > 0$` },
      { front: md`Come si definisce $(f \circ g)(x)$?`, back: md`$f(g(x))$` },
      { front: md`Quale trasformazione produce $-f(x)$?`, back: 'Simmetria (reflection) rispetto all’asse x.' },
      { front: md`Qual è il primo passo per calcolare la funzione inversa $f^{-1}(x)$?`, back: md`Porre $y = f(x)$, quindi scambiare $x$ e $y$.` },
      { front: md`Qual è la condizione di esistenza per $\sqrt{x}$?`, back: md`$x \ge 0$` }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-functions' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  },
  {
    slug: 'exponentials-and-logarithms',
    title: 'Equazioni esponenziali e logaritmiche e disuguaglianze',
    metaTitle: 'Equazioni esponenziali e logaritmiche',
    summary: 'Risolvi equazioni esponenziali e logaritmiche applicando le proprietà dei logaritmi e il cambio di base.',
    minutes: 18,
    objectives: [
      'Applicare le proprietà dei logaritmi (prodotto, quoziente, potenza) per semplificare espressioni.',
      'Risolvere equazioni esponenziali (exponential equations) riconducendole alla stessa base o usando i logaritmi.',
      'Risolvere equazioni logaritmiche (logarithmic equations) verificando la compatibilità con il dominio.'
    ],
    teachMd: md`
### Proprietà e leggi dei logaritmi

I logaritmi sono le funzioni inverse degli esponenziali. Per ogni base $b > 0$ con $b \neq 1$, vale $\log_b(x) = y \iff b^y = x$. È fondamentale padroneggiare le proprietà dei logaritmi (logarithm laws):
- Regola del prodotto (product rule): $\log_b(xy) = \log_b(x) + \log_b(y)$
- Regola del quoziente (quotient rule): $\log_b\left(\frac{x}{y}\right) = \log_b(x) - \log_b(y)$
- Regola della potenza (power rule): $\log_b(x^k) = k \log_b(x)$
- Formula del cambiamento di base (change of base): $\log_b(x) = \frac{\log_c(x)}{\log_c(b)}$

### Risoluzione di equazioni esponenziali

Quando risolvi equazioni esponenziali in cui l'incognita compare all'esponente:
1. Se possibile, riscrivi entrambi i membri utilizzando la stessa base: $b^{f(x)} = b^{g(x)} \implies f(x) = g(x)$.
2. Se le basi non sono facilmente riconducibili a una base comune, applica il logaritmo a entrambi i membri: $a^x = b \implies x = \frac{\ln b}{\ln a}$.

### Risoluzione di equazioni logaritmiche

Per risolvere un'equazione logaritmica, riduci i termini applicando le proprietà dei logaritmi e passa alla forma esponenziale. **Regola essenziale**: verifica sempre che le soluzioni trovate soddisfino la condizione di esistenza (domain restriction), ovvero che ogni argomento logaritmico risulti strettamente positivo. Eventuali soluzioni estranee introdotte durante i passaggi algebrici vanno scartate.

### Verifica rapida per il CEnT-S

In ogni quesito su esponenziali o logaritmi, scrivi subito la condizione di esistenza ($\text{argomento} > 0$) prima di manipolare le espressioni, e controlla se la base è compresa tra $0$ e $1$. Quando $0 < a < 1$, l'applicazione dell'esponenziale o del logaritmo inverte il verso di una disuguaglianza.`,
    examples: [
      {
        id: 'example-log-simplification',
        title: 'Semplificazione di espressioni logaritmiche',
        problemMd: md`Calcola il valore dell'espressione $\log_2(32) + \log_3(81) - \log_5(125)$.`,
        steps: [
          md`Esprimi il primo argomento come potenza della base: $32 = 2^5$, quindi $\log_2(32) = 5$.`,
          md`Calcola il secondo termine: $81 = 3^4$, quindi $\log_3(81) = 4$.`,
          md`Calcola il terzo termine: $125 = 5^3$, quindi $\log_5(125) = 3$.`,
          md`Somma e sottrai i valori ottenuti: $5 + 4 - 3 = 6$.`
        ],
        answerMd: md`Il risultato è $6$. Confondere gli esponenti con fattori moltiplicativi è un errore frequente.`
      },
      {
        id: 'example-exp-eq',
        title: 'Risoluzione di un’equazione esponenziale',
        problemMd: md`Risolvi rispetto a $x$ l'equazione $2^{3x-1} = 32$.`,
        steps: [
          md`Esprimi il membro di destra come potenza in base 2: $32 = 2^5$.`,
          md`Uguaglia gli esponenti poiché le basi sono uguali: $3x - 1 = 5$.`,
          md`Risolvi l'equazione di primo grado: $3x = 6 \implies x = 2$.`
        ],
        answerMd: md`La soluzione è $x = 2$. Dimenticare di uguagliare gli esponenti dopo aver uniformato le basi porta a errori.`
      }
    ],
    traps: [
      {
        title: 'Soluzioni logaritmiche estranee',
        md: md`Verifica sempre le soluzioni candidate nell'equazione logaritmica di partenza affinché tutti gli argomenti restino strettamente positivi.`
      },
      {
        title: 'Errore sulla somma dei logaritmi',
        md: md`Ricorda che $\log(x + y) \neq \log(x) + \log(y)$. I logaritmi trasformano i prodotti in somme, non le somme in somme.`
      }
    ],
    check: [
      {
        id: 'check-exp-1',
        title: 'Valutazione mediante proprietà dei logaritmi',
        topic: 'Proprietà dei logaritmi (Logarithms Rules)',
        stemMd: md`Qual è il valore di $\log_2(24) - \log_2(3)$?`,
        options: [
          { id: 'A', text: md`$3$`, note: '' },
          { id: 'B', text: md`$8$`, note: md`Questo risultato si ottiene dividendo gli argomenti come $24 / 3 = 8$ e dimenticando poi di calcolare il logaritmo.` },
          { id: 'C', text: md`$\log_2(21)$`, note: 'La differenza tra logaritmi corrisponde al quoziente degli argomenti, non alla loro differenza.' },
          { id: 'D', text: md`$5$`, note: 'Errore di calcolo aritmetico nella valutazione della potenza.' },
          { id: 'E', text: md`$2$`, note: md`Valore troppo piccolo, poiché $2^2 = 4 \neq 8$.` }
        ],
        answer: 'A',
        workingMd: md`Applica la regola del quoziente per i logaritmi: $\log_2(24) - \log_2(3) = \log_2\left(\frac{24}{3}\right) = \log_2(8) = 3$.`,
        lesson: md`La differenza tra due logaritmi con la stessa base è uguale al logaritmo del quoziente: $\log(a) - \log(b) = \log(a/b)$.`
      },
      {
        id: 'check-exp-2',
        title: 'Equazione esponenziale con stessa base',
        topic: 'Equazioni esponenziali (Exponential Equations)',
        stemMd: md`Risolvi rispetto a $x$ l'equazione $3^{x+2} = 27^x$.`,
        options: [
          { id: 'A', text: md`$x = 1$`, note: '' },
          { id: 'B', text: md`$x = 2$`, note: md`Sostituendo $x = 2$ si ottiene $3^4 = 81$ contro $27^2 = 729$, che non sono uguali.` },
          { id: 'C', text: md`$x = \frac{1}{2}$`, note: 'Questo valore frazionario non soddisfa l’uguaglianza tra gli esponenti.' },
          { id: 'D', text: md`$x = 3$`, note: 'Valore troppo grande rispetto agli esponenti dell’equazione.' },
          { id: 'E', text: md`$x = -1$`, note: 'La sostituzione di questa soluzione negativa non verifica l’equazione.' }
        ],
        answer: 'A',
        workingMd: md`Riscrivi $27$ come $3^3$: $3^{x+2} = (3^3)^x = 3^{3x}$. Uguagliando gli esponenti si ha $x + 2 = 3x \implies 2x = 2 \implies x = 1$.`,
        lesson: 'Uniforma le basi riscrivendo i numeri composti come potenze della base prima più piccola.'
      },
      {
        id: 'check-exp-3',
        title: 'Risoluzione di un’equazione logaritmica',
        topic: 'Equazioni logaritmiche (Logarithmic Equations)',
        stemMd: md`Qual è la soluzione dell'equazione $\log_{10}(x) + \log_{10}(x - 3) = 1$?`,
        options: [
          { id: 'A', text: md`$x = 5$`, note: '' },
          { id: 'B', text: md`$x = -2$`, note: md`Questo valore rende $\log_{10}(x)$ non definito nel campo dei numeri reali.` },
          { id: 'C', text: md`$x = 2$`, note: md`Sostituendo $x = 2$ si ottiene $\log_{10}(x-3) = \log_{10}(-1)$, espressione non valida.` },
          { id: 'D', text: md`$x = 10$`, note: 'Valore troppo elevato per la somma logaritmica assegnata.' },
          { id: 'E', text: md`$x = 5$ e $x = -2$`, note: 'Include una soluzione negativa estranea che viola le condizioni di esistenza dei logaritmi.' }
        ],
        answer: 'A',
        workingMd: md`Combina i logaritmi: $\log_{10}(x(x - 3)) = 1 \implies x(x - 3) = 10^1 = 10$. Sviluppando si ottiene $x^2 - 3x - 10 = 0 \implies (x - 5)(x + 2) = 0$. Poiché il dominio richiede $x > 3$, l'unica soluzione valida è $x = 5$.`,
        lesson: 'Scarta sempre le radici di un’equazione logaritmica che violano la positività degli argomenti.'
      }
    ],
    takeaways: [
      'I logaritmi trasformano le strutture moltiplicative in operazioni additive.',
      'Uniforma le basi delle equazioni esponenziali ogni volta che è possibile prima di uguagliare gli esponenti.',
      'Verifica sempre le soluzioni delle equazioni logaritmiche rispetto alle condizioni di esistenza.',
      'La formula del cambiamento di base collega logaritmi in base arbitraria ai logaritmi naturali.'
    ],
    flashcards: [
      { front: md`Quanto vale $\log_b(xy)$?`, back: md`$\log_b(x) + \log_b(y)$` },
      { front: md`Quanto vale $\log_b\left(\frac{x}{y}\right)$?`, back: md`$\log_b(x) - \log_b(y)$` },
      { front: md`Quanto vale $\log_b(x^k)$?`, back: md`$k \log_b(x)$` },
      { front: md`Qual è la formula del cambiamento di base per $\log_b(x)$?`, back: md`$\frac{\ln x}{\ln b}$` },
      { front: md`Qual è la condizione di esistenza per $\log_b(P(x))$?`, back: md`$P(x) > 0$` }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-exponentials-logs' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
