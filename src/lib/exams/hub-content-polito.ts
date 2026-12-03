import type { HubContent } from './hub-content';
import { POLITO_CALLS_PAGE, POLITO_TEST_PAGE } from './official-links';

const announcement = 'https://www.polito.it/ateneo/comunicazione-e-ufficio-stampa/poliflash/al-via-i-test-tolc-una-nuova-modalita-di-accesso-a';
const admissionsIt = 'https://www.polito.it/didattica/iscriversi-studiare-laurearsi/iscrizione/corsi-di-laurea/test-di-ammissione';
const callsIt = 'https://www.polito.it/didattica/iscriversi-studiare-laurearsi/iscrizione/corsi-di-laurea/bandi-regolamenti-e-graduatorie';
const checkedOn = '2026-12-03';
const publisher = 'Politecnico di Torino';

export const politoIt: HubContent = {
  headline: 'Test di ammissione Politecnico di Torino 2027/28: TOLC e CEnT-S',
  metaTitle: 'Test PoliTo 2027/28: TOLC-I e CEnT-S',
  metaDescription: 'Quale test preparare per Ingegneria al PoliTo nel 2027/28? Trova le prove accettate in presenza, il bando ufficiale e gli esercizi per TOLC-I e CEnT-S.',
  leadMd: `Per entrare a **Ingegneria nel 2027/28**, i candidati nazionali possono sostenere il **TOLC-I**. Per quelli internazionali il Politecnico indica il **CEnT-S** e riconosce anche il SAT. Le prime sessioni TOLC-I si sono già svolte a Torino. [Leggi la comunicazione del Politecnico](${announcement}).`,
  status: {
    heading: 'Dove sostenere il test e quando consultare il bando',
    checkedOn,
    bodyMd: `Per i test CISIA scegli una sessione **TOLC@UNI** o **CEnT@UNI**, a Torino o in un altro ateneo aderente. Il PoliTo accetta solo prove in presenza. [Consulta le modalità di ammissione](${admissionsIt}).

Al 3 dicembre il [bando di selezione 2027/28](${callsIt}) è ancora in preparazione. Consulta il bando del tuo corso per soglie, scadenze e criteri di graduatoria. Per Architettura verifica le indicazioni specifiche del corso.`,
  },
  routes: {
    heading: 'Scegli gli esercizi per il tuo test',
    bodyMd: `- **TOLC-I.** Inizia dai [quesiti con soluzioni](/it/exams/cisia-tolc#tolc-i-samples), poi [esercitati per il TOLC-I](/it/practice/tolc-i) su matematica, logica, scienze e comprensione verbale.
- **CEnT-S.** Prova gli [esempi commentati](/it/exams/cisia-cent-s#cent-s-hub-samples), poi passa alle [esercitazioni CEnT-S](/it/practice/cent-s) in inglese. Per ripassare un argomento usa il [corso gratuito](/it/courses/cent-s) o le [slide](/it/courses/cent-s/slides).
- **SAT.** Se presenti il SAT come candidato internazionale, consulta il bando del corso e la [guida al Digital SAT](/it/exams/digital-sat).`,
  },
  detailsNote: {
    title: 'Archivio TIL-I e TIL-A per il 2026/27',
    bodyMd: `Le tabelle e le simulazioni che seguono riprendono i test del ciclo precedente. Per consultare le regole originali, apri la sezione 2026/27 nell’[archivio dei bandi](${callsIt}).`,
  },
  updatedOn: checkedOn,
  sources: [
    { label: 'Avvio dei test per Ingegneria, 25 novembre 2026', url: announcement, publisher },
    { label: 'Test di ammissione', url: admissionsIt, publisher },
    { label: 'Bandi, regolamenti e graduatorie', url: callsIt, publisher },
  ],
};

export const polito: HubContent = {
  headline: 'Politecnico di Torino admission tests for 2027/28: TOLC-I and CEnT-S',
  metaTitle: 'PoliTo admission tests 2027/28: TOLC-I and CEnT-S',
  metaDescription: 'Find the in-person test for Engineering at Politecnico di Torino, check the 2027/28 call and practise with worked TOLC-I or CEnT-S questions.',
  leadMd: `For **Engineering admission in 2027/28**, national applicants can take the **TOLC-I**. PoliTo names the **CEnT-S** for international applicants and also recognises the SAT for them. The first TOLC-I sessions have taken place in Turin. [Read PoliTo’s announcement](${announcement}).`,
  status: {
    heading: 'Where to sit the test and when to check the call',
    checkedOn,
    bodyMd: `For CISIA tests, book an **in-person TOLC@UNI or CEnT@UNI** session in Turin or at another participating university. See [PoliTo’s admission test page](${POLITO_TEST_PAGE}).

As of 3 December, PoliTo is still preparing its [2027/28 selection calls](${POLITO_CALLS_PAGE}). Check your programme’s call for thresholds, deadlines and ranking rules. Architecture applicants should check the requirements for their own programme.`,
  },
  routes: {
    heading: 'Practise for your admission route',
    bodyMd: `- **TOLC-I.** Try the [worked sample questions](/exams/cisia-tolc#tolc-i-samples), then [practise TOLC-I](/practice/tolc-i) mathematics, logic, science and verbal comprehension.
- **CEnT-S.** Start with [worked examples](/exams/cisia-cent-s#cent-s-hub-samples), then [practise for CEnT-S](/practice/cent-s) in English. Review a topic in the [free course](/courses/cent-s) or [slide deck](/courses/cent-s/slides).
- **SAT.** International applicants using SAT scores can check the programme call and the [Digital SAT guide](/exams/digital-sat).`,
  },
  detailsNote: {
    title: 'Archived TIL-I and TIL-A formats for 2026/27',
    bodyMd: `The tables and practice formats below describe the previous cycle. The original 2026/27 rules are in [PoliTo’s archive of selection calls](${POLITO_CALLS_PAGE}).`,
  },
  updatedOn: checkedOn,
  sources: [
    { label: 'First Engineering TOLC sessions, 25 November 2026 (Italian)', url: announcement, publisher },
    { label: 'Admission test', url: POLITO_TEST_PAGE, publisher },
    { label: 'Calls for applications, regulations and ranking lists', url: POLITO_CALLS_PAGE, publisher },
  ],
};
