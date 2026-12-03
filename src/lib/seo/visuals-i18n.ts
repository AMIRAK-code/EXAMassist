import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/locales';

export interface VisualCopy {
  alt: string;
  caption: string;
}

export type DirectoryVisualKey = 'exams' | 'courses' | 'guides';
export type AuthorityVisualKey = 'howScoringWorks' | 'editorialStandards';

function pickLocale(locale?: string): Locale {
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
}

const DIRECTORY_COPY: Record<Locale, Record<DirectoryVisualKey, VisualCopy>> = {
  en: {
    exams: {
      alt: 'Architectural blueprint illustration of university courtyard arches and timed geometric compass dials for admission test preparation',
      caption: 'Admission test specifications verified first-hand against each test maker’s published rules.',
    },
    courses: {
      alt: 'Technical blueprint illustration of an open study notebook, geometric polyhedra, parabolic field lines and brass drafting dividers',
      caption: 'Free self-paced study courses covering the mathematics, logic, reading and science syllabuses.',
    },
    guides: {
      alt: 'Architectural blueprint illustration of probability scales, decision-tree pathways and logical Venn intersections on drafting grid paper',
      caption: 'Source-backed guides on scoring arithmetic, section changes and test-day strategy.',
    },
  },
  it: {
    exams: {
      alt: 'Illustrazione tecnica su carta millimetrata con archi di cortile universitario e quadranti geometrici per la preparazione ai test di ammissione',
      caption: 'Specifiche dei test di ammissione verificate direttamente sui regolamenti ufficiali degli enti erogatori.',
    },
    courses: {
      alt: 'Illustrazione su tavola tecnica di un quaderno di studio aperto, poliedri geometrici, linee di campo paraboliche e compasso in ottone',
      caption: 'Corsi gratuiti e autonomi sui programmi di matematica, logica, comprensione del testo e scienze.',
    },
    guides: {
      alt: 'Illustrazione tecnica di bilance di probabilità, alberi decisionali e intersezioni logiche di Venn su carta da disegno',
      caption: 'Guide basate sulle fonti ufficiali su penalità di punteggio, struttura delle sezioni e strategia d’esame.',
    },
  },
  fr: {
    exams: {
      alt: 'Illustration technique sur papier quadrillé d’arcades universitaires et de cadrans géométriques chronométrés pour la préparation aux concours d’admission',
      caption: 'Spécifications des tests d’admission vérifiées directement auprès des règlements publiés par chaque organisme.',
    },
    courses: {
      alt: 'Illustration technique d’un cahier d’étude ouvert, de polyèdres géométriques, de courbes paraboliques et d’un compas en laiton',
      caption: 'Cours gratuits en libre accès couvrant les programmes de mathématiques, logique, compréhension écrite et sciences.',
    },
    guides: {
      alt: 'Illustration technique d’une balance de probabilités, d’arbres de décision et de diagrammes de Venn sur papier à dessin quadrillé',
      caption: 'Guides sourcés sur le calcul des pénalités, l’évolution des épreuves et la gestion du temps.',
    },
  },
  es: {
    exams: {
      alt: 'Ilustración técnica sobre papel cuadriculado de arcos universitarios y diales geométricos cronometrados para la preparación de pruebas de admisión',
      caption: 'Especificaciones de los exámenes de admisión verificadas directamente en las páginas oficiales de cada entidad.',
    },
    courses: {
      alt: 'Ilustración técnica de un cuaderno de estudio abierto, poliedros geométricos, curvas parabólicas y compás de latón',
      caption: 'Cursos gratuitos y a tu ritmo que cubren los temarios de matemáticas, lógica, lectura y ciencias.',
    },
    guides: {
      alt: 'Ilustración técnica de balanzas de probabilidad, árboles de decisión e intersecciones lógicas de Venn sobre papel de dibujo',
      caption: 'Guías respaldadas por fuentes oficiales sobre puntuación negativa, cambios de formato y estrategia de examen.',
    },
  },
  tr: {
    exams: {
      alt: 'Üniversite kabul sınavlarına hazırlık için üniversite avlusu kemerleri ve zaman ayarlı geometrik pergel kadranlarının teknik çizim illüstrasyonu',
      caption: 'Her sınav kurumunun yayımladığı resmi kurallara göre doğrudan doğrulanmış kabul sınavı şartnameleri.',
    },
    courses: {
      alt: 'Açık çalışma defteri, geometrik çokyüzlüler, parabolik alan çizgileri ve pirinç pergel içeren teknik plan illüstrasyonu',
      caption: 'Matematik, mantık, okuduğunu anlama ve fen müfredatlarını kapsayan ücretsiz bireysel çalışma kursları.',
    },
    guides: {
      alt: 'Kareli teknik çizim kağıdı üzerinde olasılık terazisi, karar ağacı yolları ve mantıksal Venn kesişimleri illüstrasyonu',
      caption: 'Puanlama aritmetiği, bölüm değişiklikleri ve sınav günü stratejisi üzerine resmi kaynaklı rehberler.',
    },
  },
  pl: {
    exams: {
      alt: 'Ilustracja techniczna arkad dziedzińca uniwersyteckiego i geometrycznych tarcz zegarowych do przygotowania do egzaminów wstępnych',
      caption: 'Specyfikacje egzaminów wstępnych zweryfikowane bezpośrednio na podstawie oficjalnych regulaminów organizatorów.',
    },
    courses: {
      alt: 'Ilustracja techniczna otwartego zeszytu, wielościanów geometrycznych, linii parabolicznych i mosiężnego cyrkla na papierze kreślarskim',
      caption: 'Bezpłatne kursy do samodzielnej nauki obejmujące matematykę, logikę, czytanie ze zrozumieniem i nauki ścisłe.',
    },
    guides: {
      alt: 'Ilustracja techniczna szali prawdopodobieństwa, drzew decyzyjnych i diagramów Venna na papierze milimetrowym',
      caption: 'Oparte na oficjalnych źródłach przewodniki po punktacji ujemnej, zmianach formatu i strategii egzaminacyjnej.',
    },
  },
};

