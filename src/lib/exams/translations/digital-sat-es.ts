import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';

const DIRECTIONS_PDF = 'https://satsuite.collegeboard.org/media/pdf/english-sat-test-directions-bb.pdf';
const FRAMEWORK_PDF = 'https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf';
const SPEC_OVERVIEW_PDF = 'https://satsuite.collegeboard.org/media/pdf/digital-sat-test-spec-overview.pdf';
const WHAT_TO_EXPECT = 'https://satsuite.collegeboard.org/sat/what-to-bring-do/what-to-expect';
const STRUCTURE_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/structure';
const CALCULATOR_PAGE = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/math/calculator-use';
const HOW_SCORES_CALCULATED = 'https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated';
const BLUEBOOK_TOOLS = 'https://bluebook.collegeboard.org/students/tools';

/**
 * Primary Digital SAT hub (/es/exams/digital-sat).
 *
 * Every exam fact reflects src/lib/exams/configs/digital-sat.ts, verified
 * against College Board Bluebook documentation on 2026-09-18.
 */

const digitalSatHubSamples: SampleQuestionSet = {
  sections: [
    {
      id: 'sat-rw-and-math-samples',
      heading: 'Tres preguntas de ejemplo resueltas del Digital SAT',
      introMd:
        'Una pregunta independiente de Lectura y Escritura y dos de Matemáticas que representan la combinación de preguntas de Bluebook. Cuatro opciones en opción múltiple (o valor exacto introducido por el estudiante en Matemáticas de respuesta abierta), sin calculadora en Lectura y Escritura, Desmos disponible durante todo el bloque de Matemáticas y cero penalización por adivinar.',
      questions: [
        {
          id: 'sat-hub-sample-words-in-context',
          title: 'Elección de la palabra más precisa según el contexto',
          topic: 'Reading and Writing: Craft and Structure (Words in Context)',
          stimulusMd:
            'Los historiadores de la arquitectura supusieron en su día que las bóvedas de ladrillo del siglo XIII en el norte de Alemania seguían un único plano báltico. Escaneos láser recientes de las juntas de mortero en Lübeck y Wismar cuentan una historia más sutil: los albañiles locales ajustaron repetidamente la curvatura de los nervios a mitad del tramo cada vez que la cimbra de madera se asentaba de forma desigual, lo que sugiere que la estabilidad estructural se debía tanto a una resolución de problemas _______ en obra como a cualquier manual heredado.',
          stemMd:
            '¿Qué opción completa el texto con la palabra o frase más lógica y precisa?',
          options: [
            { id: 'A', text: 'improvisada', note: '' },
            { id: 'B', text: 'ceremonial', note: 'Ceremonial se refiere a la exhibición de un ritual formal, mientras que ajustar la curvatura de los nervios cuando la madera se asienta describe una adaptación estructural práctica.' },
            { id: 'C', text: 'redundante', note: 'Redundante significa innecesaria o duplicada, lo que contradice la afirmación del pasaje de que estos ajustes eran vitales para la estabilidad.' },
            { id: 'D', text: 'predeterminada', note: 'Predeterminada significa fijada de antemano, justo lo contrario de ajustar a mitad del tramo en respuesta a un asentamiento desigual.' },
          ],
          answer: 'A',
          workingMd: `El contraste posterior a los dos puntos plantea dos explicaciones opuestas: seguir un «único plano báltico» o un «manual heredado» frente a ajustar la curvatura de los nervios **a mitad del tramo cada vez que la cimbra de madera se asentaba de forma desigual**.

Para encajar con ese contraste, el espacio en blanco debe significar espontánea o adaptada sobre la marcha:

- **A (\`improvisada\`)**: capta directamente el ajuste a mitad del tramo en respuesta a un asentamiento inesperado en lugar de depender de un manual fijo.
- **B (\`ceremonial\`)**, **C (\`redundante\`)** y **D (\`predeterminada\`)** pasan por alto o invierten la adaptación práctica sobre la marcha descrita.`,
          lesson: 'En las preguntas de Palabras en Contexto del SAT, lee primero después de los dos puntos o del conector: la oración casi siempre parafrasea el significado exacto necesario en el hueco.',
        },
        {
          id: 'sat-hub-sample-linear-balance',
          title: 'Determinación de cuándo un sistema lineal tiene infinitas soluciones',
          topic: 'Math: Algebra (systems of two linear equations)',
          stemMd:
            'En el plano $xy$, el sistema siguiente consta de dos ecuaciones lineales donde $k$ y $m$ son constantes:\n\n$$6x - 9y = 15$$\n$$kx + 6y = m$$\n\nSi el sistema tiene infinitas soluciones, ¿cuál es el valor de $k + m$?',
          options: [
            { id: 'A', text: '$-14$', note: '' },
            { id: 'B', text: '$-6$', note: 'Corresponde a mantener $k = -4$ correctamente mientras se cambia el signo de $m$ a $-2$ en lugar de $-10$ (usando resta en lugar de escalar $15$ por $-2/3$).' },
            { id: 'C', text: '$4$', note: 'Suma $+4$ en lugar de $-4$ para $k$ y mezcla los signos de los coeficientes al hacer corresponder $+6y$ con $-9y$.' },
            { id: 'D', text: '$14$', note: 'Tiene la magnitud correcta pero invierte ambos signos: multiplicar $6x - 9y = 15$ por $-2/3$ produce $k$ negativo y $m$ negativo.' },
          ],
          answer: 'A',
          workingMd: `Dos ecuaciones lineales en $x$ e $y$ tienen infinitas soluciones cuando representan la **misma recta**, lo que significa que una ecuación es un múltiplo constante $c$ de la otra.

Compara los coeficientes de $y$:

$$-9c = 6 \\implies c = -\\frac{6}{9} = -\\frac{2}{3}$$

Multiplica toda la primera ecuación $6x - 9y = 15$ por $c = -\\frac{2}{3}$:

$$k = 6 \\left(-\\frac{2}{3}\\right) = -4, \\qquad m = 15 \\left(-\\frac{2}{3}\\right) = -10$$

Por lo tanto, $k + m = -4 + (-10) = -14$.`,
          lesson: 'Para infinitas soluciones en $ax + by = d$, iguala primero el par de coeficientes conocidos para hallar el factor de escala exacto y luego aplica ese mismo factor (signo incluido) a cada término.',
        },
        {
          id: 'sat-hub-sample-parabola-minimum',
          title: 'Cálculo del mínimo de una cuadrática a partir de sus raíces factorizadas',
          topic: 'Math: Advanced Math (quadratic functions and vertex form)',
          stemMd:
            'La función cuadrática $g$ está definida por $g(x) = 2(x + 3)(x - 5)$. ¿Cuál es el valor mínimo de $g(x)$?',
          options: [
            { id: 'A', text: '$-32$', note: '' },
            { id: 'B', text: '$-30$', note: 'Evalúa $g(0) = 2(3)(-5) = -30$, la ordenada en el origen, en lugar del mínimo en el eje de simetría $x = 1$.' },
            { id: 'C', text: '$-16$', note: 'Calcula $(1 + 3)(1 - 5) = -16$ con precisión, pero olvida multiplicar por el coeficiente principal $2$.' },
            { id: 'D', text: '$1$', note: 'Da la coordenada $x$ donde ocurre el mínimo ($x = 1$), no el valor mínimo $g(1)$.' },
          ],
          answer: 'A',
          workingMd: `Debido a que el coeficiente principal $2$ es positivo, la parábola se abre hacia arriba y alcanza su mínimo en el vértice.

1. Halla la coordenada $x$ del vértice como el punto medio de las raíces $x = -3$ y $x = 5$:
   $$h = \\frac{-3 + 5}{2} = 1$$
2. Sustituye $x = 1$ en $g(x)$:
   $$g(1) = 2(1 + 3)(1 - 5) = 2(4)(-4) = -32$$

Observa también que el enunciado pide el **valor mínimo de $g(x)$**, que es el valor de $y$ ($-32$), no la coordenada $x$ ($1$).`,
          lesson: 'Cuando una cuadrática ya está factorizada como $a(x - r_1)(x - r_2)$, promedia las raíces directamente para obtener $h = (r_1 + r_2)/2$ en lugar de desarrollar la forma estándar.',
        },
      ],
    },
  ],
  afterMd: `## Acerca de estos ejemplos

Redactados y verificados por el equipo educativo y de evaluación de UniExamer específicamente para esta página. Son ejercicios docentes originales —nunca preguntas reales de College Board— y se mantienen fuera de nuestro banco de prácticas evaluadas, por lo que resolverlos no estropea ninguna sesión cronometrada.`,
};

