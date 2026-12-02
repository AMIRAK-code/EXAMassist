import type { SampleQuestionSet } from '@/lib/content/guides';
import type { HubContent } from '../hub-content';
import {
  CISIA_CALENDAR,
  CISIA_CENT_PAGE,
  CISIA_CENT_RULES,
  CISIA_CENT_RULES_PDF,
  CISIA_CENT_S_STRUCTURE,
  CISIA_CENT_S_UNIVERSITIES,
} from '../official-links';

/**
 * Traducción al español de la guía principal del CEnT-S de CISIA (/es/exams/cisia-cent-s).
 */

const centSHubSamplesEs: SampleQuestionSet = {
  sections: [
    {
      id: 'cent-s-hub-samples',
      heading: 'Tres ejemplos prácticos y resueltos del CEnT-S',
      introMd:
        'Una pregunta original de Matemáticas, Razonamiento sobre textos y datos, y Química — cinco opciones, una correcta, sin calculadora, puntuación +1 / 0 / −0.25. Seis ejemplos resueltos adicionales (uno de cada sección de la prueba) en nuestra [guía de preguntas de muestra del CEnT-S](/guides/cent-s-sample-questions).',
      questions: [
        {
          id: 'cents-hub-sample-logarithm-domain',
          title: 'Resolución de una ecuación logarítmica sin raíces extrañas',
          topic: 'Matemáticas: exponenciales y logaritmos',
          stemMd: '¿Cuántas soluciones reales tiene la ecuación $\\log_3(x + 2) + \\log_3(x - 4) = 3$?',
          options: [
            { id: 'A', text: '$0$', note: 'Existe una raíz real mayor que $4$ ($x = 7$), por lo que la ecuación no es incompatible.' },
            { id: 'B', text: '$1$', note: '' },
            { id: 'C', text: '$2$', note: 'Cuenta ambas raíces de $(x + 2)(x - 4) = 27$ ($x = 7$ y $x = -5$), olvidando que $\\log_3(x - 4)$ requiere que $x > 4$.' },
            { id: 'D', text: '$3$', note: 'Confunde el miembro derecho $3$ con el número de soluciones; una ecuación de segundo grado tiene como máximo dos raíces.' },
            { id: 'E', text: 'Infinitas', note: 'La ecuación es una identidad algebraica únicamente en raíces aisladas, no en un intervalo.' },
          ],
          answer: 'B',
          workingMd: `Primero escribe la condición del dominio: ambos argumentos deben ser positivos, por lo que $x + 2 > 0$ y $x - 4 > 0$, lo que en conjunto exige que $x > 4$.

En $x > 4$, combina los logaritmos utilizando $\\log_3 A + \\log_3 B = \\log_3(AB)$:

$$\\log_3\\big[(x + 2)(x - 4)\\big] = 3 \\implies (x + 2)(x - 4) = 3^3 = 27$$

Desarrolla y factoriza:

$$x^2 - 2x - 8 = 27 \\implies x^2 - 2x - 35 = 0 \\implies (x - 7)(x + 5) = 0$$

De las dos raíces algebraicas $x = 7$ y $x = -5$, solo $x = 7$ satisface $x > 4$ (comprobación: $\\log_3 9 + \\log_3 3 = 2 + 1 = 3$). Por lo tanto, hay **1** solución real.`,
          lesson: 'Escribe la desigualdad del dominio antes de fusionar los logaritmos: fusionar $\\log(A) + \\log(B)$ en $\\log(AB)$ amplía el dominio siempre que $A$ y $B$ sean ambos negativos.',
        },
        {
          id: 'cents-hub-sample-table-rate',
          title: 'Comparación de porcentajes frente a totales absolutos en una tabla',
          topic: 'Razonamiento sobre textos y datos: interpretación de datos',
          stimulusMd: `| Campus | Solicitantes | Admitidos | Matriculados |
| --- | ---: | ---: | ---: |
| Norte | 800 | 200 | 150 |
| Central | 500 | 150 | 120 |
| Harbour | 400 | 160 | 104 |`,
          stemMd:
            'La tabla muestra las solicitudes, las ofertas de admisión y las matrículas reales en tres campus durante una convocatoria. Todos los estudiantes matriculados contaban con una oferta de admisión. ¿Qué campus registró la mayor **tasa de rendimiento** (estudiantes matriculados como porcentaje de los estudiantes admitidos)?',
          options: [
            { id: 'A', text: 'Norte, al 75 %', note: 'El rendimiento del campus Norte es de $150 / 200 = 75\\%$, que es inferior al $80\\%$ de Central. Norte solo tiene la mayor cifra absoluta de matriculados.' },
            { id: 'B', text: 'Central, al 80 %', note: '' },
            { id: 'C', text: 'Harbour, al 65 %', note: 'Harbour tiene la tasa de admisión más alta ($160 / 400 = 40\\%$), no la tasa de rendimiento ($104 / 160 = 65\\%$).' },
            { id: 'D', text: 'Central, al 24 %', note: '$120 / 500 = 24\\%$ divide los estudiantes matriculados entre el total de solicitantes en lugar de entre los admitidos.' },
            { id: 'E', text: 'Norte y Central empatados al 75 %', note: 'La proporción de Central es $120 / 150 = 4 / 5 = 80\\%$, no $75\\%$.' },
          ],
          answer: 'B',
          workingMd: `El enunciado define la tasa de rendimiento como **matriculados $\\div$ admitidos**:

- **Norte:** $\\frac{150}{200} = \\frac{3}{4} = 75\\%$
- **Central:** $\\frac{120}{150} = \\frac{4}{5} = 80\\%$
- **Harbour:** $\\frac{104}{160} = \\frac{13}{20} = 65\\%$

Central tiene la mayor tasa de rendimiento, con un **80%**.`,
          lesson: 'Subraya el denominador exacto indicado en el enunciado antes de dividir: los distractores en tablas casi siempre combinan el campus correcto con el denominador incorrecto o con el recuento absoluto más alto.',
        },
        {
          id: 'cents-hub-sample-dilution-ph',
          title: 'Dilución de un ácido monoprótico fuerte',
          topic: 'Química: disoluciones, ácidos, bases y pH',
          stemMd:
            'A $25\\,^\\circ\\mathrm{C}$, $10\\,\\mathrm{mL}$ de una disolución acuosa de $\\mathrm{HCl}$ con $\\mathrm{pH} = 2$ se diluyen con agua pura hasta un volumen final de $1.0\\,\\mathrm{L}$. ¿Cuál es el $\\mathrm{pH}$ de la disolución resultante?',
          options: [
            { id: 'A', text: '$3$', note: 'Un aumento de $\\mathrm{pH}$ de $1$ unidad corresponde a una dilución de $10$ veces ($10\\,\\mathrm{mL}$ a $100\\,\\mathrm{mL}$), no a una dilución de $100$ veces hasta $1.0\\,\\mathrm{L}$.' },
            { id: 'B', text: '$4$', note: '' },
            { id: 'C', text: '$5$', note: 'Corresponde a una dilución de $1000$ veces ($[\\mathrm{H^+}] = 10^{-5}\\,\\mathrm{M}$), lo cual requeriría diluir $10\\,\\mathrm{mL}$ hasta $10\\,\\mathrm{L}$.' },
            { id: 'D', text: '$6$', note: 'Suma $4$ unidades en lugar de $2$; $1.0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$ es $100 \\times 10\\,\\mathrm{mL}$, no $10{,}000 \\times 10\\,\\mathrm{mL}$.' },
            { id: 'E', text: '$0.02$', note: 'Divide el propio número del $\\mathrm{pH}$ entre $100$; la dilución escala la concentración molar $[\\mathrm{H^+}]$, mientras que el $\\mathrm{pH} = -\\log_{10}[\\mathrm{H^+}]$ actúa de forma aditiva.' },
          ],
          answer: 'B',
          workingMd: `$\\mathrm{HCl}$ es un ácido monoprótico fuerte, por lo que a $\\mathrm{pH} = 2$ tenemos $[\\mathrm{H^+}]_1 = 10^{-2}\\,\\mathrm{M}$.

Convierte ambos volúmenes a la misma unidad: $V_1 = 10\\,\\mathrm{mL}$ y $V_2 = 1.0\\,\\mathrm{L} = 1000\\,\\mathrm{mL}$. El factor de dilución es $\\frac{1000}{10} = 100$:

$$[\\mathrm{H^+}]_2 = \\frac{10^{-2}\\,\\mathrm{M}}{100} = 10^{-4}\\,\\mathrm{M}$$

Dado que $10^{-4}\\,\\mathrm{M}$ sigue estando dos órdenes de magnitud por encima de la autoionización del agua ($10^{-7}\\,\\mathrm{M}$), $\\mathrm{pH} = -\\log_{10}(10^{-4}) = 4$.`,
          lesson: 'Cada dilución de $10$ veces de un ácido fuerte eleva su $\\mathrm{pH}$ en $1$ unidad (siempre que la concentración final se mantenga muy por encima de $10^{-7}\\,\\mathrm{M}$). Convierte mililitros y litros antes de contar las potencias de diez.',
        },
      ],
    },
  ],
  afterMd: `## Acerca de estos ejemplos

Elaborado por el equipo educativo y de evaluación de UniExamer para esta guía, y publicado el 1 de diciembre de 2026. Son ejercicios originales de enseñanza —nunca preguntas reales de CISIA— y están excluidos del banco de preguntas en vivo para que su lectura no arruine ninguna sesión cronometrada. Para ver un ejemplo resuelto de cada una de las seis secciones del CEnT-S, abre las [preguntas de muestra del CEnT-S con respuestas explicadas](/guides/cent-s-sample-questions).`,
};