const AUTHORITY_COPY: Record<Locale, Record<AuthorityVisualKey, VisualCopy>> = {
  en: {
    howScoringWorks: {
      alt: 'Technical blueprint illustration of a precision metrological balance scale, Gaussian probability curves and chronometer dial on drafting grid paper',
      caption: 'Raw points, wrong-answer penalties and pacing metrics verified per exam — with no invented scaled scores or percentiles.',
    },
    editorialStandards: {
      alt: 'Technical blueprint illustration of two independent brass drafting compasses verifying a geometric construction under an inspection loupe',
      caption: 'Every practice question is original work solved blind by an independent reviewer before publication.',
    },
  },
  it: {
    howScoringWorks: {
      alt: 'Illustrazione tecnica di una bilancia metrologica di precisione, curve di distribuzione e quadrante cronometrico su carta millimetrata',
      caption: 'Punteggi grezzi, penalità per risposta errata e tempi per argomento verificati su ogni esame, senza punteggi scalati inventati.',
    },
    editorialStandards: {
      alt: 'Illustrazione tecnica di due compassi in ottone indipendenti che verificano la stessa costruzione geometrica sotto una lente d’ispezione',
      caption: 'Ogni quesito è originale e risolto alla cieca da un revisore indipendente prima della pubblicazione.',
    },
  },
  fr: {
    howScoringWorks: {
      alt: 'Illustration technique d’une balance métrologique de précision, de courbes de distribution et d’un cadran chronométrique sur papier quadrillé',
      caption: 'Scores bruts, pénalités par réponse fausse et rythme par thème vérifiés pour chaque examen, sans scores calibrés inventés.',
    },
    editorialStandards: {
      alt: 'Illustration technique de deux compas en laiton indépendants vérifiant une même construction géométrique sous une loupe de contrôle',
      caption: 'Chaque question d’entraînement est originale et résolue à l’aveugle par un relecteur indépendant avant publication.',
    },
  },
  es: {
    howScoringWorks: {
      alt: 'Ilustración técnica de una balanza metrológica de precisión, curvas de distribución y dial cronométrico sobre papel cuadriculado',
      caption: 'Puntos directos, penalizaciones por error y tiempos por tema verificados en cada examen, sin puntuaciones escaladas inventadas.',
    },
    editorialStandards: {
      alt: 'Ilustración técnica de dos compases de latón independientes verificando una misma construcción geométrica bajo una lupa de inspección',
      caption: 'Cada pregunta de práctica es original y se resuelve a ciegas por un revisor independiente antes de su publicación.',
    },
  },
  tr: {
    howScoringWorks: {
      alt: 'Kareli çizim kağıdı üzerinde hassas metrolojik terazi, olasılık eğrileri ve kronometre kadranı teknik illüstrasyonu',
      caption: 'Her sınav için doğrulanmış ham puanlar, yanlış cevap cezaları ve süre ölçümleri — uydurma ölçekli puan veya yüzdelik dilim yok.',
    },
    editorialStandards: {
      alt: 'Büyüteç altında aynı geometrik çizimi doğrulayan iki bağımsız pirinç pergelin teknik plan illüstrasyonu',
      caption: 'Her çalışma sorusu özgündür ve yayımlanmadan önce bağımsız bir incelemeci tarafından kör çözümü yapılarak doğrulanır.',
    },
  },
  pl: {
    howScoringWorks: {
      alt: 'Ilustracja techniczna precyzyjnej wagi metrologicznej, krzywych rozkładu i tarczy chronometru na papierze kreślarskim',
      caption: 'Punkty surowe, punkty ujemne za błędne odpowiedzi i tempo pracy zweryfikowane dla każdego egzaminu — bez zmyślonych wyników skalowanych.',
    },
    editorialStandards: {
      alt: 'Ilustracja techniczna dwóch niezależnych mosiężnych cyrkli weryfikujących tę samą konstrukcję geometryczną pod lupą kontrolną',
      caption: 'Każde pytanie treningowe jest autorskie i przed publikacją rozwiązywane na ślepo przez niezależnego recenzenta.',
    },
  },
};