export const digitalSatEs: HubContent = {
  headline: 'Preparación para el Digital SAT: formato Bluebook, puntuación adaptativa, ejemplos y práctica',
  metaTitle: 'Preparación Digital SAT: Formato, Puntuación y Práctica',
  metaDescription:
    'Prepárate para el Digital SAT: formato Bluebook de 98 preguntas, puntuación IRT 400–1600, ejemplos de Lectura y Matemáticas y simulaciones completas.',
  leadMd: `**El Digital SAT es el examen de admisión universitaria adaptativo en dos etapas de College Board administrado en la aplicación Bluebook: 98 preguntas en 2 horas y 14 minutos (134 minutos de examen) más un descanso de 10 minutos.** Cada prueba tiene dos secciones divididas en dos módulos cronometrados por separado: **Lectura y Escritura** (2 módulos × 27 preguntas en 32 minutos = 54 preguntas en 64 minutos, opción múltiple de cuatro opciones con pasajes discretos de 25 a 150 palabras y sin calculadora) y **Matemáticas** (2 módulos × 22 preguntas en 35 minutos = 44 preguntas en 70 minutos, ~75 % de opción múltiple y ~25 % de respuesta abierta introducida por el estudiante, con la calculadora gráfica **Desmos** integrada y hoja de referencia en cada ejercicio).

En cada sección, el rendimiento en el Módulo 1 te dirige a un Módulo 2 de mayor o menor dificultad, y cada módulo incluye **2 preguntas preliminares sin puntuación** (25 operativas + 2 preliminares por módulo de Lectura y Escritura; 20 operativas + 2 preliminares por módulo de Matemáticas). Las puntuaciones van de **400 a 1600** (**200–800** por sección) mediante la Teoría de Respuesta al Ítem (IRT) y **sin penalización por respuestas incorrectas**, así que nunca dejes una pregunta en blanco. Empieza ahora mismo un [módulo cronometrado, simulación completa de 98 preguntas o diagnóstico](/es/practice/digital-sat).`,
  status: {
    heading: 'Reglas actuales del examen Bluebook: qué está verificado y cómo coincide nuestra simulación',
    checkedOn: '2026-09-18',
    bodyMd: `**Publicado por College Board**

- **Cuatro módulos cronometrados por separado con un intermedio de 10 minutos:** Módulo 1 de Lectura y Escritura (27 preguntas / 32 min), Módulo 2 de Lectura y Escritura (27 / 32), descanso de 10 minutos, Módulo 1 de Matemáticas (22 / 35) y Módulo 2 de Matemáticas (22 / 35) ([estructura del SAT](${STRUCTURE_PAGE})).
- **Navegación libre dentro de un módulo, bloqueo estricto entre módulos:** puedes saltar, marcar y revisar cualquier pregunta dentro del módulo activo, pero una vez enviado un módulo no puedes volver atrás ([instrucciones del examen Bluebook](${DIRECTIONS_PDF})).
- **Calculadora Desmos en todo el bloque de Matemáticas:** las calculadoras están prohibidas en Lectura y Escritura y permitidas en cada ejercicio de Matemáticas ([política de calculadoras](${CALCULATOR_PAGE})).
- **Sin penalización por adivinar y 2 preguntas preliminares por módulo:** las puntuaciones reflejan estimaciones de habilidad IRT en los ítems operativos; las respuestas omitidas y las erróneas puntúan igual ([cómo se calculan las puntuaciones del SAT](${HOW_SCORES_CALCULATED})).

**Lo que UniExamer indica con transparencia**

- College Board no publica sus umbrales numéricos de enrutamiento del Módulo 1 ni las tablas de conversión de puntuación bruta a escala 400–1600 IRT, por lo que nuestra simulación completa aplica nuestro propio umbral de enrutamiento del 60 % e informa de la precisión bruta, la precisión por dominio y el ritmo por pregunta en lugar de una puntuación SAT escalada inventada.`,
  },
  routes: {
    heading: 'Dónde se aplica el Digital SAT: universidades de EE. UU. y grados europeos en inglés',
    bodyMd: `- **Admisiones de grado en Estados Unidos y programas internacionales en inglés:** ampliamente utilizado en solicitudes de grado en EE. UU., programas de honores y becas por mérito junto con el expediente académico (GPA) y los ensayos.
- **Universidades privadas italianas (como Bocconi):** la Universidad Bocconi acepta el SAT junto con su propia prueba de selección; compara formatos de examen en nuestro [hub del examen en línea de Bocconi](/es/exams/bocconi-online-test).
- **Grados públicos europeos de ingeniería y titulaciones técnicas:** algunas escuelas técnicas europeas aceptan puntuaciones del SAT (por ejemplo, el Politecnico di Torino incluyó el SAT como vía alternativa para la admisión de ingeniería 2026/27 en nuestro [hub del Politecnico di Torino](/exams/politecnico-di-torino-til)), mientras que los programas públicos italianos de ciencias, ingeniería y economía en inglés utilizan de forma centralizada el [CISIA CEnT-S](/es/exams/cisia-cent-s).`,
  },
  samples: {
    id: 'digital-sat-samples',
    heading: 'Preguntas de ejemplo resueltas del Digital SAT',
    introMd:
      'Resuelve cada ejercicio primero y luego abre el desarrollo completo y las notas de los distractores para ver por qué las opciones incorrectas atrapan a los lectores apresurados.',
    set: digitalSatHubSamples,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Plan de preparación de seis semanas para el Digital SAT',
    bodyMd: `Dado que el Digital SAT nunca penaliza las respuestas incorrectas y combina pasajes breves independientes con Matemáticas de gran peso algebraico, alternar bloques temáticos específicos con módulos individuales cronometrados consolida la precisión antes de entrenar la resistencia completa.

1. **Semana 1: Diagnóstico inicial y registro de errores.** Realiza nuestro [diagnóstico del Digital SAT de 16 preguntas](/es/practice/digital-sat) en los ocho dominios de contenido para detectar si la velocidad o las lagunas de base te cuestan más puntos.
2. **Semanas 2–3: Precisión en Lectura y Escritura.** Practica ejercicios sin límite de tiempo en [Craft and Structure](/es/practice/digital-sat?domain=craft-and-structure), [Information and Ideas](/es/practice/digital-sat?domain=information-and-ideas), [Standard English Conventions](/es/practice/digital-sat?domain=standard-english-conventions) y [Expression of Ideas](/es/practice/digital-sat?domain=expression-of-ideas), entrenándote para identificar límites de cláusulas y funciones de transición antes de mirar las opciones.
3. **Semanas 4–5: Álgebra, Matemáticas Avanzadas y precisión en respuesta abierta.** Entrena [Algebra](/es/practice/digital-sat?domain=algebra), [Advanced Math](/es/practice/digital-sat?domain=advanced-math), [Problem-Solving and Data Analysis](/es/practice/digital-sat?domain=problem-solving-and-data-analysis) y [Geometry and Trigonometry](/es/practice/digital-sat?domain=geometry-and-trigonometry), practicando tanto el planteamiento algebraico como la comprobación gráfica rápida.
4. **Semana 6: Módulos cronometrados de 27 y 22 preguntas + simulacros completos de 134 minutos.** Pasa a módulos individuales cronometrados en [Práctica del Digital SAT](/es/practice/digital-sat) y cierra con dos simulaciones adaptativas completas de 98 preguntas para fijar el ritmo, la disciplina del descanso y el descarte o adivinanza en preguntas marcadas antes del día del examen.`,
  },
  translationNote: {
    title: 'Traducción pendiente de revisión',
    bodyMd: 'Esta página ha sido redactada en español por el equipo educativo y de evaluación de UniExamer a partir de la versión inglesa. Si detectas algún error de idioma o de contenido, [escríbenos](/es/about/support). En caso de duda prevalecen las fuentes oficiales del organismo examinador.',
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'Estructura del examen SAT: dos secciones, tiempos de módulo y descanso de 10 minutos', url: STRUCTURE_PAGE, publisher: 'College Board' },
    { label: 'Instrucciones del examen Bluebook: recuento de módulos, bloqueo entre módulos y respuestas introducidas por el estudiante', url: DIRECTIONS_PDF, publisher: 'College Board' },
    { label: 'Marco de evaluación de la familia Digital SAT', url: FRAMEWORK_PDF, publisher: 'College Board' },
    { label: 'Resumen de especificaciones del examen Digital SAT', url: SPEC_OVERVIEW_PDF, publisher: 'College Board' },
    { label: 'Cómo se calculan las puntuaciones del SAT', url: HOW_SCORES_CALCULATED, publisher: 'College Board' },
    { label: 'Qué esperar el día del examen SAT', url: WHAT_TO_EXPECT, publisher: 'College Board' },
    { label: 'Política de calculadoras de Matemáticas del SAT y Desmos integrado', url: CALCULATOR_PAGE, publisher: 'College Board' },
    { label: 'Herramientas de Bluebook para estudiantes', url: BLUEBOOK_TOOLS, publisher: 'College Board' },
  ],
};
