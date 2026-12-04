/**
 * Structured Practice Paper: SMA IBC Entrance Test — Chemistry (2024–2025)
 * Source: 5b. Chemistry.pdf (pages 1-3, 2024-2025).
 * Original English language preserved as in the source document.
 */
export default {
  id: 'kim9-ibc-entrance-chemistry-2024',
  slug: 'sma-ibc-entrance-chemistry-2024',
  subject: 'kimia',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'States of Matter, Laboratory Apparatus, Mixture Separation, Hazard Symbols, Atomic Structure & Ions',
  relatedChapterIds: [
    'ipa7-bab2-zat-dan-perubahannya',
    'ipa8-bab5-unsur-senyawa-campuran',
    'kimia10-bab1-hakikat-kimia-dan-struktur-atom'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Chemistry (2024–2025)',
  totalMarks: 14,
  instructions:
    'Answer all 4 structured questions (14 marks total across all subparts). Calculators are not allowed, and clear reasoning should be shown in every answer. Note on marks: the printed sub-item marks in this Chemistry section sum to 14 marks (including 1 mark assigned to the unlabelled multiple-choice item 4c), although the original cover header displayed a score box out of 24.',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '5b. Chemistry.pdf (pages 1-3, 2024-2025)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Compressibility of Gases and Solids',
      marks: 1,
      stem: 'An attempt was made to compress a gas and a solid using the apparatus shown.',
      figures: [
        {
          src: '/papers/kim9-ibc-entrance-chemistry-2024/fig-1.webp',
          alt: 'Two vertical cylinders fitted with movable pistons containing a gas on the left and a solid on the right',
          caption: 'Apparatus comparing compression of a gas and a solid under a piston.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which substance would be compressed and what is the reason for this?\n\n| Option | Substance | Reason |\n| :---: | :--- | :--- |\n| A. | Gas | The gas particles are close together |\n| B. | Gas | The gas particles are far apart |\n| C. | Solid | The solid particles are close together |\n| D. | Solid | The solid particles are far apart |\n| E. | Both | Both particles are compressible |',
          answer: 'B. Gas — The gas particles are far apart',
          principle:
            'Chemistry Principle: Particle arrangement determines compressibility. Gas particles are widely spaced with large empty gaps between them, whereas solid particles are tightly packed in fixed positions with almost no free space to move closer together.',
          solution:
            '1. Compare particle spacing in the two states of matter:\n   - **Gas**: Particles are far apart and move freely in all directions, leaving plenty of empty space. Pushing the piston down reduces the volume by pushing the particles closer together, so a gas is **easily compressed**.\n   - **Solid**: Particles are closely packed in a fixed, regular arrangement with negligible space between them, so pushing the piston cannot significantly reduce its volume.\n2. Matching the substance (`Gas`) and the reason (`The gas particles are far apart`) gives option **B**.',
          rubric: [
            {
              code: 'B1',
              text: 'Selects option B (Gas, because the gas particles are far apart)'
            }
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Common Laboratory Apparatus and Separation Methods',
      marks: 4,
      stem: 'Look at the diagrams of common laboratory apparatus.',
      parts: [
        {
          label: 'a1',
          marks: 1,
          figures: [
            {
              src: '/papers/kim9-ibc-entrance-chemistry-2024/fig-2.webp',
              alt: 'Beaker of liquid heated on a tripod with a wire gauze and burner, with a pointer line to a tilted rod inside',
              caption: 'Laboratory apparatus diagram 1 with an empty identification box.'
            }
          ],
          prompt: 'Complete the empty box to identify the piece of apparatus labeled in diagram 1.',
          answer: 'Glass stirring rod (stirring rod / glass rod)',
          principle:
            'Chemistry Principle: Standard laboratory glassware has specific names and functions; a thin cylindrical glass rod placed inside a beaker is used to stir mixtures and promote dissolving or even heating.',
          solution:
            'In diagram 1, the beaker containing liquid sits on a wire gauze supported by a tripod over a Bunsen burner. The pointer line points directly to the **glass stirring rod** (also accepted as **stirring rod** or **glass rod**) resting inside the beaker.',
          rubric: [
            {
              code: 'B1',
              text: 'Correctly identifies the pointed apparatus as a glass stirring rod (or stirring rod / glass rod)'
            }
          ]
        },
        {
          label: 'a2',
          marks: 1,
          figures: [
            {
              src: '/papers/kim9-ibc-entrance-chemistry-2024/fig-3.webp',
              alt: 'Evaporating dish with rising vapor above a tripod and burner, with a pointer line to the heating apparatus below',
              caption: 'Laboratory apparatus diagram 2 with an empty identification box.'
            }
          ],
          prompt: 'Complete the empty box to identify the piece of apparatus labeled in diagram 2.',
          answer: 'Bunsen burner',
          principle:
            'Chemistry Principle: In standard heating setups for mixture separation, a gas burner with an adjustable air collar provides a controlled flame beneath a tripod and evaporating dish.',
          solution:
            'In diagram 2, an evaporating dish containing a solution is heated over a tripod. The pointer line indicates the vertical barrel of the **Bunsen burner** underneath the tripod.',
          rubric: [
            {
              code: 'B1',
              text: 'Correctly identifies the pointed apparatus as a Bunsen burner'
            }
          ]
        },
        {
          label: 'b',
          marks: 1,
          prompt: 'What name is given to the separation method in a2?',
          answer: 'Evaporation (or evaporation to dryness / crystallization)',
          principle:
            'Chemistry Principle: Evaporation separates a dissolved solid (solute) from a liquid solvent by heating the solution until the volatile solvent vaporizes and leaves the solid behind.',
          solution:
            'Diagram 2 shows a solution heated in an open evaporating dish with vapor rising into the air, leaving solid crystals behind. This physical separation technique is called **evaporation** (crystallization is also an accepted related term when forming crystals from a hot saturated solution).',
          rubric: [
            {
              code: 'B1',
              text: 'Identifies the separation method as evaporation (or crystallization)'
            }
          ]
        },
        {
          label: 'c',
          marks: 1,
          prompt: 'Give an example of a mixture that can be separated using the method in a2.',
          answer: 'Salt water (a mixture of sodium chloride and water)',
          principle:
            'Chemistry Principle: Evaporation works for homogeneous solutions consisting of a non-volatile soluble solid dissolved in a volatile liquid solvent.',
          solution:
            'A classic example is **salt water** (table salt / $\\text{NaCl}$ dissolved in water). When heated in the evaporating dish, the water evaporates as steam and solid salt remains in the dish. (Other valid examples include aqueous copper(II) sulfate solution or sugar dissolved in water.)',
          rubric: [
            {
              code: 'B1',
              text: 'Gives a valid soluble solid-in-liquid mixture such as salt water (aqueous sodium chloride)'
            }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Chemical Hazard Symbols',
      marks: 2,
      stem: 'Consider the following hazardous symbol of a chemical.',
      figures: [
        {
          src: '/papers/kim9-ibc-entrance-chemistry-2024/fig-4.webp',
          alt: 'Red-bordered diamond chemical hazard pictogram showing a black skull and crossbones symbol',
          caption: 'Chemical hazard symbol shown on a chemical container.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'What is the name of the symbol?',
          answer: 'Toxic (Acute Toxicity / Poisonous)',
          principle:
            'Chemistry Principle: Under the Globally Harmonized System (GHS), the skull-and-crossbones pictogram inside a red diamond identifies chemicals with acute toxicity.',
          solution:
            'The red-bordered diamond containing a skull and crossbones is the GHS hazard pictogram named **Toxic** (formally **Acute Toxicity**, also commonly referred to as **Poisonous**).',
          rubric: [
            {
              code: 'B1',
              text: 'Names the symbol as Toxic, Acute Toxicity, or Poisonous'
            }
          ]
        },
        {
          label: 'b',
          marks: 1,
          prompt: 'What does this symbol mean?',
          answer:
            'The chemical is poisonous/toxic and can cause serious illness, severe injury, or death even in small amounts if swallowed, inhaled, or absorbed through the skin.',
          principle:
            'Chemistry Principle: Hazard pictograms communicate specific health or physical risks so laboratory users take proper precautions (such as using a fume hood, gloves, and avoiding ingestion or skin contact).',
          solution:
            'This symbol warns that the substance is **highly toxic (poisonous)**: exposure through **inhalation, ingestion, or skin contact** can cause severe poisoning, organ damage, or death, even at low doses.',
          rubric: [
            {
              code: 'B1',
              text: 'Explains that the substance is poisonous/toxic and can cause severe harm or death if inhaled, swallowed, or absorbed through skin'
            }
          ]
        }
      ]
    },
    {
      no: 4,
      title: 'Atomic Structure, Isotopes, and Ions',
      marks: 7,
      stem: 'Atomic structure refers to the organization and arrangement of subatomic particles within an atom, which is the fundamental building block of matter. Atoms are composed of three main types of subatomic particles: protons, neutrons, and electrons. Atoms are typically electrically neutral because the number of protons equals the number of electrons. The atomic number (number of protons) determines the element\'s identity. The mass number of an atom is the sum of its protons and neutrons.\n\nThe table shows the number of particles present in four atoms.\n\n| Atom | protons | neutrons | electrons |\n| :---: | :---: | :---: | :---: |\n| P | 7 | 8 | 7 |\n| Q | 19 | 20 | 19 |\n| R | 20 | 20 | 20 |\n| S | 7 | 7 | 7 |',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'Which two particles belong to the same element?',
          answer: 'P and S',
          principle:
            'Chemistry Principle: The identity of an element is uniquely determined by its atomic number ($Z$), which is the number of protons in the nucleus. Atoms of the same element with different numbers of neutrons are isotopes.',
          solution:
            'Check the number of protons in each atom:\n- Atom **P**: $7$ protons\n- Atom **Q**: $19$ protons\n- Atom **R**: $20$ protons\n- Atom **S**: $7$ protons\n\nBoth **P** and **S** have $7$ protons (so both are atoms of nitrogen, specifically isotopes $^{15}\\text{N}$ and $^{14}\\text{N}$). Therefore, **P and S** belong to the same element.',
          rubric: [
            {
              code: 'B1',
              text: 'Identifies P and S as the two particles belonging to the same element (both have 7 protons)'
            }
          ]
        },
        {
          label: 'b',
          marks: 1,
          prompt: 'What is the mass number of atom Q?',
          answer: '$39$',
          answerNumeric: [{ name: 'massNumberQ', value: 39, unit: '' }],
          principle:
            'Chemistry Principle: The mass number ($A$) of an atom equals the sum of its protons ($p$) and neutrons ($n$): $A = p + n$.',
          solution:
            'From the table, atom **Q** has $19$ protons and $20$ neutrons.\n$$A = p + n = 19 + 20 = 39$$\nSo the mass number of atom Q is **$39$**.',
          rubric: [
            {
              code: 'A1',
              text: 'Calculates mass number of atom Q correctly as $19 + 20 = 39$'
            }
          ]
        },
        {
          label: 'c',
          marks: 1,
          prompt:
            'Which statement describes positive ions?\n- A. Positive ions have more electrons than neutrons.\n- B. Positive ions have more protons than neutrons.\n- C. Positive ions have more electrons than protons.\n- D. Positive ions have more protons than electrons.',
          answer: 'D. Positive ions have more protons than electrons.',
          principle:
            'Chemistry Principle: A proton carries a $+1$ charge and an electron carries a $-1$ charge. A positive ion (cation) forms when a neutral atom loses one or more electrons, leaving an excess of positively charged protons.',
          solution:
            'In a neutral atom, the number of protons equals the number of electrons. When an atom loses one or more negatively charged electrons, it becomes a **positive ion (cation)** with a net positive charge because it now has **more protons than electrons**. Thus, option **D** is correct.',
          rubric: [
            {
              code: 'B1',
              text: 'Selects option D (Positive ions have more protons than electrons)'
            }
          ]
        },
        {
          label: 'd',
          marks: 4,
          prompt:
            'An ion is an electrically charged atom or molecule resulting from losing or gaining one or more electrons. There are two main types of ions:\n- **Cations** are positively charged ions. They are formed when an atom loses one or more electrons.\n- **Anions** are negatively charged ions. They are formed when an atom gains one or more electrons.\n\nFill in the missing items in the table below!\n\n| No. | Atom or ion | p | e | n | Mass number |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| a. | $\\text{Na}^+$ | 11 | ? | ? | 23 |\n| b. | $\\text{O}^{2-}$ | 8 | ? | 8 | ? |\n| c. | $\\text{P}$ | ? | 15 | 16 | ? |\n| d. | $\\text{Al}^{3+}$ | 13 | ? | ? | 27 |',
          answer:
            'a. $\\text{Na}^+$: $e = 10$, $n = 12$; b. $\\text{O}^{2-}$: $e = 10$, Mass number $= 16$; c. $\\text{P}$: $p = 15$, Mass number $= 31$; d. $\\text{Al}^{3+}$: $e = 10$, $n = 14$',
          answerNumeric: [
            { name: 'Na_e', value: 10, unit: '' },
            { name: 'Na_n', value: 12, unit: '' },
            { name: 'O_e', value: 10, unit: '' },
            { name: 'O_massNumber', value: 16, unit: '' },
            { name: 'P_p', value: 15, unit: '' },
            { name: 'P_massNumber', value: 31, unit: '' },
            { name: 'Al_e', value: 10, unit: '' },
            { name: 'Al_n', value: 14, unit: '' }
          ],
          principle:
            'Chemistry Principle: For any atom or monatomic ion with charge $q$, the electron count is $e = p - q$, and the mass number is $A = p + n$ (so $n = A - p$). For a neutral atom ($q = 0$), $p = e$.',
          solution:
            'Use $e = p - q$ and $A = p + n$ for each row:\n\n1. **Row a ($\\text{Na}^+$)**: $p = 11$, charge $q = +1$, mass number $A = 23$.\n   - $e = 11 - 1 = 10$\n   - $n = 23 - 11 = 12$\n\n2. **Row b ($\\text{O}^{2-}$)**: $p = 8$, charge $q = -2$, $n = 8$.\n   - $e = 8 - (-2) = 10$\n   - $A = 8 + 8 = 16$\n\n3. **Row c ($\\text{P}$, neutral atom)**: $q = 0$, $e = 15$, $n = 16$.\n   - $p = e = 15$\n   - $A = 15 + 16 = 31$\n\n4. **Row d ($\\text{Al}^{3+}$)**: $p = 13$, charge $q = +3$, mass number $A = 27$.\n   - $e = 13 - 3 = 10$\n   - $n = 27 - 13 = 14$\n\nCompleted table:\n\n| No. | Atom or ion | p | e | n | Mass number |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| a. | $\\text{Na}^+$ | 11 | **10** | **12** | 23 |\n| b. | $\\text{O}^{2-}$ | 8 | **10** | 8 | **16** |\n| c. | $\\text{P}$ | **15** | 15 | 16 | **31** |\n| d. | $\\text{Al}^{3+}$ | 13 | **10** | **14** | 27 |',
          rubric: [
            { code: 'A1', text: 'Completes row a ($\\text{Na}^+$) correctly: $e = 10$ and $n = 12$' },
            { code: 'A1', text: 'Completes row b ($\\text{O}^{2-}$) correctly: $e = 10$ and mass number $= 16$' },
            { code: 'A1', text: 'Completes row c ($\\text{P}$) correctly: $p = 15$ and mass number $= 31$' },
            { code: 'A1', text: 'Completes row d ($\\text{Al}^{3+}$) correctly: $e = 10$ and $n = 14$' }
          ]
        }
      ]
    }
  ]
};
