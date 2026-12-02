import type { Question } from './question-schema';

/**
 * Published, blind-solved CEnT-S homepage sample questions mirrored from
 * content/questions/cent-s/*.json so /api/samples/cisia-cent-s works even on
 * an environment whose database has not been seeded with CEnT-S yet.
 */
export const CENT_S_SAMPLE_FALLBACK: Readonly<Record<string, Question>> = {
  "cent-s-math-003": {
    "id": "cent-s-math-003",
    "version": 1,
    "examKey": "cent-s",
    "sectionKey": "mathematics",
    "domainSlug": "cents-mathematics",
    "skillSlug": "cents-math-numbers",
    "subskillSlug": null,
    "responseType": "single_select",
    "difficulty": "medium",
    "difficultyBasis": "editorial",
    "stemMd": "What is the simplified value of $\\sqrt{7 + 4\\sqrt{3}} - \\sqrt{7 - 4\\sqrt{3}}$?",
    "instructionsMd": null,
    "options": [
      {
        "id": "a",
        "label": "A",
        "textMd": "$4\\sqrt{3}$"
      },
      {
        "id": "b",
        "label": "B",
        "textMd": "$7$"
      },
      {
        "id": "c",
        "label": "C",
        "textMd": "$2\\sqrt{3}$"
      },
      {
        "id": "d",
        "label": "D",
        "textMd": "$4$"
      },
      {
        "id": "e",
        "label": "E",
        "textMd": "$2$"
      }
    ],
    "answerKey": {
      "type": "single_select",
      "optionId": "c"
    },
    "explanationMd": "Recognize that $7 + 4\\sqrt{3} = 4 + 4\\sqrt{3} + 3 = (2 + \\sqrt{3})^2$. Thus, $\\sqrt{7 + 4\\sqrt{3}} = 2 + \\sqrt{3}$. Similarly, $7 - 4\\sqrt{3} = (2 - \\sqrt{3})^2$, so $\\sqrt{7 - 4\\sqrt{3}} = |2 - \\sqrt{3}| = 2 - \\sqrt{3}$ because $2 > \\sqrt{3}$. Subtracting the two gives $(2 + \\sqrt{3}) - (2 - \\sqrt{3}) = 2\\sqrt{3}$.",
    "distractorRationale": {
      "e": "Arises from subtracting the terms incorrectly or ignoring the radical components.",
      "d": "Results from adding the two radicals instead of subtracting them.",
      "a": "Double the correct value resulting from adding instead of taking the difference.",
      "b": "Arises from incorrect radical separation and addition of constants."
    },
    "estimatedSeconds": 90,
    "stimulusRef": null,
    "accessibilityText": "A question asking for the simplified value of the difference between two nested radical expressions, presented in the order shown.",
    "provenance": {
      "origin": "original",
      "authoredBy": "cent-s-mathematics-author-1",
      "aiAssisted": true,
      "notes": "Original CEnT-S practice item aligned to CISIA 2026/27 syllabus."
    },
    "rightsStatus": "original-owned",
    "review": {
      "author": "cent-s-mathematics-author-1",
      "reviewer": "uniexamer-education-and-assessment-team",
      "reviewedOn": "2026-12-01",
      "independentSolve": {
        "solvedBy": "uniexamer-education-and-assessment-team",
        "solvedAnswer": "c",
        "agreesWithKey": true,
        "uniquenessChecked": true,
        "workingNotes": "Recognizing perfect squares inside radicals gives (2+sqrt3) - (2-sqrt3) = 2sqrt3."
      },
      "notes": "Reviewed by the UniExamer education and assessment team and verified via blind independent solve; re-checked every option reference after option-order normalisation."
    },
    "state": "published",
    "quarantine": null,
    "tags": [
      "cent-s",
      "mathematics",
      "numbers"
    ],
    "translations": {}
  },
  "cent-s-reas-028": {
    "id": "cent-s-reas-028",
    "version": 1,
    "examKey": "cent-s",
    "sectionKey": "reasoning-on-texts-and-data",
    "domainSlug": "cents-reasoning-data",
    "skillSlug": "cents-reas-logic-deduction",
    "subskillSlug": null,
    "responseType": "single_select",
    "difficulty": "medium",
    "difficultyBasis": "editorial",
    "stemMd": "In a university survey of $140$ science students, $65$ students study Physics, $45$ study Chemistry, and $55$ study Biology. Furthermore, $20$ study both Physics and Chemistry, $15$ study both Physics and Biology, and $10$ study both Chemistry and Biology. If $5$ students study all three subjects, how many students study none of these three subjects?",
    "instructionsMd": null,
    "options": [
      {
        "id": "a",
        "label": "A",
        "textMd": "$10$"
      },
      {
        "id": "b",
        "label": "B",
        "textMd": "$15$"
      },
      {
        "id": "c",
        "label": "C",
        "textMd": "$20$"
      },
      {
        "id": "d",
        "label": "D",
        "textMd": "$25$"
      },
      {
        "id": "e",
        "label": "E",
        "textMd": "$30$"
      }
    ],
    "answerKey": {
      "type": "single_select",
      "optionId": "b"
    },
    "explanationMd": "To find the number of students studying at least one subject, apply the inclusion-exclusion principle: $|P \\cup C \\cup B| = |P| + |C| + |B| - (|P \\cap C| + |P \\cap B| + |C \\cap B|) + |P \\cap C \\cap B|$. Substituting the numbers: $65 + 45 + 55 - (20 + 15 + 10) + 5 = 165 - 45 + 5 = 125$. The number of students studying none is the total surveyed minus those studying at least one: $140 - 125 = 15$.",
    "distractorRationale": {
      "a": "Arises from a minor arithmetic miscalculation in the final subtraction step.",
      "c": "Obtained by omitting the addition of the triple intersection term in inclusion-exclusion.",
      "d": "Result of forgetting to subtract pairwise intersections and omitting the triple intersection.",
      "e": "Result of adding individual set sizes without subtracting any intersections."
    },
    "estimatedSeconds": 95,
    "stimulusRef": null,
    "accessibilityText": "In a survey of 140 science students, 65 study Physics, 45 study Chemistry, and 55 study Biology. Also, 20 study both Physics and Chemistry, 15 study both Physics and Biology, 10 study both Chemistry and Biology, and 5 study all three. How many students study none of these three subjects? Five options are listed in the order shown.",
    "provenance": {
      "origin": "original",
      "authoredBy": "cent-s-reasoning-author-2",
      "aiAssisted": true,
      "notes": "Original CEnT-S item."
    },
    "rightsStatus": "original-owned",
    "review": {
      "author": "cent-s-reasoning-author-2",
      "reviewer": "uniexamer-education-and-assessment-team",
      "reviewedOn": "2026-12-01",
      "independentSolve": {
        "solvedBy": "uniexamer-education-and-assessment-team",
        "solvedAnswer": "b",
        "agreesWithKey": true,
        "uniquenessChecked": true,
        "workingNotes": "By inclusion-exclusion, |P u C u B| = 65 + 45 + 55 - (20 + 15 + 10) + 5 = 165 - 45 + 5 = 125. Subtracting from 140 total students gives 140 - 125 = 15 studying none, matching option B."
      },
      "notes": "Reviewed by the UniExamer education and assessment team and verified via blind independent solve; re-checked every option reference after option-order normalisation."
    },
    "state": "published",
    "quarantine": null,
    "tags": [
      "cent-s",
      "logic-deduction",
      "inclusion-exclusion"
    ],
    "translations": {}
  },
  "cent-s-bio-002": {
    "id": "cent-s-bio-002",
    "version": 1,
    "examKey": "cent-s",
    "sectionKey": "biology",
    "domainSlug": "cents-biology",
    "skillSlug": "cents-bio-molecules",
    "subskillSlug": null,
    "responseType": "single_select",
    "difficulty": "medium",
    "difficultyBasis": "editorial",
    "stemMd": "What structural difference distinguishes glycogen from cellulose, given that both are polymers composed exclusively of D-glucose monomers?",
    "instructionsMd": null,
    "options": [
      {
        "id": "a",
        "label": "A",
        "textMd": "Glycogen contains $\\alpha$-1,4 and $\\alpha$-1,6 glycosidic linkages, whereas cellulose contains unbranched $\\beta$-1,4 glycosidic linkages."
      },
      {
        "id": "b",
        "label": "B",
        "textMd": "Glycogen contains cyclic furanose rings, whereas cellulose consists exclusively of pyranose rings."
      },
      {
        "id": "c",
        "label": "C",
        "textMd": "Glycogen contains $\\beta$-1,4 linkages with frequent branching, whereas cellulose contains $\\alpha$-1,4 linear linkages."
      },
      {
        "id": "d",
        "label": "D",
        "textMd": "Glycogen is formed from modified amino sugars, whereas cellulose consists of pure hexose monomers."
      },
      {
        "id": "e",
        "label": "E",
        "textMd": "Glycogen lacks any glycosidic bonds and relies on hydrogen bonding, whereas cellulose features covalent glycosidic bonds."
      }
    ],
    "answerKey": {
      "type": "single_select",
      "optionId": "a"
    },
    "explanationMd": "Both glycogen and cellulose are homopolymers of D-glucose. Glycogen serves as an energy storage molecule in animals and is branched via $\\alpha$-1,4 main chains and $\\alpha$-1,6 branch points. Cellulose serves as a structural component in plant cell walls and consists of unbranched linear chains linked by $\\beta$-1,4 glycosidic bonds, which allow rigid microfibril formation.",
    "distractorRationale": {
      "c": "This option reverses the linkage types and polymer architectures associated with animal energy storage and plant structural integrity.",
      "d": "Both polysaccharides are constructed strictly from standard D-glucose hexose monomers without amino sugar modifications.",
      "b": "Glucose monomers in both polymers form stable six-membered pyranose rings rather than five-membered furanose rings.",
      "e": "All polysaccharides rely on covalent glycosidic bonds to link monomer units together into long chains."
    },
    "estimatedSeconds": 95,
    "stimulusRef": null,
    "accessibilityText": "A question about structural differences between glycogen and cellulose, with five choices comparing glycosidic linkages, ring structures, and monomer types.",
    "provenance": {
      "origin": "original",
      "authoredBy": "cent-s-biology-author-1",
      "aiAssisted": true,
      "notes": "Original CEnT-S practice item aligned to CISIA 2026/27 syllabus."
    },
    "rightsStatus": "original-owned",
    "review": {
      "author": "cent-s-biology-author-1",
      "reviewer": "uniexamer-education-and-assessment-team",
      "reviewedOn": "2026-12-01",
      "independentSolve": {
        "solvedBy": "uniexamer-education-and-assessment-team",
        "solvedAnswer": "a",
        "agreesWithKey": true,
        "uniquenessChecked": true,
        "workingNotes": "Both glycogen and cellulose are polymers of D-glucopyranose. Glycogen is a branched storage polymer with alpha-1,4 glycosidic linkages and alpha-1,6 branch points, whereas cellulose is an unbranched structural polymer with beta-1,4 glycosidic linkages. Options B, C, D, and E invert or misstate these chemical facts."
      },
      "notes": "Reviewed by the UniExamer education and assessment team and verified via blind independent solve; re-checked every option reference after option-order normalisation."
    },
    "state": "published",
    "quarantine": null,
    "tags": [
      "cent-s",
      "biology",
      "cents-bio-molecules"
    ],
    "translations": {}
  },
  "cent-s-chem-001": {
    "id": "cent-s-chem-001",
    "version": 1,
    "examKey": "cent-s",
    "sectionKey": "chemistry",
    "domainSlug": "cents-chemistry",
    "skillSlug": "cents-chem-matter-laws",
    "subskillSlug": null,
    "responseType": "single_select",
    "difficulty": "easy",
    "difficultyBasis": "editorial",
    "stemMd": "Which of the following materials is classified as a pure chemical substance rather than a mixture?",
    "instructionsMd": null,
    "options": [
      {
        "id": "a",
        "label": "A",
        "textMd": "Air"
      },
      {
        "id": "b",
        "label": "B",
        "textMd": "Filtered sea water"
      },
      {
        "id": "c",
        "label": "C",
        "textMd": "Crude petroleum"
      },
      {
        "id": "d",
        "label": "D",
        "textMd": "Carbon dioxide gas ($\\mathrm{CO_2}$)"
      },
      {
        "id": "e",
        "label": "E",
        "textMd": "Brass alloy"
      }
    ],
    "answerKey": {
      "type": "single_select",
      "optionId": "d"
    },
    "explanationMd": "A pure chemical substance consists of only one type of matter with a fixed, definite chemical composition. Carbon dioxide ($\\mathrm{CO_2}$) is a chemical compound with a constant formula. In contrast, sea water, crude oil, brass, and air are all mixtures composed of multiple substances whose proportions can vary.",
    "distractorRationale": {
      "b": "Sea water is a homogeneous mixture (solution) of various salts dissolved in water, not a pure substance.",
      "c": "Crude petroleum is a complex mixture of numerous hydrocarbons that must be separated by fractional distillation.",
      "e": "Brass is a solid solution (alloy) of copper and zinc metals with variable composition.",
      "a": "Air is a gaseous mixture primarily composed of nitrogen and oxygen molecules along with minor components."
    },
    "estimatedSeconds": 60,
    "stimulusRef": null,
    "accessibilityText": "Which of the following materials is classified as a pure chemical substance rather than a mixture? Filtered sea water; Carbon dioxide gas; Crude petroleum; Brass alloy; Air.",
    "provenance": {
      "origin": "original",
      "authoredBy": "cent-s-chemistry-author-1",
      "aiAssisted": true,
      "notes": "Original CEnT-S practice item aligned to CISIA 2026/27 syllabus."
    },
    "rightsStatus": "original-owned",
    "review": {
      "author": "cent-s-chemistry-author-1",
      "reviewer": "uniexamer-education-and-assessment-team",
      "reviewedOn": "2026-12-01",
      "independentSolve": {
        "solvedBy": "uniexamer-education-and-assessment-team",
        "solvedAnswer": "d",
        "agreesWithKey": true,
        "uniquenessChecked": true,
        "workingNotes": "Carbon dioxide gas is a pure chemical substance with a fixed chemical formula, whereas air, sea water, petroleum, and brass are mixtures."
      },
      "notes": "Reviewed by the UniExamer education and assessment team and verified via blind independent solve; re-checked every option reference after option-order normalisation."
    },
    "state": "published",
    "quarantine": null,
    "tags": [
      "cent-s",
      "chemistry",
      "matter-laws"
    ],
    "translations": {}
  },
  "cent-s-phys-017": {
    "id": "cent-s-phys-017",
    "version": 1,
    "examKey": "cent-s",
    "sectionKey": "physics",
    "domainSlug": "cents-physics",
    "skillSlug": "cents-phys-kinematics",
    "subskillSlug": null,
    "responseType": "single_select",
    "difficulty": "medium",
    "difficultyBasis": "editorial",
    "stemMd": "A motorboat travels at a speed of $4\\,\\mathrm{m\\,s^{-1}}$ relative to the water. The boat is directed straight across a river that flows with a current speed of $3\\,\\mathrm{m\\,s^{-1}}$ parallel to the banks. What is the magnitude of the boat's total velocity relative to the ground?",
    "instructionsMd": null,
    "options": [
      {
        "id": "a",
        "label": "A",
        "textMd": "$7\\,\\mathrm{m\\,s^{-1}}$"
      },
      {
        "id": "b",
        "label": "B",
        "textMd": "$25\\,\\mathrm{m\\,s^{-1}}$"
      },
      {
        "id": "c",
        "label": "C",
        "textMd": "$12\\,\\mathrm{m\\,s^{-1}}$"
      },
      {
        "id": "d",
        "label": "D",
        "textMd": "$1\\,\\mathrm{m\\,s^{-1}}$"
      },
      {
        "id": "e",
        "label": "E",
        "textMd": "$5\\,\\mathrm{m\\,s^{-1}}$"
      }
    ],
    "answerKey": {
      "type": "single_select",
      "optionId": "e"
    },
    "explanationMd": "Since the boat's heading across the river and the river current are perpendicular, their velocities combine vectorially via the Pythagorean theorem: $v_{\\text{total}} = \\sqrt{v_{\\text{boat}}^2 + v_{\\text{current}}^2} = \\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5\\,\\mathrm{m\\,s^{-1}}$.",
    "distractorRationale": {
      "d": "This results from subtracting the speeds ($4 - 3$), which applies if moving directly against the current.",
      "a": "This results from adding the speeds ($4 + 3$), which applies if moving downstream with the current.",
      "c": "This results from multiplying the speeds ($4 \\times 3$), which is incorrect.",
      "b": "This is the square of the resultant velocity ($5^2$), failing to take the square root."
    },
    "estimatedSeconds": 90,
    "stimulusRef": null,
    "accessibilityText": "A motorboat travels at a speed of 4 m s^-1 relative to the water. The boat is directed straight across a river that flows with a current speed of 3 m s^-1 parallel to the banks. What is the magnitude of the boat's total velocity relative to the ground? 1 m s^-1. 5 m s^-1. 7 m s^-1. 12 m s^-1. 25 m s^-1.",
    "provenance": {
      "origin": "original",
      "authoredBy": "cent-s-physics-author-1",
      "aiAssisted": true,
      "notes": "Original CEnT-S practice item aligned to CISIA 2026/27 syllabus."
    },
    "rightsStatus": "original-owned",
    "review": {
      "author": "cent-s-physics-author-1",
      "reviewer": "uniexamer-education-and-assessment-team",
      "reviewedOn": "2026-12-01",
      "independentSolve": {
        "solvedBy": "uniexamer-education-and-assessment-team",
        "solvedAnswer": "e",
        "agreesWithKey": true,
        "uniquenessChecked": true,
        "workingNotes": "Total velocity magnitude is sqrt(4^2 + 3^2) = 5 m/s."
      },
      "notes": "Reviewed by the UniExamer education and assessment team and verified via blind independent solve; re-checked every option reference after option-order normalisation."
    },
    "state": "published",
    "quarantine": null,
    "tags": [
      "cent-s",
      "physics",
      "relative-velocity"
    ],
    "translations": {}
  }
};
