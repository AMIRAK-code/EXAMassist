import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';

const STRUCTURE_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html';
const CONTENT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content.html';
const AW_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing.html';
const VERBAL_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/verbal-reasoning.html';
const QUANT_URL = 'https://www.ets.org/gre/test-takers/general-test/prepare/content/quantitative-reasoning.html';
const SCORES_URL = 'https://www.ets.org/gre/test-takers/general-test/scores/understand-scores.html';
const BULLETIN_PDF = 'https://www.ets.org/content/dam/ets-india/pdfs/gre/gre-info-bulletin.pdf';

/**
 * Primary GRE General Test hub (/es/exams/gre).
 *
 * Every exam fact reflects src/lib/exams/configs/gre.ts, verified against
 * ETS documentation on 2026-09-18.
 */

const greHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'gre-verbal-and-quant-samples',
      heading: 'Tres preguntas de ejemplo resueltas de Verbal y Quantitative del GRE',
      introMd:
        'Cada ejemplo resuelto se corresponde con una lección de nuestro [curso gratuito del GRE General Test](/courses/gre) para que puedas practicar el método de inmediato si te atrapa un distractor.',
      questions: [
        {
          id: 'gre-hub-sample-text-completion',
          title: 'Uso de señales de contraste para completar una oración',
          topic: 'Verbal Reasoning: Text Completion',
          stemMd: `Completa la oración en inglés eligiendo la opción adecuada para el espacio en blanco:

*"Although municipal archivists expected the nineteenth-century harbour ledgers to be hopelessly _______ after a century in damp basement vaults, the rag-paper bindings had resisted mould remarkably well and preserved almost every column of figures."*

*(Traducción orientativa: Aunque los archivistas municipales esperaban que los registros portuarios del siglo XIX estuvieran irremediablemente _______ tras un siglo en húmedos sótanos, las encuadernaciones de papel de trapo habían resistido el moho notablemente bien y conservaban casi todas las columnas de cifras.)*`,
          options: [
            { id: 'A', text: 'illegible', note: '' },
            { id: 'B', text: 'unverified', note: 'Que las cifras hayan sido auditadas de forma independiente no se deduce del almacenamiento en sótanos húmedos; el contraste gira en torno a la legibilidad física.' },
            { id: 'C', text: 'lucrative', note: 'El valor económico no se ve amenazado por los sótanos húmedos ni contrasta con resistir el moho y conservar las columnas de cifras.' },
            { id: 'D', text: 'exhaustive', note: 'Exhaustivo significa completo en su alcance; a los archivistas les preocupaba que la humedad dañara la legibilidad, no que redujera la cobertura.' },
            { id: 'E', text: 'methodical', note: 'Metódico elogia el registro ordenado, lo que choca con «hopelessly» y con el contraste introducido por «Although».' },
          ],
          answer: 'A',
          workingMd: `Fíjate primero en el pivote estructural **Although** (*Aunque*) y en la cláusula posterior a la coma: las encuadernaciones de papel de trapo *"resisted mould remarkably well and preserved almost every column of figures"* (*«habían resistido el moho notablemente bien y conservaban casi todas las columnas de cifras»*).

Como **Although** introduce un fuerte contraste entre lo esperado y la realidad, los archivistas debían prever que la humedad dejaría los registros ilegibles:

- **A ("illegible")** coincide directamente con esa expectativa: estropeados por el moho e imposibles de leer.
- **B ("unverified")**, **C ("lucrative")**, **D ("exhaustive")** y **E ("methodical")** o bien contradicen «hopelessly» o pasan por alto el contraste con la conservación física.`,
          lesson: 'Predice tu propia palabra sencilla a partir de la pista y la palabra pivote ("although", "yet", "nevertheless") antes de leer las cinco opciones de respuesta.',
        },
        {
          id: 'gre-hub-sample-reading-structure',
          title: 'Identificación de la función de un mecanismo secundario en un argumento',
          topic: 'Verbal Reasoning: Reading Comprehension',
          stimulusMd: `*"Urban heat-island studies long focused on dark asphalt pavements as the main reason city centres remain several degrees warmer than rural pastures after sunset. Recent thermal-imaging surveys across twelve mid-sized European cities complicate that account. While dark surfaces indeed absorb more afternoon solar radiation, narrow street canyons built of stone and brick retain heat primarily because surrounding walls block outgoing infrared radiation towards the open sky. Repainting roofs pale white can modestly lower midday surface temperatures, yet it barely alters night-time warmth where tall facades trap long-wave emissions."*

*(Resumen orientativo en español: Los estudios sobre islas de calor urbano atribuían el calor nocturno al asfalto oscuro, pero nuevas mediciones térmicas en doce ciudades europeas medianas matizan esa idea: los cañones urbanos estrechos de piedra y ladrillo retienen el calor al bloquear la radiación infrarroja hacia el cielo. Pintar los tejados de blanco pálido reduce modestamente la temperatura superficial al mediodía, pero apenas altera el calor nocturno donde las fachadas altas atrapan las emisiones de onda larga.)*`,
          stemMd:
            'En el pasaje, el autor menciona **«repainting roofs pale white»** (*pintar los tejados de blanco pálido*) principalmente para',
          options: [
            { id: 'A', text: 'ilustrar por qué las intervenciones dirigidas solo a la absorción solar tienen un efecto limitado en el calor urbano nocturno', note: '' },
            { id: 'B', text: 'proponer una política rentable que las ciudades deberían adoptar de inmediato junto con el ensanchamiento de las calles', note: 'El autor califica las medidas de tejados claros solo como modestas de día y apenas eficaces de noche, sin defender nunca su adopción política.' },
            { id: 'C', text: 'conciliar mediciones de imagen térmica contradictorias registradas antes y después del atardecer', note: 'Las imágenes térmicas establecieron el mecanismo en lugar de producir datos contradictorios que requirieran conciliación.' },
            { id: 'D', text: 'argumentar que los pavimentos de asfalto contribuyen más al calentamiento diurno que las fachadas de ladrillo', note: 'La oración compara los tejados claros con los cañones urbanos estrechos, no el asfalto con el ladrillo durante el día.' },
            { id: 'E', text: 'descartar los estudios térmicos europeos por considerarlos inaplicables a ciudades con avenidas más anchas', note: 'Nada sugiere rechazar los estudios europeos; al contrario, aportan la evidencia que respalda la tesis principal del autor.' },
          ],
          answer: 'A',
          workingMd: `Lee la última oración en relación con la oración inmediatamente anterior:

1. Las oraciones 2 y 3 introducen una **complicación**: el calor nocturno proviene principalmente de cañones urbanos estrechos que bloquean la radiación infrarroja saliente, no únicamente de superficies oscuras que absorben la luz solar.
2. La oración 4 pone a prueba esa distinción con un remedio habitual (**«repainting roofs pale white»**): como la pintura clara reduce la absorción diurna sin abrir la vista al cielo, *"barely alters night-time warmth"* (*«apenas altera el calor nocturno»*).

La opción **A** expresa con precisión esta función estructural; todas las demás opciones atribuyen al texto una recomendación o un desacuerdo inexistentes.`,
          lesson: 'En las preguntas sobre el propósito principal de una mención, rastrea cómo se conecta el detalle citado con la afirmación previa del autor en lugar de evaluarlo de forma aislada.',
        },
        {
          id: 'gre-hub-sample-successive-percent',
          title: 'Reversión de un aumento porcentual hasta el precio original',
          topic: 'Quantitative Reasoning: Arithmetic (percents and successive changes)',
          stemMd:
            'Una librería independiente subió el precio de un atlas de tapa dura un $25\\%$ en enero y luego rebajó el precio de enero un $20\\%$ durante una liquidación de primavera. Si el precio de liquidación es €48, ¿cuál era el precio original del atlas antes de enero?',
          options: [
            { id: 'A', text: '€42', note: 'Asume erróneamente que ambos porcentajes dejaron un aumento neto positivo de $+14\\%$ en lugar de comprobar el producto $1.25 \\times 0.80 = 1.00$.' },
            { id: 'B', text: '€45', note: 'Resta un $5\\%$ de €48 en lugar de advertir que una subida del $25\\%$ seguida de un recorte del $20\\%$ regresa exactamente al $100\\%$ del valor inicial.' },
            { id: 'C', text: '€48', note: '' },
            { id: 'D', text: '€50', note: 'Trata $+25\\%$ y $-20\\%$ como si se aplicaran a la misma base (dando $+5\\%$) y luego ajusta €48 de manera inexacta.' },
            { id: 'E', text: '€54', note: 'Invierte incorrectamente el multiplicador de liquidación en lugar de multiplicar los dos factores de cambio $1.25$ y $0.80$.' },
          ],
          answer: 'C',
          workingMd: `Traduce cada variación porcentual en un **multiplicador decimal** sobre el precio inicial $P$:

- Un aumento del $25\\%$ multiplica por $1 + 0.25 = 1.25 = \\frac{5}{4}$.
- Una rebaja del $20\\%$ sobre el nuevo precio multiplica por $1 - 0.20 = 0.80 = \\frac{4}{5}$.

Multiplica ambos factores entre sí:

$$P_{\\text{sale}} = P \\times \\frac{5}{4} \\times \\frac{4}{5} = P$$

Ambos cambios se cancelan exactamente, así que $P = €48$ (48 euros).`,
          lesson: 'Nunca sumes ni restes variaciones porcentuales brutas aplicadas a bases distintas: escribe $P \\times (1 + r_1)(1 + r_2)$ en forma de fracción o decimal de inmediato.',
        },
      ],
    },
  ],
  afterMd: `## Acerca de estos ejemplos

Redactados y revisados por el equipo educativo y de evaluación de UniExamer para este centro. Ninguno es un ítem de ETS ni aparece en nuestros conjuntos cronometrados de práctica del GRE.`,
};

