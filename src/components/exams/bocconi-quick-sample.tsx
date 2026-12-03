import NextLink from 'next/link';

type Bilingual = [english: string, italian: string];
type Question = {
  stem: Bilingual;
  options: Bilingual[];
  correct: number;
  explanation: Bilingual;
};

// Public teaching examples, separate from the diagnostic and timed question banks.
const questions: Question[] = [
  {
    stem: ['A book costs €30 after a 25% discount. What was its original price?', 'Dopo uno sconto del 25%, un libro costa 30 €. Quanto costava prima dello sconto?'],
    options: [['€37.50', '37,50 €'], ['€40', '40 €'], ['€45', '45 €'], ['€22.50', '22,50 €']],
    correct: 1,
    explanation: ['The €30 represents 75% of the original price. Divide 30 by 0.75 to get €40. Adding 25% to €30 would use the discounted price as the base.', 'I 30 € sono il 75% del prezzo iniziale. Dividi 30 per 0,75 e ottieni 40 €. Aggiungendo il 25% a 30 € useresti come base il prezzo già scontato.'],
  },
  {
    stem: ['At a workshop, 12 of 20 morning attendees and 8 of 30 afternoon attendees arrived by bike. Everyone attended just once. What percentage cycled?', 'A un laboratorio arrivano in bici 12 dei 20 partecipanti del mattino e 8 dei 30 del pomeriggio. Ogni persona partecipa una sola volta. Quale percentuale arriva in bici?'],
    options: [['20%', '20%'], ['43.3%', '43,3%'], ['50%', '50%'], ['40%', '40%']],
    correct: 3,
    explanation: ['Count people first. There are 20 cyclists among 50 attendees, so 20 ÷ 50 = 40%. Averaging the two session percentages gives the smaller group too much weight.', 'Somma prima le persone. I ciclisti sono 20 su 50 partecipanti, quindi 20 ÷ 50 = 40%. La media semplice delle due percentuali darebbe troppo peso al gruppo più piccolo.'],
  },
  {
    stem: ['A library notice says “A reserved desk is released ten minutes after the booking starts unless its holder has checked in.” Which claim follows?', 'Un avviso in biblioteca dice «Dieci minuti dopo l’inizio della prenotazione, il posto viene liberato se chi lo ha prenotato non ha registrato il proprio arrivo». Quale conclusione segue dal testo?'],
    options: [
      ['A desk booked for 09:00 is released at 09:10 if nobody has checked in.', 'Un posto prenotato per le 9 viene liberato alle 9:10 se nessuno ha registrato l’arrivo.'],
      ['Every booking lasts ten minutes.', 'Ogni prenotazione dura dieci minuti.'],
      ['Checking in guarantees the desk for the whole day.', 'Chi registra l’arrivo può tenere il posto per tutta la giornata.'],
    ],
    correct: 0,
    explanation: ['The ten minutes are a grace period for check-in. The notice gives no end time for someone who has checked in, so neither claim about the length of a visit follows.', 'I dieci minuti sono il tempo concesso per registrare l’arrivo. L’avviso non indica quando scade il posto di chi è arrivato, quindi non puoi dedurre la durata della permanenza.'],
  },
  {
    stem: ['Every grant recipient submitted a budget. Nora submitted a budget. Must Nora have received a grant?', 'Tutte le persone che hanno ricevuto un contributo hanno presentato un preventivo. Nora ha presentato un preventivo. Possiamo concludere che abbia ricevuto il contributo?'],
    options: [['Yes', 'Sì'], ['She definitely did not receive one.', 'Sicuramente non lo ha ricevuto.'], ['It cannot be determined.', 'Non si può stabilire.']],
    correct: 2,
    explanation: ['A budget was necessary to receive a grant. An unsuccessful applicant could also have submitted one. Check which way an implication runs before reversing it.', 'Il preventivo era necessario per ottenere il contributo. Anche una persona esclusa potrebbe averlo presentato. Quando leggi una condizione, controlla in quale direzione vale.'],
  },
  {
    stem: ['Two different cards are drawn without replacement from five cards numbered 1 to 5. What is the probability that both numbers are even?', 'Da cinque carte numerate da 1 a 5 estrai due carte senza reinserire la prima. Qual è la probabilità che entrambi i numeri siano pari?'],
    options: [['4/25', '4/25'], ['1/10', '1/10'], ['2/5', '2/5'], ['1/5', '1/5']],
    correct: 1,
    explanation: ['Two of the five cards are even. After one even card is drawn, just one of the four remaining cards is even. Multiply 2/5 by 1/4 to get 1/10. Using 2/5 twice assumes replacement.', 'Due carte su cinque sono pari. Dopo aver estratto la prima carta pari ne resta una su quattro. Moltiplica 2/5 per 1/4 e ottieni 1/10. Usare due volte 2/5 equivale a reinserire la carta.'],
  },
];

export function BocconiQuickSample({ locale }: { locale: 'it' | 'en' }) {
  const it = locale === 'it';
  const lang = it ? 1 : 0;
  return (
    <details id="bocconi-sample" className="mt-5 scroll-mt-24 rounded-card border border-line bg-surface p-4">
      <summary className="cursor-pointer font-semibold text-accent">
        {it ? 'Prova 5 domande con soluzioni' : 'Try 5 questions with worked answers'}
        <span className="ms-2 text-sm font-normal text-ink-muted">{it ? 'Gratis, senza registrazione' : 'Free, no signup'}</span>
      </summary>
      <p className="mt-3 text-sm text-ink-muted">
        {it ? 'Test Bocconi per le lauree triennali. Scegli una risposta per leggere subito la spiegazione. Gratis, senza registrazione.'
          : 'Bocconi Bachelor test. Choose an answer for instant feedback. Free, with no signup.'}
      </p>
      {questions.map((q, index) => (
        <fieldset key={q.stem[0]} className="group mt-6">
          <legend className="font-serif font-semibold">{index + 1}. {q.stem[lang]}</legend>
          {q.options.map((option, choice) => (
            <label key={choice} className="mt-1 flex cursor-pointer items-baseline gap-2 rounded-md px-2 py-2 has-checked:bg-surface-sunken">
              <input type="radio" name={`bocconi-sample-${index}`} data-correct={choice === q.correct || undefined} />
              {option[lang]}
            </label>
          ))}
          <p role="status" className="mt-2 hidden rounded-md bg-surface-sunken p-3 text-sm group-has-checked:block">
            <strong className="hidden group-has-[[data-correct]:checked]:inline">{it ? 'Esatto.' : 'Correct.'}</strong>
            <strong className="group-has-[[data-correct]:checked]:hidden">{it ? 'Risposta corretta: ' : 'Correct answer: '}{q.options[q.correct][lang]}</strong>{' '}
            {q.explanation[lang]}
          </p>
        </fieldset>
      ))}
      <p className="mt-5 border-t border-line pt-3 text-sm">
        <NextLink href="/guides/bocconi-admission-test-sample-questions">{it ? 'Altri esempi svolti (in inglese)' : 'More worked examples'}</NextLink>
        {' · '}
        <NextLink href="/guides/bocconi-test-preparation-plan">{it ? 'Piano di studio settimanale (in inglese)' : 'Week-by-week study plan'}</NextLink>
      </p>
    </details>
  );
}
