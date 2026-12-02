import { md, type CourseSlide } from '../../../../types';

export const slidesPart3It: CourseSlide[] = [
  {
    page: 21,
    slug: 'cents-slide-21-triangle-similarity-circles',
    unitSlug: 'mathematics',
    lessonSlug: 'plane-solid-cartesian-geometry-and-trigonometry',
    title: 'Similitudine tra Triangoli, Triangoli Rettangoli Notevoli e Circonferenza',
    subtitle: 'Padroneggiare le proporzioni di scala, i rapporti 30°-60°-90° e i teoremi su corde e tangenti per ottenere punti rapidi all’esame.',
    bodyMd: md`
#### Teoremi Fondamentali di Geometria e Rapporti
- **Similitudine (Criteri AA/LAL - Similarity):** Angoli corrispondenti congruenti; lati proporzionali: $\frac{a'}{a} = \frac{b'}{b} = \frac{c'}{c} = k$. Le aree scalano secondo il fattore $k^2$.
- **Triangoli Rettangoli Notevoli (Special Right Triangles):**
  - $45^\circ\text{-}45^\circ\text{-}90^\circ$: rapporto tra i lati $1 : 1 : \sqrt{2}$.
  - $30^\circ\text{-}60^\circ\text{-}90^\circ$: il cateto opposto a $30^\circ$ vale $1$, quello opposto a $60^\circ$ vale $\sqrt{3}$, l'ipotenusa vale $2$.
- **Teoremi della Circonferenza (Circle Theorems):**
  - **Angolo alla Circonferenza (Inscribed Angle):** L'angolo alla circonferenza è la metà dell'angolo al centro che insiste sullo stesso arco.
  - **Teorema della Tangente e della Secante (Tangent-Secant Power):** Se un segmento di tangente $t$ e una secante con parte esterna $a$ e lunghezza totale $b$ si incontrano all'esterno di una circonferenza, vale $t^2 = a \cdot b$.
  - **Teorema delle Corde (Intersecting Chords):** Se le corde $AB$ e $CD$ si intersecano in $P$, allora $AP \cdot PB = CP \cdot PD$.
    `,
    keyBoxMd: md`
**Scorciatoia d'Esame (Exam Shortcut):** Per qualsiasi circonferenza di raggio $R$ e corda di lunghezza $c$ a distanza $d$ dal centro, vale sempre la relazione pitagorica: $d^2 + \left(\frac{c}{2}\right)^2 = R^2$. Non ricorrere mai a calcoli trigonometrici complessi quando è presente un triangolo rettangolo.
    `,
    notesMd: md`
Il test CISIA valuta la similitudine e i teoremi delle corde per evitare lunghe deduzioni sugli angoli. I candidati commettono spesso errori confondendo il fattore di scala delle aree ($k^2$) con quello lineare ($k$). Controlla sempre se il quesito chiede il perimetro o l'area. Verifica svolta: se le dimensioni lineari di un triangolo triplicano ($k=3$), la sua area aumenta di un fattore $9$.
    `
  },
  {
    page: 22,
    slug: 'cents-slide-22-solid-geometry-cartesian-lines-circles',
    unitSlug: 'mathematics',
    lessonSlug: 'plane-solid-cartesian-geometry-and-trigonometry',
    title: 'Geometria Solida, Rette e Circonferenze nel Piano Cartesiano',
    subtitle: 'Calcolare volumi e aree superficiali e manipolare le equazioni generali per rette e circonferenze nel piano cartesiano.',
    bodyMd: md`
#### Geometria Solida e Analitica
- **Cilindri, Coni e Sfere (Cylinders, Cones & Spheres):**
  - Cilindro: Volume $\pi r^2 h$, Area Laterale $2\pi r h$.
  - Cono: Volume $\frac{1}{3}\pi r^2 h$, Apotema $l = \sqrt{r^2 + h^2}$, Area Laterale $\pi r l$.
  - Sfera: Volume $\frac{4}{3}\pi r^3$, Area della Superficie $4\pi r^2$.
- **Rette nel Piano Cartesiano (Cartesian Lines):**
  - Coefficiente angolare (Slope) $m = \frac{y_2 - y_1}{x_2 - x_1} = -\frac{A}{B}$ per $Ax + By + C = 0$.
  - Le rette parallele hanno uguale $m$; le rette perpendicolari soddisfano $m_1 m_2 = -1$.
- **Circonferenze Cartesiane (Cartesian Circles):**
  - Forma canonica: $(x - h)^2 + (y - k)^2 = R^2$.
  - Forma generale: $x^2 + y^2 + ax + by + c = 0$. Il centro è $\left(-\frac{a}{2}, -\frac{b}{2}\right)$ e il raggio è $R = \sqrt{\left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - c}$.
    `,
    keyBoxMd: md`
**Trappola d'Esame (Exam Trap):** Affinché l'equazione generale $x^2 + y^2 + ax + by + c = 0$ rappresenti una circonferenza reale con raggio positivo, la quantità sotto radice deve essere strettamente positiva: $\left(\frac{a}{2}\right)^2 + \left(\frac{b}{2}\right)^2 - c > 0$. Se è uguale a zero, rappresenta un singolo punto; se è negativa, non esiste alcun luogo reale.
    `,
    notesMd: md`
Nel CEnT-S vengono spesso verificate le formule di centro e raggio della circonferenza tramite completamento del quadrato o applicazione diretta. Memorizza $h = -a/2$ e $k = -b/2$. Verifica svolta: per $x^2 + y^2 - 4x + 6y - 3 = 0$, il centro è $(2, -3)$ e il raggio è $R = \sqrt{2^2 + (-3)^2 - (-3)} = \sqrt{4 + 9 + 3} = 4$.
    `
  },
  {
    page: 23,
    slug: 'cents-slide-23-trigonometry-unit-circle-laws',
    unitSlug: 'mathematics',
    lessonSlug: 'plane-solid-cartesian-geometry-and-trigonometry',
    title: 'Goniometria sulla Circonferenza Unitaria, Identità e Teoremi dei Triangoli',
    subtitle: 'Padroneggiare i valori esatti degli angoli notevoli, le identità fondamentali e i teoremi dei seni e del coseno per qualsiasi triangolo.',
    bodyMd: md`
#### Fondamenti di Trigonometria e Teoremi sui Triangoli
- **Valori Esatti degli Angoli Notevoli (Exact Special Angles):**
  - $\sin(0)=0$, $\sin(\pi/6)=1/2$, $\sin(\pi/4)=\sqrt{2}/2$, $\sin(\pi/3)=\sqrt{3}/2$, $\sin(\pi/2)=1$.
  - I valori di $\cos$ seguono la sequenza inversa da $1$ a $0$. $\tan(\theta) = \frac{\sin(\theta)}{\cos(\theta)}$.
- **Identità Fondamentali (Fundamental Identities):**
  - $\sin^2(\theta) + \cos^2(\theta) = 1$.
  - Dividendo per $\cos^2(\theta)$ si ottiene $1 + \tan^2(\theta) = \sec^2(\theta)$.
- **Teoremi dei Seni e del Coseno (Laws of Sines & Cosines):**
  - Teorema dei Seni: $\frac{a}{\sin(A)} = \frac{b}{\sin(B)} = \frac{c}{\sin(C)} = 2R$ ($R =$ raggio della circonferenza circoscritta).
  - Teorema del Coseno (di Carnot): $c^2 = a^2 + b^2 - 2ab \cos(C)$.
    `,
    keyBoxMd: md`
**Scorciatoia d'Esame (Exam Shortcut):** Nella risoluzione di triangoli qualunque nel CEnT-S, applica il Teorema del Coseno quando sono noti due lati e l'angolo compreso (LAL) oppure tutti e tre i lati (LLL). Applica il Teorema dei Seni quando conosci una coppia lato-angolo opposto insieme a un altro lato o angolo (AAL/ALA).
    `,
    notesMd: md`
Gli esercizi del CISIA utilizzano frequentemente i valori degli angoli notevoli nei problemi geometrici. Memorizza i valori di seno e coseno in forma esatta con radicali anziché in forma decimale. Verifica svolta: se $a=3$, $b=4$ e $\angle C = 60^\circ$, allora $c^2 = 3^2 + 4^2 - 2(3)(4)\cos(60^\circ) = 25 - 24(0.5) = 13$, da cui $c = \sqrt{13}$.
    `
  },
  {
    page: 24,
    slug: 'cents-slide-24-functions-domains-inverses',
    unitSlug: 'mathematics',
    lessonSlug: 'functions-domains-inverses-and-transformations',
    title: 'Domini Naturali, Iniettività e Funzioni Inverse',
    subtitle: md`Determinare i domini delle funzioni, verificare l'iniettività tramite rette orizzontali e ricavare la funzione inversa $f^{-1}(x)$.`,
    bodyMd: md`
#### Analisi delle Funzioni e Procedura di Inversione
- **Condizioni di Esistenza del Dominio Naturale (Natural Domain Restrictions):**
  - Denominatori: Espressione $\neq 0$.
  - Radici di indice pari (es. radici quadrate): Radicando $\ge 0$.
  - Logaritmi: Argomento $> 0$.
  - Funzioni goniometriche inverse: $\arcsin(x)$ e $\arccos(x)$ richiedono $-1 \le x \le 1$.
- **Iniettività (Injectivity / One-to-One):**
  - Una funzione è iniettiva se $f(x_1) = f(x_2) \implies x_1 = x_2$. Graficamente, ogni retta orizzontale interseca la curva in **al più un** punto.
- **Funzioni Inverse $f^{-1}(x)$:**
  - Sono invertibili solo le funzioni biiettive (iniettive e suriettive) rispetto al proprio dominio e codominio.
  - Per determinare $f^{-1}$, scambia $x$ e $y$ in $y = f(x)$ e risolvi esplicitamente rispetto a $y$. Il dominio di $f^{-1}$ coincide con l'immagine (range) di $f$.
    `,
    keyBoxMd: md`
**Trappola d'Esame (Exam Trap):** Quando calcoli il dominio di una funzione composta come $f(g(x))$, ricorda che $x$ deve soddisfare **sia** il dominio della funzione interna ($x \in \mathcal{D}_g$) **sia** la condizione imposta dalla funzione esterna ($g(x) \in \mathcal{D}_f$). Dimenticare la seconda condizione è un classico distrattore.
    `,
    notesMd: md`
I quesiti del CEnT-S propongono spesso espressioni razionali dentro radici quadrate o sotto logaritmi per verificare l'intersezione delle condizioni di dominio. Verifica svolta: per $f(x) = \ln\left(\frac{x-1}{x+2}\right)$, si richiede $\frac{x-1}{x+2} > 0$, ottenendo $\mathcal{D} = (-\infty, -2) \cup (1, +\infty)$.
    `
  },
  {
    page: 25,
    slug: 'cents-slide-25-symmetries-transformations',
    unitSlug: 'mathematics',
    lessonSlug: 'functions-domains-inverses-and-transformations',
    title: 'Simmetrie e Trasformazioni di Grafici',
    subtitle: 'Riconoscere funzioni pari e dispari e applicare trasformazioni rigide e con valore assoluto ai grafici delle funzioni elementari.',
    bodyMd: md`
#### Simmetrie e Manipolazioni Grafiche
- **Simmetrie delle Funzioni (Function Symmetries):**
  - **Funzione Pari (Even Function):** $f(-x) = f(x)$. Simmetrica rispetto all'asse verticale $y$ (es. $x^2, \cos(x)$).
  - **Funzione Dispari (Odd Function):** $f(-x) = -f(x)$. Simmetrica rispetto all'origine $(0,0)$ (es. $x^3, \sin(x)$).
- **Trasformazioni Rigide di $y = f(x)$:**
  - Traslazione orizzontale: $f(x - h)$ sposta il grafico verso destra di $h$.
  - Traslazione verticale: $f(x) + k$ sposta il grafico verso l'alto di $k$.
  - Simmetrie assiali: $-f(x)$ riflette rispetto all'asse $x$; $f(-x)$ riflette rispetto all'asse $y$.
- **Trasformazioni con Valore Assoluto:**
  - $|f(x)|$: Ribalta tutte le parti negative del grafico al di sopra dell'asse $x$.
  - $f(|x|)$: Elimina la parte sinistra ($x < 0$) e la sostituisce con l'immagine speculare della parte destra ($x \ge 0$).
    `,
    keyBoxMd: md`
**Scorciatoia d'Esame (Exam Shortcut):** Per verificare se una funzione è pari o dispari, calcola sempre prima $f(-x)$. In un polinomio, se tutti i termini hanno esponenti pari (considerando le costanti come $x^0$), è pari; se tutti hanno esponenti dispari, è dispari. Esponenti misti indicano che non è né pari né dispari!
    `,
    notesMd: md`
Il CISIA verifica le trasformazioni grafiche chiedendo l'equazione di una parabola traslata o di una curva esponenziale. Segui sempre un punto di riferimento chiave, come il vertice $(h,k)$ o l'intercetta sull'asse $y$, per confermare lo spostamento. Verifica svolta: traslando $y = x^2$ a destra di $2$ e verso l'alto di $3$ si ottiene $y = (x-2)^2 + 3$.
    `
  },
  {
    page: 26,
    slug: 'cents-slide-26-logarithms-laws-bases',
    unitSlug: 'mathematics',
    lessonSlug: 'exponentials-and-logarithms',
    title: 'Proprietà dei Logaritmi, Cambio di Base e Stime di Grandezza',
    subtitle: 'Applicare le regole di prodotto, quoziente e potenza, convertire le basi e stimare ordini di grandezza a mente.',
    bodyMd: md`
#### Proprietà Logaritmiche e Scorciatoie di Calcolo
- **Proprietà Algebriche Fondamentali (per $a, b, x > 0, a \neq 1$):**
  - Regola del prodotto: $\log_a(x \cdot y) = \log_a(x) + \log_a(y)$.
  - Regola del quoziente: $\log_a\left(\frac{x}{y}\right) = \log_a(x) - \log_a(y)$.
  - Regola della potenza: $\log_a(x^k) = k \cdot \log_a(x)$.
- **Formula del Cambio di Base (Change of Base):**
  - $\log_b(x) = \frac{\log_a(x)}{\log_a(b)}$. In particolare, $\log_b(a) = \frac{1}{\log_a(b)}$.
- **Valori Notevoli:**
  - $\log_a(1) = 0$, $\log_a(a) = 1$, $a^{\log_a(x)} = x$.
- **Stime Mentali dell'Ordine di Grandezza:**
  - Conoscere $\log_{10}(2) \approx 0.301$ e $\log_{10}(3) \approx 0.477$ permette di stimare rapidamente gli ordini decimali senza tavole.
    `,
    keyBoxMd: md`
**Trappola d'Esame (Exam Trap):** Un errore classico nel CEnT-S è scrivere $\log_a(x + y) = \log_a(x) + \log_a(y)$. **Falso!** Non esiste alcuna proprietà algebrica per scomporre il logaritmo di una somma. L'addizione nell'argomento non diventa una somma di logaritmi.
    `,
    notesMd: md`
I quesiti del CEnT-S testano la semplificazione logaritmica con opzioni multiple in cui i distrattori spezzano le somme o spostano in modo errato gli esponenti. Verifica svolta: calcolare $\log_2(32) + \log_3(81) - \log_5(125) = 5 + 4 - 3 = 6$.
    `
  },
  {
    page: 27,
    slug: 'cents-slide-27-exponential-logarithmic-equations',
    unitSlug: 'mathematics',
    lessonSlug: 'exponentials-and-logarithms',
    title: 'Equazioni e Disequazioni Esponenziali e Logaritmiche',
    subtitle: md`Risolvere equazioni esponenziali e logaritmiche e padroneggiare l'inversione del verso nelle disequazioni con base $0 < a < 1$.`,
    bodyMd: md`
#### Risoluzione di Relazioni Esponenziali e Logaritmiche
- **Equazioni Esponenziali (Exponential Equations):**
  - Riduci entrambi i membri alla stessa base: $a^{f(x)} = a^{g(x)} \implies f(x) = g(x)$.
  - Quando le basi differiscono, applica il logaritmo a entrambi i membri: $a^x = b \implies x = \log_a(b) = \frac{\ln(b)}{\ln(a)}$.
- **Equazioni Logaritmiche (Logarithmic Equations):**
  - Compatta i logaritmi in un unico termine: $\log_a(f(x)) = c \implies f(x) = a^c$.
  - **Passaggio Cruciale:** Controlla sempre le soluzioni candidate rispetto alle condizioni di esistenza originali (gli argomenti devono essere $> 0$). Spesso compaiono radici estranee quando si eleva a potenza o si uniscono logaritmi.
- **Disequazioni Esponenziali (Exponential Inequalities):**
  - Se $a > 1$, $a^{f(x)} < a^{g(x)} \implies f(x) < g(x)$ (il verso si conserva).
  - Se $0 < a < 1$, $a^{f(x)} < a^{g(x)} \implies f(x) > g(x)$ (**il verso si inverte!**).
    `,
    keyBoxMd: md`
**Trappola d'Esame (Exam Trap):** Nel risolvere $\log_a(x) + \log_a(x-3) = 1$, combinare i termini dà $\log_a(x(x-3)) = 1 \implies x^2 - 3x - a = 0$. Scarta sempre qualsiasi radice che renda $x \le 0$ oppure $x-3 \le 0$ nei logaritmi originali non ancora combinati!
    `,
    notesMd: md`
Gli autori dei quesiti CISIA inseriscono spesso le soluzioni estranee come opzione distrattore nelle equazioni logaritmiche. Sostituisci sempre le radici trovate negli argomenti di partenza. Verifica svolta: per $\log_2(x) + \log_2(x-2) = 3$, si ha $x(x-2) = 8 \implies x^2 - 2x - 8 = 0 \implies (x-4)(x+2)=0$. La radice $-2$ va esclusa perché $\log_2(-2)$ non è definito; solo $x = 4$ è accettabile.
    `
  },
  {
    page: 28,
    slug: 'cents-slide-28-combinatorics-permutations-combinations',
    unitSlug: 'mathematics',
    lessonSlug: 'combinatorics-and-probability',
    title: 'Permutazioni, Combinazioni e Anagrammi con Ripetizione',
    subtitle: 'Distinguere permutazioni, disposizioni e combinazioni e calcolare il numero di anagrammi con caratteri ripetuti.',
    bodyMd: md`
#### Principi di Conteggio e Formule Combinatorie
- **Principio Fondamentale del Conteggio:** Se il primo compito può svolgersi in $n_1$ modi e il secondo in $n_2$ modi, la sequenza completa ha $n_1 \cdot n_2$ modi.
- **Permutazioni (L'ordine conta, si usano tutti gli elementi):**
  - $P_n = n!$
- **Disposizioni (Arrangements — L'ordine conta, $k$ elementi scelti su $n$):**
  - $A_{n,k} = \frac{n!}{(n-k)!}$
- **Combinazioni (Combinations — L'ordine NON conta, $k$ elementi scelti su $n$):**
  - $C_{n,k} = \binom{n}{k} = \frac{n!}{k!(n-k)!}$. Nota la simmetria: $\binom{n}{k} = \binom{n}{n-k}$.
- **Anagrammi con Lettere Ripetute:**
  - Per una parola di lunghezza $n$ in cui la lettera $A$ si ripete $a$ volte, $B$ si ripete $b$ volte, ecc.:
    $\text{Totale} = \frac{n!}{a! \, b! \, \dots}$.
    `,
    keyBoxMd: md`
**Scorciatoia d'Esame (Exam Shortcut):** Fatti una sola domanda per distinguere tra disposizioni e combinazioni: *"Se scambio due elementi scelti, ottengo un nuovo risultato distinto?"* Se **sì**, usa le disposizioni ($A_{n,k}$); se **no** (il gruppo o comitato è lo stesso), usa le combinazioni ($\binom{n}{k}$).
    `,
    notesMd: md`
Il CEnT-S verifica le combinazioni nella scelta di comitati e gli anagrammi con ripetizione (sul modello MISSISSIPPI). Verifica svolta: il numero di anagrammi di MATHS è $5! = 120$; per STATS ($5$ lettere con $2$ S e $2$ T), è $\frac{5!}{2! \cdot 2!} = \frac{120}{4} = 30$.
    `
  },
  {
    page: 29,
    slug: 'cents-slide-29-probability-unions-conditional',
    unitSlug: 'mathematics',
    lessonSlug: 'combinatorics-and-probability',
    title: 'Probabilità dell’Unione, Evento Complementare e Probabilità Condizionata',
    subtitle: 'Calcolare la probabilità dell’unione, applicare la regola del complementare per "almeno uno" e gestire eventi condizionati.',
    bodyMd: md`
#### Fondamenti e Regole della Probabilità
- **Regola Generale della Somma (Unione):**
  - $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Se gli eventi sono incompatibili (mutually exclusive), $P(A \cap B) = 0$.
- **Regola del Complementare ("Almeno Uno"):**
  - $P(\text{almeno un successo}) = 1 - P(\text{zero successi})$. Questa scorciatoia fa risparmiare minuti preziosi nei calcoli d'esame.
- **Regola del Prodotto e Indipendenza:**
  - Caso generale: $P(A \cap B) = P(A) \cdot P(B | A)$.
  - Se gli eventi sono indipendenti: $P(A \cap B) = P(A) \cdot P(B)$.
- **Probabilità Condizionata (Conditional Probability):**
  - $P(A | B) = \frac{P(A \cap B)}{P(B)}$, purché $P(B) > 0$.
    `,
    keyBoxMd: md`
**Scorciatoia d'Esame (Exam Shortcut):** Ogni volta che leggi *"Calcola la probabilità che almeno uno..."* in un quesito del CEnT-S, passa subito alla regola del complementare: calcola $1 - P(\text{nessuno})$. Calcolare la probabilità dell'evento opposto e sottrarla da $1$ è sempre più veloce che sommare i singoli rami favorevoli.
    `,
    notesMd: md`
I quesiti CISIA con "almeno uno" sono concepiti proprio per mettere in difficoltà chi tenta di sommare tutti i singoli rami favorevoli. Verifica svolta: lanciando un dado equo $3$ volte, la probabilità di ottenere almeno un $6$ è: $P(\text{nessuno}) = \left(\frac{5}{6}\right)^3 = \frac{125}{216}$, quindi $P(\text{almeno uno}) = 1 - \frac{125}{216} = \frac{91}{216}$.
    `
  },
  {
    page: 30,
    slug: 'cents-slide-30-descriptive-statistics-variance',
    unitSlug: 'mathematics',
    lessonSlug: 'descriptive-statistics-means-and-spread',
    title: 'Medie Ponderate, Mediana, Varianza e Trasformazioni Lineari',
    subtitle: 'Calcolare medie ponderate, mediane da tabelle di frequenza, formule della varianza ed effetti delle trasformazioni lineari sui dati.',
    bodyMd: md`
#### Indicatori Statistici e Trasformazioni
- **Media Ponderata (Weighted Mean):**
  - $\bar{x}_w = \frac{\sum w_i x_i}{\sum w_i}$. Indispensabile per medie ponderate dei voti e medie di gruppi combinati.
- **Mediana per Tabelle di Frequenza:**
  - Il valore corrispondente alla frequenza cumulata che raggiunge o supera per prima $\frac{N+1}{2}$ (per $N$ dispari) oppure la media delle due posizioni centrali (per $N$ pari).
- **Varianza ($\sigma^2$) e Deviazione Standard ($\sigma$):**
  - $\sigma^2 = \frac{\sum (x_i - \bar{x})^2}{N} = \left(\frac{\sum x_i^2}{N}\right) - (\bar{x})^2$. La deviazione standard (scarto quadratico medio) è $\sigma = \sqrt{\sigma^2}$.
- **Regole di Scala Lineare (Dati trasformati come $y_i = a x_i + b$):**
  - Nuova media: $\bar{y} = a\bar{x} + b$.
  - Nuova varianza: $s_y^2 = a^2 s_x^2$.
  - Nuova deviazione standard: $s_y = |a| s_x$. (Aggiungere $b$ trasla la posizione ma non altera la dispersione).
    `,
    keyBoxMd: md`
**Trappola d'Esame (Exam Trap):** Una classica trappola del CEnT-S chiede: *"Ogni valore di un dataset viene moltiplicato per $3$ e poi aumentato di $5$. Come cambia la deviazione standard?"* Molti studenti moltiplicano per $3$ e sommano $5$. Ricorda: aggiungere $+5$ ha **effetto nullo** sulla dispersione; la deviazione standard viene scalata soltanto di $|3| = 3$.
    `,
    notesMd: md`
Il test CISIA verifica le trasformazioni lineari di varianza e deviazione standard per distinguere chi memorizza meccanicamente da chi comprende il concetto di dispersione. Verifica svolta: se la varianza iniziale è $4$ e i dati vengono trasformati con $y_i = -2x_i + 7$, la nuova varianza è $(-2)^2 \cdot 4 = 16$ e la nuova deviazione standard è $|-2| \cdot 2 = 4$.
    `
  }
];
