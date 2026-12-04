/**
 * Structured Entrance Test Paper: Biology (Set A)
 * Source: 1. soal PMB SMA IBC set A.pdf (pages 16-18, 2020-2021).
 * Original English language preserved as in the source document.
 */
export default {
  id: 'bio9-ibc-entrance-biology-set-a',
  slug: 'sma-ibc-entrance-biology-set-a',
  subject: 'biologi',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Characteristics of Life, Cells, Food Chains, Human Physiology, Genetics & Dichotomous Keys',
  relatedChapterIds: [
    'ipa7-bab5-klasifikasi-makhluk-hidup',
    'ipa7-bab6-ekologi-keanekaragaman-hayati',
    'ipa8-bab1-sel',
    'biologi10-bab1-keanekaragaman-hayati-dan-klasifikasi'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Biology (Set A)',
  totalMarks: 18,
  instructions:
    'Set A. Answer all 12 questions (Part I: Multiple Choice, Questions 1–10; Part II: Essay, Questions 11–12). Part I multiple-choice questions carry 1 mark each (10 marks total), and Part II essay questions preserve the exact printed mark allocations ([4 pts] each = 8 marks total), matching the printed section total of 18 marks.',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '1. soal PMB SMA IBC set A.pdf (pages 16-18, 2020-2021)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Characteristics of Living Things',
      marks: 1,
      stem: 'Biology is the study of living things.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which characteristic applies to all forms of life?\n\n- A. able to move from place to place\n- B. able to reproduce\n- C. carry out photosynthesis\n- D. possess a nervous system',
          answer: 'B. able to reproduce',
          principle:
            'Biology Principle: All living organisms share seven fundamental life processes (movement, respiration, sensitivity, growth, reproduction, excretion, and nutrition). Features restricted to specific kingdoms—such as locomotion, photosynthesis, or a nervous system—do not apply to every form of life.',
          solution:
            'Evaluate each option across all biological kingdoms (bacteria, protists, fungi, plants, and animals):\n- **A (able to move from place to place)**: Incorrect. While all living things show some form of movement (e.g., growth movements in plants), most plants, fungi, and sessile organisms cannot locomote from place to place.\n- **B (able to reproduce)**: **Correct**. Reproduction—producing new individuals of the same kind—is a universal characteristic of all living things.\n- **C (carry out photosynthesis)**: Incorrect. Only autotrophs such as plants, algae, and photosynthetic bacteria carry out photosynthesis; animals and fungi are heterotrophs.\n- **D (possess a nervous system)**: Incorrect. Plants, fungi, bacteria, and unicellular organisms lack a nervous system.\n\nTherefore, the correct option is **B**.',
          rubric: [{ code: 'B1', text: 'Selects option B (able to reproduce)' }]
        }
      ]
    },
    {
      no: 2,
      title: 'Levels of Biological Organization',
      marks: 1,
      stem: 'Multicellular organisms are arranged in a structural hierarchy from simplest living unit to whole individual.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which sequence correctly lists the different levels of biological organization?\n\n- A. cells - tissues - organ systems - organs - organism\n- B. tissues - cells - organs - organ systems - organism\n- C. tissues - organs - organ systems - organism - cells\n- D. cells - tissues - organs - organ systems - organism',
          answer: 'D. cells - tissues - organs - organ systems - organism',
          principle:
            'Biology Principle: Biological organization progresses from the basic structural and functional unit of life (cell) to groups of similar cells (tissue), structures made of multiple tissues (organ), coordinated groups of organs (organ system), and the complete living individual (organism).',
          solution:
            'Arrange the levels from smallest/simplest to largest/most complex:\n1. **Cells**: the fundamental unit of structure and function in living things.\n2. **Tissues**: groups of similar cells working together to perform a specific function.\n3. **Organs**: structures composed of two or more tissue types performing a specialized function.\n4. **Organ systems**: groups of organs cooperating to carry out major body functions.\n5. **Organism**: a complete living individual.\n\nOnly option **D** (`cells - tissues - organs - organ systems - organism`) follows this ascending order.',
          rubric: [{ code: 'B1', text: 'Selects option D (cells - tissues - organs - organ systems - organism)' }]
        }
      ]
    },
    {
      no: 3,
      title: 'Plant Cell vs. Animal Cell Structures',
      marks: 1,
      stem: 'Compare the typical organelles and outer layers found in eukaryotic plant and animal cells.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'The structure unique to a plant cell but not to an animal cell is the\n\n- A. cell membrane\n- B. cell wall\n- C. nucleus\n- D. mitochondria',
          answer: 'B. cell wall',
          principle:
            'Biology Principle: Both plant and animal cells are eukaryotic and contain a cell membrane, nucleus, cytoplasm, and mitochondria, whereas plant cells possess a rigid cellulose cell wall (along with chloroplasts and a large permanent central vacuole) absent in animal cells.',
          solution:
            'Check each cellular structure:\n- **A. cell membrane**: Present in both plant and animal cells.\n- **B. cell wall**: **Present in plant cells** (made of cellulose) and **absent in animal cells**.\n- **C. nucleus**: Present in both plant and animal cells.\n- **D. mitochondria**: Present in both plant and animal cells for aerobic respiration.\n\nTherefore, the correct option is **B**.',
          rubric: [{ code: 'B1', text: 'Selects option B (cell wall)' }]
        }
      ]
    },
    {
      no: 4,
      title: 'Binomial Nomenclature and Human Evolutionary Lineage',
      marks: 1,
      stem: 'The diagram shows how *Homo sapiens* (modern people) could have evolved from earlier ancestors.',
      figures: [
        {
          src: '/papers/bio9-ibc-entrance-biology-set-a/fig-1.webp',
          alt: 'Vertical evolutionary lineage diagram with upward arrows from Homo habilis through Homo erectus and Homo heidelbergensis to Homo sapiens (modern people)',
          caption: 'Figure 1: Evolutionary sequence from earlier Homo ancestors to Homo sapiens (modern people).'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which statement about modern people and their ancestors is correct?\n\n- A. They are in the same species and the same genus\n- B. They are in the same species but not the same genus\n- C. They are in the same genus but not the same species\n- D. They are neither the same species nor the same genus',
          answer: 'C. They are in the same genus but not the same species',
          principle:
            'Biology Principle: In Linnaeus binomial nomenclature (*Genus species*), the first capitalized word identifies the genus and the second lowercase word is the specific epithet that distinguishes each species within that genus.',
          solution:
            'Inspect the scientific names in Figure 1:\n- *Homo habilis*\n- *Homo erectus*\n- *Homo heidelbergensis*\n- *Homo sapiens*\n\nAll four organisms share the same first word (**Homo**), so they belong to the **same genus**. However, their second words (*habilis*, *erectus*, *heidelbergensis*, and *sapiens*) are different, meaning they belong to **different species**.\n\nTherefore, they are in the same genus but not the same species (**C**).',
          rubric: [{ code: 'B1', text: 'Selects option C (same genus, different species)' }]
        }
      ]
    },
    {
      no: 5,
      title: 'Organelle for Photosynthesis',
      marks: 1,
      stem: 'Green plants capture solar energy to synthesize carbohydrates from carbon dioxide and water.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which organelle absorbs light energy for photosynthesis?\n\n- A. Chloroplast\n- B. Ribosome\n- C. Mitochondrion\n- D. Nucleus',
          answer: 'A. Chloroplast',
          principle:
            'Biology Principle: Chloroplasts contain the green pigment chlorophyll inside thylakoid membranes, which absorbs light energy to drive photosynthesis.',
          solution:
            'Match each organelle to its primary function:\n- **A. Chloroplast**: Contains chlorophyll, which absorbs light energy for photosynthesis (**correct**).\n- **B. Ribosome**: Site of protein synthesis.\n- **C. Mitochondrion**: Site of aerobic cellular respiration (ATP production).\n- **D. Nucleus**: Houses genetic material (DNA) and controls cellular activities.\n\nTherefore, the correct option is **A**.',
          rubric: [{ code: 'B1', text: 'Selects option A (Chloroplast)' }]
        }
      ]
    },
    {
      no: 6,
      title: 'Trophic Interactions in a Food Chain',
      marks: 1,
      stem: 'In the food chain below, the population of snakes is halved owing to a viral disease.\n\n$$\\text{grass} \\longrightarrow \\text{locusts} \\longrightarrow \\text{snakes} \\longrightarrow \\text{eagles}$$',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'What effect does this have on the other members of the food chain?\n\n| Option | grass | locusts | eagles |\n| :---: | :---: | :---: | :---: |\n| A | decrease | increase | decrease |\n| B | decrease | increase | increase |\n| C | increase | decrease | decrease |\n| D | increase | increase | decrease |',
          answer: 'A (grass: decrease; locusts: increase; eagles: decrease)',
          principle:
            'Biology Principle: In a food chain, each arrow points from an organism to its consumer. Reducing a predator population relieves predation pressure on its prey (causing prey numbers to rise) while reducing food availability for higher predators (causing their numbers to fall).',
          solution:
            'Trace the trophic effects when the **snakes** population is halved:\n1. **Locusts** (prey of snakes): Fewer snakes means reduced predation on locusts, so the locust population **increases**.\n2. **Grass** (food of locusts): More locusts graze on grass, so the grass population **decreases**.\n3. **Eagles** (predators of snakes): Fewer snakes means less food for eagles, so the eagle population **decreases**.\n\nMatching these changes to the table gives row **A** (grass: decrease, locusts: increase, eagles: decrease).',
          rubric: [{ code: 'B1', text: 'Selects option A (grass decreases, locusts increase, eagles decrease)' }]
        }
      ]
    },
    {
      no: 7,
      title: 'Mechanism of Blood Clotting',
      marks: 1,
      stem: 'When skin is cut, platelets and clotting factors seal the wound to stop bleeding.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'Which change occurs during blood clotting?\n\n- A. fibrinogen to fibrin\n- B. glucose to glycogen\n- C. haemoglobin to oxyhaemoglobin\n- D. maltose to glucose',
          answer: 'A. fibrinogen to fibrin',
          principle:
            'Biology Principle: Blood coagulation relies on the enzyme thrombin catalyzing the conversion of soluble plasma protein fibrinogen into insoluble fibrin threads that form a mesh trapping blood cells.',
          solution:
            'Identify the biochemical process represented by each option:\n- **A. fibrinogen to fibrin**: **Blood clotting**—soluble fibrinogen in plasma is converted into insoluble fibrin fibers that form a clot mesh (**correct**).\n- **B. glucose to glycogen**: Glycogenesis (carbohydrate storage in liver and muscle cells, stimulated by insulin).\n- **C. haemoglobin to oxyhaemoglobin**: Oxygen binding in red blood cells in the lungs.\n- **D. maltose to glucose**: Enzymatic digestion of maltose by maltase in the small intestine.\n\nTherefore, the correct option is **A**.',
          rubric: [{ code: 'B1', text: 'Selects option A (fibrinogen to fibrin)' }]
        }
      ]
    },
    {
      no: 8,
      title: 'Mechanical Digestion in Mammals',
      marks: 1,
      stem: 'Mammalian digestion involves both physical breakdown of food and enzymatic hydrolysis.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'In which part of the body of a mammal does mechanical digestion occur?\n\n- A. gall bladder\n- B. liver\n- C. mouth\n- D. pancreas',
          answer: 'C. mouth',
          principle:
            'Biology Principle: Mechanical digestion physically breaks large food pieces into smaller fragments without altering their chemical structure, increasing the surface area for digestive enzymes; in mammals, mastication by the teeth in the mouth is a primary site of mechanical digestion.',
          solution:
            'Check the digestive role of each organ:\n- **A. gall bladder**: Stores and concentrates bile (does not perform mechanical chewing).\n- **B. liver**: Produces bile (bile salts emulsify lipids inside the small intestine, not inside the liver itself).\n- **C. mouth**: Teeth chew and grind food into smaller pieces (mastication), which is **mechanical digestion** (**correct**).\n- **D. pancreas**: Secretes digestive enzymes and bicarbonate into the duodenum for chemical digestion.\n\nTherefore, the correct option is **C**.',
          rubric: [{ code: 'B1', text: 'Selects option C (mouth)' }]
        }
      ]
    },
    {
      no: 9,
      title: 'Main Organ of the Respiratory System',
      marks: 1,
      stem: 'Mammals possess specialized structures for breathing and gas exchange.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'The main organ in the respiratory system is the ….\n\n- A. Trachea\n- B. Lung\n- C. Bronchi\n- D. Diaphragm',
          answer: 'B. Lung',
          principle:
            'Biology Principle: The lungs are the primary respiratory organs in terrestrial mammals, housing millions of thin-walled alveoli where oxygen diffuses into the blood and carbon dioxide diffuses out.',
          solution:
            'Distinguish the primary gas-exchange organ from supporting structures:\n- **A. Trachea** and **C. Bronchi**: Conducting airways that carry air into and out of the lungs.\n- **B. Lung**: **Main organ** of the respiratory system, where alveolar gas exchange occurs (**correct**).\n- **D. Diaphragm**: A sheet of skeletal muscle beneath the lungs that contracts and relaxes to drive ventilation.\n\nTherefore, the correct option is **B**.',
          rubric: [{ code: 'B1', text: 'Selects option B (Lung)' }]
        }
      ]
    },
    {
      no: 10,
      title: 'Monohybrid Cross and Phenotypic Ratio',
      marks: 1,
      stem: 'Yellow seed ($Y$) is dominant and green seed ($y$) is recessive in pea plants.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt:
            'A heterozygous yellow seed pea plant does the self-pollination. What is the ratio of the phenotype?\n\n- A. 3 yellow-seed : 1 green-seed\n- B. 2 yellow-seed : 2 green-seed\n- C. 1 yellow-seed : 3 green-seed\n- D. 4 yellow-seed',
          answer: 'A. 3 yellow-seed : 1 green-seed',
          principle:
            'Biology Principle: Under Mendel’s law of segregation, self-pollinating a heterozygote ($Yy \\times Yy$) produces gametes $Y$ and $y$ in equal proportions, yielding a $1:2:1$ genotypic ratio ($YY : Yy : yy$) and a $3:1$ dominant-to-recessive phenotypic ratio.',
          solution:
            'Let $Y$ be the dominant yellow-seed allele and $y$ be the recessive green-seed allele. A heterozygous yellow-seed plant has genotype $Yy$.\n\nSelf-pollination cross: $Yy \\times Yy$\n\n| Gametes | $Y$ | $y$ |\n| :---: | :---: | :---: |\n| **$Y$** | $YY$ (yellow) | $Yy$ (yellow) |\n| **$y$** | $Yy$ (yellow) | $yy$ (green) |\n\nCount the offspring phenotypes:\n- Yellow-seed ($YY$ and $Yy$): $1 + 2 = 3$\n- Green-seed ($yy$): $1$\n\nHence, the phenotypic ratio is **3 yellow-seed : 1 green-seed** (**A**).',
          rubric: [{ code: 'B1', text: 'Selects option A (3 yellow-seed : 1 green-seed)' }]
        }
      ]
    },
    {
      no: 11,
      title: 'Definition of Biology and Its Importance in Medicine and Environment',
      marks: 4,
      stem: 'What is biology? Explain what is the importance in studying biology in the following fields:',
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Define biology and explain the importance of studying biology in the **medical field**.',
          answer:
            'Biology is the scientific study of living things (organisms) and life processes. In the medical field, studying biology helps us understand human anatomy, physiology, and pathogens so we can diagnose diseases, develop vaccines and antibiotics/medicines, and improve treatments and public health.',
          principle:
            'Biology Principle: Biology investigates the structure, function, growth, origin, evolution, and distribution of living organisms; applied medical biology translates cellular, microbiological, and physiological knowledge into disease prevention, diagnosis, and therapy.',
          solution:
            '- **Definition of biology**: Biology is the natural science that studies living organisms, including their structure, function, growth, classification, interactions, and life processes.\n- **Importance in the medical field**: Studying biology enables scientists and doctors to understand how the human body works and how pathogens (bacteria, viruses, fungi, parasites) or genetic disorders cause disease. This knowledge is essential for developing vaccines, antibiotics, targeted drugs, diagnostic tests, and surgical or organ-repair therapies.',
          rubric: [
            { code: 'B1', text: 'Defines biology accurately as the scientific study of living things/organisms and their life processes' },
            { code: 'B1', text: 'Explains a valid medical importance (e.g., understanding diseases/pathogens, developing vaccines, medicines, or therapies)' }
          ]
        },
        {
          label: 'b',
          marks: 2,
          prompt: 'Explain the importance of studying biology in the **environment**.',
          answer:
            'In the environment, studying biology helps us understand ecosystems and species interactions to conserve biodiversity and protect endangered species, as well as manage pollution and waste sustainably (e.g., through bioremediation and ecological conservation).',
          principle:
            'Biology Principle: Ecology and environmental biology explain how organisms interact with one another and with abiotic factors, guiding biodiversity conservation, ecosystem restoration, and sustainable management of natural resources.',
          solution:
            'Studying biology is vital to the environment for two key reasons:\n1. **Biodiversity conservation and ecosystem balance**: Ecological biology reveals food webs, nutrient cycles, and habitat requirements, allowing us to protect endangered species and prevent ecosystem collapse.\n2. **Pollution control and sustainable resource management**: Biological knowledge supports wastewater treatment, bioremediation using microorganisms to break down pollutants, reforestation, and sustainable agriculture and forestry.',
          rubric: [
            { code: 'B1', text: 'Explains one environmental importance (e.g., understanding ecosystems or conserving biodiversity and endangered species)' },
            { code: 'B1', text: 'Explains a second environmental importance (e.g., pollution/waste management, bioremediation, or sustainable resource use)' }
          ]
        }
      ]
    },
    {
      no: 12,
      title: 'Identifying Insects Using a Dichotomous Key',
      marks: 4,
      stem: 'Fig. 1.1 shows six different insects. Use the key to identify the insects labelled **A**, **B**, **E** and **F**, and record your answers for Table 1.1.\n\n**Key**\n\n| Step | Description | Name of insect |\n| :---: | :--- | :--- |\n| 1 | (a) insect has wings<br>(b) insect has no wings | go to 2<br>go to 3 |\n| 2 | (a) one pair of wings<br>(b) two pairs of wings | go to 4<br>go to 5 |\n| 3 | (a) two tail pieces<br>(b) three tail pieces | springtail<br>silverfish |\n| 4 | (a) abdomen is pointed<br>(b) abdomen is rounded | robber fly<br>hoverfly |\n| 5 | (a) antennae are pointed<br>(b) antennae have rounded ends | large yellow moth<br>clouded yellow butterfly |\n\n**Table 1.1**: Identify insects **A**, **B**, **E**, and **F**.',
      figures: [
        {
          src: '/papers/bio9-ibc-entrance-biology-set-a/fig-2.webp',
          alt: 'Line drawings of six insects labelled A through F showing wings, abdomen shapes, antennae tips, and tail pieces',
          caption: 'Figure 2 (Fig. 1.1): Six different insects labelled A–F (not drawn to scale).'
        }
      ],
      parts: [
        {
          label: 'A',
          marks: 1,
          prompt: 'Identify insect **A** in Table 1.1 using the dichotomous key.',
          answer: 'hoverfly',
          principle:
            'Biology Principle: A dichotomous key identifies organisms by following paired, mutually exclusive morphological choices step by step until a unique taxon name is reached.',
          solution:
            'Trace insect **A** in Figure 2 (Fig. 1.1) through the key:\n1. **Step 1(a)**: Insect A has wings $\\longrightarrow$ go to 2.\n2. **Step 2(a)**: Insect A has one pair of wings $\\longrightarrow$ go to 4.\n3. **Step 4(b)**: Insect A’s abdomen is rounded (unlike insect D, which has a pointed abdomen) $\\longrightarrow$ **hoverfly**.',
          rubric: [{ code: 'B1', text: 'Identifies insect A as hoverfly' }]
        },
        {
          label: 'B',
          marks: 1,
          prompt: 'Identify insect **B** in Table 1.1 using the dichotomous key.',
          answer: 'clouded yellow butterfly',
          principle:
            'Biology Principle: Wing number (one pair vs. two pairs) and antennal tip morphology (clubbed/rounded vs. pointed) separate butterflies, moths, and true flies in dichotomous keys.',
          solution:
            'Trace insect **B** in Figure 2 (Fig. 1.1) through the key:\n1. **Step 1(a)**: Insect B has wings $\\longrightarrow$ go to 2.\n2. **Step 2(b)**: Insect B has two pairs of wings (forewings and hindwings) $\\longrightarrow$ go to 5.\n3. **Step 5(b)**: Insect B’s antennae have rounded (clubbed) ends $\\longrightarrow$ **clouded yellow butterfly**.',
          rubric: [{ code: 'B1', text: 'Identifies insect B as clouded yellow butterfly' }]
        },
        {
          label: 'E',
          marks: 1,
          prompt: 'Identify insect **E** in Table 1.1 using the dichotomous key.',
          answer: 'large yellow moth',
          principle:
            'Biology Principle: Moths generally possess tapering or feathery pointed antennae rather than the knobbed/rounded antennal tips characteristic of butterflies.',
          solution:
            'Trace insect **E** in Figure 2 (Fig. 1.1) through the key:\n1. **Step 1(a)**: Insect E has wings $\\longrightarrow$ go to 2.\n2. **Step 2(b)**: Insect E has two pairs of wings $\\longrightarrow$ go to 5.\n3. **Step 5(a)**: Insect E’s antennae are pointed $\\longrightarrow$ **large yellow moth**.',
          rubric: [{ code: 'B1', text: 'Identifies insect E as large yellow moth' }]
        },
        {
          label: 'F',
          marks: 1,
          prompt: 'Identify insect **F** in Table 1.1 using the dichotomous key.',
          answer: 'springtail',
          principle:
            'Biology Principle: Wingless hexapods in the key are separated by counting posterior tail appendages (two tail pieces versus three tail pieces).',
          solution:
            'Trace insect **F** in Figure 2 (Fig. 1.1) through the key:\n1. **Step 1(b)**: Insect F has no wings $\\longrightarrow$ go to 3.\n2. **Step 3(a)**: Insect F has two tail pieces at the end of its abdomen (whereas insect C has three tail pieces) $\\longrightarrow$ **springtail**.',
          rubric: [{ code: 'B1', text: 'Identifies insect F as springtail' }]
        }
      ]
    }
  ]
};
