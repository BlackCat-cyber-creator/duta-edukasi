/**
 * Structured Entrance Test Paper: Mathematics (Set A)
 * Source: 1. soal PMB SMA IBC set A.pdf (pages 6-7, 2020-2021).
 * Original English language preserved as in the source document.
 */
export default {
  id: 'mat9-ibc-entrance-math-set-a',
  slug: 'sma-ibc-entrance-math-set-a',
  subject: 'matematika',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Linear Equations, Quadratics, Coordinate Geometry, Age Word Problems & Prism Volume',
  relatedChapterIds: [
    'smp8-bab3-persamaan-pertidaksamaan-linear',
    'smp8-bab5-persamaan-garis-lurus',
    'smp9-bab2-bangun-ruang',
    'sma10-bab6-fungsi-kuadrat'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Mathematics (Set A)',
  totalMarks: 20,
  instructions:
    'Set A. Answer all 5 questions clearly, showing all working steps in the space provided. Diagrams are not drawn to scale. Total marks: 20, preserving the exact printed mark allocations ([2], [3], [2], [1], [3], [2], [3], [4]).',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '1. soal PMB SMA IBC set A.pdf (pages 6-7, 2020-2021)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Linear Equation with Fractions',
      marks: 2,
      stem: 'Solve the given linear equation in one variable.',
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Find the solution of : $\\frac{3x - 2}{5} - \\frac{x + 1}{10} = 4$',
          answer: '$x = 9$',
          answerNumeric: [{ name: 'x', value: 9, unit: '' }],
          principle:
            'Mathematics Principle: Multiply both sides of a fractional linear equation by the least common denominator (LCD) to clear denominators, then collect like terms to isolate $x$.',
          solution:
            'Multiply every term on both sides by the LCD, $10$:\n$$10 \\left(\\frac{3x - 2}{5}\\right) - 10 \\left(\\frac{x + 1}{10}\\right) = 10(4)$$\n$$2(3x - 2) - (x + 1) = 40$$\nExpand the brackets carefully (distributing the minus sign over $x + 1$):\n$$6x - 4 - x - 1 = 40$$\n$$5x - 5 = 40$$\nAdd $5$ to both sides and divide by $5$:\n$$5x = 45 \\implies x = 9$$\nVerification: $\\frac{3(9) - 2}{5} - \\frac{9 + 1}{10} = \\frac{25}{5} - \\frac{10}{10} = 5 - 1 = 4$.',
          rubric: [
            { code: 'M1', text: 'Clears denominators using LCD $10$ to obtain $2(3x - 2) - (x + 1) = 40$ (or equivalent)' },
            { code: 'A1', text: 'Simplifies and solves accurately to get $x = 9$' }
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Solving a Quadratic Equation',
      marks: 3,
      stem: 'Solve the given quadratic equation.',
      parts: [
        {
          label: 'a',
          marks: 3,
          prompt: 'Solve the equation : $x^2 - 10x - 11 = 0$',
          answer: '$x = -1$ or $x = 11$',
          answerNumeric: [
            { name: 'x_1', value: -1, unit: '' },
            { name: 'x_2', value: 11, unit: '' }
          ],
          principle:
            'Mathematics Principle: A monic quadratic $x^2 + bx + c = 0$ can be factored into $(x + p)(x + q) = 0$ where $p + q = b$ and $pq = c$, then solved using the zero-product property.',
          solution:
            'Find two numbers whose product is $-11$ and whose sum is $-10$. These numbers are $-11$ and $1$, since $(-11)(1) = -11$ and $-11 + 1 = -10$.\n\nFactorize the quadratic:\n$$(x - 11)(x + 1) = 0$$\nSet each factor equal to zero:\n$$x - 11 = 0 \\quad \\text{or} \\quad x + 1 = 0$$\n$$x = 11 \\quad \\text{or} \\quad x = -1$$\nVerification: for $x = 11$, $11^2 - 10(11) - 11 = 121 - 110 - 11 = 0$; for $x = -1$, $(-1)^2 - 10(-1) - 11 = 1 + 10 - 11 = 0$.',
          rubric: [
            { code: 'M1', text: 'Attempts valid factorization $(x - 11)(x + 1) = 0$, completing the square, or quadratic formula' },
            { code: 'A1', text: 'Obtains $x = 11$' },
            { code: 'A1', text: 'Obtains $x = -1$' }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Cartesian Grid Plotting and Equation of a Straight Line',
      marks: 6,
      stem: 'Use the cartesian below, to answer question number 3.',
      figures: [
        {
          src: '/papers/mat9-ibc-entrance-math-set-a/fig-1.webp',
          alt: 'Cartesian coordinate grid in the first quadrant with labelled x- and y-axes and dashed gridlines',
          caption: 'Cartesian coordinate grid for Question 3.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Plot the point $A(3.5, 1)$ and $B(0.5, 7)$ on the grid.',
          answer:
            'Point $A$ is plotted at $(3.5, 1)$ (midway between $x = 3$ and $x = 4$, at $y = 1$) and point $B$ is plotted at $(0.5, 7)$ (midway between $x = 0$ and $x = 1$, at $y = 7$), both clearly labelled.',
          principle:
            'Mathematics Principle: In Cartesian coordinates $(x, y)$, the first coordinate $x$ gives the horizontal displacement along the $x$-axis and the second coordinate $y$ gives the vertical displacement along the $y$-axis.',
          solution:
            '1. Read the grid scale carefully: each integer unit on the $x$-axis is divided into $4$ equal sub-intervals (each vertical dashed line is $0.25$ units), and each integer unit on the $y$-axis is divided into $2$ equal sub-intervals (each horizontal dashed line is $0.5$ units).\n2. **Plot $A(3.5, 1)$**: Move right to $x = 3.5$ (two sub-intervals past $3$, halfway between $3$ and $4$) and up to $y = 1$. Mark the point with a cross or dot and label it $A$.\n3. **Plot $B(0.5, 7)$**: Move right to $x = 0.5$ (two sub-intervals past $0$, halfway between $0$ and $1$) and up to $y = 7$. Mark the point with a cross or dot and label it $B$.',
          rubric: [
            { code: 'B1', text: 'Accurately plots and labels point $A$ at $(3.5, 1)$' },
            { code: 'B1', text: 'Accurately plots and labels point $B$ at $(0.5, 7)$' }
          ]
        },
        {
          label: 'b',
          marks: 1,
          prompt: 'Draw the straight line through points $A$ and $B$.',
          answer:
            'A single straight line drawn with a ruler passing cleanly through both $A(3.5, 1)$ and $B(0.5, 7)$ (and extending across the grid from $(0, 8)$ to $(4, 0)$).',
          principle:
            'Mathematics Principle: Two distinct points uniquely determine a straight line; extending the ruled line across the grid confirms its intercepts at $(0, 8)$ and $(4, 0)$.',
          solution:
            'Place a straightedge so that it passes directly through both plotted points $B(0.5, 7)$ and $A(3.5, 1)$. Draw a single straight line connecting them and extending cleanly through $(0, 8)$ on the $y$-axis and $(4, 0)$ on the $x$-axis.',
          rubric: [
            { code: 'B1', text: 'Draws a single ruled straight line passing accurately through both $A$ and $B$' }
          ]
        },
        {
          label: 'c',
          marks: 3,
          prompt: 'Write down the equation of line $AB$ in the form $y = mx + c$.',
          answer: '$y = -2x + 8$',
          answerNumeric: [
            { name: 'm', value: -2, unit: '' },
            { name: 'c', value: 8, unit: '' }
          ],
          principle:
            'Mathematics Principle: The gradient of a straight line through $(x_1, y_1)$ and $(x_2, y_2)$ is $m = \\frac{y_2 - y_1}{x_2 - x_1}$, and the $y$-intercept $c$ satisfies $y = mx + c$ at any point on the line.',
          solution:
            '1. **Find the gradient $m$** using $A(3.5, 1)$ and $B(0.5, 7)$:\n$$m = \\frac{7 - 1}{0.5 - 3.5} = \\frac{6}{-3} = -2$$\n2. **Find the $y$-intercept $c$** by substituting $m = -2$ and $A(3.5, 1)$ into $y = mx + c$:\n$$1 = (-2)(3.5) + c \\implies 1 = -7 + c \\implies c = 8$$\n(Substituting $B(0.5, 7)$ gives $7 = (-2)(0.5) + c \\implies 7 = -1 + c \\implies c = 8$, confirming the value.)\n3. **Write the equation**:\n$$y = -2x + 8$$',
          rubric: [
            { code: 'M1', text: 'Calculates gradient using $m = \\frac{7 - 1}{0.5 - 3.5} = -2$' },
            { code: 'M1', text: 'Substitutes a point and gradient to find $y$-intercept $c = 8$' },
            { code: 'A1', text: 'Writes the final equation as $y = -2x + 8$' }
          ]
        }
      ]
    },
    {
      no: 4,
      title: 'Age Word Problem Using Linear Equations',
      marks: 5,
      stem: 'In 2001, Arnold was $x$ years old, Ken is 48 years older than Arnold.',
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt:
            "Complete the table, in terms of $x$, for Arnold's and Ken's ages.\n\n| | 2001 | 2013 |\n| :--- | :---: | :---: |\n| Arnold's age | $x$ | |\n| Ken's age | | |",
          answer:
            "In 2013, Arnold's age is $x + 12$; in 2001, Ken's age is $x + 48$; in 2013, Ken's age is $x + 60$.",
          principle:
            'Mathematics Principle: Between 2001 and 2013, $2013 - 2001 = 12$ years elapse, so every person’s age increases by $12$ years while age differences remain constant.',
          solution:
            '1. Since Ken is $48$ years older than Arnold, in $2001$ Ken’s age is $x + 48$.\n2. From $2001$ to $2013$, $2013 - 2001 = 12$ years pass.\n3. In $2013$, Arnold’s age is $x + 12$ and Ken’s age is $(x + 48) + 12 = x + 60$.\n\n| | 2001 | 2013 |\n| :--- | :---: | :---: |\n| Arnold\'s age | $x$ | $x + 12$ |\n| Ken\'s age | $x + 48$ | $x + 60$ |',
          rubric: [
            { code: 'B1', text: "Writes Arnold's age in 2013 as $x + 12$ and Ken's age in 2001 as $x + 48$" },
            { code: 'B1', text: "Writes Ken's age in 2013 as $x + 60$ (or $x + 48 + 12$)" }
          ]
        },
        {
          label: 'b',
          marks: 3,
          prompt: 'In 2013, Ken is three times as old as Arnold.\nWrite down an equation in $x$ and solve it.',
          answer: '$x + 60 = 3(x + 12)$; $x = 12$',
          answerNumeric: [{ name: 'x', value: 12, unit: 'years' }],
          principle:
            'Mathematics Principle: Translate the multiplicative comparison in 2013 directly into a linear equation using the expressions from the table, then solve for $x$.',
          solution:
            'In $2013$, Ken’s age ($x + 60$) equals $3$ times Arnold’s age ($x + 12$):\n$$x + 60 = 3(x + 12)$$\nExpand the right-hand side:\n$$x + 60 = 3x + 36$$\nSubtract $x$ and $36$ from both sides:\n$$60 - 36 = 3x - x$$\n$$24 = 2x \\implies x = 12$$\nCheck: In $2001$, Arnold was $12$ and Ken was $60$; in $2013$, Arnold was $24$ and Ken was $72 = 3 \\times 24$.',
          rubric: [
            { code: 'M1', text: 'Sets up the equation $x + 60 = 3(x + 12)$ (or equivalent from part (a))' },
            { code: 'M1', text: 'Expands and collects like terms to get $2x = 24$' },
            { code: 'A1', text: 'Solves accurately to get $x = 12$' }
          ]
        }
      ]
    },
    {
      no: 5,
      title: 'Volume of a Right-Angled Trapezoidal Prism',
      marks: 4,
      stem: 'Calculate the volume of the solid trapezoidal prism shown in the diagram.',
      figures: [
        {
          src: '/papers/mat9-ibc-entrance-math-set-a/fig-2.webp',
          alt: 'Solid prism ABCDEFGH with right-angled trapezium cross-section ABCD and labelled dimensions',
          caption: 'Diagram of solid trapezoidal prism ABCDEFGH (not to scale).'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 4,
          prompt:
            'The diagram shows a solid prism of length $15\\text{ cm}$.\nThe cross section of the prism is the trapezium $ABCD$.\nAngle $DAB =$ angle $CDA = 90^\\circ$.\n$AB = 9\\text{ cm}$, $HG = 3\\text{ cm}$ and $BC = 10\\text{ cm}$.\nCalculate the volume of the prism.',
          answer: '$720\\text{ cm}^3$',
          answerNumeric: [{ name: 'V', value: 720, unit: 'cm^3' }],
          principle:
            'Mathematics Principle: The volume of a uniform prism is $V = A_{\\text{cross-section}} \\times L$, where the area of a trapezium is $A = \\frac{1}{2}(a + b)h$ and the perpendicular height $h$ is found by Pythagoras’ theorem.',
          solution:
            '1. **Identify the parallel sides of trapezium $ABCD$**:\nSince the prism has a uniform cross-section, $DC = HG = 3\\text{ cm}$, and $AB = 9\\text{ cm}$ with $DC \\parallel AB$ (both perpendicular to $AD$).\n2. **Find the perpendicular height $h = AD$**:\nDrop a perpendicular from $C$ to $AB$ meeting $AB$ at $P$. Then $APCD$ is a rectangle, so $AP = DC = 3\\text{ cm}$ and $CP = AD = h$.\nThe remaining horizontal segment is:\n$$PB = AB - AP = 9 - 3 = 6\\text{ cm}$$\nIn right-angled triangle $CPB$, with hypotenuse $BC = 10\\text{ cm}$:\n$$h = CP = \\sqrt{BC^2 - PB^2} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\text{ cm}$$\n3. **Calculate the area of trapezium $ABCD$**:\n$$A = \\frac{1}{2}(AB + DC) \\times h = \\frac{1}{2}(9 + 3) \\times 8 = 6 \\times 8 = 48\\text{ cm}^2$$\n4. **Calculate the volume of the prism** of length $L = 15\\text{ cm}$:\n$$V = A \\times L = 48 \\times 15 = 720\\text{ cm}^3$$',
          rubric: [
            { code: 'M1', text: 'Uses $PB = 9 - 3 = 6\\text{ cm}$ and Pythagoras’ theorem $h = \\sqrt{10^2 - 6^2}$' },
            { code: 'A1', text: 'Finds the perpendicular height $h = 8\\text{ cm}$' },
            { code: 'M1', text: 'Computes cross-sectional area $A = \\frac{1}{2}(9 + 3)(8) = 48\\text{ cm}^2$ and multiplies by $15\\text{ cm}$' },
            { code: 'A1', text: 'Obtains final volume $720\\text{ cm}^3$' }
          ]
        }
      ]
    }
  ]
};
