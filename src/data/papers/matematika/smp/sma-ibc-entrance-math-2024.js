/**
 * Structured Practice Paper: SMA IBC Entrance Test — Mathematics (2024–2025)
 * Source: 4a. Mathematics.pdf (pages 1-2, 2024-2025), SMA Kristen Immanuel Bilingual Class (SMA IBC).
 * Original English wording preserved.
 */
export default {
  id: 'mat9-ibc-entrance-math-2024',
  slug: 'sma-ibc-entrance-math-2024',
  subject: 'matematika',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Coordinate Geometry, Factorisation, Rational & Quadratic Equations, Angles & Simultaneous Equations',
  relatedChapterIds: [
    'smp7-bab4-bentuk-aljabar',
    'smp8-bab5-persamaan-garis-lurus',
    'smp9-bab1-spldv',
    'sma10-bab6-fungsi-kuadrat'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Mathematics (2024–2025)',
  totalMarks: 22,
  instructions:
    'Answer all 4 structured questions (8 sub-parts, 22 marks total) clearly with complete working. All printed mark allocations ([2], [3], [4]) are preserved directly from the test paper.',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '4a. Mathematics.pdf (pages 1-2, 2024-2025)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Square Coordinates, Plotting, Gradient, and Line Equation',
      marks: 7,
      stem: 'In the square $ABCD$, point $A$ has coordinates $(-2, 1)$ and $D$ has coordinates $(1, 1)$. Point $B$ has coordinates $(-2, b)$, where $b$ is a positive integer.',
      parts: [
        {
          label: 'a',
          marks: 3,
          prompt: 'Find the coordinates of $B$ and $C$, and plot all points on the Cartesian plane below.',
          figures: [
            {
              src: '/papers/mat9-ibc-entrance-math-2024/fig-1.webp',
              alt: 'Cartesian coordinate grid with horizontal x-axis and vertical y-axis showing unit grid lines across all four quadrants',
              caption: 'Coordinate plane grid for plotting vertices A, B, C, and D of square ABCD'
            }
          ],
          answer: '$B(-2, 4)$ and $C(1, 4)$, plotted together with $A(-2, 1)$ and $D(1, 1)$ on the Cartesian grid.',
          answerNumeric: [
            { name: 'B_x', value: -2, unit: '' },
            { name: 'B_y', value: 4, unit: '' },
            { name: 'C_x', value: 1, unit: '' },
            { name: 'C_y', value: 4, unit: '' }
          ],
          principle:
            'Mathematics Principle: In a square, all four sides have equal length and adjacent sides are perpendicular. Horizontal segments share the same $y$-coordinate, while vertical segments share the same $x$-coordinate.',
          solution:
            '1. **Find the side length of square $ABCD$:**\nPoints $A(-2, 1)$ and $D(1, 1)$ lie on the horizontal line $y = 1$, so the side length is:\n$$AD = 1 - (-2) = 3.$$\n\n2. **Find the coordinates of $B(-2, b)$:**\nSince $AB$ is perpendicular to $AD$ (vertical along $x = -2$) and $AB = AD = 3$:\n$$|b - 1| = 3 \\implies b = 1 + 3 = 4 \\quad \\text{or} \\quad b = 1 - 3 = -2.$$\nBecause $b$ is a positive integer, $b = 4$, giving **$B(-2, 4)$**.\n\n3. **Find the coordinates of $C$:**\nFor $ABCD$ to form a square, $BC$ is horizontal along $y = 4$ and $CD$ is vertical along $x = 1$, so **$C(1, 4)$**.\n\n4. **Plot on the Cartesian grid:**\nMark and label the four vertices $A(-2, 1)$, $B(-2, 4)$, $C(1, 4)$, and $D(1, 1)$, and join $A \\to B \\to C \\to D \\to A$ to show square $ABCD$.',
          rubric: [
            { code: 'B1', text: 'Finds side length $3$ and $b = 4$, giving $B(-2, 4)$' },
            { code: 'B1', text: 'Correctly states $C(1, 4)$' },
            { code: 'B1', text: 'Plots all four points $A(-2, 1)$, $B(-2, 4)$, $C(1, 4)$, and $D(1, 1)$ accurately on the grid' }
          ]
        },
        {
          label: 'b(i)',
          marks: 2,
          prompt: 'Find the gradient of $AC$.',
          answer: '$1$',
          answerNumeric: [{ name: 'm_{AC}', value: 1, unit: '' }],
          principle:
            'Mathematics Principle: The gradient $m$ of a line segment passing through $(x_1, y_1)$ and $(x_2, y_2)$ is $m = \\frac{y_2 - y_1}{x_2 - x_1}$.',
          solution:
            'Using $A(-2, 1)$ and $C(1, 4)$:\n$$m_{AC} = \\frac{4 - 1}{1 - (-2)} = \\frac{3}{3} = 1.$$',
          rubric: [
            { code: 'M1', text: 'Substitutes $A(-2, 1)$ and $C(1, 4)$ into $\\frac{y_2 - y_1}{x_2 - x_1}$' },
            { code: 'A1', text: 'Obtains gradient $m_{AC} = 1$' }
          ]
        },
        {
          label: 'b(ii)',
          marks: 2,
          prompt: 'Find the equation for the line $AC$.',
          answer: '$y = x + 3$',
          principle:
            'Mathematics Principle: A straight line with gradient $m$ passing through $(x_1, y_1)$ satisfies $y - y_1 = m(x - x_1)$, which rearranges to $y = mx + c$.',
          solution:
            'Using gradient $m = 1$ and point $A(-2, 1)$:\n$$y - 1 = 1(x - (-2))$$\n$$y - 1 = x + 2$$\n$$y = x + 3.$$\nChecking with $C(1, 4)$: $1 + 3 = 4$, which confirms the equation.',
          rubric: [
            { code: 'M1', text: 'Substitutes $m = 1$ and point $A(-2, 1)$ or $C(1, 4)$ into $y - y_1 = m(x - x_1)$ or $y = mx + c$' },
            { code: 'A1', text: 'States $y = x + 3$ (or equivalent simplified form $x - y + 3 = 0$)' }
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Factorisation, Rational Equation, and Quadratic Equation',
      marks: 8,
      stem: 'Factorise the algebraic expression and solve the following equations.',
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Factorise fully: $2a + bc - 2c - ab$',
          answer: '$(2 - b)(a - c)$ (or $(b - 2)(c - a)$)',
          principle:
            'Mathematics Principle: Factorisation by grouping pairs terms sharing common factors so that a common binomial factor can be factored out.',
          solution:
            'Group terms with common numerical and variable factors:\n$$2a + bc - 2c - ab = (2a - 2c) + (bc - ab)$$\n$$= 2(a - c) - b(a - c)$$\n$$= (2 - b)(a - c).$$',
          rubric: [
            { code: 'M1', text: 'Groups pairs cleanly to expose a common factor, e.g. $2(a - c) - b(a - c)$ or $a(2 - b) - c(2 - b)$' },
            { code: 'A1', text: 'Completes factorisation to $(2 - b)(a - c)$ (or $(b - 2)(c - a)$)' }
          ]
        },
        {
          label: 'b',
          marks: 3,
          prompt: 'Solve: $\\frac{x - 1}{x + 1} - \\frac{6}{x - 1} = 1$.',
          answer: '$x = -\\frac{1}{2}$',
          answerNumeric: [{ name: 'x', value: -0.5, unit: '' }],
          principle:
            'Mathematics Principle: Multiply every term in a rational equation by the least common denominator to obtain a polynomial equation, and verify that solutions do not make any denominator zero.',
          solution:
            'Note the domain restrictions $x \\neq -1$ and $x \\neq 1$. Multiply both sides by $(x + 1)(x - 1)$:\n$$(x - 1)^2 - 6(x + 1) = (x + 1)(x - 1)$$\nExpand both sides:\n$$(x^2 - 2x + 1) - (6x + 6) = x^2 - 1$$\n$$x^2 - 8x - 5 = x^2 - 1$$\nSubtract $x^2$ from both sides:\n$$-8x - 5 = -1 \\implies -8x = 4 \\implies x = -\\frac{1}{2}.$$\nCheck: $x = -\\frac{1}{2}$ satisfies $x \\neq \\pm 1$, and $\\frac{-\\frac{1}{2} - 1}{-\\frac{1}{2} + 1} - \\frac{6}{-\\frac{1}{2} - 1} = -3 - (-4) = 1$.',
          rubric: [
            { code: 'M1', text: 'Multiplies through by $(x + 1)(x - 1)$ to obtain $(x - 1)^2 - 6(x + 1) = (x + 1)(x - 1)$' },
            { code: 'M1', text: 'Expands and cancels $x^2$ to reach $-8x - 5 = -1$ (or $-8x = 4$)' },
            { code: 'A1', text: 'Solves correctly for $x = -\\frac{1}{2}$' }
          ]
        },
        {
          label: 'c',
          marks: 3,
          prompt: 'Solve: $4x^2 - 7x - 2 = 0$',
          answer: '$x = -\\frac{1}{4}$ or $x = 2$',
          answerNumeric: [
            { name: 'x_1', value: -0.25, unit: '' },
            { name: 'x_2', value: 2, unit: '' }
          ],
          principle:
            'Mathematics Principle: A quadratic equation $ax^2 + bx + c = 0$ can be solved by splitting the middle term to factorise into linear factors and applying the zero-product property.',
          solution:
            'Split the middle term using factors of $4 \\times (-2) = -8$ that sum to $-7$ (namely $-8$ and $+1$):\n$$4x^2 - 8x + x - 2 = 0$$\n$$4x(x - 2) + 1(x - 2) = 0$$\n$$(4x + 1)(x - 2) = 0$$\nSet each factor to zero:\n$$4x + 1 = 0 \\implies x = -\\frac{1}{4} \\quad \\text{or} \\quad x - 2 = 0 \\implies x = 2.$$',
          rubric: [
            { code: 'M1', text: 'Applies valid factorisation by splitting the middle term or uses the quadratic formula' },
            { code: 'A1', text: 'Obtains $(4x + 1)(x - 2) = 0$' },
            { code: 'A1', text: 'States both solutions $x = -\\frac{1}{4}$ and $x = 2$' }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Angles on a Straight Line',
      marks: 3,
      stem: '$AB$ is a straight line, and angles on a straight line add to $180^\\circ$.',
      figures: [
        {
          src: '/papers/mat9-ibc-entrance-math-2024/fig-2.webp',
          alt: 'Straight line AB with two rays meeting at a vertex on the line, dividing the straight angle into three adjacent angles',
          caption: 'Three adjacent angles formed along straight line AB'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 3,
          prompt: 'Find the value for $x$.',
          answer: '$x = 20$',
          answerNumeric: [{ name: 'x', value: 20, unit: '' }],
          principle:
            'Mathematics Principle: Adjacent angles lying on a straight line are supplementary and sum to $180^\\circ$.',
          solution:
            'From the diagram, the three adjacent angles along straight line $AB$ are $x$, $4x$, and $(3x + 20)$ (in degrees), so their sum equals $180$:\n$$x + 4x + (3x + 20) = 180$$\n$$8x + 20 = 180$$\n$$8x = 160$$\n$$x = 20.$$',
          rubric: [
            { code: 'M1', text: 'Sets up the straight-line angle sum $x + 4x + (3x + 20) = 180$' },
            { code: 'M1', text: 'Simplifies to $8x = 160$' },
            { code: 'A1', text: 'Finds $x = 20$' }
          ]
        }
      ]
    },
    {
      no: 4,
      title: 'Simultaneous Linear Equations — Candy Store Word Problem',
      marks: 4,
      stem: 'Fustin and Phoe were each given $8$ dollars to spend at a candy store. Fustin bought $2$ chocolate bars and $5$ lolly bags, while Phoe bought $4$ chocolate bars and $2$ lolly bags. Neither child had any money left over.',
      parts: [
        {
          label: 'a',
          marks: 4,
          prompt: 'Find the cost of a chocolate bar.',
          answer: '$1.50$ dollars (or $\\frac{3}{2}$ dollars)',
          answerNumeric: [{ name: 'cost of a chocolate bar', value: 1.5, unit: 'dollars' }],
          principle:
            'Mathematics Principle: Two-unknown purchasing scenarios can be expressed as a pair of simultaneous linear equations and solved via elimination or substitution.',
          solution:
            'Let $c$ be the cost of one chocolate bar and $l$ be the cost of one lolly bag, in dollars.\n\nFrom the given purchases:\n- Fustin: $2c + 5l = 8$  (Equation 1)\n- Phoe: $4c + 2l = 8$  (Equation 2)\n\nDivide Equation 2 by $2$:\n$$2c + l = 4 \\implies l = 4 - 2c.$$\nSubstitute $l = 4 - 2c$ into Equation 1:\n$$2c + 5(4 - 2c) = 8$$\n$$2c + 20 - 10c = 8$$\n$$-8c = -12$$\n$$c = \\frac{12}{8} = \\frac{3}{2} = 1.50.$$\nCheck: $l = 4 - 2(1.50) = 1.00$; Fustin spends $2(1.50) + 5(1.00) = 8$ dollars and Phoe spends $4(1.50) + 2(1.00) = 8$ dollars.\n\nTherefore, the cost of a chocolate bar is **$1.50$ dollars**.',
          rubric: [
            { code: 'M1', text: 'Forms both simultaneous equations $2c + 5l = 8$ and $4c + 2l = 8$' },
            { code: 'M1', text: 'Eliminates $l$ (or $c$) using substitution or multiplication/subtraction' },
            { code: 'M1', text: 'Simplifies correctly to $-8c = -12$ (or $16c = 24$)' },
            { code: 'A1', text: 'Obtains $1.50$ dollars (or $\\frac{3}{2}$ dollars)' }
          ]
        }
      ]
    }
  ]
};
