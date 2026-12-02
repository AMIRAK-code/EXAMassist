import type { HubContent } from '../hub-content';
import {
  IMAT_REFORM_EXCLUSION,
  MUR_IMAT_ANNEXES_2026,
  MUR_IMAT_DECREE_2026,
  MUR_IMAT_PLACES_2026,
  MUR_IMAT_PLACES_UPDATE_2026,
  MUR_IMAT_SYLLABUS_2026,
  UNIVERSITALY,
} from '../official-links';

/**
 * El centro IMAT: las normas para 2026/27 del D.M. 1005 del 6 de agosto de 2026 y sus
 * anexos, consultadas de primera mano el 3 de noviembre de 2026 (docs/research/imat.md),
 * dónde se encuentra el próximo ciclo, qué grados utilizan la prueba y un plan de
 * estudio enlazado con la práctica. Los ejemplos resueltos se encuentran en
 * /guides/imat-sample-questions, que el centro enumera entre sus guías, por lo que no
 * se repiten aquí.
 *
 * Las plazas corresponden a la Tabella B del ministerio. El total para extracomunitarios
 * tras el D.M. 1472 es nuestra propia suma de la tabla modificada, y así se indica en
 * la página.
 */

export const imatEs: HubContent = {
  headline: 'Preparación para el IMAT: la prueba de acceso a medicina en inglés',
  metaTitle: 'Preparación IMAT: Formato, Curso, Plazas y Práctica',
  leadMd: `**El IMAT es la prueba de acceso a los grados impartidos en inglés en Medicina y Cirugía, Odontología y Veterinaria en las universidades italianas.** Consiste en una única prueba en papel de 60 preguntas con cinco opciones en 100 minutos, redactada en inglés por el Ministerio de Universidades e Investigación (MUR) y gestionada por CINECA: 4 preguntas de comprensión lectora y conocimientos adquiridos en los estudios, 5 de razonamiento lógico y problemas, 23 de biología, 15 de química y 13 de física y matemáticas. Una respuesta correcta suma 1,5 puntos, una incorrecta resta −0,4 y una en blanco suma 0, sobre un total de 90. Los candidatos de la UE, y los extracomunitarios residentes en Italia, necesitan al menos 20 puntos para entrar en la clasificación; las plazas se asignan por clasificación nacional.

La reforma de 2025 que sustituyó la prueba de acceso por un primer semestre abierto, el *semestre filtro*, solo abarca los grados impartidos en italiano. El IMAT de 2026/27 se celebró el 29 de septiembre de 2026; las normas para 2027/28 no se habían publicado cuando lo consultamos por última vez, el 3 de noviembre de 2026.`,
  status: {
    heading: 'Admisión 2027/28: qué está confirmado y qué no',
    checkedOn: '2026-11-03',
    bodyMd: `**Confirmado por el ministerio**

- Los grados impartidos en inglés quedan fuera de la reforma de 2025: el decreto que introdujo el *semestre filtro* establece que sus normas no se aplican a los programas impartidos en inglés ([D.Lgs. 71/2025, art. 8, en italiano](${IMAT_REFORM_EXCLUSION})).
- Para 2026/27 la admisión se realizó mediante el IMAT conforme al [D.M. 1005 del 6 de agosto de 2026](${MUR_IMAT_DECREE_2026}), con el mismo formato, puntuación y [temario](${MUR_IMAT_SYLLABUS_2026}) que en 2025/26.
- Novedad en 2026/27: al inscribirse, cada candidato eligió Medicina y Cirugía junto con Odontología, **o bien** Veterinaria, sin poder cambiarlo tras el cierre de la inscripción. Hubo dos clasificaciones nacionales, una para cada vía.
- La prueba se celebró el 29 de septiembre de 2026 a las 13:30 (hora italiana), tras la inscripción en [Universitaly](${UNIVERSITALY}) del 26 de agosto al 9 de septiembre.

**Aún no publicado**

- El decreto para 2027/28: la fecha, el plazo de inscripción, las plazas y si cambian el formato, la puntuación o el umbral de 20 puntos. Tanto el decreto de 2025 como el de 2026 se firmaron a principios de agosto, unas siete semanas antes de la prueba.
- La tasa de inscripción, que se anuncia en Universitaly cuando se abre el plazo de inscripción.`,
  },
  routes: {
    heading: 'Qué grados y universidades admiten mediante el IMAT',
    bodyMd: `Una misma prueba sirve para los tres grados y es igual en todas las sedes. En 2026/27 la [tabla de plazas](${MUR_IMAT_PLACES_2026}) del ministerio recogía:

- **Medicina y Cirugía:** 28 entradas, en Bari, Bolonia, Cagliari, Campania Vanvitelli (Nápoles), Catania, Cattolica (Roma y Bolzano), Florencia, Humanitas (Pieve Emanuele, dos entradas), Mesina, Milán, Milano-Bicocca (Bérgamo), Nápoles Federico II, Neuromed (Pozzilli), Padua (Padua MedTech y Venecia), Parma (Plasencia), Pavía, Politecnica delle Marche (Ancona), Roma La Sapienza, Roma Tor Vergata (Roma y Tirana), Turín (Orbassano), UniCamillus (Roma), San Raffaele (Milán) y Campus Bio-Medico (Roma, dos programas). En total, 2.430 plazas para candidatos de la UE y extracomunitarios residentes en Italia, y 1.362 para extracomunitarios residentes en el extranjero; el [D.M. 1472 del 30 de octubre de 2026](${MUR_IMAT_PLACES_UPDATE_2026}) añadió 5 más en Florencia, lo que según nuestra cuenta hace 1.367.
- **Odontología:** Roma La Sapienza y Siena, 49 plazas más 11 para candidatos extracomunitarios residentes en el extranjero.
- **Veterinaria:** Bolonia (Ozzano dell'Emilia) y Nápoles Federico II, 63 plazas más 7.

Algunos programas seguían en proceso de acreditación y sus plazas dependían de ello. Los candidatos extracomunitarios residentes en el extranjero necesitan una puntuación superior a 0 en lugar de 20, y compiten únicamente por las plazas de la universidad en la que se preinscribieron. Cada universidad publica su propia convocatoria antes de la prueba; léela para tu programa.`,
  },
  detailsNote: {
    title: 'Estas son las normas de 2026/27',
    bodyMd: `Los datos siguientes proceden del [D.M. 1005 del 6 de agosto de 2026](${MUR_IMAT_DECREE_2026}) y [sus anexos](${MUR_IMAT_ANNEXES_2026}), correspondientes a la prueba celebrada el 29 de septiembre de 2026. Hasta que se publique el decreto de 2027/28, son la mejor referencia para la próxima convocatoria, pero no una garantía de ella.`,
  },
  studyPlan: {
    id: 'study-plan',
    heading: 'Preparación para el IMAT: un plan de estudio de ocho semanas',
    bodyMd: `**Biología y química suponen 38 de las 60 preguntas**, así que ahí es donde debes dedicar la mayor parte de tus horas. La prueba es en inglés: si estudiaste las ciencias en italiano, aprende los términos en inglés sobre la marcha. Nuestras preguntas de práctica pueden mostrarse en italiano mientras estudias, pero la simulación completa es siempre en inglés, como la prueba real. Ninguna puntuación de práctica, incluida la nuestra, puede predecir tu resultado en el IMAT ni tu posición en la clasificación.

1. **Semanas 1–3: biología y química, sin límite de tiempo.** Repasa el [temario](${MUR_IMAT_SYLLABUS_2026}) y nuestro [curso gratuito de IMAT](/courses/imat) tema por tema, practicando a medida que avanzas: [biología](/es/practice/imat?domain=imat-biology) y [química](/es/practice/imat?domain=imat-chemistry). Anota por qué fallaste cada pregunta, no solo que la fallaste.
2. **Semanas 4–5: física, matemáticas y razonamiento.** Practica [física y matemáticas](/es/practice/imat?domain=imat-physics-maths), [razonamiento lógico](/es/practice/imat?domain=imat-logic) y [comprensión lectora y cultura general](/es/practice/imat?domain=imat-reading-knowledge). Haz todos los cálculos a mano: no se permite calculadora.
3. **Semanas 6–7: bloques mixtos a contrarreloj.** El ritmo real es de 100 minutos para 60 preguntas: aproximadamente 1 minuto y 40 segundos por pregunta. Fija ya tu criterio para responder al azar: una respuesta a ciegas entre cinco opciones vale −0,02 puntos de media, pero en cuanto puedes descartar una opción pasa a valer +0,075, así que responde siempre que puedas eliminar alguna.
4. **Semana 8: simulaciones completas.** Dos simulaciones de 60 preguntas en 100 minutos, de una sola vez cada una, con unos días de diferencia y la misma revisión posterior. Nuestros [ejemplos resueltos del IMAT](/guides/imat-sample-questions) muestran cómo es una buena revisión.

Si dispones de menos tiempo, mantén el orden y acorta cada fase: primero las materias de mayor peso, después el control del tiempo y por último una simulación completa.`,
  },
  updatedOn: '2026-12-02',
  translationNote: {
    title: 'Traducción pendiente de revisión',
    bodyMd: 'Esta página ha sido redactada en español por el equipo educativo y de evaluación de UniExamer a partir de la versión inglesa. Si detectas algún error de idioma o de contenido, [escríbenos](/es/about/support). En caso de duda prevalecen las fuentes oficiales del organismo examinador.',
  },
  sources: [
    { label: 'D.M. 1005 del 6 de agosto de 2026: IMAT 2026/27 (en italiano)', url: MUR_IMAT_DECREE_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1005/2026, Anexos 1–3: desarrollo de la prueba, inscripción y clasificaciones', url: MUR_IMAT_ANNEXES_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1005/2026, Anexo A: temario', url: MUR_IMAT_SYLLABUS_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1005/2026, Tabla B: plazas', url: MUR_IMAT_PLACES_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.M. 1472 del 30 de octubre de 2026: cinco plazas más en Florencia', url: MUR_IMAT_PLACES_UPDATE_2026, publisher: 'Ministero dell’Università e della Ricerca' },
    { label: 'D.Lgs. 71/2025, art. 8: la reforma no se aplica a los grados en inglés', url: IMAT_REFORM_EXCLUSION, publisher: 'Normattiva' },
    { label: 'Universitaly: inscripción, puntuaciones y clasificaciones', url: UNIVERSITALY, publisher: 'Ministero dell’Università e della Ricerca' },
  ],
};