export const centSEs: HubContent = {
  headline: 'Preparación para el CEnT-S de CISIA: formato 2026/27, curso gratuito, 70 diapositivas y más de 500 preguntas',
  metaTitle: 'Preparación CEnT-S: Curso, 70 Diapositivas y Test',
  metaDescription:
    'Preparación CISIA CEnT-S (2026/27): curso interactivo gratuito, 70 diapositivas, 500+ preguntas, simulacro de 65 preguntas y temario.',
  leadMd: `**El CEnT-S (*CISIA English Test – Sciences*) es la prueba de acceso unificada en inglés de CISIA para las titulaciones de grado y ciclo único impartidas en inglés en las universidades públicas italianas.** Introducido en noviembre de 2025 para sustituir a los antiguos English TOLC-I, English TOLC-E y English TOLC-F, el CEnT-S 2026/27 consta de **65 preguntas con cinco opciones divididas en seis secciones cronometradas por separado en 140 minutos**: Comprensión lectora (10 en 30 min), Matemáticas (15 en 30 min), Razonamiento sobre textos y datos (15 en 30 min), Biología (10 en 20 min), Química (10 en 20 min) y Física (5 en 10 min), **sin permitir el uso de calculadora**.

La puntuación bruta otorga **+1** por respuesta correcta, **0** por pregunta sin responder y **−0.25** por respuesta incorrecta; al final de cada macroperiodo, CISIA también publica una **puntuación normalizada** ajustada según la dificultad de la prueba, y cada universidad pondera las secciones acordes a su plan de estudios. Comienza de inmediato con nuestro [curso interactivo gratuito de CEnT-S](/courses/cent-s), repasa las [70 diapositivas del curso de CEnT-S](/courses/cent-s/slides), lee [ejemplos de preguntas resueltas para las seis secciones](/guides/cent-s-sample-questions) o realiza el test diagnóstico gratuito de 12 preguntas.`,
  translationNote: {
    title: 'Traducción pendiente de revisión',
    bodyMd: 'Esta página ha sido redactada en español por el equipo educativo y de evaluación de UniExamer a partir de la versión inglesa. Si detectas algún error de idioma o de contenido, [escríbenos](/es/about/support). En caso de duda prevalecen las fuentes oficiales del organismo examinador.',
  },
  status: {
    heading: 'Ciclo CEnT-S 2026/27: macroperiodos, modalidades y normas confirmadas por CISIA',
    checkedOn: '2026-12-01',
    bodyMd: `**Confirmado de primera mano en las páginas del CEnT-S y la normativa oficial de CISIA**

- **Ciclo de convocatorias:** del **1 de noviembre de 2026 al 31 de octubre de 2027** según las enmiendas de octubre de 2026 de CISIA ([estructura y temario](${CISIA_CENT_S_STRUCTURE})).
- **Cinco macroperiodos y fechas de publicación de la puntuación normalizada** ([PDF de normas del CEnT](${CISIA_CENT_RULES_PDF}), arts. 1.4 y 2):
  1. **Noviembre – Diciembre – Enero** → puntuación normalizada publicada antes del **29 de enero**.
  2. **Febrero – Marzo** → puntuación normalizada publicada antes del **31 de marzo**.
  3. **Abril – Mayo** → puntuación normalizada publicada antes del **31 de mayo**.
  4. **Junio – Julio** → puntuación normalizada publicada antes del **30 de julio**.
  5. **Agosto – Septiembre** → puntuación normalizada publicada antes del **17 de septiembre**.
- **Un intento por macroperiodo y tasa de 55 €:** puedes realizar el CEnT-S **como máximo una vez por macroperiodo**, en cualquier universidad y modalidad de examen, abonando una tasa de inscripción no reembolsable de **55 €** ([normas del CEnT](${CISIA_CENT_RULES})).
- **Dos modalidades de realización:** **CEnT@UNI** en las aulas informáticas de las universidades, y **CEnT@HOME** de forma remota a través de una sala virtual de Webex utilizando un ordenador portátil más la cámara de un dispositivo móvil colocada detrás a unos $45^\\circ$ que muestre tu mesa, tus manos, el borde de la pantalla y la puerta cerrada de la habitación. Consulta siempre la convocatoria de admisión de tu universidad (*bando*): algunas instituciones —incluido el **Politecnico di Torino** a partir de 2027/28— aceptan **únicamente CEnT@UNI (presencial)**.
- **Puntuación bruta frente a normalizada:** al terminar la prueba verás inmediatamente tus aciertos brutos por sección; a continuación, CISIA añade un factor de corrección por macroperiodo $(N_{\\text{sección}} - \\sum \\text{coeficientes de facilidad de los ítems})$ por sección al cierre del mismo ([cómo funciona la normalización del CEnT-S](/guides/cent-s-normalised-score-and-macro-periods)).`,
  },
  routes: {
    heading: 'Qué universidades y titulaciones utilizan el CEnT-S (y cuándo necesitas el TOLC o el IMAT en su lugar)',
    bodyMd: `La [página de universidades participantes de CISIA](${CISIA_CENT_S_UNIVERSITIES}) (verificada el 1 de diciembre de 2026) enumera **19 universidades públicas italianas** que utilizan el CEnT-S para las admisiones de 2026/27 — **Politecnico di Milano, Universidad de Roma La Sapienza, Universidad de Padua, Universidad de Milán (La Statale), Milano-Bicocca, Pisa, Trento, Florencia, Pavía, Universidad Libre de Bolzano, Campania Luigi Vanvitelli, Brescia, Mesina, Perugia, Trieste, Udine, Chieti-Pescara, Cassino y Teramo**—, uniéndose el **Politecnico di Torino** a partir de la convocatoria internacional de **2027/28** ([guía de transición de PoliTo](/exams/politecnico-di-torino-til)).

- **Ingenierías, Informática, Ciencias, Economía, Farmacia, Biología y Psicología impartidas en inglés:** consulta el *bando* de la titulación para comprobar si exige el **CEnT-S**, qué secciones pondera (muchas ramas de ingeniería y economía otorgan gran peso a Matemáticas y Razonamiento y un peso nulo a Biología/Química, mientras que farmacia y biociencias ponderan Biología y Química) y si se acepta la modalidad **CEnT@HOME** junto con **CEnT@UNI**.
- **Medicina, Odontología y Veterinaria impartidas en inglés en universidades públicas:** estas titulaciones **no** utilizan el CEnT-S; la admisión se realiza a través de la prueba nacional **IMAT** (60 preguntas en 100 minutos, +1.5 / 0 / −0.4). Prepárate en nuestro [centro del IMAT](/es/exams/imat) y nuestro [curso gratuito de IMAT](/courses/imat).
- **Grados impartidos en italiano:** los programas en lengua italiana siguen utilizando las pruebas italianas **TOLC-I, TOLC-E y TOLC-F** de CISIA. Prepárate en nuestro [centro de los TOLC de CISIA](/exams/cisia-tolc).`,
  },
  samples: {
    id: 'samples',
    heading: 'Preguntas de muestra resueltas del CEnT-S',
    introMd:
      'Intenta resolver cada pregunta de cinco opciones sin calculadora antes de abrir la explicación paso a paso y el análisis de los distractores.',
    set: centSHubSamplesEs,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Cómo prepararse para el CEnT-S: un plan de ocho semanas',
    bodyMd: `**Paso cero: lee el *bando* de tu universidad de destino antes de estudiar.** Matemáticas (15 preguntas) y Razonamiento sobre textos y datos (15 preguntas) suman un total de **30 de las 65 preguntas (46%)**, y Comprensión lectora añade **10 más (62% entre esas tres secciones)**. Confirma cómo pondera tu grado Biología (10), Química (10) y Física (5) para que tus horas de estudio coincidan con su fórmula de baremación. Ninguna puntuación de práctica puede predecir la puntuación normalizada por cohortes de CISIA.

1. **Semanas 1 y 2: Fundamentos cuantitativos y de razonamiento (sin cronómetro).** Completa las Unidades 1, 3 y 4 de nuestro [curso interactivo gratuito de CEnT-S](/courses/cent-s), repasando las Diapositivas 1 a 40 de la [presentación de 70 diapositivas del CEnT-S](/courses/cent-s/slides), y practica series de ejercicios sin límite de tiempo en [Matemáticas](/es/practice/cent-s?domain=cents-mathematics) y [Razonamiento sobre textos y datos](/es/practice/cent-s?domain=cents-reasoning-data) solo con papel y bolígrafo.
2. **Semanas 3 y 4: Comprensión lectora y las tres ciencias.** Trabaja las Unidades 2, 5, 6 y 7 del [curso de CEnT-S](/courses/cent-s) (Diapositivas 41 a 70 de la [presentación](/courses/cent-s/slides)), y practica luego [Comprensión lectora](/es/practice/cent-s?domain=cents-reading), [Biología](/es/practice/cent-s?domain=cents-biology), [Química](/es/practice/cent-s?domain=cents-chemistry) y [Física](/es/practice/cent-s?domain=cents-physics), priorizando las ciencias a las que tu *bando* otorgue mayor peso.
3. **Semanas 5 y 6: Secciones cronometradas individuales (cronómetros estrictos por sección).** Realiza secciones individuales cronometradas (` +
      '30 min para Lectura, Matemáticas y Razonamiento; 20 min para Biología y Química; 10 min para Física' +
      `). Como los minutos no utilizados nunca se acumulan para la siguiente sección, practica un ritmo de dos pasadas dentro de cada sección: asegura primero las preguntas sencillas y rápidas en 90 segundos, marca los cálculos complejos para los minutos restantes y responde siempre que elimines al menos una opción ([guía de adivinación y normalización](/guides/cent-s-normalised-score-and-macro-periods)).
4. **Semanas 7 y 8: Simulacros completos de 65 preguntas y 140 minutos y revisión de errores.** Realiza dos o tres simulacros completos del CEnT-S en una sola sesión de 140 minutos bajo las normas reales de examen (papel en blanco y bolígrafo, sin calculadora), repasa cada pregunta fallada en tu cuaderno de errores y utiliza la [presentación de 70 diapositivas del CEnT-S](/courses/cent-s/slides) como tu lista de comprobación final de fórmulas y trampas en las últimas 48 horas. Recuerda: dispones de **un único intento por macroperiodo**, así que reserva tu macroperiodo objetivo con antelación en el [calendario de CISIA](${CISIA_CALENDAR}).`,
  },
  updatedOn: '2026-12-02',
  sources: [
    { label: 'Estructura y temario del CEnT-S (Enmiendas de octubre de 2026, ciclo 2026/27)', url: CISIA_CENT_S_STRUCTURE, publisher: 'CISIA' },
    { label: 'Normas del CEnT — PDF de regulación oficial (puntuación, normalización, macroperiodos, conducta)', url: CISIA_CENT_RULES_PDF, publisher: 'CISIA' },
    { label: 'Normas del CEnT (intentos por macroperiodo, tasa de 55 € y reglas de inscripción)', url: CISIA_CENT_RULES, publisher: 'CISIA' },
    { label: 'Todo sobre el CEnT (propósito, TOLC en inglés sustituidos, CEnT@UNI y CEnT@HOME)', url: CISIA_CENT_PAGE, publisher: 'CISIA' },
    { label: 'Universidades que aceptan el CEnT-S', url: CISIA_CENT_S_UNIVERSITIES, publisher: 'CISIA' },
    { label: 'Calendario de pruebas CEnT y TOLC de CISIA', url: CISIA_CALENDAR, publisher: 'CISIA' },
  ],
};
