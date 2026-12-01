import { md, type Unit } from '../../../types';

export const readingUnit: Unit = {
  slug: 'reading-and-comprehension',
  title: 'Reading and comprehension',
  summary: 'Ten CEFR B2 questions in 30 minutes across non-fiction essays, literary prose since the late nineteenth century, and contemporary journalism from the last ten years.',
  lessons: [
    {
      slug: 'explicit-claims-and-abstraction',
      title: 'Explicit claims, main theses and scope boundaries',
      summary: 'Master identifying explicit assertions, overarching argumentative theses, and precise scope boundaries in CEFR B2 non-fiction texts.',
      minutes: 20,
      objectives: [
        'Locate stated details and direct assertions without misinterpreting qualifying bounds.',
        'Distinguish between central thesis statements and supporting evidentiary examples.',
        'Identify restrictive modifiers that limit the scope of an authorial claim.'
      ],
      teachMd: md`
### Understanding Explicit Claims and Scope

In CEnT-S reading comprehension, test-takers often encounter non-fiction prose passages adapted from cultural essays, editorials, and academic overviews. A fundamental requirement is separating what a text explicitly asserts from what a reader might infer or assume. Every explicit claim operates within specific boundaries defined by the author.

When analyzing a passage for main theses and explicit claims, follow a systematic method:
1. Scan the opening and closing paragraphs to isolate the governing thesis or central problem.
2. Underline or note explicit qualifiers such as $ \text{largely} $, $ \text{predominantly} $, $ \text{under specific conditions} $, or absolute terms like $ \text{never} $ and $ \text{always} $.
3. Check whether a statement found in an option is stated directly or if it exaggerates a localized detail into a universal rule.

| Text Element | Function in Argument | CEnT-S Trap to Avoid |
| :--- | :--- | :--- |
| **Opening thesis** | Establishes the core assertion and direction | Treating a historical context as an immutable law |
| **Qualifying clause** | Restricts the scope (e.g., $ \text{in urban economies} $) | Ignoring the restriction and selecting an over-generalized option |
| **Evidentiary detail** | Supports the thesis with a specific example | Mistaking an illustrative case study for the main thesis |

### Method Without Calculator

Because CEnT-S is a timed computer-based test, you must avoid rereading paragraphs entirely. First, read the question stem before looking at the passage excerpt. Identify whether the question asks for a stated fact (\`according to the text\`) or an overarching argument (\`the author's primary assertion\`). 

If the question targets a stated detail, locate the exact sentence containing the keyword and verify that the option mirrors the exact meaning without altering the modifier. If the question targets the main thesis, synthesize the opening and closing remarks while discarding intermediate anecdotes.
      `,
      examples: [
        {
          id: 'example-explicit-thesis',
          title: 'Identifying the Core Thesis in Cultural Commentary',
          problemMd: md`
Read the following excerpt from a contemporary cultural essay:
> "While digital archives have democratized access to rare manuscripts, they have concurrently transformed historical scholarship from a tactile engagement with physical artifacts into an exercise in remote metadata retrieval. Scholars no longer experience the tactile resistance of paper, yet this loss is largely compensated by unprecedented breadth of comparison."
>
> **Question:** According to the excerpt, what is the author's primary view regarding digital archives?
          `,
          steps: [
            'Locate the author\'s dual assessment: democratization/breadth versus the loss of tactile engagement.',
            'Examine the balancing connector "While... yet this loss is largely compensated by..."',
            'Determine that the author views the transformation as a net positive offset rather than an absolute decline.'
          ],
          answerMd: md`
The author asserts that although physical contact with manuscripts is lost, the shift is largely compensated by broader comparative access. The common error is choosing an option that claims digital archives have ruined historical scholarship entirely, ignoring the author's explicit qualification of compensation.
          `
        },
        {
          id: 'example-scope-boundary',
          title: 'Recognizing Scope Restrictions in Non-Fiction Prose',
          problemMd: md`
Read the following passage segment:
> "In post-war industrial economies across Western Europe, urbanization accelerated labor migration, generating severe housing deficits that municipal authorities struggled to address before 1960."
>
> **Question:** Which of the following is explicitly supported by the text?
          `,
          steps: [
            'Identify the strict geographic and temporal boundaries: post-war Western Europe, before 1960.',
            'Evaluate options for unauthorized universal claims versus exact textual matches.',
            'Select the option that confines housing deficits to Western European municipal authorities prior to 1960.'
          ],
          answerMd: md`
Housing shortages occurred in post-war Western European urban centers prior to 1960. The common error is extending this condition globally or to later decades not mentioned in the text.
          `
        }
      ],
      traps: [
        {
          title: 'Extending Local Evidence into Universal Rules',
          md: md`
Test-takers frequently fall for options that take a specific example or case study mentioned in one paragraph and state it as a universal rule governing the entire text. Always check if the author introduced the point as a single illustrative instance.
          `
        },
        {
          title: 'Ignoring Modifiers and Qualifiers',
          md: md`
Options often drop crucial qualifying words such as $ \text{frequently} $, $ \text{some} $, or $ \text{in certain contexts} $, turning a nuanced authorial observation into an absolute statement that is false.
          `
        }
      ],
      check: [
        {
          id: 'check-explicit-1',
          title: 'Stated Detail and Scope Verification',
          topic: 'Reading - Explicit Claims',
          stimulusMd: md`
Read the short excerpt:
> "Although municipal recycling initiatives in Northern European capitals achieved high participation rates during the 1990s, industrial waste reduction policies lagged behind residential schemes until stricter European Union directives took effect in 2005."
          `,
          stemMd: md`
According to the text, what was true of industrial waste reduction policies before 2005?
          `,
          options: [
            { id: 'A', text: 'They kept pace with residential recycling schemes across all European regions.', note: 'Contradicted by the text, which states industrial policies lagged behind residential schemes.' },
            { id: 'B', text: 'They lagged behind residential recycling schemes until EU directives took effect.', note: '' },
            { id: 'C', text: 'They were entirely abandoned by Northern European municipal authorities.', note: 'The text states they lagged behind, not that they were abandoned.' },
            { id: 'D', text: 'They achieved higher participation rates than residential recycling initiatives.', note: 'This reverses the relationship explicitly stated in the passage.' },
            { id: 'E', text: 'They were directly governed by municipal recycling initiatives from 1990 onward.', note: 'Municipal initiatives focused on residential participation, while EU directives drove later industrial changes.' }
          ],
          answer: 'B',
          workingMd: md`
The passage explicitly notes that "industrial waste reduction policies lagged behind residential schemes until stricter European Union directives took effect in 2005." Option B directly mirrors this assertion.
          `,
          lesson: 'Always match exact temporal and relational qualifiers between the passage and the correct option.'
        },
        {
          id: 'check-explicit-2',
          title: 'Distinguishing Thesis from Example',
          topic: 'Reading - Main Thesis',
          stimulusMd: md`
Read the short excerpt:
> "While the introduction of the movable-type printing press in the fifteenth century accelerated vernacular literacy across merchant classes, its immediate effect on rural agrarian communities was negligible. The overarching transformation of European literacy remained tied to broader schooling reforms over the following two centuries."
          `,
          stemMd: md`
Which of the following best expresses the primary thesis of the excerpt?
          `,
          options: [
            { id: 'A', text: 'The movable-type printing press instantly eradicated illiteracy throughout rural Europe.', note: 'Contradicted by the text, which notes rural effects were negligible initially.' },
            { id: 'B', text: 'Merchant classes rejected vernacular literature in favor of Latin manuscripts.', note: 'The text states merchant literacy was accelerated, not rejected.' },
            { id: 'C', text: 'Broad literacy transformation relied on subsequent schooling reforms rather than the press alone.', note: '' },
            { id: 'D', text: 'Fifteenth-century printing presses were exclusively designed for rural agrarian communities.', note: 'Rural agrarian communities experienced negligible immediate effects, and presses were urban phenomena.' },
            { id: 'E', text: 'Schooling reforms preceded the invention of the movable-type printing press by two centuries.', note: 'The text places schooling reforms in the centuries following the press introduction.' }
          ],
          answer: 'C',
          workingMd: md`
The opening concession about merchant literacy is illustrative, while the final sentence establishes the primary thesis: broad literacy transformation depended on subsequent schooling reforms.
          `,
          lesson: 'Distinguish between localized historical examples and the overarching authorial conclusion.'
        },
        {
          id: 'check-explicit-3',
          title: 'Evaluating Qualifying Conditions',
          topic: 'Reading - Scope Boundaries',
          stimulusMd: md`
Read the short excerpt:
> "Public libraries in nineteenth-century industrial towns functioned primarily as moral anchors for working-class men, whereas twentieth-century municipal branches evolved into open educational resource centers serving diverse demographic segments."
          `,
          stemMd: md`
According to the text, how did nineteenth-century public libraries differ from twentieth-century branches?
          `,
          options: [
            { id: 'A', text: 'Nineteenth-century libraries served diverse demographic segments equally.', note: 'Twentieth-century branches served diverse segments; nineteenth-century libraries focused primarily on working-class men.' },
            { id: 'B', text: 'Twentieth-century libraries abandoned educational missions entirely.', note: 'The text states they evolved into open educational resource centers.' },
            { id: 'C', text: 'Nineteenth-century libraries functioned primarily as moral anchors for working-class men.', note: '' },
            { id: 'D', text: 'Twentieth-century municipal branches operated exclusively in rural agrarian towns.', note: 'The text contrasts them with nineteenth-century industrial towns without restricting twentieth branches to rural areas.' },
            { id: 'E', text: 'Public libraries experienced no functional evolution between the nineteenth and twentieth centuries.', note: 'Contradicted by the explicit contrast in functions described across the two centuries.' }
          ],
          answer: 'C',
          workingMd: md`
The text explicitly defines nineteenth-century libraries as functioning primarily as moral anchors for working-class men, matching Option C verbatim.
          `,
          lesson: 'Check comparative contrasts in the text to verify exact attribute alignment.'
        }
      ],
      takeaways: [
        'Always read the question stem before analyzing the passage text.',
        md`Beware of options that drop restrictive qualifiers like $ \text{largely} $ or $ \text{in certain contexts} $.`,
        'Distinguish between central thesis statements and supporting illustrative details.',
        'Never extrapolate a local historical example into a universal rule.'
      ],
      flashcards: [
        {
          front: 'How should you approach explicit detail questions in CEnT-S reading?',
          back: 'Locate the exact sentence containing the keyword and ensure the option preserves modifiers without exaggeration.'
        },
        {
          front: 'What is the danger of relying on background knowledge in reading comprehension?',
          back: 'External facts can contradict or extend beyond the strict scope of the provided passage text.'
        },
        {
          front: 'How do qualifying clauses affect an authorial claim?',
          back: 'They restrict the scope of the claim (e.g., to specific regions or time periods), preventing universal interpretations.'
        },
        {
          front: 'What distinguishes an evidentiary detail from a main thesis?',
          back: 'An evidentiary detail supports an argument with a specific case, whereas a thesis encapsulates the overarching conclusion.'
        },
        {
          front: 'Why is rereading entire paragraphs discouraged during timed exams?',
          back: 'It wastes valuable time; targeted scanning based on question stem keywords is much faster and more accurate.'
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-reading', skill: 'cents-read-stated-detail' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'inference-and-implicit-meaning',
      title: 'Strict inference and unstated assumptions in B2 texts',
      summary: 'Learn to draw strict, logically sound inferences from B2 reading passages without introducing speculative or unsupported outside premises.',
      minutes: 20,
      objectives: [
        'Differentiate between direct statements and logically valid downstream implications.',
        'Identify unstated authorial assumptions that bridge premises to conclusions.',
        'Eliminate tempting inferences that exceed the logical constraints of the text.'
      ],
      teachMd: md`
### Mastering Strict Inference in CEFR B2 Texts

In CEnT-S reading tests, inference questions require you to deduce what a text implies without stating it outright. A valid inference is not a wild guess or a creative extrapolation; it is a necessary logical consequence of the facts and tone established in the passage.

When evaluating potential inferences, apply the strict necessity test: if premise $ A $ is true and the author expresses a specific evaluative tone, what must follow?

| Inference Type | Valid Criterion | Invalid Trap |
| :--- | :--- | :--- |
| **Deductive implication** | Logically guaranteed by stated premises | Introducing new external facts not implied by text |
| **Attitudinal stance** | Derived from rhetorical choice and tone | Assuming extreme emotional states not supported by wording |
| **Causal projection** | Follows direct antecedent-consequent rules | Assuming an unmentioned future event is guaranteed |

### Method Without Calculator

1. Read the stimulus passage and isolate the author's primary assertions and tone (e.g., skeptical, approving, cautious).
2. Examine the options and cross out any statement that introduces new independent entities, untethered historical facts, or absolute certainties where the text maintains nuance.
3. Select the option that acts as a direct paraphrase of a logical corollary. If the text notes that $ \text{resource scarcity constrained architectural innovation} $, a valid inference is that $ \text{abundant resources would have permitted different architectural choices} $.
      `,
      examples: [
        {
          id: 'example-inference-stance',
          title: 'Deducing Authorial Attitude from Stylistic Choice',
          problemMd: md`
Read the following literary prose excerpt:
> "The village elders deliberated for three days over the petition to pave the central marketplace, consulting weather-stained ledgers that recorded every drought since 1880, while ignoring the modern hydraulic engineering reports stacked neatly on the windowsill."
>
> **Question:** What can be inferred about the village elders from the excerpt?
          `,
          steps: [
            'Analyze the contrast between consulting historical weather ledgers back to 1880 and ignoring modern hydraulic reports.',
            'Evaluate the elders\' preference for traditional historical precedent over contemporary technical data.',
            'Formulate the inference regarding their institutional conservatism or reliance on precedent.'
          ],
          answerMd: md`
The elders place greater trust in historical custom and local records than in contemporary technical engineering reports. The common error is assuming the elders are illiterate or incapable of reading the reports, which is neither stated nor logically necessary.
          `
        },
        {
          id: 'example-causal-inference',
          title: 'Tracing Logical Consequences in Journalistic Prose',
          problemMd: md`
Read the following journalistic excerpt:
> "When international commodity prices spiked by forty percent in 2022, boutique coffee roasters absorbed the surcharge rather than alienating their urban clientele, accepting razor-thin profit margins for six consecutive quarters."
>
> **Question:** Which of the following is a valid inference regarding boutique coffee roasters during this period?
          `,
          steps: [
            'Note the dual facts: commodity prices spiked 40%, and roasters absorbed surcharges instead of raising prices.',
            'Deduce the financial impact: absorbing surcharges while maintaining prices for six quarters inevitably depresses profit margins.',
            'Select the option reflecting strained profitability resulting from deliberate pricing restraint.'
          ],
          answerMd: md`
Roasters prioritized customer retention over short-term profitability during the price spike. The common error is assuming roasters went bankrupt, which exceeds the stated fact of operating on razor-thin margins.
          `
        }
      ],
      traps: [
        {
          title: 'The Plausible Outside Fact Trap',
          md: md`
An option may state a fact that is entirely true in the real world but cannot be deduced from the passage. In CEnT-S, if a statement is factually correct outside the text but unsupported by the passage's premises, it is incorrect.
          `
        },
        {
          title: 'Overstretching Nuance into Extremes',
          md: md`
Passing a cautious authorial critique and twisting it into a radical condemnation is a classic distractor. Ensure your inference matches the exact degree of caution or skepticism present in the text.
          `
        }
      ],
      check: [
        {
          id: 'check-inference-1',
          title: 'Deducing Institutional Priorities',
          topic: 'Reading - Strict Inference',
          stimulusMd: md`
Read the short excerpt:
> "During the university expansion of the 1970s, faculty senates fiercely debated curriculum revisions while administrators quietly acquired adjacent commercial real estate to secure future campus boundaries."
          `,
          stemMd: md`
What can be validly inferred about the university administrators from the excerpt?
          `,
          options: [
            { id: 'A', text: 'They actively participated in faculty debates regarding curriculum revisions.', note: 'The text states faculty debated while administrators quietly acquired real estate, indicating different focuses.' },
            { id: 'B', text: 'They prioritized long-term territorial expansion and asset acquisition over immediate curricular disputes.', note: '' },
            { id: 'C', text: 'They opposed all forms of academic restructuring during the 1970s.', note: 'There is no evidence of administrators opposing restructuring; their focus was on real estate.' },
            { id: 'D', text: 'They funded curriculum revisions by selling commercial real estate holdings.', note: 'The text describes acquiring real estate, not selling it to fund curricula.' },
            { id: 'E', text: 'They were unaware that faculty senates were debating curriculum changes.', note: 'The simultaneous occurrence described does not imply administrative ignorance.' }
          ],
          answer: 'B',
          workingMd: md`
Administrators focused their efforts on acquiring commercial real estate for campus boundaries while faculty debated curriculum, supporting the inference that administrators prioritized physical expansion and asset security.
          `,
          lesson: 'Contrast simultaneous actions by different groups to deduce distinct institutional priorities.'
        },
        {
          id: 'check-inference-2',
          title: 'Inferring Economic Motivations',
          topic: 'Reading - Implied Meaning',
          stimulusMd: md`
Read the short excerpt:
> "Despite a severe downturn in regional tourism, family-run guesthouses in the alpine valley maintained their standard seasonal pricing and refused to offer discounted packages, relying instead on returning loyal guests."
          `,
          stemMd: md`
Which of the following can be inferred about the family-run guesthouses?
          `,
          options: [
            { id: 'A', text: 'They believed that lowering prices would fail to attract new tourists during a downturn.', note: '' },
            { id: 'B', text: 'They experienced an increase in total revenue compared to previous peak years.', note: 'Tourism experienced a severe downturn, making increased total revenue unlikely.' },
            { id: 'C', text: 'They were financially subsidized by regional municipal authorities.', note: 'No mention of municipal subsidies appears in the text.' },
            { id: 'D', text: 'They intended to permanently abolish seasonal pricing structures.', note: 'Maintaining standard pricing during a downturn does not imply permanent abolition.' },
            { id: 'E', text: 'They were entirely dependent on first-time foreign travelers.', note: 'The text states they relied on returning loyal guests, contradicting dependence on first-time visitors.' }
          ],
          answer: 'A',
          workingMd: md`
By maintaining standard pricing during a tourism downturn and relying on loyal guests, the guesthouses acted on the presumption that price cuts would be ineffective or unnecessary for their core clientele.
          `,
          lesson: 'Look for the underlying strategic rationale behind persistent behavioral choices.'
        },
        {
          id: 'check-inference-3',
          title: 'Evaluating Tone and Authorial Stance',
          topic: 'Reading - Attitudinal Inference',
          stimulusMd: md`
Read the short excerpt:
> "The architectural committee praised the minimalist facade of the new civic center, highlighting its austere concrete panels as a triumph of modern restraint, though local residents frequently complained about its forbidding, fortress-like appearance."
          `,
          stemMd: md`
What can be inferred regarding the divergence between the committee and local residents?
          `,
          options: [
            { id: 'A', text: 'Architectural experts and local residents evaluated the building through conflicting aesthetic frameworks.', note: '' },
            { id: 'B', text: 'The committee eventually modified the facade to satisfy resident complaints.', note: 'The text notes complaints but provides no evidence of subsequent modification.' },
            { id: 'C', text: 'Local residents possessed formal training in modernist architectural theory.', note: 'Residents found it forbidding, suggesting a disconnect from elite modernist theory.' },
            { id: 'D', text: 'The civic center was constructed using substandard building materials.', note: 'Austere concrete panels were praised by experts; substandard quality is an unwarranted assumption.' },
            { id: 'E', text: 'The architectural committee agreed with the residents assessment.', note: 'The committee praised the facade as a triumph, directly contrasting with resident complaints.' }
          ],
          answer: 'A',
          workingMd: md`
The committee viewed the austere concrete through an elite modernist lens (triumph of restraint), while residents viewed it as forbidding and fortress-like, indicating conflicting aesthetic evaluation criteria.
          `,
          lesson: 'Divergent reactions to the same object reveal underlying differences in evaluative standards.'
        }
      ],
      takeaways: [
        'An inference must be logically necessary, not merely possible or speculatively plausible.',
        'Beware of outside facts that are true in reality but unsupported by the passage.',
        'Pay close attention to stylistic contrasts and authorial tone to deduce underlying attitudes.',
        'Ensure inferred outcomes do not exaggerate the cautious bounds established in the text.'
      ],
      flashcards: [
        {
          front: 'What defines a valid inference in CEnT-S reading comprehension?',
          back: 'A logical conclusion directly necessitated by the premises and tone of the text without external speculation.'
        },
        {
          front: 'Why are externally true facts often incorrect answers in inference questions?',
          back: 'Because they cannot be strictly deduced from the provided text premises.'
        },
        {
          front: 'How do you determine authorial tone from descriptive prose?',
          back: 'By analyzing adjective choices, structural contrasts, and what is emphasized or omitted.'
        },
        {
          front: 'What is the risk of overstretching nuance in inference options?',
          back: 'Turning a moderate authorial critique into an extreme condemnation that distorts the text.'
        },
        {
          front: 'How should you evaluate simultaneous actions by different groups in a passage?',
          back: 'Look for contrasting priorities or complementary divisions of labor implied by their respective actions.'
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-reading', skill: 'cents-read-inference-implied' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'cohesion-connectors-and-argument-flow',
      title: 'Discourse connectors, reference and paragraph roles',
      summary: 'Analyze paragraph structures, cohesive ties, and discourse markers governing argumentative flow in complex prose.',
      minutes: 20,
      objectives: [
        'Identify the functional role of specific paragraphs within an overall argument.',
        'Track pronoun and demonstrative reference chains across sentence boundaries.',
        'Interpret discourse markers of concession, contrast, and logical consequence.'
      ],
      teachMd: md`
### Analyzing Discourse Flow and Cohesion

Cohesion refers to the grammatical and lexical links that tie sentences together into a unified text. In CEnT-S reading passages, understanding how paragraphs relate to one another—whether through concession, refutation, exemplification, or elaboration—is vital for answering structural and macro-level questions.

Discourse connectors signal the direction of the argument. Recognizing these markers prevents misinterpreting an author's pivot.

| Connector Type | Common Examples | Logical Function |
| :--- | :--- | :--- |
| **Concession** | $ \text{Although} $, $ \text{While} $, $ \text{Admittedly} $ | Acknowledges a counter-point before refuting or balancing it |
| **Contrast** | $ \text{However} $, $ \text{In contrast} $, $ \text{Conversely} $ | Shifts direction to present opposing evidence or perspective |
| **Elaboration** | $ \text{Furthermore} $, $ \text{Indeed} $, $ \text{Moreover} $ | Strengthens the preceding point with additional evidence |

### Method Without Calculator

When asked about the function of a paragraph or sentence:
1. Identify the immediate preceding sentence and the sentence following it.
2. Look at the opening connector of the target section (e.g., $ \text{Consequently} $ indicates a result; $ \text{Nevertheless} $ indicates a counter-argument).
3. Determine whether the section introduces a new thesis, provides supporting evidence for the previous paragraph, or qualifies an earlier generalization.
      `,
      examples: [
        {
          id: 'example-paragraph-role',
          title: 'Determining Paragraph Function in an Essay',
          problemMd: md`
Read the following two-paragraph excerpt structure:
> **Paragraph 1:** "For decades, economic historians argued that the Industrial Revolution was driven exclusively by sudden technological breakthroughs in textile machinery."
> **Paragraph 2:** "Recent archival studies, however, complicate this neat narrative by demonstrating that gradual improvements in transport infrastructure and domestic trade credit played an equally decisive role."
>
> **Question:** What is the primary function of Paragraph 2 in relation to Paragraph 1?
          `,
          steps: [
            'Analyze Paragraph 1: establishes the traditional scholarly consensus (technological breakthroughs).',
            'Analyze Paragraph 2: opens with "However" and introduces archival studies that complicate the narrative.',
            'Determine the structural relationship: Paragraph 2 qualifies and challenges the traditional view presented in Paragraph 1.'
          ],
          answerMd: md`
Paragraph 2 introduces counter-evidence that modifies and challenges the traditional historiographical consensus established in Paragraph 1. The common error is assuming Paragraph 2 completely refutes Paragraph 1, whereas it complicates and broadens the narrative.
          `
        },
        {
          id: 'example-reference-chain',
          title: 'Tracking Demonstrative Pronoun References',
          problemMd: md`
Read the following excerpt:
> "Early cartographers relied heavily on travelers' oral accounts to map uncharted coastlines, knowing full well that these merchants often exaggerated distances. This methodological vulnerability persisted until standardized maritime chronometers were adopted."
>
> **Question:** In context, what does "This methodological vulnerability" refer to?
          `,
          steps: [
            'Locate the demonstrative phrase "This methodological vulnerability" in the second sentence.',
            'Trace backward to the preceding sentence to identify the weakness in early cartography.',
            'Identify the reliance on exaggerated oral accounts from traveling merchants.'
          ],
          answerMd: md`
It refers to the cartographers' reliance on merchants' exaggerated oral accounts when mapping coastlines. The common error is linking it to the adoption of chronometers, which actually resolved the vulnerability.
          `
        }
      ],
      traps: [
        {
          title: 'Confusing Concession with Refutation',
          md: md`
When an author writes $ \text{While it is true that X, Y} $, they are conceding X to strengthen Y. Test-takers often mistake the concession clause for the author's primary argument, leading them to select the exact opposite of the passage's thesis.
          `
        },
        {
          title: 'Misidentifying Pronoun Antecedents',
          md: md`
Demonstrative pronouns like $ \text{this} $ or $ \text{such methods} $ often summarize an entire preceding clause. Ensure you trace the antecedent back to the correct clause rather than just the immediately preceding noun.
          `
        }
      ],
      check: [
        {
          id: 'check-cohesion-1',
          title: 'Function of Transitional Paragraphs',
          topic: 'Reading - Paragraph Roles',
          stimulusMd: md`
Read the structural excerpt:
> **Paragraph 1:** "Traditional aesthetic theory categorized art primarily through its capacity to imitate natural beauty with faithful precision."
> **Paragraph 2:** "Yet with the advent of photography in the nineteenth century, mimetic representation ceased to be the defining benchmark of artistic mastery."
          `,
          stemMd: md`
How does Paragraph 2 function in relation to Paragraph 1?
          `,
          options: [
            { id: 'A', text: 'It provides additional biographical examples of traditional artists.', note: 'Paragraph 2 introduces photography and shifts away from traditional imitation, not biographical examples.' },
            { id: 'B', text: 'It introduces a historical catalyst that disrupted the traditional aesthetic theory established in Paragraph 1.', note: '' },
            { id: 'C', text: 'It restates the claims of Paragraph 1 using identical terminology.', note: 'Paragraph 2 introduces a counter-trend (photography) that alters the benchmark.' },
            { id: 'D', text: 'It proves that traditional aesthetic theory remained unchallenged throughout the nineteenth century.', note: 'Contradicted by the text stating mimetic representation ceased to be the defining benchmark.' },
            { id: 'E', text: 'It outlines an economic theory of art market valuation.', note: 'The passage concerns aesthetic theory and artistic mastery, not market valuation.' }
          ],
          answer: 'B',
          workingMd: md`
Paragraph 1 states the traditional theory (imitation), and Paragraph 2 introduces a historical catalyst (photography) marked by "Yet" that disrupts this premise.
          `,
          lesson: 'Recognize how external technological shifts challenge established theoretical paradigms.'
        },
        {
          id: 'check-cohesion-2',
          title: 'Interpreting Concessive Markers',
          topic: 'Reading - Discourse Connectors',
          stimulusMd: md`
Read the short excerpt:
> "Admittedly, centralized bureaucratic planning accelerated heavy infrastructure development in the post-war decades; however, it consistently stifled grassroots regional innovation."
          `,
          stemMd: md`
What is the author's primary rhetorical purpose in this sentence?
          `,
          options: [
            { id: 'A', text: 'To unconditionally praise centralized bureaucratic planning as an unmitigated success.', note: 'The author immediately qualifies the success with a sharp contrast ("however... stifled innovation").' },
            { id: 'B', text: 'To acknowledge a limited benefit of central planning while emphasizing its significant negative consequence.', note: '' },
            { id: 'C', text: 'To prove that infrastructure development and regional innovation are identical processes.', note: 'The text treats them in opposition (infrastructure accelerated vs. innovation stifled).' },
            { id: 'D', text: 'To argue that post-war decades experienced no infrastructure development whatsoever.', note: 'Contradicted by the explicit concession that infrastructure development was accelerated.' },
            { id: 'E', text: 'To dismiss post-war bureaucratic planning as entirely fictitious.', note: 'The author treats planning as a real historical phenomenon with mixed results.' }
          ],
          answer: 'B',
          workingMd: md`
The connector "Admittedly... however" structures a concession (accelerated infrastructure) followed by the core critique (stifled innovation).
          `,
          lesson: 'Concessive markers balance minor admissions against primary critical arguments.'
        },
        {
          id: 'check-cohesion-3',
          title: 'Pronoun Reference Resolution',
          topic: 'Reading - Cohesive Ties',
          stimulusMd: md`
Read the short excerpt:
> "Early twentieth-century novelists frequently abandoned linear chronological plotting in favor of stream-of-consciousness interior monologues. This stylistic rebellion alienated conservative literary critics but galvanized avant-garde circles."
          `,
          stemMd: md`
In context, what does "This stylistic rebellion" refer to?
          `,
          options: [
            { id: 'A', text: 'The abandonment of linear chronological plotting in favor of stream-of-consciousness monologues.', note: '' },
            { id: 'B', text: 'The conservative literary critics who defended traditional Victorian novel structures.', note: 'Critics were alienated by the rebellion, not the rebellion itself.' },
            { id: 'C', text: 'The institutional academies that regulated twentieth-century publication standards.', note: 'Institutions are not mentioned; the phrase refers to the new literary technique.' },
            { id: 'D', text: 'The financial collapse of publishing houses during the early twentieth century.', note: 'The excerpt discusses literary style and form, not financial collapse.' },
            { id: 'E', text: 'The revival of linear chronological plot structures in avant-garde circles.', note: 'Novelists abandoned linear plotting, they did not revive it.' }
          ],
          answer: 'A',
          workingMd: md`
"This stylistic rebellion" summarizes the preceding action: abandoning linear chronological plotting in favor of stream-of-consciousness monologues.
          `,
          lesson: 'Always resolve demonstrative summaries by pointing back to the core action described in the preceding clause.'
        }
      ],
      takeaways: [
        md`Discourse connectors like $ \text{however} $ and $ \text{although} $ dictate the logical pivot of an argument.`,
        'Paragraph relationships often involve challenging, qualifying, or exemplifying preceding claims.',
        'Demonstrative pronouns summarize entire clauses rather than isolated nouns.',
        'Never mistake a concessive introductory clause for the author s ultimate conclusion.'
      ],
      flashcards: [
        {
          front: 'What is the function of a concessive marker like "Admittedly" or "While"?',
          back: 'To acknowledge a partial counter-point before introducing the author s primary counter-argument or balance.'
        },
        {
          front: 'How do you determine the structural role of a paragraph?',
          back: 'By examining its transitional opening connector and how it builds upon or modifies the preceding paragraph.'
        },
        {
          front: 'What does a demonstrative pronoun like "This shift" typically refer to?',
          back: 'The primary action or conceptual transition described in the immediately preceding sentence or clause.'
        },
        {
          front: 'Why are contrast connectors crucial in reading comprehension?',
          back: 'They signal a direct pivot in the author s argument, separating background consensus from new critiques.'
        },
        {
          front: 'How do elaboration markers affect the flow of an essay?',
          back: 'They reinforce the preceding point with supporting evidence or stronger restatements.'
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-reading', skill: 'cents-read-structure-relations' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    },
    {
      slug: 'vocabulary-register-and-figurative-sense',
      title: 'Vocabulary in context, register and figurative nuance',
      summary: 'Master deducing precise word meanings in context, evaluating formal and journalistic registers, and interpreting figurative expressions.',
      minutes: 20,
      objectives: [
        'Determine the precise contextual definition of polysemous words in literary and journalistic texts.',
        'Distinguish between formal academic registers and colloquial or journalistic idioms.',
        'Interpret metaphors and figurative imagery without literal misinterpretation.'
      ],
      teachMd: md`
### Vocabulary, Register and Figurative Nuance

In CEnT-S reading comprehension, vocabulary questions rarely test obscure dictionary definitions; instead, they test your ability to determine what a common or specialized word means *in the specific context* of the passage. Furthermore, passages span different registers—from nineteenth-century literary prose to contemporary journalistic essays—requiring sensitivity to tone and connotation.

When analyzing vocabulary in context, use substitution: replace the target word with each option and check which choice preserves both the exact denotation and the evaluative tone of the sentence.

| Register Type | Characteristics | Typical CEnT-S Context |
| :--- | :--- | :--- |
| **Literary / Poetic** | Figurative imagery, elevated syntax, metaphor | Late nineteenth or twentieth-century prose excerpts |
| **Journalistic** | Direct, persuasive, analytical, contemporary | Editorials and cultural essays from the last decade |
| **Academic** | Precise terminology, objective qualifiers, formal phrasing | Scientific or historical non-fiction overviews |

### Method Without Calculator

1. Locate the target word in the passage and read one full sentence before and after it to establish its local semantic field.
2. Cross out options that provide literal dictionary meanings that clash with the figurative metaphor used in the passage.
3. Test your chosen option by rereading the sentence with the substitute word inserted to ensure syntactic and semantic harmony.
      `,
      examples: [
        {
          id: 'example-vocab-context',
          title: 'Interpreting Polysemous Words in Literary Prose',
          problemMd: md`
Read the following literary excerpt:
> "As the negotiations dragged into their fourth week, the diplomat's initial optimism began to **erode**, leaving behind a hardened skepticism that brooked no compromise."
>
> **Question:** As used in the excerpt, what does the word **erode** most nearly mean?
          `,
          steps: [
            'Examine the context: optimism is undergoing pressure over four weeks of negotiations.',
            'Evaluate the metaphorical imagery of erosion (gradual wearing away of earth or rock).',
            'Select the definition corresponding to gradual diminution or weakening.'
          ],
          answerMd: md`
It means to wear away or diminish gradually. The common error is choosing a physical destruction meaning like demolish or shatter, which misses the gradual, attenuating nuance of negotiation fatigue.
          `
        },
        {
          id: 'example-figurative-nuance',
          title: 'Decoding Metaphorical Imagery in Journalism',
          problemMd: md`
Read the following journalistic excerpt:
> "Central bank interventions acted as a financial **scaffolding** during the crisis, propping up distressed institutions until market liquidity could naturally stabilize."
>
> **Question:** In context, what does the metaphor of **scaffolding** convey?
          `,
          steps: [
            'Analyze the physical function of scaffolding: temporary support structure during construction or repair.',
            'Transfer the function to central bank interventions during a financial crisis.',
            'Determine that interventions provided temporary, essential structural support rather than permanent replacement.'
          ],
          answerMd: md`
Scaffolding conveys temporary, supportive reinforcement during a period of structural vulnerability. The common error is assuming scaffolding refers to permanent architectural reconstruction or decorative facade.
          `
        }
      ],
      traps: [
        {
          title: 'The Primary Dictionary Definition Trap',
          md: md`
Test-takers frequently select the most common dictionary definition of a word rather than the specific contextual meaning required by the passage. Always test the word in its immediate sentence environment.
          `
        },
        {
          title: 'Literal Misinterpretation of Metaphors',
          md: md`
When an author uses figurative language, distractors often offer literal interpretations that ignore the metaphorical transfer of meaning.
          `
        }
      ],
      check: [
        {
          id: 'check-vocab-1',
          title: 'Contextual Word Meaning in Journalism',
          topic: 'Reading - Vocabulary in Context',
          stimulusMd: md`
Read the short excerpt:
> "Despite mounting public skepticism, the investigative committee decided to **pierce** the veil of corporate secrecy surrounding supply chain audits."
          `,
          stemMd: md`
As used in the excerpt, what does the word **pierce** most nearly mean?
          `,
          options: [
            { id: 'A', text: 'To physically puncture with a sharp surgical instrument.', note: 'Literal physical puncturing is incorrect in the metaphorical context of investigating corporate secrecy.' },
            { id: 'B', text: 'To penetrate and reveal what is obscured or hidden.', note: '' },
            { id: 'C', text: 'To construct a physical barrier around confidential documents.', note: 'Piercing a veil removes barriers rather than constructing them.' },
            { id: 'D', text: 'To amplify corporate publicity campaigns.', note: 'The committee investigated secrecy; they did not amplify publicity.' },
            { id: 'E', text: 'To permanently dissolve corporate legal structures.', note: 'Piercing secrecy is an investigative act, not a legal dissolution of corporate entities.' }
          ],
          answer: 'B',
          workingMd: md`
"Pierce the veil" is a figurative expression meaning to penetrate an obscuring barrier and reveal hidden information, matching Option B.
          `,
          lesson: 'Look beyond literal definitions to capture metaphorical penetration of hidden information.'
        },
        {
          id: 'check-vocab-2',
          title: 'Evaluating Register and Tone',
          topic: 'Reading - Register Analysis',
          stimulusMd: md`
Read the short excerpt:
> "The essayist deploys a biting, polemical prose style that brooks no dissent, treating opposing philosophical schools with undisguised contempt."
          `,
          stemMd: md`
Which of the following best characterizes the register and tone of the writing described?
          `,
          options: [
            { id: 'A', text: 'Detached, clinical, and strictly objective scientific reporting.', note: 'Contradicted by descriptions of biting polemical style and undisguised contempt.' },
            { id: 'B', text: 'Aggressively argumentative and unyielding in its partisan stance.', note: '' },
            { id: 'C', text: 'Hesitant, speculative, and self-effacing academic inquiry.', note: 'A style that brooks no contempt and uses biting polemic is neither hesitant nor self-effacing.' },
            { id: 'D', text: 'Colloquial and humorous storytelling intended for children.', note: 'Philosophical polemic is formal and adversarial, not children s storytelling.' },
            { id: 'E', text: 'Neutral biographical summary lacking evaluative judgment.', note: 'The text highlights biting polemic and contempt, which are intensely evaluative.' }
          ],
          answer: 'B',
          workingMd: md`
Terms like "polemical," "brooks no dissent," and "contempt" indicate an aggressive, unyielding, and adversarial register.
          `,
          lesson: 'Match descriptive adjectives in the text (polemical, contempt) to corresponding evaluative tones in the options.'
        },
        {
          id: 'check-vocab-3',
          title: 'Interpreting Figurative Nuance',
          topic: 'Reading - Figurative Language',
          stimulusMd: md`
Read the short excerpt:
> "Her literary criticism was not a blunt axe meant to fell opposing theories, but a scalpel designed to dissect the delicate tendons of their underlying arguments."
          `,
          stemMd: md`
What does the contrast between an axe and a scalpel convey about her criticism?
          `,
          options: [
            { id: 'A', text: 'It was destructive and indiscriminately ruinous toward all literature.', note: 'An axe destroys indiscriminately, but the text contrasts her method with an axe.' },
            { id: 'B', text: 'It was precise, analytical, and surgically meticulous rather than crudely confrontational.', note: '' },
            { id: 'C', text: 'It relied primarily on empirical medical data rather than textual analysis.', note: 'The scalpel is metaphorical for precise textual dissection, not actual medical surgery.' },
            { id: 'D', text: 'It was slow, hesitant, and ultimately ineffective at changing scholarly opinions.', note: 'A scalpel dissects deftly and deliberately, not ineffectively.' },
            { id: 'E', text: 'It was focused exclusively on nineteenth-century surgical treatises.', note: 'The tools are metaphors for literary criticism of theories.' }
          ],
          answer: 'B',
          workingMd: md`
The axe represents crude, destructive attacks, whereas the scalpel represents precise, meticulous intellectual analysis. Option B captures this figurative contrast.
          `,
          lesson: 'Metaphorical comparisons contrast crude destruction with refined analytical precision.'
        }
      ],
      takeaways: [
        'Always evaluate vocabulary words within their specific local context rather than relying solely on primary dictionary definitions.',
        'Recognize registers ranging from formal academic prose to polemical journalism and literary metaphor.',
        'Interpret figurative imagery by transferring physical characteristics to abstract intellectual concepts.',
        'Test candidate definitions by substitution in the original sentence.'
      ],
      flashcards: [
        {
          front: 'Why is relying solely on primary dictionary definitions dangerous in reading tests?',
          back: 'Many words are polysemous and acquire specific contextual nuances that differ from their most common dictionary entry.'
        },
        {
          front: 'How should you approach metaphorical expressions in text comprehension?',
          back: 'Translate the physical properties of the metaphor (e.g., scaffolding, scalpel) into abstract conceptual equivalents.'
        },
        {
          front: 'What distinguishes an academic register from a polemical journalistic register?',
          back: 'Academic prose aims for objective qualification, whereas polemical journalism employs biting, adversarial advocacy.'
        },
        {
          front: 'How do you verify whether a vocabulary substitution is correct?',
          back: 'Reread the sentence with the substitute word inserted to confirm both denotative accuracy and tone preservation.'
        },
        {
          front: 'What does a polysemous word require during analysis?',
          back: 'Reading the surrounding sentences to establish the precise semantic field intended by the author.'
        }
      ],
      practice: { examKey: 'cent-s', domain: 'cents-reading', skill: 'cents-read-vocabulary-register' },
      review: { aiAssisted: true, independentCheckOn: '2026-12-01', expertReview: null }
    }
  ]
};
