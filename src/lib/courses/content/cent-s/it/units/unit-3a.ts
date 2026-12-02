import { md, type Lesson } from '../../../../types';

export const mathUnitMetaIt = {
  slug: 'mathematics',
  title: 'Matematica',
  summary: 'Quindici quesiti in 30 minuti sui sette nuclei CISIA: numeri, algebra, geometria, funzioni, logaritmi, probabilità e statistica.'
};

export const mathLessonsItA: Lesson[] = [
  {
    slug: 'numbers-powers-radicals-and-percentages',
    title: 'Numeri, potenze, radicali e percentuali',
    summary: 'Padroneggia strutture aritmetiche, esponenti frazionari, semplificazione di radicali e variazioni percentuali senza calcolatrice.',
    minutes: 20,
    objectives: [
      'Eseguire in modo rapido ed efficiente operazioni con numeri razionali (rational numbers) e irrazionali.',
      'Semplificare espressioni con potenze (powers) ed equazioni con radicali (radicals).',
      'Calcolare variazioni percentuali successive (successive percentage changes) e ripartizioni proporzionali.'
    ],
    teachMd: md`
### Aritmetica e sistemi numerici

La sezione di matematica (*Mathematics*) del CEnT-S valuta la padronanza dell'aritmetica di base e del calcolo algebrico senza l'uso della calcolatrice. È indispensabile saper convertire con sicurezza tra frazioni, decimali e percentuali, nonché manipolare esponenti interi e frazionari (*fractional exponents*).

Ricorda le proprietà fondamentali delle potenze (*exponent laws*):
- Prodotto di potenze con la stessa base: $a^m \cdot a^n = a^{m+n}$
- Quoziente di potenze con la stessa base: $\frac{a^m}{a^n} = a^{m-n}$
- Potenza di potenza: $(a^m)^n = a^{m \cdot n}$
- Esponente negativo (*negative exponent*): $a^{-m} = \frac{1}{a^m}$
- Esponente frazionario: $a^{\frac{p}{q}} = \sqrt[q]{a^p}$

### Semplificazione dei radicali e razionalizzazione

Per semplificare un radicale (*radical*), scomponi il radicando estraendo il più grande quadrato perfetto (o cubo perfetto):
$$\sqrt{75} = \sqrt{25 \cdot 3} = 5\sqrt{3}$$

Per razionalizzare (*rationalize*) denominatori binomi, moltiplica numeratore e denominatore per il fattore coniugato (*conjugate*). Ad esempio, per razionalizzare $\frac{2}{3 - \sqrt{5}}$, moltiplica per $\frac{3 + \sqrt{5}}{3 + \sqrt{5}}$:
$$\frac{2(3 + \sqrt{5})}{(3 - \sqrt{5})(3 + \sqrt{5})} = \frac{6 + 2\sqrt{5}}{9 - 5} = \frac{6 + 2\sqrt{5}}{4} = \frac{3 + \sqrt{5}}{2}$$

### Struttura percentuale e variazioni successive

I problemi sulle percentuali (*percentages*) ricorrono frequentemente in contesti finanziari e proporzionali. Un aumento di prezzo del $p\%$ seguito da una diminuzione del $p\%$ non riporta al valore iniziale, poiché la seconda percentuale si applica alla nuova base.

| Operazione | Fattore moltiplicativo (*multiplier*) | Esempio con 100 € |
| :--- | :--- | :--- |
| Aumento del $20\%$ | $1,20$ | 120 € |
| Riduzione del $20\%$ | $0,80$ | 80 € |
| Variazione successiva $+10\%$ e $-10\%$ | $1,10 \times 0,90 = 0,99$ | 99 € (perdita netta dell'$1\%$) |

### Strategia d'esame senza calcolatrice

Cerca sempre di scomporre in fattori e semplificare prima di eseguire moltiplicazioni onerose. Quando devi confrontare frazioni o radici, stima gli intervalli decimali usando valori noti come $\sqrt{2} \approx 1,414$ e $\sqrt{3} \approx 1,732$.
`,
    examples: [
      {
        id: 'example-powers-radical',
        title: 'Semplificare un\'espressione con radicali',
        problemMd: md`Semplifica l'espressione $\sqrt{12} + \sqrt{27} - \sqrt{3}$ riducendola a un unico termine.`,
        steps: [
          md`Scomponi ogni radicando evidenziando i fattori quadrati perfetti: $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$.`,
          md`Scomponi il secondo termine: $\sqrt{27} = \sqrt{9 \cdot 3} = 3\sqrt{3}$.`,
          md`Somma i radicali simili (*like radical terms*): $2\sqrt{3} + 3\sqrt{3} - \sqrt{3} = (2 + 3 - 1)\sqrt{3} = 4\sqrt{3}$.`
        ],
        answerMd: md`Il risultato semplificato è $4\sqrt{3}$. Un errore comune consiste nel sommare direttamente i radicandi scrivendo $\sqrt{12+27} = \sqrt{39}$, operazione non valida per la somma di radicali.`
      },
      {
        id: 'example-percentage-successive',
        title: 'Variazioni percentuali successive',
        problemMd: md`Un articolo dal prezzo di 200 € subisce un rincaro (*markup*) del $25\%$ e successivamente uno sconto (*discount*) del $20\%$. Qual è il prezzo finale?`,
        steps: [
          md`Calcola il prezzo dopo l'aumento del $25\%$: $200 \times 1,25 = 250$ (250 €).`,
          md`Calcola il prezzo dopo lo sconto del $20\%$ sul nuovo importo: $250 \times (1 - 0,20) = 250 \times 0,80 = 200$ (200 €).`,
          md`Osserva che la variazione netta è nulla perché un aumento del $25\%$ seguito da uno sconto del $20\%$ compensa esattamente i fattori moltiplicativi: $1,25 \times 0,80 = 1,0$.`
        ],
        answerMd: md`Il prezzo finale è 200 €. Spesso gli studenti suppongono erroneamente che un aumento del $25\%$ e una riduzione del $20\%$ si traducano in un $+5\%$ netto, ignorando il cambio della base di calcolo.`
      }
    ],
    traps: [
      {
        title: 'Sommare direttamente i radicandi',
        md: md`Non scrivere mai $\sqrt{a} + \sqrt{b} = \sqrt{a+b}$. I radicali possono essere sommati algebricamente solo quando hanno lo stesso indice e lo stesso radicando.`
      },
      {
        title: 'Confondere la base della percentuale',
        md: md`Quando una quantità varia per percentuali successive, applica sempre i fattori moltiplicativi in sequenza sul valore aggiornato anziché sommare o sottrarre direttamente le percentuali.`
      }
    ],
    check: [
      {
        id: 'check-num-1',
        title: 'Calcolo di potenze con esponente frazionario negativo',
        topic: 'Numeri e potenze',
        stemMd: md`Qual è il valore esatto di $\left(\frac{8}{27}\right)^{-\frac{2}{3}}$?`,
        options: [
          { id: 'A', text: md`$\frac{4}{9}$`, note: 'Questo è il quadrato della base senza inversione né applicazione della radice cubica.' },
          { id: 'B', text: md`$\frac{9}{4}$`, note: '' },
          { id: 'C', text: md`$-\frac{9}{4}$`, note: 'Un esponente negativo inverte la base, ma non rende negativo il risultato numerico.' },
          { id: 'D', text: md`$\frac{8}{27}$`, note: 'Questo valore lascia invariata la base originale, ignorando del tutto l\'esponente.' },
          { id: 'E', text: md`$\frac{27}{8}$`, note: 'Questo risultato inverte la base ma dimentica di applicare la radice cubica e l\'elevamento al quadrato.' }
        ],
        answer: 'B',
        workingMd: md`Innanzitutto, applica il segno meno dell'esponente invertendo la frazione: $\left(\frac{27}{8}\right)^{\frac{2}{3}}$. Successivamente, estrai la radice cubica ed eleva al quadrato: $\left(\sqrt[3]{\frac{27}{8}}\right)^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$.`,
        lesson: 'Gli esponenti frazionari negativi invertono la base e combinano l\'estrazione di radice con l\'elevamento a potenza.'
      },
      {
        id: 'check-num-2',
        title: 'Aritmetica nella semplificazione di radicali',
        topic: 'Radicali',
        stemMd: md`Calcola il valore di $\sqrt{48} - 2\sqrt{3} + \sqrt{12}$ nella forma più semplice.`,
        options: [
          { id: 'A', text: md`$4\sqrt{3}$`, note: '' },
          { id: 'B', text: md`$2\sqrt{3}$`, note: md`Questo errore deriva dall'aver omesso il contributo di $\sqrt{12} = 2\sqrt{3}$.` },
          { id: 'C', text: md`$6\sqrt{3}$`, note: md`Questo errore di calcolo nasce dalla somma errata dei coefficienti senza semplificare correttamente $\sqrt{48}$.` },
          { id: 'D', text: md`$\sqrt{58}$`, note: 'Questa opzione combina impropriamente i radicandi per somma invece di estrarre i fattori quadrati.' },
          { id: 'E', text: md`$8\sqrt{3}$`, note: 'Questo valore sovrastima i termini raddoppiando in modo errato il coefficiente centrale.' }
        ],
        answer: 'A',
        workingMd: md`Semplifica ciascun radicale: $\sqrt{48} = \sqrt{16 \cdot 3} = 4\sqrt{3}$; $-2\sqrt{3}$ rimane invariato; $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$. Combinando i termini si ottiene $4\sqrt{3} - 2\sqrt{3} + 2\sqrt{3} = 4\sqrt{3}$.`,
        lesson: 'Estrai sempre i fattori quadrati più grandi prima di sommare algebricamente i radicali.'
      },
      {
        id: 'check-num-3',
        title: 'Riduzioni di prezzo successive',
        topic: 'Percentuali',
        stemMd: md`Una giacca dal prezzo originario di 150 € subisce uno sconto del $20\%$, seguito da un ulteriore sconto del $10\%$ sul prezzo già ribassato. Qual è il prezzo finale?`,
        options: [
          { id: 'A', text: '112,50 €', note: md`Corrisponde a una riduzione totale del $25\%$ anziché agli sconti sequenziali del $20\%$ e del $10\%$.` },
          { id: 'B', text: '105,00 €', note: md`Deriva dalla somma $20\% + 10\% = 30\%$ applicata alla base originaria di 150 € ($150 \times 0,70 = 105$) anziché in sequenza.` },
          { id: 'C', text: '108,00 €', note: '' },
          { id: 'D', text: '120,00 €', note: md`Questo valore tiene conto soltanto del primo sconto del $20\%$ e trascura il secondo.` },
          { id: 'E', text: '99,00 €', note: 'Questo importo utilizza fattori moltiplicativi errati riferiti a un diverso valore di partenza.' }
        ],
        answer: 'C',
        workingMd: md`Dopo lo sconto del $20\%$, il prezzo diventa $150 \times 0,80 = 120$ (120 €). Dopo l'ulteriore sconto del $10\%$, il prezzo finale è $120 \times 0,90 = 108$ (108,00 €).`,
        lesson: md`Le riduzioni percentuali successive si calcolano moltiplicando i fattori decimali in sequenza (ad esempio, $0,80 \times 0,90 = 0,72$).`
      }
    ],
    takeaways: [
      'Converti gli esponenti frazionari in forma radicale per agevolare il calcolo a mente.',
      'Estrai sempre il più grande fattore quadrato perfetto quando semplifichi un radicale.',
      'Le variazioni percentuali successive moltiplicano i rispettivi fattori e non si sommano.',
      'Razionalizza i denominatori binomi sfruttando il prodotto notevole con il coniugato.'
    ],
    flashcards: [
      { front: md`Quanto vale $a^{-n}$?`, back: md`$\frac{1}{a^n}$` },
      { front: md`Come si riscrive $a^{\frac{m}{n}}$ in forma radicale?`, back: md`$\sqrt[n]{a^m}$ oppure $(\sqrt[n]{a})^m$` },
      { front: md`Come si razionalizza $\frac{1}{\sqrt{a} + \sqrt{b}}$?`, back: md`Moltiplicando numeratore e denominatore per il coniugato $\sqrt{a} - \sqrt{b}$.` },
      { front: md`Qual è il fattore complessivo di un aumento del $+20\%$ seguito da un calo del $-20\%$?`, back: md`$1,20 \times 0,80 = 0,96$ (diminuzione netta del $4\%$).` },
      { front: md`Quanto vale $\sqrt{a \cdot b}$ per $a, b \ge 0$?`, back: md`$\sqrt{a} \cdot \sqrt{b}$` }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-numbers' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  },
  {
    slug: 'polynomials-equations-inequalities-and-systems',
    title: 'Polinomi, equazioni, disequazioni e sistemi',
    summary: 'Risolvi equazioni lineari e quadratiche, scomponi polinomi, analizza disequazioni e risolvi sistemi lineari.',
    minutes: 20,
    objectives: [
      'Scomporre polinomi (polynomials) tramite raccoglimento, differenza di quadrati e formula risolutiva.',
      'Risolvere disequazioni (inequalities) lineari e di secondo grado mediante studio del segno.',
      md`Risolvere sistemi lineari (*linear systems*) $2 \times 2$ e $3 \times 3$ per sostituzione o riduzione.`
    ],
    teachMd: md`
### Scomposizione di polinomi e prodotti notevoli

La manipolazione algebrica nel CEnT-S si fonda sul riconoscimento immediato dei prodotti notevoli (*polynomial identities*). Memorizza questi sviluppi fondamentali:
- Differenza di quadrati (*difference of squares*): $a^2 - b^2 = (a - b)(a + b)$
- Quadrato di un binomio (*square of a binomial*): $(a \pm b)^2 = a^2 \pm 2ab + b^2$
- Somma e differenza di cubi: $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$

### Equazioni di secondo grado e discriminante

Per qualsiasi equazione quadratica (*quadratic equation*) in forma normale $ax^2 + bx + c = 0$ (con $a \neq 0$), le radici sono date dalla formula risolutiva:
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

Il discriminante (*discriminant*) $\Delta = b^2 - 4ac$ determina la natura delle soluzioni:
- $\Delta > 0$: due radici reali distinte.
- $\Delta = 0$: una radice reale doppia (due soluzioni coincidenti).
- $\Delta < 0$: nessuna soluzione reale (due radici complesse coniugate, nessuna intersezione con l'asse $x$).

### Disequazioni e studio del segno

Quando risolvi disequazioni fratte o non lineari come $\frac{x-1}{x+2} \ge 0$, non moltiplicare mai entrambi i membri per il denominatore a meno che tu non abbia la certezza che sia strettamente positivo. Individua invece tutti i punti critici (zeri di numeratore e denominatore), imponi la condizione di esistenza (*domain*), e traccia il quadro dei segni (*sign chart*).

### Sistemi lineari

I sistemi lineari in due incognite rappresentano rette nel piano cartesiano:
1. Sistema determinato (soluzione unica): le rette si intersecano in un solo punto.
2. Sistema indeterminato (infinite soluzioni): le rette sono coincidenti.
3. Sistema impossibile (nessuna soluzione): le rette sono parallele e distinte.
`,
    examples: [
      {
        id: 'example-quad-ineq',
        title: 'Risolvere una disequazione di secondo grado',
        problemMd: md`Determina l'insieme di tutti i numeri reali $x$ che soddisfano $x^2 - 5x + 6 \le 0$.`,
        steps: [
          md`Scomponi il trinomio quadratico: $x^2 - 5x + 6 = (x - 2)(x - 3) \le 0$.`,
          md`Individua le radici dell'equazione associata: $x = 2$ e $x = 3$.`,
          md`Studia il segno negli intervalli $(-\infty, 2)$, $(2, 3)$ e $(3, \infty)$. Il prodotto è negativo o nullo nell'intervallo interno tra le due radici.`
        ],
        answerMd: md`L'intervallo soluzione è $[2, 3]$. Un errore frequente consiste nell'invertire il verso della disequazione prendendo i valori esterni oppure nello sbagliare il segno ai punti di controllo.`
      },
      {
        id: 'example-linear-system',
        title: 'Risolvere un sistema lineare',
        problemMd: md`Risolvi il seguente sistema lineare nelle incognite $(x, y)$: $2x + y = 7$ e $x - 3y = -7$.`,
        steps: [
          md`Esplicita $x$ in funzione di $y$ dalla seconda equazione: $x = 3y - 7$.`,
          md`Sostituisci nella prima equazione: $2(3y - 7) + y = 7$.`,
          md`Sviluppa i calcoli e risolvi rispetto a $y$: $6y - 14 + y = 7 \implies 7y = 21 \implies y = 3$.`,
          md`Ricava $x$: $x = 3(3) - 7 = 2$.`
        ],
        answerMd: md`La soluzione unica è $(x, y) = (2, 3)$. Gli errori di segno o di calcolo durante la sostituzione rappresentano l'insidia più comune.`
      }
    ],
    traps: [
      {
        title: 'Eliminare denominatori variabili nelle disequazioni',
        md: md`Non moltiplicare mai una disequazione per un'espressione contenente l'incognita senza conoscere il suo segno su tutto il dominio ammissibile.`
      },
      {
        title: 'Fraintendere il discriminante negativo',
        md: md`Quando analizzi le soluzioni reali di un'equazione quadratica, ricorda che $\Delta < 0$ indica l'assenza di soluzioni reali, non l'esistenza di radici negative.`
      }
    ],
    check: [
      {
        id: 'check-alg-1',
        title: 'Radici di un\'equazione quadratica',
        topic: 'Equazioni algebriche',
        stemMd: md`Quali sono le soluzioni dell'equazione $2x^2 - 8x + 6 = 0$?`,
        options: [
          { id: 'A', text: md`$x = 1$ e $x = 3$`, note: '' },
          { id: 'B', text: md`$x = -1$ e $x = -3$`, note: 'Segni errati: sostituendoli nell\'equazione si ottengono termini lineari positivi che non si annullano.' },
          { id: 'C', text: md`$x = 2$ e $x = 4$`, note: 'Queste sono le radici di un\'altra equazione quadratica traslata.' },
          { id: 'D', text: md`$x = 1$ e $x = -3$`, note: 'I segni discordi non soddisfano la somma dei coefficienti della parte lineare.' },
          { id: 'E', text: md`$x = 3$ e $x = 6$`, note: 'Questi valori non verificano l\'equazione quadratica di partenza.' }
        ],
        answer: 'A',
        workingMd: md`Dividi l'intera equazione per 2: $x^2 - 4x + 3 = 0$. Scomponendo si ottiene $(x - 1)(x - 3) = 0$, da cui $x = 1$ e $x = 3$.`,
        lesson: 'Semplifica le equazioni di secondo grado dividendo per eventuali fattori numerici comuni prima di scomporre.'
      },
      {
        id: 'check-alg-2',
        title: 'Studio del segno di una disequazione fratta',
        topic: 'Disequazioni',
        stemMd: md`Qual è l'insieme delle soluzioni della disequazione $\frac{x - 3}{x + 1} \le 0$?`,
        options: [
          { id: 'A', text: md`$x \le -1$ oppure $x \ge 3$`, note: 'Questo insieme rappresenta gli intervalli esterni dove la frazione è positiva.' },
          { id: 'B', text: md`$-1 < x \le 3$`, note: '' },
          { id: 'C', text: md`$-1 \le x \le 3$`, note: md`Includere $x = -1$ provoca una divisione per zero, rendendo l'espressione priva di significato.` },
          { id: 'D', text: md`$x < -1$ oppure $x > 3$`, note: 'Le disuguaglianze strette omettono lo zero del numeratore e selezionano l\'intervallo errato.' },
          { id: 'E', text: md`$x \le 3$`, note: 'Questa risposta ignora completamente la condizione di esistenza sul denominatore.' }
        ],
        answer: 'B',
        workingMd: md`I punti critici sono $x = 3$ (zero del numeratore, incluso) e $x = -1$ (zero del denominatore, escluso per condizione di esistenza). Lo studio del segno mostra che il quoziente è minore o uguale a zero su $(-1, 3]$.`,
        lesson: 'Gli zeri del denominatore vanno sempre esclusi dal dominio delle soluzioni di una disequazione.'
      },
      {
        id: 'check-alg-3',
        title: 'Intersezione in un sistema lineare',
        topic: 'Sistemi lineari',
        stemMd: md`Se $3x - 2y = 4$ e $x + 2y = 8$, qual è il valore di $x$?`,
        options: [
          { id: 'A', text: md`$x = 2$`, note: 'Sostituendo questo valore nelle equazioni del sistema non si ottiene coerenza per $y$.' },
          { id: 'B', text: md`$x = 3$`, note: '' },
          { id: 'C', text: md`$x = 4$`, note: md`Questo risultato presuppone $y = 0$, violando la seconda equazione.` },
          { id: 'D', text: md`$x = 1$`, note: 'Valore troppo piccolo per soddisfare simultaneamente entrambe le equazioni lineari.' },
          { id: 'E', text: md`$x = 5$`, note: 'Valore eccessivo rispetto all\'equilibrio lineare imposto dal sistema.' }
        ],
        answer: 'B',
        workingMd: md`Somma membro a membro le due equazioni per eliminare $y$: $(3x - 2y) + (x + 2y) = 4 + 8 \implies 4x = 12 \implies x = 3$.`,
        lesson: 'Applica il metodo di riduzione per somma quando i coefficienti di una variabile sono opposti.'
      }
    ],
    takeaways: [
      'Riconosci immediatamente i prodotti notevoli per scomporre rapidamente i polinomi.',
      md`Il discriminante $\Delta = b^2 - 4ac$ classifica il numero di radici reali di un'equazione quadratica.`,
      'Non eliminare mai un denominatore contenente l\'incognita in una disequazione senza conoscerne il segno.',
      'Verifica sempre le condizioni di esistenza prima di scrivere l\'insieme delle soluzioni.'
    ],
    flashcards: [
      { front: md`Qual è la scomposizione di $a^2 - b^2$?`, back: md`$(a - b)(a + b)$` },
      { front: md`Qual è la formula risolutiva di $ax^2 + bx + c = 0$?`, back: md`$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$` },
      { front: md`Cosa implica $\Delta < 0$ per le radici di un'equazione quadratica?`, back: md`Nessuna radice reale (due radici complesse coniugate).` },
      { front: md`Qual è lo sviluppo di $(a + b)^3$?`, back: md`$a^3 + 3a^2b + 3ab^2 + b^3$` },
      { front: md`Quando occorre escludere un valore in una disequazione fratta?`, back: md`Ogni volta che quel valore annulla il denominatore.` }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-algebra' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  },
  {
    slug: 'plane-solid-cartesian-geometry-and-trigonometry',
    title: 'Geometria piana, solida, cartesiana e trigonometria',
    metaTitle: 'Geometria e trigonometria',
    summary: 'Padroneggia formule per triangoli, cerchi, solidi 3D, coordinate cartesiane e identità trigonometriche fondamentali.',
    minutes: 22,
    objectives: [
      'Calcolare aree e perimetri di triangoli, quadrilateri e cerchi (circles), nonché volumi dei solidi principali.',
      'Applicare il teorema di Pitagora, il teorema dei seni (sine rule) e il teorema del coseno (cosine rule).',
      'Determinare distanze, punti medi (midpoints) ed equazioni della retta nel piano cartesiano.'
    ],
    teachMd: md`
### Geometria piana e triangoli

La geometria piana (*plane geometry*) nel CEnT-S richiede l'applicazione rapida delle relazioni angolari e delle formule di area e volume:
- Area del triangolo: $A = \frac{1}{2}bh = \frac{1}{2}ab \sin C$
- Teorema di Pitagora (*Pythagorean theorem*) nei triangoli rettangoli: $a^2 + b^2 = c^2$
- Triangoli rettangoli notevoli: $30^{\circ}-60^{\circ}-90^{\circ}$ (lati $x, x\sqrt{3}, 2x$) e $45^{\circ}-45^{\circ}-90^{\circ}$ (lati $x, x, x\sqrt{2}$).

### Rapporti e identità trigonometriche

In un triangolo rettangolo, i rapporti trigonometrici (*trigonometric ratios*) sono definiti rispetto a un angolo acuto $\theta$:
$$\sin \theta = \frac{\text{opposto}}{\text{ipotenusa}}, \quad \cos \theta = \frac{\text{adiacente}}{\text{ipotenusa}}, \quad \tan \theta = \frac{\sin \theta}{\cos \theta}$$

Prima relazione fondamentale della goniometria:
$$\sin^2 \theta + \cos^2 \theta = 1$$

Per triangoli qualsiasi (obliquangoli), utilizza il teorema dei seni (*Sine Rule*) e il teorema del coseno (*Cosine Rule*, o di Carnot):
- Teorema dei seni: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$
- Teorema del coseno: $c^2 = a^2 + b^2 - 2ab \cos C$

### Geometria analitica nel piano cartesiano

Nel piano cartesiano (*Cartesian coordinate plane*):
- Distanza tra $(x_1, y_1)$ e $(x_2, y_2)$: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
- Punto medio (*midpoint*): $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$
- Equazione della retta passante per un punto con coefficiente angolare (*slope*) $m$: $y - y_1 = m(x - x_1)$, dove $m = \frac{y_2 - y_1}{x_2 - x_1}$.
`,
    examples: [
      {
        id: 'example-triangle-area',
        title: 'Calcolare l\'area del triangolo con il seno',
        problemMd: md`Determina l'area di un triangolo avente lati $a = 6$, $b = 10$ e angolo compreso $C = 30^{\circ}$.`,
        steps: [
          md`Richiama la formula trigonometrica dell'area: $A = \frac{1}{2}ab \sin C$.`,
          md`Sostituisci i dati forniti: $A = \frac{1}{2}(6)(10) \sin(30^{\circ})$.`,
          md`Valuta usando il valore noto ($\sin(30^{\circ}) = \frac{1}{2}$): $A = 30 \cdot \frac{1}{2} = 15$.`
        ],
        answerMd: md`L'area misura $15$. Un errore frequente consiste nello scambiare $\sin(30^{\circ})$ con $\cos(30^{\circ})$.`
      },
      {
        id: 'example-cartesian-distance',
        title: 'Distanza cartesiana tra due punti',
        problemMd: md`Calcola la distanza tra i punti $A(1, 2)$ e $B(4, 6)$.`,
        steps: [
          md`Applica la formula della distanza: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`,
          md`Sostituisci le coordinate: $d = \sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{3^2 + 4^2}$.`,
          md`Calcola i quadrati ed estrai la radice: $d = \sqrt{9 + 16} = \sqrt{25} = 5$.`
        ],
        answerMd: md`La distanza è $5$, corrispondente alla classica terna pitagorica $3-4-5$. Dimenticare di estrarre la radice quadrata finale è un errore ricorrente.`
      }
    ],
    traps: [
      {
        title: 'Confondere seno e coseno nella formula dell\'area',
        md: md`Quando usi $\frac{1}{2}ab \sin C$, assicurati che $C$ sia proprio l'angolo compreso tra i lati $a$ e $b$.`
      },
      {
        title: 'Dimenticare la radice nella formula della distanza',
        md: md`La formula della distanza somma i quadrati delle differenze tra coordinate sotto radice quadrata; omettere il radicale restituisce il quadrato della distanza.`
      }
    ],
    check: [
      {
        id: 'check-geo-1',
        title: 'Applicazione del teorema del coseno',
        topic: 'Trigonometria',
        stemMd: md`In un triangolo con lati $a = 3$, $b = 5$ e angolo compreso $\gamma = 60^{\circ}$, qual è la lunghezza del lato $c$?`,
        options: [
          { id: 'A', text: md`$7$`, note: 'Valore eccessivo: ignora il termine sottrattivo legato al coseno.' },
          { id: 'B', text: md`$4$`, note: 'Questo risultato deriva da una semplificazione aritmetica scorretta.' },
          { id: 'C', text: md`$\sqrt{19}$`, note: '' },
          { id: 'D', text: md`$19$`, note: md`Questo valore corrisponde a $c^2$, avendo dimenticato di estrarre la radice quadrata.` },
          { id: 'E', text: md`$\sqrt{34}$`, note: md`Questo risultato usa erroneamente il segno più davanti a $\cos(60^{\circ})$ invece del segno meno.` }
        ],
        answer: 'C',
        workingMd: md`Applica il teorema del coseno: $c^2 = 3^2 + 5^2 - 2(3)(5)\cos(60^{\circ}) = 9 + 25 - 30\left(\frac{1}{2}\right) = 34 - 15 = 19$. Pertanto $c = \sqrt{19}$.`,
        lesson: 'Il teorema del coseno generalizza il teorema di Pitagora ai triangoli qualsiasi.'
      },
      {
        id: 'check-geo-2',
        title: 'Coefficiente angolare ed equazione della retta',
        topic: 'Geometria cartesiana',
        stemMd: md`Qual è l'equazione della retta passante per $(1, 2)$ e $(3, 6)$?`,
        options: [
          { id: 'A', text: md`$y = 2x$`, note: '' },
          { id: 'B', text: md`$y = 3x - 1$`, note: 'Questa retta ha coefficiente angolare 3 e non passa per il secondo punto.' },
          { id: 'C', text: md`$y = 2x + 2$`, note: 'Questa retta ha un\'intercetta (y-intercept) errata sull\'asse delle ordinate.' },
          { id: 'D', text: md`$y = \frac{1}{2}x + \frac{3}{2}$`, note: 'Inverte il rapporto tra variazione verticale e orizzontale nel calcolo del coefficiente angolare.' },
          { id: 'E', text: md`$y = x + 5$`, note: 'Questa retta ha coefficiente angolare 1 e non soddisfa i punti assegnati.' }
        ],
        answer: 'A',
        workingMd: md`Il coefficiente angolare è $m = \frac{6 - 2}{3 - 1} = \frac{4}{2} = 2$. Usando l'equazione del fascio: $y - 2 = 2(x - 1) \implies y = 2x$.`,
        lesson: md`Calcola il coefficiente angolare come $\Delta y / \Delta x$ e sostituisci nell'equazione punto-pendenza.`
      },
      {
        id: 'check-geo-3',
        title: 'Proporzioni nei triangoli rettangoli notevoli',
        topic: 'Geometria piana',
        stemMd: md`In un triangolo rettangolo $30^{\circ}-60^{\circ}-90^{\circ}$, se l'ipotenusa ha lunghezza $10$, quanto misura il cateto opposto all'angolo di $30^{\circ}$?`,
        options: [
          { id: 'A', text: md`$10\sqrt{3}$`, note: md`Questo valore non rispetta le proporzioni del triangolo e sovrastima persino l'ipotenusa.` },
          { id: 'B', text: md`$5$`, note: '' },
          { id: 'C', text: md`$5\sqrt{3}$`, note: md`Questo è il cateto adiacente all'angolo di $30^{\circ}$, ovvero quello opposto a $60^{\circ}$.` },
          { id: 'D', text: md`$10$`, note: 'Questo valore coincide con la lunghezza dell\'ipotenusa stessa.' },
          { id: 'E', text: md`$2,5$`, note: 'Questo risultato dimezza erroneamente due volte la lunghezza dell\'ipotenusa.' }
        ],
        answer: 'B',
        workingMd: md`In un triangolo rettangolo $30^{\circ}-60^{\circ}-90^{\circ}$, il cateto opposto all'angolo di $30^{\circ}$ è esattamente la metà dell'ipotenusa: $\frac{10}{2} = 5$.`,
        lesson: md`Il cateto opposto all'angolo di $30^{\circ}$ in un triangolo rettangolo vale metà dell'ipotenusa.`
      }
    ],
    takeaways: [
      'Memorizza le proporzioni dei triangoli rettangoli notevoli per calcoli immediati.',
      'Usa la formula trigonometrica dell\'area quando conosci due lati e l\'angolo compreso.',
      'Il teorema del coseno mette in relazione i tre lati di un triangolo con il coseno di un angolo.',
      'La distanza cartesiana applica direttamente il teorema di Pitagora alle differenze tra coordinate.'
    ],
    flashcards: [
      { front: md`Qual è l'area di un triangolo dati i lati $a, b$ e l'angolo compreso $C$?`, back: md`$\frac{1}{2}ab \sin C$` },
      { front: md`Enuncia il teorema del coseno per il lato $c$.`, back: md`$c^2 = a^2 + b^2 - 2ab \cos C$` },
      { front: md`Qual è la distanza tra $(x_1, y_1)$ e $(x_2, y_2)$?`, back: md`$\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$` },
      { front: md`Quanto vale $\sin^2 \theta + \cos^2 \theta$?`, back: md`$1$` },
      { front: md`Quali sono i rapporti tra i lati in un triangolo $30^{\circ}-60^{\circ}-90^{\circ}$?`, back: md`$x : x\sqrt{3} : 2x$` }
    ],
    practice: { examKey: 'cent-s', domain: 'cents-mathematics', skill: 'cents-math-geometry' },
    review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
  }
];