const EXAM_EDITORIAL_THEMES_EN: Record<string, string> = {
  'bocconi-online-test': 'Architectural blueprint illustration of Milanese university arches, three-item screen frames, algebraic curves and a timing dial for the Online Bocconi Test',
  'bocconi-master': 'Technical blueprint illustration of an architectural rotunda, quantitative optimization matrix and decision pathways for the Bocconi Master’s admission test',
  'digital-sat': 'Architectural blueprint illustration of two-stage adaptive module routing pathways, parabolic coordinate geometry and compass rings for the Digital SAT',
  'enhanced-act': 'Technical blueprint illustration uniting reading codex pages, coordinate geometry, laboratory flask section and timing rings for the Enhanced ACT',
  lsat: 'Classical courthouse colonnade and deductive Venn logic pathways drawn on architectural blueprint grid paper for LSAT preparation',
  gmat: 'Isometric analytical blueprint illustration of multi-axis data coordinate planes, network nodes and slide-rule rings for the GMAT Focus Edition',
  gre: 'Neoclassical library cupola in architectural cross-section flanked by Euclidean polyhedra and analytical reasoning branches for the GRE General Test',
  'politecnico-di-torino-til': 'Architectural elevation blueprint inspired by Turin colonnades, isometric projection planes and drafting instruments for Politecnico di Torino Engineering admission (TOLC-I, CEnT-S and TIL)',
  'cisia-tolc': 'Three interconnected Italian university cloister arches framing engineering gears, economic equilibrium curves and molecular geometry for CISIA TOLC',
  'cisia-cent-s': 'Six-sector scientific blueprint compass uniting reading, analytic geometry, formal logic, cell division, stoichiometry and mechanics for CISIA CEnT-S',
  imat: 'Italian anatomical theatre arches in architectural perspective framing a DNA double helix, cellular geometry and atomic orbitals for the IMAT',
};

const EXAM_EDITORIAL_TEMPLATES: Record<
  Exclude<Locale, 'en'>,
  { alt: (examName: string, publisher: string) => string; caption: (examName: string, publisher: string, verifiedOn: string) => string }
> = {
  it: {
    alt: (examName, publisher) =>
      `Illustrazione tecnica su carta millimetrata della struttura d’esame, delle aree disciplinari e della gestione del tempo per ${examName} (${publisher})`,
    caption: (examName, publisher, verifiedOn) =>
      `Preparazione indipendente per ${examName}: formato, punteggio e argomenti verificati sulle pagine ufficiali di ${publisher} (${verifiedOn}).`,
  },
  fr: {
    alt: (examName, publisher) =>
      `Illustration technique sur papier quadrillé de l’architecture d’épreuve, des domaines évalués et du chronométrage pour ${examName} (${publisher})`,
    caption: (examName, publisher, verifiedOn) =>
      `Préparation indépendante au ${examName} : structure, barème et programme vérifiés d’après ${publisher} (${verifiedOn}).`,
  },
  es: {
    alt: (examName, publisher) =>
      `Ilustración técnica sobre papel cuadriculado de la estructura, áreas temáticas y control del tiempo para ${examName} (${publisher})`,
    caption: (examName, publisher, verifiedOn) =>
      `Preparación independiente para ${examName}: secciones, puntuación y temario verificados según ${publisher} (${verifiedOn}).`,
  },
  tr: {
    alt: (examName, publisher) =>
      `${examName} (${publisher}) sınav yapısı, konu alanları ve süre yönetimi için kareli kağıt üzerinde teknik plan illüstrasyonu`,
    caption: (examName, publisher, verifiedOn) =>
      `${examName} için bağımsız hazırlık: ${publisher} resmi kaynaklarına göre doğrulanmış sınav formatı ve puanlama (${verifiedOn}).`,
  },
  pl: {
    alt: (examName, publisher) =>
      `Ilustracja techniczna na papierze kreślarskim przedstawiająca strukturę, zakres materiału i limit czasu egzaminu ${examName} (${publisher})`,
    caption: (examName, publisher, verifiedOn) =>
      `Niezależne przygotowanie do ${examName}: struktura, punktacja i zakres materiału zweryfikowane na podstawie źródeł ${publisher} (${verifiedOn}).`,
  },
};

