/**
 * Paket Soal Terstruktur: SMA IBC Entrance Test — Biology (Set B)
 * Source: 2. soal PMB SMA IBC set B.pdf (pages 1-5, 2020-2021).
 * Original English language preserved as in the source document.
 * 3 structured sections/questions (10 parts: 5 MCQs in Section I + 4 food-web parts in Section II Q1 + 1 dichotomous-key table in Section II Q2); total 20 marks.
 * Catatan arsip: Answer all questions in Section I (5 multiple-choice questions, assigned 1 mark each since individual MCQ marks are not printed on the source sheet) and Section II (Essay Question 1 with 10 marks across parts a–d, and Essay Question 2 worth 5 marks for completing Table 1.1; total 20 marks). Write your biological explanations, food chains, and classifications clearly. Original English wording from the source paper is preserved with minor OCR spacing cleanup.
 */
export default {
  id: 'bio9-ibc-entrance-biology-set-b',
  slug: 'sma-ibc-entrance-biology-set-b',
  subject: 'biologi',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Characteristics of Life, Taxonomy, Respiration & Enzymes, Food Webs & Dichotomous Keys',
  relatedChapterIds: [
    'ipa7-bab5-klasifikasi-makhluk-hidup',
    'ipa7-bab6-ekologi-keanekaragaman-hayati',
    'biologi10-bab1-keanekaragaman-hayati-dan-klasifikasi',
    'biologi10-bab4-ekosistem-dan-perubahan-lingkungan'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Biology (Set B)',
  totalMarks: 20,
  instructions:
    "Answer all questions clearly: Section I has 5 multiple-choice questions (1 mark each, 5 marks total) and Section II has 2 structured essay questions (15 marks total). Write your biological explanations, food chains, and classifications in clear steps.",
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '2. soal PMB SMA IBC set B.pdf (pages 1-5, 2020-2021)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Section I: Multiple Choice Questions',
      marks: 5,
      stem: 'Choose the single best option (A–D) for each of the following five questions (1 mark each).',
      parts: [
        {
          label: '1',
          marks: 1,
          figures: [
            {
              src: '/papers/bio9-ibc-entrance-biology-set-b/fig-1.webp',
              alt: 'Diagram of a plant leaf receiving sunlight, carbon dioxide from the air, and water from the soil to produce simple sugars.',
              caption: 'Leaf diagram showing inputs and products of a plant process.'
            }
          ],
          prompt:
            'The diagram shows a leaf on a plant.\n\nWhich characteristic of life is represented by the process above?\n- A. excretion\n- B. nutrition\n- C. respiration\n- D. sensitivity',
          answer: 'B. nutrition',
          principle:
            'Biology Principle: Nutrition is the taking in of materials for energy, growth, and development; in plants, this occurs via photosynthesis using light energy, carbon dioxide, and water to make organic nutrients (simple sugars).',
          solution:
            'The diagram illustrates photosynthesis: the leaf takes in carbon dioxide from the air and water from the soil, and uses light energy from the Sun to synthesize simple sugars.\n\n- **Nutrition** (B) is the characteristic of living organisms that involves obtaining or making nutrients (food) for energy, growth, and repair.\n- Excretion (A) is the removal of toxic materials and metabolic waste products.\n- Respiration (C) is the chemical breakdown of nutrient molecules in cells to release energy.\n- Sensitivity (D) is the ability to detect and respond to changes in the environment.\n\nTherefore, the correct answer is **B. nutrition**.',
          rubric: [{ code: 'B1', text: 'Selects B (nutrition) as the characteristic of life represented by photosynthesis.' }]
        },
        {
          label: '2',
          marks: 1,
          prompt:
            'Pure-breeding black-feathered chickens are mated with pure-breeding white-feathered chickens. All of the offspring ($F_1$ generation) have black feathers and white feathers.\n\nWhen two of the $F_1$ generation chickens are crossed, what will be the ratios of offspring phenotypes?\n- A. 1 black : 1 white\n- B. 1 black : 2 black and white : 1 white\n- C. 3 white : 1 black\n- D. 3 black : 1 white',
          answer: 'B. 1 black : 2 black and white : 1 white',
          principle:
            'Biology Principle: In codominance, both alleles are expressed equally in the heterozygote; crossing two $F_1$ heterozygotes ($C^B C^W \\times C^B C^W$) yields a $1 : 2 : 1$ genotypic and phenotypic ratio.',
          solution:
            'Let $C^B$ represent the allele for black feathers and $C^W$ represent the allele for white feathers.\n\n1. **Parental ($P$) cross:** $C^B C^B$ (black) $\\times$ $C^W C^W$ (white) produces $100\\%$ $C^B C^W$ ($F_1$ chickens expressing both black and white feathers—an example of codominance).\n2. **$F_1 \\times F_1$ cross:** $C^B C^W \\times C^B C^W$\n\n| Gametes | $C^B$ | $C^W$ |\n| :---: | :---: | :---: |\n| $C^B$ | $C^B C^B$ (black) | $C^B C^W$ (black and white) |\n| $C^W$ | $C^B C^W$ (black and white) | $C^W C^W$ (white) |\n\n3. **Phenotypic ratio:** $1\\text{ black} : 2\\text{ black and white} : 1\\text{ white}$.\n\nTherefore, the correct answer is **B**.',
          rubric: [{ code: 'B1', text: 'Selects B (1 black : 2 black and white : 1 white) using codominant inheritance.' }]
        },
        {
          label: '3',
          marks: 1,
          figures: [
            {
              src: '/papers/bio9-ibc-entrance-biology-set-b/fig-2.webp',
              alt: 'Illustration of a house mouse in side profile showing its ears, whiskers, limbs, and tail.',
              caption: 'House mouse (Mus musculus).'
            }
          ],
          prompt:
            'The image below shows a house mouse, whose scientific name is *Mus musculus*.\n\nWhich genus does it belong to?\n- A. Mammal\n- B. *musculus*\n- C. *Mus*\n- D. Vertebrate',
          answer: 'C. *Mus*',
          principle:
            'Biology Principle: In binomial nomenclature, an organism’s scientific name consists of two parts: the capitalized Genus name first, followed by the lowercase species epithet.',
          solution:
            'Under the binomial system of classification, the scientific name *Mus musculus* has two parts:\n\n1. The first word, ***Mus*** (always written with an uppercase initial letter), is the **genus**.\n2. The second word, *musculus* (written in lowercase), is the **species** epithet.\n\n"Vertebrate" and "Mammal" are broader taxonomic groupings (subphylum and class, respectively), not the genus. Therefore, the correct answer is **C. *Mus***.' ,
          rubric: [{ code: 'B1', text: 'Selects C (*Mus*) as the genus from the binomial name *Mus musculus*.' }]
        },
        {
          label: '4',
          marks: 1,
          figures: [
            {
              src: '/papers/bio9-ibc-entrance-biology-set-b/fig-3.webp',
              alt: 'Line graph showing the volume of air in a person’s lungs in cubic decimetres over 30 seconds at rest.',
              caption: 'Lung air volume over 30 seconds at rest.'
            },
            {
              src: '/papers/bio9-ibc-entrance-biology-set-b/fig-4.webp',
              alt: 'Four line graphs labeled A, B, C, and D showing different frequencies and amplitudes of lung air volume over 30 seconds.',
              caption: 'Candidate lung-volume graphs A–D after vigorous exercise.'
            }
          ],
          prompt:
            'The graph shows changes in the volume of air in the lungs of a person at rest, over a period of 30 seconds.\n\nWhich graph shows changes in the volume of air in the lungs of the same person immediately after they have done five minutes of vigorous exercise?\n- A. A\n- B. B\n- C. C\n- D. D',
          answer: 'C. C',
          principle:
            'Biology Principle: During and immediately after vigorous exercise, higher respiration demands cause both breathing rate (breaths per minute) and breathing depth (tidal volume / wave amplitude) to increase.',
          solution:
            'Compare the resting graph with graphs A–D over the $30\\ \\text{s}$ interval:\n\n- **At rest:** There are $8$ breaths in $30\\ \\text{s}$ with a small tidal volume (amplitude from roughly $0.95\\ \\text{dm}^3$ to $1.40\\ \\text{dm}^3$).\n- **Immediately after vigorous exercise:** Muscles need extra oxygen to repay the oxygen debt and must expel excess carbon dioxide rapidly, so **both breathing rate (frequency) and breathing depth (amplitude) increase**.\n  - **A** shows higher frequency ($14$ breaths) but the same shallow depth as rest.\n  - **B** shows greater depth but a much slower breathing rate ($3.5$ breaths).\n  - **C** shows **both** a higher breathing rate ($13$ breaths in $30\\ \\text{s}$) **and** a much greater depth ($\\approx 0.15\\ \\text{dm}^3$ to $1.75\\ \\text{dm}^3$).\n  - **D** shows greater depth but the same resting frequency ($8$ breaths).\n\nTherefore, the correct answer is **C**.',
          rubric: [{ code: 'B1', text: 'Selects C (showing both increased breathing frequency and increased tidal volume).' }]
        },
        {
          label: '5',
          marks: 1,
          figures: [
            {
              src: '/papers/bio9-ibc-entrance-biology-set-b/fig-5.webp',
              alt: 'Curve on a grid plotting enzyme rate of reaction on the vertical axis against pH from 3 to 9 on the horizontal axis.',
              caption: 'Effect of pH on the rate of an enzyme-catalysed reaction.'
            }
          ],
          prompt:
            'The graph shows the effect of pH on the rate of reaction of an enzyme.\n\nWhat does the graph show?\n- A. The enzyme is destroyed at pH 9.\n- B. The enzyme works best at pH 6.\n- C. The rate of reaction halves as the pH changes from pH 5 to pH 7.\n- D. The rate of reaction is the same at pH 5 and pH 8.5.',
          answer: 'D. The rate of reaction is the same at pH 5 and pH 8.5.',
          principle:
            'Biology Principle: Enzymes exhibit an optimum pH at the peak of their rate-versus-pH curve; points at equal vertical heights on either side of the peak have the same reaction rate.',
          solution:
            'Read the grid intersections on the graph (each horizontal square is $0.5\\ \\text{pH}$ units, and each vertical square represents $1$ unit of reaction rate):\n\n- **A is false:** At $\\text{pH}\\ 9$, the rate of reaction is $4$ vertical grid units (not zero), so the enzyme is still active and not completely destroyed.\n- **B is false:** The peak (optimum $\\text{pH}$) occurs at $\\text{pH}\\ 7$ ($10$ grid units), not $\\text{pH}\\ 6$ ($9$ grid units).\n- **C is false:** From $\\text{pH}\\ 5$ ($7$ grid units) to $\\text{pH}\\ 7$ ($10$ grid units), the rate increases rather than halves.\n- **D is true:** At $\\text{pH}\\ 5$, the plotted point is at $7$ vertical grid units; at $\\text{pH}\\ 8.5$ (one grid square to the right of $\\text{pH}\\ 8$), the curve also passes directly through $7$ vertical grid units.\n\nTherefore, the correct answer is **D**.',
          rubric: [{ code: 'B1', text: 'Selects D (rate of reaction is the same at pH 5 and pH 8.5).' }]
        }
      ]
    },
    {
      no: 2,
      title: 'Section II, Question 1: Amazon Rainforest Food Web',
      marks: 10,
      stem: 'The figure below shows a food web that is part of an ecosystem in the Amazon rainforest.',
      figures: [
        {
          src: '/papers/bio9-ibc-entrance-biology-set-b/fig-6.webp',
          alt: 'Food web diagram of an Amazon rainforest ecosystem showing arrows from producers (other plants, trees, grass) through primary and secondary consumers to top predators.',
          caption: 'Amazon rainforest food web.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Explain why the whole food web depends on the producers such as the grass and trees.',
          answer:
            'Producers carry out photosynthesis using light energy to make organic food (chemical energy); all consumers cannot make their own food and rely directly or indirectly on producers for energy and organic nutrients.',
          principle:
            'Biology Principle: Producers (autotrophs) convert light energy into chemical energy in organic molecules via photosynthesis, forming the energy base of every food web.',
          solution:
            '1. Producers (grass, trees, and other plants) use light energy from the Sun to carry out **photosynthesis**, converting carbon dioxide and water into carbohydrates (chemical energy).\n2. Consumers (herbivores and carnivores) cannot make their own food and must feed directly on producers or on other animals that ate producers, so all energy entering the food web originates from producers.',
          rubric: [
            { code: 'B1', text: 'States that producers make food / chemical energy by photosynthesis (using light energy).' },
            { code: 'B1', text: 'States that all consumers cannot make their own food and depend directly or indirectly on producers for energy.' }
          ]
        },
        {
          label: 'b',
          marks: 1,
          prompt: 'What trophic level is the sloth?',
          answer: 'Second trophic level (primary consumer)',
          principle:
            'Biology Principle: Trophic level 1 consists of producers, and organisms that feed directly on producers occupy trophic level 2 (primary consumers).',
          solution:
            'In the food web, the arrow points directly from **trees** (producer, trophic level 1) to **sloth**.\n\nBecause the sloth feeds directly on a producer, it is a **primary consumer** at the **second trophic level (trophic level 2)**.',
          rubric: [{ code: 'B1', text: 'Identifies the sloth as the second trophic level (or primary consumer).' }]
        },
        {
          label: 'c',
          marks: 5,
          prompt:
            'Complete a food chain of five stages from this food web.\n\n`[ 1 ]` $\\rightarrow$ `[ 2 ]` $\\rightarrow$ `[ 3 ]` $\\rightarrow$ `[ 4 ]` $\\rightarrow$ `[ 5 ]`',
          answer:
            'other plants $\\rightarrow$ katydid $\\rightarrow$ frog $\\rightarrow$ blue-crowned motmot $\\rightarrow$ boa constrictor (or trees $\\rightarrow$ katydid $\\rightarrow$ frog $\\rightarrow$ blue-crowned motmot $\\rightarrow$ boa constrictor)',
          principle:
            'Biology Principle: A food chain traces the transfer of energy through a linear sequence of organisms, starting with a producer and following the direction of the arrows.',
          solution:
            'Tracing the arrows from bottom to top in the Amazon rainforest food web gives two valid five-stage food chains:\n\n1. **other plants** $\\rightarrow$ **katydid** $\\rightarrow$ **frog** $\\rightarrow$ **blue-crowned motmot** $\\rightarrow$ **boa constrictor**\n2. **trees** $\\rightarrow$ **katydid** $\\rightarrow$ **frog** $\\rightarrow$ **blue-crowned motmot** $\\rightarrow$ **boa constrictor**\n\n(Every other path in this food web has only $3$ stages, so the katydid–frog–blue-crowned motmot–boa constrictor pathway is the unique $5$-stage chain structure.)',
          rubric: [
            { code: 'B1', text: 'Stage 1: Starts with a valid producer (`other plants` or `trees`).' },
            { code: 'B1', text: 'Stage 2: `katydid`.' },
            { code: 'B1', text: 'Stage 3: `frog`.' },
            { code: 'B1', text: 'Stage 4: `blue-crowned motmot`.' },
            { code: 'B1', text: 'Stage 5: `boa constrictor` (with all arrows in the correct energy-flow direction).' }
          ]
        },
        {
          label: 'd',
          marks: 2,
          prompt:
            'Jaguars are big cats that are hunted for their fur. Explain how the numbers of eagles might be affected if the jaguars were removed from this food web.',
          answer:
            'The number of harpie eagles would increase because jaguars no longer compete with eagles for sloths and howler monkeys, leaving more prey available for the eagles.',
          principle:
            'Biology Principle: When one predator is removed from a food web, interspecific competition for shared prey decreases, increasing food availability for competing predators.',
          solution:
            '1. **Effect on numbers:** The number of harpie eagles would **increase**.\n2. **Explanation:** In the food web, both jaguars and harpie eagles prey on **sloths** and **howler monkeys**. Removing jaguars eliminates a major predator and competitor, so more sloths and howler monkeys survive and are available as food for the harpie eagles.',
          rubric: [
            { code: 'B1', text: 'States that the number of eagles would increase.' },
            { code: 'B1', text: 'Explains that there is reduced competition / fewer sloths and howler monkeys eaten by jaguars, providing more food for eagles.' }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Section II, Question 2: Identification of Felidae Using a Dichotomous Key',
      marks: 5,
      stem: 'The figure below shows six members of the cat family, Felidae.\n\nUse the key to identify the cats, A to F. Tick (✓) the boxes in Table 1.1 to show how you identify each cat. Write the name of each cat in the correct box in the Table below. Cat A has been completed for you as an example.\n\n**Key**\n\n| Step | Description | Outcome |\n| :--- | :--- | :--- |\n| 1 (a) | Ears pointed | go to 5 |\n| 1 (b) | Ears rounded | go to 2 |\n| 2 (a) | Fur with no stripes or spots | *P. leo* |\n| 2 (b) | Fur with stripes or spots | go to 3 |\n| 3 (a) | Fur with stripes, but no spots | *P. tigris* |\n| 3 (b) | Fur with spots | go to 4 |\n| 4 (a) | Fur with spots, but no stripes | *A. jubatus* |\n| 4 (b) | Fur with spots and stripes | *N. nebulosa* |\n| 5 (a) | Fur with spots | *L. rufus* |\n| 5 (b) | Fur with no spots | *L. caracal* |',
      figures: [
        {
          src: '/papers/bio9-ibc-entrance-biology-set-b/fig-7.webp',
          alt: 'Six photographs of wild cat species (Felidae) labeled A through F showing ear shapes and coat patterns.',
          caption: 'Six members of the cat family, Felidae (A to F).'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 5,
          prompt:
            'Complete Table 1.1 for cats B to F by ticking (✓) the dichotomous key steps used and writing the scientific name of each cat.\n\n| cat | 1 (a) | 1 (b) | 2 (a) | 2 (b) | 3 (a) | 3 (b) | 4 (a) | 4 (b) | 5 (a) | 5 (b) | name of cat |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |\n| **A** | ✓ | | | | | | | | | ✓ | *L. caracal* |\n| **B** | | | | | | | | | | | |\n| **C** | | | | | | | | | | | |\n| **D** | | | | | | | | | | | |\n| **E** | | | | | | | | | | | |\n| **F** | | | | | | | | | | | |',
          answer:
            'B: 1(b), 2(b), 3(b), 4(a) — *A. jubatus*; C: 1(b), 2(a) — *P. leo*; D: 1(b), 2(b), 3(b), 4(b) — *N. nebulosa*; E: 1(a), 5(a) — *L. rufus*; F: 1(b), 2(b), 3(a) — *P. tigris*.',
          principle:
            'Biology Principle: A dichotomous key identifies organisms systematically through a sequence of paired, mutually exclusive observable features.',
          solution:
            'Follow the dichotomous key step by step for each photograph:\n\n- **Cat B (cheetah):** Rounded ears (`1(b)`) $\\rightarrow$ fur with stripes or spots (`2(b)`) $\\rightarrow$ fur with spots (`3(b)`) $\\rightarrow$ fur with spots, no stripes (`4(a)`) $\\rightarrow$ ***A. jubatus***.\n- **Cat C (lioness):** Rounded ears (`1(b)`) $\\rightarrow$ plain fur with no stripes or spots (`2(a)`) $\\rightarrow$ ***P. leo***.\n- **Cat D (clouded leopard):** Rounded ears (`1(b)`) $\\rightarrow$ fur with stripes or spots (`2(b)`) $\\rightarrow$ fur with spots (`3(b)`) $\\rightarrow$ fur with both spots and stripes (`4(b)`) $\\rightarrow$ ***N. nebulosa***.\n- **Cat E (bobcat/lynx):** Pointed ears (`1(a)`) $\\rightarrow$ fur with spots (`5(a)`) $\\rightarrow$ ***L. rufus***.\n- **Cat F (tiger):** Rounded ears (`1(b)`) $\\rightarrow$ fur with stripes or spots (`2(b)`) $\\rightarrow$ fur with stripes, no spots (`3(a)`) $\\rightarrow$ ***P. tigris***.\n\n**Completed Table 1.1:**\n\n| cat | 1 (a) | 1 (b) | 2 (a) | 2 (b) | 3 (a) | 3 (b) | 4 (a) | 4 (b) | 5 (a) | 5 (b) | name of cat |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |\n| **A** | ✓ | | | | | | | | | ✓ | *L. caracal* |\n| **B** | | ✓ | | ✓ | | ✓ | ✓ | | | | *A. jubatus* |\n| **C** | | ✓ | ✓ | | | | | | | | *P. leo* |\n| **D** | | ✓ | | ✓ | | ✓ | | ✓ | | | *N. nebulosa* |\n| **E** | ✓ | | | | | | | | ✓ | | *L. rufus* |\n| **F** | | ✓ | | ✓ | ✓ | | | | | | *P. tigris* |',
          rubric: [
            { code: 'B1', text: 'Cat B: Ticks 1(b), 2(b), 3(b), 4(a) and identifies *A. jubatus*.' },
            { code: 'B1', text: 'Cat C: Ticks 1(b), 2(a) and identifies *P. leo*.' },
            { code: 'B1', text: 'Cat D: Ticks 1(b), 2(b), 3(b), 4(b) and identifies *N. nebulosa*.' },
            { code: 'B1', text: 'Cat E: Ticks 1(a), 5(a) and identifies *L. rufus*.' },
            { code: 'B1', text: 'Cat F: Ticks 1(b), 2(b), 3(a) and identifies *P. tigris*.' }
          ]
        }
      ]
    }
  ]
};
