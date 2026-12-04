/**
 * Structured Practice Paper: SMA IBC Entrance Test — Chemistry (Set B)
 * Source: 2. soal PMB SMA IBC set B.pdf (pages 6-8, 2021-2022).
 * Original English language preserved as in the source document.
 */
export default {
  id: 'kim9-ibc-entrance-chemistry-set-b',
  slug: 'sma-ibc-entrance-chemistry-set-b',
  subject: 'kimia',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Distillation Separation, Subatomic Particles, Nucleon Number & Ion Composition',
  relatedChapterIds: [
    'ipa7-bab2-zat-dan-perubahannya',
    'ipa8-bab5-unsur-senyawa-campuran',
    'kimia10-bab1-hakikat-kimia-dan-struktur-atom'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Chemistry (Set B)',
  totalMarks: 12,
  instructions:
    'Answer all questions clearly and show your reasoning step by step. Calculators are not allowed. Marks are shown in brackets for each part (total: 12 marks across 2 structured questions).',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '2. soal PMB SMA IBC set B.pdf (pages 6-8, 2021-2022)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Distillation Apparatus and Separation by Boiling Point',
      marks: 3,
      stem:
        'Water can be obtained from salt water using distillation method. The solution is heated in the flask until it boils. The steam rises into the Liebig condenser, where it condenses back into water. The salt is left behind in the flask. Water has lower boiling point than salt so it condenses first.\n\nThe mixture of vinegar and ethanol also can be separated using the same method. The table below shows the boiling point of vinegar and ethanol:\n\n| Substance | Boiling point ($^\\circ\\text{C}$) |\n| :--- | :---: |\n| Vinegar | $118^\\circ\\text{C}$ |\n| Ethanol | $78^\\circ\\text{C}$ |',
      figures: [
        {
          src: '/papers/kim9-ibc-entrance-chemistry-set-b/fig-1.webp',
          alt: 'Labeled simple distillation apparatus diagram with thermometer, flask A, liquid mixture B, condenser C, and receiving beaker D',
          caption: 'Simple distillation apparatus with components labeled A, B, C, and D.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'From the diagram given, which letter shows the Liebig condenser?',
          answer: 'C',
          principle:
            'Chemistry Principle: In a distillation apparatus, the Liebig condenser is the inclined water-jacketed cooling tube connecting the side arm of the distillation flask to the receiving vessel, with cooling water entering at the lower inlet and leaving at the upper outlet.',
          solution:
            'Inspecting each label on the distillation diagram:\n- **A** points to the round-bottomed distillation flask.\n- **B** points to the salt water mixture inside the flask.\n- **C** points to the **Liebig condenser** (the water-jacketed glass tube with cooling water flowing in at the bottom and out at the top).\n- **D** points to the receiving beaker collecting the condensed distillate.\n\nTherefore, the letter that shows the Liebig condenser is **C**.',
          rubric: [
            {
              code: 'B1',
              text: 'Identifies letter C as the Liebig condenser from the labeled distillation diagram'
            }
          ]
        },
        {
          label: 'b',
          marks: 1,
          prompt: 'Write one function of condenser.',
          answer: 'To cool hot vapour (steam) and condense it back into a liquid.',
          principle:
            'Chemistry Principle: A condenser removes thermal energy from rising vapour using circulating cold water, causing the gas to undergo condensation back into a pure liquid distillate.',
          solution:
            'One function of the Liebig condenser is to **cool down the hot vapour (steam) rising from the distillation flask and condense it back into a liquid** so that it drips into the receiving beaker.',
          rubric: [
            {
              code: 'B1',
              text: 'States a correct function of the condenser (cools vapour and condenses it into liquid)'
            }
          ]
        },
        {
          label: 'c',
          marks: 1,
          prompt: 'In the mixture of vinegar and ethanol, which substance is the distillate?',
          answer: 'Ethanol',
          principle:
            'Chemistry Principle: During distillation of a miscible liquid mixture, the component with the lower boiling point vaporizes first, passes into the condenser, and is collected in the receiver as the distillate.',
          solution:
            'Compare the boiling points given in the table:\n- Ethanol: $78^\\circ\\text{C}$\n- Vinegar: $118^\\circ\\text{C}$\n\nSince ethanol has the lower boiling point ($78^\\circ\\text{C} < 118^\\circ\\text{C}$), it boils and vaporizes first when the mixture is heated, condenses in the Liebig condenser, and collects in the receiving beaker. Thus, **ethanol** is the distillate.',
          rubric: [
            {
              code: 'B1',
              text: 'Identifies ethanol as the distillate because it has the lower boiling point ($78^\\circ\\text{C}$)'
            }
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Atomic Structure, Subatomic Particles, Nucleon Number & Ions',
      marks: 9,
      stem:
        'Everything is made up of billions of atoms. The atoms of all elements are extremely small, in fact they are too small to be seen. Inside an atom there are three subatomic particle called proton ($\\text{p}$), electron ($\\text{e}$), and neutron ($\\text{n}$). The protons and neutrons are found in the center of the atom, which is called the nucleus. The rest of the atom surrounding the nucleus is where electrons are most likely to be found.\n\nA summary of each type of particle, its mass and relative charge is shown in the table.\n\n| Particle | Symbol | Mass (amu) | Charge |\n| :--- | :---: | :---: | :---: |\n| Proton | $\\text{p}$ | $1$ | $+1$ |\n| Neutron | $\\text{n}$ | $1$ | $0$ |\n| Electron | $\\text{e}$ | $1/1837$ | $-1$ |\n\nAlthough atoms contain electrically charged particles, the atoms themselves are electrically neutral (they have no overall electric charge). The mass of any atom depends on the number of protons and neutrons in its nucleus. The total number of protons and neutrons found in the nucleus of an atom is called the nucleon number (or mass number) and is given the symbol $A$. The number of protons in the nucleus of an atom is called the proton number (or atomic number) and is given the symbol $Z$.\n\nAtoms are electrically neutral, and the positiveness of the protons is balanced by the negativeness of the electrons, so in a neutral atom:\n\n$$\\text{Number of protons} = \\text{number of electrons}$$\n\nAn ion is an electrically charged particle. When an atom loses one or more electrons it becomes a positively charged ion ($\\text{number of p} > \\text{number of e}$). When an atom gains one or more electrons it becomes a negatively charged ion ($\\text{number of p} < \\text{number of e}$).\n\nFrom the information given, answer the following questions:',
      figures: [
        {
          src: '/papers/kim9-ibc-entrance-chemistry-set-b/fig-2.webp',
          alt: 'Diagram of an atom showing the central nucleus containing neutrons and protons surrounded by the electron region',
          caption: 'Diagram of an atom illustrating the nucleus and surrounding electron region.'
        },
        {
          src: '/papers/kim9-ibc-entrance-chemistry-set-b/fig-3.webp',
          alt: 'Nuclide notation diagram for helium showing nucleon number A, proton number Z, and element symbol',
          caption: 'Standard nuclide notation showing nucleon number (A), proton number (Z), and element symbol.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'Consider the following diagram of sodium ($\\text{Na}$).\n\nBased on the diagram, what is the nucleon number?',
          figures: [
            {
              src: '/papers/kim9-ibc-entrance-chemistry-set-b/fig-4.webp',
              alt: 'Shell model diagram of a sodium atom showing protons and neutrons in the central nucleus and electrons arranged in concentric shells',
              caption: 'Atomic diagram of sodium (Na) showing its nucleus and electron shells.'
            }
          ],
          answer: '$23$',
          answerNumeric: [{ name: 'nucleon_number', value: 23, unit: '' }],
          principle:
            'Chemistry Principle: The nucleon number (mass number, $A$) of an atom equals the total number of protons ($Z$) and neutrons ($N$) inside its nucleus: $A = Z + N$.',
          solution:
            'From the nucleus of the sodium ($\\text{Na}$) atom shown in the diagram, there are $11$ protons ($11\\text{p}$) and $12$ neutrons ($12\\text{n}$).\n\n$$A = \\text{number of protons} + \\text{number of neutrons} = 11 + 12 = 23$$\n\nTherefore, the nucleon number of the sodium atom is **$23$**.',
          rubric: [
            {
              code: 'A1',
              text: 'Sums the protons and neutrons in the nucleus ($11 + 12$) to give nucleon number $23$'
            }
          ]
        },
        {
          label: 'b',
          marks: 8,
          prompt:
            'Complete the following table:\n\n| Atom or ion | Proton | Electron | Neutron | Mass |\n| :--- | :---: | :---: | :---: | :---: |\n| $\\text{Ca}$ | $20$ | | $20$ | |\n| $\\text{N}$ | | $7$ | $7$ | |\n| $\\text{O}^{2-}$ | $8$ | | | $16$ |\n| $\\text{Al}^{3+}$ | $13$ | | $14$ | |',
          answer:
            '$\\text{Ca}$: Electron $= 20$, Mass $= 40$; $\\text{N}$: Proton $= 7$, Mass $= 14$; $\\text{O}^{2-}$: Electron $= 10$, Neutron $= 8$; $\\text{Al}^{3+}$: Electron $= 10$, Mass $= 27$.',
          answerNumeric: [
            { name: 'Ca_electron', value: 20, unit: '' },
            { name: 'Ca_mass', value: 40, unit: '' },
            { name: 'N_proton', value: 7, unit: '' },
            { name: 'N_mass', value: 14, unit: '' },
            { name: 'O2-_electron', value: 10, unit: '' },
            { name: 'O2-_neutron', value: 8, unit: '' },
            { name: 'Al3+_electron', value: 10, unit: '' },
            { name: 'Al3+_mass', value: 27, unit: '' }
          ],
          principle:
            'Chemistry Principle: For any atom or ion, $\\text{Mass (nucleon number)} = p + n$, and $\\text{Net charge} = p - e$, so $e = p - q$ (a neutral atom has $e = p$, a cation of charge $+q$ has lost $q$ electrons, and an anion of charge $-q$ has gained $q$ electrons).',
          solution:
            'Compute each missing entry row by row:\n\n1. **$\\text{Ca}$ (neutral calcium atom, $q = 0$):**\n   - Given $p = 20$ and $n = 20$.\n   - Since the atom is neutral, $e = p = 20$.\n   - $\\text{Mass} = p + n = 20 + 20 = 40$.\n\n2. **$\\text{N}$ (neutral nitrogen atom, $q = 0$):**\n   - Given $e = 7$ and $n = 7$.\n   - Since the atom is neutral, $p = e = 7$.\n   - $\\text{Mass} = p + n = 7 + 7 = 14$.\n\n3. **$\\text{O}^{2-}$ (oxide ion, $q = -2$):**\n   - Given $p = 8$ and $\\text{Mass} = 16$.\n   - A charge of $2-$ means the oxygen atom gained $2$ electrons: $e = 8 + 2 = 10$.\n   - $n = \\text{Mass} - p = 16 - 8 = 8$.\n\n4. **$\\text{Al}^{3+}$ (aluminium ion, $q = +3$):**\n   - Given $p = 13$ and $n = 14$.\n   - A charge of $3+$ means the aluminium atom lost $3$ electrons: $e = 13 - 3 = 10$.\n   - $\\text{Mass} = p + n = 13 + 14 = 27$.\n\nCompleted table:\n\n| Atom or ion | Proton | Electron | Neutron | Mass |\n| :--- | :---: | :---: | :---: | :---: |\n| $\\text{Ca}$ | $20$ | **$20$** | $20$ | **$40$** |\n| $\\text{N}$ | **$7$** | $7$ | $7$ | **$14$** |\n| $\\text{O}^{2-}$ | $8$ | **$10$** | **$8$** | $16$ |\n| $\\text{Al}^{3+}$ | $13$ | **$10$** | $14$ | **$27$** |',
          rubric: [
            { code: 'A1', text: 'Finds $\\text{Ca}$ electron count $= 20$' },
            { code: 'A1', text: 'Finds $\\text{Ca}$ mass number $= 40$' },
            { code: 'A1', text: 'Finds $\\text{N}$ proton count $= 7$' },
            { code: 'A1', text: 'Finds $\\text{N}$ mass number $= 14$' },
            { code: 'A1', text: 'Finds $\\text{O}^{2-}$ electron count $= 10$' },
            { code: 'A1', text: 'Finds $\\text{O}^{2-}$ neutron count $= 8$' },
            { code: 'A1', text: 'Finds $\\text{Al}^{3+}$ electron count $= 10$' },
            { code: 'A1', text: 'Finds $\\text{Al}^{3+}$ mass number $= 27$' }
          ]
        }
      ]
    }
  ]
};
