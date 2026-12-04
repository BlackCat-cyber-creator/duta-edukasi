/**
 * Structured Entrance Test Paper: Chemistry (Set A)
 * Source: 1. soal PMB SMA IBC set A.pdf (pages 12-15, 2020-2021).
 * Original English language preserved as in the source document.
 */
export default {
  id: 'kim9-ibc-entrance-chemistry-set-a',
  slug: 'sma-ibc-entrance-chemistry-set-a',
  subject: 'kimia',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Atomic Structure, Isotopes, Separation Apparatus, Acids, Bases, Salts & pH Indicators',
  relatedChapterIds: [
    'ipa8-bab5-unsur-senyawa-campuran',
    'ipa9-bab5-reaksi-kimia',
    'kimia10-bab1-hakikat-kimia-dan-struktur-atom',
    'kimia11-bab5-asam-basa-buffer-dan-hidrolisis'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Chemistry (Set A)',
  totalMarks: 12,
  instructions:
    'Set A. Answer all 8 questions clearly (Atomic Structure, Method of Mixture Separation, and Acid and Base). Question 4 preserves the exact printed mark allocations ([1], [1], [1], [1], [1] = 5 marks); each of the 7 multiple-choice questions (Questions 1–3 and 5–8) carries 1 mark to match the printed section total of 12 marks.',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '1. soal PMB SMA IBC set A.pdf (pages 12-15, 2020-2021)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Atomic Structure — Identifying Particles of the Same Element',
      marks: 1,
      stem: 'The table shows the numbers of particles present in the nuclei of four atoms or ions.\n\n| Particle | protons | neutrons | electrons |\n| :---: | :---: | :---: | :---: |\n| 1 | 18 | 22 | 18 |\n| 2 | 19 | 20 | 19 |\n| 3 | 19 | 21 | 19 |\n| 4 | 20 | 20 | 20 |',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which two particles belong to the same element?\n\n- A. 1 and 2\n- B. 1 and 4\n- C. 2 and 3\n- D. 2 and 4',
          answer: 'C. 2 and 3',
          principle:
            'Chemistry Principle: The identity of a chemical element is uniquely determined by its atomic number $Z$, which is the number of protons in the nucleus. Atoms or ions with the same proton number but different neutron numbers are isotopes of the same element.',
          solution:
            'Compare the number of protons in each particle:\n- Particle 1 has $18$ protons (argon, $\\text{Ar}$).\n- Particle 2 has $19$ protons (potassium, $\\text{K}$, mass number $19 + 20 = 39$).\n- Particle 3 has $19$ protons (potassium, $\\text{K}$, mass number $19 + 21 = 40$).\n- Particle 4 has $20$ protons (calcium, $\\text{Ca}$).\n\nSince particles 2 and 3 both contain $19$ protons, they are isotopes of the same element (potassium). Therefore, the correct option is **C**.',
          rubric: [{ code: 'B1', text: 'Selects option C (particles 2 and 3, both having 19 protons)' }]
        }
      ]
    },
    {
      no: 2,
      title: 'Subatomic Particle Balance in Positive Ions',
      marks: 1,
      stem: 'Consider the subatomic particles that make up an ion.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which statement describes positive ions?\n\n- A. Positive ions have more electrons than neutrons\n- B. Positive ions have more protons than neutrons\n- C. Positive ions have more electrons than protons\n- D. Positive ions have more protons than electrons',
          answer: 'D. Positive ions have more protons than electrons',
          principle:
            'Chemistry Principle: Protons carry a relative charge of $+1$, electrons carry $-1$, and neutrons are electrically neutral ($0$). A positive ion (cation) forms when a neutral atom loses one or more electrons, leaving more protons than electrons.',
          solution:
            'In any neutral atom, the number of protons equals the number of electrons. When an atom loses electrons to form a positive ion (cation), the positive charge of the nucleus exceeds the negative charge of the surrounding electrons:\n$$n_{\\text{protons}} > n_{\\text{electrons}}$$\nNeutrons have zero charge and do not determine the net electrical charge of an ion. Therefore, positive ions have more protons than electrons (**D**).',
          rubric: [{ code: 'B1', text: 'Selects option D (positive ions have more protons than electrons)' }]
        }
      ]
    },
    {
      no: 3,
      title: 'Atomic Diagrams of Helium Isotopes',
      marks: 1,
      stem: 'Two isotopes of helium are ${}^3_2\\text{He}$ and ${}^4_2\\text{He}$.',
      figures: [
        {
          src: '/papers/kim9-ibc-entrance-chemistry-set-a/fig-1.webp',
          alt: 'Four atomic particle arrangement options A to D comparing helium-3 and helium-4 isotopes with a key for electron, proton, neutron, and nucleus',
          caption: 'Figure 1: Particle arrangement diagrams for two helium isotopes (options A–D) and subatomic key.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which two diagrams show the arrangement of particles in these two isotopes?\n\n- A. Row A\n- B. Row B\n- C. Row C\n- D. Row D',
          answer: 'C',
          principle:
            'Chemistry Principle: For a neutral nuclide ${}^A_Z\\text{X}$, the atomic number $Z$ gives the number of protons (and electrons in a neutral atom), while the neutron number is $N = A - Z$. Protons and neutrons reside inside the central nucleus, whereas electrons occupy shells around the nucleus.',
          solution:
            'Determine the particle counts for each neutral helium isotope:\n1. For ${}^3_2\\text{He}$: $Z = 2$ protons, $N = 3 - 2 = 1$ neutron inside the nucleus, and $2$ electrons in the outer shell.\n2. For ${}^4_2\\text{He}$: $Z = 2$ protons, $N = 4 - 2 = 2$ neutrons inside the nucleus, and $2$ electrons in the outer shell.\n\nChecking each row in the diagram:\n- **A** shows $3$ electrons for ${}^3_2\\text{He}$ and $4$ electrons for ${}^4_2\\text{He}$ (incorrect).\n- **B** shows $1$ proton, $2$ neutrons, and $3$ electrons for ${}^3_2\\text{He}$ (incorrect).\n- **C** correctly shows $2$ protons and $1$ neutron in the nucleus with $2$ electrons for ${}^3_2\\text{He}$, and $2$ protons and $2$ neutrons in the nucleus with $2$ electrons for ${}^4_2\\text{He}$.\n- **D** shows $3$ protons and $4$ protons with no neutrons (incorrect).\n\nTherefore, the correct option is **C**.',
          rubric: [{ code: 'B1', text: 'Selects option C with the correct proton, neutron, and electron counts for both isotopes' }]
        }
      ]
    },
    {
      no: 4,
      title: 'Fractional Distillation of an Alcohol Mixture',
      marks: 5,
      stem: 'The table gives the boiling points of four alcohols.\n\n| Alcohols | Boiling point/$^\\circ\\text{C}$ |\n| :--- | :---: |\n| Methanol | 65 |\n| Ethanol | 79 |\n| Propanol | 97 |\n| Butanol | 117 |\n\nThe apparatus shown can be used to separate a mixture of the four alcohols shown in the table.',
      figures: [
        {
          src: '/papers/kim9-ibc-entrance-chemistry-set-a/fig-2.webp',
          alt: 'Fractional distillation apparatus showing heat source, labelled flask B, fractionating column, labelled instrument A, condenser, and beaker collecting alcohol',
          caption: 'Figure 2: Fractional distillation apparatus used to separate a mixture of alcohols.'
        }
      ],
      parts: [
        {
          label: '1',
          marks: 2,
          prompt: 'Name the apparatus labelled **A** and **B**.',
          answer: 'A: thermometer; B: round-bottomed flask (or distillation flask)',
          principle:
            'Chemistry Principle: Fractional distillation uses a round-bottomed (distillation) flask to heat the liquid mixture, a fractionating column for repeated vaporization–condensation cycles, and a thermometer positioned at the side-arm to monitor the boiling point of the vapor entering the condenser.',
          solution:
            '- **A**: **Thermometer** (placed at the top of the fractionating column with its bulb level with the side-arm to measure the temperature of the vapor passing into the condenser).\n- **B**: **Round-bottomed flask** (or **round-bottom flask** / **distillation flask**, which holds the mixture of alcohols being heated).',
          rubric: [
            { code: 'B1', text: 'Correctly identifies A as a thermometer' },
            { code: 'B1', text: 'Correctly identifies B as a round-bottomed flask (or distillation flask)' }
          ]
        },
        {
          label: '2',
          marks: 1,
          prompt: 'Add to the diagram one arrow to show where water enters the condenser.',
          answer:
            'An arrow pointing inward into the lower (right-hand) water jacket side-tube of the condenser, closest to the collection beaker.',
          principle:
            'Chemistry Principle: Cooling water must enter a Liebig condenser at the lowest inlet (near the distillate outlet) and leave at the highest outlet (near the fractionating column) so that the water jacket remains completely filled and provides efficient counter-current cooling.',
          solution:
            'Draw a single arrow pointing **into the bottom/lower side-tube** on the right-hand end of the condenser (the port nearest the receiving beaker).\n\nEntering at the lowest point forces cooling water upward against gravity, ensuring the outer jacket fills completely without trapped air bubbles and keeps the coldest water near the end where the last traces of vapor condense.',
          rubric: [
            { code: 'B1', text: 'Specifies an arrow entering at the lower (right-hand) condenser water port nearest the beaker' }
          ]
        },
        {
          label: '3',
          marks: 2,
          prompt: 'Which alcohol would be collected first? Explain your answer.',
          answer: 'Methanol; it has the lowest boiling point ($65^\\circ\\text{C}$) among the four alcohols.',
          principle:
            'Chemistry Principle: In fractional distillation of miscible liquids, the component with the lowest boiling point has the highest vapor pressure at a given temperature, so it reaches the top of the fractionating column and distills over first.',
          solution:
            '- **Alcohol collected first**: **Methanol**\n- **Explanation**: Methanol has the **lowest boiling point** ($65^\\circ\\text{C}$, compared with $79^\\circ\\text{C}$ for ethanol, $97^\\circ\\text{C}$ for propanol, and $117^\\circ\\text{C}$ for butanol), so it is the most volatile component and vaporizes to distill over first when the mixture is heated.',
          rubric: [
            { code: 'B1', text: 'Identifies Methanol as the alcohol collected first' },
            { code: 'B1', text: 'Explains that methanol has the lowest boiling point ($65^\\circ\\text{C}$)' }
          ]
        }
      ]
    },
    {
      no: 5,
      title: 'Definition and Formation of a Salt',
      marks: 1,
      stem: 'Consider the chemical classification of salts.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'A compound is a salt if it ….\n\n- A. Can neutralize an acid\n- B. Contains more than one element\n- C. Dissolves in water\n- D. Is formed when an acid reacts with a base',
          answer: 'D. Is formed when an acid reacts with a base',
          principle:
            'Chemistry Principle: A salt is an ionic compound formed by neutralization when the hydrogen ions ($\\text{H}^+$) of an acid are replaced by metal ions or ammonium ions ($\\text{NH}_4^+$) from a base (or alkali).',
          solution:
            'Evaluate each statement:\n- **A**: Neutralizing an acid is a property of a base/alkali, not of salts in general.\n- **B**: Containing more than one element describes any chemical compound (such as water or methane), not specifically a salt.\n- **C**: Many salts are insoluble in water (e.g., $\\text{AgCl}$, $\\text{BaSO}_4$), while many non-salts (e.g., ethanol, glucose) dissolve in water.\n- **D**: Neutralization between an acid and a base produces a salt (and water): $\\text{acid} + \\text{base} \\longrightarrow \\text{salt} + \\text{water}$.\n\nTherefore, the correct option is **D**.',
          rubric: [{ code: 'B1', text: 'Selects option D (is formed when an acid reacts with a base)' }]
        }
      ]
    },
    {
      no: 6,
      title: 'Typical Properties of Acids',
      marks: 1,
      stem: 'Recall the characteristic chemical and physical properties of aqueous acids.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which is not a typical property of an acid?\n\n- A. They react with alkalis producing water\n- B. They have pH > 7\n- C. They react with carbonates producing carbon dioxide\n- D. They turn litmus paper red',
          answer: 'B. They have pH > 7',
          principle:
            'Chemistry Principle: Aqueous acidic solutions have $\\text{pH} < 7$ (at $25^\\circ\\text{C}$), turn blue litmus red, neutralize alkalis to form salt and water, and react with metal carbonates to evolve carbon dioxide gas.',
          solution:
            'Check each statement:\n- **A**: Typical property of an acid ($\\text{acid} + \\text{alkali} \\longrightarrow \\text{salt} + \\text{water}$).\n- **B**: **Not** a property of an acid—solutions with $\\text{pH} > 7$ are alkaline (basic), whereas acids have $\\text{pH} < 7$.\n- **C**: Typical property of an acid ($\\text{acid} + \\text{carbonate} \\longrightarrow \\text{salt} + \\text{water} + \\text{CO}_2$).\n- **D**: Typical property of an acid (acids turn blue litmus paper red).\n\nTherefore, the correct option is **B**.',
          rubric: [{ code: 'B1', text: 'Selects option B (acids have pH < 7, not pH > 7)' }]
        }
      ]
    },
    {
      no: 7,
      title: 'Identifying Alkaline Solutions on the pH Scale',
      marks: 1,
      stem: 'The diagram shows the pH values of four solutions.',
      figures: [
        {
          src: '/papers/kim9-ibc-entrance-chemistry-set-a/fig-3.webp',
          alt: 'Numbered pH scale strip from 1 to 14 with arrows marking solutions P, Q, R, and S at distinct positions',
          caption: 'Figure 3: pH scale diagram showing the pH values of solutions P, Q, R, and S.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which of these solutions are alkaline?\n\n- A. P only\n- B. P and Q only\n- C. Q, R, and S only\n- D. R and S only',
          answer: 'D. R and S only',
          principle:
            'Chemistry Principle: On the pH scale (1–14), solutions with $\\text{pH} < 7$ are acidic, $\\text{pH} = 7$ is neutral, and solutions with $\\text{pH} > 7$ are alkaline.',
          solution:
            'Read the pH value of each solution from the diagram:\n- **P**: $\\text{pH} = 4$ (acidic, since $\\text{pH} < 7$)\n- **Q**: $\\text{pH} = 7$ (neutral, neither acidic nor alkaline)\n- **R**: $\\text{pH} = 9$ (alkaline, since $\\text{pH} > 7$)\n- **S**: $\\text{pH} = 13$ (alkaline, since $\\text{pH} > 7$)\n\nOnly **R and S** have $\\text{pH} > 7$, so the correct option is **D**.',
          rubric: [{ code: 'B1', text: 'Selects option D (R and S only, both having pH > 7)' }]
        }
      ]
    },
    {
      no: 8,
      title: 'Acid-Base Indicator Colors at pH 2',
      marks: 1,
      stem: 'Two indicators, bromophenol blue and congo red, show the following colors in acidic and alkaline solutions.\n\n| indicator | acid | alkali |\n| :--- | :---: | :---: |\n| Bromophenol blue | Yellow | Blue |\n| Congo red | Violet | Red |',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'A few drops of each indicator are added to separate samples of a solution of pH 2. What are the colors of the indicators in this solution?\n\n| Option | Bromophenol blue (in a solution of pH 2) | Congo red (in a solution of pH 2) |\n| :---: | :---: | :---: |\n| A | Blue | Red |\n| B | Blue | Violet |\n| C | Yellow | Red |\n| D | Yellow | Violet |',
          answer: 'D (Bromophenol blue: Yellow; Congo red: Violet)',
          principle:
            'Chemistry Principle: A solution with $\\text{pH} = 2$ has $\\text{pH} < 7$ and is strongly acidic, so any acid-base indicator added to it displays its acidic color.',
          solution:
            'Since $\\text{pH} = 2 < 7$, the solution is acidic. Reading the **acid** column of the indicator table:\n- **Bromophenol blue** in acid is **Yellow**.\n- **Congo red** in acid is **Violet**.\n\nMatching this pair against the options table gives row **D** (Yellow and Violet).',
          rubric: [{ code: 'B1', text: 'Selects option D (Yellow for bromophenol blue and Violet for congo red)' }]
        }
      ]
    }
  ]
};
