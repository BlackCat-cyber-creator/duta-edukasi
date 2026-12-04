/**
 * Structured Practice Paper: SMA IBC Entrance Test — Mathematics (2026–2027)
 * Source: 4b. Mathematics.pdf (pages 1-2, 2026-2027).
 * Original English language preserved as in the source paper.
 */
export default {
  id: 'mat9-ibc-entrance-math-2026',
  slug: 'sma-ibc-entrance-math-2026',
  subject: 'matematika',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic:
    'Linear & Perpendicular Line Equations, Algebraic Expansion, Linear Fractions, Quadratics & Simultaneous Equations',
  relatedChapterIds: [
    'smp7-bab4-bentuk-aljabar',
    'smp8-bab3-persamaan-pertidaksamaan-linear',
    'smp8-bab5-persamaan-garis-lurus',
    'smp9-bab1-spldv'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Mathematics (2026–2027)',
  totalMarks: 21,
  instructions:
    'Answer all 4 structured questions (8 parts in total, 21 marks) clearly and show full working. Printed mark allocations in square brackets are preserved for every part. Dollar amounts from the source paper are written with USD notation for mathematical clarity.',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '4b. Mathematics.pdf (pages 1-2, 2026-2027)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Equations of Parallel and Perpendicular Lines',
      marks: 6,
      stem: '$A$ is the point $(0, 4)$ and $B$ is the point $(8, 0)$.\n\nThe line $L_1$ is parallel to the $x$-axis.\n\nThe line $L_2$ passes through $A$ and $B$.',
      figures: [
        {
          src: '/papers/mat9-ibc-entrance-math-2026/fig-1.webp',
          alt: 'Cartesian coordinate axes showing a horizontal line through point A on the vertical axis and a downward-sloping line through points A and B.',
          caption: 'Coordinate diagram of the horizontal line through $A$ and the oblique line through $A$ and $B$.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'Write down the equation of $L_1$.',
          answer: '$y = 4$',
          answerNumeric: [{ name: 'c_1', value: 4, unit: '' }],
          principle:
            'Mathematics Principle: Any line parallel to the $x$-axis is a horizontal line with gradient $0$ and has an equation of the form $y = k$, where $k$ is the constant $y$-coordinate of every point on the line.',
          solution:
            'Since $L_1$ is parallel to the $x$-axis and passes through $A(0, 4)$, every point on $L_1$ has $y$-coordinate $4$. Therefore, the equation of $L_1$ is:\n$$y = 4$$',
          rubric: [{ code: 'B1', text: 'Writes the horizontal line equation $y = 4$' }]
        },
        {
          label: 'b',
          marks: 2,
          prompt: 'Find the equation of $L_2$. Give your answer in the form of $y = mx + c$.',
          answer: '$y = -\\frac{1}{2}x + 4$',
          answerNumeric: [
            { name: 'm_2', value: -0.5, unit: '' },
            { name: 'c_2', value: 4, unit: '' }
          ],
          principle:
            'Mathematics Principle: The gradient of a straight line passing through $(x_1, y_1)$ and $(x_2, y_2)$ is $m = \\frac{y_2 - y_1}{x_2 - x_1}$, and the gradient-intercept form is $y = mx + c$ where $c$ is the $y$-intercept.',
          solution:
            '1. **Calculate the gradient $m$ of $L_2$** through $A(0, 4)$ and $B(8, 0)$:\n$$m = \\frac{0 - 4}{8 - 0} = \\frac{-4}{8} = -\\frac{1}{2}$$\n2. **Identify the $y$-intercept $c$**: Because $L_2$ passes through $A(0, 4)$, we have $c = 4$.\n3. **Write the equation** in the form $y = mx + c$:\n$$y = -\\frac{1}{2}x + 4$$',
          rubric: [
            { code: 'M1', text: 'Computes the gradient $m = \\frac{0 - 4}{8 - 0} = -\\frac{1}{2}$' },
            { code: 'A1', text: 'Writes $y = -\\frac{1}{2}x + 4$ (or $y = -0.5x + 4$)' }
          ]
        },
        {
          label: 'c',
          marks: 3,
          prompt:
            '$C$ is the point $(2, 5)$. The line $L_3$ passes through $C$ and is perpendicular to $L_2$.\n\nShow that the equation of $L_3$ is $y = 2x + 1$.',
          answer: '$m_{L_3} = 2$, and substituting $C(2, 5)$ into $y - 5 = 2(x - 2)$ gives $y = 2x + 1$.',
          answerNumeric: [
            { name: 'm_3', value: 2, unit: '' },
            { name: 'c_3', value: 1, unit: '' }
          ],
          principle:
            'Mathematics Principle: Two non-vertical lines with gradients $m_1$ and $m_2$ are perpendicular if and only if $m_1 \\cdot m_2 = -1$, so $m_2 = -\\frac{1}{m_1}$.',
          solution:
            '1. **Determine the gradient of $L_3$**: Since $L_3 \\perp L_2$ and $m_{L_2} = -\\frac{1}{2}$:\n$$m_{L_3} = -\\frac{1}{m_{L_2}} = -\\frac{1}{-\\frac{1}{2}} = 2$$\n2. **Substitute $C(2, 5)$ and $m_{L_3} = 2$** into $y = mx + c$:\n$$5 = 2(2) + c \\implies c = 5 - 4 = 1$$\n3. **Conclude**:\n$$y = 2x + 1$$',
          rubric: [
            { code: 'M1', text: 'Uses $m_{L_2} \\cdot m_{L_3} = -1$ to obtain $m_{L_3} = 2$' },
            { code: 'M1', text: 'Substitutes $C(2, 5)$ and $m = 2$ into $y = mx + c$ or $y - y_1 = m(x - x_1)$' },
            { code: 'A1', text: 'Completes the algebraic steps to show $y = 2x + 1$' }
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Algebraic Expansion, Linear Fraction Equation, and Quadratic Equation',
      marks: 8,
      stem: 'Expand and simplify the algebraic expression, then solve each equation.',
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Expand and simplify $(5b^2 - 7)(2b^2 - 3)$.',
          answer: '$10b^4 - 29b^2 + 21$',
          principle:
            'Mathematics Principle: Apply the distributive law to multiply binomials, $(A + B)(C + D) = AC + AD + BC + BD$, using $b^m \\cdot b^n = b^{m+n}$ and collecting like terms.',
          solution:
            'Expand term by term:\n$$(5b^2 - 7)(2b^2 - 3) = (5b^2)(2b^2) + (5b^2)(-3) + (-7)(2b^2) + (-7)(-3)$$\n$$= 10b^4 - 15b^2 - 14b^2 + 21$$\nCombine the like $b^2$ terms:\n$$= 10b^4 - 29b^2 + 21$$',
          rubric: [
            { code: 'M1', text: 'Expands all four product terms correctly: $10b^4 - 15b^2 - 14b^2 + 21$' },
            { code: 'A1', text: 'Simplifies to $10b^4 - 29b^2 + 21$' }
          ]
        },
        {
          label: 'b',
          marks: 3,
          prompt: 'Solve: $\\frac{x}{4} + \\frac{3x}{8} - \\frac{x + 2}{12} = 6$.',
          answer: '$x = \\frac{148}{13}$ (or $11\\frac{5}{13}$)',
          answerNumeric: [{ name: 'x', value: 11.3846, unit: '' }],
          principle:
            'Mathematics Principle: Clear all denominators in a linear fractional equation by multiplying every term on both sides by the least common multiple (LCM) of the denominators, taking care to distribute any negative sign across a numerator.',
          solution:
            '1. **Multiply both sides by $\\text{LCM}(4, 8, 12) = 24$**:\n$$24\\left(\\frac{x}{4}\\right) + 24\\left(\\frac{3x}{8}\\right) - 24\\left(\\frac{x + 2}{12}\\right) = 24(6)$$\n$$6x + 9x - 2(x + 2) = 144$$\n2. **Expand and collect like terms**:\n$$15x - 2x - 4 = 144$$\n$$13x = 148$$\n3. **Solve for $x$**:\n$$x = \\frac{148}{13} = 11\\frac{5}{13}$$',
          rubric: [
            { code: 'M1', text: 'Multiplies through by common denominator $24$ (or combines fractions over $24$)' },
            { code: 'M1', text: 'Distributes $-2(x + 2)$ correctly to obtain $13x - 4 = 144$' },
            { code: 'A1', text: 'Obtains $x = \\frac{148}{13}$ (accept $11\\frac{5}{13}$)' }
          ]
        },
        {
          label: 'c',
          marks: 3,
          prompt: 'Solve: $5x^2 - 2x - 24 = 0$.',
          answer: '$x = -2$ or $x = \\frac{12}{5}$ ($2.4$)',
          answerNumeric: [
            { name: 'x_1', value: -2, unit: '' },
            { name: 'x_2', value: 2.4, unit: '' }
          ],
          principle:
            'Mathematics Principle: A quadratic equation $ax^2 + bx + c = 0$ can be solved by factoring into $(px + q)(rx + s) = 0$ (splitting the middle term using $a \\cdot c$) and applying the zero-product property.',
          solution:
            '1. **Factor the quadratic**: We need two integers whose product is $5 \\times (-24) = -120$ and whose sum is $-2$. Those integers are $-12$ and $10$:\n$$5x^2 - 12x + 10x - 24 = 0$$\n$$x(5x - 12) + 2(5x - 12) = 0$$\n$$(5x - 12)(x + 2) = 0$$\n2. **Apply the zero-product property**:\n$$5x - 12 = 0 \\implies x = \\frac{12}{5} = 2.4$$\n$$x + 2 = 0 \\implies x = -2$$',
          rubric: [
            { code: 'M1', text: 'Attempts valid factorization or applies the quadratic formula correctly' },
            { code: 'M1', text: 'Obtains correct factors $(5x - 12)(x + 2) = 0$ or discriminant $\\Delta = 484$' },
            { code: 'A1', text: 'States both roots $x = -2$ and $x = \\frac{12}{5}$ (or $2.4$)' }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Linear Word Problem on Concert Ticket Prices',
      marks: 3,
      stem: 'On Friday the cost of a concert ticket is $\\text{USD } x$. On Saturday the cost of a ticket for the same concert is $50\\%$ more than the cost on Friday.\n\nConstantine buys $5$ tickets on Friday and $4$ tickets on Saturday. Constantine pays $\\text{USD } 330$ in total.',
      parts: [
        {
          label: 'a',
          marks: 3,
          prompt: 'Work out the value of $x$.',
          answer: '$x = 30$',
          answerNumeric: [{ name: 'x', value: 30, unit: 'USD' }],
          principle:
            'Mathematics Principle: A $50\\%$ increase multiplies the original quantity by $1 + 0.50 = 1.5$. Forming and solving a linear equation from total cost $\\sum (\\text{quantity} \\times \\text{unit price})$ yields the unknown base price.',
          solution:
            '1. **Express Saturday’s ticket price** in terms of $x$:\n$$\\text{Saturday price} = x + 0.50x = 1.5x$$\n2. **Set up the total cost equation** for $5$ Friday tickets and $4$ Saturday tickets:\n$$5x + 4(1.5x) = 330$$\n$$5x + 6x = 330$$\n$$11x = 330$$\n3. **Solve for $x$**:\n$$x = \\frac{330}{11} = 30$$',
          rubric: [
            { code: 'M1', text: 'Expresses Saturday ticket cost as $1.5x$ (or $\\frac{3}{2}x$)' },
            { code: 'M1', text: 'Forms the total cost equation $5x + 4(1.5x) = 330$' },
            { code: 'A1', text: 'Solves correctly to get $x = 30$' }
          ]
        }
      ]
    },
    {
      no: 4,
      title: 'Simultaneous Linear Equations on Musical Tickets',
      marks: 4,
      stem: 'Lunardy’s school is selling tickets to a spring musical. On the first day of ticket sales the school sold $3$ senior citizen tickets and $9$ child tickets for a total of $\\text{USD } 75$.\n\nThe school took in $\\text{USD } 67$ on the second day by selling $8$ senior citizen tickets and $5$ child tickets.',
      parts: [
        {
          label: 'a',
          marks: 4,
          prompt: 'What is the total price of one senior citizen ticket and one child ticket?',
          answer: '$\\text{USD } 11$',
          answerNumeric: [{ name: 'total_price', value: 11, unit: 'USD' }],
          principle:
            'Mathematics Principle: Translate two independent total-revenue statements into a system of two linear equations in two variables ($s$ and $c$), then solve by elimination or substitution before computing the requested sum $s + c$.',
          solution:
            'Let $s$ be the price (in $\\text{USD}$) of one senior citizen ticket and $c$ be the price (in $\\text{USD}$) of one child ticket.\n\n1. **Write the system of equations**:\n$$3s + 9c = 75 \\quad \\text{(1)}$$\n$$8s + 5c = 67 \\quad \\text{(2)}$$\n2. **Simplify equation (1)** by dividing by $3$:\n$$s + 3c = 25 \\implies s = 25 - 3c$$\n3. **Substitute $s = 25 - 3c$ into equation (2)**:\n$$8(25 - 3c) + 5c = 67$$\n$$200 - 24c + 5c = 67$$\n$$-19c = -133 \\implies c = 7$$\n4. **Find $s$**:\n$$s = 25 - 3(7) = 4$$\n5. **Calculate the total price of one senior citizen ticket and one child ticket**:\n$$s + c = 4 + 7 = \\text{USD } 11$$',
          rubric: [
            { code: 'M1', text: 'Sets up both simultaneous equations: $3s + 9c = 75$ and $8s + 5c = 67$' },
            { code: 'M1', text: 'Uses valid elimination or substitution to eliminate one variable' },
            { code: 'A1', text: 'Finds individual ticket prices $s = 4$ and $c = 7$' },
            { code: 'A1', text: 'Computes the combined price $s + c = \\text{USD } 11$' }
          ]
        }
      ]
    }
  ]
};
