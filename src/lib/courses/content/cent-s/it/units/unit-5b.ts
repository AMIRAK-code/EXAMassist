import { md, type Lesson } from '../../../../types';

export const bioLessonsItB: Lesson[] = [
    {
      slug: 'cell-division-dna-and-mendelian-inheritance',
      title: 'Mitosi, meiosi, espressione genica e genetica mendeliana',
      metaTitle: 'Mitosi, meiosi ed eredità mendeliana',
      summary: 'Analizza i punti di controllo del ciclo cellulare, mitosi e meiosi, replicazione del DNA, sintesi proteica e genetica mendeliana.',
      minutes: 18,
      objectives: [
        'Confrontare la divisione mitotica per la crescita somatica con la divisione meiotica per la formazione dei gameti e la diversità genetica.',
        'Descrivere la replicazione semiconservativa del DNA, la trascrizione (transcription), la traduzione (translation) e il codice genetico.',
        'Risolvere problemi di ereditarietà mendeliana monoibrida (monohybrid), diibrida (dihybrid) e legata al sesso (sex-linked) e calcoli di probabilità sui pedigree.'
      ],
      teachMd: md`
### Il ciclo cellulare, la mitosi e la meiosi

Il ciclo cellulare eucariotico comprende l'interfase (*interphase*: fasi $\text{G}_1$, $\text{S}$ e $\text{G}_2$) e la fase M (mitosi o meiosi). L'interfase comporta l'accrescimento cellulare e la replicazione del DNA durante la fase di sintesi ($\text{S}$). I punti di controllo (*checkpoints*) in $\text{G}_1$, $\text{G}_2$ e M verificano l'integrità del DNA e il corretto attacco del fuso mitotico.

La mitosi (*mitosis*) produce due cellule somatiche diploidi ($2n$) geneticamente identiche attraverso quattro stadi sequenziali:
1. Profase (*prophase*): la cromatina si condensa in cromatidi fratelli (*sister chromatids*); si assemblano le fibre del fuso mitotico.
2. Metafase (*metaphase*): i cromosomi si allineano lungo la piastra metafasica (equatore cellulare).
3. Anafase (*anaphase*): i cromatidi fratelli si separano, tirati verso i poli opposti dalle fibre del fuso.
4. Telofase e citodieresi (*telophase and cytokinesis*): gli involucri nucleari si riformano attorno ai due corredi figli e il citoplasma si divide.

La meiosi (*meiosis*) produce quattro gameti aploidi ($n$) geneticamente distinti a partire da una cellula germinale diploide, attraverso due divisioni successive ($\text{Meiosi I}$ e $\text{Meiosi II}$). La meiosi I è riduzionale: i cromosomi omologhi si appaiano durante la sinapsi, scambiano materiale mediante *crossing-over* (ricombinazione) a livello dei chiasmi e si separano durante l'anafase I. La meiosi II è equazionale e separa i cromatidi fratelli in modo analogo alla mitosi. L'assortimento indipendente (*independent assortment*) durante la metafase I e il *crossing-over* generano un'enorme variabilità genetica.

| Caratteristica | Mitosi | Meiosi |
| :--- | :--- | :--- |
| Scopo | Crescita, riparazione tissutale, riproduzione asessuata | Formazione dei gameti per la riproduzione sessuata |
| Cellula di partenza | Diploide ($2n$) | Diploide ($2n$) |
| Cellule figlie | 2 cellule diploidi ($2n$) identiche | 4 cellule aploidi ($n$) geneticamente uniche |
| Crossing-over | Assente | Presente (profase I) |

### Genetica molecolare: replicazione del DNA ed espressione genica

L'informazione genetica è conservata nel DNA a doppio filamento disposto in filamenti antiparalleli ($5'\text{ a }3'$ e $3'\text{ a }5'$). La replicazione del DNA è semiconservativa (*semi-conservative*): la DNA polimerasi sintetizza un nuovo filamento complementare utilizzando ciascun filamento originario come stampo, aggiungendo deossiribonucleotidi in direzione $5'\text{ a }3'$. Il filamento guida (*leading strand*) viene sintetizzato in modo continuo, mentre il filamento in ritardo (*lagging strand*) viene sintetizzato in modo discontinuo in brevi segmenti detti frammenti di Okazaki (*Okazaki fragments*).

Il dogma centrale (*central dogma*) della biologia molecolare stabilisce il flusso dell'informazione genetica: $\text{DNA} \rightarrow \text{RNA} \rightarrow \text{Proteina}$.
- Trascrizione (*transcription*): la RNA polimerasi sintetizza una copia di RNA messaggero (mRNA) a singolo filamento a partire da un filamento stampo di DNA nel nucleo.
- Traduzione (*translation*): i ribosomi traducono il trascritto di mRNA in una catena polipeptidica utilizzando molecole di RNA di trasferimento (tRNA) che trasportano specifici amminoacidi corrispondenti ai codoni (triplette di nucleotidi) dell'mRNA.

### Genetica mendeliana e modelli di ereditarietà

I principi di Gregor Mendel governano l'ereditarietà dei caratteri monogenici:
1. Legge della segregazione (*Law of Segregation*): gli alleli segregano durante la formazione dei gameti in modo che ciascun gamete riceva un solo allele per ogni gene.
2. Legge dell'assortimento indipendente (*Law of Independent Assortment*): i geni per caratteri diversi si assortiscono indipendentemente l'uno dall'altro durante la formazione dei gameti, purché risiedano su cromosomi diversi o siano molto distanti sullo stesso cromosoma.

Gli incroci genetici si analizzano con i quadrati di Punnett e le regole della probabilità (regola del prodotto per eventi indipendenti e regola della somma per eventi mutualmente esclusivi). L'ereditarietà non mendeliana include la dominanza incompleta (*incomplete dominance*, fenotipo eterozigote intermedio), la codominanza (*codominance*, entrambi gli alleli espressi in uguale misura, es. gruppo sanguigno $\text{AB}$), l'ereditarietà poligenica e i caratteri legati al sesso (*sex-linked traits*, geni localizzati sul cromosoma X con modelli di trasmissione incrociata o *criss-cross*).
      `,
      examples: [
        {
          id: 'example-dihybrid-cross',
          title: 'Calcolo dei rapporti fenotipici nella progenie di un incrocio diibrido',
          problemMd: md`Nelle piante di pisello, il colore giallo del seme ($Y$) è dominante sul verde ($y$) e la forma liscia del seme ($R$) è dominante sulla rugosa ($r$). Incrociando due piante eterozigoti per entrambi i caratteri ($YyRr \times YyRr$), quale frazione della progenie ci si aspetta presenti entrambi i fenotipi dominanti (seme giallo e liscio)?`,
          steps: [
            md`Analizzare separatamente i due incroci monoibridi indipendenti: per il colore del seme, $Yy \times Yy$ produce $\frac{3}{4}$ gialli e $\frac{1}{4}$ verdi.`,
            md`Per la forma del seme, $Rr \times Rr$ produce $\frac{3}{4}$ lisci e $\frac{1}{4}$ rugosi.`,
            md`Applicare la regola del prodotto per caratteri mendeliani indipendenti: la probabilità di presentare entrambi i fenotipi dominanti è $\frac{3}{4} \times \frac{3}{4}$.`,
            md`Calcolare la frazione finale: $\frac{9}{16}$.`
          ],
          answerMd: md`La frazione attesa è $\frac{9}{16}$ (corrispondente al classico rapporto fenotipico diibrido $9:3:3:1$). Un errore frequente consiste nel sommare le probabilità anziché moltiplicarle per eventi congiunti indipendenti.`
        },
        {
          id: 'example-sex-linked',
          title: 'Analisi di un albero genealogico con carattere recessivo legato al cromosoma X',
          problemMd: md`Il daltonismo rosso-verde è un carattere recessivo legato al cromosoma X (*X-linked recessive*). Un uomo daltonico sposa una donna omozigote con visione normale. Qual è la probabilità che il loro figlio maschio sia daltonico? E quale per la loro figlia femmina?`,
          steps: [
            md`Assegnare i genotipi: il padre è $X^b Y$ e la madre è $X^B X^B$.`,
            md`Determinare i gameti prodotti dai genitori: il padre produce $X^b$ e $Y$; la madre produce soltanto $X^B$.`,
            md`Valutare i figli maschi: ricevono il loro unico cromosoma X dalla madre ($X^B$) e il cromosoma Y dal padre ($Y$), risultando $X^B Y$ (visione normale, $0\%$ daltonici).`,
            md`Valutare le figlie femmine: ricevono $X^B$ dalla madre e $X^b$ dal padre, risultando $X^B X^b$ (portatrici sane con visione normale, $0\%$ daltoniche).`
          ],
          answerMd: md`La probabilità di avere un figlio maschio daltonico è $0\%$, così come per una figlia femmina ($0\%$, sebbene le figlie saranno portatrici sane). Un errore comune è pensare che i figli maschi ereditino il cromosoma X dal padre anziché dalla madre.`
        }
      ],
      traps: [
        {
          title: 'Confondere il corredo aploide e diploide dopo la meiosi I',
          md: md`La meiosi I riduce il numero di cromosomi da diploide ($2n$) ad aploide ($n$). Ricorda che i cromatidi fratelli restano uniti fino all'anafase II: pertanto, dopo la meiosi I le cellule sono aploidi ma contengono ancora cromosomi duplicati (dicromatidici).`
        },
        {
          title: 'Applicare l\'assortimento indipendente a geni associati (linked)',
          md: md`I geni situati vicini sullo stesso cromosoma (geni associati o *linked genes*) non si assortiscono in modo indipendente, a meno che la ricombinazione omologa (*crossing-over*) non li separi.`
        }
      ],
      check: [
        {
          id: 'check-gen-1',
          title: 'Differenza negli eventi tra mitosi e meiosi I',
          topic: 'Divisione cellulare',
          stemMd: md`Quale dei seguenti eventi cellulari si verifica durante la meiosi I ma NON durante la mitosi?`,
          options: [
            { id: 'A', text: 'Allineamento dei cromosomi alla piastra metafasica', note: 'Sia la mitosi sia la meiosi allineano i cromosomi lungo la piastra metafasica durante la metafase.' },
            { id: 'B', text: 'Condensazione della cromatina in cromatidi fratelli visibili', note: 'La condensazione della cromatina avviene all\'inizio di entrambe le divisioni, mitotica e meiotica.' },
            { id: 'C', text: 'Appaiamento dei cromosomi omologhi e crossing-over', note: '' },
            { id: 'D', text: 'Separazione dei cromatidi fratelli verso i poli opposti', note: 'I cromatidi fratelli si separano durante l\'anafase mitotica e durante l\'anafase II meiotica.' },
            { id: 'E', text: 'Dissoluzione dell\'involucro nucleare', note: 'La disgregazione dell\'involucro nucleare si verifica nella profase sia della mitosi sia della meiosi.' }
          ],
          answer: 'C',
          workingMd: md`Durante la profase I della meiosi, i cromosomi omologhi vanno incontro a sinapsi (appaiamento) e *crossing-over* (scambio di materiale genetico tra cromatidi non fratelli), un evento che non avviene mai nella mitosi.`,
          lesson: 'L\'appaiamento degli omologhi e il crossing-over sono tratti distintivi esclusivi della profase I meiotica.'
        },
        {
          id: 'check-gen-2',
          title: 'Flusso dell\'informazione nel dogma centrale',
          topic: 'Genetica molecolare',
          stemMd: md`Secondo il dogma centrale della biologia molecolare, qual è la sequenza del trasferimento dell'informazione nelle cellule?`,
          options: [
            { id: 'A', text: 'Proteina -> RNA -> DNA', note: 'La trascrizione inversa avviene nei retrovirus, ma il dogma centrale standard procede nella direzione opposta.' },
            { id: 'B', text: 'RNA -> Proteina -> DNA', note: 'Nella trascrizione cellulare standard l\'informazione non fluisce dall\'RNA indietro verso il DNA.' },
            { id: 'C', text: 'DNA -> Proteina -> RNA', note: 'Le proteine vengono sintetizzate a valle dell\'RNA mediante traduzione, non a monte dell\'RNA.' },
            { id: 'D', text: 'DNA -> RNA -> Proteina', note: '' },
            { id: 'E', text: 'RNA -> DNA -> Proteina', note: 'Nella trascrizione standard il DNA funge da stampo primario trascritto in RNA, e non viceversa.' }
          ],
          answer: 'D',
          workingMd: md`Il dogma centrale stabilisce che l'informazione genetica custodita nel DNA viene trascritta in RNA messaggero, che viene successivamente tradotto in catene polipeptidiche funzionali (proteine).`,
          lesson: 'Il dogma centrale descrive il flusso dell\'informazione genetica dal DNA all\'RNA fino alla proteina.'
        },
        {
          id: 'check-gen-3',
          title: 'Probabilità nell\'incrocio monoibrido',
          topic: 'Ereditarietà mendeliana',
          stemMd: md`In un incrocio monoibrido tra due individui eterozigoti per un carattere dominante-recessivo ($Aa \times Aa$), qual è il rapporto fenotipico atteso nella progenie?`,
          options: [
            { id: 'A', text: '1 dominante : 1 recessivo', note: md`Un rapporto $1:1$ si ottiene in un reincrocio di prova (*testcross*, $Aa \times aa$), non tra due eterozigoti.` },
            { id: 'B', text: '3 dominanti : 1 recessivo', note: '' },
            { id: 'C', text: '9 dominante-dominante : 3 dominante-recessivo : 3 recessivo-dominante : 1 recessivo-recessivo', note: md`Il rapporto $9:3:3:1$ descrive un incrocio diibrido ($YyRr \times YyRr$), non un incrocio monoibrido.` },
            { id: 'D', text: '1 dominante : 2 intermedi : 1 recessivo', note: 'Un rapporto fenotipico 1:2:1 si osserva nel caso di dominanza incompleta.' },
            { id: 'E', text: 'Tutti dominanti', note: 'Un incrocio tra due eterozigoti produce il 25% di progenie omozigote recessiva.' }
          ],
          answer: 'B',
          workingMd: md`Un incrocio monoibrido $Aa \times Aa$ genera i genotipi $1\ AA$, $2\ Aa$ e $1\ aa$. Poiché $A$ è completamente dominante, sia $AA$ sia $Aa$ manifestano il fenotipo dominante, dando luogo a un rapporto fenotipico $3:1$.`,
          lesson: 'Un incrocio monoibrido tra eterozigoti produce un rapporto fenotipico 3:1 e un rapporto genotipico 1:2:1.'
        }
      ],
      takeaways: [
        'La mitosi produce due cellule diploidi identiche; la meiosi produce quattro cellule aploidi uniche.',
        'Il crossing-over durante la profase I meiotica genera ricombinazione genetica e variabilità.',
        'La replicazione del DNA è semiconservativa e costruisce i filamenti in direzione da 5 primo a 3 primo.',
        'La segregazione mendeliana e l\'assortimento indipendente governano l\'ereditarietà monoibrida e diibrida.'
      ],
      flashcards: [
        {
          front: md`Qual è la differenza chiave tra l'anafase della mitosi e l'anafase I della meiosi?`,
          back: md`L'anafase mitotica separa i cromatidi fratelli; l'anafase I della meiosi separa coppie integre di cromosomi omologhi.`
        },
        {
          front: md`Che cos'è la replicazione semiconservativa del DNA?`,
          back: md`Ciascuna nuova molecola di DNA sintetizzata è composta da un filamento stampo originario e da un nuovo filamento complementare sintetizzato ex novo.`
        },
        {
          front: md`Enuncia la legge di Mendel dell'assortimento indipendente.`,
          back: md`Gli alleli di due o più geni diversi si assortiscono indipendentemente l'uno dall'altro durante la formazione dei gameti, purché non siano associati sullo stesso cromosoma.`
        },
        {
          front: md`Qual è il rapporto fenotipico atteso da un incrocio diibrido tra due doppi eterozigoti ($YyRr \times YyRr$)?`,
          back: md`9 : 3 : 3 : 1 (entrambi dominanti : uno dominante e uno recessivo : l'altro dominante e l'altro recessivo : entrambi recessivi).`
        },
        {
          front: md`Perché le malattie recessive legate al cromosoma X si esprimono più frequentemente nei maschi umani?`,
          back: md`I maschi possiedono un solo cromosoma X ($XY$), quindi un singolo allele recessivo su quel cromosoma X si esprime pienamente senza un allele normale che lo mascheri.`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-division-genetics' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'plant-biology-ecosystems-and-nutrient-cycles',
      title: 'Struttura delle piante, reti trofiche e cicli dei nutrienti',
      metaTitle: 'Piante, reti trofiche e cicli biogeochimici',
      summary: 'Esamina l\'anatomia delle piante vascolari, la traspirazione, i livelli trofici, le piramidi energetiche e i cicli biogeochimici.',
      minutes: 18,
      objectives: [
        'Descrivere l\'anatomia di radice, fusto e foglia, compresi i meccanismi di trasporto dello xilema (xylem) e del floema (phloem).',
        'Analizzare le piramidi trofiche ecologiche, l\'efficienza di trasferimento energetico e le interazioni interspecifiche.',
        'Tracciare i cicli biogeochimici di carbonio, azoto e acqua insieme alle alterazioni antropiche.'
      ],
      teachMd: md`
### Anatomia vegetale, tessuti e trasporto

Le piante vascolari (tracheofite) possiedono tessuti specializzati organizzati in apparato radicale e sistema aereo (fusto e foglie), adattati alla sopravvivenza terrestre. I tessuti vegetali si suddividono in tre principali sistemi tissutali:
1. Tessuto tegumentale (*dermal tissue*): epidermide rivestita da una cuticola cerosa che previene il disseccamento, perforata da stomi regolati da cellule di guardia per gli scambi gassosi.
2. Tessuto fondamentale (*ground tissue*): parenchima (metabolismo e riserva), collenchima (sostegno meccanico flessibile) e sclerenchima (sostegno strutturale rigido con spesse pareti cellulari secondarie).
3. Tessuto vascolare (*vascular tissue*): lo xilema (*xylem*) trasporta acqua e ioni minerali disciolti in modo unidirezionale dalle radici alle foglie grazie alla spinta traspiratoria (*transpirational pull*), alla coesione e alla pressione radicale. Il floema (*phloem*) trasporta zuccheri organici in modo bidirezionale dalla sorgente (*source*) al pozzo (*sink*) tramite il meccanismo di flusso a pressione.

| Tessuto vascolare | Sostanze trasportate | Direzione del flusso | Meccanismo motore |
| :--- | :--- | :--- | :--- |
| Xilema (*Xylem*) | Acqua e ioni minerali | Unidirezionale verso l'alto | Spinta traspiratoria e pressione radicale |
| Floema (*Phloem*) | Zuccheri e assimilati organici | Bidirezionale (da *source* a *sink*) | Flusso a pressione (gradienti osmotici) |

### Ecosistemi, reti trofiche e flusso di energia

L'ecologia studia le relazioni tra gli organismi e il loro ambiente fisico. All'interno delle comunità biologiche, gli organismi occupano specifici livelli trofici (*trophic levels*):
- Produttori (*producers*, autotrofi): piante e alghe fotosintetiche che catturano l'energia solare per fissare il carbonio inorganico in molecole organiche.
- Consumatori primari (*primary consumers*, erbivori): animali che si nutrono direttamente dei produttori.
- Consumatori secondari e terziari (carnivori): predatori che si nutrono di consumatori primari e secondari.
- Decompositori (*decomposers*, detritivori): funghi e batteri che riciclano scarti organici e materia morta in nutrienti inorganici.

Il flusso di energia negli ecosistemi obbedisce alle leggi della termodinamica. Solo circa il $10\%$ dell'energia viene trasferito da un livello trofico al successivo (la regola del $10\%$ dell'efficienza ecologica), mentre il restante $90\%$ viene dissipato soprattutto come calore metabolico e respirazione cellulare. Questa dispersione energetica spiega perché le catene alimentari superano raramente i quattro o cinque livelli trofici e perché le piramidi di biomassa sono tipicamente dritte.

Le interazioni interspecifiche modellano la struttura della comunità: competizione ($\text{-}/\text{-}$), predazione e parassitismo ($\text{+}/\text{-}$), mutualismo ($\text{+}/\text{+}$, ad es. funghi micorrizici e radici vegetali) e commensalismo ($\text{+}/0$).

### Cicli biogeochimici

I nutrienti circolano tra i compartimenti biotici e abiotici della biosfera nei cicli biogeochimici:
- Ciclo del carbonio: il carbonio circola tramite fotosintesi, respirazione cellulare, combustione e dissoluzione oceanica. La $\text{CO}_2$ agisce come gas serra regolando le temperature globali.
- Ciclo dell'azoto: sebbene l'azoto gassoso ($\text{N}_2$) costituisca il $78\%$ dell'atmosfera, le piante non possono assorbirlo direttamente. I batteri azotofissatori convertono $\text{N}_2$ in ammoniaca ($\text{NH}_3$), i batteri nitrificanti ossidano l'ammoniaca in nitriti e nitrati ($\text{NO}_3^-$) utilizzabili dalle piante, e i batteri denitrificanti restituiscono $\text{N}_2$ all'atmosfera.
- Ciclo dell'acqua: alimentato da evaporazione solare, traspirazione, condensazione, precipitazione e ruscellamento (*runoff*).
      `,
      examples: [
        {
          id: 'example-trophic-efficiency',
          title: 'Calcolo del trasferimento energetico tra livelli trofici',
          problemMd: md`Il livello dei produttori di un ecosistema genera $10.000\ \text{kcal}$ di energia chimica fissata. Assumendo un'efficienza di trasferimento ecologico standard del $10\%$, quanta energia è disponibile per i consumatori secondari (carnivori)?`,
          steps: [
            md`Individuare l'energia dei produttori primari: $10.000\ \text{kcal}$.`,
            md`Calcolare l'energia disponibile per i consumatori primari (erbivori) con un'efficienza del $10\%$: $10.000 \times 0{,}10 = 1.000\ \text{kcal}$.`,
            md`Calcolare l'energia disponibile per i consumatori secondari (carnivori che si nutrono di erbivori) dopo un secondo passaggio al $10\%$: $1.000 \times 0{,}10 = 100\ \text{kcal}$.`,
            md`Concludere che i consumatori secondari ricevono $100\ \text{kcal}$.`
          ],
          answerMd: md`L'energia disponibile per i consumatori secondari è $100\ \text{kcal}$. Un errore comune è applicare l'efficienza del $10\%$ una sola volta dai produttori ai consumatori secondari anziché attraverso due passaggi trofici successivi.`
        },
        {
          id: 'example-xylem-transport',
          title: 'Analisi dei meccanismi della spinta traspiratoria',
          problemMd: md`Quale forza fisica è principalmente responsabile del richiamo verso l'alto delle colonne d'acqua contro la gravità nello xilema degli alberi ad alto fusto?`,
          steps: [
            'Valutare le forze possibili: la sola pressione radicale non riesce a spingere l\'acqua oltre pochi metri di altezza.',
            'Esaminare l\'evaporazione fogliare: l\'acqua che evapora dalle pareti cellulari del mesofillo genera una pressione negativa (tensione).',
            'Considerare le proprietà dell\'acqua: la coesione tra molecole d\'acqua tramite legami a idrogeno mantiene una colonna liquida continua e ininterrotta.',
            'Concludere che la spinta traspiratoria (teoria della coesione-tensione, cohesion-tension theory) guida il trasporto idrico ascendente.'
          ],
          answerMd: md`La spinta traspiratoria basata sulla teoria della coesione-tensione guida il trasporto dell'acqua. Un errore frequente è immaginare lo xilema come una pompa meccanica che spinge l'acqua dal basso.`
        }
      ],
      traps: [
        {
          title: 'Confondere la direzione di trasporto in xilema e floema',
          md: md`Ricorda che il trasporto nello xilema è strettamente unidirezionale (dalle radici alle foglie), mentre il trasporto nel floema è multidirezionale e procede dai tessuti sorgente (*source*, foglie) ai tessuti pozzo (*sink*, radici e frutti).`
        },
        {
          title: 'Fraintendere i protagonisti della fissazione dell\'azoto',
          md: md`Le piante non possono fissare direttamente l'azoto atmosferico ($\text{N}_2$); dipendono interamente da batteri azotofissatori simbiotici ospitati nei noduli radicali o da microrganismi liberi del suolo.`
        }
      ],
      check: [
        {
          id: 'check-plant-1',
          title: 'Distinzione funzionale dei tessuti vascolari',
          topic: 'Biologia vegetale',
          stemMd: md`Quale tessuto vegetale è responsabile del trasporto di acqua e ioni minerali disciolti verso l'alto dalle radici alle foglie?`,
          options: [
            { id: 'A', text: 'Floema', note: 'Il floema trasporta zuccheri organici e assimilati fotosintetici in modo bidirezionale.' },
            { id: 'B', text: 'Xilema', note: '' },
            { id: 'C', text: 'Parenchima corticale', note: 'Il parenchima corticale svolge funzioni metaboliche e di riserva nel tessuto fondamentale, non trasporto vascolare a lunga distanza.' },
            { id: 'D', text: 'Collenchima', note: 'Il collenchima fornisce sostegno meccanico flessibile ai fusti e alle foglie in crescita.' },
            { id: 'E', text: 'Cambio meristematico', note: 'Il cambio meristematico è responsabile dell\'accrescimento secondario laterale, non del trasporto idrico.' }
          ],
          answer: 'B',
          workingMd: md`Lo xilema è il tessuto vascolare specializzato delle piante che conduce acqua e nutrienti minerali disciolti in modo unidirezionale dall'apparato radicale ai germogli aerei e alle foglie, spinto dalla traspirazione.`,
          lesson: 'Lo xilema trasporta acqua verso l\'alto dalle radici, mentre il floema trasporta zuccheri in modo bidirezionale.'
        },
        {
          id: 'check-plant-2',
          title: 'Regola della piramide energetica ecologica',
          topic: 'Ecosistemi',
          stemMd: md`Approssimativamente quale percentuale di energia viene tipicamente trasferita da un livello trofico al livello trofico superiore successivo in un ecosistema?`,
          options: [
            { id: 'A', text: '1%', note: 'L\'1% è più vicino all\'efficienza della produzione primaria netta rispetto alla radiazione solare, non al trasferimento trofico.' },
            { id: 'B', text: '10%', note: '' },
            { id: 'C', text: '50%', note: 'Il 50% è molto superiore al reale: respirazione e dissipazione di calore metabolico consumano circa il 90% dell\'energia a ogni livello.' },
            { id: 'D', text: '90%', note: 'Il 90% è la frazione di energia persa a ciascuna transizione trofica, non la quota trasferita.' },
            { id: 'E', text: '100%', note: 'Un trasferimento del 100% violerebbe le leggi della termodinamica a causa dell\'inevitabile dissipazione termica metabolica.' }
          ],
          answer: 'B',
          workingMd: md`L'efficienza ecologica indica che circa il $10\%$ dell'energia immagazzinata a un livello trofico viene convertito in biomassa al livello successivo, mentre il $90\%$ viene disperso sotto forma di calore e lavoro metabolico.`,
          lesson: 'La regola del 10% dell\'efficienza ecologica governa il trasferimento di energia tra livelli trofici successivi.'
        },
        {
          id: 'check-plant-3',
          title: 'Conversione nel ciclo dell\'azoto',
          topic: 'Cicli biogeochimici',
          stemMd: md`Quale processo biologico converte l'azoto gassoso atmosferico ($\text{N}_2$) in ammoniaca ($\text{NH}_3$) utilizzabile dagli organismi viventi?`,
          options: [
            { id: 'A', text: 'Denitrificazione', note: 'La denitrificazione riconverte i nitrati del suolo in azoto gassoso atmosferico, impoverendo l\'azoto disponibile nel terreno.' },
            { id: 'B', text: 'Nitrificazione', note: 'La nitrificazione converte l\'ammoniaca del suolo in nitriti e nitrati, non l\'N2 atmosferico in ammoniaca.' },
            { id: 'C', text: 'Fissazione dell\'azoto', note: '' },
            { id: 'D', text: 'Ammonificazione', note: 'L\'ammonificazione degrada i composti azotati organici della materia morta in ammoniaca, senza fissare l\'N2 atmosferico.' },
            { id: 'E', text: 'Traspirazione', note: 'La traspirazione è la perdita di vapore acqueo per evaporazione attraverso le foglie delle piante.' }
          ],
          answer: 'C',
          workingMd: md`La fissazione dell'azoto (*nitrogen fixation*) è svolta da batteri diazotrofi specializzati (come *Rhizobium* nei noduli radicali delle leguminose) che scindono il triplo legame dell'$\text{N}_2$ atmosferico per produrre ammoniaca ($\text{NH}_3$).`,
          lesson: 'La fissazione dell\'azoto converte l\'N2 atmosferico non reattivo in ammoniaca grazie a specifici enzimi microbici.'
        }
      ],
      takeaways: [
        'Lo xilema trasporta acqua verso l\'alto; il floema trasporta zuccheri in modo bidirezionale.',
        'Il trasferimento di energia ecologica segue la regola del 10% a causa delle perdite di calore metabolico.',
        'Le interazioni interspecifiche comprendono mutualismo, competizione, predazione e parassitismo.',
        'I cicli biogeochimici fanno circolare carbonio, azoto e acqua tra serbatoi biotici e abiotici.'
      ],
      flashcards: [
        {
          front: md`Che cos'è la teoria della coesione-tensione nella biologia vegetale?`,
          back: md`Il meccanismo di trasporto idrico nello xilema in cui l'evaporazione dalle foglie genera una tensione che tira colonne d'acqua continue verso l'alto grazie alla coesione dei legami a idrogeno.`
        },
        {
          front: md`Perché le catene alimentari sono generalmente limitate a quattro o cinque livelli trofici?`,
          back: md`L'efficienza di trasferimento energetico del 10% fa sì che oltre pochi livelli non rimanga energia sufficiente a sostenere predatori di ordine superiore.`
        },
        {
          front: md`Quale ruolo svolgono i batteri Rhizobium nel ciclo dell'azoto?`,
          back: md`Fissano l'azoto gassoso atmosferico trasformandolo in ammoniaca all'interno dei noduli radicali delle piante leguminose.`
        },
        {
          front: md`Qual è la differenza tra parassitismo e mutualismo?`,
          back: md`Il parassitismo avvantaggia una specie danneggiando l'altra ($\text{+}/\text{-}$); il mutualismo reca beneficio a entrambe le specie interagenti ($\text{+}/\text{+}$).`
        },
        {
          front: md`Che cosa guida il movimento degli zuccheri nel floema delle piante?`,
          back: md`I gradienti di pressione osmotica generati dal caricamento attivo degli zuccheri nei tessuti sorgente (*source*) e dallo scaricamento nei tessuti pozzo (*sink*).`
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-biology', skill: 'cents-bio-plants-ecology' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    }
];
