import { md, type Unit } from '../../../../types';

export const physicsUnitIt: Unit = {
  slug: 'physics',
  title: 'Fisica',
  summary: 'Cinque quesiti ad alto rendimento in 10 minuti su unità SI e vettori, cinematica, dinamica newtoniana ed energia, fluidi e termodinamica, circuiti in corrente continua, onde e ottica.',
  lessons: [
    {
      slug: 'physical-quantities-vectors-and-kinematics',
      title: 'Unità SI, vettori tridimensionali e cinematica del punto materiale',
      metaTitle: 'Unità SI, Vettori e Cinematica',
      summary: 'Padroneggia le unità fondamentali SI, l\'analisi dimensionale, le componenti vettoriali cartesiane e le equazioni del moto ad accelerazione costante.',
      minutes: 18,
      objectives: [
        'Convertire le grandezze derivate nelle unità fondamentali del SI e verificare la coerenza dimensionale.',
        'Sommare e sottrarre vettori tridimensionali per componenti e calcolare i prodotti scalari.',
        'Applicare le equazioni cinematiche unidimensionali indipendenti dal tempo quando utile.'
      ],
      teachMd: md`
### Comprendere le unità fondamentali del SI

Le equazioni fisiche richiedono unità coerenti. Le sette unità fondamentali del Sistema Internazionale (SI) sono il metro ($\mathrm{m}$), il chilogrammo ($\mathrm{kg}$), il secondo ($\mathrm{s}$), l'ampere ($\mathrm{A}$), il kelvin ($\mathrm{K}$), la mole ($\mathrm{mol}$) e la candela ($\mathrm{cd}$). Ogni unità derivata si scompone in combinazioni di queste unità fondamentali. Ad esempio, la forza si misura in newton ($\mathrm{N}$), dove $1\ {\rm N} = 1\ {\rm kg}\cdot{\rm m}/{\rm s}^2$. Il lavoro e l'energia si misurano in joule ($\mathrm{J}$), dove $1\ {\rm J} = 1\ {\rm N}\cdot{\rm m} = 1\ {\rm kg}\cdot{\rm m}^2/{\rm s}^2$. La potenza si misura in watt ($\mathrm{W}$), dove $1\ {\rm W} = 1\ {\rm J}/{\rm s} = 1\ {\rm kg}\cdot{\rm m}^2/{\rm s}^3$.

Quando si verifica una formula al CEnT-S, eseguire l'analisi dimensionale (*dimensional analysis*) prima di effettuare i calcoli aritmetici. Se un'equazione uguaglia una velocità a un'accelerazione per il tempo, controllarne le unità: $[{\rm m}/{\rm s}] = [{\rm m}/{\rm s}^2]\cdot[{\rm s}] = [{\rm m}/{\rm s}]$, che corrisponde. Se le dimensioni non coincidono, la formula è sicuramente errata.

| Grandezza (*Quantity*) | Unità derivata (*Derived Unit*) | Combinazione SI fondamentale (*Base SI*) |
| :--- | :--- | :--- |
| Forza (*Force*) | Newton ($\text{N}$) | $\text{kg}\cdot\text{m}/\text{s}^2$ |
| Energia (*Energy*) | Joule ($\text{J}$) | $\text{kg}\cdot\text{m}^2/\text{s}^2$ |
| Potenza (*Power*) | Watt ($\text{W}$) | $\text{kg}\cdot\text{m}^2/\text{s}^3$ |
| Pressione (*Pressure*) | Pascal ($\text{Pa}$) | $\text{kg}/(\text{m}\cdot\text{s}^2)$ |

### Somma di vettori in coordinate cartesiane 3D

Un vettore è caratterizzato da modulo e direzione. Nelle coordinate cartesiane tridimensionali, un vettore $\vec{A}$ si scrive come $A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$ o come terna ordinata $(A_x, A_y, A_z)$. Per sommare due vettori, se ne sommano le componenti corrispondenti: $\vec{A} + \vec{B} = (A_x + B_x)\hat{i} + (A_y + B_y)\hat{j} + (A_z + B_z)\hat{k}$. Il modulo di un vettore è dato da $|\vec{A}| = \sqrt{A_x^2 + A_y^2 + A_z^2}$.

Il prodotto scalare (*scalar product* o *dot product*) di due vettori è definito come $\vec{A}\cdot\vec{B} = A_x B_x + A_y B_y + A_z B_z = |\vec{A}||\vec{B}|\cos\theta$, dove $\theta$ è l'angolo compreso tra essi. Se il prodotto scalare è zero, i vettori sono perpendicolari (ortogonali). Se il prodotto scalare è uguale al prodotto dei loro moduli, essi puntano esattamente nella stessa direzione.

### Cinematica del punto materiale in una dimensione

La cinematica descrive il moto senza esaminarne le cause. Per il moto lungo una linea retta con accelerazione costante $a$, le equazioni fondamentali sono:
1. $v(t) = v_0 + a t$
2. $x(t) = x_0 + v_0 t + \frac{1}{2} a t^2$
3. $v^2 = v_0^2 + 2 a (x - x_0)$

Quando il tempo non è fornito né richiesto, utilizzare direttamente la terza equazione: $v^2 - v_0^2 = 2 a \Delta x$. Per la caduta libera (*free fall*) vicino alla superficie terrestre, impostare $a = -g \approx -9.8\ {\rm m}/{\rm s}^2$ assumendo il verso verso l'alto come positivo. Nel punto più alto (*peak*) del moto verticale, la velocità istantanea è nulla, il che fornisce $0 = v_0 - g t_{\rm peak}$ e quindi $t_{\rm peak} = v_0/g$.
      `,
      examples: [
        {
          id: 'example-si-dims',
          title: 'Analisi dimensionale del gradiente di pressione',
          problemMd: md`Una variazione di pressione $\Delta P$ su una distanza $L$ ha unità di $\text{Pa}/\text{m}$. Esprimere questo rapporto nelle unità fondamentali del SI.`,
          steps: [
            md`La pressione è forza per unità di area, quindi $[\Delta P] = [\text{N}]/[\text{m}^2] = (\text{kg}\cdot\text{m}/\text{s}^2)/\text{m}^2 = \text{kg}/(\text{m}\cdot\text{s}^2)$.`,
            md`Dividendo per la distanza $L$ con unità $\text{m}$ si ottiene $[\Delta P / L] = \text{kg}/(\text{m}^2\cdot\text{s}^2)$.`
          ],
          answerMd: md`La combinazione di unità base SI è $\text{kg}/(\text{m}^2\cdot\text{s}^2)$. Omettere la sostituzione passo-passo delle unità di forza è la fonte più frequente di errore.`
        },
        {
          id: 'example-kinematics-speed',
          title: 'Spazio di frenata a decelerazione costante',
          problemMd: md`Un'automobile che viaggia a $20\ {\rm m}/{\rm s}$ decelera uniformemente a $4\ {\rm m}/{\rm s}^2$ fino a fermarsi completamente. Trovare lo spazio di frenata (*braking distance*).`,
          steps: [
            md`Identificare i dati noti: velocità iniziale $v_0 = 20$, velocità finale $v = 0$, accelerazione $a = -4$.`,
            md`Applicare $v^2 = v_0^2 + 2 a \Delta x$: $0 = 20^2 + 2(-4)\Delta x$.`,
            md`Risolvere rispetto a $\Delta x$: $8\Delta x = 400$, ottenendo $\Delta x = 50\ {\rm m}$.`
          ],
          answerMd: md`Lo spazio di frenata è $50\ {\rm m}$. Dimenticare il segno negativo dell'accelerazione porta a una distanza negativa o a un segno errato.`
        }
      ],
      traps: [
        {
          title: 'Confondere unità fondamentali e derivate',
          md: 'Quando un quesito richiede le unità fondamentali del SI, non lasciare mai newton o joule nella risposta finale; sostituire la loro definizione in termini di kg, m e s.'
        },
        {
          title: 'Ignorare le convenzioni di segno in cinematica',
          md: md`Stabilire sempre un asse coordinato esplicito. Se il verso verso l'alto è positivo, l'accelerazione di gravità deve essere inserita come $-g$ e non $+g$ in tutte le equazioni.`
        }
      ],
      check: [
        {
          id: 'check-units-power',
          title: 'Unità fondamentali della potenza',
          topic: 'Fisica',
          stemMd: 'Quale delle seguenti opzioni rappresenta la corretta combinazione di unità fondamentali del SI per la potenza meccanica?',
          options: [
            { id: 'A', text: md`$\text{kg}\cdot\text{m}/\text{s}^2$`, note: 'Questo rappresenta la forza espressa in newton.' },
            { id: 'B', text: md`$\text{kg}\cdot\text{m}^2/\text{s}^3$`, note: '' },
            { id: 'C', text: md`$\text{kg}\cdot\text{m}^2/\text{s}^2$`, note: 'Questo rappresenta l\'energia espressa in joule.' },
            { id: 'D', text: md`$\text{kg}/(\text{m}\cdot\text{s}^2)$`, note: 'Questo rappresenta la pressione espressa in pascal.' },
            { id: 'E', text: md`$\text{kg}\cdot\text{m}/\text{s}^3$`, note: 'Questa espressione manca della corretta dimensione spaziale elevata al quadrato.' }
          ],
          answer: 'B',
          workingMd: md`La potenza è lavoro per unità di tempo: $P = W/t$. L'energia ha unità $\text{kg}\cdot\text{m}^2/\text{s}^2$, quindi dividendo per il tempo si ottiene $\text{kg}\cdot\text{m}^2/\text{s}^3$.`,
          lesson: md`La potenza è energia per unità di tempo, il che produce $\text{kg}\cdot\text{m}^2/\text{s}^3$.`
        },
        {
          id: 'check-vector-dot',
          title: 'Prodotto scalare di vettori ortogonali',
          topic: 'Fisica',
          stemMd: md`Dati i vettori $\vec{A} = 3\hat{i} + 4\hat{j}$ e $\vec{B} = 4\hat{i} - 3\hat{j}$, qual è il loro prodotto scalare $\vec{A}\cdot\vec{B}$?`,
          options: [
            { id: 'A', text: md`$25$`, note: 'Questo valore corrisponde al prodotto dei moduli dei due vettori.' },
            { id: 'B', text: md`$24$`, note: 'Questo risultato deriva da un\'errata combinazione dei termini incrociati.' },
            { id: 'C', text: md`$0$`, note: '' },
            { id: 'D', text: md`$-7$`, note: 'Questa opzione sottrae le componenti anziché moltiplicarle.' },
            { id: 'E', text: md`$12$`, note: 'Questo calcolo moltiplica unicamente le componenti lungo l\'asse x.' }
          ],
          answer: 'C',
          workingMd: md`Calcolare i prodotti delle componenti: $(3)(4) + (4)(-3) = 12 - 12 = 0$. Poiché il prodotto scalare è zero, i vettori sono ortogonali.`,
          lesson: 'I vettori ortogonali hanno un prodotto scalare pari a zero.'
        },
        {
          id: 'check-free-fall',
          title: 'Altezza massima di un grave lanciato',
          topic: 'Fisica',
          stemMd: md`Una pallina viene lanciata verticalmente verso l'alto con una velocità iniziale di $10\ {\rm m}/{\rm s}$. Considerando $g = 10\ {\rm m}/{\rm s}^2$, qual è la sua altezza massima rispetto al punto di lancio?`,
          options: [
            { id: 'A', text: md`$10\ {\rm m}$`, note: 'Questo confonde la velocità con l\'altezza.' },
            { id: 'B', text: md`$2.5\ {\rm m}$`, note: 'Questo divide per quattro anziché per due.' },
            { id: 'C', text: md`$20\ {\rm m}$`, note: 'Questo moltiplica erroneamente per due.' },
            { id: 'D', text: md`$5\ {\rm m}$`, note: '' },
            { id: 'E', text: md`$1\ {\rm m}$`, note: 'Questo assume un\'accelerazione unitaria.' }
          ],
          answer: 'D',
          workingMd: md`Usare $v^2 = v_0^2 - 2 g h$. All'altezza massima $v = 0$, quindi $0 = 10^2 - 2(10)h \implies 20h = 100 \implies h = 5\ {\rm m}$.`,
          lesson: md`L'altezza massima si raggiunge quando la velocità finale è nulla: $h = v_0^2/(2g)$.`
        }
      ],
      takeaways: [
        'Le unità derivate si scompongono nelle unità fondamentali SI attraverso definizioni fisiche fondamentali.',
        'La somma vettoriale si esegue componente per componente in coordinate cartesiane.',
        md`Il prodotto scalare $\vec{A}\cdot\vec{B}$ si annulla per vettori perpendicolari.`,
        md`I problemi di cinematica senza il tempo si risolvono in modo efficiente usando $v^2 - v_0^2 = 2 a \Delta x$.`
      ],
      flashcards: [
        {
          front: md`Quali sono le unità fondamentali SI per la forza ($\text{N}$)?`,
          back: md`$\text{kg}\cdot\text{m}/\text{s}^2$`
        },
        {
          front: md`Come si calcola il prodotto scalare $\vec{A}\cdot\vec{B}$ tramite le componenti?`,
          back: md`$A_x B_x + A_y B_y + A_z B_z$`
        },
        {
          front: md`Quale equazione cinematica collega velocità e posizione senza il tempo $t$?`,
          back: md`$v^2 = v_0^2 + 2 a \Delta x$`
        },
        {
          front: md`Qual è la combinazione di unità base SI per l'energia ($\text{J}$)?`,
          back: md`$\text{kg}\cdot\text{m}^2/\text{s}^2$`
        },
        {
          front: md`Qual è la velocità istantanea nel punto più alto di un lancio verticale?`,
          back: md`$0\ {\rm m}/\text{s}$`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-physics', skill: 'cents-phys-kinematics' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'dynamics-work-energy-and-fluids',
      title: 'Dinamica newtoniana, energia meccanica e leggi dei fluidi',
      metaTitle: 'Dinamica, Energia e Fluidi',
      summary: 'Applica le leggi di Newton, la conservazione dell\'energia meccanica, il teorema lavoro-energia, la pressione idrostatica e il principio di Archimede.',
      minutes: 18,
      objectives: [
        'Applicare il secondo principio di Newton a blocchi su piani inclinati e sistemi collegati.',
        'Calcolare il lavoro compiuto da forze costanti e utilizzare la conservazione dell\'energia meccanica.',
        'Determinare la pressione idrostatica e la spinta di Archimede sfruttando la densità del fluido.'
      ],
      teachMd: md`
### Leggi di Newton e attrito

Il primo principio di Newton stabilisce che un corpo persevera nel suo stato di quiete o di moto rettilineo uniforme a meno che non agisca su di esso una forza esterna netta. Il secondo principio di Newton quantifica tale relazione: $\sum \vec{F} = m \vec{a}$. Su un piano inclinato che forma un angolo $\theta$ con l'orizzontale, scomporre la forza di gravità $mg$ nelle componenti parallela e perpendicolare al piano: la componente parallela è $mg\sin\theta$ verso il basso, mentre la componente perpendicolare è $mg\cos\theta$ che preme contro la superficie.

L'attrito dinamico (*kinetic friction*) si oppone al moto di scorrimento con modulo $f_k = \mu_k N$, dove $N$ è la forza normale. Su una superficie orizzontale piana senza accelerazione verticale, $N = mg$, per cui $f_k = \mu_k mg$. Su un piano inclinato, la forza normale bilancia la componente perpendicolare della gravità, cosicché $N = mg\cos\theta$, ottenendo $f_k = \mu_k mg\cos\theta$.

| Condizione superficiale (*Surface Condition*) | Forza normale ($N$) | Forza d'attrito ($f$) |
| :--- | :--- | :--- |
| Piano orizzontale piatto | $mg$ | $\mu mg$ |
| Piano inclinato di angolo $\theta$ | $mg\cos\theta$ | $\mu mg\cos\theta$ |
| Parete verticale (spinta orizzontale $F$) | $F$ | $\mu F$ |

### Lavoro, energia cinetica e conservazione

Il lavoro è definito come $W = F s \cos\theta$, dove $\theta$ è l'angolo tra i vettori forza e spostamento. Il teorema lavoro-energia (*work-energy theorem*) stabilisce che il lavoro netto compiuto su un oggetto è pari alla sua variazione di energia cinetica: $W_{\text{net}} = \Delta K = \frac{1}{2} m v^2 - \frac{1}{2} m v_0^2$.

L'energia meccanica è la somma dell'energia cinetica $K = \frac{1}{2} mv^2$ e dell'energia potenziale $U$. Per la gravità vicino alla Terra, l'energia potenziale gravitazionale è $U_g = mgh$. Quando solo forze conservative compiono lavoro, l'energia meccanica totale si conserva: $K_i + U_{gi} = K_f + U_{gf}$. Questo principio permette il calcolo rapido delle velocità senza risolvere le equazioni differenziali del moto.

### Idrostatica e galleggiamento

La statica dei fluidi si incentra su pressione e spinta idrostatica. La pressione è la forza per unità di area: $P = F/A$, misurata in pascal ($1\ \mathrm{Pa} = 1\ \mathrm{N}/\mathrm{m}^2$). La pressione idrostatica assoluta a una profondità $h$ sotto la superficie di un fluido incomprimibile di densità $\rho$ è $P = P_0 + \rho g h$, dove $P_0$ è la pressione atmosferica.

Il principio di Archimede stabilisce che qualsiasi corpo totalmente o parzialmente immerso in un fluido riceve una spinta verso l'alto pari al peso del fluido spostato dal corpo: $F_b = \rho_{\text{fluid}} V_{\text{submerged}} g$. Se un oggetto galleggia liberamente, il suo peso $mg$ eguaglia la forza di spinta $F_b$, il che fornisce $\rho_{\text{object}} V_{\text{total}} = \rho_{\text{fluid}} V_{\text{submerged}}$, stabilendo la frazione di volume sommerso.
      `,
      examples: [
        {
          id: 'example-incline-accel',
          title: 'Accelerazione lungo un piano inclinato liscio',
          problemMd: md`Un blocco scivola lungo un piano privo di attrito inclinato di $30^\circ$ rispetto all'orizzontale. Utilizzando $g = 10\ {\rm m}/{\rm s}^2$, trovarne l'accelerazione.`,
          steps: [
            md`La forza netta lungo il piano inclinato è $F_{\text{net}} = mg\sin\theta$.`,
            md`Applicando il secondo principio di Newton $ma = mg\sin(30^\circ)$, l'accelerazione risulta $a = g\sin(30^\circ)$.`,
            md`Poiché $\sin(30^\circ) = 0.5$, si ha $a = (10)(0.5) = 5\ {\rm m}/\text{s}^2$.`
          ],
          answerMd: md`L'accelerazione è $5\ {\rm m}/\text{s}^2$, indipendente dalla massa del blocco. Dimenticare di moltiplicare per $\sin\theta$ è un errore comune.`
        },
        {
          id: 'example-buoyancy-fraction',
          title: 'Frazione sommersa di un blocco di ghiaccio',
          problemMd: md`Un blocco di ghiaccio di densità $0.90\ {\rm g}/\text{cm}^3$ galleggia in acqua di mare di densità $1.02\ {\rm g}/\text{cm}^3$. Quale frazione del suo volume è sommersa?`,
          steps: [
            md`Uguagliare il peso alla spinta di Archimede: $\rho_{\text{ice}} V_{\text{total}} g = \rho_{\text{water}} V_{\text{sub}} g$.`,
            md`Riassettare per trovare il rapporto sommerso: $V_{\text{sub}}/V_{\text{total}} = \rho_{\text{ice}}/\rho_{\text{water}} = 0.90 / 1.02$.`,
            md`Semplificare la frazione: $90/102 = 45/51 \approx 0.882$.`
          ],
          answerMd: md`Circa l'$88\%$ del blocco di ghiaccio è sommerso. L'utilizzo di densità espresse in $\text{kg}/\text{m}^3$ conduce esattamente allo stesso rapporto.`
        }
      ],
      traps: [
        {
          title: 'Confondere seno e coseno sui piani inclinati',
          md: md`La forza di gravità è diretta verticalmente verso il basso. La componente che fa scendere lungo il piano usa $\sin\theta$, mentre la componente che preme contro la superficie usa $\cos\theta$.`
        },
        {
          title: 'Usare il volume totale anziché quello sommerso nel galleggiamento',
          md: 'La forza di spinta dipende rigorosamente dal volume di fluido spostato, che corrisponde al volume sommerso e non necessariamente al volume totale dell\'oggetto.'
        }
      ],
      check: [
        {
          id: 'check-friction-block',
          title: 'Blocco in scorrimento su pavimento orizzontale',
          topic: 'Fisica',
          stemMd: md`Un blocco di $2\ {\rm kg}$ viene tirato lungo un pavimento con una forza orizzontale di $12\ {\rm N}$. Se il coefficiente di attrito dinamico è $0.4$ e $g = 10\ {\rm m}/{\rm s}^2$, qual è l'accelerazione del blocco?`,
          options: [
            { id: 'A', text: md`$1\ {\rm m}/\text{s}^2$`, note: 'Questo sottostima la forza netta agente sul corpo.' },
            { id: 'B', text: md`$2\ {\rm m}/\text{s}^2$`, note: '' },
            { id: 'C', text: md`$6\ {\rm m}/\text{s}^2$`, note: 'Questo ignora del tutto l\'effetto dell\'attrito.' },
            { id: 'D', text: md`$4\ {\rm m}/\text{s}^2$`, note: 'Questo calcolo utilizza metà della forza d\'attrito effettiva.' },
            { id: 'E', text: md`$0\ {\rm m}/\text{s}^2$`, note: 'Questo ipotizza che la forza di traino eguagli esattamente l\'attrito.' }
          ],
          answer: 'B',
          workingMd: md`Forza normale $N = mg = (2)(10) = 20\ {\rm N}$. Attrito $f_k = \mu N = (0.4)(20) = 8\ {\rm N}$. Forza netta $12 - 8 = 4\ {\rm N}$. Accelerazione $a = 4/2 = 2\ {\rm m}/\text{s}^2$.`,
          lesson: md`La forza netta è pari alla forza applicata meno l'attrito dinamico: $F_{\text{net}} = F - \mu mg$.`
        },
        {
          id: 'check-conservation-energy',
          title: 'Velocità di caduta libera da una data altezza',
          topic: 'Fisica',
          stemMd: md`Un oggetto viene lasciato cadere da fermo da un'altezza di $5\ {\rm m}$. Assumendo $g = 10\ {\rm m}/{\rm s}^2$ e trascurando la resistenza dell'aria, qual è la sua velocità un istante prima di toccare il suolo?`,
          options: [
            { id: 'A', text: md`$5\ {\rm m}/\text{s}$`, note: 'Questo confonde l\'altezza geometrica con la velocità.' },
            { id: 'B', text: md`$50\ {\rm m}/\text{s}$`, note: 'Questo eleva scorrettamente al quadrato l\'altezza.' },
            { id: 'C', text: md`$10\ {\rm m}/\text{s}$`, note: '' },
            { id: 'D', text: md`$20\ {\rm m}/\text{s}$`, note: 'Questo raddoppia impropriamente il calcolo della velocità.' },
            { id: 'E', text: md`$100\ {\rm m}/\text{s}$`, note: 'Questo moltiplica l\'accelerazione di gravità per l\'altezza senza estrarre la radice quadrata.' }
          ],
          answer: 'C',
          workingMd: md`Per la conservazione dell'energia meccanica: $mgh = \frac{1}{2}mv^2 \implies v = \sqrt{2gh} = \sqrt{2(10)(5)} = \sqrt{100} = 10\ {\rm m}/\text{s}$.`,
          lesson: md`La conservazione dell'energia fornisce $v = \sqrt{2gh}$ per i corpi lasciati cadere da fermo.`
        },
        {
          id: 'check-hydrostatic-pressure',
          title: 'Pressione alla profondità di un lago',
          topic: 'Fisica',
          stemMd: md`Qual è la pressione manometrica (*gauge pressure*, dovuta unicamente all'acqua) a una profondità di $10\ {\rm m}$ in acqua dolce di densità $1000\ {\rm kg}/\text{m}^3$ con $g = 10\ {\rm m}/{\rm s}^2$?`,
          options: [
            { id: 'A', text: md`$100\ {\rm Pa}$`, note: 'Questo valore sottostima marcatamente il gradiente di pressione.' },
            { id: 'B', text: md`$1000\ {\rm Pa}$`, note: 'Questo omette i fattori di profondità e gravità.' },
            { id: 'C', text: md`$10\ {\rm kPa}$`, note: 'Questo calcolo manca di un fattore dieci.' },
            { id: 'D', text: md`$100\ {\rm kPa}$`, note: '' },
            { id: 'E', text: md`$101.3\ {\rm kPa}$`, note: 'Questo include erroneamente la pressione atmosferica quando era richiesta solo quella manometrica.' }
          ],
          answer: 'D',
          workingMd: md`La pressione manometrica è $P_{\text{gauge}} = \rho g h = (1000)(10)(10) = 100,000\ {\rm Pa} = 100\ {\rm kPa}$.`,
          lesson: md`La pressione idrostatica manometrica è data dal prodotto $\rho g h$.`
        }
      ],
      takeaways: [
        md`Il secondo principio di Newton collega la forza netta a massa e accelerazione: $\sum F = ma$.`,
        md`Su un piano inclinato, la gravità si scompone in $mg\sin\theta$ parallelamente e $mg\cos\theta$ perpendicolarmente.`,
        'La conservazione dell\'energia meccanica uguaglia l\'energia potenziale iniziale all\'energia cinetica finale.',
        'Il principio di Archimede eguaglia la spinta idrostatica al peso del fluido spostato.'
      ],
      flashcards: [
        {
          front: md`Qual è la formula per il modulo dell'attrito dinamico?`,
          back: md`$f_k = \mu_k N$`
        },
        {
          front: md`Come varia l'energia potenziale gravitazionale in funzione dell'altezza?`,
          back: md`$U_g = mgh$`
        },
        {
          front: md`Qual è l'espressione della pressione idrostatica a una profondità $h$?`,
          back: md`$P = P_0 + \rho gh$`
        },
        {
          front: md`Cosa stabilisce il principio di Archimede riguardo alla forza di spinta?`,
          back: md`$F_b = \rho_{\text{fluid}} V_{\text{sub}} g$`
        },
        {
          front: md`Qual è l'enunciato del teorema lavoro-energia?`,
          back: md`$W_{\text{net}} = \Delta K$`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-physics', skill: 'cents-phys-dynamics-energy' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'thermodynamics-dc-circuits-and-waves',
      title: 'Termodinamica dei gas ideali, circuiti CC, ottica e onde',
      metaTitle: 'Termodinamica, Circuiti e Onde',
      summary: 'Analizza gli stati dei gas ideali, le reti di resistori con la legge di Ohm, la potenza elettrica, le proprietà delle onde e la rifrazione geometrica.',
      minutes: 18,
      objectives: [
        'Applicare l\'equazione dei gas ideali per mettere in relazione pressione, volume, temperatura e moli.',
        'Calcolare la resistenza equivalente per combinazioni di resistori in serie e in parallelo.',
        'Utilizzare la legge di Snell della rifrazione per ricavare gli angoli attraverso le interfacce ottiche.'
      ],
      teachMd: md`
### Leggi dei gas ideali e termodinamica

Un gas ideale è costituito da punti materiali con urti elastici e assenza di forze intermolecolari. L'equazione di stato è $PV = nRT$, dove $P$ è la pressione assoluta, $V$ è il volume, $n$ è il numero di moli, $R$ è la costante universale dei gas e $T$ è la temperatura assoluta in kelvin ($T(\text{K}) = T(^\circ\text{C}) + 273.15$). Per una massa fissa di gas soggetta a variazioni di stato, si combinano le variabili in $P_1V_1/T_1 = P_2V_2/T_2$.

Il primo principio della termodinamica esprime la conservazione dell'energia applicata ai sistemi termodinamici: $\Delta U = Q - W$, dove $\Delta U$ è la variazione di energia interna, $Q$ è il calore fornito al sistema e $W$ è il lavoro compiuto *dal* sistema sull'ambiente esterno. Per un gas ideale monoatomico, l'energia interna dipende unicamente dalla temperatura: $U = \frac{3}{2} nRT$.

| Processo termodinamico (*Thermodynamic Process*) | Grandezza costante | Caratteristica principale (*Key Feature*) |
| :--- | :--- | :--- |
| Isoterma (*Isothermal*) | Temperatura ($T$) | $\Delta U = 0$, dunque $Q = W$ |
| Isobara (*Isobaric*) | Pressione ($P$) | $W = P \Delta V$ |
| Isocora (*Isochoric / Isovolumetric*) | Volume ($V$) | $W = 0$, dunque $\Delta U = Q$ |
| Adiabatica (*Adiabatic*) | Calore ($Q = 0$) | $\Delta U = -W$ |

### Circuiti in corrente continua, legge di Ohm e potenza

La corrente elettrica $I$ è il flusso di carica per unità di tempo, misurato in ampere ($1\ {\rm A} = 1\ {\rm C}/\text{s}$). La legge di Ohm stabilisce che $V = IR$ per i resistori ohmici. Per resistori collegati in serie, la resistenza equivalente è la somma: $R_{\text{eq}} = R_1 + R_2 + \dots$. Per resistori in parallelo, l'inverso della resistenza equivalente è la somma dei reciproci: $1/R_{\text{eq}} = 1/R_1 + 1/R_2 + \dots$.

La potenza elettrica dissipata da un resistore è data da $P = VI$. Sostituendo la legge di Ohm si ottengono espressioni alternative: $P = I^2R$ e $P = V^2/R$. L'energia consumata in un intervallo di tempo $\Delta t$ è $E = P \Delta t$.

### Onde e ottica geometrica

Un'onda trasporta energia senza trasportare materia. La relazione d'onda che collega velocità $v$, frequenza $f$ e lunghezza d'onda $\lambda$ è $v = f\lambda$. Per la luce e le onde elettromagnetiche nel vuoto, la velocità è $c \approx 3 \times 10^8\ {\rm m}/\text{s}$.

L'ottica geometrica tratta la luce come raggi. La riflessione rispetta la legge secondo cui l'angolo di incidenza è pari all'angolo di riflessione, entrambi misurati rispetto alla normale alla superficie. La rifrazione attraverso un'interfaccia tra due mezzi con indici di rifrazione $n_1$ e $n_2$ è regolata dalla legge di Snell: $n_1\sin\theta_1 = n_2\sin\theta_2$. Quando la luce penetra in un mezzo con indice di rifrazione maggiore ($n_2 > n_1$), il raggio si avvicina alla normale.
      `,
      examples: [
        {
          id: 'example-gas-state',
          title: 'Compressione di uno stato di gas ideale',
          problemMd: md`Una massa fissa di gas ideale alla temperatura di $300\ {\rm K}$ occupa $2\ {\rm L}$ alla pressione di $1\ {\rm atm}$. Se viene compressa fino a $1\ {\rm L}$ e la sua temperatura sale a $600\ {\rm K}$, trovare la nuova pressione.`,
          steps: [
            md`Utilizzare la legge combinata dei gas: $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$.`,
            md`Sostituire i valori noti: $\frac{(1)(2)}{300} = \frac{P_2(1)}{600}$.`,
            md`Risolvere per $P_2$: $P_2 = \frac{2 \times 600}{300 \times 1} = 4\ {\rm atm}$.`
          ],
          answerMd: md`La nuova pressione è $4\ {\rm atm}$. Dimenticare di utilizzare le temperature assolute in kelvin rappresenta l'insidia più comune.`
        },
        {
          id: 'example-parallel-resistors',
          title: 'Resistenza equivalente di due rami in parallelo',
          problemMd: md`Trovare la resistenza equivalente di un resistore da $3\ \Omega$ e di uno da $6\ \Omega$ collegati in parallelo.`,
          steps: [
            md`Applicare la formula del parallelo: $\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} = \frac{1}{3} + \frac{1}{6}$.`,
            md`Trovare un denominatore comune: $\frac{1}{3} = \frac{2}{6}$, cosicché $\frac{1}{R_{\text{eq}}} = \frac{2}{6} + \frac{1}{6} = \frac{3}{6} = \frac{1}{2}$.`,
            md`Invertire per ottenere $R_{\text{eq}} = 2\ \Omega$.`
          ],
          answerMd: md`La resistenza equivalente è $2\ \Omega$. La resistenza equivalente di resistori in parallelo è sempre inferiore al valore del più piccolo ramo individuale.`
        }
      ],
      traps: [
        {
          title: 'Usare i gradi Celsius anziché i Kelvin nelle leggi dei gas',
          md: md`Le temperature in $PV = nRT$ e nei rapporti delle leggi dei gas devono essere sempre temperature assolute misurate in kelvin. L'uso dei Celsius produce rapporti di pressione e volume completamente errati.`
        },
        {
          title: 'Confondere le formule dei resistori in serie e in parallelo',
          md: md`I resistori in serie si sommano direttamente ($R_1 + R_2$), mentre quelli in parallelo si sommano reciprocamente ($1/R_1 + 1/R_2$). Scambiarli invalida l'analisi del circuito.`
        }
      ],
      check: [
        {
          id: 'check-gas-isobaric',
          title: 'Espansione isobara di un gas ideale',
          topic: 'Fisica',
          stemMd: md`Un gas ideale a $27\ ^\circ\text{C}$ occupa un volume di $4\ {\rm L}$. Se viene riscaldato a pressione costante finché il suo volume raddoppia a $8\ {\rm L}$, qual è la sua nuova temperatura espressa in gradi Celsius?`,
          options: [
            { id: 'A', text: md`$54\ ^\circ\text{C}$`, note: 'Questo raddoppia erroneamente la temperatura in Celsius anziché in Kelvin.' },
            { id: 'B', text: md`$327\ ^\circ\text{C}$`, note: '' },
            { id: 'C', text: md`$600\ ^\circ\text{C}$`, note: 'Questo omette di riconvertire la temperatura da Kelvin a Celsius.' },
            { id: 'D', text: md`$27\ ^\circ\text{C}$`, note: 'Questo assume erroneamente che la temperatura rimanga invariata.' },
            { id: 'E', text: md`$300\ ^\circ\text{C}$`, note: 'Questo scambia la temperatura iniziale in Kelvin con il valore finale in Celsius.' }
          ],
          answer: 'B',
          workingMd: md`Convertire la temperatura iniziale in kelvin: $T_1 = 27 + 273 = 300\ {\rm K}$. Poiché la pressione è costante, $V_1/T_1 = V_2/T_2 \implies 4/300 = 8/T_2 \implies T_2 = 600\ {\rm K}$. Riconvertire in Celsius: $600 - 273 = 327\ ^\circ\text{C}$.`,
          lesson: 'Le leggi dei gas richiedono temperature in Kelvin: raddoppiare il volume a pressione costante raddoppia la temperatura assoluta.'
        },
        {
          id: 'check-circuit-power',
          title: 'Dissipazione di potenza in un resistore',
          topic: 'Fisica',
          stemMd: md`Una batteria da $12\ {\rm V}$ viene collegata ai capi di un resistore da $4\ \Omega$. Qual è la potenza termica dissipata dal resistore?`,
          options: [
            { id: 'A', text: md`$3\ {\rm W}$`, note: 'Questo calcola la corrente V/R anziché la potenza dissipata.' },
            { id: 'B', text: md`$12\ {\rm W}$`, note: 'Questo riporta semplicemente il valore della tensione in volt.' },
            { id: 'C', text: md`$36\ {\rm W}$`, note: '' },
            { id: 'D', text: md`$48\ {\rm W}$`, note: 'Questo moltiplica erroneamente la tensione per la resistenza.' },
            { id: 'E', text: md`$144\ {\rm W}$`, note: 'Questo eleva al quadrato la tensione ma dimentica di dividere per la resistenza.' }
          ],
          answer: 'C',
          workingMd: md`Usare $P = V^2/R = 12^2 / 4 = 144 / 4 = 36\ {\rm W}$. In alternativa, la corrente $I = 12/4 = 3\ {\rm A}$, fornendo $P = I^2R = (3^2)(4) = 36\ {\rm W}$.`,
          lesson: md`La potenza elettrica può essere calcolata come $V^2/R$ o $I^2R$, producendo $36\ {\rm W}$.`
        },
        {
          id: 'check-snells-law',
          title: 'Angolo di rifrazione secondo la legge di Snell',
          topic: 'Fisica',
          stemMd: md`Un raggio di luce nell'aria ($n_1 = 1$) incide su un mezzo trasparente con un angolo d'incidenza tale che $\sin\theta_1 = 0.8$. Se l'angolo rifratto ha $\sin\theta_2 = 0.5$, qual è l'indice di rifrazione $n_2$ del mezzo?`,
          options: [
            { id: 'A', text: md`$0.4$`, note: 'Questo moltiplica i valori dei seni anziché dividerli.' },
            { id: 'B', text: md`$1.25$`, note: md`Questo calcola $0.5 / 0.4$ o stima erroneamente il rapporto tra $0.8$ e $0.5$.` },
            { id: 'C', text: md`$1.6$`, note: '' },
            { id: 'D', text: md`$0.625$`, note: md`Questo inverte numeratore e denominatore ($0.5 / 0.8$).` },
            { id: 'E', text: md`$2.0$`, note: 'Questo ipotizza una scala angolare errata.' }
          ],
          answer: 'C',
          workingMd: md`Applicare la legge di Snell $n_1\sin\theta_1 = n_2\sin\theta_2$: $(1)(0.8) = n_2(0.5) \implies n_2 = \frac{0.8}{0.5} = \frac{8}{5} = 1.6$.`,
          lesson: md`La legge di Snell fornisce $n_2 = n_1\sin\theta_1 / \sin\theta_2 = 1(0.8)/0.5 = 1.6$.`
        }
      ],
      takeaways: [
        md`L'equazione dei gas ideali collega pressione, volume e temperatura assoluta in kelvin: $PV = nRT$.`,
        'I resistori in serie si sommano direttamente, mentre quelli in parallelo si sommano reciprocamente.',
        md`La potenza elettrica si esprime come $P = VI = I^2R = V^2/R$.`,
        md`La legge di Snell $n_1\sin\theta_1 = n_2\sin\theta_2$ governa la rifrazione attraverso le interfacce ottiche.`
      ],
      flashcards: [
        {
          front: md`Qual è l'equazione di stato dei gas ideali?`,
          back: md`$PV = nRT$`
        },
        {
          front: md`Come si combinano le resistenze equivalenti in parallelo?`,
          back: md`$1/R_{\text{eq}} = 1/R_1 + 1/R_2$`
        },
        {
          front: md`Quali sono le tre formule comuni per la potenza elettrica?`,
          back: md`$VI$, $I^2R$ e $V^2/R$`
        },
        {
          front: md`Quale formula collega velocità d'onda, frequenza e lunghezza d'onda?`,
          back: md`$v = f\lambda$`
        },
        {
          front: md`Enuncia la legge di Snell della rifrazione.`,
          back: md`$n_1\sin\theta_1 = n_2\sin\theta_2$`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-physics', skill: 'cents-phys-electromagnetism-waves' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    }
  ]
};
