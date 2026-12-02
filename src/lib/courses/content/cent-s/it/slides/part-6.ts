import { md, type CourseSlide } from '../../../../types';

export const slidesPart6It: CourseSlide[] = [
  {
    page: 51,
    slug: 'cents-slide-51-phase-transitions-gas-laws',
    unitSlug: 'chemistry',
    lessonSlug: 'matter-gas-laws-atoms-and-periodic-trends',
    title: 'Transizioni di Fase, Leggi Ponderali & Legge dei Gas Ideali',
    subtitle: 'Trattazione quantitativa degli stati della materia, delle leggi classiche di combinazione chimica e delle equazioni di stato per i gas ideali.',
    bodyMd: md`#### Leggi Fondamentali della Combinazione Chimica
    - **Legge di Lavoisier**: Conservazione della massa in sistemi chimici chiusi: $\sum m_{\text{reagenti}} = \sum m_{\text{prodotti}}$.
    - **Legge di Proust (Proporzioni Definite)**: Un composto chimico contiene sempre esattamente le stesse proporzioni in massa dei suoi elementi costitutivi, indipendentemente dall'origine.
    - **Legge di Dalton (Proporzioni Multiple)**: Quando due elementi si combinano per formare composti diversi, le masse di un elemento che si combinano con una massa fissa dell'altro stanno in rapporti di numeri interi piccoli.

    #### Equazione dei Gas Ideali & Comportamento di Fase
    - **Legge dei Gas Ideali (Ideal Gas Law)**: $PV = nRT$, dove $R = 0.0821 \text{ L}\cdot\text{atm}/(\text{mol}\cdot\text{K})$ oppure $8.314 \text{ J}/(\text{mol}\cdot\text{K})$.
    - **Legge dei Gas Combinata (Combined Gas Law)**: $\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$ (Temperatura rigorosamente in Kelvin).
    - **Transizioni di Fase (Phase Transitions)**: Endotermiche ($\Delta H > 0$: fusione, vaporizzazione, sublimazione) vs Esotermiche ($\Delta H < 0$: congelamento, condensazione, brinamento).

    | Parametro della Legge dei Gas | Variabile Costante | Relazione Matematica |
    | :--- | :--- | :--- |
    | Legge di Boyle (Boyle's Law) | Temperatura ($T$) | $P_1V_1 = P_2V_2$ (Inversa) |
    | Legge di Charles (Charles's Law) | Pressione ($P$) | $\frac{V_1}{T_1} = \frac{V_2}{T_2}$ (Diretta) |
    | Legge di Gay-Lussac (Gay-Lussac's Law) | Volume ($V$) | $\frac{P_1}{T_1} = \frac{P_2}{T_2}$ (Diretta) |`,
    keyBoxMd: md`Convertire sempre le temperature in gradi Celsius in Kelvin ($T(\text{K}) = T(^\circ\text{C}) + 273.15$) prima di applicare qualsiasi legge dei gas o calcolo sui gas ideali per evitare errori di scala fatali.`,
    notesMd: md`I quesiti del test CISIA presentano frequentemente problemi con bombole di gas in cui volume o temperatura variano improvvisamente. In 2 minuti senza calcolatrice, impostare le proporzioni: se la temperatura assoluta raddoppia a pressione costante, il volume deve raddoppiare. Controllare attentamente le unità di misura ($\text{mL}$ in $\text{L}$, $\text{mmHg}$ in $\text{atm}$).`
  },
  {
    page: 52,
    slug: 'cents-slide-52-isotopes-quantum-numbers-configurations',
    unitSlug: 'chemistry',
    lessonSlug: 'matter-gas-laws-atoms-and-periodic-trends',
    title: 'Isotopi, Numeri Quantici & Configurazioni Elettroniche',
    subtitle: 'Struttura atomica, nuclidi, numeri quantici della meccanica ondulatoria e principi di riempimento per gli orbitali atomici.',
    bodyMd: md`#### Specie Atomiche & Isotopi
    - **Numero Atomico ($Z$)**: Numero di protoni, definisce l'identità dell'elemento.
    - **Numero di Massa ($A$)**: Somma di protoni e neutroni ($A = Z + N$).
    - **Isotopi (Isotopes)**: Atomi dello stesso elemento ($Z$ identico) con diverso numero di neutroni ($N$), con conseguenti masse atomiche distinte.

    #### Numeri Quantici $(n, l, m_l, m_s)$
    - **Principale ($n \ge 1$)**: Dimensione del guscio e livello energetico.
    - **Momento Angolare ($0 \le l \le n-1$)**: Forma del sottolivello ($l = 0, 1, 2, 3 \implies s, p, d, f$).
    - **Magnetico ($-l \le m_l \le +l$)**: Orientamento spaziale dell'orbitale.
    - **Spin ($m_s = \pm \frac{1}{2}$)**: Momento angolare intrinseco dell'elettrone.

    | Principio di Riempimento | Definizione della Regola | Conseguenza |
    | :--- | :--- | :--- |
    | Principio di Aufbau (Aufbau Principle) | Gli orbitali si riempiono in ordine di energia crescente (regola $n + l$) | Raggiungimento dello stato elettronico a minore energia |
    | Principio di Esclusione di Pauli (Pauli Exclusion) | Nessun elettrone in un atomo può avere i quattro numeri quantici identici | Massimo 2 elettroni per orbitale con spin opposti |
    | Regola di Hund (Hund's Rule) | Gli orbitali degeneri massimizzano gli spin spaiati paralleli | Minimizza la repulsione elettronica nei sottolivelli |`,
    keyBoxMd: md`La capacità elettronica massima per qualsiasi livello energetico principale $n$ è data rigorosamente da $2n^2$, mentre ciascun singolo sottolivello con momento angolare $l$ ospita al massimo $2(2l + 1)$ elettroni.`,
    notesMd: md`Le domande CISIA testano spesso le eccezioni al riempimento di Aufbau nei metalli di transizione (ad es. Cr e Cu a causa della stabilità dei sottolivelli $d$ semipieni e pieni). Verificare il totale degli elettroni sommando i pedici o apici delle configurazioni.`
  },
  {
    page: 53,
    slug: 'cents-slide-53-periodic-trends',
    unitSlug: 'chemistry',
    lessonSlug: 'matter-gas-laws-atoms-and-periodic-trends',
    title: 'Tendenze della Tavola Periodica: Raggio, Ionizzazione & Elettronegatività',
    subtitle: 'Variazioni della legge periodica lungo gruppi e periodi guidate dalla carica nucleare efficace e dagli effetti di schermo.',
    bodyMd: md`#### Raggi Atomici e Ionici
    - **Lungo un Periodo (da Sinistra a Destra)**: Diminuisce poiché la carica nucleare ($Z_{\text{eff}}$) aumenta mentre l'effetto di schermo rimane costante, attirando i gusci di valenza verso l'interno.
    - **Lungo un Gruppo (dall'Alto al Basso)**: Aumenta a causa dell'aggiunta di gusci quantici principali ($n$).
    - **Regola del Raggio Ionico (Ionic Radius)**: I cationi sono più piccoli dei loro atomi neutri (perdita di guscio / ridotta repulsione); gli anioni sono più grandi (maggiore repulsione elettrone-elettrone).

    #### Proprietà Energetiche ed Elettroniche
    - **Prima Energia di Ionizzazione ($IE_1$)**: Energia richiesta per rimuovere una mole di elettroni da atomi allo stato gassoso. Aumenta lungo i periodi, diminuisce lungo i gruppi.
    - **Elettronegatività (Scala di Pauling)**: Misura della tendenza di un atomo ad attrarre elettroni di legame condivisi. Il fluoro ha il massimo ($4.0$), il francio il minimo ($\approx 0.7$).

    | Proprietà Periodica | Tendenza lungo il Periodo (Sinistra $\to$ Destra) | Tendenza lungo il Gruppo (Alto $\to$ Basso) |
    | :--- | :--- | :--- |
    | Raggio Atomico (Atomic Radius) | Diminuisce | Aumenta |
    | Prima Energia di Ionizzazione | Aumenta | Diminuisce |
    | Elettronegatività (Electronegativity) | Aumenta | Diminuisce |
    | Carattere Metallico (Metallic Character) | Diminuisce | Aumenta |`,
    keyBoxMd: md`Attenzione alle anomalie nelle tendenze dell'energia di ionizzazione tra il Gruppo 2 e 13 (ad es. da Be a B) e tra il Gruppo 15 e 16 (ad es. da N a O) causate dalla stabilità dei sottolivelli pieni e semipieni.`,
    notesMd: md`Per risolvere i quesiti di confronto in 2 minuti, fare riferimento al Fluoro (in alto a destra, massima elettronegatività) e al Francio (in basso a sinistra, minima elettronegatività / raggio massimo). Ricordare che i gas nobili generalmente deviano nelle scale di elettronegatività.`
  },
  {
    page: 54,
    slug: 'cents-slide-54-bonding-vsepr-hybridisation',
    unitSlug: 'chemistry',
    lessonSlug: 'chemical-bonding-geometry-and-stoichiometry',
    title: 'Legame Chimico, Geometrie VSEPR & Ibridazione degli Orbitali',
    subtitle: 'Legami ionici, covalenti e dativi, geometrie molecolari e stati di ibridazione del legame di valenza.',
    bodyMd: md`#### Tipi di Legame Chimico
    - **Legame Ionico (Ionic Bonding)**: Attrazione elettrostatica tra cationi e anioni completi ($\Delta\text{EN} > 1.7$).
    - **Legame Covalente (Covalent Bonding)**: Condivisione di coppie di elettroni tra non metalli ($\Delta\text{EN} < 1.7$). Polare vs apolare.
    - **Covalente Coordinato o Dativo (Coordinate Covalent)**: Entrambi gli elettroni di legame provengono da un singolo atomo donatore (ad es. $\text{H}_3\text{O}^+$).

    #### Teoria VSEPR & Geometria Molecolare
    - La teoria della repulsione delle coppie di elettroni del guscio di valenza minimizza la repulsione spaziale tra i domini elettronici.
    - **Lineare ($sp$)**: $180^\circ$ ($\text{BeCl}_2$).
    - **Trigonale Planare ($sp^2$)**: $120^\circ$ ($\text{BF}_3$).
    - **Tetraedrica ($sp^3$)**: $109.5^\circ$ ($\text{CH}_4$); Piramidale ($\text{NH}_3$, $\approx 107^\circ$); Angolare ($\text{H}_2\text{O}$, $\approx 104.5^\circ$).

    | Numero Sterico | Geometria delle Coppie Elettroniche | Angolo di Legame Ideale | Ibridazione |
    | :--- | :--- | :--- | :--- |
    | 2 | Lineare (Linear) | $180^\circ$ | $sp$ |
    | 3 | Trigonale Planare (Trigonal Planar) | $120^\circ$ | $sp^2$ |
    | 4 | Tetraedrica (Tetrahedral) | $109.5^\circ$ | $sp^3$ |
    | 5 | Bipiramidale Trigonale (Trigonal Bipyramidal) | $90^\circ, 120^\circ$ | $sp^3d$ |`,
    keyBoxMd: md`Le coppie solitarie (lone pairs) esercitano una forza repulsiva maggiore rispetto alle coppie di legame, comprimendo l'angolo di legame tra gli atomi legati (ad es. l'angolo dell'acqua di $104.5^\circ$ rispetto al metano di $109.5^\circ$).`,
    notesMd: md`Nel test CISIA, contare istantaneamente il numero sterico totale (legami sigma più coppie solitarie sull'atomo centrale) per determinare l'ibridazione: 2 = $sp$, 3 = $sp^2$, 4 = $sp^3$. Non contare i legami pigreco nel numero sterico.`
  },
  {
    page: 55,
    slug: 'cents-slide-55-polarity-intermolecular-forces',
    unitSlug: 'chemistry',
    lessonSlug: 'chemical-bonding-geometry-and-stoichiometry',
    title: 'Polarità Molecolare & Forze Intermolecolari',
    subtitle: 'Addizione vettoriale dei momenti dipolari di legame e interazioni secondarie che determinano i punti fisici di ebollizione e fusione.',
    bodyMd: md`#### Polarità Molecolare (Molecular Polarity)
    - Una molecola è polare se i momenti dipolari dei singoli legami non si annullano simmetricamente nello spazio tridimensionale.
    - **Esempi simmetrici apolari**: $\text{CO}_2$ (lineare), $\text{CCl}_4$ (tetraedrica).
    - **Esempi asimmetrici polari**: $\text{H}_2\text{O}$ (angolare), $\text{NH}_3$ (piramidale trigonale).

    #### Gerarchia delle Forze Intermolecolari (IMF)
    - **Legame a Idrogeno (Hydrogen Bonding)**: Interazione dipolo-dipolo particolarmente forte in cui $\text{H}$ è legato covalentemente a $\text{F}, \text{O}, \text{N}$ fortemente elettronegativi.
    - **Forze Dipolo-Dipolo**: Attrazione elettrostatica tra molecole polari permanenti.
    - **Forze di Dispersione di London**: Dipoli istantanei temporanei presenti in tutte le molecole; dominanti nelle specie apolari grandi.

    | Tipo di Forza | Forza Relativa | Condizione Chiave di Presenza |
    | :--- | :--- | :--- |
    | Ione-Dipolo (Ion-Dipole) | Molto Forte | Composti ionici sciolti in solventi polari |
    | Legame a Idrogeno (Hydrogen Bonding) | Forte | $\text{H}$ legato direttamente a $\text{F}$, $\text{O}$ o $\text{N}$ |
    | Dipolo-Dipolo (Dipole-Dipole) | Moderata | Tra molecole polari con dipolo netto |
    | Dispersione di London (London Dispersion) | Debole (cresce con la massa) | Presente in tutte le molecole; unica forza nelle specie apolari |`,
    keyBoxMd: md`Il punto di ebollizione è direttamente correlato alla forza totale delle interazioni intermolecolari. I composti capaci di formare legami a idrogeno presentano punti di ebollizione anomalmente alti rispetto al peso molecolare.`,
    notesMd: md`Quando si confrontano i punti di ebollizione di idruri di simile peso molecolare ($\text{HF}, \text{H}_2\text{O}, \text{NH}_3$ vs $\text{H}_2\text{S}, \text{PH}_3$), il legame a idrogeno spiega perché acqua e fluoruro di idrogeno bollano a temperature molto superiori rispetto agli omologhi più pesanti.`
  },
  {
    page: 56,
    slug: 'cents-slide-56-stoichiometry-limiting-reagents',
    unitSlug: 'chemistry',
    lessonSlug: 'chemical-bonding-geometry-and-stoichiometry',
    title: 'Moli, Formule Empiriche, Bilanciamento delle Reazioni & Resa',
    subtitle: 'Stechiometria quantitativa, calcoli in moli, reagenti limitanti e calcoli della resa percentuale.',
    bodyMd: md`#### Relazioni Stechiometriche Fondamentali
    - **Concetto di Mole (Mole Concept)**: Una mole contiene il numero di entità di Avogadro ($N_A = 6.022 \times 10^{23} \text{ mol}^{-1}$).
    - **Massa Molare ($M$)**: Massa per mole di sostanza ($\text{g/mol}$).
    - **Formula Empirica**: Il più semplice rapporto atomico intero; **Formula Molecolare**: $(\text{Formula Empirica})_n$.

    #### Bilanciamento delle Reazioni & Reagenti Limitanti
    - Bilanciare le equazioni conservando le specie atomiche su entrambi i lati.
    - **Reagente Limitante ($\text{LR}$)**: Il reagente che viene completamente consumato per primo, limitando la massa massima teorica di prodotto.
    - **Resa Percentuale (Percentage Yield)**: $\text{Resa (\%)} = \left(\frac{\text{Resa Effettiva}}{\text{Resa Teorica}}\right) \times 100\%$.

    | Fase di Calcolo | Procedura / Formula | Scopo |
    | :--- | :--- | :--- |
    | 1. Da Massa a Moli | $n = \frac{m}{M}$ | Convertire i grammi sperimentali in moli reagenti |
    | 2. Identificare LR | Confrontare $\frac{n_{\text{iniziale}}}{\text{coefficiente stechiometrico}}$ | Trovare il reagente con il rapporto stechiometrico minore |
    | 3. Massa del Prodotto | $m_{\text{prod}} = n_{\text{LR}} \times \text{Rapporto Stechiometrico} \times M_{\text{prod}}$ | Calcolare la massima resa teorica |`,
    keyBoxMd: md`Bilanciare sempre l'equazione chimica prima di eseguire qualsiasi calcolo sui rapporti in moli. Usare una stechiometria non bilanciata garantisce un calcolo errato all'esame.`,
    notesMd: md`In 2 minuti senza calcolatrice, stimare le masse molari usando pesi atomici interi ($\text{C}=12, \text{O}=16, \text{H}=1, \text{N}=14$). Verificare se i rapporti in moli dei reagenti corrispondono direttamente ai coefficienti per individuare subito il reagente limitante.`
  },
  {
    page: 57,
    slug: 'cents-slide-57-thermodynamics-equilibrium',
    unitSlug: 'chemistry',
    lessonSlug: 'thermodynamics-kinetics-equilibrium-and-solutions',
    title: 'Entalpia, Energia Libera di Gibbs, Cinetica & Equilibrio',
    subtitle: 'Spontaneità termochimica, velocità di reazione, energia di attivazione e spostamenti dell\'equilibrio dinamico di Le Chatelier.',
    bodyMd: md`#### Termodinamica Chimica (Chemical Thermodynamics)
    - **Entalpia ($\Delta H$)**: Calore assorbito ($\Delta H > 0$, endotermico) o rilasciato ($\Delta H < 0$, esotermico) a pressione costante.
    - **Energia Libera di Gibbs ($\Delta G$)**: Criterio di spontaneità a $T$ e $P$ costanti:
      $\Delta G = \Delta H - T\Delta S$
      - Spontanea se $\Delta G < 0$; Non spontanea se $\Delta G > 0$; all'equilibrio se $\Delta G = 0$.

    #### Cinetica ed Equilibrio
    - **Energia di Attivazione ($E_a$)**: Barriera energetica abbassata esclusivamente dai catalizzatori senza alterare la posizione dell'equilibrio.
    - **Costante di Equilibrio ($K_{eq}$)**: Per $aA + bB \rightleftharpoons cC + dD$:
      $K_{eq} = \frac{[C]^c[D]^d}{[A]^a[B]^b}$

    | Sollecitazione Applicata all'Equilibrio | Direzione dello Spostamento | Motivo |
    | :--- | :--- | :--- |
    | Aumento della Concentrazione dei Reagenti | Verso i Prodotti | Consuma l'eccesso della specie aggiunta |
    | Aumento della Temperatura (Endotermica) | Verso i Prodotti | Assorbe l'energia termica in eccesso |
    | Aumento di Pressione (Riduzione del Volume) | Verso il Minor Numero di Moli Gassose | Allevia il vincolo di pressione applicato |`,
    keyBoxMd: md`Un'entalpia negativa ($\Delta H < 0$) combinata con una variazione di entropia positiva ($\Delta S > 0$) garantisce la spontaneità ($\Delta G < 0$) a tutte le temperature assolute $T$.`,
    notesMd: md`Le domande d'esame CISIA verificano frequentemente il principio di Le Chatelier alterando pressione o temperatura. Ricordare: i catalizzatori modificano la velocità di reazione e abbassano $E_a$, ma non modificano mai il valore numerico di $K_{eq}$.`
  },
  {
    page: 58,
    slug: 'cents-slide-58-solutions-colligative-properties',
    unitSlug: 'chemistry',
    lessonSlug: 'thermodynamics-kinetics-equilibrium-and-solutions',
    title: 'Nomenclatura, Molarità, Diluizioni & Proprietà Colligative',
    subtitle: 'Convenzioni di denominazione inorganica, metriche di concentrazione delle soluzioni, calcoli di diluizione e proprietà di van \'t Hoff.',
    bodyMd: md`#### Concentrazione delle Soluzioni & Diluizione
    - **Molarità ($M$)**: Moli di soluto per litro di soluzione ($M = \frac{n}{V_{\text{soluz}}(\text{L})}$).
    - **Equazione di Diluizione**: $M_1V_1 = M_2V_2$ (Le moli di soluto rimangono costanti durante la diluizione).
    - **Percentuale in Massa**: $\left(\frac{m_{\text{soluto}}}{m_{\text{soluz totale}}}\right) \times 100\%$.

    #### Proprietà Colligative (Fattore di van 't Hoff $i$)
    - Proprietà che dipendono dal numero di particelle di soluto dissociate, non dalla loro identità chimica.
    - **Innalzamento Ebullioscopico (Boiling Point Elevation)**: $\Delta T_b = i \cdot K_b \cdot m$
    - **Abbassamento Crioscopico (Freezing Point Depression)**: $\Delta T_f = i \cdot K_f \cdot m$
    - **Pressione Osmotica (Osmotic Pressure)**: $\Pi = iMRT$

    | Parametro della Soluzione | Definizione / Formula | Applicazione Chiave |
    | :--- | :--- | :--- |
    | Molarità ($M$) | $\text{Moli di soluto} / \text{Litri di soluzione}$ | Calcoli stechiometrici standard in soluzione |
    | Diluizione | $M_1V_1 = M_2V_2$ | Preparazione di standard di lavoro diluiti da stock |
    | Fattore di van 't Hoff ($i$) | Numero di ioni dissociati per unità di formula | Essenziale per la matematica colligativa dei soluti ionici |`,
    keyBoxMd: md`Essere rigorosi con il fattore di van 't Hoff $i$: i non elettroliti come il glucosio hanno $i = 1$, il cloruro di sodio ($\text{NaCl}$) ha $i = 2$ e il cloruro di calcio ($\text{CaCl}_2$) ha $i = 3$.`,
    notesMd: md`Per problemi di diluizione rapidi al test, se il volume triplica ($3\times$), la concentrazione deve scendere a un terzo ($\frac{1}{3}$). Tenere traccia delle conversioni di unità tra $\text{mL}$ e $\text{L}$ istantaneamente.`
  },
  {
    page: 59,
    slug: 'cents-slide-59-acids-bases-buffers',
    unitSlug: 'chemistry',
    lessonSlug: 'acids-bases-ph-buffers-and-redox',
    title: 'Acidi, Basi, Scala di pH, Idrolisi Salina & Soluzioni Tampone',
    subtitle: 'Teorie di Brønsted-Lowry/Lewis, calcoli logaritmici del pH, regole di idrolisi e capacità tampone.',
    bodyMd: md`#### Definizioni Acido-Base & Scala di pH
    - **Brønsted-Lowry**: Gli acidi sono donatori di protoni ($\text{H}^+$); le basi sono accettori di protoni.
    - **Lewis**: Gli acidi sono accettori di coppie di elettroni; le basi sono donatrici di coppie di elettroni.
    - **Calcolo del pH**: $\text{pH} = -\log[\text{H}^+]$; $\text{pOH} = -\log[\text{OH}^-]$; $\text{pH} + \text{pOH} = 14$ a $25^\circ\text{C}$.

    #### Soluzioni Tampone & Idrolisi Salina (Buffers & Salt Hydrolysis)
    - **Sistemi Tampone (Buffer Systems)**: Composti da una coppia debole acido-base coniugata che resiste ai cambiamenti di pH a seguito di piccole aggiunte di acidi o basi forti.
    - **Equazione di Henderson-Hasselbalch**:
      $\text{pH} = \text{p}K_a + \log\left(\frac{[\text{A}^-]}{[\text{HA}]}\right)$

    | Tipo di Sale | Acido & Base di Partenza | pH della Soluzione a $25^\circ\text{C}$ |
    | :--- | :--- | :--- |
    | Acido Forte + Base Forte (ad es. $\text{NaCl}$) | Anione & catione neutri | $\text{pH} = 7$ (Neutro) |
    | Acido Forte + Base Debole (ad es. $\text{NH}_4\text{Cl}$) | Catione coniugato acido | $\text{pH} < 7$ (Idrolisi acida) |
    | Acido Debole + Base Forte (ad es. $\text{CH}_3\text{COONa}$) | Anione coniugato basico | $\text{pH} > 7$ (Idrolisi basica) |`,
    keyBoxMd: md`Un tampone mostra la massima capacità tampone e resistenza alle variazioni di pH quando le concentrazioni dell'acido debole e della sua base coniugata sono uguali ($[\text{HA}] = [\text{A}^-]$), rendendo $\text{pH} = \text{p}K_a$.`,
    notesMd: md`Per rapidi calcoli CISIA senza calcolatrice, ricordare che $[\text{H}^+] = 1 \times 10^{-5} \text{ M}$ corrisponde esattamente a $\text{pH} = 5$. Quando si aggiunge un acido forte all'acqua, determinare prima le moli e dividere per il volume totale.`
  },
  {
    page: 60,
    slug: 'cents-slide-60-redox-galvanic-electrolytic',
    unitSlug: 'chemistry',
    lessonSlug: 'acids-bases-ph-buffers-and-redox',
    title: 'Numeri di Ossidazione, Bilanciamento Redox & Celle Elettrochimiche',
    subtitle: 'Contabilità del trasferimento di elettroni, bilanciamento delle semireazioni e potenziali termodinamici di cella (Galvaniche vs Elettrolitiche).',
    bodyMd: md`#### Regole per il Numero di Ossidazione
    - Gli elementi liberi hanno stato di ossidazione $0$. L'idrogeno è solitamente $+1$; l'ossigeno è solitamente $-2$ (tranne nei perossidi dove vale $-1$).
    - La somma degli stati di ossidazione nei composti neutri è $0$; negli ioni poliatomici è pari alla carica ionica netta.

    #### Architettura delle Celle Elettrochimiche
    - **Cella Galvanica o Voltaica (Galvanic Cell)**: Reazione chimica spontanea ($\Delta G < 0$, $E^\circ_{\text{cell}} > 0$) che genera energia elettrica. L'ossidazione avviene all'anodo (elettrodo negativo); la riduzione al catodo (elettrodo positivo).
    - **Cella Elettrolitica (Electrolytic Cell)**: Reazione non spontanea ($\Delta G > 0$, $E^\circ_{\text{cell}} < 0$) guidata da una fonte di alimentazione DC esterna.

    | Caratteristica Elettrochimica | Cella Galvanica | Cella Elettrolitica |
    | :--- | :--- | :--- |
    | Spontaneità ($\Delta G$) | Spontanea ($\Delta G < 0$) | Non spontanea ($\Delta G > 0$) |
    | Potenziale Standard di Cella ($E^\circ_{\text{cell}}$) | Positivo ($> 0$) | Negativo ($< 0$) |
    | Polarità dell'Anodo | Negativa ($-$) | Positiva ($+$) |
    | Polarità del Catodo | Positiva ($+$) | Negativa ($-$) |`,
    keyBoxMd: md`L'ossidazione è sempre la perdita di elettroni (aumento del numero di ossidazione), mentre la riduzione è sempre l'acquisto di elettroni (diminuzione del numero di ossidazione). Ricordare la regola **OIL RIG** (Oxidation Is Loss, Reduction Is Gain).`,
    notesMd: md`All'esame CEnT-S, il potenziale di cella è $E^\circ_{\text{cell}} = E^\circ_{\text{catodo}} - E^\circ_{\text{anodo}}$. Se si ottiene un valore positivo, il processo galvanico è spontaneo così come scritto.`
  }
];
