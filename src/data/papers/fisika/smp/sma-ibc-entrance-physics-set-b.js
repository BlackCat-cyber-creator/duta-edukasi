/**
 * Paket Soal Terstruktur: SMA IBC Entrance Test — Physics (Set B)
 * Source: 2. soal PMB SMA IBC set B.pdf (pages 17-19, 2020-2021).
 * Original English language preserved as in the source document.
 * 3 structured questions (12 parts); total 26 marks.
 */
export default {
  id: 'fis9-ibc-entrance-physics-set-b',
  slug: 'sma-ibc-entrance-physics-set-b',
  subject: 'fisika',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Volume, Density, Buoyancy, Speed-Time Graphs & Gravitational/Kinetic Energy',
  relatedChapterIds: [
    'ipa7-bab2-zat-dan-perubahannya',
    'ipa8-bab3-usaha-energi-pesawat-sederhana',
    'ipa10-bab4-usaha-energi-dan-energi-terbarukan'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Physics (Set B)',
  totalMarks: 26,
  instructions:
    'Answer all 3 structured questions (12 parts, total 26 marks) clearly with step-by-step working and appropriate units. Take gravitational field strength / acceleration due to gravity $g = 10\\ \\text{m/s}^2$ for Question 3 (matching the 2020–2021 Cambridge IGCSE / Set A convention; if $g = 9.8\\ \\text{m/s}^2$ is used instead, the corresponding values are $117.6\\ \\text{J}$ and $14\\ \\text{m/s}$). Original exam wording is preserved (including minor grammatical variations such as "hit group" for "hit ground" in Question 3b).',
  constants: ['g = 10\\ \\text{m/s}^2'],
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '2. soal PMB SMA IBC set B.pdf (pages 17-19, 2020-2021)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Rectangular Paddling Pool: Volume, Mass, Buoyancy & Density Measurement',
      marks: 10,
      stem: 'Fig. 1.1 is the top view of a rectangular paddling pool of constant depth. The pool is filled with fresh water.',
      figures: [
        {
          src: '/papers/fis9-ibc-entrance-physics-set-b/fig-1.webp',
          alt: 'Top-view diagram of a rectangular paddling pool showing its length of 50 m and width of 25 m.',
          caption: 'Fig. 1.1 (not to scale): Top view of the rectangular paddling pool (50 m by 25 m).'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 3,
          prompt: 'The volume of the fresh water in the pool is $2500\\ \\text{m}^3$. Calculate the depth of the pool.',
          answer: '$2\\ \\text{m}$',
          answerNumeric: [{ name: 'depth', value: 2, unit: 'm' }],
          principle:
            'Physics Principle: The volume $V$ of a rectangular prism of constant depth $d$, length $l$, and width $w$ is $V = l \\times w \\times d$, so $d = \\frac{V}{l \\times w}$.',
          solution:
            'From Fig. 1.1, the pool has length $l = 50\\ \\text{m}$ and width $w = 25\\ \\text{m}$.\nCompute the base area:\n$$A = l \\times w = 50\\ \\text{m} \\times 25\\ \\text{m} = 1250\\ \\text{m}^2$$\nSince $V = A \\times d = 2500\\ \\text{m}^3$, the depth $d$ is:\n$$d = \\frac{V}{A} = \\frac{2500\\ \\text{m}^3}{1250\\ \\text{m}^2} = 2\\ \\text{m}$$',
          rubric: [
            { code: 'M1', text: 'Uses $V = l \\times w \\times d$ with $l = 50\\ \\text{m}$ and $w = 25\\ \\text{m}$.' },
            { code: 'M1', text: 'Substitutes $2500 = 50 \\times 25 \\times d$ and rearranges for $d = \\frac{2500}{1250}$.' },
            { code: 'A1', text: 'Obtains depth $= 2\\ \\text{m}$.' }
          ]
        },
        {
          label: 'b',
          marks: 2,
          prompt:
            'The density of the fresh water in the pool is $1000\\ \\text{kg/m}^3$. Calculate the mass of fresh water (in tonnes).',
          answer: '$2500\\ \\text{tonnes}$',
          answerNumeric: [{ name: 'mass', value: 2500, unit: 'tonnes' }],
          principle:
            'Physics Principle: Mass is related to density $\\rho$ and volume $V$ by $m = \\rho \\times V$, and $1\\ \\text{tonne} = 1000\\ \\text{kg}$.',
          solution:
            'Calculate the mass in kilograms:\n$$m = \\rho \\times V = 1000\\ \\text{kg/m}^3 \\times 2500\\ \\text{m}^3 = 2{,}500{,}000\\ \\text{kg}$$\nConvert from kilograms to tonnes ($1\\ \\text{tonne} = 1000\\ \\text{kg}$):\n$$m = \\frac{2{,}500{,}000}{1000} = 2500\\ \\text{tonnes}$$',
          rubric: [
            { code: 'M1', text: 'Uses $m = \\rho \\times V = 1000 \\times 2500 = 2{,}500{,}000\\ \\text{kg}$.' },
            { code: 'A1', text: 'Converts to tonnes accurately to obtain $2500\\ \\text{tonnes}$.' }
          ]
        },
        {
          label: 'c',
          marks: 2,
          prompt:
            'Two object, iron cube ($\\text{density} = 7800\\ \\text{kg/m}^3$) and wood cube ($\\text{density} = 800\\ \\text{kg/m}^3$) put into the pool. Which of the object will sink into fresh water, and why that object sink?',
          answer:
            'The iron cube will sink because its density ($7800\\ \\text{kg/m}^3$) is greater than the density of fresh water ($1000\\ \\text{kg/m}^3$).',
          principle:
            'Physics Principle: An object sinks in a fluid if its average density is greater than the density of the fluid ($\\rho_{\\text{object}} > \\rho_{\\text{fluid}}$), because its weight exceeds the maximum buoyant force exerted by the displaced fluid.',
          solution:
            'Compare the density of each cube with the density of fresh water ($\\rho_{\\text{water}} = 1000\\ \\text{kg/m}^3$):\n- Iron cube: $\\rho_{\\text{iron}} = 7800\\ \\text{kg/m}^3 > 1000\\ \\text{kg/m}^3 \\implies$ **sinks**.\n- Wood cube: $\\rho_{\\text{wood}} = 800\\ \\text{kg/m}^3 < 1000\\ \\text{kg/m}^3 \\implies$ **floats**.\n\nTherefore, the **iron cube** will sink into fresh water because its density ($7800\\ \\text{kg/m}^3$) is greater than the density of fresh water ($1000\\ \\text{kg/m}^3$).',
          rubric: [
            { code: 'B1', text: 'Identifies that the iron cube will sink.' },
            { code: 'B1', text: 'Explains that the iron cube has a higher density than fresh water ($7800\\ \\text{kg/m}^3 > 1000\\ \\text{kg/m}^3$).' }
          ]
        },
        {
          label: 'd',
          marks: 3,
          prompt: 'If you want to measure and check density of the fresh water, list some step you needed.',
          answer:
            'Measure the mass of an empty dry measuring cylinder ($m_1$) on a balance; pour a known volume ($V$) of fresh water into the cylinder and read $V$ at eye level from the bottom of the meniscus; measure the total mass ($m_2$); find $m_{\\text{water}} = m_2 - m_1$ and calculate $\\rho = \\frac{m_{\\text{water}}}{V}$ to verify whether it equals $1.0\\ \\text{g/cm}^3$ ($1000\\ \\text{kg/m}^3$).',
          principle:
            'Physics Principle: The density of a liquid is determined experimentally by dividing its directly measured mass by its directly measured volume: $\\rho = \\frac{m}{V}$.',
          solution:
            'Carry out the following steps:\n1. **Measure empty container mass**: Place a clean, dry measuring cylinder (or beaker) on an electronic balance and record its mass $m_1$.\n2. **Measure water volume and total mass**: Pour a sample of fresh water into the measuring cylinder, read the volume $V$ at eye level from the bottom of the meniscus, and place the cylinder with water on the balance to record the total mass $m_2$.\n3. **Calculate and check density**: Subtract to find the mass of the fresh water ($m = m_2 - m_1$), compute the density using $\\rho = \\frac{m}{V}$, and compare the result against the standard value ($1.0\\ \\text{g/cm}^3$ or $1000\\ \\text{kg/m}^3$).',
          rubric: [
            { code: 'B1', text: 'Measures mass of empty measuring cylinder ($m_1$) and mass of cylinder with water ($m_2$) using a balance to find $m = m_2 - m_1$.' },
            { code: 'B1', text: 'Measures the volume $V$ of the water accurately using a measuring cylinder (reading at eye level / bottom of meniscus).' },
            { code: 'B1', text: 'Calculates $\\rho = \\frac{m}{V}$ and compares it with $1000\\ \\text{kg/m}^3$ ($1.0\\ \\text{g/cm}^3$).' }
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Speed-Time Graph of a Car: Constant Speed, Deceleration & Distance',
      marks: 7,
      stem: 'Fig. 2.2 shown a recorded of speed-time graph one car.',
      figures: [
        {
          src: '/papers/fis9-ibc-entrance-physics-set-b/fig-2.webp',
          alt: 'Speed-time graph of a car moving horizontally at constant speed initially and then decelerating linearly to rest.',
          caption: 'Fig. 2.2: Speed-time graph recorded for a car.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'A car moves with constant speed in ............ s.',
          answer: '$50\\ \\text{s}$',
          answerNumeric: [{ name: 'constant_speed_duration', value: 50, unit: 's' }],
          principle:
            'Physics Principle: On a speed-time graph, constant speed is represented by a horizontal line segment (zero gradient).',
          solution:
            'From Fig. 2.2, the graph is a horizontal line at $\\text{speed} = 8\\ \\text{m/s}$ from $t = 0\\ \\text{s}$ to $t = 50\\ \\text{s}$.\nThus, the duration for which the car moves at constant speed is:\n$$\\Delta t = 50\\ \\text{s} - 0\\ \\text{s} = 50\\ \\text{s}$$',
          rubric: [
            { code: 'A1', text: 'Reads the horizontal interval $0\\ \\text{s}$ to $50\\ \\text{s}$ and states $50\\ \\text{s}$.' }
          ]
        },
        {
          label: 'b',
          marks: 2,
          prompt: 'Find the deceleration made by the car.',
          answer: '$0.2\\ \\text{m/s}^2$',
          answerNumeric: [{ name: 'deceleration', value: 0.2, unit: 'm/s^2' }],
          principle:
            'Physics Principle: Acceleration is the gradient of a speed-time graph, $a = \\frac{v - u}{\\Delta t}$. Deceleration is the magnitude of negative acceleration (the rate of decrease of speed).',
          solution:
            'Between $t = 50\\ \\text{s}$ and $t = 90\\ \\text{s}$, the car slows uniformly from $u = 8\\ \\text{m/s}$ to $v = 0\\ \\text{m/s}$:\n$$a = \\frac{v - u}{t_2 - t_1} = \\frac{0 - 8}{90 - 50} = \\frac{-8}{40} = -0.2\\ \\text{m/s}^2$$\nHence, the deceleration of the car is $0.2\\ \\text{m/s}^2$.',
          rubric: [
            { code: 'M1', text: 'Substitutes $u = 8\\ \\text{m/s}$, $v = 0\\ \\text{m/s}$, and $\\Delta t = 90 - 50 = 40\\ \\text{s}$ into $\\frac{\\Delta v}{\\Delta t}$.' },
            { code: 'A1', text: 'Obtains deceleration $= 0.2\\ \\text{m/s}^2$.' }
          ]
        },
        {
          label: 'c(i)',
          marks: 2,
          prompt: 'Calculate the distance of the journey for $0 - 50\\ \\text{s}$.',
          answer: '$400\\ \\text{m}$',
          answerNumeric: [{ name: 'distance_0_to_50', value: 400, unit: 'm' }],
          principle:
            'Physics Principle: The distance travelled in a time interval equals the area under the speed-time graph during that interval.',
          solution:
            'From $t = 0\\ \\text{s}$ to $t = 50\\ \\text{s}$, the area under the graph is a rectangle of height $8\\ \\text{m/s}$ and width $50\\ \\text{s}$:\n$$d_1 = v \\times t = 8\\ \\text{m/s} \\times 50\\ \\text{s} = 400\\ \\text{m}$$',
          rubric: [
            { code: 'M1', text: 'Computes the rectangular area under the graph: $8 \\times 50$.' },
            { code: 'A1', text: 'Obtains $400\\ \\text{m}$.' }
          ]
        },
        {
          label: 'c(ii)',
          marks: 2,
          prompt: 'Calculate the distance of the journey for $50\\ \\text{s} - 90\\ \\text{s}$.',
          answer: '$160\\ \\text{m}$',
          answerNumeric: [{ name: 'distance_50_to_90', value: 160, unit: 'm' }],
          principle:
            'Physics Principle: The distance travelled during uniform deceleration equals the triangular area under the speed-time graph: $d = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$.',
          solution:
            'From $t = 50\\ \\text{s}$ to $t = 90\\ \\text{s}$, the area under the graph is a right triangle with base $\\Delta t = 90 - 50 = 40\\ \\text{s}$ and height $8\\ \\text{m/s}$:\n$$d_2 = \\frac{1}{2} \\times 40\\ \\text{s} \\times 8\\ \\text{m/s} = 160\\ \\text{m}$$',
          rubric: [
            { code: 'M1', text: 'Computes the triangular area under the graph: $\\frac{1}{2} \\times (90 - 50) \\times 8$.' },
            { code: 'A1', text: 'Obtains $160\\ \\text{m}$.' }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Free-Falling Stone: Energy Conservation, Potential Energy & Impact Speed',
      marks: 9,
      stem: 'A $2\\ \\text{kg}$ stone free fall as shown on the figure without initial speed.',
      figures: [
        {
          src: '/papers/fis9-ibc-entrance-physics-set-b/fig-3.webp',
          alt: 'Diagram of a stone in free fall from rest at a height of 10 m above the ground.',
          caption: 'Free-fall stone dropped from rest at a height of 10 m above the ground.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'What is energy storage by the stone at top height initially?',
          answer: 'Gravitational potential energy',
          principle:
            'Physics Principle: An object at height $h$ above a reference level with zero initial speed ($v = 0$) stores gravitational potential energy ($E_p = mgh$) and has zero kinetic energy.',
          solution:
            'At the top height ($h = 10\\ \\text{m}$) before being released ($v = 0\\ \\text{m/s}$), the stone stores **gravitational potential energy** (GPE).',
          rubric: [
            { code: 'B1', text: 'States gravitational potential energy (accept potential energy).' }
          ]
        },
        {
          label: 'b',
          marks: 2,
          prompt: 'When the stone hit group, list at least 2 kind energy have converted.',
          answer: 'Thermal (heat) energy and sound energy (with kinetic energy converted just before impact)',
          principle:
            'Physics Principle: By the law of conservation of energy, mechanical energy is not destroyed upon inelastic impact with the ground; kinetic energy converts into thermal (heat) energy, sound energy, and minor deformation.',
          solution:
            'During the fall, gravitational potential energy converts into **kinetic energy**. When the stone hits the ground and comes to rest, its kinetic energy is converted into:\n1. **Thermal (heat) energy** (warming the stone and the ground at the point of impact).\n2. **Sound energy** (producing the thud heard on impact).\n*(Minor elastic/deformation energy is also transferred to the ground.)*',
          rubric: [
            { code: 'B1', text: 'Names one valid converted energy form upon impact (e.g., thermal/heat energy).' },
            { code: 'B1', text: 'Names a second valid converted energy form upon impact (e.g., sound energy; also accept kinetic energy if referring to the fall prior to impact).' }
          ]
        },
        {
          label: 'c(i)',
          marks: 3,
          prompt: 'Calculate potential energy of stone at height of $6\\ \\text{m}$ from ground.',
          answer: '$120\\ \\text{J}$ (using $g = 10\\ \\text{m/s}^2$; or $117.6\\ \\text{J}$ using $g = 9.8\\ \\text{m/s}^2$)',
          answerNumeric: [{ name: 'PE_at_6m', value: 120, unit: 'J' }],
          principle:
            'Physics Principle: Gravitational potential energy near the Earth\'s surface is $E_p = mgh$, where $m$ is mass, $g$ is gravitational field strength, and $h$ is vertical height above the ground.',
          solution:
            'Given $m = 2\\ \\text{kg}$, $h = 6\\ \\text{m}$, and $g = 10\\ \\text{m/s}^2$:\n$$PE = mgh = 2\\ \\text{kg} \\times 10\\ \\text{m/s}^2 \\times 6\\ \\text{m} = 120\\ \\text{J}$$\n*(Note: If $g = 9.8\\ \\text{m/s}^2$ is used instead, $PE = 2 \\times 9.8 \\times 6 = 117.6\\ \\text{J}$.)*',
          rubric: [
            { code: 'B1', text: 'States or applies the formula $PE = mgh$.' },
            { code: 'M1', text: 'Substitutes $m = 2\\ \\text{kg}$, $g = 10\\ \\text{m/s}^2$, and $h = 6\\ \\text{m}$.' },
            { code: 'A1', text: 'Obtains $PE = 120\\ \\text{J}$ (accept $117.6\\ \\text{J}$ if $g = 9.8\\ \\text{m/s}^2$ is explicitly stated).' }
          ]
        },
        {
          label: 'c(ii)',
          marks: 3,
          prompt: 'Calculate speed of stone when hit the ground.',
          answer: '$10\\sqrt{2}\\ \\text{m/s} \\approx 14.14\\ \\text{m/s}$ (using $g = 10\\ \\text{m/s}^2$; or $14\\ \\text{m/s}$ using $g = 9.8\\ \\text{m/s}^2$)',
          answerNumeric: [{ name: 'impact_speed', value: 14.14, unit: 'm/s' }],
          principle:
            'Physics Principle: Neglecting air resistance during free fall from rest, total mechanical energy is conserved: initial gravitational potential energy equals final kinetic energy at the ground ($mgh_0 = \\frac{1}{2}mv^2$), giving $v = \\sqrt{2gh_0}$.',
          solution:
            'From the diagram, the initial height is $h_0 = 10\\ \\text{m}$ and initial speed is $u = 0\\ \\text{m/s}$.\nBy conservation of mechanical energy ($E_{p,\\text{top}} = E_{k,\\text{ground}}$):\n$$mgh_0 = \\frac{1}{2}mv^2 \\implies v^2 = 2gh_0$$\nUsing $g = 10\\ \\text{m/s}^2$ and $h_0 = 10\\ \\text{m}$:\n$$v = \\sqrt{2 \\times 10 \\times 10} = \\sqrt{200} = 10\\sqrt{2}\\ \\text{m/s} \\approx 14.14\\ \\text{m/s}$$\n*(Note: If $g = 9.8\\ \\text{m/s}^2$ is used instead, $v = \\sqrt{2 \\times 9.8 \\times 10} = \\sqrt{196} = 14\\ \\text{m/s}$.)*',
          rubric: [
            { code: 'M1', text: 'Equates initial GPE to final KE ($mgh_0 = \\frac{1}{2}mv^2$) or uses $v^2 = u^2 + 2gh_0$ with $h_0 = 10\\ \\text{m}$ and $u = 0$.' },
            { code: 'M1', text: 'Substitutes $g = 10\\ \\text{m/s}^2$ and $h_0 = 10\\ \\text{m}$ to get $v^2 = 200$.' },
            { code: 'A1', text: 'Evaluates $v = 10\\sqrt{2}\\ \\text{m/s} \\approx 14.14\\ \\text{m/s}$ (accept $14.1\\ \\text{m/s}$; or $14\\ \\text{m/s}$ if $g = 9.8\\ \\text{m/s}^2$ is explicitly stated).' }
          ]
        }
      ]
    }
  ]
};
