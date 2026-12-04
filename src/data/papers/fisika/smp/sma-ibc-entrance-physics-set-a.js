/**
 * Structured Practice Paper: SMA IBC Entrance Test — Physics (Set A)
 * Source: 1. soal PMB SMA IBC set A.pdf (pages 8-10, 2020-2021).
 * Original English language preserved as in the source document.
 */
export default {
  id: 'fis9-ibc-entrance-physics-set-a',
  slug: 'sma-ibc-entrance-physics-set-a',
  subject: 'fisika',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Density, Hydrostatic Pressure, Speed-Time Graphs, Kinematics & Measurement Units',
  relatedChapterIds: [
    'ipa7-bab1-hakikat-ilmu-sains',
    'ipa7-bab4-gerak-dan-gaya',
    'ipa9-bab3-tekanan',
    'ipa10-bab2-vektor-dan-gerak-lurus'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Physics (Set A)',
  totalMarks: 31,
  instructions:
    'Answer all 3 structured questions (10 subparts total) clearly with complete step-by-step working and appropriate SI units. Use $g = 10\\ \\text{m}\\cdot\\text{s}^{-2}$ where specified. Note: in Question 2, the source paper labels both the school bus illustration and the speed-time grid as Fig. 2.2; in Question 3, the source paper prints nested labels (a) and (b) under part (b), presented here as b(i) and b(ii).',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '1. soal PMB SMA IBC set A.pdf (pages 8-10, 2020-2021)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Rectangular Paddling Pool: Depth, Density, Hydrostatic Pressure & Measuring Instrument',
      marks: 8,
      stem: 'Fig. 1.1 is the top view of a rectangular paddling pool of constant depth. The pool is filled with fresh water.',
      figures: [
        {
          src: '/papers/fis9-ibc-entrance-physics-set-a/fig-1.webp',
          alt: 'Top-view rectangular diagram of a paddling pool labeled 42 m by 25 m (Fig. 1.1, not to scale)',
          caption: 'Fig. 1.1 (not to scale): Top view of the rectangular paddling pool.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 3,
          prompt: 'The volume of the fresh water in the pool is $1575\\ \\text{m}^3$. Calculate the depth of the pool.',
          answer: '$1.5\\ \\text{m}$',
          answerNumeric: [{ name: 'depth', value: 1.5, unit: 'm' }],
          principle:
            'Physics Principle: The volume $V$ of a rectangular prism (cuboid) of constant depth $h$ is given by $V = l \\times w \\times h$, where $l$ is the length and $w$ is the width.',
          solution:
            '1. **Calculate the horizontal cross-sectional area** of the rectangular pool from Fig. 1.1:\n$$A = l \\times w = 42\\ \\text{m} \\times 25\\ \\text{m} = 1050\\ \\text{m}^2$$\n\n2. **Solve for the depth $h$** using $V = A \\times h$:\n$$h = \\frac{V}{A} = \\frac{1575\\ \\text{m}^3}{1050\\ \\text{m}^2} = 1.5\\ \\text{m}$$',
          rubric: [
            { code: 'M1', text: 'States or applies $V = l \\times w \\times h$' },
            { code: 'M1', text: 'Substitutes $A = 42 \\times 25 = 1050\\ \\text{m}^2$ and divides $1575$ by $1050$' },
            { code: 'A1', text: 'Obtains $1.5\\ \\text{m}$ with correct unit' }
          ]
        },
        {
          label: 'b',
          marks: 2,
          prompt:
            'The mass of the fresh water in the pool is $1.575 \\times 10^6\\ \\text{kg}$. Calculate the density of fresh water.',
          answer: '$1000\\ \\text{kg}/\\text{m}^3$',
          answerNumeric: [{ name: 'density', value: 1000, unit: 'kg/m^3' }],
          principle:
            'Physics Principle: Density $\\rho$ is mass per unit volume, $\\rho = \\frac{m}{V}$, measured in $\\text{kg}/\\text{m}^3$ in SI units.',
          solution:
            'Substitute $m = 1.575 \\times 10^6\\ \\text{kg}$ and $V = 1575\\ \\text{m}^3$ into the density formula:\n$$\\rho = \\frac{m}{V} = \\frac{1.575 \\times 10^6\\ \\text{kg}}{1575\\ \\text{m}^3} = 1000\\ \\text{kg}/\\text{m}^3$$',
          rubric: [
            { code: 'M1', text: 'Uses $\\rho = \\frac{m}{V} = \\frac{1.575 \\times 10^6}{1575}$' },
            { code: 'A1', text: 'Obtains $1000\\ \\text{kg}/\\text{m}^3$' }
          ]
        },
        {
          label: 'c',
          marks: 2,
          prompt: 'Calculate the pressure due to fresh water at the bottom of the pool if $g = 10\\ \\text{m}\\cdot\\text{s}^{-2}$.',
          answer: '$15\\,000\\ \\text{Pa}$ (or $1.5 \\times 10^4\\ \\text{Pa}$)',
          answerNumeric: [{ name: 'pressure', value: 15000, unit: 'Pa' }],
          principle:
            'Physics Principle: Hydrostatic pressure at depth $h$ in a liquid of uniform density $\\rho$ is $P = \\rho g h$.',
          solution:
            'Using $\\rho = 1000\\ \\text{kg}/\\text{m}^3$, $g = 10\\ \\text{m}\\cdot\\text{s}^{-2}$, and $h = 1.5\\ \\text{m}$:\n$$P = \\rho g h = 1000 \\times 10 \\times 1.5 = 15\\,000\\ \\text{Pa}\\ (\\text{or } 15\\ \\text{kPa})$$',
          rubric: [
            { code: 'M1', text: 'Applies $P = \\rho g h$ with $1000 \\times 10 \\times 1.5$' },
            { code: 'A1', text: 'Obtains $15\\,000\\ \\text{Pa}$ (or $1.5 \\times 10^4\\ \\text{Pa}$)' }
          ]
        },
        {
          label: 'd',
          marks: 1,
          prompt: 'State a suitable instrument for measuring the dimension given in Fig. 1.1.',
          answer: 'Measuring tape (tape measure) / trundle wheel / laser distance meter',
          principle:
            'Physics Principle: Choosing a measuring instrument depends on the magnitude of the length being measured; lengths of tens of metres ($25\\ \\text{m}$ and $42\\ \\text{m}$) require a long-range length-measuring device rather than a short ruler.',
          solution:
            'Because the pool dimensions are $25\\ \\text{m}$ and $42\\ \\text{m}$, a **long measuring tape (tape measure)**, **trundle wheel**, or **laser distance meter** is suitable for measuring them accurately and conveniently.',
          rubric: [
            { code: 'B1', text: 'States a suitable long-length measuring instrument (measuring tape, trundle wheel, or laser distance meter)' }
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'School Bus Motion: Speed-Time Graph, Acceleration, Deceleration & Total Distance',
      marks: 13,
      stem: 'Fig. 2.2 shows students getting onto a school bus.',
      figures: [
        {
          src: '/papers/fis9-ibc-entrance-physics-set-a/fig-2.webp',
          alt: 'Black-and-white illustration of students boarding a school bus',
          caption: 'Fig. 2.2 (source numbering): Students boarding the school bus.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 5,
          prompt:
            'A student describes part of the journey. The bus accelerates from rest at a constant rate for $10\\ \\text{s}$. It reaches a maximum speed of $12\\ \\text{m}/\\text{s}$. The bus maintains a constant speed of $12\\ \\text{m}/\\text{s}$ for $50\\ \\text{s}$. The bus then decelerates at a constant rate for $15\\ \\text{s}$, until it stops. On Fig. 2.2, draw the speed-time graph for this part of the journey made by the bus.',
          figures: [
            {
              src: '/papers/fis9-ibc-entrance-physics-set-a/fig-3.webp',
              alt: 'Blank speed-time grid with vertical axis speed in m/s up to 12 and horizontal axis time in s up to 100',
              caption: 'Speed-time grid (labeled Fig. 2.2 on the exam sheet) for plotting the bus journey.'
            }
          ],
          answer:
            'Three connected straight line segments: from $(0, 0)$ to $(10\\ \\text{s}, 12\\ \\text{m}/\\text{s})$, horizontal from $(10\\ \\text{s}, 12\\ \\text{m}/\\text{s})$ to $(60\\ \\text{s}, 12\\ \\text{m}/\\text{s})$, and straight down from $(60\\ \\text{s}, 12\\ \\text{m}/\\text{s})$ to $(75\\ \\text{s}, 0)$ (halfway between $70\\ \\text{s}$ and $80\\ \\text{s}$).',
          principle:
            'Physics Principle: On a speed-time graph, constant acceleration or deceleration appears as a straight line with constant non-zero slope, while constant speed appears as a horizontal line.',
          solution:
            'Plot the key coordinate vertices on the grid and join consecutive points with straight ruled lines:\n\n1. **Acceleration phase ($0\\ \\text{s}$ to $10\\ \\text{s}$):** Starts from rest at $(0, 0)$ and rises linearly to $(10, 12)$.\n2. **Constant-speed phase ($10\\ \\text{s}$ to $10 + 50 = 60\\ \\text{s}$):** Horizontal line from $(10, 12)$ to $(60, 12)$.\n3. **Deceleration phase ($60\\ \\text{s}$ to $60 + 15 = 75\\ \\text{s}$):** Falls linearly from $(60, 12)$ to $(75, 0)$ (on the grid, each small horizontal division is $2\\ \\text{s}$, so $75\\ \\text{s}$ lies $2.5$ small squares to the right of $70\\ \\text{s}$).',
          rubric: [
            { code: 'B1', text: 'Starts at the origin $(0, 0)$' },
            { code: 'B1', text: 'Draws straight line from $(0, 0)$ to $(10, 12)$' },
            { code: 'B1', text: 'Draws horizontal line from $(10, 12)$ to $(60, 12)$' },
            { code: 'B1', text: 'Draws straight line sloping down from $(60, 12)$' },
            { code: 'B1', text: 'Meets the time axis cleanly at $(75, 0)$' }
          ]
        },
        {
          label: 'b(i)',
          marks: 2,
          prompt: 'Find the acceleration made by the bus.',
          answer: '$1.2\\ \\text{m}/\\text{s}^2$',
          answerNumeric: [{ name: 'acceleration', value: 1.2, unit: 'm/s^2' }],
          principle:
            'Physics Principle: Acceleration is the rate of change of speed (the gradient of a speed-time graph): $a = \\frac{\\Delta v}{\\Delta t} = \\frac{v - u}{t}$.',
          solution:
            'During the first $10\\ \\text{s}$, speed increases uniformly from $u = 0\\ \\text{m}/\\text{s}$ to $v = 12\\ \\text{m}/\\text{s}$:\n$$a = \\frac{v - u}{t} = \\frac{12 - 0}{10} = 1.2\\ \\text{m}/\\text{s}^2$$',
          rubric: [
            { code: 'M1', text: 'Uses $a = \\frac{\\Delta v}{\\Delta t} = \\frac{12 - 0}{10}$' },
            { code: 'A1', text: 'Obtains $1.2\\ \\text{m}/\\text{s}^2$' }
          ]
        },
        {
          label: 'b(ii)',
          marks: 2,
          prompt: 'Find the deceleration made by the bus.',
          answer: '$0.8\\ \\text{m}/\\text{s}^2$ (acceleration $= -0.8\\ \\text{m}/\\text{s}^2$)',
          answerNumeric: [{ name: 'deceleration', value: 0.8, unit: 'm/s^2' }],
          principle:
            'Physics Principle: Deceleration is the magnitude of the rate at which speed decreases: $\\text{deceleration} = \\frac{u - v}{t} = -a$.',
          solution:
            'During the final $15\\ \\text{s}$, speed decreases uniformly from $u = 12\\ \\text{m}/\\text{s}$ to $v = 0\\ \\text{m}/\\text{s}$:\n$$a = \\frac{0 - 12}{15} = -0.8\\ \\text{m}/\\text{s}^2 \\implies \\text{deceleration} = 0.8\\ \\text{m}/\\text{s}^2$$',
          rubric: [
            { code: 'M1', text: 'Substitutes $\\Delta v = 12\\ \\text{m}/\\text{s}$ and $\\Delta t = 15\\ \\text{s}$ into $\\frac{\\Delta v}{\\Delta t}$' },
            { code: 'A1', text: 'Obtains deceleration $= 0.8\\ \\text{m}/\\text{s}^2$ (also accepts $-0.8\\ \\text{m}/\\text{s}^2$)' }
          ]
        },
        {
          label: 'c',
          marks: 4,
          prompt: 'Calculate the total distance of the journey.',
          answer: '$750\\ \\text{m}$',
          answerNumeric: [{ name: 'total_distance', value: 750, unit: 'm' }],
          principle:
            'Physics Principle: The distance travelled equals the area under the speed-time graph, which here forms a trapezium (or two triangles plus a rectangle).',
          solution:
            '**Method 1 (Splitting into three regions):**\n1. Acceleration triangle ($0$ to $10\\ \\text{s}$): $s_1 = \\frac{1}{2} \\times 10 \\times 12 = 60\\ \\text{m}$\n2. Constant-speed rectangle ($10$ to $60\\ \\text{s}$): $s_2 = 50 \\times 12 = 600\\ \\text{m}$\n3. Deceleration triangle ($60$ to $75\\ \\text{s}$): $s_3 = \\frac{1}{2} \\times 15 \\times 12 = 90\\ \\text{m}$\n\n$$s_{\\text{total}} = 60 + 600 + 90 = 750\\ \\text{m}$$\n\n**Method 2 (Area of a trapezium):**\n$$s_{\\text{total}} = \\frac{1}{2}(a + b)h = \\frac{1}{2}(50 + 75) \\times 12 = 125 \\times 6 = 750\\ \\text{m}$$',
          rubric: [
            { code: 'M1', text: 'Identifies distance as area under the speed-time graph' },
            { code: 'M1', text: 'Correctly sets up areas of the acceleration ($\\frac{1}{2} \\times 10 \\times 12$) and deceleration ($\\frac{1}{2} \\times 15 \\times 12$) phases' },
            { code: 'M1', text: 'Includes constant-speed distance $50 \\times 12 = 600\\ \\text{m}$ (or trapezium base sum $50 + 75$)' },
            { code: 'A1', text: 'Obtains total distance $750\\ \\text{m}$' }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Elephant Measurements: Units, Weight & Ground Pressure',
      marks: 10,
      stem: 'A student is studying elephants. Fig. 3.1 shows an elephant.',
      figures: [
        {
          src: '/papers/fis9-ibc-entrance-physics-set-a/fig-4.webp',
          alt: 'Line drawing comparing a standing human beside a large elephant (Fig. 3.1)',
          caption: 'Fig. 3.1: Relative size of a human and an elephant.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 3,
          prompt:
            'The student measures the elephant and records the values, as shown in the table. Complete the table by adding a suitable unit for each measurement. Choose the units from those shown in the box.\n\n**Unit choices:** $\\text{m}^2$, $\\text{kg}$, $\\text{cm}$, $\\text{mm}^2$, $\\text{g}$, $\\text{m}$, $\\text{cm}^2$, $\\text{mg}$, $\\text{mm}$\n\n| measurements | value | unit |\n| :--- | :---: | :---: |\n| mass of elephant | $4800$ | |\n| height of elephant | $3.5$ | |\n| average area of an elephant\'s foot | $0.15$ | |',
          answer: 'Mass of elephant: $\\text{kg}$; height of elephant: $\\text{m}$; average area of an elephant\'s foot: $\\text{m}^2$.',
          principle:
            'Physics Principle: Physical quantities must be matched to realistic orders of magnitude and appropriate dimensional units (mass in $\\text{kg}$, length in $\\text{m}$, area in $\\text{m}^2$).',
          solution:
            '- **Mass of elephant ($4800$):** An adult elephant has a mass of several tonnes ($1\\ \\text{tonne} = 1000\\ \\text{kg}$), so **$4800\\ \\text{kg}$** is realistic ($4800\\ \\text{g} = 4.8\\ \\text{kg}$ is far too small).\n- **Height of elephant ($3.5$):** An elephant stands roughly twice as tall as an adult human (Fig. 3.1), so **$3.5\\ \\text{m}$** is realistic.\n- **Average area of an elephant\'s foot ($0.15$):** An elephant\'s foot has a diameter of roughly $0.4\\ \\text{m}$, giving an area around $0.15\\ \\text{m}^2$ ($1500\\ \\text{cm}^2$).',
          rubric: [
            { code: 'B1', text: 'Assigns $\\text{kg}$ to mass of elephant ($4800\\ \\text{kg}$)' },
            { code: 'B1', text: 'Assigns $\\text{m}$ to height of elephant ($3.5\\ \\text{m}$)' },
            { code: 'B1', text: 'Assigns $\\text{m}^2$ to average area of an elephant\'s foot ($0.15\\ \\text{m}^2$)' }
          ]
        },
        {
          label: 'b(i)',
          marks: 3,
          prompt: 'Using information from the table in (a), if $g = 10\\ \\text{m}\\cdot\\text{s}^{-2}$, calculate the weight of the elephant.',
          answer: '$48\\,000\\ \\text{N}$',
          answerNumeric: [{ name: 'weight', value: 48000, unit: 'N' }],
          principle:
            'Physics Principle: Weight $W$ is the gravitational force acting on an object of mass $m$, given by $W = m g$.',
          solution:
            'Substitute $m = 4800\\ \\text{kg}$ and $g = 10\\ \\text{m}\\cdot\\text{s}^{-2}$:\n$$W = m \\times g = 4800\\ \\text{kg} \\times 10\\ \\text{m}\\cdot\\text{s}^{-2} = 48\\,000\\ \\text{N}$$',
          rubric: [
            { code: 'M1', text: 'States or uses $W = m g$' },
            { code: 'M1', text: 'Substitutes $4800 \\times 10$' },
            { code: 'A1', text: 'Obtains $48\\,000\\ \\text{N}$' }
          ]
        },
        {
          label: 'b(ii)',
          marks: 4,
          prompt:
            'Using information from the table in (a), calculate the pressure the elephant exerts on the ground when it is standing on four feet. Include a unit.',
          answer: '$80\\,000\\ \\text{Pa}$ (or $80\\,000\\ \\text{N}/\\text{m}^2$)',
          answerNumeric: [{ name: 'pressure', value: 80000, unit: 'Pa' }],
          principle:
            'Physics Principle: Solid pressure is normal force divided by total contact area: $P = \\frac{F}{A_{\\text{total}}}$. When standing on four feet, the total contact area is $4$ times the area of one foot.',
          solution:
            '1. **Calculate the total contact area** of all four feet:\n$$A_{\\text{total}} = 4 \\times 0.15\\ \\text{m}^2 = 0.60\\ \\text{m}^2$$\n\n2. **Calculate the pressure** exerted by the elephant\'s weight $F = W = 48\\,000\\ \\text{N}$:\n$$P = \\frac{F}{A_{\\text{total}}} = \\frac{48\\,000\\ \\text{N}}{0.60\\ \\text{m}^2} = 80\\,000\\ \\text{N}/\\text{m}^2 = 80\\,000\\ \\text{Pa}$$',
          rubric: [
            { code: 'M1', text: 'Calculates total area of four feet: $4 \\times 0.15 = 0.60\\ \\text{m}^2$' },
            { code: 'M1', text: 'Uses $P = \\frac{F}{A} = \\frac{48\\,000}{0.60}$' },
            { code: 'A1', text: 'Obtains numerical value $80\\,000$' },
            { code: 'B1', text: 'Includes correct unit $\\text{Pa}$ or $\\text{N}/\\text{m}^2$' }
          ]
        }
      ]
    }
  ]
};
