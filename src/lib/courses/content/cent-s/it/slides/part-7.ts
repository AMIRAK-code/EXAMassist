import { md, type CourseSlide } from '../../../../types';

export const slidesPart7It: CourseSlide[] = [
  {
    page: 61,
    slug: 'cents-slide-61-hydrocarbons-isomerism-and-functional-groups',
    unitSlug: 'chemistry',
    lessonSlug: 'organic-functional-groups-and-applied-chemistry',
    title: 'Idrocarburi, Isomeria e Gruppi Funzionali Organici Chiave',
    subtitle: "Padroneggiare la nomenclatura di alcani/alcheni/alchini, l'isomeria strutturale/geometrica/ottica e i gruppi funzionali prioritari.",
    bodyMd: md`
#### Scheletro Organico e Serie Omologhe
- **Alcani ($C_n H_{2n+2}$)**: Idrocarburi saturi con carboni $sp^3$ a geometria tetraedrica (angoli di legame di $109.5^\circ$). Reagiscono tramite sostituzione radicalica (free-radical substitution).
- **Alcheni ($C_n H_{2n}$)** e **Alchini ($C_n H_{2n-2}$)**: Sistemi insaturi con ibridazione $sp^2$ (trigonale planare, $120^\circ$) e $sp$ (lineare, $180^\circ$). Subiscono addizione elettrofila (electrophilic addition).
- **Anelli Aromatici**: Il benzene ($C_6 H_6$) presenta sistemi $\pi$ delocalizzati che conferiscono un'eccezionale stabilità per risonanza e subiscono sostituzione aromatica elettrofila.

#### Classificazione dell'Isomeria
| Tipo di Isomeria | Base Strutturale | Distinzione Chiave CEnT-S |
| :--- | :--- | :--- |
| **Costituzionale (Strutturale)** | Diversa connettività degli atomi | Isomeri di catena, di posizione e di gruppo funzionale |
| **Geometrica (Cis-Trans / $E-Z$)** | Rotazione impedita (doppio legame o anello) | $cis$ (stesso lato) vs $trans$ (lati opposti); $E$ (entgegen) / $Z$ (zusammen) tramite regole di priorità CIP |
| **Ottica (Enantiomeri)** | Centro chirale ($sp^3$ con 4 gruppi distinti) | Immagini speculari non sovrapponibili; ruotano la luce polarizzata piana |

#### Principali Gruppi Funzionali (Ordine di Priorità IUPAC)
1. **Acidi Carbossilici ($-COOH$)**: Massima priorità; suffisso *-oico*, prefisso *carbossi-*.
2. **Esteri ($-COO-$)**: Suffisso *-oato*, prefisso alchilico *alcossicarbonil-*.
3. **Aldeidi ($-CHO$)**: Suffisso *-ale*, prefisso *formil-*.
4. **Chetoni ($>C=O$)**: Suffisso *-one*, prefisso *oxo-*.
5. **Alcoli ($-OH$)**: Suffisso *-olo*, prefisso *idrossi-*.
6. **Ammine ($-NH_2$)**: Suffisso *-ammina*, prefisso *ammino-*.
    `,
    keyBoxMd: md`
**Trappola d'Esame (CEnT-S Exam Trap)**: Un centro chirale (chiral center) richiede quattro gruppi **completamente distinti** legati a un carbonio $sp^3$. Anelli simmetrici o due sostituenti alchilici identici distruggono istantaneamente la chiralità! L'isomeria cis-trans richiede due gruppi differenti su *entrambe* le estremità del doppio legame.
    `,
    notesMd: md`
Il CISIA testa rapidamente la nomenclatura e il conteggio degli isomeri. Per una domanda sugli isomeri del pentano, ricordate che esistono 3 isomeri costituzionali (n-pentano, isopentano, neopentano). L'attività ottica richiede almeno un carbonio asimmetrico privo di un piano di simmetria interno (i composti meso sono otticamente inattivi nonostante i centri chirali).
    `
  },
  {
    page: 62,
    slug: 'cents-slide-62-organic-reactions-polymers-and-lab-safety',
    unitSlug: 'chemistry',
    lessonSlug: 'organic-functional-groups-and-applied-chemistry',
    title: 'Reazioni Organiche, Polimeri e Sicurezza in Laboratorio',
    subtitle: 'Principali percorsi di reazione (ossidazione, esterificazione, polimeri di addizione/condensazione), chimica ambientale e pittogrammi GHS.',
    bodyMd: md`
#### Principali Trasformazioni Organiche
- **Ossidazione degli Alcoli**: Gli alcoli primari si ossidano ad aldeidi e poi ad acidi carbossilici ($KMnO_4$ o $K_2Cr_2O_7$). Gli alcoli secondari si ossidano esclusivamente a **chetoni**. Gli alcoli terziari resistono all'ossidazione.
- **Esterificazione (di Fischer)**: Acido carbossilico $+$ Alcole $\rightleftharpoons$ Estere $+$ Acqua, catalizzata da $H_2SO_4$ concentrato (condensazione reversibile).
- **Saponificazione**: Idrolisi basica di trigliceridi mediante $NaOH$ o $KOH$ per dare glicerolo e sapone (sali carbossilati).

#### Meccanismi di Polimerizzazione
| Tipo di Polimero | Tipo di Reazione | Requisito del Monomero | Esempi Comuni |
| :--- | :--- | :--- | :--- |
| **Polimeri di Addizione** | Crescita di catena tramite apertura del legame $\pi$ | Alcheni insaturi | Polietilene (PE), PVC, Polistirene (PS) |
| **Polimeri di Condensazione** | Crescita a stadi con perdita di piccole molecole ($H_2O, HCl$) | Monomeri bifunzionali ($COOH + OH$ o $NH_2$) | Poliesteri (PET), Poliammidi (Nylon 6,6), Proteine |

#### Chimica Ambientale e Sicurezza GHS in Laboratorio
- **Effetto Serra (Greenhouse Effect)**: $CO_2$, $CH_4$ e vapor d'acqua ($H_2O$) assorbono la radiazione infrarossa in uscita, intrappolando l'energia termica.
- **Riduzione dell'Ozono (Ozone Depletion)**: I clorofluorocarburi (CFC) rilasciano radicali cloro ($Cl^\bullet$) che distruggono cataliticamente l'ozono stratosferico ($O_3 \to O_2$).
- **Sicurezza GHS**: Pittogramma della fiamma = infiammabile (flammable); teschio e tibie incrociate = tossicità acuta (acute toxicity); punto esclamativo = irritante / sensibilizzante cutaneo (irritant); corrosivo (corrosive) = gravi danni agli occhi o alla pelle.
    `,
    keyBoxMd: md`
**Regola Fondamentale di Reazione**: I polimeri di condensazione (condensation polymers) richiedono monomeri con **due gruppi funzionali attivi per molecola** (ad esempio un diacido e un diolo), mentre i polimeri di addizione (addition polymers) richiedono un doppio legame carbonio-carbonio (legame $\pi$).
    `,
    notesMd: md`
In 2 minuti, il CISIA chiede frequentemente se una data reazione sia di sostituzione (substitution), eliminazione (elimination) o addizione (addition). Osservate i legami di partenza e di arrivo: rompere un legame $\pi$ per formare due legami $\sigma$ è sempre un'**addizione**. Sostituire un gruppo $-OH$ con un $-Cl$ è una **sostituzione**.
    `
  },
  {
    page: 63,
    slug: 'cents-slide-63-si-units-dimensional-analysis-and-vectors',
    unitSlug: 'physics',
    lessonSlug: 'physical-quantities-vectors-and-kinematics',
    title: 'Unità SI, Analisi Dimensionale e Operazioni con i Vettori',
    subtitle: 'Padroneggiare le unità fondamentali, le verifiche di omogeneità dimensionale, i prefissi scientifici e i prodotti scalari/vettoriali in 2D e 3D.',
    bodyMd: md`
#### Unità Fondamentali SI e Analisi Dimensionale
- **Sette Unità Fondamentali (SI Base Units)**: Metro ($m$), Chilogrammo ($kg$), Secondo ($s$), Ampere ($A$), Kelvin ($K$), Mole ($mol$), Candela ($cd$).
- **Omogeneità Dimensionale**: Ogni equazione fisica valida deve bilanciarsi dimensionalmente. Ad esempio, l'energia cinetica $E_k = \frac{1}{2}mv^2$ ha dimensioni $[M][L]^2[T]^{-2}$.
- **Prefissi**: Mega ($10^6$), Kilo ($10^3$), Centi ($10^{-2}$), Milli ($10^{-3}$), Micro ($10^{-6}$), Nano ($10^{-9}$).

#### Algebra Vettoriale
- **Componenti**: $\vec{A} = A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$, con modulo $|\vec{A}| = \sqrt{A_x^2 + A_y^2 + A_z^2}$.
- **Prodotto Scalare (Dot Product)**: $\vec{A} \cdot \vec{B} = A_x B_x + A_y B_y + A_z B_z = |\vec{A}||\vec{B}|\cos\theta$. Si annulla per vettori ortogonali ($\theta = 90^\circ$).
- **Prodotto Vettoriale (Cross Product)**: $\vec{A} \times \vec{B} = |\vec{A}||\vec{B}|\sin\theta\,\hat{n}$. Calcolato tramite determinante:
$$ \vec{A} \times \vec{B} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} $$
    `,
    keyBoxMd: md`
**Trappola d'Esame (CEnT-S Exam Trap)**: Il prodotto scalare (dot product) restituisce uno **scalare** (positivo, negativo o zero), mentre il prodotto vettoriale (cross product) restituisce un **vettore** perpendicolare a entrambi i vettori di input. Non confondere mai $\cos\theta$ (scalare) con $\sin\theta$ (vettoriale)!
    `,
    notesMd: md`
Il CISIA testa l'analisi dimensionale per eliminare istantaneamente le opzioni a scelta multipla errate. Se un'opzione manca delle giuste dimensioni unitarie per il momento torcente (torque: $[M][L]^2[T]^{-2}$, identico all'energia), scartatela immediatamente senza risolvere l'intero calcolo.
    `
  },
  {
    page: 64,
    slug: 'cents-slide-64-linear-kinematics-free-fall-and-projectiles',
    unitSlug: 'physics',
    lessonSlug: 'physical-quantities-vectors-and-kinematics',
    title: 'Cinematica Lineare, Caduta Libera e Moto dei Proiettili',
    subtitle: 'Equazioni cinematiche del moto, interpretazione grafica di pendenze/aree e componenti indipendenti del moto del proiettile in 2D.',
    bodyMd: md`
#### Equazioni Cinematiche (Accelerazione Costante $a$)
1. $v = v_0 + a t$
2. $\Delta x = v_0 t + \frac{1}{2}a t^2$
3. $v^2 = v_0^2 + 2a \Delta x$
4. $\Delta x = \frac{v_0 + v}{2} t$

#### Calcolo Grafico in Fisica
- **Posizione vs. Tempo ($x-t$)**: Pendenza (slope) = **Velocità** ($v = dx/dt$).
- **Velocità vs. Tempo ($v-t$)**: Pendenza = **Accelerazione** ($a = dv/dt$); Area sottesa = **Spostamento** (displacement, $\Delta x$).
- **Accelerazione vs. Tempo ($a-t$)**: Area sottesa = **Variazione di Velocità** ($\Delta v$).

#### Moto dei Proiettili (Trascurando la Resistenza dell'Aria)
- **Orizzontale ($x$)**: Accelerazione nulla ($a_x = 0$), velocità costante $v_x = v_0 \cos\theta$. Gittata (range) $R = \frac{v_0^2 \sin(2\theta)}{g}$.
- **Verticale ($y$)**: Accelerazione gravitazionale verticale costante verso il basso ($a_y = -g$), si applicano indipendentemente le equazioni di caduta libera (free fall). Altezza massima $H = \frac{v_0^2 \sin^2\theta}{2g}$.
    `,
    keyBoxMd: md`
**Regola del Proiettile (Projectile Rule)**: I moti orizzontale e verticale sono completamente indipendenti! Il tempo di volo $t_{flight}$ è determinato interamente dalla componente verticale del moto ($v_{0y} = v_0 \sin\theta$).
    `,
    notesMd: md`
Per un proiettile lanciato da terra e atterrato alla stessa quota, il tempo necessario per raggiungere l'altezza massima è esattamente la metà del tempo di volo totale: $t_{up} = \frac{v_0 \sin\theta}{g}$. La gittata massima (max range) si ottiene a $\theta = 45^\circ$ su terreno piano.
    `
  },
  {
    page: 65,
    slug: 'cents-slide-65-circular-motion-and-relative-velocity',
    unitSlug: 'physics',
    lessonSlug: 'physical-quantities-vectors-and-kinematics',
    title: 'Moto Circolare Uniforme e Velocità Relativa Galileiana',
    subtitle: 'Accelerazione centripeta, cinematica della velocità angolare e trasformazioni di riferimento in 1D e 2D.',
    bodyMd: md`
#### Moto Circolare Uniforme (UCM)
- **Cinematica**: Periodo $T = \frac{2\pi r}{v} = \frac{2\pi}{\omega}$, dove la velocità angolare (angular velocity) $\omega = \frac{d\theta}{dt}$ si misura in $rad/s$. Velocità lineare $v = \omega r$.
- **Accelerazione Centripeta**: Diretta radialmente verso l'interno del centro di curvatura:
$$ a_c = \frac{v^2}{r} = \omega^2 r $$
- **Forza Centripeta**: $F_c = m a_c = \frac{mv^2}{r}$ (fornita da tensione, gravità, forza normale o attrito statico).

#### Velocità Relativa Galileiana
- **Trasformazione**: Velocità dell'oggetto $A$ rispetto al sistema di riferimento $B$ ($\vec{v}_{AB}$):
$$ \vec{v}_{AC} = \vec{v}_{AB} + \vec{v}_{BC} $$
- **Attraversamento di Fiumi / Venti**: Le componenti trasverse della velocità annullano la deriva della corrente; il tempo di transito risultante dipende rigorosamente dalla componente di velocità perpendicolare alla corrente.
    `,
    keyBoxMd: md`
**Trappola d'Esame (CEnT-S Exam Trap)**: L'accelerazione centripeta $a_c$ cambia la **direzione** della velocità, non il suo modulo! Nel moto circolare *uniforme*, l'accelerazione tangenziale $a_t = \frac{dv}{dt} = 0$.
    `,
    notesMd: md`
Quando il CISIA chiede la tensione in una guida circolare verticale in cima rispetto al fondo, ricordate: in cima, $T_{top} + mg = \frac{mv^2}{r} \implies T_{top} = \frac{mv^2}{r} - mg$. In basso, $T_{bottom} - mg = \frac{mv^2}{r} \implies T_{bottom} = \frac{mv^2}{r} + mg$.
    `
  },
  {
    page: 66,
    slug: 'cents-slide-66-newtons-laws-friction-and-momentum',
    unitSlug: 'physics',
    lessonSlug: 'dynamics-work-energy-and-fluids',
    title: 'Leggi di Newton, Attrito, Legge di Hooke e Quantità di Moto',
    subtitle: 'Bilanci delle forze su piani inclinati, coefficienti di attrito statico/cinetico, molle elastiche e conservazione della quantità di moto.',
    bodyMd: md`
#### Leggi di Newton e Scomposizione delle Forze
- **Primo e Secondo Principio di Newton**: $\sum \vec{F} = m\vec{a}$. Per un corpo su un piano inclinato di un angolo $\theta$:
  - Componente parallela: $F_{\parallel} = mg\sin\theta$ (spinge il moto lungo la discesa).
  - Componente perpendicolare: $F_{\perp} = mg\cos\theta$ (bilancia la forza normale $N$).
- **Attrito (Friction)**: Attrito statico $f_s \le \mu_s N$; Attrito cinetico $f_k = \mu_k N$ (indipendente dalla velocità di scorrimento e dall'area di contatto).

#### Elasticità e Quantità di Moto (Momentum)
- **Legge di Hooke**: Forza elastica della molla $F_s = -kx$, energia potenziale $U_s = \frac{1}{2}kx^2$.
- **Quantità di Moto Lineare**: $\vec{p} = m\vec{v}$. Impulso $J = \Delta \vec{p} = \int F \, dt = F_{avg} \Delta t$.
- **Conservazione della Quantità di Moto**: In sistemi isolati ($\sum F_{ext} = 0$), la quantità di moto totale si conserva:
  - Urti perfettamente anelastici (perfectly inelastic collisions): i corpi restano uniti ($m_1v_1 + m_2v_2 = (m_1+m_2)v_f$). L'energia cinetica **non** si conserva.
  - Urti elastici (elastic collisions): si conservano sia la quantità di moto sia l'energia cinetica.
    `,
    keyBoxMd: md`
**Trappola d'Esame (CEnT-S Exam Trap)**: L'attrito statico massimo è $f_{s,max} = \mu_s N$, e *non* un valore fisso costante! L'attrito statico si adatta automaticamente da zero fino a $\mu_s N$ per impedire lo slittamento.
    `,
    notesMd: md`
Per un blocco che scivola lungo un piano inclinato con attrito, l'accelerazione è $a = g(\sin\theta - \mu_k\cos\theta)$. Se il blocco è sul punto di scivolare, $\tan\theta = \mu_s$. Memorizzate questa scorciatoia per risolvere i quesiti sull'angolo d'attrito in meno di 30 secondi!
    `
  },
  {
    page: 67,
    slug: 'cents-slide-67-work-power-and-energy-conservation',
    unitSlug: 'physics',
    lessonSlug: 'dynamics-work-energy-and-fluids',
    title: "Lavoro, Potenza, Teorema dell'Energia Cinetica e Conservazione dell'Energia",
    subtitle: "Calcolo del lavoro tramite integrali di linea/prodotti scalari, potenza istantanea e conservazione dell'energia meccanica in campi conservativi.",
    bodyMd: md`
#### Lavoro e Potenza
- **Lavoro ($W$)**: $W = \vec{F} \cdot \vec{d} = F d \cos\theta$. Unità: Joule ($J$).
- **Teorema dell'Energia Cinetica (Work-Energy Theorem)**: Il lavoro totale compiuto su un corpo è pari alla sua variazione di energia cinetica:
$$ W_{net} = \Delta K = K_f - K_i = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2 $$
- **Potenza ($P$)**: Velocità di compimento del lavoro: $P = \frac{dW}{dt} = \vec{F} \cdot \vec{v}$. Unità: Watt ($W$).

#### Conservazione dell'Energia Meccanica
- **Forze Conservative** (gravità, elettrostatica, molla): Il lavoro è indipendente dal percorso; l'energia meccanica totale $E = K + U$ si conserva rigorosamente ($\Delta E = 0$).
- **Forze Non Conservative** (attrito, resistenza dell'aria): $W_{nc} = \Delta E = (K_f + U_f) - (K_i + U_i)$. L'energia meccanica diminuisce poiché viene dissipata in energia termica.
    `,
    keyBoxMd: md`
**Trappola d'Esame (CEnT-S Exam Trap)**: La forza normale e la forza centripeta compiono **lavoro nullo** ($W = 0$) perché il vettore forza è sempre perpendicolare ($\theta = 90^\circ$, $\cos 90^\circ = 0$) al vettore spostamento istantaneo!
    `,
    notesMd: md`
Nel risolvere problemi di montagne russe o conservazione del pendolo, aggirate completamente la cinematica ponendo $mgh_i + \frac{1}{2}mv_i^2 = mgh_f + \frac{1}{2}mv_f^2$. Questo risolve istantaneamente le relazioni altezza-velocità senza calcolare accelerazioni.
    `
  },
  {
    page: 68,
    slug: 'cents-slide-68-hydrostatics-and-fluid-dynamics',
    unitSlug: 'physics',
    lessonSlug: 'dynamics-work-energy-and-fluids',
    title: 'Idrostatica e Dinamica dei Fluidi: Stevino, Pascal, Archimede e Bernoulli',
    subtitle: 'Variazione della pressione con la profondità, torchi idraulici, spinta di Archimede, equazione di continuità e legge di conservazione di Bernoulli.',
    bodyMd: md`
#### Idrostatica (Fluidi in Quiete)
- **Legge di Stevino**: Pressione assoluta alla profondità $h$ in un fluido di densità $\rho$:
$$ P = P_0 + \rho g h $$
- **Principio di Pascal**: La pressione applicata a un fluido incomprimibile chiuso si trasmette inalterata: $\frac{F_1}{A_1} = \frac{F_2}{A_2}$ (moltiplicazione della forza idraulica).
- **Principio di Archimede**: La spinta idrostatica (buoyant force) è pari al peso del fluido spostato:
$$ F_b = \rho_{fluid} V_{submerged} g $$
  - Condizione di galleggiamento: $\frac{\rho_{object}}{\rho_{fluid}} = \frac{V_{submerged}}{V_{total}}$.

#### Dinamica dei Fluidi (Fluidi Ideali)
- **Equazione di Continuità**: Conservazione della massa per flusso incomprimibile ($A_1 v_1 = A_2 v_2$, dove $Av = \text{portata volumica}$).
- **Equazione di Bernoulli**: Conservazione dell'energia meccanica per unità di volume lungo una linea di flusso:
$$ P_1 + \frac{1}{2}\rho v_1^2 + \rho g y_1 = P_2 + \frac{1}{2}\rho v_2^2 + \rho g y_2 $$
    `,
    keyBoxMd: md`
**Trappola d'Esame (CEnT-S Exam Trap)**: Nell'equazione di Bernoulli, dove la velocità del fluido è **massima** ($v$ alto), la pressione statica ($P$) è **minima**! L'alta velocità crea bassa pressione (effetto Venturi).
    `,
    notesMd: md`
Per un corpo immerso o galleggiante, ricordate che il peso apparente nel fluido è $W_{app} = W_{actual} - F_b$. Se un oggetto galleggia con l'80% del suo volume sommerso, la sua densità è esattamente l'80% (0.8) della densità del fluido.
    `
  },
  {
    page: 69,
    slug: 'cents-slide-69-calorimetry-thermodynamics-and-carnot',
    unitSlug: 'physics',
    lessonSlug: 'thermodynamics-dc-circuits-and-waves',
    title: 'Calorimetria, Gas Ideali, Primo/Secondo Principio e Rendimento di Carnot',
    subtitle: md`Scambio termico, calore specifico, cicli termodinamici nel piano $p-V$, Primo Principio ($\Delta U = Q - W$) e massimo rendimento della macchina di Carnot.`,
    bodyMd: md`
#### Calorimetria e Trasformazioni dei Gas Ideali
- **Scambio Termico**: $Q = mc\Delta T$ (calore sensibile, sensible heat) e $Q = mL$ (calore latente, latent heat, durante il cambiamento di fase).
- **Legge dei Gas Ideali**: $pV = nRT = N k_B T$. Energia interna di un gas ideale monoatomico: $U = \frac{3}{2}nRT$.
- **Trasformazioni Termodinamiche**:
  - **Isoterma (Isothermal)** ($\Delta T = 0$): $\Delta U = 0 \implies Q = W = nRT \ln(V_f/V_i)$.
  - **Adiabatica (Adiabatic)** ($Q = 0$): $\Delta U = -W \implies pV^\gamma = \text{costante}$.
  - **Isobara (Isobaric)** ($\Delta p = 0$): $W = p\Delta V$.
  - **Isocora (Isochoric)** ($\Delta V = 0$): $W = 0 \implies \Delta U = Q$.

#### Primo e Secondo Principio della Termodinamica
- **Primo Principio**: $\Delta U = Q - W$ (Convenzione dei segni: $Q$ positivo quando il calore entra nel sistema; $W$ positivo quando il sistema compie lavoro sull'ambiente).
- **Secondo Principio e Rendimento di Carnot**: Il calore non può fluire spontaneamente da un corpo freddo a uno caldo. Massimo rendimento teorico tra temperature assolute $T_H$ e $T_C$ (in Kelvin!):
$$ \eta_{max} = 1 - \frac{T_C}{T_H} $$
    `,
    keyBoxMd: md`
**Trappola d'Esame (CEnT-S Exam Trap)**: Le temperature nella formula del rendimento di Carnot **devono** essere assolute in Kelvin ($K = ^\circ C + 273.15$). Inserire temperature in gradi Celsius produce risposte catastroficamente errate!
    `,
    notesMd: md`
Il CISIA ama i diagrammi ciclici $p-V$. Il lavoro netto compiuto per ciclo è pari all'**area racchiusa** dal ciclo nel piano $p-V$. I cicli orari compiono lavoro positivo; i cicli antiorari assorbono lavoro netto.
    `
  },
  {
    page: 70,
    slug: 'cents-slide-70-electrostatics-dc-circuits-and-optics',
    unitSlug: 'physics',
    lessonSlug: 'thermodynamics-dc-circuits-and-waves',
    title: 'Elettrostatica, Circuiti in Corrente Continua, Forza di Lorentz e Ottica Ondulatoria',
    subtitle: 'Legge di Coulomb, potenziale elettrico, legge di Ohm, effetto Joule, forza magnetica, relazione di propagazione delle onde e legge di Snell della rifrazione.',
    bodyMd: md`
#### Elettrostatica e Circuiti in CC (DC Circuits)
- **Legge di Coulomb**: $F = k \frac{|q_1 q_2|}{r^2}$, con campo elettrico $E = \frac{F}{q_0}$ e potenziale $V = k \frac{q}{r}$.
- **Legge di Ohm e Potenza**: $V = IR$, Potenza elettrica $P = IV = I^2R = \frac{V^2}{R}$.
- **Resistori**: In serie ($R_{eq} = R_1 + R_2$), In parallelo ($\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2}$).
- **Forza Magnetica di Lorentz**: $\vec{F} = q(\vec{E} + \vec{v} \times \vec{B})$. Modulo per carica perpendicolare: $F = qvB\sin\theta$.

#### Onde e Ottica Geometrica
- **Equazione d'Onda**: $v = \lambda f = \frac{\lambda}{T}$. Pulsazione angolare (angular frequency) $\omega = 2\pi f$, numero d'onda (wave number) $k = \frac{2\pi}{\lambda}$.
- **Legge di Snell della Rifrazione**:
$$ n_1 \sin\theta_1 = n_2 \sin\theta_2 $$
  dove l'indice di rifrazione è $n = \frac{c}{v}$. La riflessione totale interna (total internal reflection) si verifica quando $\theta_1 > \theta_c$ (con $\sin\theta_c = \frac{n_2}{n_1}$).
    `,
    keyBoxMd: md`
**Trappola d'Esame (CEnT-S Exam Trap)**: Quando la luce passa da un mezzo meno denso ($n_1$ basso) a un mezzo più denso ($n_2$ alto), la sua velocità $v$ e la sua lunghezza d'onda $\lambda$ **diminuiscono**, ma la sua frequenza $f$ **rimane costante**!
    `,
    notesMd: md`
Nei circuiti con resistori in combinazione, ricordate che la resistenza equivalente in parallelo è sempre **minore** della resistenza individuale più piccola presente nel ramo. Usate il prodotto-su-somma per due resistori in parallelo: $R_{eq} = \frac{R_1 R_2}{R_1 + R_2}$.
    `
  }
];