const EXAM_INFOGRAPHIC_TEMPLATES: Record<
  Exclude<Locale, 'en'>,
  { alt: (examName: string, publisher: string) => string; caption: (examName: string, publisher: string, verifiedOn: string) => string }
> = {
  it: {
    alt: (examName, publisher) =>
      `Schema riepilogativo di struttura, tempi per sezione e regole di punteggio per ${examName}, verificato su ${publisher}`,
    caption: (examName, publisher, verifiedOn) =>
      `Riepilogo di sezioni, tempi e calcolo del punteggio per ${examName}, verificato su ${publisher} (${verifiedOn}).`,
  },
  fr: {
    alt: (examName, publisher) =>
      `Schéma récapitulatif du format, du minutage par section et du barème pour ${examName}, vérifié auprès de ${publisher}`,
    caption: (examName, publisher, verifiedOn) =>
      `Synthèse de la structure et du barème du ${examName}, vérifiée auprès de ${publisher} (${verifiedOn}).`,
  },
  es: {
    alt: (examName, publisher) =>
      `Esquema de formato, tiempos por sección y reglas de puntuación de ${examName}, verificado frente a ${publisher}`,
    caption: (examName, publisher, verifiedOn) =>
      `Resumen de estructura y puntuación de ${examName}, verificado con las páginas de ${publisher} (${verifiedOn}).`,
  },
  tr: {
    alt: (examName, publisher) =>
      `${publisher} verilerine göre doğrulanmış ${examName} bölüm süreleri, soru dağılımı ve puanlama şeması`,
    caption: (examName, publisher, verifiedOn) =>
      `${examName} bölüm yapısı ve puanlama özeti — ${publisher} kaynaklarıyla doğrulandı (${verifiedOn}).`,
  },
  pl: {
    alt: (examName, publisher) =>
      `Schemat formatu, limitów czasu w sekcjach i zasad punktacji egzaminu ${examName}, zweryfikowany według ${publisher}`,
    caption: (examName, publisher, verifiedOn) =>
      `Podsumowanie struktury i punktacji ${examName}, zweryfikowane na stronach ${publisher} (${verifiedOn}).`,
  },
};

const COURSE_EDITORIAL_EN: Record<string, VisualCopy> = {
  bocconi: {
    alt: 'Architectural blueprint illustration of Milanese university colonnades, algebraic parabolas, Venn logic sets and proportional dividers for the Bocconi bachelor’s course',
    caption: 'Free self-paced course covering every mathematics, reading, numerical reasoning and critical-thinking topic on the Online Bocconi Test.',
  },
  'bocconi-master': {
    alt: 'Technical blueprint illustration of quantitative optimization contours, management decision trees and geometric equilibrium for the Bocconi master’s course',
    caption: 'Structured lessons across quantitative reasoning, data interpretation, critical reasoning and foundational management topics.',
  },
  'cent-s': {
    alt: 'Scientific blueprint illustration uniting cellular biology, molecular crystal lattices, projectile mechanics and analytic geometry for the CISIA CEnT-S course',
    caption: 'Complete free syllabus course across Reading, Mathematics, Reasoning on texts and data, Biology, Chemistry and Physics.',
  },
  imat: {
    alt: 'Medical and scientific blueprint illustration of a DNA double helix, organic chemistry rings, optical rays and cellular structure for the IMAT course',
    caption: 'Free syllabus-aligned course covering Biology, Chemistry, Physics, Mathematics and Logical Reasoning for the IMAT.',
  },
  'polito-physics-ii': {
    alt: 'Technical blueprint illustration of dipole electric and magnetic field curves, orthogonal electromagnetic waves and polarization rings for Physics II',
    caption: 'University-level lessons on electrostatics, magnetostatics, Maxwell’s equations, circuits and electromagnetic wave optics.',
  },
  gre: {
    alt: 'Architectural blueprint illustration of inscribed Euclidean solids, balanced analytical comparison scales and hyperbolic curves for the GRE course',
    caption: 'Free structured course covering Quantitative Comparison, problem solving, data interpretation and Verbal Reasoning.',
  },
  gmat: {
    alt: 'Technical blueprint illustration of radial data charts, directed decision networks and precision set-squares for the GMAT Focus Edition course',
    caption: 'Step-by-step lessons across Quantitative Reasoning, Verbal Reasoning and Data Insights on the GMAT Focus Edition.',
  },
  'tolc-i': {
    alt: 'Engineering blueprint illustration of a triangulated truss, vector force parallelogram, interlocking gears and brass calipers for the TOLC-I course',
    caption: 'Free course covering Mathematics, Logic, Sciences and Reading Comprehension for the CISIA TOLC-I engineering admission test.',
  },
  'tolc-e': {
    alt: 'Economics blueprint illustration of supply-and-demand equilibrium curves, probability trees and proportion dials for the TOLC-E course',
    caption: 'Free course covering Logic, Reading Comprehension and Mathematics for the CISIA TOLC-E economics admission test.',
  },
  'tolc-f': {
    alt: 'Pharmacy and chemistry blueprint illustration of volumetric glassware, helical condenser coils, organic rings and prism optics for the TOLC-F course',
    caption: 'Free course covering Biology, Chemistry, Mathematics, Physics and Logic for the CISIA TOLC-F pharmacy admission test.',
  },
};

