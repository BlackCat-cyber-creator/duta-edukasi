/**
 * Paket Soal Terstruktur: IPhO 2019 Theory Examination
 * Source: official IPhO 2019 theory questions and solutions (content-inbox/official/ipho).
 * All three problems (Th1-Th3) and all 32 sub-parts are included, in the original order and
 * with the original sub-part labels. Figures are replaced by complete verbal descriptions or
 * by the numerical data read from them; drawing tasks are converted to labelled descriptions.
 * Marks are the literal official IPhO point allocation, including decimal values
 * such as 0.5, 1.9 and 2.5; the paper totals the official 30 points.
 */
const r = (code, text) => ({ code, text });

export default {
  id: 'ipho-2019-theory',
  slug: 'ipho-2019-theory',
  subject: 'olimpiade-fis',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  competition: 'IPhO',
  year: 2019,
  lang: 'en',
  langDisplay: 'EN',
  title: 'IPhO 2019 Theory Examination',
  topic:
    'IPhO 2019 theory: mekanika pegas zero-length dan slinky yang jatuh bebas (usaha-energi dan momentum), magnetron oven mikrogelombang serta pemanasan dielektrik air, dan mesin termoakustik pada tabung tertutup (termodinamika dan gelombang bunyi).',
  totalMarks: 30,
  instructions: `This paper reproduces all three problems of the official IPhO 2019 Theory Examination (Th1, Th2, Th3) and all 32 sub-parts, in the original order and with the original labels (A.1, A.2, ..., B.7). The official point allocation printed beside every part is preserved literally, including decimal values such as 0.5 and 1.9; the paper totals the official 30 points (10 points per problem). No part was skipped and no part has an inferred score.

The original figures are not reproduced, but no part depends on an unavailable image. Figure 1 of Th1 is described in the stem. The resonator of Figure 1 of Th2 is described in words and its printed dimensions (d = 1 mm, l = 6 mm, R = 7 mm, h = 17.5 mm) are given in the text. Figures 2 and 3 of Th2 (field-line maps with labelled electrons) are replaced by the explicit local field components and electron azimuths read from those figures, and Figure 4 is replaced by the stated spoke position and the four-fold symmetry; drawing tasks in Th2 A.2 and A.6 are answered by a complete description of the required diagram. Figures 1-3 of Th3 are simple sketches of the tube, the three labelled points A, B, C and the plate stack, all described in the stems and prompts.

Solutions follow the official IPhO solutions; numerical values are quoted to the precision used there. Use $g = 9.80\\ \\text{m s}^{-2}$ for Th1 B.1. Throughout, $\\alpha = kL_0/(Mg)$, $k = 2\\pi/\\lambda$ and $\\omega = 2\\pi f$.`,
  source: {
    org: 'IPhO (International Physics Olympiad)',
    file: 'IPhO 2019 Theory Problems and Solutions',
    license: 'Official IPhO paper',
    url: 'https://www.ipho-new.org/documentations/'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Th1 - Zero-length springs and slinky coils',
      marks: 10,
      stem: `A zero effective length spring (ZLS) is a spring for which the force is proportional to the spring's length,
$$F = kL \\quad \\text{for } L > L_0,$$
where $L_0$ is the minimal length of the spring as well as its unstretched length. Figure 1 of the original paper plots the force $F$ against the spring length $L$ for a ZLS: the graph is the horizontal line $F = 0$ for $0 < L < L_0$ and the straight line $F = kL$ for $L > L_0$, with a jump of size $kL_0$ at $L = L_0$; the slope of the line is the spring constant $k$.

A ZLS is useful in seismography and allows very accurate measurement of changes in the gravitational acceleration $g$. Here we consider a homogeneous ZLS whose weight $Mg$ exceeds $kL_0$. We define the dimensionless ratio
$$\\alpha = \\frac{kL_0}{Mg} < 1$$
to characterize the relative softness of the spring. The toy known as "slinky" may be (but is not necessarily) such a ZLS.

The question has three parts: Part A: Statics (3.0 points), Part B: Dynamics (5.5 points) and Part C: Energetics (1.5 points).

**Part B model.** Experiments show that when the spring is hung at rest and then released, it gradually contracts from the top while the lower part remains stationary (Figure 2 of the original paper shows a sequence of photographs of a freely falling slinky and a sketch marking the moving part I and the stationary part II). As time advances, the contracting part moves as a solid chunk and accumulates additional turns of the spring, while the stationary part becomes shorter. Every point on the spring begins to move only when the moving part reaches it. The bottom end of the spring starts moving only when the spring is fully collapsed and has reached its unstretched length $L_0$. After that, the contracted spring continues falling straight downwards, without tumbling, as a rigid body under the influence of gravity.

In the remaining parts of the question, base your solution on this described model. You may neglect air resistance, but you are not allowed to neglect $L_0$.`,
      parts: [
        {
          label: 'A.1',
          marks: 0.5,
          prompt:
            'Consider a segment of length $\\Delta\\ell$ of the unstretched ZLS spring which is then stretched by a force $F$, under weightless conditions. What is the length $\\Delta y$ of this segment as a function of $F$, $\\Delta\\ell$ and the parameters of the spring?',
          answer:
            '$\\Delta y = \\max\\left\\{\\dfrac{F}{kL_0},\\,1\\right\\}\\Delta\\ell$; equivalently $\\Delta y = \\dfrac{F}{kL_0}\\Delta\\ell$ for $F > kL_0$ and $\\Delta y = \\Delta\\ell$ otherwise. The segment behaves as a ZLS with spring constant $k^{*} = kL_0/\\Delta\\ell$.',
          principle:
            'A ZLS stretches uniformly: every piece of the unstretched spring is scaled by the same factor $L/L_0$, so the effective spring constant of a piece is inversely proportional to its unstretched length.',
          solution: `A segment of unstretched length $\\Delta\\ell$ contains the same fraction of the spring, so when the whole spring goes from $L_0$ to $L$ every segment is scaled by the same factor:
$$\\frac{\\Delta y}{\\Delta\\ell} = \\frac{L}{L_0}.$$
The force-length relation of a ZLS is $F = kL$ for $L > L_0$ and $F = 0$ while the coils still touch, hence $L = \\max\\{F/k,\\,L_0\\}$ and
$$\\Delta y = \\max\\left\\{\\frac{F}{kL_0},\\,1\\right\\}\\Delta\\ell.$$
For $F > kL_0$ the segment therefore behaves as a ZLS with spring constant $k^{*} = kL_0/\\Delta\\ell$.`,
          rubric: [
            r('B0.1', 'Uses uniform stretching, $\\Delta y/\\Delta\\ell = L/L_0$, or equivalently that the segment obeys the same ZLS law as the whole spring.'),
            r('M0.2', 'Substitutes $L = \\max\\{F/k, L_0\\}$ (or $F = kL_0\\Delta y/\\Delta\\ell$) to express the segment length in terms of the applied force.'),
            r('A0.2', 'Obtains $\\Delta y = \\max\\{F/(kL_0), 1\\}\\Delta\\ell$ and identifies $k^{*} = kL_0/\\Delta\\ell$.')
          ]
        },
        {
          label: 'A.2',
          marks: 0.5,
          prompt:
            'For a segment of length $\\Delta\\ell$, calculate the work $\\Delta W$ required to stretch it from its original length $\\Delta\\ell$ to a length $\\Delta y$.',
          answer:
            '$\\Delta W = \\dfrac{kL_0}{2\\Delta\\ell}\\left(\\Delta y^{2} - \\Delta\\ell^{2}\\right)$.',
          principle:
            'The work done by an external force that stretches a spring quasi-statically is the integral of the spring force over the extension.',
          solution: `From A.1 the segment behaves as a ZLS with constant $k^{*} = kL_0/\\Delta\\ell$, so the force needed to hold it at length $x$ is
$$F(x) = k^{*}x = \\frac{kL_0}{\\Delta\\ell}x .$$
Hence
$$\\Delta W = \\int_{\\Delta\\ell}^{\\Delta y}F(x)\\,dx = \\frac{kL_0}{\\Delta\\ell}\\cdot\\frac{x^{2}}{2}\\Bigg|_{\\Delta\\ell}^{\\Delta y} = \\frac{kL_0}{2\\Delta\\ell}\\left(\\Delta y^{2} - \\Delta\\ell^{2}\\right).$$`,
          rubric: [
            r('B0.1', 'Writes the force law of the segment, $F(x) = kL_0x/\\Delta\\ell$.'),
            r('M0.2', 'Sets up and evaluates the integral $\\int_{\\Delta\\ell}^{\\Delta y}F(x)\\,dx$.'),
            r('A0.2', 'Obtains $\\Delta W = \\frac{kL_0}{2\\Delta\\ell}(\\Delta y^{2} - \\Delta\\ell^{2})$.')
          ]
        },
        {
          label: 'A.3',
          marks: 2,
          prompt: `Throughout this question, a point on the spring is denoted by its distance $0 \\le \\ell \\le L_0$ from the bottom of the spring when it is unstretched. In particular, for every point on the spring, $\\ell$ remains unchanged as the spring stretches.

Suppose that we hang the spring by its top end, so that it stretches under its own weight. What is the total length $H$ of the suspended spring in equilibrium? Express your answer in terms of $L_0$ and $\\alpha$.`,
          answer:
            '$H = \\dfrac{L_0}{2}\\left(\\alpha + \\dfrac{1}{\\alpha}\\right)$.',
          principle:
            'Each point of the hanging spring supports the weight of the material below it; the bottom section remains collapsed until that weight reaches the threshold $kL_0$, and above it the local stretch is proportional to the local tension.',
          solution: `At every point of the statically hanging spring the weight of the mass below is balanced by the tension from above. At the bottom there is a section of unstretched length $\\ell_0$ whose turns are still touching, because their weight is insufficient to exceed the threshold force $kL_0$ that pulls them apart:
$$\\frac{\\ell_0}{L_0}Mg = kL_0 \\quad\\Longrightarrow\\quad \\ell_0 = \\frac{kL_0^{2}}{Mg} = \\alpha L_0 .$$
For $\\ell > \\ell_0$, a segment of the unstretched spring between $\\ell$ and $\\ell + d\\ell$ feels the weight $\\frac{\\ell}{L_0}Mg$ from beneath, so its length changes from $d\\ell$ to
$$dy = \\frac{F}{kL_0}\\,d\\ell = \\frac{\\ell}{\\alpha L_0}\\,d\\ell .$$
Adding the collapsed part and integrating over the stretched region,
$$H = \\ell_0 + \\int_{\\ell_0}^{L_0}\\frac{\\ell}{\\alpha L_0}\\,d\\ell = \\alpha L_0 + \\frac{L_0^{2} - \\alpha^{2}L_0^{2}}{2\\alpha L_0} = \\frac{L_0}{2}\\left(\\alpha + \\frac{1}{\\alpha}\\right).$$`,
          rubric: [
            r('B0.2', 'Shows that the bottom section of unstretched length $\\ell_0$ stays collapsed and obtains $\\ell_0 = kL_0^{2}/(Mg) = \\alpha L_0$ from the threshold condition $\\frac{\\ell_0}{L_0}Mg = kL_0$.'),
            r('M0.6', 'Relates the local tension at coordinate $\\ell$ to the weight below it, $F = \\ell Mg/L_0$, and writes the local stretch $dy = (\\ell/\\alpha L_0)d\\ell$.'),
            r('M0.8', 'Integrates $dy$ from $\\ell_0$ to $L_0$, adds the collapsed length $\\ell_0$, and simplifies the result.'),
            r('A0.4', 'Obtains $H = \\frac{L_0}{2}\\left(\\alpha + \\frac{1}{\\alpha}\\right)$ in terms of $L_0$ and $\\alpha$.')
          ]
        },
        {
          label: 'B.1',
          marks: 2.5,
          prompt: `Calculate the time $t_c$ it takes from the moment the spring is released until it fully collapses back to its minimal length $L_0$. Express your answer in terms of $L_0$, $g$ and $\\alpha$.

Compute the numerical value of $t_c$ for a spring with $k = 1.02\\ \\text{N/m}$, $L_0 = 0.055\\ \\text{m}$ and $M = 0.201\\ \\text{kg}$, taking $g = 9.80\\ \\text{m/s}^{2}$.`,
          answer:
            '$t_c = \\sqrt{\\dfrac{L_0(1-\\alpha)^{3}}{3g\\alpha}}$; with $\\alpha = 0.0285$, $t_c = 0.245\\ \\text{s}$.',
          principle:
            'The only external force on the spring is its weight, so its center of mass falls freely with acceleration $g$; the collapse time follows from the drop of the center of mass between the hanging equilibrium shape and the collapsed shape.',
          solution: `Let $H(\\ell)$ be the height of the material point $\\ell$ in the hanging spring. From A.3, for $\\ell \\ge \\ell_0$,
$$H(\\ell) = \\ell_0 + \\int_{\\ell_0}^{\\ell}\\frac{\\ell'}{\\ell_0}\\,d\\ell' = \\frac{\\ell^{2}}{2\\ell_0} + \\frac{\\ell_0}{2}.$$
The center of mass of the hanging spring is
$$H_{\\rm cm} = \\frac{1}{M}\\left[\\frac{\\ell_0}{2}(\\alpha M) + \\int_{\\ell_0}^{L_0}H(\\ell)\\,dm\\right], \\qquad dm = \\frac{M}{L_0}\\,d\\ell .$$
Carrying out the integral,
$$H_{\\rm cm} = \\frac{\\alpha^{2}L_0}{2} + \\frac{1}{L_0}\\left[\\frac{L_0^{3} - \\ell_0^{3}}{6\\ell_0} + \\frac{\\ell_0}{2}(L_0 - \\ell_0)\\right] = L_0\\left[\\frac{1}{6\\alpha} - \\frac{\\alpha^{2}}{6} + \\frac{\\alpha}{2}\\right].$$
When the spring has collapsed to its free length $L_0$, its center of mass is at $L_0/2$. The center of mass falls freely with acceleration $g$, so
$$\\frac{g}{2}t_c^{2} = H_{\\rm cm} - \\frac{L_0}{2} = L_0\\left[\\frac{1}{6\\alpha} - \\frac{\\alpha^{2}}{6} + \\frac{\\alpha}{2} - \\frac{1}{2}\\right] = \\frac{L_0}{6\\alpha}(1 - \\alpha)^{3}.$$
Hence
$$t_c = \\sqrt{\\frac{L_0(1 - \\alpha)^{3}}{3g\\alpha}}.$$
With the given data, $\\alpha = kL_0/(Mg) = 0.0285$ and $t_c = 0.245\\ \\text{s}$.`,
          rubric: [
            r('B0.3', 'States that the center of mass falls freely with acceleration $g$, so $\\frac{g}{2}t_c^{2}$ equals the drop of the center of mass between release and collapse.'),
            r('M0.8', 'Computes the initial height of the center of mass, $H_{\\rm cm} = L_0\\left[\\frac{1}{6\\alpha} - \\frac{\\alpha^{2}}{6} + \\frac{\\alpha}{2}\\right]$, by integrating $H(\\ell)$ over the stretched part and adding the collapsed part.'),
            r('M0.8', 'Shows that $H_{\\rm cm} - L_0/2 = L_0(1 - \\alpha)^{3}/(6\\alpha)$ and solves for $t_c$.'),
            r('A0.3', 'Obtains $t_c = \\sqrt{L_0(1 - \\alpha)^{3}/(3g\\alpha)}$.'),
            r('A0.3', 'Evaluates $\\alpha = 0.0285$ and $t_c = 0.245\\ \\text{s}$.')
          ]
        },
        {
          label: 'B.2',
          marks: 2.5,
          prompt: `In this task $\\ell$ denotes the coordinate of the boundary between parts I (the moving part) and II (the stationary part). At a certain moment, while a stationary part still exists, its mass is $m(\\ell) = \\frac{\\ell}{L_0}M$, and the moving part moves with uniform instantaneous velocity $v_I(\\ell)$. Show that at this moment the velocity of the moving part is
$$v_I(\\ell) = \\sqrt{A\\ell + B}.$$
Express the constants $A$ and $B$ in terms of $L_0$, $g$ and $\\alpha$.`,
          answer:
            '$A = \\dfrac{2g}{3\\alpha}$, $B = gL_0\\left(\\dfrac{1}{3\\alpha} - 1\\right)$.',
          principle:
            'The moving part is pulled down by its own weight and by the tension of the stationary part, so the total force on it is a constant $Mg$; the work-energy theorem for its center of mass gives the speed as a function of the boundary position.',
          solution: `The moving part contains the material $\\ell < \\ell' \\le L_0$, of mass $M(L_0 - \\ell)/L_0$. It is pulled down by its own weight $Mg(L_0 - \\ell)/L_0$ and by the tension $Mg\\ell/L_0$ exerted by the stationary part below it, so the total force on it is $Mg$ and the acceleration of its center of mass is
$$a_{\\rm cm} = \\frac{Mg}{M(L_0 - \\ell)/L_0} = \\frac{gL_0}{L_0 - \\ell}.$$
At the moment considered, the moving part is still in its static equilibrium configuration, with center of mass
$$H_{{\\rm cm},i} = \\frac{1}{L_0 - \\ell}\\int_{\\ell}^{L_0}H(\\ell')\\,d\\ell' = \\frac{L_0^{2} + L_0\\ell + \\ell^{2}}{6\\ell_0} + \\frac{\\ell_0}{2}.$$
When this part has contracted to length $L_0 - \\ell$, its center of mass is at
$$H_{{\\rm cm},f} = H(\\ell) + \\frac{L_0 - \\ell}{2} = \\frac{\\ell^{2}}{2\\ell_0} + \\frac{\\ell_0}{2} + \\frac{L_0 - \\ell}{2}.$$
Therefore the center of mass of the moving part drops by
$$\\Delta H = H_{{\\rm cm},i} - H_{{\\rm cm},f} = \\frac{(L_0 - \\ell)(L_0 + 2\\ell)}{6\\ell_0} - \\frac{L_0 - \\ell}{2}.$$
With $\\ell_0 = \\alpha L_0$, the work-energy theorem $v_I^{2} = 2a_{\\rm cm}\\Delta H$ gives
$$v_I^{2} = 2g\\left[\\frac{L_0 + 2\\ell}{6\\alpha} - \\frac{L_0}{2}\\right] = \\frac{2g}{3\\alpha}\\ell + gL_0\\left(\\frac{1}{3\\alpha} - 1\\right).$$
Hence $A = 2g/(3\\alpha)$ and $B = gL_0\\left(\\frac{1}{3\\alpha} - 1\\right)$.`,
          rubric: [
            r('B0.3', 'Shows that the moving part experiences the constant total force $Mg$ (its own weight plus the tension from the stationary part).'),
            r('M0.6', 'Obtains the acceleration of its center of mass, $a_{\\rm cm} = gL_0/(L_0 - \\ell)$.'),
            r('M0.6', 'Computes the initial and final heights of that center of mass and hence $\\Delta H = (L_0 - \\ell)(L_0 + 2\\ell)/(6\\alpha L_0) - (L_0 - \\ell)/2$.'),
            r('M0.5', 'Applies the work-energy theorem $v_I^{2} = 2a_{\\rm cm}\\Delta H$ and simplifies the expression.'),
            r('A0.3', 'Obtains $v_I^{2} = \\frac{2g}{3\\alpha}\\ell + gL_0\\left(\\frac{1}{3\\alpha} - 1\\right)$.'),
            r('A0.2', 'States $A = 2g/(3\\alpha)$ and $B = gL_0\\left(1/(3\\alpha) - 1\\right)$.')
          ]
        },
        {
          label: 'B.3',
          marks: 0.5,
          prompt:
            'Based on B.2, find the minimum speed $v_{\\min}$ of the moving part of the spring in the course of its motion, after its release and before it hits the ground. Express your answer in terms of $L_0$, $\\alpha$, $A$ and $B$.',
          answer:
            '$v_{\\min} = (1 - \\alpha)\\sqrt{A\\alpha L_0 + B}$.',
          principle:
            'The speed $\\sqrt{A\\ell + B}$ decreases as the boundary moves down, so the smallest speed of the moving part occurs just before it joins the stationary bottom section; the join is inelastic, and the final speed follows from conservation of momentum.',
          solution: `Since $A > 0$, $v_I = \\sqrt{A\\ell + B}$ decreases as $\\ell$ decreases from $L_0$ to $\\ell_0 = \\alpha L_0$: the moving part decelerates. Its speed is therefore smallest immediately before it reaches the stationary bottom section, where it equals $\\sqrt{A\\alpha L_0 + B}$. At that instant the moving part, of mass $M(1 - \\alpha)$, joins the stationary part of mass $M\\alpha$ inelastically, so momentum conservation gives
$$Mv_{\\min} = M(1 - \\alpha)\\sqrt{A\\alpha L_0 + B},$$
that is
$$v_{\\min} = (1 - \\alpha)\\sqrt{A\\alpha L_0 + B}.$$`,
          rubric: [
            r('B0.1', 'Recognizes that $v_I$ decreases with decreasing $\\ell$, so the minimum occurs just before the moving part reaches $\\ell = \\alpha L_0$.'),
            r('M0.2', 'Uses conservation of momentum for the inelastic join of the moving part of mass $M(1 - \\alpha)$ with the stationary part of mass $M\\alpha$.'),
            r('A0.2', 'Obtains $v_{\\min} = (1 - \\alpha)\\sqrt{A\\alpha L_0 + B}$.')
          ]
        },
        {
          label: 'C.1',
          marks: 1.5,
          prompt:
            'Calculate the amount of mechanical energy $Q$ that was lost by generating heat, from the moment the spring is released until just before the spring hits the ground. Express your answer in terms of $L_0$, $M$, $g$ and $\\alpha$.',
          answer:
            '$Q = \\dfrac{MgL_0(1 - \\alpha)^{2}(1 + 2\\alpha)}{6\\alpha}$.',
          principle:
            'Because the center of mass falls freely, the whole gravitational potential energy becomes kinetic energy of the center of mass; the energy that is not recovered is the elastic energy stored in the spring before release.',
          solution: `The center of mass of the spring falls with acceleration $g$, so its gravitational potential energy is fully converted into kinetic energy of the center of mass, which just before the impact is the kinetic energy of the spring. The mechanical energy converted into heat is therefore the elastic energy stored in the hanging spring before release.

For a piece $d\\ell$ at coordinate $\\ell$, A.2 with $d\\ell$ and $dy = (\\ell/\\ell_0)d\\ell$ gives
$$dW = \\frac{kL_0}{2}\\left[\\left(\\frac{\\ell}{\\ell_0}\\right)^{2} - 1\\right]d\\ell .$$
Integrating over the stretched part,
$$Q = \\int_{\\ell_0}^{L_0}\\frac{kL_0}{2}\\left[\\frac{\\ell^{2}}{\\ell_0^{2}} - 1\\right]d\\ell = \\frac{kL_0}{2}\\left[\\frac{L_0^{3} - \\ell_0^{3}}{3\\ell_0^{2}} - (L_0 - \\ell_0)\\right],$$
so
$$Q = \\frac{kL_0^{2}}{6\\alpha^{2}}(1 - \\alpha)^{2}(1 + 2\\alpha) = \\frac{MgL_0}{6\\alpha}(1 - \\alpha)^{2}(1 + 2\\alpha),$$
where $kL_0 = \\alpha Mg$ was used.`,
          rubric: [
            r('B0.3', 'Recognizes that the gravitational potential energy is entirely converted into kinetic energy of the center of mass, so only the elastic energy stored in the stretched spring is dissipated.'),
            r('M0.5', 'Uses $dW = \\frac{kL_0}{2}\\left[(\\ell/\\ell_0)^{2} - 1\\right]d\\ell$ for the elastic energy of a segment at coordinate $\\ell$, with $dy = (\\ell/\\ell_0)d\\ell$.'),
            r('M0.4', 'Integrates from $\\ell_0 = \\alpha L_0$ to $L_0$ and factorizes $(1 - \\alpha)^{2}(1 + 2\\alpha)$.'),
            r('A0.3', 'Obtains $Q = \\frac{MgL_0}{6\\alpha}(1 - \\alpha)^{2}(1 + 2\\alpha)$ using $kL_0 = \\alpha Mg$.')
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Th2 - The Physics of a Microwave Oven',
      marks: 10,
      stem: `This question discusses the generation of microwave radiation in a microwave oven and its use to heat up food. The radiation is generated in a device called a "magnetron". Part A concerns the operation of the magnetron, while Part B deals with the absorption of microwave radiation in food.

A magnetron is a device for the generation of microwave radiation, either in pulses (for radar applications) or continuously (e.g. in a microwave oven). The magnetron has a mode of self-amplifying oscillations. Supplying the magnetron with a static (non-alternating) voltage quickly excites this mode. The microwave radiation thus created is transmitted out of the magnetron.

A typical microwave oven magnetron consists of a solid copper cylindrical cathode (radius $a$) and a surrounding anode (radius $b$). The anode has the shape of a thick cylindrical shell into which cylindrical cavities are drilled. These cavities are known as "resonators". One of the resonators is coupled to an antenna which transmits the microwave energy out; the antenna is ignored in the following. All internal spaces are in vacuum. We consider a typical magnetron with eight resonators. Figure 1(a) of the original paper shows the eight resonators around the cathode and the alternating electric field lines between cathode and anode; Figure 1(b) shows a single resonator, which is described here: a cylindrical cavity of radius $R$ and height $h$ is drilled into the anode block and opens into the interaction space through a planar slot of radial depth $l$, height $h$ and gap width $d$. The dimensions printed in Figure 1(b) are
$$d = 1\\ \\text{mm}, \\qquad l = 6\\ \\text{mm}, \\qquad R = 7\\ \\text{mm}, \\qquad h = 17.5\\ \\text{mm}.$$
Each of the eight cavities behaves as an inductor-capacitor (LC) resonator with operating frequency $f = 2.45\\ \\text{GHz}$.

A static uniform magnetic field is applied along the magnetron's longitudinal axis, pointing out of the page in Figure 1(a). In addition, a constant voltage is applied between the anode (positive potential) and the cathode (negative potential). Electrons emitted from the cathode reach the anode and charge it, such that they excite an oscillation mode in which the sign of the charge is opposite between every two adjacent resonators. The oscillation of the cavities amplifies these oscillations.

This creates an alternating electric field with frequency $f = 2.45\\ \\text{GHz}$ in the space between the cathode and the anode, in addition to the static field caused by the applied constant voltage. In the steady state the typical amplitude of the alternating electric field between the anode and the cathode is approximately $\\frac{1}{3}$ of the static electric field there. Electrons that reach the anode transfer about $80\\%$ of the energy they acquire from the static field into the alternating field. A minority of the ejected electrons returns to the cathode and releases additional electrons, further amplifying the alternating field.

Each resonator can be thought of as a capacitor and an inductor. The capacitance mainly arises from the planar parts of the resonator surface, while the inductance stems from the cylindrical part. Assume that the current in the resonator flows uniformly very close to the surface of its cylindrical cavity and that the magnetic field generated by this current is $0.6$ times that of an ideal infinite solenoid. The vacuum permittivity and permeability are $\\varepsilon_0 = 8.85\\times10^{-12}\\ \\text{F/m}$ and $\\mu_0 = 4\\pi\\times10^{-7}\\ \\text{H/m}$.

Part A: The structure and operation of a magnetron (6.6 points). Part B: The interaction of microwave radiation with water molecules (3.4 points).`,
      parts: [
        {
          label: 'A.1',
          marks: 0.4,
          prompt:
            "Use the above data to estimate the frequency $f_{\\rm est}$ of a single resonator. (Your result may differ from the actual value, $f = 2.45\\ \\text{GHz}$. Use the actual value in the remainder of the question.)",
          answer:
            '$f_{\\rm est} = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{d}{0.6\\pi\\mu_0\\varepsilon_0R^{2}l}} \\approx 2.0\\ \\text{GHz}$.',
          principle:
            'A resonator is an LC circuit: the cylindrical cavity stores magnetic energy like a solenoid, and the narrow planar slot stores electric energy like a parallel-plate capacitor.',
          solution: `If the total current flowing around the boundary of the cavity is $I$, the magnetic field inside it is $0.6\\mu_0I/h$, so the flux is $\\Phi = 0.6\\mu_0I\\pi R^{2}/h$ and
$$L = \\frac{\\Phi}{I} = \\frac{0.6\\pi\\mu_0R^{2}}{h}.$$
The planar slot acts as a parallel-plate capacitor of area $lh$ and separation $d$,
$$C = \\frac{\\varepsilon_0lh}{d}.$$
Hence
$$f_{\\rm est} = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi}\\sqrt{\\frac{d}{0.6\\pi\\mu_0\\varepsilon_0R^{2}l}} .$$
The height $h$ cancels. With $d = 1\\ \\text{mm}$, $l = 6\\ \\text{mm}$ and $R = 7\\ \\text{mm}$,
$$f_{\\rm est} \\approx 2.0\\times10^{9}\\ \\text{Hz} = 2.0\\ \\text{GHz},$$
within about $20\\%$ of the operating frequency $2.45\\ \\text{GHz}$.`,
          rubric: [
            r('B0.1', 'Writes the inductance of the cylindrical cavity, $L = 0.6\\pi\\mu_0R^{2}/h$, from the assumed field $0.6\\mu_0I/h$.'),
            r('M0.1', 'Writes the capacitance of the planar slot, $C = \\varepsilon_0lh/d$.'),
            r('M0.1', 'Combines them as $f_{\\rm est} = 1/(2\\pi\\sqrt{LC})$ and notes that $h$ cancels.'),
            r('A0.1', 'Evaluates $f_{\\rm est} \\approx 2.0\\ \\text{GHz}$.')
          ]
        },
        {
          label: 'A.2',
          marks: 1.5,
          prompt: `Consider an electron moving in free space under the influence of a uniform electric field directed along the negative $y$ axis, $\\vec{E} = -E_0\\hat{y}$, and a uniform magnetic field directed along the positive $z$ axis, $\\vec{B} = B_0\\hat{z}$ ($E_0$ and $B_0$ are positive; $\\hat{x}$, $\\hat{y}$, $\\hat{z}$ are unit vectors oriented in the conventional manner). Let $\\vec{u}(t)$ denote the electron velocity at time $t$; the drift velocity $\\vec{u}_D$ is its average velocity. The mass and charge of the electron are $m$ and $-e$.

In each of the following two cases, find $\\vec{u}_D$. In addition, describe the electron's trajectory (in the lab frame) during the time interval $0 < t < \\frac{4\\pi m}{eB_0}$ if:
1. at $t = 0$ the electron velocity is $\\vec{u}(0) = (3E_0/B_0)\\hat{x}$;
2. at $t = 0$ the electron velocity is $\\vec{u}(0) = -(3E_0/B_0)\\hat{x}$.`,
          answer: `$\\vec{u}_D = -(E_0/B_0)\\hat{x}$ in both cases. Case 1: circular motion with speed $4E_0/B_0$ and radius $r_1 = 4mE_0/(eB_0^{2})$; case 2: circular motion with speed $2E_0/B_0$ and radius $r_2 = 2mE_0/(eB_0^{2})$. In the lab frame the trajectory is a cycloid with two loops whose guiding center drifts in the $-x$ direction at speed $E_0/B_0$.`,
          principle:
            'Decomposing the velocity into the $\\vec{E}\\times\\vec{B}$ drift plus a residual velocity turns the Lorentz force into a pure magnetic force, so the electron circles uniformly in the drift frame while the circle center drifts in the lab frame.',
          solution: `The force is $\\vec{F} = -e(-E_0\\hat{y} + \\vec{u}\\times B_0\\hat{z})$. Write $\\vec{u} = \\vec{u}_D + \\vec{u}'$ with
$$\\vec{u}_D = \\frac{\\vec{E}\\times\\vec{B}}{B_0^{2}} = -\\frac{E_0}{B_0}\\hat{x},$$
the velocity at which the electric and magnetic forces cancel. Then $\\vec{F} = -e\\,\\vec{u}'\\times B_0\\hat{z}$, so in the frame moving with $\\vec{u}_D$ the electron moves on a circle of radius $r = mu'/(eB_0)$ at constant speed $u' = |\\vec{u}'|$.
1. $\\vec{u}(0) = (3E_0/B_0)\\hat{x}$ gives $\\vec{u}'(0) = (4E_0/B_0)\\hat{x}$, hence $u' = 4E_0/B_0$ and $r_1 = 4mE_0/(eB_0^{2})$.
2. $\\vec{u}(0) = -(3E_0/B_0)\\hat{x}$ gives $\\vec{u}'(0) = -(2E_0/B_0)\\hat{x}$, hence $u' = 2E_0/B_0$ and $r_2 = 2mE_0/(eB_0^{2})$.

In both cases the drift is $\\vec{u}_D = -(E_0/B_0)\\hat{x}$, so the center of the circle moves in the $-x$ direction. The period is $T = 2\\pi m/(eB_0)$, so the interval $4\\pi m/(eB_0)$ is exactly two revolutions. In the lab frame the electron starts at the origin with velocity $+3E_0/B_0\\hat{x}$ (case 1) or $-3E_0/B_0\\hat{x}$ (case 2), completes two loops, and its guiding center advances by $-(E_0/B_0)\\,4\\pi m/(eB_0)$ along $x$. Explicitly, with $\\omega_c = eB_0/m$,
$$x(t) = -\\frac{E_0}{B_0}t \\pm r\\sin(\\omega_c t), \\qquad y(t) = \\pm r\\left[1 - \\cos(\\omega_c t)\\right],$$
where the upper sign applies to case 1 and the lower sign to case 2.`,
          rubric: [
            r('B0.3', "Writes the Lorentz force and introduces the drift velocity $\\vec{u}_D = \\vec{E}\\times\\vec{B}/B_0^{2}$."),
            r('M0.4', "Shows that with $\\vec{u} = \\vec{u}_D + \\vec{u}'$ the force reduces to $-e\\vec{u}'\\times B_0\\hat{z}$, i.e. uniform circular motion in the drift frame."),
            r('A0.2', 'Obtains $\\vec{u}_D = -(E_0/B_0)\\hat{x}$ in both cases.'),
            r('M0.3', "Obtains $u' = 4E_0/B_0$ (case 1) and $u' = 2E_0/B_0$ (case 2), with radii $4mE_0/(eB_0^{2})$ and $2mE_0/(eB_0^{2})$."),
            r('A0.3', 'Describes the lab trajectory as two superposed circular loops on a drift in the $-x$ direction, with the initial direction and the sign of the vertical displacement stated for each case.')
          ]
        },
        {
          label: 'A.3',
          marks: 0.4,
          prompt:
            'The distance between the cathode and the anode is $15\\ \\text{mm}$. Assume that, due to the energy loss to the alternating fields, the maximal kinetic energy of each electron does not exceed $K_{\\max} = 800\\ \\text{eV}$. The static magnetic field strength is $B_0 = 0.3\\ \\text{T}$. The electron mass and charge are $m = 9.1\\times10^{-31}\\ \\text{kg}$ and $-e = -1.6\\times10^{-19}\\ \\text{C}$.\n\nNumerically estimate the maximal radius $r$ of the electron motion trajectory in the reference frame in which this motion is approximately circular, considering this reference frame as approximately inertial.',
          answer:
            '$r \\lesssim 3.2\\times10^{-4}\\ \\text{m} \\approx 0.3\\ \\text{mm}$, much smaller than the $15\\ \\text{mm}$ gap.',
          principle:
            'In the frame where the motion is circular, the electron speed is at most the maximum lab speed, so the Larmor radius $r = mu\'/(eB_0)$ is bounded by the radius corresponding to $K_{\\max}$.',
          solution: `In the frame in which the motion is approximately circular the speed is $u' \\le v_{\\max}$, where $v_{\\max}$ is the largest speed in the lab frame, because the drift velocity is either added to or subtracted from the circular velocity. Hence
$$r = \\frac{mu'}{eB_0} \\le \\frac{mv_{\\max}}{eB_0} = \\frac{\\sqrt{2mK_{\\max}}}{eB_0}.$$
With $K_{\\max} = 800\\ \\text{eV} = 1.28\\times10^{-16}\\ \\text{J}$,
$$r \\le \\frac{\\sqrt{2(9.1\\times10^{-31})(1.28\\times10^{-16})}}{(1.6\\times10^{-19})(0.3)} \\approx 3.2\\times10^{-4}\\ \\text{m} \\approx 0.32\\ \\text{mm}.$$
Since this radius is much smaller than the $15\\ \\text{mm}$ distance between cathode and anode, the circular part of the motion can be neglected and the electrons essentially follow the drift.`,
          rubric: [
            r('B0.1', "States $r = mu'/(eB_0)$ and bounds $u'$ by the speed corresponding to $K_{\\max}$."),
            r('M0.1', 'Converts $K_{\\max}$ to joules and computes $v_{\\max} = \\sqrt{2K_{\\max}/m}$.'),
            r('A0.1', 'Obtains $r \\approx 3.2\\times10^{-4}\\ \\text{m}$ (about $0.3\\ \\text{mm}$).'),
            r('A0.1', 'Compares with the $15\\ \\text{mm}$ gap and concludes that the circular component can be neglected.')
          ]
        },
        {
          label: 'A.4',
          marks: 1.2,
          prompt: `Figure 2 of the original paper is not reproduced. It shows the alternating electric-field lines between the anode and the cathode at one instant, with five electrons A, B, C, D and E. At that instant, taking $\\hat{\\phi}$ counter-clockwise about the magnetron axis and $E_1 > 0$, the azimuthal component of the alternating field at those positions is
$$E_\\phi = -0.8E_1\\ (A), \\quad -0.5E_1\\ (B), \\quad +0.4E_1\\ (C), \\quad +0.2E_1\\ (D), \\quad +0.7E_1\\ (E).$$
The static electric field is purely radial.

Indicate which of the electrons positioned at A, B, C, D and E will drift towards the anode, which will drift towards the cathode, and which will drift in a direction perpendicular to the radius at that moment.`,
          answer:
            'A and B drift towards the cathode; C, D and E drift towards the anode; none of them drifts perpendicular to the radius.',
          principle:
            "The drift velocity is $\\vec{u}_D = \\vec{E}\\times\\vec{B}/B^{2}$; with $\\vec{B}$ along $+\\hat{z}$, only the azimuthal component of the electric field produces a radial drift, and its sign fixes whether the electron moves inward or outward.",
          solution: `With $\\vec{B} = B_0\\hat{z}$ and $\\vec{E} = E_\\phi\\hat{\\phi} + E_r\\hat{r}$,
$$\\vec{u}_D = \\frac{\\vec{E}\\times\\vec{B}}{B_0^{2}} = \\frac{E_\\phi}{B_0}\\hat{r} - \\frac{E_r}{B_0}\\hat{\\phi}.$$
The static field is radial, so only the azimuthal component of the alternating field produces a radial drift. With $\\hat{\\phi}$ counter-clockwise and $\\hat{z}$ out of the page, $E_\\phi < 0$ corresponds to a clockwise azimuthal field and gives an inward drift (towards the cathode), while $E_\\phi > 0$ gives an outward drift (towards the anode). Hence A and B drift towards the cathode and C, D and E towards the anode. None of the five points has $E_\\phi = 0$, so none drifts perpendicular to the radius.`,
          rubric: [
            r('B0.2', 'Shows that the radial drift is $u_{D,r} = E_\\phi/B_0$ and that the static radial field does not contribute.'),
            r('M0.4', 'Determines the drift direction for the clockwise azimuthal component (A and B): inward, towards the cathode.'),
            r('M0.4', 'Determines the drift direction for the counter-clockwise azimuthal component (C, D and E): outward, towards the anode.'),
            r('A0.2', 'Assigns all five labels correctly and states that no electron drifts perpendicular to the radius.')
          ]
        },
        {
          label: 'A.5',
          marks: 1.2,
          prompt: `Figure 3 of the original paper is not reproduced. It shows six electrons A, B, C, D, E and F at the same distance $r$ from the cathode center $O$ at one instant, together with the alternating field lines at that instant. The azimuths of the electrons, measured counter-clockwise from a fixed reference radius, are
$$\\varphi_A = 115^\\circ, \\quad \\varphi_B = 100^\\circ, \\quad \\varphi_C = 85^\\circ, \\quad \\varphi_D = 75^\\circ, \\quad \\varphi_E = 60^\\circ, \\quad \\varphi_F = 45^\\circ,$$
and the radial components of the alternating electric field at their positions are, in units of $E_1 > 0$,
$$E_r = -0.4E_1\\ (A), \\ -0.7E_1\\ (B), \\ -1.0E_1\\ (C), \\ +0.3E_1\\ (D), \\ +0.6E_1\\ (E), \\ +0.9E_1\\ (F).$$

For each of the six electron pairs AB, AC, BC, DE, DF, EF, indicate whether their drift will cause the angle between their position vectors (measured from the cathode's center O) to increase or decrease at that moment.`,
          answer:
            'For AB, AC and BC the angle decreases. For DE, DF and EF the angle increases.',
          principle:
            "The radial component of the alternating field drives an azimuthal drift, $u_\\phi = -E_r/B_0$, so the angular velocity $\\omega = -E_r/(B_0r)$ depends only on the local $E_r$; the angle between two electrons changes at the rate $\\omega_i - \\omega_j$, so it decreases when the lagging electron has the larger angular velocity.",
          solution: `From A.4, the drift velocity is $\\vec{u}_D = (E_\\phi/B_0)\\hat{r} - (E_r/B_0)\\hat{\\phi}$. Since all six electrons are at the same distance from the cathode, they all experience the same static radial field, and only the radial component of the alternating field determines the azimuthal drift:
$$u_\\phi = -\\frac{E_r}{B_0}, \\qquad \\omega = \\frac{u_\\phi}{r} = -\\frac{E_r}{B_0r}.$$
Measuring $\\omega$ in units of $E_1/(B_0r)$, the values are
$$\\omega_A = +0.4, \\quad \\omega_B = +0.7, \\quad \\omega_C = +1.0, \\quad \\omega_D = -0.3, \\quad \\omega_E = -0.6, \\quad \\omega_F = -0.9 .$$
For two electrons at the same $r$, the angle between their position vectors changes at the rate $\\omega_i - \\omega_j$. In the group A, B, C all angular velocities are positive (counter-clockwise) and increase from A to C, so the electron at the smaller azimuth moves faster and catches up with the one ahead: the angles AB, AC and BC decrease. In the group D, E, F all angular velocities are negative (clockwise) and their magnitudes increase from D to F, so the electron ahead runs away from the one behind: the angles DE, DF and EF increase.`,
          rubric: [
            r('B0.2', 'Obtains the azimuthal drift $u_\\phi = -E_r/B_0$ and hence $\\omega = -E_r/(B_0r)$ from the result of A.4.'),
            r('M0.3', 'Evaluates the six angular velocities, with the correct signs, from the tabulated $E_r$ values.'),
            r('M0.3', 'Compares the angular velocities in the group A, B, C and concludes that the smaller-azimuth electron catches up, so those three angles decrease.'),
            r('M0.2', 'Compares the angular velocities in the group D, E, F and concludes that the angles increase.'),
            r('A0.2', 'States all six pairs correctly (AB, AC, BC decrease; DE, DF, EF increase).')
          ]
        },
        {
          label: 'A.6',
          marks: 0.8,
          prompt: `The focusing found in A.5 concentrates the electrons in the space between cathode and anode into spokes. Figure 4 of the original paper shows one such spoke, denoted by S, at azimuth $\\varphi_S = 100^\\circ$ at the instant of A.5; the magnetron has eight resonators and the pattern repeats every $90^\\circ$. The cathode and anode radii are $a$ and $b$.

State the azimuths of the other spokes at that moment, state the direction of rotation of the spokes, and calculate their average angular velocity $\\omega_s$.`,
          answer:
            'Spokes at $10^\\circ$, $190^\\circ$ and $280^\\circ$ (every $90^\\circ$ from $100^\\circ$), rotating counter-clockwise, with $\\omega_s = \\pi f/2 = 3.85\\times10^{9}\\ \\text{rad/s}$.',
          principle:
            'In the eight-resonator magnetron the alternating field pattern repeats every $90^\\circ$, so there are four spokes; in half a period the field reverses and each spoke moves to the next resonator mouth, $45^\\circ$ away.',
          solution: `The alternating field of the eight resonators has four-fold symmetry, so the focusing regions, and hence the spokes, are spaced by $90^\\circ$. With one spoke at $100^\\circ$, the other three are at $10^\\circ$, $190^\\circ$ and $280^\\circ$.

The electrons in a spoke drift counter-clockwise (A.5), so the spokes rotate counter-clockwise. When the field reverses, after half a period $T/2$, each spoke has moved to the mouth of the next resonator, i.e. through $\\pi/4$. Hence
$$\\omega_s = \\frac{\\pi/4}{T/2} = \\frac{\\pi}{2T} = \\frac{\\pi f}{2} = \\frac{\\pi(2.45\\times10^{9})}{2} = 3.85\\times10^{9}\\ \\text{rad/s}.$$
A spoke returns to its original position after four periods of the alternating field.`,
          rubric: [
            r('B0.2', 'Uses the four-fold symmetry of the eight-resonator pattern to place four spokes $90^\\circ$ apart.'),
            r('M0.2', 'States that the spokes rotate counter-clockwise, following the electron drift direction of A.5.'),
            r('M0.2', 'Uses the half-period shift of $45^\\circ$ to the next resonator mouth.'),
            r('A0.2', 'Obtains $\\omega_s = \\pi f/2 = 3.85\\times10^{9}\\ \\text{rad/s}$.')
          ]
        },
        {
          label: 'A.7',
          marks: 1.1,
          prompt:
            'Make the approximation that the total electric field half-way between the cathode and the anode is equal to its average static value along a radial line from the cathode to the anode, and that the spokes are approximately radial in that region. The cathode and anode radii are $a$ and $b$, respectively (the gap is $b - a = 15\\ \\text{mm}$).\n\nFind an approximate expression for the static voltage $V_0$ required for operating the magnetron in the manner described. (The expression you will find gives an approximation for the minimal value required for the magnetron operation; the optimal voltage is somewhat higher.)',
          answer:
            '$V_0 \\approx \\dfrac{\\pi}{4}fB_0\\left(b^{2} - a^{2}\\right)$.',
          principle:
            'The spokes must corotate with the alternating field, so the azimuthal drift speed of the electrons half-way across the gap must equal $\\omega_s r$ at $r = (a + b)/2$; the static field there is the average of the cylindrical field, $V_0/(b - a)$.',
          solution: `Half-way between the cathode and the anode, $r = (a + b)/2$, the average static field along a radial line is
$$E = \\frac{1}{b - a}\\int_a^b\\frac{V_0}{r\\ln(b/a)}\\,dr = \\frac{V_0}{b - a}.$$
The azimuthal drift speed there is $u_D = E/B_0$, so the angular velocity of the electrons is
$$\\omega = \\frac{u_D}{r} = \\frac{2V_0}{B_0(b - a)(a + b)} = \\frac{2V_0}{B_0\\left(b^{2} - a^{2}\\right)}.$$
The spokes must corotate with the field, so this equals $\\omega_s = \\pi f/2$ from A.6. Hence
$$V_0 \\approx \\frac{\\pi}{4}fB_0\\left(b^{2} - a^{2}\\right).$$`,
          rubric: [
            r('B0.2', 'Shows that the average static field between the electrodes is $E = V_0/(b - a)$ (the cylindrical average).'),
            r('M0.3', 'Writes the drift speed $u_D = E/B_0$ and evaluates $r = (a + b)/2$.'),
            r('M0.3', 'Equates $u_D/r$ to the spoke angular velocity $\\omega_s = \\pi f/2$.'),
            r('A0.3', 'Obtains $V_0 \\approx \\frac{\\pi}{4}fB_0(b^{2} - a^{2})$.')
          ]
        },
        {
          label: 'B.1',
          marks: 0.5,
          prompt: `This part deals with the use of microwave radiation for cooking, that is, heating up a lossy dielectric material such as water, either pure or salty.

An electric dipole is a configuration of two equal and opposite charges $q$ and $-q$ a small distance $d$ apart. The electric dipole vector points from the negative to the positive charge and its magnitude is $p = qd$. A time-dependent electric field $\\vec{E}(t) = E(t)\\hat{x}$ is applied to a single dipole of moment $\\vec{p}(t)$ with constant magnitude $p_0 = |\\vec{p}(t)|$. The angle between the dipole and the electric field is $\\theta(t)$.

Write expressions for both the magnitude of the torque $\\tau(t)$ applied by the electric field on the dipole and the power $H_i(t)$ delivered by the field to the dipole, in terms of $p_0$, $E(t)$, $\\theta(t)$ and their derivatives.`,
          answer:
            '$|\\tau(t)| = p_0E(t)\\sin\\theta(t)$ (acting to decrease $\\theta$), and $H_i(t) = p_0\\cos\\theta\\,\\dfrac{dE}{dt} - p_0E\\sin\\theta\\,\\dfrac{d\\theta}{dt}$.',
          principle:
            'The energy of a dipole in a field is $U = -\\vec{p}\\cdot\\vec{E} = -p_0E\\cos\\theta$; the torque is $-\\partial U/\\partial\\theta$ and the power delivered by the field is $-dU/dt$.',
          solution: `The energy of the dipole in the field is
$$U = -\\vec{p}\\cdot\\vec{E} = -p_0E(t)\\cos\\theta(t).$$
The torque is
$$\\tau = -\\frac{\\partial U}{\\partial\\theta} = -p_0E\\sin\\theta,$$
so its magnitude is $p_0E\\sin\\theta$ and it acts to decrease $\\theta$. The power delivered by the field to the dipole is the rate at which its energy decreases,
$$H_i(t) = -\\frac{dU}{dt} = \\frac{d}{dt}\\left[p_0E(t)\\cos\\theta(t)\\right] = p_0\\cos\\theta\\,\\frac{dE}{dt} - p_0E\\sin\\theta\\,\\frac{d\\theta}{dt}.$$
The second term is the work done by the torque, $\\tau\\,d\\theta/dt$; the first is the work done as the magnitude of the field changes.`,
          rubric: [
            r('B0.1', 'Writes the dipole energy $U = -p_0E\\cos\\theta$ (equivalently $\\tau = -p_0E\\sin\\theta$).'),
            r('M0.2', 'Differentiates $U$ with respect to time, applying the product rule to $E(t)$ and $\\theta(t)$.'),
            r('A0.2', 'Obtains $|\\tau| = p_0E\\sin\\theta$ and $H_i = p_0\\cos\\theta\\,dE/dt - p_0E\\sin\\theta\\,d\\theta/dt$.')
          ]
        },
        {
          label: 'B.2',
          marks: 0.5,
          prompt: `Water molecules are polar and can be treated as electric dipoles. Because of the strong hydrogen bonds in liquid water, they cannot be treated as independent dipoles. Instead one refers to the polarization vector $\\vec{P}(t)$, the dipole moment per unit volume. $\\vec{P}(t)$ is parallel to the local alternating field $\\vec{E}(t)$ and oscillates with an amplitude proportional to that of the field, but with a phase lag $\\delta$.

The local alternating field inside the water is $\\vec{E}(t) = E_0\\sin(\\omega t)\\hat{x}$, with $\\omega = 2\\pi f$, giving rise to the polarization $\\vec{P}(t) = \\beta\\varepsilon_0E_0\\sin(\\omega t - \\delta)\\hat{x}$, where the dimensionless constant $\\beta$ is a property of water.

Find an expression for the time-averaged power $\\langle H(t)\\rangle$ per unit volume absorbed by the water. The time average of a periodic function over its period $T$ is $\\langle f(t)\\rangle = \\frac{1}{T}\\int_{t_0}^{t_0+T}f(t)\\,dt$.`,
          answer:
            '$\\langle H\\rangle = \\dfrac{1}{2}\\beta\\varepsilon_0\\omega E_0^{2}\\sin\\delta$.',
          principle:
            'The power per unit volume absorbed by the dielectric is $H = E\\,dP/dt$; the phase lag between $P$ and $E$ makes the time average of this product non-zero, and it is proportional to $\\sin\\delta$.',
          solution: `With $P(t) = \\beta\\varepsilon_0E_0\\sin(\\omega t - \\delta)$,
$$\\frac{dP}{dt} = \\beta\\varepsilon_0E_0\\omega\\cos(\\omega t - \\delta),$$
so
$$H(t) = E(t)\\frac{dP}{dt} = \\beta\\varepsilon_0E_0^{2}\\omega\\,\\sin(\\omega t)\\cos(\\omega t - \\delta).$$
Using $\\cos(\\omega t - \\delta) = \\cos\\omega t\\cos\\delta + \\sin\\omega t\\sin\\delta$ and $\\langle\\sin\\omega t\\cos\\omega t\\rangle = 0$, $\\langle\\sin^{2}\\omega t\\rangle = \\frac{1}{2}$,
$$\\langle H\\rangle = \\beta\\varepsilon_0E_0^{2}\\omega\\cdot\\frac{1}{2}\\sin\\delta = \\frac{1}{2}\\beta\\varepsilon_0\\omega E_0^{2}\\sin\\delta .$$`,
          rubric: [
            r('B0.1', 'Writes $H = E\\,dP/dt$ and differentiates $P(t)$ with respect to time.'),
            r('M0.2', 'Expands $\\cos(\\omega t - \\delta)$ and uses $\\langle\\sin\\omega t\\cos\\omega t\\rangle = 0$ and $\\langle\\sin^{2}\\omega t\\rangle = 1/2$.'),
            r('A0.2', 'Obtains $\\langle H\\rangle = \\frac{1}{2}\\beta\\varepsilon_0\\omega E_0^{2}\\sin\\delta$.')
          ]
        },
        {
          label: 'B.3',
          marks: 1.1,
          prompt:
            'Consider the propagation of the radiation through the water. The relative dielectric constant of water at the field frequency is $\\varepsilon_r$, and the corresponding index of refraction is $n = \\sqrt{\\varepsilon_r}$. The momentary energy density of the electric field is $\\frac{1}{2}\\varepsilon_r\\varepsilon_0E^{2}$. The time-averaged energy densities of the electric and magnetic fields are equal.\n\nLet $I(z)$ denote the time-averaged radiation energy flux density (average radiation power flow per unit area), where $z$ is the depth of penetration into the water and the radiation propagates in the $z$ direction. Find an expression for the dependence of the flux density $I(z)$ on $z$. The flux density at the water surface, $I(0)$, may appear in your result.',
          answer:
            '$I(z) = I(0)\\exp\\left[-\\dfrac{\\beta\\omega\\sin\\delta}{c\\sqrt{\\varepsilon_r}}z\\right]$.',
          principle:
            'The flux is the total electromagnetic energy density times the speed of light in the medium, and its decrease with depth equals the power absorbed per unit volume found in B.2.',
          solution: `The total energy density is twice the electric one,
$$\\langle u\\rangle = 2\\cdot\\frac{1}{2}\\varepsilon_r\\varepsilon_0\\langle E^{2}\\rangle = \\frac{1}{2}\\varepsilon_r\\varepsilon_0E_0^{2}(z),$$
and the flux is $\\langle u\\rangle c/n$ with $n = \\sqrt{\\varepsilon_r}$:
$$I(z) = \\frac{1}{2}\\sqrt{\\varepsilon_r}\\,\\varepsilon_0cE_0^{2}(z).$$
The flux decreases at the rate at which power is absorbed per unit volume,
$$\\frac{dI}{dz} = -\\langle H\\rangle = -\\frac{1}{2}\\beta\\varepsilon_0\\omega E_0^{2}\\sin\\delta .$$
Eliminating $E_0^{2} = 2I/(\\sqrt{\\varepsilon_r}\\varepsilon_0c)$,
$$\\frac{dI}{dz} = -\\frac{\\beta\\omega\\sin\\delta}{c\\sqrt{\\varepsilon_r}}I(z),$$
so
$$I(z) = I(0)\\exp\\left[-\\frac{\\beta\\omega\\sin\\delta}{c\\sqrt{\\varepsilon_r}}z\\right].$$`,
          rubric: [
            r('B0.2', 'Writes the total energy density as twice the electric energy density and the flux as $I = \\langle u\\rangle c/\\sqrt{\\varepsilon_r}$.'),
            r('M0.4', 'Uses $dI/dz = -\\langle H\\rangle$ with the absorbed power density of B.2.'),
            r('M0.3', 'Expresses $E_0^{2}$ through $I$ and collects the coefficient of $I$ in the differential equation.'),
            r('A0.2', 'Obtains the exponential decay $I(z) = I(0)\\exp[-\\beta\\omega\\sin\\delta\\,z/(c\\sqrt{\\varepsilon_r})]$.')
          ]
        },
        {
          label: 'B.4',
          marks: 0.6,
          prompt:
            'The phase lag $\\delta$ results from the interaction between the water molecules. It depends on the dimensionless dielectric loss coefficient $\\varepsilon_\\ell$ and the relative dielectric constant $\\varepsilon_r$ (both depend on the radiation angular frequency $\\omega$ and the temperature) via $\\tan\\delta = \\varepsilon_\\ell/\\varepsilon_r$. When $\\delta$ is small enough, the electric field at penetration depth $z$ into the water is given by\n$$\\vec{E}(z,t) = \\vec{E}_0\\,e^{-\\frac{1}{2}nk_0z\\tan\\delta}\\sin(nk_0z - \\omega t),$$\nwhere $k_0 = \\omega/c$ and $c = 3.0\\times10^{8}\\ \\text{m/s}$ is the speed of light in vacuum.\n\nEmploy the approximation $\\tan\\delta \\approx \\sin\\delta$ and find an expression for the coefficient $\\beta$ defined in B.2 in terms of the other parameters.',
          answer:
            '$\\beta = \\varepsilon_r\\dfrac{\\tan\\delta}{\\sin\\delta} \\approx \\varepsilon_r$.',
          principle:
            'The flux computed from the given field decays with depth with a known exponent; requiring this exponent to coincide with the one obtained in B.3 identifies $\\beta$.',
          solution: `From the given field,
$$\\langle E^{2}(z,t)\\rangle = \\frac{1}{2}E_0^{2}e^{-nk_0z\\tan\\delta},$$
so the flux is
$$I(z) = \\sqrt{\\varepsilon_r}\\,\\varepsilon_0c\\langle E^{2}\\rangle = \\frac{1}{2}\\sqrt{\\varepsilon_r}\\,\\varepsilon_0cE_0^{2}e^{-\\omega\\sqrt{\\varepsilon_r}z\\tan\\delta/c}.$$
The result of B.3 has the exponent $-\\beta\\omega\\sin\\delta\\,z/(c\\sqrt{\\varepsilon_r})$. Equating the two exponents,
$$\\frac{\\beta\\sin\\delta}{c\\sqrt{\\varepsilon_r}} = \\frac{\\omega\\sqrt{\\varepsilon_r}\\tan\\delta}{c} \\quad\\Longrightarrow\\quad \\beta = \\varepsilon_r\\frac{\\tan\\delta}{\\sin\\delta} \\approx \\varepsilon_r .$$`,
          rubric: [
            r('B0.1', 'Computes the flux from the given field, $I \\propto E_0^{2}\\exp(-\\omega\\sqrt{\\varepsilon_r}z\\tan\\delta/c)$ (an overall factor is sufficient).'),
            r('M0.2', 'Compares the exponents of the two expressions for $I(z)$ and cancels $\\omega z/c$.'),
            r('A0.3', 'Obtains $\\beta = \\varepsilon_r\\tan\\delta/\\sin\\delta$ and, with $\\tan\\delta \\approx \\sin\\delta$, $\\beta = \\varepsilon_r$.')
          ]
        },
        {
          label: 'B.5',
          marks: 0.7,
          prompt: `Figure 5 of the original paper plots $\\varepsilon_\\ell$ (blue) and $\\varepsilon_r$ (red) for pure water (solid lines) and for a dilute salt solution (dashed lines) as functions of wavelength or frequency, at several temperatures from $0^\\circ\\text{C}$ to $100^\\circ\\text{C}$. At the operating frequency $\\omega = 2\\pi\\cdot2.45\\times10^{9}\\ \\text{s}^{-1}$ the graph reads $\\varepsilon_r \\approx 78$ and $\\varepsilon_\\ell \\approx 10$ for pure water at $20^\\circ\\text{C}$; for pure water, $\\varepsilon_\\ell$ decreases strongly with temperature while $\\sqrt{\\varepsilon_r}$ decreases only slightly, whereas for the dilute salt solution $\\varepsilon_\\ell$ increases with temperature while $\\varepsilon_r$ decreases.

Use these data to address the following questions:
1. For water at $20^\\circ\\text{C}$, find the penetration depth $z_{1/2}$ at which the power per unit volume is reduced to half of its value at $z = 0$.
2. State whether the penetration depth of the microwave radiation into water increases, decreases or remains the same with temperature.
3. State whether the penetration depth of the microwave radiation into soup (dilute salt solution) increases, decreases or remains the same with temperature.`,
          answer:
            '1. $z_{1/2} \\approx 12\\ \\text{mm}$. 2. Pure water: the penetration depth increases with temperature. 3. Soup: the penetration depth decreases with temperature.',
          principle:
            'The half-depth follows from $I(z_{1/2}) = I(0)/2$; since $z_{1/2} = c\\sqrt{\\varepsilon_r}\\ln 2/(\\omega\\varepsilon_\\ell)$, the temperature trend is fixed by how $\\varepsilon_\\ell$ and $\\varepsilon_r$ vary.',
          solution: `1. The absorbed power per unit volume is proportional to $I(z)$, so $I(z_{1/2}) = I(0)/2$ gives
$$z_{1/2} = \\frac{c\\ln 2}{\\omega\\sqrt{\\varepsilon_r}\\tan\\delta} = \\frac{c\\sqrt{\\varepsilon_r}\\ln 2}{\\omega\\varepsilon_\\ell}.$$
With $\\varepsilon_r \\approx 78$, $\\varepsilon_\\ell \\approx 10$ and $\\omega = 2\\pi(2.45\\times10^{9})\\ \\text{s}^{-1}$,
$$z_{1/2} = \\frac{(3.0\\times10^{8})\\sqrt{78}\\,\\ln 2}{(2\\pi\\cdot2.45\\times10^{9})(10)} \\approx 1.2\\times10^{-2}\\ \\text{m} \\approx 12\\ \\text{mm}.$$

2. For pure water, $\\varepsilon_\\ell$ falls much faster with temperature than $\\sqrt{\\varepsilon_r}$ does, so $z_{1/2} \\propto \\sqrt{\\varepsilon_r}/\\varepsilon_\\ell$ increases with temperature: the radiation penetrates deeper.

3. For the soup, $\\varepsilon_\\ell$ increases with temperature while $\\varepsilon_r$ decreases, so $z_{1/2}$ decreases with temperature: the radiation is absorbed closer to the surface.`,
          rubric: [
            r('B0.1', 'Uses $I(z_{1/2}) = I(0)/2$ to write $z_{1/2} = c\\sqrt{\\varepsilon_r}\\ln 2/(\\omega\\varepsilon_\\ell)$.'),
            r('M0.2', 'Reads $\\varepsilon_r \\approx 78$ and $\\varepsilon_\\ell \\approx 10$ at $20^\\circ\\text{C}$ and substitutes them with $\\omega = 2\\pi\\cdot2.45\\times10^{9}\\ \\text{s}^{-1}$.'),
            r('A0.1', 'Obtains $z_{1/2} \\approx 12\\ \\text{mm}$.'),
            r('A0.3', 'States the three trends: water increases, soup decreases, with $z_{1/2} \\propto \\sqrt{\\varepsilon_r}/\\varepsilon_\\ell$ as the reason.')
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Th3 - Thermoacoustic Engine',
      marks: 10,
      stem: `A thermoacoustic engine is a device that converts heat into acoustic power, or sound waves, a form of mechanical work. Like many other heat machines, it can be operated in reverse to become a refrigerator, using sound to pump heat from a cold to a hot reservoir. High operating frequencies reduce heat conduction and eliminate the need for any working-chamber confinement. Unlike many other engine types, the thermoacoustic engine has no moving parts except the working fluid itself.

The efficiencies of thermoacoustic machines are typically lower than those of other engine types, but they have advantages in setup and maintenance costs. This creates opportunities for renewable-energy applications such as solar-thermal power plants and the utilization of waste heat. Our analysis focuses on the creation of acoustic energy within the system, ignoring the extraction or conversion for powering external devices.

**Part A: Sound wave in a closed tube (3.7 points).** Consider a thermally insulating tube of length $L$ and cross-sectional area $S$, whose axis lies along the $x$ direction. The two ends of the tube are located at $x = 0$ and $x = L$. The tube is filled with an ideal gas and is sealed on both ends. At equilibrium the gas has temperature $T_0$, pressure $p_0$ and mass density $\\rho_0$. Assume that viscosity can be ignored and that the gas motion is only in the $x$ direction. The gas properties are uniform in the perpendicular $y$ and $z$ directions. (Figure 1 of the original paper is a sketch of this tube with the $x$ axis along it.)

**Part B: Sound wave amplification induced by external thermal contact (6.3 points).** A stack of thin, well-spaced solid plates is placed inside the tube. The plates are aligned parallel to the tube axis so as not to obstruct the flow of gas along the tube. The center of the stack is at $x_0 = L/4$, and it spans a width $\\ell \\ll L$ along the tube axis, filling its entire cross section. The right and left edges of the stack are held at a temperature difference $\\tau$. The left edge of the stack, at $x_H = x_0 - \\ell/2$, is held by an external thermal reservoir at temperature $T_H = T_0 + \\tau/2$, and its right edge, at $x_C = x_0 + \\ell/2$, is held at $T_C = T_0 - \\tau/2$. The plate stack allows a slight longitudinal heat flow that maintains a constant temperature gradient between its edges, such that
$$T_{\\rm plate}(x) = T_0 - \\frac{x - x_0}{\\ell}\\tau .$$
(Figure 3 of the original paper sketches the tube with the hot reservoir on the left, the cold reservoir on the right and the plate stack between them.)

To analyze the effect of the thermal contact between the plate stack and the gas on the sound waves in the tube, make the following assumptions:
- As in Part A, all changes to the thermodynamic properties are small compared to the unperturbed values.
- The system operates in the fundamental standing-wave mode of the longest possible wavelength. It is only slightly modified by the presence of the plate stack.
- The stack is much shorter than the wavelength, $\\ell \\ll \\lambda_{\\max}$, and can be positioned far enough from both displacement and pressure nodes that the displacement $u(x,t) \\approx u(x_0,t)$ and the pressure $p(x,t) \\approx p(x_0,t)$ may be considered uniform over the entire length of the stack.
- We may neglect any edge effects caused by parcels moving in and out of the stack.
- The temperature difference between the ends of the plate stack, i.e. between the hot and the cold reservoirs, is small compared to the absolute temperature: $\\tau \\ll T_0$.
- Heat conduction through the stack, through the gas and along the tube are all negligible. The only significant sources of heat transfer are convection due to the motion of the gas and conduction between the gas and the stack.`,
      parts: [
        {
          label: 'A.1',
          marks: 0.3,
          prompt: `When a standing sound wave forms, the gas elements oscillate in the $x$ direction with angular frequency $\\omega$. The amplitude of the oscillations depends on each element's equilibrium position $x$ along the tube. The longitudinal displacement of each gas element from its equilibrium position $x$ is
$$u(x,t) = a\\sin(kx)\\cos(\\omega t) = u_1(x)\\cos(\\omega t),$$
where $a \\ll L$ is a positive constant, $k = 2\\pi/\\lambda$ is the wavenumber and $\\lambda$ is the wavelength. What is the maximum possible wavelength $\\lambda_{\\max}$ in this system?`,
          answer:
            '$\\lambda_{\\max} = 2L$.',
          principle:
            'The gas cannot move through the sealed ends, so the displacement must vanish at $x = 0$ and $x = L$; the longest wave that fits has one half-wavelength across the tube.',
          solution: `The boundary conditions are $u(0,t) = u(L,t) = 0$. The first gives $\\sin(0) = 0$ automatically, and the second requires
$$\\sin(kL) = 0 \\quad\\Longrightarrow\\quad kL = \\pi, 2\\pi, \\ldots$$
The largest wavelength corresponds to the smallest wavenumber, $k = \\pi/L$, hence
$$\\lambda_{\\max} = \\frac{2\\pi}{k} = 2L .$$`,
          rubric: [
            r('B0.1', 'Imposes the boundary conditions $u(0,t) = u(L,t) = 0$.'),
            r('M0.1', 'Obtains $\\sin(kL) = 0$ and the lowest allowed wavenumber $k = \\pi/L$.'),
            r('A0.1', 'Obtains $\\lambda_{\\max} = 2L$.')
          ]
        },
        {
          label: 'A.2',
          marks: 0.5,
          prompt: `We assume throughout the question an oscillation mode of $\\lambda = \\lambda_{\\max}$. Consider a narrow parcel of gas, at rest between $x$ and $x + \\Delta x$ ($\\Delta x \\ll L$). As a result of the displacement wave of A.1, the parcel oscillates along the $x$ axis and undergoes changes in volume and other thermodynamic properties. Assume all these changes to be small compared with the unperturbed values.

The parcel volume $V(x,t)$ oscillates around the equilibrium value $V_0 = S\\Delta x$ and has the form
$$V(x,t) = V_0 + V_1(x)\\cos(\\omega t).$$
Obtain an expression for $V_1(x)$ in terms of $V_0$, $a$, $k$ and $x$.`,
          answer:
            '$V_1(x) = akV_0\\cos(kx)$.',
          principle:
            'The volume of a parcel changes because its two faces are displaced by different amounts; to first order the relative volume change is the gradient of the displacement, $\\partial u/\\partial x$.',
          solution: `The two faces of the parcel move to $x + u(x,t)$ and $x + \\Delta x + u(x + \\Delta x,t)$, so
$$V(x,t) = S\\left[\\Delta x + u(x + \\Delta x,t) - u(x,t)\\right] = S\\Delta x\\left(1 + \\frac{\\partial u}{\\partial x}\\right) = V_0\\left(1 + \\frac{\\partial u}{\\partial x}\\right).$$
With $u = a\\sin(kx)\\cos(\\omega t)$,
$$\\frac{\\partial u}{\\partial x} = ak\\cos(kx)\\cos(\\omega t),$$
hence
$$V(x,t) = V_0 + akV_0\\cos(kx)\\cos(\\omega t) \\quad\\Longrightarrow\\quad V_1(x) = akV_0\\cos(kx).$$`,
          rubric: [
            r('B0.1', 'Writes $V = S[\\Delta x + u(x + \\Delta x,t) - u(x,t)]$.'),
            r('M0.2', 'Linearizes the difference and identifies the relative volume change with $\\partial u/\\partial x$.'),
            r('A0.2', 'Obtains $V_1(x) = akV_0\\cos(kx)$.')
          ]
        },
        {
          label: 'A.3',
          marks: 0.7,
          prompt: `Assume that the total pressure of the gas, as a result of the sound wave, takes the approximate form
$$p(x,t) = p_0 - p_1(x)\\cos(\\omega t).$$
Considering the forces acting on the parcel of gas, compute the amplitude $p_1(x)$ of the pressure oscillation to leading order, in terms of the position $x$, the equilibrium density $\\rho_0$, the displacement amplitude $a$ and the wave parameters $k$ and $\\omega$.`,
          answer:
            '$p_1(x) = \\dfrac{\\rho_0a\\omega^{2}}{k}\\cos(kx)$.',
          principle:
            'Newton\'s second law for a gas parcel, $\\rho_0\\,\\ddot{u} = -\\partial p/\\partial x$, relates the pressure gradient to the acceleration of the displacement.',
          solution: `The net force on the parcel is $-S\\,[p(x + \\Delta x,t) - p(x,t)] \\approx -S\\,\\Delta x\\,\\partial p/\\partial x = -V_0\\,\\partial p/\\partial x$, and its mass is $\\rho_0V_0$. Newton's second law gives
$$\\rho_0\\ddot{u} = -\\frac{\\partial p}{\\partial x}.$$
Now $\\ddot{u} = -a\\omega^{2}\\sin(kx)\\cos(\\omega t)$ and $p = p_0 - p_1(x)\\cos(\\omega t)$, so
$$\\frac{\\partial p}{\\partial x} = -\\frac{dp_1}{dx}\\cos(\\omega t).$$
Substituting,
$$-\\rho_0a\\omega^{2}\\sin(kx)\\cos(\\omega t) = \\frac{dp_1}{dx}\\cos(\\omega t) \\quad\\Longrightarrow\\quad \\frac{dp_1}{dx} = -\\rho_0a\\omega^{2}\\sin(kx),$$
and integrating (the integration constant is zero because the sealed tube admits no uniform pressure oscillation),
$$p_1(x) = \\frac{\\rho_0a\\omega^{2}}{k}\\cos(kx).$$`,
          rubric: [
            r('B0.2', 'Applies Newton\'s second law to the parcel, $\\rho_0\\ddot{u} = -\\partial p/\\partial x$, and identifies the parcel mass and net force.'),
            r('M0.3', 'Differentiates $u$ twice and $p$ once to relate $p_1$ to $u$.'),
            r('A0.2', 'Obtains $p_1(x) = \\rho_0a\\omega^{2}\\cos(kx)/k$.')
          ]
        },
        {
          label: 'A.4',
          marks: 0.3,
          prompt:
            'At acoustic frequencies the thermal conductivity of the gas can be neglected. Treat the expansion and contraction of gas parcels as purely adiabatic, satisfying $pV^{\\gamma} = \\text{const}$, where $\\gamma$ is the adiabatic constant.\n\nUse the relation above and the results of the previous tasks to obtain an expression for the speed of sound waves $c = \\omega/k$ in the tube, to first order. Express your answer in terms of $p_0$, $\\rho_0$ and the adiabatic constant $\\gamma$.',
          answer:
            '$c = \\sqrt{\\dfrac{\\gamma p_0}{\\rho_0}}$.',
          principle:
            'Adiabatic pressure and volume changes are related by $\\delta p/p_0 = -\\gamma\\,\\delta V/V_0$; combining this with the kinematic results of A.2 and A.3 gives the dispersion relation $\\omega = k\\sqrt{\\gamma p_0/\\rho_0}$.',
          solution: `For an adiabatic change of a parcel, $pV^{\\gamma} = \\text{const}$ gives, to first order,
$$\\frac{p_1}{p_0} = \\gamma\\frac{V_1}{V_0}.$$
Substituting $V_1/V_0 = ak\\cos(kx)$ and $p_1/p_0 = \\rho_0a\\omega^{2}\\cos(kx)/(kp_0)$,
$$\\frac{\\rho_0\\omega^{2}}{kp_0} = \\gamma k \\quad\\Longrightarrow\\quad \\omega^{2} = \\frac{\\gamma p_0}{\\rho_0}k^{2}.$$
Therefore
$$c = \\frac{\\omega}{k} = \\sqrt{\\frac{\\gamma p_0}{\\rho_0}}.$$`,
          rubric: [
            r('B0.1', 'Uses the adiabatic relation $p_1/p_0 = \\gamma V_1/V_0$ to first order.'),
            r('M0.1', 'Substitutes the results of A.2 and A.3 and cancels $a\\cos(kx)$ and $k$.'),
            r('A0.1', 'Obtains $c = \\sqrt{\\gamma p_0/\\rho_0}$.')
          ]
        },
        {
          label: 'A.5',
          marks: 0.7,
          prompt: `The change in the gas temperature due to the adiabatic expansion and contraction, as a result of the sound wave, takes the form
$$T(x,t) = T_0 - T_1(x)\\cos(\\omega t).$$
Compute the amplitude $T_1(x)$ of the temperature oscillations in terms of $T_0$, $\\gamma$, $a$, $k$ and $x$.`,
          answer:
            '$T_1(x) = ak(\\gamma - 1)T_0\\cos(kx)$.',
          principle:
            'For an ideal gas $T \\propto pV$, so the relative temperature change is the sum of the relative pressure and volume changes; with an adiabatic relation these combine to $-(\\gamma - 1)$ times the relative volume change.',
          solution: `For an ideal gas $T \\propto pV$, so to first order
$$\\frac{\\delta T}{T_0} = \\frac{\\delta p}{p_0} + \\frac{\\delta V}{V_0}.$$
With $\\delta p/p_0 = -\\gamma\\,\\delta V/V_0$ from the adiabatic relation,
$$\\frac{\\delta T}{T_0} = -(\\gamma - 1)\\frac{\\delta V}{V_0}.$$
Now $\\delta V = V_1\\cos(\\omega t)$ and $\\delta T = -T_1\\cos(\\omega t)$, so
$$T_1 = (\\gamma - 1)T_0\\frac{V_1}{V_0} = ak(\\gamma - 1)T_0\\cos(kx).$$`,
          rubric: [
            r('B0.2', 'Uses $T \\propto pV$ for an ideal gas, so $\\delta T/T_0 = \\delta p/p_0 + \\delta V/V_0$.'),
            r('M0.3', 'Substitutes the adiabatic relation and the result of A.2 to express $\\delta T/T_0$ through $V_1/V_0$.'),
            r('A0.2', 'Obtains $T_1(x) = ak(\\gamma - 1)T_0\\cos(kx)$.')
          ]
        },
        {
          label: 'A.6',
          marks: 1.2,
          prompt: `For the purpose of this task only, assume a weak thermal interaction between the tube and the gas. As a result, the standing sound wave remains almost unchanged, but the gas can exchange a small amount of heat with the tube. The heating due to viscosity can be neglected.

Figure 2 of the original paper shows the tube with point A at the left end ($x = 0$), point B at the center ($x = L/2$) and point C at the right end ($x = L$). For each of these points, state whether the temperature of the tube at that point will increase, decrease or remain the same over a long time.`,
          answer:
            'The tube temperature increases at A and C and decreases at B.',
          principle:
            'A parcel is colder than average during the half-cycle in which it moves away from the nearest end and hotter when it returns; it therefore absorbs heat from the tube near the center and releases it near the ends.',
          solution: `From A.5, $T_1(x) = ak(\\gamma - 1)T_0\\cos(kx)$ with $k = \\pi/L$.

For $0 < x < L/2$, $\\sin(kx) > 0$, so a parcel moving to the right ($u > 0$) has $\\cos(\\omega t) > 0$ and, since $\\cos(kx) > 0$, is colder than average: $T = T_0 - T_1\\cos(\\omega t) < T_0$. It absorbs heat from the tube while moving away from the left end and releases it while moving back towards A. The tube near A is therefore heated.

For $L/2 < x < L$, $\\cos(kx) < 0$, so a parcel moving to the right, i.e. towards C, is hotter than average and releases heat near C; it absorbs heat while moving back towards the center. The tube near C is therefore heated as well.

Near B, parcels arriving from the left half are cold when they move right, and parcels arriving from the right half are cold when they move left. They absorb heat from the tube there and release it further away, so the tube near B cools down.

Hence the temperature of the tube increases at A and C and decreases at B.`,
          rubric: [
            r('B0.3', 'Uses $T_1(x) = ak(\\gamma - 1)T_0\\cos(kx)$ with $k = \\pi/L$ and relates the sign of $T - T_0$ to the direction of motion through $u(x,t) = a\\sin(kx)\\cos(\\omega t)$.'),
            r('M0.4', 'Analyses the left half: parcels move right when cold and left when hot, so they absorb heat near the center and release it near A.'),
            r('M0.3', 'Analyses the right half: parcels move right (towards C) when hot and left (towards the center) when cold.'),
            r('A0.2', 'Concludes that A and C are heated while B is cooled.')
          ]
        },
        {
          label: 'B.1',
          marks: 0.4,
          prompt: `Consider a specific parcel of gas in the region of the stack, originally at $x_0 = L/4$. As the parcel moves within the stack, the local temperature of the nearby part of the stack changes as follows:
$$T_{\\rm env}(t) = T_0 - T_{\\rm st}\\cos(\\omega t).$$
Express $T_{\\rm st}$ in terms of $a$, $\\tau$ and $\\ell$.`,
          answer:
            '$T_{\\rm st} = \\dfrac{a\\tau}{\\ell\\sqrt{2}}$ (in general $T_{\\rm st} = \\dfrac{a\\tau}{\\ell}\\sin(kx_0)$).',
          principle:
            'The parcel samples the stack temperature at its instantaneous position $x_0 + u(x_0,t)$; expanding the linear stack profile to first order gives the oscillation amplitude of the environment temperature.',
          solution: `The parcel is at $x_0 + u(x_0,t)$, so it sees
$$T_{\\rm env}(t) = T_{\\rm plate}(x_0 + u(x_0,t)) = T_0 - \\frac{\\tau}{\\ell}\\,u(x_0,t).$$
With $u(x_0,t) = a\\sin(kx_0)\\cos(\\omega t)$,
$$T_{\\rm st} = \\frac{a\\tau}{\\ell}\\sin(kx_0).$$
Since $x_0 = L/4$ and $k = 2\\pi/\\lambda_{\\max} = \\pi/L$, $kx_0 = \\pi/4$ and $\\sin(kx_0) = 1/\\sqrt{2}$, hence
$$T_{\\rm st} = \\frac{a\\tau}{\\ell\\sqrt{2}} .$$`,
          rubric: [
            r('B0.1', 'Writes $T_{\\rm env}(t) = T_{\\rm plate}(x_0 + u(x_0,t))$ and expands the plate profile to first order.'),
            r('M0.1', 'Substitutes $u(x_0,t) = a\\sin(kx_0)\\cos(\\omega t)$ and evaluates $\\sin(kx_0) = \\sin(\\pi/4) = 1/\\sqrt{2}$.'),
            r('A0.2', 'Obtains $T_{\\rm st} = a\\tau/(\\ell\\sqrt{2})$.')
          ]
        },
        {
          label: 'B.2',
          marks: 1,
          prompt:
            'Above which critical temperature difference $\\tau_{\\rm cr}$ will the gas be conveying heat from the hot reservoir to the cold one? Express $\\tau_{\\rm cr}$ in terms of $T_0$, $\\gamma$, $k$ and $\\ell$.',
          answer:
            '$\\tau_{\\rm cr} = k\\ell(\\gamma - 1)T_0$.',
          principle:
            'Heat is pumped from hot to cold when the parcel is colder than its surroundings while moving away from the hot side and hotter while moving towards it, i.e. when the stack temperature amplitude exceeds the gas temperature amplitude, $T_{\\rm st} > T_1$.',
          solution: `The gas conveys heat from the hot reservoir to the cold one if the parcels are colder than the environment when $u(x_0,t) < 0$ and hotter when $u(x_0,t) > 0$. Since both $T_{\\rm env}$ and $T$ oscillate in phase with $\\cos(\\omega t)$, this requires
$$T_{\\rm st} > T_1 .$$
Using the results of A.5 and B.1 at $x_0 = L/4$,
$$\\frac{a\\tau_{\\rm cr}}{\\ell}\\sin(kx_0) = ak(\\gamma - 1)T_0\\cos(kx_0).$$
With $kx_0 = \\pi/4$ the factors $a$ and $1/\\sqrt{2}$ cancel, giving
$$\\tau_{\\rm cr} = k\\ell(\\gamma - 1)T_0 .$$`,
          rubric: [
            r('B0.3', 'States the condition for heat transport from hot to cold: the parcel must be colder than the stack when moving towards the hot side, i.e. $T_{\\rm st} > T_1$.'),
            r('M0.3', 'Substitutes $T_1 = ak(\\gamma - 1)T_0\\cos(kx_0)$ and $T_{\\rm st} = (a\\tau/\\ell)\\sin(kx_0)$ at $x_0 = L/4$.'),
            r('M0.2', 'Cancels $a$ and the common factor $\\sin(\\pi/4) = \\cos(\\pi/4) = 1/\\sqrt{2}$.'),
            r('A0.2', 'Obtains $\\tau_{\\rm cr} = k\\ell(\\gamma - 1)T_0$.')
          ]
        },
        {
          label: 'B.3',
          marks: 0.8,
          prompt:
            'Obtain the general approximate expression for the heat flow $dQ/dt$ into a small parcel of gas as a linear function of its volume and pressure change rates. Express your answer in terms of the rate of volume change $dV/dt$, the rate of pressure change $dp/dt$, the unperturbed equilibrium values $p_0$ and $V_0$, and the adiabatic index $\\gamma$. (You may use the expression for the molar heat capacity at constant volume $c_v = R/(\\gamma - 1)$, where $R$ is the gas constant.)',
          answer:
            '$\\dfrac{dQ}{dt} = \\dfrac{V_0}{\\gamma - 1}\\dfrac{dp}{dt} + \\dfrac{\\gamma p_0}{\\gamma - 1}\\dfrac{dV}{dt}$.',
          principle:
            'The first law for the parcel, $dQ = dE + p\\,dV$, together with $E = pV/(\\gamma - 1)$ for an ideal gas, gives the heat flow in terms of $dp/dt$ and $dV/dt$.',
          solution: `The internal energy of the parcel is $E = \\frac{pV}{\\gamma - 1}$ (equivalently $E = n c_v T$ with $c_v = R/(\\gamma - 1)$). The first law gives
$$\\frac{dQ}{dt} = \\frac{dE}{dt} + p\\frac{dV}{dt} = \\frac{1}{\\gamma - 1}\\frac{d}{dt}(pV) + p\\frac{dV}{dt},$$
so
$$\\frac{dQ}{dt} = \\frac{1}{\\gamma - 1}V\\frac{dp}{dt} + \\frac{\\gamma}{\\gamma - 1}p\\frac{dV}{dt}.$$
To leading order $p \\approx p_0$ and $V \\approx V_0$, hence
$$\\frac{dQ}{dt} = \\frac{V_0}{\\gamma - 1}\\frac{dp}{dt} + \\frac{\\gamma p_0}{\\gamma - 1}\\frac{dV}{dt}.$$`,
          rubric: [
            r('B0.2', 'Writes the first law for the parcel, $dQ/dt = dE/dt + p\\,dV/dt$, and the internal energy $E = pV/(\\gamma - 1)$.'),
            r('M0.3', 'Expands $d(pV)/dt = V\\,dp/dt + p\\,dV/dt$ and collects the two terms.'),
            r('A0.3', 'Replaces $p$ and $V$ by $p_0$ and $V_0$ and obtains $dQ/dt = \\frac{V_0}{\\gamma - 1}\\frac{dp}{dt} + \\frac{\\gamma p_0}{\\gamma - 1}\\frac{dV}{dt}$.')
          ]
        },
        {
          label: 'B.4',
          marks: 1.9,
          prompt: `The limited heat flow rate between the parcel and the stack causes a phase difference between the pressure and volume oscillations of the parcel. Let the heat flux into the parcel from the stack be proportional to the temperature difference between the parcel and the neighboring element of the stack, given approximately by
$$\\frac{dQ}{dt} = -\\beta V_0\\left(T_{\\rm st} - T_1\\right)\\cos(\\omega t),$$
where $T_1$ and $T_{\\rm st}$ are the temperature oscillation amplitudes of the gas parcel and the neighboring stack from A.5 and B.1, respectively, and $\\beta > 0$ is a constant. Assume that at the machine's operating frequencies the change in gas temperature as a result of this heat flow is insignificant compared with both $T_1$ and $T_{\\rm st}$.

In order to calculate work, consider a change to the volume of the moving parcel as a result of the thermal contact with the stack. Write the pressure and the volume of the parcel under the stack's influence in the form
$$p = p_0 + p_a\\sin(\\omega t) - p_b\\cos(\\omega t), \\qquad V = V_0 + V_a\\sin(\\omega t) + V_b\\cos(\\omega t).$$
Given $p_a$ and $p_b$, find the coefficients $V_a$ and $V_b$. Express your answer in terms of $p_a$, $p_b$, $p_0$, $V_0$, $\\gamma$, $\\tau$, $\\tau_{\\rm cr}$, $\\beta$, $\\omega$, $a$ and $\\ell$.`,
          answer: `$V_b = \\dfrac{V_0}{\\gamma p_0}p_b$ and
$$V_a = -\\frac{V_0}{\\gamma p_0}\\left[p_a + \\frac{\\gamma - 1}{\\omega}\\beta\\left(T_{\\rm st} - T_1\\right)\\right] = -\\frac{V_0}{\\gamma p_0}\\left[p_a + \\frac{\\gamma - 1}{\\omega}\\beta\\frac{a}{\\ell\\sqrt{2}}\\left(\\tau - \\tau_{\\rm cr}\\right)\\right].$$`,
          principle:
            'Substituting the sinusoidal forms into the first-law expression of B.3 and equating the coefficients of $\\sin(\\omega t)$ and $\\cos(\\omega t)$ separately gives two linear equations for $V_a$ and $V_b$.',
          solution: `Insert $p$ and $V$ into the result of B.3. Since
$$\\frac{dp}{dt} = \\omega\\left[p_a\\cos(\\omega t) + p_b\\sin(\\omega t)\\right], \\qquad \\frac{dV}{dt} = \\omega\\left[V_a\\cos(\\omega t) - V_b\\sin(\\omega t)\\right],$$
the coefficients of $\\cos(\\omega t)$ and $\\sin(\\omega t)$ give, respectively,
$$\\frac{1}{\\gamma - 1}V_0p_a\\omega + \\frac{\\gamma}{\\gamma - 1}p_0V_a\\omega = -\\beta V_0\\left(T_{\\rm st} - T_1\\right),$$
$$\\frac{1}{\\gamma - 1}V_0p_b\\omega - \\frac{\\gamma}{\\gamma - 1}p_0V_b\\omega = 0 .$$
The second equation gives
$$V_b = \\frac{V_0}{\\gamma p_0}p_b .$$
The first gives
$$V_a = -\\frac{V_0}{\\gamma p_0}\\left[p_a + \\frac{\\gamma - 1}{\\omega}\\beta\\left(T_{\\rm st} - T_1\\right)\\right].$$
From B.1 and B.2,
$$T_{\\rm st} - T_1 = \\frac{a}{\\ell\\sqrt{2}}\\left(\\tau - \\tau_{\\rm cr}\\right),$$
hence
$$V_a = -\\frac{V_0}{\\gamma p_0}\\left[p_a + \\frac{\\gamma - 1}{\\omega}\\beta\\frac{a}{\\ell\\sqrt{2}}\\left(\\tau - \\tau_{\\rm cr}\\right)\\right].$$`,
          rubric: [
            r('B0.3', 'Substitutes the sinusoidal forms of $p$ and $V$ into the heat-flow expression of B.3 and writes $dp/dt$ and $dV/dt$ explicitly.'),
            r('M0.5', 'Separates the coefficients of $\\cos(\\omega t)$ and $\\sin(\\omega t)$ into two independent equations.'),
            r('A0.3', 'Solves the sine equation for $V_b = p_bV_0/(\\gamma p_0)$.'),
            r('M0.4', 'Uses $T_{\\rm st} - T_1 = (a/(\\ell\\sqrt{2}))(\\tau - \\tau_{\\rm cr})$ from B.1 and B.2.'),
            r('A0.4', 'Solves the cosine equation for $V_a = -\\frac{V_0}{\\gamma p_0}\\left[p_a + \\frac{\\gamma - 1}{\\omega}\\beta\\frac{a}{\\ell\\sqrt{2}}(\\tau - \\tau_{\\rm cr})\\right]$.')
          ]
        },
        {
          label: 'B.5',
          marks: 0.8,
          prompt:
            'Obtain an approximate expression for the acoustic work per unit volume $w$ produced by the gas parcel over one cycle. Integrate over the volume of the stack to obtain the total work $W_{\\rm tot}$ generated by the gas over one cycle. Express $W_{\\rm tot}$ in terms of $\\gamma$, $\\tau$, $\\tau_{\\rm cr}$, $\\beta$, $\\omega$, $a$, $k$ and $S$.',
          answer:
            '$w = \\dfrac{\\pi}{V_0}\\left(p_aV_b - p_bV_a\\right)$, and $W_{\\rm tot} = \\dfrac{\\pi}{2\\omega}(\\gamma - 1)\\beta k a^{2}S\\left(\\tau - \\tau_{\\rm cr}\\right)$.',
          principle:
            'The work done by the parcel in one cycle is $\\oint p\\,dV$; only the out-of-phase components survive the time average, and to leading order $p_a \\approx 0$, so the work reduces to $-\\pi p_bV_a/V_0$.',
          solution: `The work per unit volume over one cycle is $w = \\frac{1}{V_0}\\oint p\\,dV$. With the forms of B.4,
$$\\oint p\\,dV = \\pi\\left(p_aV_b - p_bV_a\\right),$$
because $\\langle\\sin\\omega t\\cos\\omega t\\rangle = 0$ and $\\langle\\sin^{2}\\omega t\\rangle = \\langle\\cos^{2}\\omega t\\rangle = \\frac{1}{2}$. Thus
$$w = \\frac{\\pi}{V_0}\\left(p_aV_b - p_bV_a\\right).$$
Substituting $V_a$ and $V_b$ from B.4,
$$w = \\frac{\\pi}{\\gamma p_0}\\left[2p_ap_b + p_b\\frac{\\gamma - 1}{\\omega}\\beta\\left(T_{\\rm st} - T_1\\right)\\right].$$
To leading order the pressure oscillation is the unperturbed standing wave, so $p_a \\approx 0$ and $p_b \\approx p_1(x_0) = \\frac{\\rho_0a\\omega^{2}}{k}\\cos(kx_0) = \\frac{\\rho_0a\\omega^{2}}{k\\sqrt{2}}$; the term in $p_aV_b$, which gave $2p_ap_b$, is therefore dropped. With $T_{\\rm st} - T_1 = \\frac{a}{\\ell\\sqrt{2}}(\\tau - \\tau_{\\rm cr})$,
$$w \\approx \\frac{\\pi}{\\gamma p_0}\\cdot\\frac{\\rho_0a\\omega^{2}}{k\\sqrt{2}}\\cdot\\frac{\\gamma - 1}{\\omega}\\beta\\frac{a}{\\ell\\sqrt{2}}\\left(\\tau - \\tau_{\\rm cr}\\right) = \\frac{\\pi}{2\\omega}\\frac{\\gamma - 1}{\\gamma p_0}\\frac{\\rho_0\\omega^{2}a^{2}}{k\\ell}\\beta\\left(\\tau - \\tau_{\\rm cr}\\right).$$
Using $\\gamma p_0/\\rho_0 = c^{2} = \\omega^{2}/k^{2}$, multiplying by the stack volume $S\\ell$ and simplifying,
$$W_{\\rm tot} = \\frac{\\pi}{2\\omega}(\\gamma - 1)\\beta k a^{2}S\\left(\\tau - \\tau_{\\rm cr}\\right).$$`,
          rubric: [
            r('B0.2', 'Writes the work per unit volume as $w = \\frac{1}{V_0}\\oint p\\,dV$ and performs the cycle integral.'),
            r('M0.3', 'Uses $\\langle\\sin^{2}\\omega t\\rangle = \\langle\\cos^{2}\\omega t\\rangle = 1/2$ and $\\langle\\sin\\omega t\\cos\\omega t\\rangle = 0$ to obtain $\\oint p\\,dV = \\pi(p_aV_b - p_bV_a)$.'),
            r('M0.1', 'Uses the unperturbed standing wave, $p_a \\approx 0$ and $p_b \\approx p_1(x_0) = \\rho_0a\\omega^{2}/(k\\sqrt{2})$, so the term $p_aV_b$ is dropped.'),
            r('A0.2', 'Obtains $W_{\\rm tot} = \\frac{\\pi}{2\\omega}(\\gamma - 1)\\beta k a^{2}S(\\tau - \\tau_{\\rm cr})$.')
          ]
        },
        {
          label: 'B.6',
          marks: 0.8,
          prompt:
            'Obtain an approximate expression for the heat $Q_{\\rm tot}$ transported from the left side of the plane $x = x_0$ to the right, over a cycle. Express your answer in terms of $\\tau$, $\\tau_{\\rm cr}$, $\\beta$, $\\omega$, $a$, $S$ and $\\ell$. (Hint: weight the heat flow of a parcel by its displacement and divide by the parcel length.)',
          answer:
            '$Q_{\\rm tot} = \\dfrac{\\pi}{2\\omega}\\beta\\left(\\tau - \\tau_{\\rm cr}\\right)\\dfrac{a^{2}S}{\\ell}$.',
          principle:
            'The heat transported by convection is the heat exchanged by a parcel weighted by its displacement; averaging the heat-flow rate multiplied by $u$ over one cycle picks out the in-phase component.',
          solution: `The heat conveyed by a parcel over one cycle is obtained by weighting the heat flow rate with the displacement and dividing by the parcel length,
$$Q_{\\rm tot} = \\frac{1}{\\Delta x}\\oint\\frac{dQ}{dt}\\,u\\,dt .$$
To leading order $dQ/dt = -\\beta V_0(T_{\\rm st} - T_1)\\cos(\\omega t)$ and the undisturbed displacement is $u(x_0,t) = \\frac{a}{\\sqrt{2}}\\cos(\\omega t)$. Hence
$$Q_{\\rm tot} = -\\frac{\\beta V_0}{\\Delta x}\\left(T_{\\rm st} - T_1\\right)\\frac{a}{\\sqrt{2}}\\oint\\cos^{2}(\\omega t)\\,dt,$$
and with $\\oint\\cos^{2}(\\omega t)\\,dt = \\frac{\\pi}{\\omega}$,
$$Q_{\\rm tot} = -\\frac{\\pi}{\\omega}\\frac{\\beta V_0}{\\Delta x}\\left(T_{\\rm st} - T_1\\right)\\frac{a}{\\sqrt{2}}.$$
Using $\\Delta x = V_0/S$ and $T_{\\rm st} - T_1 = \\frac{a}{\\ell\\sqrt{2}}(\\tau - \\tau_{\\rm cr})$, the magnitude of the heat transported from the hot side to the cold side is
$$Q_{\\rm tot} = \\frac{\\pi}{2\\omega}\\beta\\left(\\tau - \\tau_{\\rm cr}\\right)\\frac{a^{2}S}{\\ell}.$$`,
          rubric: [
            r('B0.2', 'Writes the convected heat as $Q_{\\rm tot} = \\frac{1}{\\Delta x}\\oint (dQ/dt)\\,u\\,dt$ and identifies $\\Delta x = V_0/S$.'),
            r('M0.3', 'Substitutes $dQ/dt \\propto \\cos(\\omega t)$, $u = (a/\\sqrt{2})\\cos(\\omega t)$ and evaluates $\\oint\\cos^{2}(\\omega t)\\,dt = \\pi/\\omega$.'),
            r('M0.1', 'Uses $T_{\\rm st} - T_1 = \\frac{a}{\\ell\\sqrt{2}}(\\tau - \\tau_{\\rm cr})$ from B.1 and B.2.'),
            r('A0.2', 'Obtains $Q_{\\rm tot} = \\frac{\\pi}{2\\omega}\\beta(\\tau - \\tau_{\\rm cr})a^{2}S/\\ell$.')
          ]
        },
        {
          label: 'B.7',
          marks: 0.6,
          prompt:
            'Find the efficiency $\\eta$ of the thermoacoustic engine. The efficiency is defined as the ratio of the generated acoustic work to the heat drawn from the hot reservoir. Express your answer in terms of the temperature difference $\\tau$ between the hot and the cold reservoir, the critical temperature difference $\\tau_{\\rm cr}$ and the Carnot efficiency $\\eta_c = 1 - T_C/T_H$.',
          answer:
            '$\\eta = (\\gamma - 1)k\\ell = \\dfrac{\\tau_{\\rm cr}}{T_0} = \\dfrac{\\tau_{\\rm cr}}{\\tau}\\,\\eta_c$.',
          principle:
            'The efficiency is the ratio of the results of B.5 and B.6; using $\\tau_{\\rm cr} = k\\ell(\\gamma - 1)T_0$ and $\\eta_c = \\tau/T_0$ for small $\\tau$ expresses it as a fraction of the Carnot efficiency.',
          solution: `Dividing the work of B.5 by the heat of B.6,
$$\\eta = \\frac{W_{\\rm tot}}{Q_{\\rm tot}} = (\\gamma - 1)k\\ell .$$
From B.2, $\\tau_{\\rm cr} = k\\ell(\\gamma - 1)T_0$, so
$$\\eta = \\frac{\\tau_{\\rm cr}}{T_0}.$$
The Carnot efficiency between $T_H = T_0 + \\tau/2$ and $T_C = T_0 - \\tau/2$ is, for $\\tau \\ll T_0$,
$$\\eta_c = 1 - \\frac{T_C}{T_H} = \\frac{\\tau}{T_0 + \\tau/2} \\approx \\frac{\\tau}{T_0}.$$
Therefore
$$\\eta = \\frac{\\tau_{\\rm cr}}{T_0} = \\frac{\\tau_{\\rm cr}}{\\tau}\\,\\eta_c .$$`,
          rubric: [
            r('B0.1', 'Defines $\\eta = W_{\\rm tot}/Q_{\\rm tot}$ and substitutes the results of B.5 and B.6.'),
            r('M0.2', 'Uses $\\tau_{\\rm cr} = k\\ell(\\gamma - 1)T_0$ from B.2 to rewrite $\\eta = (\\gamma - 1)k\\ell$ as $\\tau_{\\rm cr}/T_0$.'),
            r('A0.3', 'Uses $\\eta_c \\approx \\tau/T_0$ for $\\tau \\ll T_0$ and obtains $\\eta = (\\tau_{\\rm cr}/\\tau)\\eta_c$.')
          ]
        }
      ]
    }
  ]
};
