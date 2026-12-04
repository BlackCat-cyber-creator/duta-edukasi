/**
 * Structured Practice Paper: SMA IBC Entrance Test — Biology (2025–2026)
 * Source: 3. Biology.pdf (pages 1-4, 2025-2026).
 * Original English language preserved as in the source document.
 */
export default {
  id: 'bio9-ibc-entrance-biology-2025',
  slug: 'sma-ibc-entrance-biology-2025',
  subject: 'biologi',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Characteristics of Life, Vertebrate Classes, Cells, Photosynthesis, Marine Food Web & Dichotomous Keys',
  relatedChapterIds: [
    'ipa7-bab5-klasifikasi-makhluk-hidup',
    'ipa7-bab6-ekologi-keanekaragaman-hayati',
    'ipa8-bab1-sel',
    'biologi10-bab4-ekosistem-dan-perubahan-lingkungan'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Biology (2025–2026)',
  totalMarks: 20,
  instructions:
    'Answer all questions clearly. Section I consists of 5 multiple-choice questions (total 5 marks printed for the section, i.e., 1 mark each). Section II consists of 3 structured essay questions (15 marks total across printed marks). Note: in Section II Question 2, the source paper prints nested sub-questions a–d under 2b, presented here as b(i)–b(iv).',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '3. Biology.pdf (pages 1-4, 2025-2026)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Section I: Multiple Choice Questions',
      marks: 5,
      stem: 'Direction: Circle the most correct answer of the following questions. [5]',
      parts: [
        {
          label: '1',
          marks: 1,
          prompt:
            'Some lizards detach their tails when threatened by a predator. Which characteristic is shown?\n\nA. excretion\nB. growth\nC. reproduction\nD. sensitivity',
          answer: 'D. sensitivity',
          principle:
            'Biology Principle: Sensitivity (irritability) is the ability of living organisms to detect or sense stimuli in the internal or external environment and to make appropriate responses.',
          solution:
            'When a lizard senses the presence of a predator (an external threat/stimulus) and responds by detaching its tail (autotomy) to distract the predator and escape, it demonstrates **sensitivity**.\n\n- **Excretion** is the removal of toxic materials and metabolic waste products.\n- **Growth** is a permanent increase in size and dry mass.\n- **Reproduction** is the process that makes more of the same kind of organism.\n\nTherefore, the correct answer is **D. sensitivity**.',
          rubric: [{ code: 'A1', text: 'Selects D. sensitivity' }]
        },
        {
          label: '2',
          marks: 1,
          prompt:
            'The diagram shows the external features of an animal.\n\nTo which class does it belong?\n\nA. amphibians\nB. fish\nC. mammals\nD. reptiles',
          figures: [
            {
              src: '/papers/bio9-ibc-entrance-biology-2025/fig-1.webp',
              alt: 'Line drawing of an elongated scaled fish showing operculum and dorsal, pectoral, pelvic, anal, and caudal fins',
              caption: 'External features of the animal for Multiple Choice Question 2.'
            }
          ],
          answer: 'B. fish',
          principle:
            'Biology Principle: Vertebrates in the class fish (Pisces) have streamlined bodies covered in overlapping scales, gills covered by an operculum, and fins for swimming and balance.',
          solution:
            'Inspecting the diagram reveals key diagnostic features of **fish**:\n1. Body covered with overlapping **scales**.\n2. Presence of paired and unpaired **fins** (pectoral, pelvic, dorsal, anal, and caudal/tail fins).\n3. A gill cover (**operculum**) behind the eye and no limbs with digits.\n\nTherefore, the animal belongs to the class **B. fish**.',
          rubric: [{ code: 'A1', text: 'Selects B. fish' }]
        },
        {
          label: '3',
          marks: 1,
          prompt:
            'The diagram shows a cell.\n\nWhich structure is not present?\n\nA. cell membrane\nB. cell wall\nC. cytoplasm\nD. nucleus',
          figures: [
            {
              src: '/papers/bio9-ibc-entrance-biology-2025/fig-2.webp',
              alt: 'Line drawing of an animal cell with an irregular outer cell membrane, shaded nucleus, and speckled cytoplasm containing small vacuoles',
              caption: 'Cell diagram for Multiple Choice Question 3.'
            }
          ],
          answer: 'B. cell wall',
          principle:
            'Biology Principle: Animal cells possess a cell membrane, cytoplasm, and a nucleus, but lack a rigid cellulose cell wall, chloroplasts, and a large permanent central vacuole found in plant cells.',
          solution:
            'The diagram shows a rounded, irregular **animal cell**:\n- The single outer boundary is the **cell membrane**.\n- The dark circular structure inside is the **nucleus**.\n- The stippled interior surrounding the nucleus is the **cytoplasm** (containing small temporary vacuoles/vesicles).\n\nBecause there is no rigid outer layer surrounding the cell membrane, the **cell wall** is not present.\n\nTherefore, the correct answer is **B. cell wall**.',
          rubric: [{ code: 'A1', text: 'Selects B. cell wall' }]
        },
        {
          label: '4',
          marks: 1,
          prompt:
            'Which description of the heart is correct?\n\nA. The heart is an organ, containing several systems, which forms part of the circulatory tissue.\nB. The heart is an organ, containing several tissues, which forms part of the circulatory system.\nC. The heart is a system, containing several organs, which forms part of the circulatory tissue.\nD. The heart is a system, containing several tissues, which forms part of the circulatory organ.',
          answer:
            'B. The heart is an organ, containing several tissues, which forms part of the circulatory system.',
          principle:
            'Biology Principle: Biological levels of organisation progress from cells to tissues, organs, organ systems, and the whole organism; an organ consists of different tissues working together and forms part of an organ system.',
          solution:
            'In multicellular organisms, the hierarchy of structural organisation is:\n$$\\text{cells} \\longrightarrow \\text{tissues} \\longrightarrow \\text{organs} \\longrightarrow \\text{organ systems} \\longrightarrow \\text{organism}$$\n\n- The **heart** is an **organ** composed of several different **tissues** (such as cardiac muscle tissue, epithelial tissue, nerve tissue, and connective tissue).\n- Together with blood vessels and blood, the heart forms part of the **circulatory system**.\n\nTherefore, the correct description is **B**.',
          rubric: [
            {
              code: 'A1',
              text: 'Selects B (heart is an organ made of several tissues forming part of the circulatory system)'
            }
          ]
        },
        {
          label: '5',
          marks: 1,
          prompt:
            'The diagram shows an animal.\n\nUse the key to identify the animal.\n\n| Step | Feature | Result |\n| :--- | :--- | :--- |\n| 1 | front limbs with five fingers | go to 2 |\n| | front limbs with four fingers | go to 3 |\n| 2 | skin with spots | A |\n| | skin without spots | B |\n| 3 | tail with fins | C |\n| | tail without fins | D |',
          figures: [
            {
              src: '/papers/bio9-ibc-entrance-biology-2025/fig-3.webp',
              alt: 'Line drawing of a spotted salamander-like amphibian with four fingers on each front limb, a dorsal crest, and fins along its tail',
              caption: 'Animal diagram for Multiple Choice Question 5.'
            }
          ],
          answer: 'C',
          principle:
            'Biology Principle: A dichotomous key identifies organisms sequentially by choosing between paired, mutually exclusive observable features at each numbered step.',
          solution:
            'Follow the dichotomous key step by step using the diagram:\n1. **Step 1 (front limbs):** Count the fingers on the front limb (left side of the diagram, just behind the head). There are **four fingers** $\\implies$ **go to 3**.\n2. **Step 3 (tail):** Observe the tail on the right. It has broad, wavy **fins** along its upper and lower edges $\\implies$ **C**.\n\nTherefore, the animal is identified as **C**.',
          rubric: [{ code: 'A1', text: 'Selects C (four fingers on front limb, tail with fins)' }]
        }
      ]
    },
    {
      no: 2,
      title: 'Section II, Question 1: Photosynthesis & Leaf Adaptations',
      marks: 3,
      stem: 'Answer the following questions about photosynthesis and the structure of leaves.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Complete the equation for photosynthesis.\n\n$$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{light energy}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + \\ldots$$',
          answer: '$6\\text{O}_2$',
          principle:
            'Biology Principle: Photosynthesis converts carbon dioxide and water into glucose and oxygen using light energy absorbed by chlorophyll, conserving all atoms across reactants and products.',
          solution:
            'Balancing the atoms on both sides of the photosynthesis equation:\n- Left-hand side ($6\\text{CO}_2 + 6\\text{H}_2\\text{O}$): $6\\ \\text{C}$, $12\\ \\text{H}$, and $6(2) + 6(1) = 18\\ \\text{O}$.\n- Glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) accounts for $6\\ \\text{C}$, $12\\ \\text{H}$, and $6\\ \\text{O}$, leaving $18 - 6 = 12$ oxygen atoms ($6$ molecules of $\\text{O}_2$).\n\nThe completed balanced equation is:\n$$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{light energy}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$$',
          rubric: [{ code: 'A1', text: 'Writes $6\\text{O}_2$ correctly' }]
        },
        {
          label: 'b',
          marks: 2,
          prompt: 'Describe how leaves are adapted to trap light.',
          answer:
            'Leaves have a large (broad, flat) surface area to absorb maximum sunlight and contain abundant chlorophyll (especially in palisade mesophyll cells near the upper surface) to capture light energy; their thin lamina and transparent upper epidermis/cuticle also allow light to reach the chloroplasts easily.',
          principle:
            'Biology Principle: Leaf external morphology and internal tissue arrangement maximize light interception and transmission to chlorophyll-containing mesophyll cells.',
          solution:
            'Any **two** of the following adaptations explain how leaves are adapted to trap light efficiently:\n1. **Broad, flat lamina (large surface area):** Exposes as much leaf surface as possible to sunlight.\n2. **High concentration of chlorophyll in chloroplasts:** Particularly packed in the columnar **palisade mesophyll** cells located near the upper surface to absorb light energy.\n3. **Thin structure and transparent upper epidermis/waxy cuticle:** Allows sunlight to pass readily through the surface layers to reach the mesophyll cells.\n4. **Non-overlapping arrangement (leaf mosaic):** Leaves are arranged on stems to minimize shading of lower leaves.',
          rubric: [
            {
              code: 'B1',
              text: 'States one structural adaptation for trapping light (e.g., large/broad surface area, or leaf mosaic arrangement)'
            },
            {
              code: 'B1',
              text: 'States a second adaptation (e.g., chloroplasts/chlorophyll in palisade mesophyll near upper surface, or thin lamina/transparent upper epidermis allowing light penetration)'
            }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Section II, Question 2: Population & Marine Food Web',
      marks: 7,
      stem: 'Answer the following questions on ecological populations and the marine food web shown below (used for part b).',
      figures: [
        {
          src: '/papers/bio9-ibc-entrance-biology-2025/fig-4.webp',
          alt: 'Marine food web diagram showing feeding arrows among phytoplankton, algae, zooplankton, limpets, mussels, fish, seagull, octopus, starfish, and shark (not to scale)',
          caption: 'Marine food web (not to scale) for Section II, Question 2b.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'Define the term *population*.',
          answer: 'A group of organisms of one (the same) species, living in the same area, at the same time.',
          principle:
            'Biology Principle: In ecology, a population is defined by three criteria: individuals belong to the same species, occupy the same habitat/area, and coexist at the same time.',
          solution:
            'A **population** is a group of organisms of **one (the same) species**, living in the **same area** (habitat), at the **same time**.',
          rubric: [
            {
              code: 'B1',
              text: 'Defines population as a group of organisms of one/the same species living in the same area at the same time'
            }
          ]
        },
        {
          label: 'b(i)',
          marks: 1,
          prompt: 'Use the marine food web figure to state the name of one producer in this food web.',
          answer: 'phytoplankton (or algae)',
          principle:
            'Biology Principle: Producers occupy the base of a food web (no arrows pointing into them from other organisms) and synthesize organic food by photosynthesis.',
          solution:
            'In the food web, arrows point from the organism being eaten to the consumer. Two organisms have no feeding arrows pointing into them and form the base of the food web:\n- **phytoplankton**\n- **algae**\n\nStating either **phytoplankton** or **algae** earns the mark.',
          rubric: [{ code: 'B1', text: 'States phytoplankton or algae' }]
        },
        {
          label: 'b(ii)',
          marks: 1,
          prompt: 'Use the marine food web figure to state the name of one herbivore in this food web.',
          answer: 'zooplankton, mussels, or limpets (accept fish as it also feeds on phytoplankton)',
          principle:
            'Biology Principle: A herbivore (primary consumer) is an animal that obtains its energy by eating only or directly from plants/producers.',
          solution:
            'Organisms that feed directly on the producers (**phytoplankton** or **algae**) are:\n- **zooplankton** (eats phytoplankton)\n- **mussels** (eats phytoplankton)\n- **limpets** (eats algae)\n\n(Note: **fish** also has an arrow from phytoplankton in addition to zooplankton, so **zooplankton**, **mussels**, or **limpets** are the clearest herbivores, though fish also acts as a primary consumer here.)',
          rubric: [{ code: 'B1', text: 'States zooplankton, mussels, or limpets (or fish)' }]
        },
        {
          label: 'b(iii)',
          marks: 1,
          prompt:
            'Complete the food chain, containing four organisms, that ends with the seagull. Write the names of the organisms in the boxes.\n\n[   ] → [   ] → [   ] → [ seagull ]',
          answer: 'phytoplankton → zooplankton → fish → seagull',
          principle:
            'Biology Principle: Each arrow in a food chain represents the flow of energy from the organism being eaten to the organism that eats it.',
          solution:
            'Trace all paths in the food web that terminate at **seagull**:\n1. $\\text{phytoplankton} \\rightarrow \\text{fish} \\rightarrow \\text{seagull}$ ($3$ organisms)\n2. $\\text{phytoplankton} \\rightarrow \\text{mussels} \\rightarrow \\text{seagull}$ ($3$ organisms)\n3. $\\text{phytoplankton} \\rightarrow \\text{zooplankton} \\rightarrow \\text{fish} \\rightarrow \\text{seagull}$ ($4$ organisms)\n\nOnly the third path contains **four organisms** and ends with the seagull:\n\n`[ phytoplankton ] → [ zooplankton ] → [ fish ] → [ seagull ]`',
          rubric: [
            {
              code: 'A1',
              text: 'Correctly writes phytoplankton → zooplankton → fish → seagull in order'
            }
          ]
        },
        {
          label: 'b(iv)',
          marks: 3,
          prompt:
            'The shark population has decreased. Explain what effect this might have on the populations of starfish and limpets.',
          answer:
            'The starfish population increases because fewer sharks prey on starfish (less predation). As a result, more starfish (and octopus, whose population may also increase) feed on limpets, causing the limpet population to decrease.',
          principle:
            'Biology Principle: Removing or reducing a top predator lowers predation pressure on its prey, causing prey populations to rise and increasing predation on the trophic level below them.',
          solution:
            'Trace the feeding links connected to **shark**, **starfish**, and **limpets** in the food web:\n1. **Effect on starfish:** Sharks are predators of starfish (and octopus). If the shark population decreases, there is **less predation on starfish**, so the **starfish population increases**.\n2. **Effect on octopus (supporting link):** Fewer sharks also means less predation on octopus, so the octopus population may increase as well.\n3. **Effect on limpets:** Both starfish and octopus prey on limpets. With **more starfish** (and more octopus) feeding on them, **more limpets are eaten**, so the **limpet population decreases**.',
          rubric: [
            { code: 'B1', text: 'States that the starfish population increases' },
            { code: 'B1', text: 'Explains that this happens because fewer sharks eat/prey on starfish' },
            {
              code: 'B1',
              text: 'States that the limpet population decreases because more starfish (and/or octopus) eat more limpets'
            }
          ]
        }
      ]
    },
    {
      no: 4,
      title: 'Section II, Question 3: Dichotomous Key for Five Insects',
      marks: 5,
      stem: 'The figure below shows five different insects (labeled A–E).',
      figures: [
        {
          src: '/papers/bio9-ibc-entrance-biology-2025/fig-5.webp',
          alt: 'Five black-and-white insect illustrations labeled A through E showing variations in body shape, antennae visibility, and striped, dotted, spotted, or plain patterns (not to scale)',
          caption: 'Five different insects (labeled A–E, not to scale) for Section II, Question 3.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 5,
          prompt:
            'Use the key to identify the insects in the figure above. Write the letter for each insect in the table below.\n\n| Step | Key | Name of insect | Letter |\n| :--- | :--- | :--- | :---: |\n| 1 (a) | body is long and thin | go to 2 | — |\n| 1 (b) | body is short and rounded | go to 3 | — |\n| 2 (a) | body has a spotted pattern | *Alaus oculatus* | ... |\n| 2 (b) | body has a plain pattern | *Photinus pyralis* | ... |\n| 3 (a) | no visible antennae | *Copris lunaris* | ... |\n| 3 (b) | visible antennae | go to 4 | — |\n| 4 (a) | body has a striped pattern | *Graphosoma lineatum* | ... |\n| 4 (b) | body has a dotted pattern | *Coccinella septempunctata* | ... |',
          answer:
            '*Alaus oculatus*: **D**; *Photinus pyralis*: **E**; *Copris lunaris*: **C**; *Graphosoma lineatum*: **A**; *Coccinella septempunctata*: **B**',
          principle:
            'Biology Principle: A dichotomous key classifies each specimen uniquely by branching on contrasting morphological traits such as body proportions, presence of visible antennae, and surface markings.',
          solution:
            'Identify each insect **A–E** step by step using the key:\n\n1. **Insect D:** Body is long and thin ($1(\\text{a}) \\to \\text{go to } 2$) and has a spotted pattern with prominent eyespots and speckles ($2(\\text{a})$) $\\implies$ ***Alaus oculatus*** (**D**).\n2. **Insect E:** Body is long and thin ($1(\\text{a}) \\to \\text{go to } 2$) and has a plain, unspotted pattern ($2(\\text{b})$) $\\implies$ ***Photinus pyralis*** (**E**).\n3. **Insect C:** Body is short and rounded ($1(\\text{b}) \\to \\text{go to } 3$) and has no visible antennae ($3(\\text{a})$) $\\implies$ ***Copris lunaris*** (**C**).\n4. **Insect A:** Body is short and rounded ($1(\\text{b}) \\to \\text{go to } 3$), has visible antennae ($3(\\text{b}) \\to \\text{go to } 4$), and has a longitudinal striped pattern ($4(\\text{a})$) $\\implies$ ***Graphosoma lineatum*** (**A**).\n5. **Insect B:** Body is short and rounded ($1(\\text{b}) \\to \\text{go to } 3$), has visible short antennae ($3(\\text{b}) \\to \\text{go to } 4$), and has a dotted pattern ($4(\\text{b})$) $\\implies$ ***Coccinella septempunctata*** (**B**).\n\n**Completed Identification Table:**\n\n| Name of insect | Letter |\n| :--- | :---: |\n| *Alaus oculatus* | **D** |\n| *Photinus pyralis* | **E** |\n| *Copris lunaris* | **C** |\n| *Graphosoma lineatum* | **A** |\n| *Coccinella septempunctata* | **B** |',
          rubric: [
            { code: 'B1', text: 'Identifies Alaus oculatus as D' },
            { code: 'B1', text: 'Identifies Photinus pyralis as E' },
            { code: 'B1', text: 'Identifies Copris lunaris as C' },
            { code: 'B1', text: 'Identifies Graphosoma lineatum as A' },
            { code: 'B1', text: 'Identifies Coccinella septempunctata as B' }
          ]
        }
      ]
    }
  ]
};
