/**
 * Paket Soal Terstruktur: SMA IBC Entrance Test — Mathematics (Set B)
 * Source: 2. soal PMB SMA IBC set B.pdf (pages 15-16, 2020-2021).
 * Original English language preserved as in the source document.
 * 5 structured questions (15 parts); total 28 marks.
 */
export default {
  id: 'mat9-ibc-entrance-math-set-b',
  slug: 'sma-ibc-entrance-math-set-b',
  subject: 'matematika',
  grade: 9,
  track: 'cambridge-style',
  accessTier: 'free',
  topic: 'Algebraic Expansion, Linear & Quadratic Equations, Simultaneous Equations & Coordinate Geometry',
  relatedChapterIds: [
    'smp7-bab4-bentuk-aljabar',
    'smp8-bab5-persamaan-garis-lurus',
    'smp9-bab1-spldv',
    'sma10-bab6-fungsi-kuadrat'
  ],
  lang: 'en',
  langDisplay: 'EN',
  competition: 'Tes Masuk SMA IBC',
  title: 'SMA IBC Entrance Test — Mathematics (Set B)',
  totalMarks: 28,
  instructions:
    'Answer all 5 structured questions (total 28 marks). Show all working clearly in each part. Currency amounts in Question 3 are written as "USD" for unambiguous mathematical typesetting, and original pronoun variations in Question 1 are preserved as printed.',
  source: {
    org: 'SMA Kristen Immanuel Bilingual Class (SMA IBC)',
    file: '2. soal PMB SMA IBC set B.pdf (pages 15-16, 2020-2021)',
    license: 'Hak cipta pada penyelenggara; dimuat sebagai bahan latihan dan pembahasan edukatif'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Linear Equation Word Problem (Flower Distribution)',
      marks: 5,
      stem:
        'Emily buys 45 flowers from a shop.\nEmili gives the 45 flowers to his family.\nShe gives his grandmother $x$ flowers.\nShe gives his mother 8 more flowers than his grandmother.\nShe gives his cousin 6 fewer flowers than his grandmother.\nShe gives his sister twice as many flowers as he gives his cousin.',
      parts: [
        {
          label: 'a',
          marks: 2,
          prompt: 'Use this information to show that $5x - 10 = 45$.',
          answer: '$x + (x + 8) + (x - 6) + 2(x - 6) = 5x - 10 = 45$',
          principle:
            'Mathematics Principle: Translate each verbal relationship into an algebraic expression in a single variable $x$, sum all parts to equal the known total, and collect like terms.',
          solution:
            'Express the number of flowers given to each family member in terms of $x$:\n- Grandmother: $x$\n- Mother: $x + 8$\n- Cousin: $x - 6$\n- Sister: $2(x - 6) = 2x - 12$\n\nSince all $45$ flowers are distributed:\n$$x + (x + 8) + (x - 6) + 2(x - 6) = 45$$\n$$x + x + 8 + x - 6 + 2x - 12 = 45$$\n$$5x - 10 = 45$$',
          rubric: [
            {
              code: 'M1',
              text: 'Writes correct algebraic expressions for mother ($x + 8$), cousin ($x - 6$), and sister ($2(x - 6)$).'
            },
            {
              code: 'A1',
              text: 'Sums all four expressions to $45$ and simplifies accurately to $5x - 10 = 45$.'
            }
          ]
        },
        {
          label: 'b',
          marks: 2,
          prompt: 'Solve the equation $5x - 10 = 45$.',
          answer: '$x = 11$',
          answerNumeric: [{ name: 'x', value: 11, unit: '' }],
          principle:
            'Mathematics Principle: Solve a single-variable linear equation $ax + b = c$ by applying inverse arithmetic operations equally to both sides.',
          solution:
            'Add $10$ to both sides, then divide by $5$:\n$$5x - 10 = 45$$\n$$5x = 45 + 10$$\n$$5x = 55$$\n$$x = \\frac{55}{5} = 11$$',
          rubric: [
            { code: 'M1', text: 'Adds $10$ to both sides to obtain $5x = 55$.' },
            { code: 'A1', text: 'Divides by $5$ to obtain $x = 11$.' }
          ]
        },
        {
          label: 'c',
          marks: 1,
          prompt: 'Find the number of flowers that Emily gives to his cousin.',
          answer: '$5$ flowers',
          answerNumeric: [{ name: 'flowers_to_cousin', value: 5, unit: 'flowers' }],
          principle:
            'Mathematics Principle: Substitute the solved value of the variable back into the expression representing the target quantity.',
          solution:
            'Substitute $x = 11$ into the expression for the cousin:\n$$\\text{Cousin\'s flowers} = x - 6 = 11 - 6 = 5$$\nEmily gives $5$ flowers to his cousin.',
          rubric: [
            { code: 'A1', text: 'Substitutes $x = 11$ into $x - 6$ to obtain $5$ flowers.' }
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Expansion of Three Linear Binomials',
      marks: 3,
      stem: 'Expand and simplify the following form:',
      parts: [
        {
          label: 'a',
          marks: 3,
          prompt: 'Expand and simplify $(x - 3)(x + 1)(3x - 4)$.',
          answer: '$3x^3 - 10x^2 - x + 12$',
          principle:
            'Mathematics Principle: Expand a product of three binomials associatively—multiply two factors first, simplify, then distribute across the third factor and combine like terms.',
          solution:
            'First expand $(x - 3)(x + 1)$:\n$$(x - 3)(x + 1) = x^2 + x - 3x - 3 = x^2 - 2x - 3$$\nNow multiply $(x^2 - 2x - 3)$ by $(3x - 4)$:\n$$(x^2 - 2x - 3)(3x - 4) = x^2(3x - 4) - 2x(3x - 4) - 3(3x - 4)$$\n$$= 3x^3 - 4x^2 - 6x^2 + 8x - 9x + 12$$\n$$= 3x^3 - 10x^2 - x + 12$$',
          rubric: [
            { code: 'M1', text: 'Correctly expands $(x - 3)(x + 1) = x^2 - 2x - 3$.' },
            { code: 'M1', text: 'Correctly distributes $(x^2 - 2x - 3)(3x - 4)$ across all terms.' },
            { code: 'A1', text: 'Combines like terms to obtain $3x^3 - 10x^2 - x + 12$.' }
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Quadratic Equation from Rational Word Problem (Book Prices)',
      marks: 8,
      stem: 'Hanna spends USD 48 to buy books that cost USD $x$ each.',
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'Write down an expression, in terms of $x$, for the number of books Hanna buys.',
          answer: '$\\frac{48}{x}$',
          principle:
            'Mathematics Principle: The number of items purchased equals the total amount spent divided by the unit cost per item.',
          solution:
            'Dividing total expenditure (USD 48) by the price per book (USD $x$):\n$$\\text{Number of books Hanna buys} = \\frac{48}{x}$$',
          rubric: [
            { code: 'A1', text: 'Writes the correct expression $\\frac{48}{x}$.' }
          ]
        },
        {
          label: 'b',
          marks: 3,
          prompt:
            'Yoga spends USD 60 to buy books that cost USD $(x + 2)$ each.\nHanna buys 4 more books than Yoga.\nShow that $x^2 + 5x - 24 = 0$.',
          answer: '$\\frac{48}{x} - \\frac{60}{x + 2} = 4 \\implies x^2 + 5x - 24 = 0$',
          principle:
            'Mathematics Principle: Form an equation relating rational expressions, clear denominators by multiplying through by the lowest common denominator $x(x + 2)$, and simplify to standard quadratic form $ax^2 + bx + c = 0$.',
          solution:
            'The number of books Yoga buys is $\\frac{60}{x + 2}$. Since Hanna buys $4$ more books than Yoga:\n$$\\frac{48}{x} - \\frac{60}{x + 2} = 4$$\nMultiply every term by $x(x + 2)$ (noting $x > 0$):\n$$48(x + 2) - 60x = 4x(x + 2)$$\n$$48x + 96 - 60x = 4x^2 + 8x$$\n$$-12x + 96 = 4x^2 + 8x$$\nRearrange all terms to one side:\n$$4x^2 + 20x - 96 = 0$$\nDivide through by $4$:\n$$x^2 + 5x - 24 = 0$$',
          rubric: [
            {
              code: 'M1',
              text: 'Forms $\\frac{60}{x + 2}$ for Yoga and writes $\\frac{48}{x} - \\frac{60}{x + 2} = 4$ (or equivalent).'
            },
            {
              code: 'M1',
              text: 'Clears denominators via $x(x + 2)$ and expands brackets to obtain $4x^2 + 20x - 96 = 0$.'
            },
            { code: 'A1', text: 'Divides by $4$ to show $x^2 + 5x - 24 = 0$.' }
          ]
        },
        {
          label: 'c',
          marks: 3,
          prompt: 'Solve $x^2 + 5x - 24 = 0$.',
          answer: '$x = 3$ or $x = -8$',
          answerNumeric: [
            { name: 'x_positive', value: 3, unit: '' },
            { name: 'x_negative', value: -8, unit: '' }
          ],
          principle:
            'Mathematics Principle: Solve a quadratic equation $x^2 + bx + c = 0$ by factoring into $(x + p)(x + q) = 0$ with $p + q = b$ and $pq = c$, then applying the zero-product property.',
          solution:
            'Find two numbers whose product is $-24$ and whose sum is $+5$: these are $+8$ and $-3$.\n$$x^2 + 5x - 24 = 0$$\n$$(x + 8)(x - 3) = 0$$\nSetting each factor to zero:\n$$x + 8 = 0 \\implies x = -8 \\quad \\text{or} \\quad x - 3 = 0 \\implies x = 3$$',
          rubric: [
            {
              code: 'M1',
              text: 'Factors correctly as $(x + 8)(x - 3) = 0$ (or applies the quadratic formula correctly).'
            },
            { code: 'A1', text: 'Finds the root $x = 3$.' },
            { code: 'A1', text: 'Finds the root $x = -8$.' }
          ]
        },
        {
          label: 'd',
          marks: 1,
          prompt: 'Find the number of books Hanna buys.',
          answer: '$16$ books',
          answerNumeric: [{ name: 'books_hanna', value: 16, unit: 'books' }],
          principle:
            'Mathematics Principle: Discard extraneous negative roots in a price/quantity context, then substitute the valid positive root into the quantity expression.',
          solution:
            'Since the price $x$ of a book must be positive ($x > 0$), discard $x = -8$ and take $x = 3$:\n$$\\text{Number of books Hanna buys} = \\frac{48}{3} = 16$$',
          rubric: [
            { code: 'A1', text: 'Uses $x = 3$ in $\\frac{48}{x}$ to obtain $16$ books.' }
          ]
        }
      ]
    },
    {
      no: 4,
      title: 'Simultaneous Linear Equations (SPLDV)',
      marks: 3,
      stem: 'Solve the simultaneous equations:',
      parts: [
        {
          label: 'a',
          marks: 3,
          prompt: 'Solve the system of simultaneous equations:\n\n- $6x + 2y = 26$\n- $4x - y = 22$',
          answer: '$x = 5$, $y = -2$',
          answerNumeric: [
            { name: 'x', value: 5, unit: '' },
            { name: 'y', value: -2, unit: '' }
          ],
          principle:
            'Mathematics Principle: Solve a two-variable linear system by elimination—scale one equation so a variable has opposite coefficients, add the equations to eliminate that variable, and back-substitute.',
          solution:
            'Label the equations:\n$$(1) \\quad 6x + 2y = 26$$\n$$(2) \\quad 4x - y = 22$$\nMultiply equation $(2)$ by $2$:\n$$(2\') \\quad 8x - 2y = 44$$\nAdd equation $(1)$ and equation $(2\')$ to eliminate $y$:\n$$(6x + 2y) + (8x - 2y) = 26 + 44$$\n$$14x = 70 \\implies x = \\frac{70}{14} = 5$$\nSubstitute $x = 5$ into equation $(2)$:\n$$4(5) - y = 22 \\implies 20 - y = 22 \\implies y = -2$$\nCheck in $(1)$: $6(5) + 2(-2) = 30 - 4 = 26$. Thus $x = 5$ and $y = -2$.',
          rubric: [
            {
              code: 'M1',
              text: 'Eliminates one variable correctly (e.g., doubles $4x - y = 22$ to $8x - 2y = 44$ and adds to $6x + 2y = 26$).'
            },
            { code: 'A1', text: 'Finds $x = 5$.' },
            { code: 'A1', text: 'Substitutes back to find $y = -2$.' }
          ]
        }
      ]
    },
    {
      no: 5,
      title: 'Coordinate Geometry, Parallelogram Area, Gradient & Line Equation',
      marks: 9,
      stem: 'The diagram shows a point $P$, a shape $S$ and lines $A$ and $B$ on a $1\\ \\text{cm}^2$ grid.',
      figures: [
        {
          src: '/papers/mat9-ibc-entrance-math-set-b/fig-1.webp',
          alt: 'Coordinate grid showing point P, shaded shape S, and parallel lines A and B',
          caption: 'Coordinate diagram showing point P, shaded shape S, and lines A and B on a square grid.'
        }
      ],
      parts: [
        {
          label: 'a',
          marks: 1,
          prompt: 'Line $A$ is parallel to line $B$. Explain what parallel means.',
          answer:
            'Parallel lines are straight lines in the same plane that never intersect (meet), remain a constant perpendicular distance apart, and have the same gradient.',
          principle:
            'Mathematics Principle: Two lines in a plane are parallel if and only if they have equal gradients ($m_A = m_B$), maintaining constant separation and never intersecting.',
          solution:
            'Parallel means that the two straight lines lie in the same plane, maintain the same perpendicular distance apart (same gradient/slope), and will never meet or intersect even if extended indefinitely.',
          rubric: [
            {
              code: 'B1',
              text: 'States that parallel lines never meet/intersect (or remain a constant distance apart / have the same gradient).'
            }
          ]
        },
        {
          label: 'b',
          marks: 1,
          prompt: 'Write down the coordinate of point $P$.',
          answer: '$(5, 8)$',
          answerNumeric: [
            { name: 'x_P', value: 5, unit: '' },
            { name: 'y_P', value: 8, unit: '' }
          ],
          principle:
            'Mathematics Principle: A Cartesian coordinate $(x, y)$ records the horizontal coordinate $x$ first, followed by the vertical coordinate $y$.',
          solution:
            'On the grid, point $P$ lies at $x = 5$ along the horizontal axis and $y = 8$ along the vertical axis. Hence the coordinate of $P$ is $(5, 8)$.',
          rubric: [
            { code: 'A1', text: 'States the coordinate of $P$ as $(5, 8)$.' }
          ]
        },
        {
          label: 'c(i)',
          marks: 1,
          prompt: 'Write down the mathematical name for shape $S$.',
          answer: 'Parallelogram',
          principle:
            'Mathematics Principle: A four-sided polygon (quadrilateral) whose opposite sides are both pairs of parallel segments is a parallelogram.',
          solution:
            'The left and right edges of shape $S$ are vertical grid lines ($x = 2$ and $x = 5$), so they are parallel. The top and bottom edges lie on lines $A$ and $B$, which are also parallel. With two pairs of parallel opposite sides, shape $S$ is a **parallelogram**.',
          rubric: [
            { code: 'B1', text: 'Correctly names shape $S$ as a parallelogram.' }
          ]
        },
        {
          label: 'c(ii)',
          marks: 2,
          prompt: 'Work out the area of shape $S$.',
          answer: '$15\\ \\text{cm}^2$',
          answerNumeric: [{ name: 'area_S', value: 15, unit: 'cm^2' }],
          principle:
            'Mathematics Principle: The area of a parallelogram is $\\text{Area} = b \\times h$, where $b$ is a chosen base side length and $h$ is the perpendicular distance to the opposite parallel side.',
          solution:
            'Use the vertical side at $x = 5$ as the base $b$. From line $B$ at $(5, 3)$ to point $P(5, 8)$ on line $A$:\n$$b = 8 - 3 = 5\\ \\text{cm}$$\nThe perpendicular distance (horizontal width) between the parallel vertical sides $x = 2$ and $x = 5$ is:\n$$h = 5 - 2 = 3\\ \\text{cm}$$\nTherefore:\n$$\\text{Area of } S = b \\times h = 5 \\times 3 = 15\\ \\text{cm}^2$$',
          rubric: [
            {
              code: 'M1',
              text: 'Identifies vertical base $b = 5\\ \\text{cm}$ and perpendicular height $h = 3\\ \\text{cm}$ and computes $5 \\times 3$.'
            },
            { code: 'A1', text: 'Obtains $15\\ \\text{cm}^2$.' }
          ]
        },
        {
          label: 'd(i)',
          marks: 2,
          prompt: 'Find the gradient of line $A$.',
          answer: '$\\frac{2}{5}$ (or $0.4$)',
          answerNumeric: [{ name: 'gradient_A', value: 0.4, unit: '' }],
          principle:
            'Mathematics Principle: The gradient $m$ of a straight line joining $(x_1, y_1)$ and $(x_2, y_2)$ is the vertical rise divided by the horizontal run: $m = \\frac{y_2 - y_1}{x_2 - x_1}$.',
          solution:
            'Choose two exact grid intersections on line $A$: $(0, 6)$ and $P(5, 8)$.\n$$m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{8 - 6}{5 - 0} = \\frac{2}{5} = 0.4$$',
          rubric: [
            {
              code: 'M1',
              text: 'Uses two points on line $A$, such as $(0, 6)$ and $(5, 8)$, in $m = \\frac{y_2 - y_1}{x_2 - x_1}$.'
            },
            { code: 'A1', text: 'Obtains gradient $\\frac{2}{5}$ (or $0.4$).' }
          ]
        },
        {
          label: 'd(ii)',
          marks: 2,
          prompt: 'Write down the equation of line $A$.',
          answer: '$y = \\frac{2}{5}x + 6$ (or $y = 0.4x + 6$)',
          principle:
            'Mathematics Principle: A straight line with gradient $m$ and $y$-intercept $c$ has equation $y = mx + c$.',
          solution:
            'From the diagram, line $A$ crosses the $y$-axis at $(0, 6)$, giving $y$-intercept $c = 6$.\nCombining $m = \\frac{2}{5}$ (or $0.4$) with $c = 6$ gives:\n$$y = \\frac{2}{5}x + 6 \\quad (\\text{or } y = 0.4x + 6)$$',
          rubric: [
            { code: 'B1', text: 'Identifies the $y$-intercept $c = 6$ from $(0, 6)$.' },
            { code: 'A1', text: 'Writes the full equation $y = \\frac{2}{5}x + 6$ (or $y = 0.4x + 6$).' }
          ]
        }
      ]
    }
  ]
};
