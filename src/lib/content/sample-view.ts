import type { Db } from '@/lib/db';
import { renderInlineMarkdown, renderMarkdown } from '@/lib/markdown';
import { getHub, labelsFor, requireExamConfig } from '@/lib/exams/registry';
import type { StimulusData, StimulusViewModel } from '@/components/stimulus-view';
import { humanApprovalRequired } from './human-review';
import { getPublishedVersion, toReviewable } from './repository';
import { CENT_S_SAMPLE_FALLBACK } from './cent-s-sample-fallback';
import type { PublicSample } from './public-samples';

/**
 * A public sample question, rendered for display outside any attempt.
 *
 * It carries its answer key and explanation because it is public by design
 * (see public-samples.ts). It is never written to, or read from, an attempt,
 * and checking an answer against it records nothing.
 */
export interface SampleView {
  hubSlug: string;
  examKey: string;
  questionId: string;
  examShortName: string;
  topicLabel: string;
  difficulty: 'easy' | 'medium' | 'hard';
  stemHtml: string;
  instructionsHtml: string | null;
  stimulus: StimulusViewModel | null;
  options: Array<{ id: string; label: string; html: string; rationaleHtml: string | null }>;
  correctOptionId: string;
  explanationHtml: string;
  /** Additional homepage sample questions when an exam publishes several. */
  samples?: SampleView[];
}

/**
 * Returns null when the sample is not currently published or is not a
 * single-choice question, so callers show an honest empty state instead.
 */
export async function loadSampleView(db: Db, sample: PublicSample): Promise<SampleView | null> {
  const row = (await getPublishedVersion(db, sample.questionId));
  let question: Awaited<ReturnType<typeof toReviewable>> | null = row ? (await toReviewable(db, row)) : null;

  if (!question && !humanApprovalRequired()) {
    const fallback = CENT_S_SAMPLE_FALLBACK[sample.questionId];
    if (fallback && fallback.state === 'published') {
      const present = (await db.prepare('SELECT 1 AS ok FROM questions WHERE id = ?').get(sample.questionId));
      if (!present) {
        question = {
          questionId: fallback.id,
          questionVersionId: `${fallback.id}@${fallback.version}`,
          responseType: fallback.responseType,
          sectionKey: fallback.sectionKey,
          domainSlug: fallback.domainSlug,
          skillSlug: fallback.skillSlug,
          difficulty: fallback.difficulty,
          stemMd: fallback.stemMd,
          instructionsMd: fallback.instructionsMd,
          options: fallback.options,
          estimatedSeconds: fallback.estimatedSeconds,
          accessibilityText: fallback.accessibilityText,
          stimulus: null,
          locale: 'en',
          answerKey: fallback.answerKey,
          explanationMd: fallback.explanationMd,
          distractorRationale: fallback.distractorRationale,
          difficultyBasis: fallback.difficultyBasis,
        };
      }
    }
  }

  if (!question || question.answerKey.type !== 'single_select') return null;

  const config = requireExamConfig(sample.examKey);
  const labels = labelsFor(config);
  const skill = labels.skills[question.skillSlug];
  const domain = labels.domains[question.domainSlug] ?? question.domainSlug;
  const hub = getHub(sample.hubSlug);

  return {
    hubSlug: sample.hubSlug,
    examKey: sample.examKey,
    questionId: sample.questionId,
    examShortName: hub?.shortName ?? config.shortName,
    // Skill names run long ("Selecting words or short phrases…"); fall back to the domain.
    topicLabel: skill && skill.length <= 32 ? skill : domain,
    difficulty: question.difficulty,
    stemHtml: renderMarkdown(question.stemMd),
    instructionsHtml: question.instructionsMd ? renderMarkdown(question.instructionsMd) : null,
    stimulus: question.stimulus
      ? {
          id: question.stimulus.id,
          title: question.stimulus.title,
          bodyHtml: question.stimulus.bodyMd ? renderMarkdown(question.stimulus.bodyMd) : null,
          data: (question.stimulus.data as StimulusData | null) ?? null,
          accessibilityText: question.stimulus.accessibilityText,
        }
      : null,
    options: question.options.map((option) => ({
      id: option.id,
      label: option.label,
      html: renderInlineMarkdown(option.textMd),
      rationaleHtml: question.distractorRationale[option.id]
        ? renderMarkdown(question.distractorRationale[option.id])
        : null,
    })),
    correctOptionId: question.answerKey.optionId,
    explanationHtml: renderMarkdown(question.explanationMd),
  };
}

export async function loadSampleViews(db: Db, samples: readonly PublicSample[]): Promise<SampleView[]> {
  const views = await Promise.all(samples.map((sample) => loadSampleView(db, sample)));
  return views.filter((view): view is SampleView => view !== null);
}