const COURSE_EDITORIAL_IT: Record<string, VisualCopy> = {
  imat: {
    alt: 'Illustrazione tecnica su carta millimetrata con doppia elica del DNA, anelli di chimica organica, raggi ottici e struttura cellulare per il corso IMAT',
    caption: 'Corso gratuito completo su Biologia, Chimica, Fisica, Matematica e Ragionamento logico per il test IMAT di Medicina e Odontoiatria.',
  },
  'cent-s': {
    alt: 'Illustrazione scientifica su tavola tecnica con biologia cellulare, reticoli molecolari, cinematica e geometria analitica per il corso CISIA CEnT-S',
    caption: 'Corso gratuito completo su Comprensione del testo, Matematica, Ragionamento su testi e dati, Biologia, Chimica e Fisica per il CEnT-S.',
  },
};

export function directoryVisualCopy(key: DirectoryVisualKey, locale?: string): VisualCopy {
  const lang = pickLocale(locale);
  return DIRECTORY_COPY[lang][key];
}

export function authorityVisualCopy(key: AuthorityVisualKey, locale?: string): VisualCopy {
  const lang = pickLocale(locale);
  return AUTHORITY_COPY[lang][key];
}

export function examEditorialCopy(
  hubSlug: string,
  examName: string,
  publisher: string,
  verifiedOn: string,
  locale?: string,
): VisualCopy {
  const lang = pickLocale(locale);
  if (lang === 'en') {
    return {
      alt:
        EXAM_EDITORIAL_THEMES_EN[hubSlug] ??
        `Architectural blueprint illustration of exam structure, timing and syllabus geometry for ${examName}`,
      caption: `Independent ${examName} preparation: rules, timing and scoring verified against ${publisher} (${verifiedOn}).`,
    };
  }
  const tpl = EXAM_EDITORIAL_TEMPLATES[lang];
  return {
    alt: tpl.alt(examName, publisher),
    caption: tpl.caption(examName, publisher, verifiedOn),
  };
}

export function examInfographicCopy(
  examName: string,
  publisher: string,
  verifiedOn: string,
  locale?: string,
): VisualCopy {
  const lang = pickLocale(locale);
  if (lang === 'en') {
    return {
      alt: `${examName} format, section timing and scoring blueprint verified against ${publisher}`,
      caption: `${examName} structure and scoring summary, verified against ${publisher} (${verifiedOn}).`,
    };
  }
  const tpl = EXAM_INFOGRAPHIC_TEMPLATES[lang];
  return {
    alt: tpl.alt(examName, publisher),
    caption: tpl.caption(examName, publisher, verifiedOn),
  };
}

export function courseEditorialCopy(courseSlug: string, courseTitle: string, locale?: string): VisualCopy {
  const lang = pickLocale(locale);
  if (lang === 'it' && COURSE_EDITORIAL_IT[courseSlug]) {
    return COURSE_EDITORIAL_IT[courseSlug]!;
  }
  return (
    COURSE_EDITORIAL_EN[courseSlug] ?? {
      alt: `Technical blueprint illustration of syllabus geometry and analytical diagrams for ${courseTitle}`,
      caption: `Free self-paced study course for ${courseTitle}, with worked examples and quick checks.`,
    }
  );
}