export const greEs: HubContent = {
  headline: 'Preparación para el GRE General Test: formato más corto, curso gratuito, ejemplos resueltos y práctica',
  metaTitle: 'Preparación GRE: Curso Gratis, Formato y Práctica',
  metaDescription:
    'Prepárate para el GRE General Test de 1h58m: formato Verbal, Quant y Analytical Writing, escala 130–170, curso gratis, ejemplos y práctica.',
  leadMd: `**El GRE General Test actual, de formato más corto (administrado por ETS), dura 1 hora y 58 minutos (118 minutos) repartidos en cinco secciones cronometradas, sin pausa programada ni sección de investigación sin calificar.** El examen abre siempre con un ensayo de **Analytical Writing** («Analyze an Issue») de 30 minutos puntuado de **0 a 6** en incrementos de medio punto, seguido de dos secciones de **Verbal Reasoning** (12 preguntas en 18 minutos y luego 15 preguntas en 23 minutos; escala **130–170**) y dos secciones de **Quantitative Reasoning** (12 preguntas en 21 minutos y luego 15 preguntas en 26 minutos; escala **130–170**, con calculadora básica en pantalla).

Verbal y Quantitative son **adaptativas por sección**: tu rendimiento en la primera sección de cada medida fija la dificultad de la segunda, y **no hay penalización por respuestas incorrectas**, así que nunca dejes una pregunta en blanco. Estudia paso a paso con nuestro [curso gratuito del GRE General Test](/courses/gre) (que cubre Verbal, Quant y el ensayo Issue) y entrena tu ritmo con [conjuntos cronometrados de Verbal, Quant y diagnóstico](/es/practice/gre).`,
  status: {
    heading: 'Reglas del GRE más corto: qué publica ETS y por qué nuestra práctica avanza sección por sección',
    checkedOn: '2026-09-18',
    bodyMd: `**Confirmado frente a las especificaciones oficiales de ETS**

- **Duración total y secciones (118 minutos):** Analytical Writing (1 tarea Issue / 30 min), Verbal 1 (12 preguntas / 18 min), Verbal 2 (15 / 23), Quantitative 1 (12 / 21), Quantitative 2 (15 / 26) ([estructura del examen GRE](${STRUCTURE_URL})).
- **Navegación intrasección y sin penalización por error:** muévete libremente hacia atrás y adelante, etiqueta ítems con Mark/Review y modifica respuestas dentro de la sección activa; la puntuación premia los aciertos sin restar por errores ([estrategias del GRE](https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html), [cómo entender las puntuaciones del GRE](${SCORES_URL})).
- **Calculadora básica en pantalla solo en Quant:** admite paréntesis, raíz cuadrada, teclas de memoria y pantalla de ocho dígitos con Transfer Display para preguntas Numeric Entry de casilla única ([resumen de Quantitative Reasoning](${QUANT_URL})).

**Por qué ofrecemos secciones cronometradas y un diagnóstico en lugar de un simulacro completo de cinco secciones**

- Analytical Writing no puede calificarse de forma fiable automáticamente en una banda de 0 a 6, y ETS no publica garantías sobre el orden de secciones ni tablas de conversión adaptativa de puntuación bruta a la escala 130–170. En lugar de inventar reglas no publicadas, UniExamer ofrece secciones cronometradas completas de Verbal (12 / 15) y Quant (12 / 15) además de nuestro diagnóstico transversal.`,
  },
  routes: {
    heading: 'Cómo elegir la prueba de posgrado adecuada: GRE, GMAT Focus Edition o el examen de máster de Bocconi',
    bodyMd: `- **Programas de máster, doctorado y doble titulación en todo el mundo:** el GRE General Test se acepta en facultades de STEM, economía, ciencias sociales, humanidades y políticas públicas, así como en la gran mayoría de MBA y másteres especializados en Finanzas o Dirección.
- **Escuelas de negocios que prefieren un formato orientado a empresa:** compara su estructura y el peso de Data Insights frente al [GMAT Focus Edition](/exams/gmat).
- **Programas MSc de Bocconi:** Bocconi acepta puntuaciones de GRE o GMAT en muchas vías de posgrado junto con su propia prueba de selección; compara tipos de preguntas y tiempos en nuestro [centro de examen de posgrado de Bocconi](/exams/bocconi-master).`,
  },
  samples: {
    id: 'gre-samples',
    heading: 'Preguntas de ejemplo resueltas de Verbal y Quantitative del GRE',
    introMd:
      'Resuelve las tres preguntas antes de desplegar la solución. Cada ejemplo enlaza directamente con su lección dentro de nuestro curso gratuito de GRE.',
    set: greHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Plan de estudio de ocho semanas para el GRE General Test',
    bodyMd: `Una rutina eficaz para el GRE combina lecciones conceptuales con ejecución cronometrada por secciones para que ni los matices de vocabulario ni las trampas de Quant te roben minutos el día del examen.

1. **Semanas 1–2: Diagnóstico + bases de Quantitative.** Realiza nuestro diagnóstico transversal en [práctica de GRE](/es/practice/gre), trabaja luego las unidades de Aritmética y Álgebra en el [curso gratuito de GRE](/courses/gre) y entrena [Aritmética](/es/practice/gre?domain=quant-arithmetic) y [Álgebra](/es/practice/gre?domain=quant-algebra), prestando especial atención a la estrategia de Quantitative Comparison.
2. **Semanas 3–4: Text Completion, Sentence Equivalence y Geometría/Datos.** Completa las unidades verbales del [curso de GRE](/courses/gre), practica la predicción con palabras señal en [Text Completion](/es/practice/gre?domain=verbal-text-completion) y [Sentence Equivalence](/es/practice/gre?domain=verbal-sentence-equivalence), y ejercita [Geometría](/es/practice/gre?domain=quant-geometry) y [Análisis de datos](/es/practice/gre?domain=quant-data-analysis).
3. **Semanas 5–6: Reading Comprehension y estructura del ensayo Issue.** Practica preguntas de función argumental e inferencia en [Reading Comprehension](/es/practice/gre?domain=verbal-reading-comprehension) junto con esquemas de 30 minutos para [Analyze an Issue](/es/practice/gre?domain=aw-analyze-an-issue) mediante nuestra unidad de Analytical Writing.
4. **Semanas 7–8: Secciones cronometradas de 12 y 15 preguntas.** Ejecuta simulaciones completas cronometradas de Verbal (18 min / 23 min) y Quantitative (21 min / 26 min) en [práctica de GRE](/es/practice/gre), afinando el triaje rápido en dos pasadas y asegurando cero preguntas en blanco antes de que el reloj llegue a cero.`,
  },
  translationNote: {
    title: 'Traducción pendiente de revisión',
    bodyMd: 'Esta página ha sido redactada en español por el equipo educativo y de evaluación de UniExamer a partir de la versión inglesa. Si detectas algún error de idioma o de contenido, [escríbenos](/es/about/support). En caso de duda prevalecen las fuentes oficiales del organismo examinador.',
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'Estructura y tiempos del GRE General Test', url: STRUCTURE_URL, publisher: 'ETS' },
    { label: 'Resumen de contenidos del GRE General Test', url: CONTENT_URL, publisher: 'ETS' },
    { label: 'Medida Analytical Writing del GRE', url: AW_URL, publisher: 'ETS' },
    { label: 'Medida Verbal Reasoning del GRE', url: VERBAL_URL, publisher: 'ETS' },
    { label: 'Medida Quantitative Reasoning del GRE', url: QUANT_URL, publisher: 'ETS' },
    { label: 'Comprende tus puntuaciones del GRE General Test', url: SCORES_URL, publisher: 'ETS' },
    { label: 'Estrategias y consejos para el GRE General Test', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/strategies-tips.html', publisher: 'ETS' },
    { label: 'Boletín informativo del GRE (PDF)', url: BULLETIN_PDF, publisher: 'ETS' },
  ],
};
