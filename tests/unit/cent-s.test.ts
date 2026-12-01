import { describe, expect, it } from 'vitest';
import type { PoolItem } from '@/lib/assessment/select';
import { examConfigSchema } from '@/lib/assessment/types';
import { availabilityFromPool } from '@/lib/attempts/availability';
import { getGuide } from '@/lib/content/guides';
import { loadContent } from '@/lib/content/loader';
import { courseLessons, getCourse } from '@/lib/courses';
import { getSlideDeck } from '@/lib/courses/slide-data';
import { hubContent } from '@/lib/exams/hub-content';
import { blueprintTextIt, examDetailsTranslation } from '@/lib/exams/hub-details-it';
import { DRAFT_EXAM_CONFIGS, getConfigsForHub, getHub, getHubForConfig, requireExamConfig } from '@/lib/exams/registry';

const CENT_S = requireExamConfig('cent-s');
const SECTION_SPEC: Array<[string, number, number]> = [
  ['reading-and-comprehension', 10, 30],
  ['mathematics', 15, 30],
  ['reasoning-on-texts-and-data', 15, 30],
  ['biology', 10, 20],
  ['chemistry', 10, 20],
  ['physics', 5, 10],
];

const published = loadContent()
  .questions.map(({ question }) => question)
  .filter((q) => q.examKey === 'cent-s' && q.state === 'published');

function poolOf(questions: typeof published): PoolItem[] {
  return questions.map((q) => ({
    questionVersionId: `${q.id}@${q.version}`,
    questionId: q.id,
    sectionKey: q.sectionKey,
    domainSlug: q.domainSlug,
    skillSlug: q.skillSlug,
    responseType: q.responseType,
    difficulty: q.difficulty,
    stimulusId: q.stimulusRef?.id ?? null,
    lastSeenAt: null,
  }));
}

describe('the CISIA CEnT-S configuration', () => {
  it('is live, verified and served by its own hub', () => {
    expect(() => examConfigSchema.parse(CENT_S)).not.toThrow();
    expect(DRAFT_EXAM_CONFIGS.some((c) => c.examKey === 'cent-s')).toBe(false);
    expect(CENT_S.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    for (const source of CENT_S.sources) expect(source.verifiedOn, source.url).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(getHubForConfig('cent-s')?.slug).toBe('cisia-cent-s');
    expect(getConfigsForHub('cisia-cent-s').map((c) => c.examKey)).toEqual(['cent-s']);
    expect(getHub('cisia-cent-s')?.audiences).toEqual(['undergraduate']);
  });

  it('encodes the 2026/27 CEnT-S format: 65 five-option questions across 6 sections in 140 minutes, no calculator', () => {
    expect(
      CENT_S.sections.map((s) => [s.key, Number(s.officialQuestionCount), s.officialTimeMinutes]),
    ).toEqual(SECTION_SPEC);
    expect(CENT_S.sections.every((s) => s.calculator === 'none')).toBe(true);
    expect(CENT_S.choiceOptions?.count).toBe(5);
    expect(CENT_S.capabilities.fullSimulation.available).toBe(true);
    expect(CENT_S.blueprints.find((b) => b.id === 'simulation-full')?.parts.reduce((sum, p) => sum + p.itemCount, 0)).toBe(65);
  });

  it('scores +1 / 0 / -0.25 raw without estimating CISIA macro-period normalised scores', () => {
    expect([CENT_S.scoring.pointsCorrect, CENT_S.scoring.pointsOmitted, CENT_S.scoring.pointsIncorrect]).toEqual([1, 0, -0.25]);
    expect(CENT_S.scoring.officialScale?.min).toBe(-16.25);
    expect(CENT_S.scoring.officialScale?.max).toBe(65);
    expect(CENT_S.scoring.scaledEstimate.enabled).toBe(false);
  });
});

describe('the CEnT-S question bank', () => {
  it('holds 500+ original, independently blind-solved published questions opening all 9 blueprints', () => {
    expect(published.length).toBeGreaterThanOrEqual(500);
    for (const q of published) {
      expect(q.provenance.origin, q.id).toBe('original');
      expect(q.options, q.id).toHaveLength(5);
      expect(q.review.reviewer, q.id).toBe('uniexamer-education-and-assessment-team');
      expect(q.review.independentSolve?.solvedBy, q.id).toBe('uniexamer-education-and-assessment-team');
      expect(q.review.independentSolve?.agreesWithKey, q.id).toBe(true);
    }
    const availability = availabilityFromPool(poolOf(published), CENT_S);
    expect(availability).toHaveLength(9);
    expect(availability.filter((a) => !a.available).map((a) => a.blueprint.id)).toEqual([]);
  });
});

describe('the CEnT-S course, 70-page slide deck, hubs and guides', () => {
  it('publishes all 7 units (29 interactive lessons) and the paired 70-page slide deck', () => {
    const course = getCourse('cent-s')!;
    expect(course).toBeDefined();
    expect(course.interactive).toBe(true);
    expect(course.units).toHaveLength(7);
    expect(courseLessons(course)).toHaveLength(29);
    expect(course.slideDeck?.slides).toHaveLength(70);
    expect(course.slideDeck?.slides.map((s) => s.page)).toEqual(Array.from({ length: 70 }, (_, i) => i + 1));

    const exportedDeck = getSlideDeck('cent-s')!;
    expect(exportedDeck).toBeDefined();
    expect(exportedDeck.slides).toHaveLength(70);
  });

  it('serves English & Italian CEnT-S hubs, Italian format labels and both CEnT-S guides', () => {
    const en = hubContent('cisia-cent-s');
    const itHub = hubContent('cisia-cent-s', 'it');
    expect(en).toBeDefined();
    expect(itHub).toBeDefined();
    expect(itHub?.status?.checkedOn).toBe(en?.status?.checkedOn);

    const details = examDetailsTranslation('cent-s', 'it');
    expect(details?.summary).toContain('65');
    for (const blueprint of CENT_S.blueprints) expect(blueprintTextIt(CENT_S, blueprint)?.label, blueprint.id).toBeTruthy();

    expect(getGuide('cent-s-sample-questions')).toBeDefined();
    expect(getGuide('cent-s-normalised-score-and-macro-periods')).toBeDefined();
  });
});
