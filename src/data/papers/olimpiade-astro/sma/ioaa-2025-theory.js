/**
 * Paket Soal Terstruktur: IOAA 2025 Theory Examination
 * Source: official IOAA 2025 theory questions and solutions (content-inbox/official/ioaa).
 * All 12 problems and 81 sub-parts are included. Figures are described in words or replaced
 * by the numerical data read from them; drawing tasks are converted to labelled descriptions.
 */
const r = (code, text) => ({ code, text });

export default {
  id: 'ioaa-2025-theory',
  slug: 'ioaa-2025-theory',
  subject: 'olimpiade-astro',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  competition: 'IOAA',
  year: 2025,
  lang: 'en',
  langDisplay: 'EN',
  title: 'IOAA 2025 Theory Examination',
  topic:
    'IOAA 2025 theory exam: astronomy and astrophysics problems on celestial mechanics, gravitational waves, extragalactic jets, Galactic rotation, accretion, black holes, atmospheric optics, cosmology and stellar structure.',
  totalMarks: 300,
  instructions: `This paper reproduces all 12 problems (T01-T12) and all 81 sub-parts of the official IOAA 2025 Theory Examination, in the original order and with the original sub-part labels. The official point allocation printed beside every part is preserved; the total is 300 marks.

The original figures are not reproduced. Every part that refers to a figure is self-contained: the prompt either describes the geometry completely in words or supplies the numerical values read from the figure. In particular, the quasar image measurements (T05.1), the Galactic-rotation graph read-off (T06.2), the deuterium abundance grid (T10.3), the helium-abundance compilation (T10.6), the stellar-structure and stellar-evolution graphs (T11.1-T11.2), the black-hole temperature histories (T12.1e) and the scale-factor plot (T12.2d) are represented by explicit data or tabulations in the prompts. Drawing tasks (T09.2a, T09.4a, T09.5 and the sketch parts of T11 and T12) are answered by a complete labelled description of the required diagram, so no part depends on an unavailable image.

Use $G = 6.674 \\times 10^{-11}\\ \\text{m}^3\\ \\text{kg}^{-1}\\ \\text{s}^{-2}$, $c = 2.998 \\times 10^{8}\\ \\text{m s}^{-1}$, $M_\\odot = 1.988 \\times 10^{30}\\ \\text{kg}$, $b = 2.898 \\times 10^{-3}\\ \\text{m K}$, $\\sigma = 5.670 \\times 10^{-8}\\ \\text{W m}^{-2}\\ \\text{K}^{-4}$ and $1\\ \\text{au} = 1.496 \\times 10^{11}\\ \\text{m}$ unless a part states otherwise. Numerical answers follow the official solutions; where the official solution quotes an intermediate value with a particular rounding, that value is retained.`,
  source: {
    org: 'IOAA (International Olympiad on Astronomy and Astrophysics)',
    file: 'IOAA 2025 Theory Examination',
    license: 'Official IOAA paper',
    url: 'https://ioaastrophysics.org/resources/problems-from-past-ioaa'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'T01 - Daksha Mission',
      marks: 10,
      stem: `“Daksha” is a proposed Indian mission consisting of two satellites S1 and S2 orbiting the Earth in the same circular orbit of radius $r = 7000\\ \\text{km}$ but with a $180^\\circ$ phase difference. These satellites observe the universe in the high-energy domain (X-rays and $\\gamma$-rays). Each satellite uses several flat, rectangular detectors.

To understand how to localize a source in the sky, we use a simplified model. Assume that S1 has only two identical detectors D1 and D2, each of area $A = 0.50\\ \\text{m}^2$, attached to an opaque mount M. The detectors lie symmetrically about the $y$-axis in planes perpendicular to the $xy$-plane and make an angle $\\alpha = 120^\\circ$ with each other. D1 is on the $+x$ side and D2 is on the $-x$ side; both detector normals point away from the mount with positive $y$ components.`,
      parts: [
        {
          label: 'T01.1',
          marks: 5,
          prompt: `When observing a distant source located in the $xy$-plane, detector D1 records a power $P_1 = 2.70 \\times 10^{-10}\\ \\text{J s}^{-1}$ and detector D2 records a power $P_2 = 4.70 \\times 10^{-10}\\ \\text{J s}^{-1}$.

Estimate the angle $\\eta$ made by the position vector of the source with the positive $y$-axis, with counter-clockwise angles from the positive $y$-axis taken as positive.`,
          answer: `$\\eta = 25.1^\\circ = 0.438\\ \\text{rad}$, counter-clockwise from the positive $y$-axis.`,
          principle:
            'The power recorded by a flat detector is proportional to its projected area, $P = A F |\\hat{s}\\cdot\\hat{n}|$, where $\\hat{s}$ is the unit vector towards the source and $\\hat{n}$ is the detector normal.',
          solution: `Take the $x$-axis to the right and the $y$-axis upward. From the stated geometry the unit normals are
$$\\hat{n}_1=\\left(\\frac12,\\frac{\\sqrt3}{2}\\right),\\qquad \\hat{n}_2=\\left(-\\frac12,\\frac{\\sqrt3}{2}\\right).$$
Let $\\hat{s}=(s_x,s_y)$ be the unit vector towards the source and $F$ the source flux. Since $P=AF|\\hat{s}\\cdot\\hat{n}|$,
$$\\frac12 s_x+\\frac{\\sqrt3}{2}s_y=\\frac{P_1}{AF},\\qquad -\\frac12 s_x+\\frac{\\sqrt3}{2}s_y=\\frac{P_2}{AF}.$$
Adding and subtracting,
$$s_y=\\frac{P_1+P_2}{\\sqrt3\\,AF},\\qquad s_x=\\frac{P_1-P_2}{AF}=-\\frac{2.00\\times10^{-10}}{AF}.$$
The angle from the $+y$-axis satisfies
$$\\tan\\eta=-\\frac{s_x}{s_y}=\\frac{\\sqrt3\\,(P_2-P_1)}{P_1+P_2}
=\\frac{\\sqrt3\\times2.00}{7.40}=0.468.$$
Thus $\\eta=25.1^\\circ=0.438$ rad. Because $s_x<0$, the source lies on the $-x$ side of the $+y$-axis, which corresponds to a positive (counter-clockwise) angle $\\eta$.`,
          rubric: [
            r('B1', 'Uses the projected effective area $A_{\\text{eff}}=A|\\hat{s}\\cdot\\hat{n}|$ and writes the two power equations with $\\hat{n}_1=(1/2,\\sqrt3/2)$ and $\\hat{n}_2=(-1/2,\\sqrt3/2)$.'),
            r('M2', 'Solves the two equations for $s_x$ and $s_y$ (or their ratio), obtaining $s_x=-2.00\\times10^{-10}/(AF)$ and $s_y=7.40\\times10^{-10}/(\\sqrt3 AF)$.'),
            r('A2', 'Obtains $\\eta=25.1^\\circ=0.438$ rad with the correct positive sign.')
          ]
        },
        {
          label: 'T01.2',
          marks: 5,
          prompt: `Consider a single pulse from a distant source (not necessarily in the $xy$-plane) recorded by both satellites S1 and S2 of Daksha. The times of the peaks of the pulses recorded by S1 and S2 are $t_1$ and $t_2$, respectively. The two satellites are diametrically opposite in the same circular orbit of radius $r = 7000\\ \\text{km}$.

If $t_1-t_2$ is measured to be $10.0\\pm0.1\\ \\text{ms}$, determine the fraction $f$ of the celestial sphere where the source might lie.`,
          answer: `$f = 2.13\\times10^{-3}$ (about $0.21\\%$ of the celestial sphere).`,
          principle:
            'The arrival-time difference is the light travel time along the projected baseline between the two satellites, $c\\Delta t=2r\\cos\\theta$; the uncertainty in $\\Delta t$ defines a narrow annulus on the celestial sphere.',
          solution: `Let $\\Delta t=t_1-t_2$ and let $\\theta$ be the angle between the source direction and the line joining S1 and S2. The path difference is
$$\\Delta d=c\\Delta t=2r\\cos\\theta.$$
With $r=7000\\ \\text{km}$,
$$\\cos\\theta=\\frac{c\\Delta t}{2r}.$$
For $\\Delta t=10.1\\ \\text{ms}$,
$$\\theta_1=\\cos^{-1}\\left(\\frac{2.998\\times10^8\\times10.1\\times10^{-3}}{1.400\\times10^7}\\right)=77.51^\\circ,$$
and for $\\Delta t=9.9\\ \\text{ms}$,
$$\\theta_2=\\cos^{-1}\\left(\\frac{2.998\\times10^8\\times9.9\\times10^{-3}}{1.400\\times10^7}\\right)=77.76^\\circ.$$
The source may lie anywhere in the annulus between these two angles. Its area on the unit sphere is $2\\pi(\\cos\\theta_1-\\cos\\theta_2)$, while the whole sphere has area $4\\pi$. Hence
$$f=\\frac12(\\cos\\theta_1-\\cos\\theta_2)
=\\frac12(0.2163-0.2120)=2.13\\times10^{-3}.$$`,
          rubric: [
            r('B1', 'Uses the path difference $\\Delta d=c\\Delta t=2r\\cos\\theta$.'),
            r('M1', 'Obtains $\\theta_1=77.51^\\circ$ and $\\theta_2=77.76^\\circ$ for the two ends of the timing interval.'),
            r('M1', 'Writes the annulus area $2\\pi(\\cos\\theta_1-\\cos\\theta_2)$ and divides by $4\\pi$.'),
            r('A2', 'Obtains $f=2.13\\times10^{-3}$.')
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'T02 - Makar-Sankranti',
      marks: 10,
      stem: `The festival of “Makar-Sankranti” is celebrated in India when the Sun appears to enter the zodiacal region of Capricorn (Makar = Capricorn, Sankranti = entry) as seen from the Earth. It is currently celebrated around 14 January every year. Many years ago this festival also coincided with the Winter Solstice in the northern hemisphere, which we assume takes place on 21 December.`,
      parts: [
        {
          label: 'T02.1',
          marks: 3,
          prompt:
            'Based on the information above, find the year $y_c$ when the celebration of this festival last coincided with the Winter Solstice in the northern hemisphere.',
          answer: `$y_c = 331\\ \\text{CE}$ (full credit for $300$-$340$ CE).`,
          principle:
            'Precession slowly shifts the date on which the Sun reaches a fixed ecliptic longitude; the accumulated angular shift is the Sun’s daily motion multiplied by the number of days between 21 December and 14 January.',
          solution: `Currently the Winter Solstice occurs on 21 December, which is 24 days before the Sun’s entry into Capricorn on 14 January.

The Sun moves along the ecliptic at
$$\\frac{360^\\circ}{365.2564\\ \\text{d}}=0.9856^\\circ\\ \\text{per day}.$$
Thus the entry point has moved
$$0.9856^\\circ\\times24=23.6544^\\circ$$
from the vernal equinox since the two events coincided.

The vernal equinox precesses at $1^\\circ$ every $71.6$ years in the direction of decreasing right ascension. The time needed to cover $23.6544^\\circ$ is therefore
$$t\\approx23.6544\\times71.6\\approx1694\\ \\text{yr}.$$
Hence the last coincidence was in
$$y_c=2025-1694=331\\ \\text{CE}.$$`,
          rubric: [
            r('B1', 'Identifies the 24-day interval and the Sun’s daily motion $0.9856^\\circ$ per day.'),
            r('M1', 'Converts the $23.65^\\circ$ shift into about $1694$ years using the precession rate $71.6$ yr per degree.'),
            r('A1', 'Obtains $y_c=331$ CE.')
          ]
        },
        {
          label: 'T02.2',
          marks: 3,
          prompt: `If the Sun appeared to enter the zodiacal region of Capricorn at a local time of 11:50:13 hrs on 14 January 2006 in Mumbai, calculate the date $D_{\\text{enter}}$ and local time $t_{\\text{enter}}$ of its entry into Capricorn in the year 2013. Use the sidereal year $365\\ \\text{d}\\ 6\\ \\text{h}\\ 9\\ \\text{min}\\ 13\\ \\text{s}$.`,
          answer: `$D_{\\text{enter}} = 14\\ \\text{January}\\ 2013$, $t_{\\text{enter}} = 06:54:44$ hrs local time.`,
          principle:
            'Advancing the entry time by one sidereal year each year, and inserting the two leap years 2008 and 2012 in the civil calendar, gives the entry date and time in 2013.',
          solution: `The sidereal year is $365\\ \\text{d}\\ 6\\ \\text{h}\\ 9\\ \\text{min}\\ 13\\ \\text{s}$, so the entry time advances by $6\\ \\text{h}\\ 9\\ \\text{min}\\ 13\\ \\text{s}$ per year. Starting from 14 January 2006 at 11:50:13 and allowing for the leap years 2008 and 2012:
$$\\begin{array}{c|c|c}
\\text{Year} & \\text{Time of entry} & \\text{Date}\\\\ \\hline
2006 & 11:50:13 & 14\\ \\text{Jan}\\\\
2007 & 17:59:26 & 14\\ \\text{Jan}\\\\
2008 & 00:08:39 & 15\\ \\text{Jan}\\\\
2009 & 06:17:52 & 14\\ \\text{Jan}\\\\
2010 & 12:27:05 & 14\\ \\text{Jan}\\\\
2011 & 18:36:18 & 14\\ \\text{Jan}\\\\
2012 & 00:45:31 & 15\\ \\text{Jan}\\\\
2013 & 06:54:44 & 14\\ \\text{Jan}
\\end{array}$$
Therefore, in 2013 the Sun enters Capricorn on 14 January at 06:54:44 local time.`,
          rubric: [
            r('B1', 'Uses the sidereal year $365\\ \\text{d}\\ 6\\ \\text{h}\\ 9\\ \\text{min}\\ 13\\ \\text{s}$ and accounts for the leap years 2008 and 2012.'),
            r('M1', 'Accumulates the yearly entry times correctly (including the midnight crossings).'),
            r('A1', 'Obtains 14 January 2013 at 06:54:44 hrs.')
          ]
        },
        {
          label: 'T02.3',
          marks: 4,
          prompt: `Makar-Sankranti is celebrated at a given place on the day of the first sunset in the zodiacal region of Capricorn. Assume that the local sunset time for Mumbai in January is 18:30:00 hrs.

Using the entry times found above, indicate the date of celebration of the festival in every year between 2006 and 2013. Give the date as 14, 15 or 16 January for each year.`,
          answer: `2006: 14 Jan; 2007: 14 Jan; 2008: 15 Jan; 2009: 14 Jan; 2010: 14 Jan; 2011: 15 Jan; 2012: 15 Jan; 2013: 14 Jan.`,
          principle:
            'The festival falls on the first sunset after the Sun enters Capricorn: if the entry occurs before 18:30 local time the same day is used, otherwise the next day; leap years shift the civil date by one day.',
          solution: `Compare each entry time with the Mumbai sunset time of 18:30:00.

- 2006: entry 11:50 on 14 January, before sunset, so 14 January.
- 2007: entry 17:59 on 14 January, before sunset, so 14 January.
- 2008: entry 00:08 on 15 January, so the first sunset in Capricorn is on 15 January.
- 2009: entry 06:17 on 14 January, so 14 January.
- 2010: entry 12:27 on 14 January, so 14 January.
- 2011: entry 18:36 on 14 January, after sunset, so the first sunset is on 15 January.
- 2012: entry 00:45 on 15 January, so 15 January.
- 2013: entry 06:54 on 14 January, so 14 January.

The required table is therefore
$$\\begin{array}{c|c}
\\text{Year} & \\text{Date of celebration}\\\\ \\hline
2006 & 14\\ \\text{Jan}\\\\
2007 & 14\\ \\text{Jan}\\\\
2008 & 15\\ \\text{Jan}\\\\
2009 & 14\\ \\text{Jan}\\\\
2010 & 14\\ \\text{Jan}\\\\
2011 & 15\\ \\text{Jan}\\\\
2012 & 15\\ \\text{Jan}\\\\
2013 & 14\\ \\text{Jan}
\\end{array}$$`,
          rubric: [
            r('B1', 'States that the festival date is the first sunset after the entry and uses the 18:30 sunset time.'),
            r('M2', 'Correctly handles the midnight crossings and the leap-year shifts in the eight-year sequence.'),
            r('A1', 'Gives all eight dates correctly.')
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'T03 - Gravitational Waves',
      marks: 15,
      stem: `Orbiting binary black holes generate gravitational waves. Consider two black holes, in our Galaxy, with masses $M = 36\\,M_\\odot$ and $m = 29\\,M_\\odot$, revolving in circular orbits with orbital angular frequency $\\omega$ around their centre of mass.`,
      parts: [
        {
          label: 'T03.1',
          marks: 5,
          prompt: `Assuming Newtonian gravity, derive an expression for the angular frequency $\\omega_{\\text{ini}}$ of the black-hole orbits at a time $t_{\\text{ini}}$ when the separation between the black holes was $4.0$ times the sum of their Schwarzschild radii, in terms of only $M$, $m$ and physical constants. Calculate the value of $\\omega_{\\text{ini}}$ in rad s$^{-1}$.`,
          answer: `$\\omega_{\\text{ini}}=\\dfrac{c^3}{16\\sqrt2\\,G(M+m)}\\approx1.4\\times10^2\\ \\text{rad s}^{-1}$ (full credit $136$-$140\\ \\text{rad s}^{-1}$).`,
          principle:
            'For a circular two-body orbit, the gravitational force supplies the centripetal acceleration; expressing the separation through the Schwarzschild radii gives $\\omega$ in terms of the total mass alone.',
          solution: `Let the black holes of masses $M$ and $m$ be at distances $R$ and $r$ from the centre of mass, so that $MR=mr$. For the mass $m$,
$$\\omega^2 r=\\frac{GM}{(R+r)^2}.$$
Using $r=MR/m$ and $R+r$ for the separation,
$$\\omega=\\left[\\frac{G(M+m)}{(R+r)^3}\\right]^{1/2}.$$
The Schwarzschild radii are $R_s=2GM/c^2$ and $r_s=2Gm/c^2$, so
$$R_s+r_s=\\frac{2G(M+m)}{c^2}.$$
At $t_{\\text{ini}}$ the separation is $4.0(R_s+r_s)=8G(M+m)/c^2$. Hence
$$\\omega_{\\text{ini}}=\\left[\\frac{G(M+m)}{(8G(M+m)/c^2)^3}\\right]^{1/2}
=\\frac{c^3}{16\\sqrt2\\,G(M+m)}.$$
With $M+m=65\\,M_\\odot=65\\times1.988\\times10^{30}\\ \\text{kg}$,
$$\\omega_{\\text{ini}}\\approx1.38\\times10^2\\ \\text{rad s}^{-1}\\approx1.4\\times10^2\\ \\text{rad s}^{-1}.$$`,
          rubric: [
            r('B1', 'Writes the circular-orbit condition $\\omega^2r=GM/(R+r)^2$ about the centre of mass.'),
            r('M2', 'Derives $\\omega^2=G(M+m)/(R+r)^3$ and substitutes $R+r=4(R_s+r_s)=8G(M+m)/c^2$.'),
            r('A2', 'Obtains $\\omega_{\\text{ini}}=c^3/[16\\sqrt2\\,G(M+m)]\\approx1.4\\times10^2\\ \\text{rad s}^{-1}$.')
          ]
        },
        {
          label: 'T03.2',
          marks: 4,
          prompt: `In general relativity, black holes in orbit emit gravitational waves with frequency $f_{\\text{GW}}$, such that $2\\pi f_{\\text{GW}}=\\omega_{\\text{GW}}=2\\omega$. This shrinks the black-hole orbits, which in turn increases $f_{\\text{GW}}$. The rate of change of $f_{\\text{GW}}$ is
$$\\frac{df_{\\text{GW}}}{dt}=\\frac{96\\pi^{8/3}}{5}\\frac{G^{5/3}}{c^{\\beta}}M_{\\text{chirp}}^{\\alpha/3}f_{\\text{GW}}^{\\delta/3},$$
where $M_{\\text{chirp}}=\\dfrac{(mM)^{3/5}}{(m+M)^{1/5}}$ is called the “chirp mass”. Find the values of $\\alpha$, $\\beta$ and $\\delta$.`,
          answer: `$\\alpha=5$, $\\beta=-5$, $\\delta=11$.`,
          principle:
            'Dimensional analysis: the left-hand side has dimensions of $\\text{time}^{-2}$, and the powers of $G$, $c$, $M_{\\text{chirp}}$ and $f_{\\text{GW}}$ on the right-hand side must reproduce the dimensions of $T$, $L$ and $M$.',
          solution: `The dimensions are
$$[G]=L^3T^{-2}M^{-1},\\quad [c]=LT^{-1},\\quad [M_{\\text{chirp}}]=M,\\quad [f_{\\text{GW}}]=T^{-1}.$$
Equating the dimensions of both sides,
$$[T]^{-2}=[T]^{-\\delta/3}\\left(L^3T^{-2}M^{-1}\\right)^{5/3}\\left(LT^{-1}\\right)^{\\beta}M^{\\alpha/3}.$$
This gives
$$-2=-\\frac{\\delta}{3}-\\frac{10}{3}-\\beta,\\qquad 0=5+\\beta,\\qquad 0=\\frac{\\alpha}{3}-\\frac53.$$
Solving,
$$\\beta=-5,\\qquad \\delta=11,\\qquad \\alpha=5.$$`,
          rubric: [
            r('B1', 'Writes the dimensions of $G$, $c$, $M_{\\text{chirp}}$ and $f_{\\text{GW}}$ correctly.'),
            r('M2', 'Sets up the three exponent equations for $T$, $L$ and $M$ and solves them.'),
            r('A1', 'Obtains $\\alpha=5$, $\\beta=-5$ and $\\delta=11$.')
          ]
        },
        {
          label: 'T03.3',
          marks: 6,
          prompt: `Assume that the gravitational waves associated with the event were first detected at time $t_{\\text{ini}}=0$. Derive an expression for the observed time of black-hole merger $t_{\\text{merge}}$, when $f_{\\text{GW}}$ becomes very large, in terms of $\\omega_{\\text{ini}}$, $M_{\\text{chirp}}$ and physical constants only. Calculate the value of $t_{\\text{merge}}$ in seconds.`,
          answer: `$t_{\\text{merge}}=\\dfrac{5}{256}\\,\\omega_{\\text{ini}}^{-8/3}\\dfrac{c^5}{(GM_{\\text{chirp}})^{5/3}}\\approx0.10\\ \\text{s}$ (full credit $0.090$-$0.110$ s).`,
          principle:
            'Separate the variables in the chirp equation and integrate from the initial gravitational-wave frequency $\\omega_{\\text{ini}}/\\pi$ to infinity; the merger time is finite because the frequency diverges as a power law.',
          solution: `Using $\\alpha=5$, $\\beta=-5$, $\\delta=11$,
$$\\frac{df_{\\text{GW}}}{dt}=\\frac{96\\pi^{8/3}}{5}\\frac{G^{5/3}}{c^5}M_{\\text{chirp}}^{5/3}f_{\\text{GW}}^{11/3}.$$
Separating variables and integrating from $f_{\\text{GW}}=\\omega_{\\text{ini}}/\\pi$ at $t=0$ to $f_{\\text{GW}}\\to\\infty$ at $t=t_{\\text{merge}}$,
$$\\int_{\\omega_{\\text{ini}}/\\pi}^{\\infty}f_{\\text{GW}}^{-11/3}\\,df_{\\text{GW}}
=\\frac{96\\pi^{8/3}}{5}\\frac{G^{5/3}}{c^5}M_{\\text{chirp}}^{5/3}t_{\\text{merge}}.$$
The left-hand side is
$$\\left[-\\frac38f_{\\text{GW}}^{-8/3}\\right]_{\\omega_{\\text{ini}}/\\pi}^{\\infty}
=\\frac38\\left(\\frac{\\omega_{\\text{ini}}}{\\pi}\\right)^{-8/3}.$$
Hence
$$t_{\\text{merge}}=\\frac38\\left(\\frac{\\omega_{\\text{ini}}}{\\pi}\\right)^{-8/3}
\\frac{5}{96\\pi^{8/3}}\\frac{c^5}{G^{5/3}M_{\\text{chirp}}^{5/3}}
=\\frac{5}{256}\\omega_{\\text{ini}}^{-8/3}\\frac{c^5}{(GM_{\\text{chirp}})^{5/3}}.$$
The chirp mass is
$$M_{\\text{chirp}}=\\frac{(36\\times29)^{3/5}}{65^{1/5}}\\,M_\\odot\\approx28\\,M_\\odot.$$
Substituting $\\omega_{\\text{ini}}\\approx1.38\\times10^2\\ \\text{rad s}^{-1}$ gives
$$t_{\\text{merge}}\\approx0.10\\ \\text{s}.$$`,
          rubric: [
            r('B1', 'Substitutes $\\alpha=5$, $\\beta=-5$, $\\delta=11$ into the chirp equation.'),
            r('M2', 'Separates and integrates $f_{\\text{GW}}^{-11/3}$ from $\\omega_{\\text{ini}}/\\pi$ to infinity.'),
            r('M1', 'Computes $M_{\\text{chirp}}\\approx28\\,M_\\odot$.'),
            r('A2', 'Obtains the closed-form $t_{\\text{merge}}$ and the numerical value $0.10$ s.')
          ]
        }
      ]
    },
    {
      no: 4,
      title: 'T04 - Balmer Decrement',
      marks: 15,
      stem: `Consider a main-sequence star surrounded by a nebula. The observed $V$-band magnitude of the star is $11.315$ mag. The ionised region of the nebula close to the star emits H$\\alpha$ and H$\\beta$ lines; their wavelengths are $0.6563\\ \\mu\\text{m}$ and $0.4861\\ \\mu\\text{m}$, respectively. The theoretically predicted ratio of fluxes in H$\\alpha$ to H$\\beta$ is $f_{\\text{H}\\alpha}/f_{\\text{H}\\beta}=2.86$. When this radiation passes through the outer portion of the cold dusty nebula, the observed emission fluxes of the H$\\alpha$ and H$\\beta$ lines are $6.80\\times10^{-15}\\ \\text{W m}^{-2}$ and $1.06\\times10^{-15}\\ \\text{W m}^{-2}$, respectively.

The extinction $A_\\lambda$ is a function of wavelength and is expressed as
$$A_\\lambda=\\kappa(\\lambda)E(B-V).$$
Here $\\kappa(\\lambda)$ is the extinction curve and $E(B-V)$ denotes the colour excess in the filter bands $B$ and $V$. The extinction curve (with $\\lambda$ in $\\mu$m) is
$$\\kappa(\\lambda)=
\\begin{cases}
2.659\\left(-1.857+\\dfrac{1.040}{\\lambda}\\right)+R_V, & 0.63\\le\\lambda\\le2.20,\\\\[2mm]
2.659\\left(-2.156+\\dfrac{1.509}{\\lambda}-\\dfrac{0.198}{\\lambda^2}+\\dfrac{0.011}{\\lambda^3}\\right)+R_V, & 0.12\\le\\lambda<0.63,
\\end{cases}$$
where $R_V=A_V/E(B-V)=3.1$ is the ratio of total-to-selective extinction.`,
      parts: [
        {
          label: 'T04.1',
          marks: 3,
          prompt: 'Find the values of $\\kappa(\\text{H}\\alpha)$ and $\\kappa(\\text{H}\\beta)$.',
          answer: `$\\kappa(\\text{H}\\alpha)=2.4$, $\\kappa(\\text{H}\\beta)=3.6$ (full credit $3.6$-$3.7$ for $\\kappa(\\text{H}\\beta)$).`,
          principle:
            'Evaluate the extinction curve at the two wavelengths, choosing the branch that contains each wavelength: H$\\alpha$ at $0.6563\\ \\mu$m lies in the long-wavelength branch, while H$\\beta$ at $0.4861\\ \\mu$m lies in the short-wavelength branch.',
          solution: `For H$\\alpha$, $\\lambda=0.6563\\ \\mu\\text{m}$ lies in $0.63\\le\\lambda\\le2.20$:
$$\\kappa(\\text{H}\\alpha)=2.659\\left(-1.857+\\frac{1.040}{0.6563}\\right)+3.1
=2.659(-1.857+1.5846)+3.1\\approx2.4.$$
For H$\\beta$, $\\lambda=0.4861\\ \\mu\\text{m}$ lies in $0.12\\le\\lambda<0.63$:
$$\\kappa(\\text{H}\\beta)=2.659\\left(-2.156+\\frac{1.509}{0.4861}-\\frac{0.198}{0.4861^2}+\\frac{0.011}{0.4861^3}\\right)+3.1
\\approx3.6.$$`,
          rubric: [
            r('B1', 'Selects the correct branch of the extinction curve for each wavelength.'),
            r('M1', 'Evaluates $\\kappa(\\text{H}\\alpha)\\approx2.4$.'),
            r('A1', 'Evaluates $\\kappa(\\text{H}\\beta)\\approx3.6$.')
          ]
        },
        {
          label: 'T04.2',
          marks: 4,
          prompt:
            'Find the value of the ratio of colour excess $E(\\text{H}\\beta-\\text{H}\\alpha)/E(B-V)$.',
          answer: `$E(\\text{H}\\beta-\\text{H}\\alpha)/E(B-V)=1.2$ (more precisely $1.27$; full credit $1.2$-$1.3$).`,
          principle:
            'Colour excess is the difference of extinctions at two wavelengths, and each extinction is proportional to $E(B-V)$ through the extinction curve.',
          solution: `By definition,
$$E(\\text{H}\\beta-\\text{H}\\alpha)=A_{\\text{H}\\beta}-A_{\\text{H}\\alpha}.$$
Using $A_\\lambda=\\kappa(\\lambda)E(B-V)$,
$$E(\\text{H}\\beta-\\text{H}\\alpha)
=\\left[\\kappa(\\text{H}\\beta)-\\kappa(\\text{H}\\alpha)\\right]E(B-V).$$
With $\\kappa(\\text{H}\\beta)=3.6$ and $\\kappa(\\text{H}\\alpha)=2.4$,
$$E(\\text{H}\\beta-\\text{H}\\alpha)=(3.6-2.4)E(B-V)=1.2\\,E(B-V).$$
Thus the required ratio is $1.2$. Using the unrounded values gives $1.27$.`,
          rubric: [
            r('B2', 'Writes $E(\\text{H}\\beta-\\text{H}\\alpha)=A_{\\text{H}\\beta}-A_{\\text{H}\\alpha}$ and substitutes $A_\\lambda=\\kappa(\\lambda)E(B-V)$.'),
            r('M1', 'Forms the difference $\\kappa(\\text{H}\\beta)-\\kappa(\\text{H}\\alpha)=1.27$.'),
            r('A1', 'Obtains the ratio $1.2$.')
          ]
        },
        {
          label: 'T04.3',
          marks: 6,
          prompt:
            'Estimate the extinction due to the nebula, $A_{\\text{H}\\alpha}$ and $A_{\\text{H}\\beta}$, at the H$\\alpha$ and H$\\beta$ wavelengths, respectively.',
          answer: `$A_{\\text{H}\\alpha}=1.8$ mag, $A_{\\text{H}\\beta}=2.6$ mag.`,
          principle:
            'The observed-to-emitted flux ratio at each wavelength gives the extinction through $A_\\lambda=-2.5\\log_{10}(f_{\\lambda,\\text{obs}}/f_{\\lambda,\\text{em}})$; the ratio of the two extinctions fixes $E(B-V)$ through the extinction curve.',
          solution: `For observed and emitted fluxes $f_{\\lambda,\\text{obs}}$ and $f_{\\lambda,\\text{em}}$,
$$A_\\lambda=-2.5\\log_{10}\\left(\\frac{f_{\\lambda,\\text{obs}}}{f_{\\lambda,\\text{em}}}\\right).$$
The colour excess between H$\\beta$ and H$\\alpha$ is therefore
$$E(\\text{H}\\beta-\\text{H}\\alpha)
=-2.5\\log_{10}\\left(\\frac{f_{\\text{H}\\beta,\\text{obs}}}{f_{\\text{H}\\alpha,\\text{obs}}}\\times\\frac{f_{\\text{H}\\alpha,\\text{em}}}{f_{\\text{H}\\beta,\\text{em}}}\\right).$$
Substituting the observed fluxes and the intrinsic ratio $2.86$,
$$E(\\text{H}\\beta-\\text{H}\\alpha)
=-2.5\\log_{10}\\left(\\frac{1.06\\times10^{-15}}{6.80\\times10^{-15}}\\times2.86\\right)
\\approx0.88.$$
From T04.2, $E(\\text{H}\\beta-\\text{H}\\alpha)=1.2\\,E(B-V)$, so
$$E(B-V)=\\frac{0.88}{1.2}\\approx0.73.$$
Hence
$$A_{\\text{H}\\alpha}=\\kappa(\\text{H}\\alpha)E(B-V)=2.4\\times0.73\\approx1.8\\ \\text{mag},$$
$$A_{\\text{H}\\beta}=\\kappa(\\text{H}\\beta)E(B-V)=3.6\\times0.73\\approx2.6\\ \\text{mag}.$$`,
          rubric: [
            r('B1', 'Uses $A_\\lambda=-2.5\\log_{10}(f_{\\lambda,\\text{obs}}/f_{\\lambda,\\text{em}})$.'),
            r('M2', 'Computes $E(\\text{H}\\beta-\\text{H}\\alpha)\\approx0.88$ from the observed and intrinsic flux ratios.'),
            r('M1', 'Deduces $E(B-V)\\approx0.73$.'),
            r('A2', 'Obtains $A_{\\text{H}\\alpha}\\approx1.8$ mag and $A_{\\text{H}\\beta}\\approx2.6$ mag.')
          ]
        },
        {
          label: 'T04.4',
          marks: 2,
          prompt:
            'Estimate the extinction of the nebula $A_V$ and the apparent magnitude of the star in the $V$ band, $m_{V0}$, in the absence of the nebula.',
          answer: `$A_V=2.3$ mag, $m_{V0}=9.0$ mag.`,
          principle:
            'The total visual extinction follows from $R_V=A_V/E(B-V)$, and the extinction-corrected magnitude is $m_{V0}=m_V-A_V$.',
          solution: `Using $R_V=3.1$ and $E(B-V)\\approx0.69$ (the value obtained with the unrounded colour-excess ratio $1.27$),
$$A_V=3.1\\times0.69\\approx2.3\\ \\text{mag}.$$
(The official solution also quotes $E(B-V)\\approx0.73$ from the rounded ratio $1.2$ in T04.2; both roundings lie within the official full-credit ranges and give the same quoted $A_V$.)
The star’s apparent magnitude without the nebula is
$$m_{V0}=m_V-A_V=11.315-2.3\\approx9.0\\ \\text{mag}.$$`,
          rubric: [
            r('B1', 'Uses $A_V=R_V E(B-V)=3.1E(B-V)\\approx2.3$ mag.'),
            r('A1', 'Obtains $m_{V0}=m_V-A_V=9.0$ mag.')
          ]
        }
      ]
    },
    {
      no: 5,
      title: 'T05 - Quasars',
      marks: 20,
      stem: `A quasar is an extremely luminous active galaxy powered by a supermassive black hole that emits relativistic jets. The quasar has redshift $z=0.53$ and luminosity distance $D_L=1.00\\times10^{10}$ ly. A jet component (a “blob”) moves away from the core. Radio images at five epochs give the following angular separations of the blob from the core, where $T_0$ is the first epoch:
$$\\begin{array}{c|c}
\\text{Epoch} & \\phi_{\\text{blob}}\\ (\\text{milliarcsecond})\\\\ \\hline
T_0 & 1.6\\\\
T_0+605\\ \\text{d} & 2.1\\\\
T_0+1186\\ \\text{d} & 2.3\\\\
T_0+1786\\ \\text{d} & 2.8\\\\
T_0+2338\\ \\text{d} & 3.1
\\end{array}$$
(The original figure is represented here by these measurements.)`,
      parts: [
        {
          label: 'T05.1',
          marks: 5,
          prompt: `Determine the blob’s angular separation $\\phi_{\\text{blob}}$ (in milliarcsecond) and its transverse distance $l_{\\text{blob}}$ (in light-year) from the quasar core for each observation. Then calculate the blob’s apparent transverse velocity as a fraction of the speed of light, $\\beta_{\\text{app}}=v_{\\text{app}}/c$, using consecutive observations. Also calculate the average apparent velocity $\\beta_{\\text{app}}^{\\text{ave}}$ over the entire observation period.`,
          answer: `Angular scale $=20.7\\ \\text{ly mas}^{-1}$.
$$\\begin{array}{c|c|c|c}
\\text{Epoch} & \\phi_{\\text{blob}}\\ (\\text{mas}) & l_{\\text{blob}}\\ (\\text{ly}) & \\beta_{\\text{app}}\\\\ \\hline
T_0 & 1.6 & 33 & -\\\\
T_0+605\\ \\text{d} & 2.1 & 44 & 6.6\\\\
T_0+1186\\ \\text{d} & 2.3 & 48 & 2.5\\\\
T_0+1786\\ \\text{d} & 2.8 & 58 & 6.1\\\\
T_0+2338\\ \\text{d} & 3.1 & 64 & 4.0
\\end{array}$$
$\\beta_{\\text{app}}^{\\text{ave}}=4.8$.`,
          principle:
            'Convert angular separation to transverse distance with the angular-diameter distance, $D_A=D_L/(1+z)^2$, and obtain the apparent speed from the change of transverse distance between consecutive epochs divided by the elapsed time.',
          solution: `The angular-diameter distance is
$$D_A=\\frac{D_L}{(1+z)^2}=\\frac{1.00\\times10^{10}}{1.53^2}=4.27\\times10^9\\ \\text{ly}.$$
One milliarcsecond corresponds to
$$D_A\\times\\frac{\\pi}{180\\times3600\\times1000}
=4.27\\times10^9\\times4.848\\times10^{-9}
=20.7\\ \\text{ly mas}^{-1}.$$
Therefore $l_{\\text{blob}}=20.7\\,\\phi_{\\text{blob}}$, giving $33,44,48,58$ and $64$ ly.

For consecutive epochs, $\\beta_{\\text{app}}=\\Delta l/(c\\Delta t)$. Using $1\\ \\text{ly}=9.461\\times10^{15}\\ \\text{m}$ and $1\\ \\text{d}=86400\\ \\text{s}$:
$$\\beta_{\\text{app}}(1)=\\frac{11\\times9.461\\times10^{15}}{2.998\\times10^8\\times605\\times86400}=6.6,$$
$$\\beta_{\\text{app}}(2)=\\frac{4\\times9.461\\times10^{15}}{2.998\\times10^8\\times581\\times86400}=2.5,$$
$$\\beta_{\\text{app}}(3)=\\frac{10\\times9.461\\times10^{15}}{2.998\\times10^8\\times600\\times86400}=6.1,$$
$$\\beta_{\\text{app}}(4)=\\frac{6\\times9.461\\times10^{15}}{2.998\\times10^8\\times552\\times86400}=4.0.$$
Over the whole period, $\\Delta l=64-33=31$ ly and $\\Delta t=2338$ d, so
$$\\beta_{\\text{app}}^{\\text{ave}}
=\\frac{31\\times9.461\\times10^{15}}{2.998\\times10^8\\times2338\\times86400}=4.8.$$`,
          rubric: [
            r('B1', 'Computes the angular-diameter distance and the scale $20.7\\ \\text{ly mas}^{-1}$.'),
            r('M2', 'Converts all five angular separations to $l_{\\text{blob}}=33,44,48,58,64$ ly.'),
            r('A2', 'Obtains the four consecutive $\\beta_{\\text{app}}$ values and $\\beta_{\\text{app}}^{\\text{ave}}=4.8$.')
          ]
        },
        {
          label: 'T05.2a',
          marks: 2,
          prompt: `The quasar jet moves at a relativistic speed $v=\\beta c$ at an angle $\\theta$ (the viewing angle) to the line of sight. Light emitted by the blob at two times $t_0$ (position A) and $t_0+\\Delta t$ (position B) reaches the observer at $t_A$ and $t_B$, so the observed time difference is $\\Delta t_{\\text{app}}=t_B-t_A$.

Find an expression for the ratio $\\Delta t_{\\text{app}}/\\Delta t$ in terms of $\\beta$ and $\\theta$.`,
          answer: `$\\Delta t_{\\text{app}}/\\Delta t=1-\\beta\\cos\\theta$.`,
          principle:
            'The blob moves a distance $\\beta c\\Delta t$ during $\\Delta t$, but its distance to the observer decreases by $(\\beta c\\Delta t)\\cos\\theta$; the light-travel time saved reduces the apparent elapsed time.',
          solution: `In the observer’s frame the blob travels $\\beta c\\Delta t$ between A and B. The component of this displacement along the line of sight is $(\\beta c\\Delta t)\\cos\\theta$, so light from B has a shorter path to the observer by that amount. The arrival-time difference is therefore
$$\\Delta t_{\\text{app}}=\\Delta t-\\frac{\\beta c\\Delta t\\cos\\theta}{c}
=\\Delta t(1-\\beta\\cos\\theta).$$
Hence
$$\\frac{\\Delta t_{\\text{app}}}{\\Delta t}=1-\\beta\\cos\\theta.$$`,
          rubric: [
            r('B1', 'Identifies the path-length difference $(\\beta c\\Delta t)\\cos\\theta$ between the two signals.'),
            r('A1', 'Obtains $\\Delta t_{\\text{app}}/\\Delta t=1-\\beta\\cos\\theta$.')
          ]
        },
        {
          label: 'T05.2b',
          marks: 2,
          prompt:
            'Using this ratio, express the apparent transverse velocity $\\beta_{\\text{app}}$ in terms of $\\beta$ and $\\theta$.',
          answer: `$\\beta_{\\text{app}}=\\dfrac{\\beta\\sin\\theta}{1-\\beta\\cos\\theta}$.`,
          principle:
            'The transverse distance travelled on the sky is $\\beta c\\Delta t\\sin\\theta$, while the observer measures it over the shorter apparent time $\\Delta t_{\\text{app}}$.',
          solution: `The transverse displacement on the sky is
$$\\Delta l_{\\text{app}}=\\beta c\\Delta t\\sin\\theta.$$
Dividing by the apparent time $\\Delta t_{\\text{app}}=\\Delta t(1-\\beta\\cos\\theta)$,
$$\\beta_{\\text{app}}=\\frac{\\Delta l_{\\text{app}}}{c\\Delta t_{\\text{app}}}
=\\frac{\\beta c\\Delta t\\sin\\theta}{c\\Delta t(1-\\beta\\cos\\theta)}
=\\frac{\\beta\\sin\\theta}{1-\\beta\\cos\\theta}.$$`,
          rubric: [
            r('B1', 'Writes the transverse displacement $\\beta c\\Delta t\\sin\\theta$ and divides by $c\\Delta t_{\\text{app}}$.'),
            r('A1', 'Obtains $\\beta_{\\text{app}}=\\beta\\sin\\theta/(1-\\beta\\cos\\theta)$.')
          ]
        },
        {
          label: 'T05.3a',
          marks: 4,
          prompt: `Motion is called superluminal if the apparent speed exceeds that of light ($\\beta_{\\text{app}}>1$), and subluminal if it does not ($\\beta_{\\text{app}}<1$).

For $\\beta_{\\text{app}}=1$, plot a smooth curve of $\\beta$ as a function of $\\theta$ to mark the boundary between subluminal and superluminal motions. Shade the superluminal region with slanted lines. Give the values of $\\beta$ at $\\theta=15^\\circ,30^\\circ,45^\\circ,60^\\circ$ and $75^\\circ$, and state which side of the curve is superluminal.`,
          answer: `Boundary: $\\beta=\\dfrac{1}{\\sin\\theta+\\cos\\theta}$. Values: $\\beta(15^\\circ)=0.82$, $\\beta(30^\\circ)=0.73$, $\\beta(45^\\circ)=0.71$, $\\beta(60^\\circ)=0.73$, $\\beta(75^\\circ)=0.82$. The curve is symmetric about $\\theta=45^\\circ$ and has a minimum $\\beta=1/\\sqrt2$ there; the region above the curve (larger $\\beta$ at the same $\\theta$) is superluminal.`,
          principle:
            'Setting $\\beta_{\\text{app}}=1$ gives the dividing curve $\\beta(\\sin\\theta+\\cos\\theta)=1$; superluminal motion occurs where $\\beta(\\sin\\theta+\\cos\\theta)>1$.',
          solution: `For $\\beta_{\\text{app}}=1$,
$$1=\\frac{\\beta\\sin\\theta}{1-\\beta\\cos\\theta}
\\quad\\Longrightarrow\\quad
\\beta(\\sin\\theta+\\cos\\theta)=1,$$
so
$$\\beta=\\frac{1}{\\sin\\theta+\\cos\\theta}.$$
At the requested angles:
$$\\beta(15^\\circ)=\\frac{1}{0.2588+0.9659}=0.816,$$
$$\\beta(30^\\circ)=\\frac{1}{0.5000+0.8660}=0.732,$$
$$\\beta(45^\\circ)=\\frac{1}{0.7071+0.7071}=0.707,$$
$$\\beta(60^\\circ)=0.732,\\qquad \\beta(75^\\circ)=0.816.$$
The curve is symmetric about $45^\\circ$, with a minimum $\\beta=1/\\sqrt2=0.707$. Superluminal motion requires
$$\\beta(\\sin\\theta+\\cos\\theta)>1,$$
which is the region above the boundary curve in the $\\beta$-$\\theta$ plane.`,
          rubric: [
            r('B1', 'Derives the boundary curve $\\beta=1/(\\sin\\theta+\\cos\\theta)$ from $\\beta_{\\text{app}}=1$.'),
            r('M2', 'Evaluates the curve at $15^\\circ,30^\\circ,45^\\circ,60^\\circ$ and $75^\\circ$ and draws it smoothly and symmetrically.'),
            r('A1', 'Shades the correct superluminal region above the curve.')
          ]
        },
        {
          label: 'T05.3b',
          marks: 2,
          prompt:
            'Find the lowest true jet speed $\\beta_{\\text{low}}=v_{\\text{low}}/c$ for superluminal motion to occur and the corresponding viewing angle $\\theta_{\\text{low}}$.',
          answer: `$\\beta_{\\text{low}}=1/\\sqrt2\\approx0.707$, $\\theta_{\\text{low}}=45^\\circ$.`,
          principle:
            'The boundary curve $\\beta(\\theta)=1/(\\sin\\theta+\\cos\\theta)$ has its minimum where $\\sin\\theta+\\cos\\theta$ is maximal, at $\\theta=45^\\circ$.',
          solution: `The minimum of $\\beta(\\theta)$ occurs where $\\sin\\theta+\\cos\\theta$ is maximum. Differentiating,
$$\\frac{d}{d\\theta}(\\sin\\theta+\\cos\\theta)=\\cos\\theta-\\sin\\theta=0
\\quad\\Longrightarrow\\quad \\theta=45^\\circ.$$
At this angle,
$$\\sin45^\\circ+\\cos45^\\circ=\\sqrt2,$$
so
$$\\beta_{\\text{low}}=\\frac{1}{\\sqrt2}\\approx0.707.$$
Thus the lowest true speed that can produce superluminal apparent motion is $0.707c$, at a viewing angle of $45^\\circ$.`,
          rubric: [
            r('B1', 'Minimises $\\beta(\\theta)$ by maximising $\\sin\\theta+\\cos\\theta$.'),
            r('A1', 'Obtains $\\beta_{\\text{low}}=1/\\sqrt2\\approx0.707$ and $\\theta_{\\text{low}}=45^\\circ$.')
          ]
        },
        {
          label: 'T05.4',
          marks: 2,
          prompt:
            'Find an expression for the maximum viewing angle $\\theta_{\\text{max}}$ for which a given value of $\\beta_{\\text{app}}$ will be possible.',
          answer: `$\\theta_{\\text{max}}=2\\tan^{-1}\\left(\\dfrac{1}{\\beta_{\\text{app}}}\\right)$.`,
          principle:
            'Solve $\\beta_{\\text{app}}=\\beta\\sin\\theta/(1-\\beta\\cos\\theta)$ for $\\beta$ and impose the physical requirement $\\beta\\le1$; the limiting case $\\beta=1$ gives the largest possible viewing angle.',
          solution: `Rearranging the apparent-speed formula,
$$\\beta_{\\text{app}}(1-\\beta\\cos\\theta)=\\beta\\sin\\theta
\\quad\\Longrightarrow\\quad
\\beta=\\frac{\\beta_{\\text{app}}}{\\sin\\theta+\\beta_{\\text{app}}\\cos\\theta}.$$
Since $\\beta\\le1$,
$$\\sin\\theta+\\beta_{\\text{app}}\\cos\\theta\\ge\\beta_{\\text{app}}.$$
The limiting angle satisfies
$$\\beta_{\\text{app}}(1-\\cos\\theta)=\\sin\\theta.$$
Using $1-\\cos\\theta=2\\sin^2(\\theta/2)$ and $\\sin\\theta=2\\sin(\\theta/2)\\cos(\\theta/2)$,
$$\\beta_{\\text{app}}\\tan\\frac{\\theta}{2}=1.$$
Therefore
$$\\theta_{\\text{max}}=2\\tan^{-1}\\left(\\frac{1}{\\beta_{\\text{app}}}\\right).$$`,
          rubric: [
            r('B1', 'Solves the apparent-speed relation for $\\beta$ and imposes $\\beta\\le1$.'),
            r('A1', 'Obtains $\\theta_{\\text{max}}=2\\tan^{-1}(1/\\beta_{\\text{app}})$.')
          ]
        },
        {
          label: 'T05.5',
          marks: 3,
          prompt: `The core of a quasar, its central compact object, exhibits variability in its emission due to internal processes occurring within a causally connected region. The size (radius) of this region is typically taken to be about five times the Schwarzschild radius of the core.

The core of a certain quasar is found to vary on time scales of about $1\\ \\text{h}$. Obtain an upper limit $M_{c,\\text{max}}$ on the mass of the central compact object, in units of solar mass.`,
          answer: `$M_{c,\\text{max}}=7.3\\times10^7\\,M_\\odot\\approx7\\times10^7\\,M_\\odot$.`,
          principle:
            'The variability time scale cannot be shorter than the light-crossing time of the emitting region, so $c\\delta t\\gtrsim5R_{\\text{SC}}=10GM/c^2$, which gives an upper bound on the central mass.',
          solution: `A source cannot vary substantially on a time scale shorter than the light-crossing time of its causally connected region, so its radius satisfies $R\\lesssim c\\delta t$. Taking $R=5R_{\\text{SC}}=5(2GM/c^2)$,
$$c\\delta t\\gtrsim\\frac{10GM}{c^2}.$$
Hence
$$M\\lesssim\\frac{c^3\\delta t}{10G}.$$
With $\\delta t=1\\ \\text{h}=3600\\ \\text{s}$,
$$M_{c,\\text{max}}=\\frac{c^3\\delta t}{10G}
=\\frac{(2.998\\times10^8)^3\\times3600}{10\\times6.674\\times10^{-11}}
=1.45\\times10^{38}\\ \\text{kg}.$$
Dividing by $1.988\\times10^{30}\\ \\text{kg}$ gives
$$M_{c,\\text{max}}=7.3\\times10^7\\,M_\\odot\\approx7\\times10^7\\,M_\\odot.$$`,
          rubric: [
            r('B1', 'Uses the light-crossing argument $c\\delta t\\gtrsim5R_{\\text{SC}}$.'),
            r('M1', 'Substitutes $R_{\\text{SC}}=2GM/c^2$ and solves for $M\\lesssim c^3\\delta t/(10G)$.'),
            r('A1', 'Obtains $M_{c,\\text{max}}\\approx7\\times10^7\\,M_\\odot$.')
          ]
        }
      ]
    },
    {
      no: 6,
      title: 'T06 - Galactic Rotation',
      marks: 20,
      stem: `The rotation curve of our Galaxy is determined using line-of-sight velocity measurements of neutral hydrogen (HI) clouds along various Galactic longitudes, observed through the 21 cm HI line.

Consider an HI cloud with Galactic longitude $l$, located at a distance $R$ from the Galactic Centre (GC) and a distance $D$ from the Sun. The Sun is at a distance $R_0=8.5\\ \\text{kpc}$ from the GC. Assume that both the Sun and the HI cloud are in circular orbits around the GC in the Galactic plane, with angular velocities $\\Omega_0$ and $\\Omega$, and rotational velocities $V_0$ and $V$, respectively. The line-of-sight velocity $V_r$ and transverse velocity $V_t$ of the cloud, as observed from the Sun, are
$$V_r=(\\Omega-\\Omega_0)R_0\\sin l,\\qquad
V_t=(\\Omega-\\Omega_0)R_0\\cos l-\\Omega D.$$
Seen from the North Galactic Pole, the Galactic rotation is clockwise. Throughout this problem, line-of-sight velocity is positive when receding and clouds are treated as point objects.`,
      parts: [
        {
          label: 'T06.1',
          marks: 5,
          prompt: `Sketch $V_r$ as a function of $D$ from $D=0$ to $D=2R_0$ for the two lines of sight (i) $l=45^\\circ$ and (ii) $l=135^\\circ$. Label each curve with its value of $l$. Describe the key features of each curve: starting value, maxima or minima, zero crossings, sign, and smoothness.`,
          answer: `For $l=45^\\circ$: the curve starts at $(0,0)$, rises to a single positive maximum at $D=R_0\\cos45^\\circ=6.0\\ \\text{kpc}$, falls to zero at $D=2R_0\\cos45^\\circ=12.0\\ \\text{kpc}$, and is negative and decreasing beyond that; it is smooth throughout. For $l=135^\\circ$: the curve starts at $(0,0)$, is negative for all $D>0$, has no maximum or minimum, and its magnitude increases smoothly with $D$.`,
          principle:
            'Along a line of sight, $D$ fixes the cloud’s Galactocentric radius $R$; the sign and size of $V_r$ follow from the difference $\\Omega(R)-\\Omega_0$ and from the projection factor $\\sin l$.',
          solution: `For $l=45^\\circ$, the line of sight passes inside the solar circle and closest to the GC at
$$D=R_0\\cos l=8.5\\times0.707=6.01\\ \\text{kpc}.$$
At this point $R$ is smallest and $\\Omega-\\Omega_0$ is largest, so $V_r$ has its single positive maximum. The line of sight crosses the solar circle at
$$D=2R_0\\cos l=12.02\\ \\text{kpc},$$
where $R=R_0$ and $\\Omega=\\Omega_0$, so $V_r=0$. Beyond this point $R>R_0$, hence $\\Omega<\\Omega_0$, and $V_r$ is negative and its magnitude grows with $D$. The curve is smooth and starts at $D=0$ with $V_r=0$.

For $l=135^\\circ$, the line of sight lies entirely outside the solar circle ($R>R_0$ for all $D>0$). Therefore $\\Omega<\\Omega_0$ everywhere, $\\sin l>0$, and $V_r<0$ for all $D>0$. There is no maximum or minimum, and the magnitude increases smoothly with $D$.

The required sketch therefore has one positive hump for $l=45^\\circ$ (maximum at about $6$ kpc, zero at about $12$ kpc) and a monotonically decreasing negative curve for $l=135^\\circ$.`,
          rubric: [
            r('B1', 'For $l=45^\\circ$, starts at $(0,0)$ and has a single positive maximum at $D=R_0\\cos l\\approx6$ kpc.'),
            r('M2', 'For $l=45^\\circ$, crosses zero at $D=2R_0\\cos l\\approx12$ kpc and is negative beyond it; for $l=135^\\circ$, is negative throughout with no extremum.'),
            r('A2', 'Both curves are smooth and correctly labelled with their $l$ values.')
          ]
        },
        {
          label: 'T06.2',
          marks: 3,
          prompt: `The graph of the average radial (solid) and transverse (dashed) velocity components of stars at a distance of $100\\ \\text{pc}$ from the Sun, as a function of Galactic longitude, gives $V_r=0$ and $V_t=-2.75\\ \\text{km s}^{-1}$ at $l=90^\\circ$. Using this information, estimate the Sun’s orbital period $P$ around the GC in mega-years (Myr).`,
          answer: `$P=224\\ \\text{Myr}$ (full credit $218$-$228$ Myr).`,
          principle:
            'At $l=90^\\circ$, $V_r=0$ implies $\\Omega=\\Omega_0$; the transverse velocity then gives $\\Omega_0=-V_t/D$, and the orbital period is $P=2\\pi/\\Omega_0$.',
          solution: `At $l=90^\\circ$, $\\sin l=1$ and the observed radial velocity is zero, so $\\Omega=\\Omega_0$. The transverse velocity is then
$$V_t=-\\Omega_0D.$$
With $D=100\\ \\text{pc}=3.086\\times10^{18}\\ \\text{m}$ and $V_t=-2.75\\ \\text{km s}^{-1}=-2750\\ \\text{m s}^{-1}$,
$$\\Omega_0=\\frac{-V_t}{D}=\\frac{2750}{3.086\\times10^{18}}
=8.91\\times10^{-16}\\ \\text{rad s}^{-1}.$$
Therefore
$$P=\\frac{2\\pi}{\\Omega_0}
=\\frac{2\\pi}{8.91\\times10^{-16}}
=7.05\\times10^{15}\\ \\text{s}
=224\\ \\text{Myr}.$$`,
          rubric: [
            r('B1', 'Uses $V_r=0$ at $l=90^\\circ$ to conclude $\\Omega=\\Omega_0$, and $V_t=-\\Omega_0D$.'),
            r('M1', 'Computes $\\Omega_0\\approx8.9\\times10^{-16}\\ \\text{rad s}^{-1}$.'),
            r('A1', 'Obtains $P\\approx224$ Myr.')
          ]
        },
        {
          label: 'T06.3a',
          marks: 2,
          prompt: `Jan Oort noted that in the solar neighbourhood ($D\\ll R_0$) the difference in angular velocities is small, and derived
$$V_r=AD\\sin2l,\\qquad V_t=AD\\cos2l+BD,$$
where $A$ and $B$ are Oort’s constants. Consider two cases: (I) the actual observed rotation curve of the Galaxy, and (II) a hypothetical galaxy devoid of dark matter, with all its mass concentrated at the centre.

Derive expressions for the radial gradient of the rotational velocity at the location of the Sun, $\\left.dV/dR\\right|_{R=R_0}$, for the two cases.`,
          answer: `Case (I), flat rotation curve: $\\left.dV/dR\\right|_{R=R_0}=0$. Case (II), Keplerian rotation: $\\left.dV/dR\\right|_{R=R_0}=-\\dfrac{V_0}{2R_0}$.`,
          principle:
            'A flat rotation curve has constant $V$ near the Sun, while a point-mass (Keplerian) rotation curve has $V=\\sqrt{GM/R}$, whose logarithmic derivative is $-1/2$.',
          solution: `(I) The observed rotation curve is approximately flat near the Sun, so $V$ is constant:
$$\\left.\\frac{dV}{dR}\\right|_{R=R_0}=0.$$

(II) If all the mass is concentrated at the centre, the motion is Keplerian:
$$V=\\sqrt{\\frac{GM}{R}}.$$
Differentiating,
$$\\frac{dV}{dR}=-\\frac12\\frac{V}{R}.$$
At $R=R_0$, $V=V_0$, so
$$\\left.\\frac{dV}{dR}\\right|_{R=R_0}=-\\frac{V_0}{2R_0}.$$`,
          rubric: [
            r('B1', 'States that the observed rotation curve is flat, so $dV/dR=0$ at the Sun.'),
            r('A1', 'For Keplerian rotation, obtains $dV/dR=-V_0/(2R_0)$.')
          ]
        },
        {
          label: 'T06.3b',
          marks: 8,
          prompt:
            'Express $A$ and $B$ in terms of $V_0$, $R_0$ and the radial gradient of the rotational velocity at the location of the Sun, $\\left.dV/dR\\right|_{R=R_0}$.',
          answer: `$A=\\dfrac12\\left[\\dfrac{V_0}{R_0}-\\left.\\dfrac{dV}{dR}\\right|_{R=R_0}\\right]$, $B=-\\dfrac12\\left[\\dfrac{V_0}{R_0}+\\left.\\dfrac{dV}{dR}\\right|_{R=R_0}\\right]$.`,
          principle:
            'Expand $\\Omega(R)=V(R)/R$ to first order about $R_0$, use the geometry $(R-R_0)\\approx-D\\cos l$, and compare the resulting expressions with the definitions of $A$ and $B$.',
          solution: `In the solar neighbourhood, expand $\\Omega(R)$ about $R_0$:
$$\\Omega-\\Omega_0\\approx\\left.\\frac{d\\Omega}{dR}\\right|_{R=R_0}(R-R_0).$$
Since $\\Omega=V/R$,
$$\\frac{d\\Omega}{dR}=\\frac1R\\frac{dV}{dR}-\\frac{V}{R^2},$$
so
$$\\Omega-\\Omega_0
=\\frac1{R_0^2}\\left[R_0\\left.\\frac{dV}{dR}\\right|_{R=R_0}-V_0\\right](R-R_0).$$
For $D\\ll R_0$, the law of cosines gives
$$R-R_0\\approx-D\\cos l.$$
Therefore
$$V_r=(\\Omega-\\Omega_0)R_0\\sin l
=\\frac1{R_0}\\left[R_0\\left.\\frac{dV}{dR}\\right|_{R=R_0}-V_0\\right](-D\\cos l)\\sin l.$$
Using $2\\sin l\\cos l=\\sin2l$,
$$V_r=\\frac12\\left[\\frac{V_0}{R_0}-\\left.\\frac{dV}{dR}\\right|_{R=R_0}\\right]D\\sin2l.$$
Comparing with $V_r=AD\\sin2l$,
$$A=\\frac12\\left[\\frac{V_0}{R_0}-\\left.\\frac{dV}{dR}\\right|_{R=R_0}\\right].$$

For the transverse velocity, use $\\Omega D\\approx\\Omega_0D$:
$$V_t=(\\Omega-\\Omega_0)R_0\\cos l-\\Omega D
\\approx\\frac1{R_0}\\left[R_0\\left.\\frac{dV}{dR}\\right|_{R=R_0}-V_0\\right](-D\\cos l)\\cos l-\\frac{V_0}{R_0}D.$$
This becomes
$$V_t=\\left[\\frac{V_0}{R_0}-\\left.\\frac{dV}{dR}\\right|_{R=R_0}\\right]D\\cos^2l-\\frac{V_0}{R_0}D.$$
Using $2\\cos^2l=1+\\cos2l$,
$$V_t=\\frac12\\left[\\frac{V_0}{R_0}-\\left.\\frac{dV}{dR}\\right|_{R=R_0}\\right]D\\cos2l
-\\frac12\\left[\\frac{V_0}{R_0}+\\left.\\frac{dV}{dR}\\right|_{R=R_0}\\right]D.$$
Comparing with $V_t=AD\\cos2l+BD$,
$$B=-\\frac12\\left[\\frac{V_0}{R_0}+\\left.\\frac{dV}{dR}\\right|_{R=R_0}\\right].$$`,
          rubric: [
            r('B2', 'Expands $\\Omega(R)$ to first order about $R_0$ and writes $d\\Omega/dR=(1/R)dV/dR-V/R^2$.'),
            r('M2', 'Uses the solar-neighbourhood geometry $(R-R_0)\\approx-D\\cos l$ and $2\\sin l\\cos l=\\sin2l$ to derive $A$.'),
            r('M2', 'Uses $\\Omega D\\approx\\Omega_0D$ and $2\\cos^2l=1+\\cos2l$ to derive $B$.'),
            r('A2', 'Obtains the correct expressions for both $A$ and $B$.')
          ]
        },
        {
          label: 'T06.3c',
          marks: 2,
          prompt:
            'The ratio $A/B$ of Oort’s constants for the two cases (I) and (II) are defined as $F_{\\text{I}}$ and $F_{\\text{II}}$, respectively. Determine $F_{\\text{I}}$ and $F_{\\text{II}}$.',
          answer: `$F_{\\text{I}}=-1$, $F_{\\text{II}}=-3$.`,
          principle:
            'Substitute the radial gradients from T06.3a into the expressions for $A$ and $B$ and form their ratio in each case.',
          solution: `Case (I), flat rotation curve: $dV/dR=0$, so
$$A=\\frac{V_0}{2R_0},\\qquad B=-\\frac{V_0}{2R_0},
\\qquad F_{\\text{I}}=\\frac{A}{B}=-1.$$

Case (II), Keplerian rotation: $dV/dR=-V_0/(2R_0)$, so
$$A=\\frac12\\left(\\frac{V_0}{R_0}+\\frac{V_0}{2R_0}\\right)=\\frac{3V_0}{4R_0},$$
$$B=-\\frac12\\left(\\frac{V_0}{R_0}-\\frac{V_0}{2R_0}\\right)=-\\frac{V_0}{4R_0}.$$
Therefore
$$F_{\\text{II}}=\\frac{A}{B}=-3.$$`,
          rubric: [
            r('B1', 'Substitutes $dV/dR=0$ and obtains $F_{\\text{I}}=-1$.'),
            r('A1', 'Substitutes the Keplerian gradient and obtains $F_{\\text{II}}=-3$.')
          ]
        }
      ]
    },
    {
      no: 7,
      title: 'T07 - Neutron Star Binary',
      marks: 20,
      stem: `In a binary system involving a compact star, where the companion star does not overflow its Roche lobe, the primary source of accretion for the compact star is the stellar wind from the companion. This wind-fed accretion is especially significant in systems that include an early-type star (such as an O or B star, indicated henceforth as an OB star), alongside a compact object like a neutron star (NS) in a close orbit.

Consider a NS-OB star binary system where a neutron star of mass $M_{\\text{NS}}=2.0\\,M_\\odot$ and radius $R_{\\text{NS}}=11\\ \\text{km}$ is orbiting in a circular orbit of radius $a$ around the centre of the OB star with velocity $v_{\\text{orb}}=1.5\\times10^5\\ \\text{m s}^{-1}$. Throughout this problem the mass loss from the OB star is assumed to be spherically symmetric and its rate is $\\dot M_{\\text{OB}}=1.0\\times10^{-4}\\,M_\\odot\\ \\text{yr}^{-1}$.`,
      parts: [
        {
          label: 'T07.1',
          marks: 3,
          prompt:
            'The accretion radius $R_{\\text{acc}}$ is defined as the maximum distance from the NS at which the stellar wind can be captured by the NS. If the stellar wind speed at the orbital distance of the NS is $v_w=3.0\\times10^6\\ \\text{m s}^{-1}$, find $R_{\\text{acc}}$ for the above system in km using standard escape-velocity calculations.',
          answer: `$R_{\\text{acc}}=5.9\\times10^4\\ \\text{km}$.`,
          principle:
            'A wind parcel is captured when its kinetic energy relative to the NS is comparable to the gravitational binding energy, $\\frac12\\rho_w v_{\\text{rel}}^2=GM_{\\text{NS}}\\rho_w/R_{\\text{acc}}$.',
          solution: `Equating the kinetic energy of the wind relative to the NS to the gravitational potential energy at the accretion radius,
$$\\frac12\\rho_w v_{\\text{rel}}^2=\\frac{GM_{\\text{NS}}\\rho_w}{R_{\\text{acc}}}
\\quad\\Longrightarrow\\quad
R_{\\text{acc}}=\\frac{2GM_{\\text{NS}}}{v_{\\text{rel}}^2}.$$
The relative speed is
$$v_{\\text{rel}}^2=v_w^2+v_{\\text{orb}}^2.$$
Since $v_w=3.0\\times10^6\\ \\text{m s}^{-1}\\gg v_{\\text{orb}}=1.5\\times10^5\\ \\text{m s}^{-1}$,
$$v_{\\text{rel}}^2\\approx v_w^2=9.0\\times10^{12}\\ \\text{m}^2\\ \\text{s}^{-2}.$$
Therefore
$$R_{\\text{acc}}=\\frac{2\\times6.674\\times10^{-11}\\times2.0\\times1.988\\times10^{30}}{9.0\\times10^{12}}
=5.9\\times10^7\\ \\text{m}=5.9\\times10^4\\ \\text{km}.$$`,
          rubric: [
            r('B1', 'Equates the relative kinetic energy to the gravitational binding energy and writes $R_{\\text{acc}}=2GM_{\\text{NS}}/v_{\\text{rel}}^2$.'),
            r('M1', 'Uses $v_{\\text{rel}}^2\\approx v_w^2=9.0\\times10^{12}\\ \\text{m}^2\\ \\text{s}^{-2}$.'),
            r('A1', 'Obtains $R_{\\text{acc}}\\approx5.9\\times10^4$ km.')
          ]
        },
        {
          label: 'T07.2',
          marks: 3,
          prompt:
            'Assuming that all captured material is accreted by the NS, estimate the mass accretion rate $\\dot M_{\\text{acc}}$ from the stellar wind onto the NS in units of $M_\\odot\\ \\text{yr}^{-1}$ if $a=0.5\\ \\text{au}$. Neglect the effects of radiation pressure and the finite cooling time of the accreting gas.',
          answer: `$\\dot M_{\\text{acc}}\\approx1.6\\times10^{-11}\\,M_\\odot\\ \\text{yr}^{-1}$ (about $9.7\\times10^{11}\\ \\text{kg s}^{-1}$).`,
          principle:
            'Spherical mass conservation gives the wind density, $\\dot M_{\\text{OB}}=4\\pi a^2\\rho_w v_w$, and the captured fraction is the ratio of the accretion cross-section to the spherical area, $\\dot M_{\\text{acc}}/\\dot M_{\\text{OB}}\\approx(R_{\\text{acc}}/2a)^2$.',
          solution: `For spherically symmetric mass loss with $v_w\\gg v_{\\text{orb}}$,
$$\\dot M_{\\text{OB}}=4\\pi a^2\\rho_w v_w,$$
where $a=0.5\\ \\text{au}=7.48\\times10^{10}\\ \\text{m}$. The accretion rate onto the NS is
$$\\dot M_{\\text{acc}}\\approx\\pi R_{\\text{acc}}^2\\rho_w v_{\\text{rel}}\\approx\\pi R_{\\text{acc}}^2\\rho_w v_w.$$
Dividing,
$$\\dot M_{\\text{acc}}\\approx\\frac{\\dot M_{\\text{OB}}}{4}\\left(\\frac{R_{\\text{acc}}}{a}\\right)^2.$$
With $R_{\\text{acc}}=5.9\\times10^7\\ \\text{m}$,
$$\\frac{R_{\\text{acc}}}{a}=\\frac{5.9\\times10^7}{7.48\\times10^{10}}=7.89\\times10^{-4},$$
so
$$\\dot M_{\\text{acc}}\\approx\\frac{1.0\\times10^{-4}}{4}\\left(7.89\\times10^{-4}\\right)^2\\,M_\\odot\\ \\text{yr}^{-1}
\\approx1.6\\times10^{-11}\\,M_\\odot\\ \\text{yr}^{-1}.$$
In SI this is about $9.7\\times10^{11}\\ \\text{kg s}^{-1}$.`,
          rubric: [
            r('B1', 'Uses spherical mass conservation $\\dot M_{\\text{OB}}=4\\pi a^2\\rho_w v_w$.'),
            r('M1', 'Forms the capture fraction $(R_{\\text{acc}}/a)^2/4$ and substitutes $a=0.5$ au.'),
            r('A1', 'Obtains $\\dot M_{\\text{acc}}\\approx1.6\\times10^{-11}\\,M_\\odot\\ \\text{yr}^{-1}$.')
          ]
        },
        {
          label: 'T07.3',
          marks: 6,
          prompt: `Now consider the situation where the stellar wind speed at the orbital distance $a$ (near the NS) becomes comparable with the orbital speed of the NS. The mass accretion rate from the stellar wind onto the NS in this case is $\\dot M_{\\text{acc}}=\\dot M_{\\text{OB}}f(\\tan\\beta,q)$, where $q=M_{\\text{NS}}/M_{\\text{OB}}$ is the mass ratio of the binary and $\\beta$ is the angle in the frame of the NS between the wind velocity direction and the radial direction away from the OB star. Obtain the expression for $f(\\tan\\beta,q)$ assuming $M_{\\text{OB}}\\gg M_{\\text{NS}}$.`,
          answer: `$f(\\tan\\beta,q)=q^2\\dfrac{\\tan^4\\beta}{(1+\\tan^2\\beta)^{3/2}}$.`,
          principle:
            'The relative wind speed is the vector sum of the radial wind and the NS orbital velocity, so $\\tan\\beta=v_{\\text{orb}}/v_w$; the capture radius and the wind density then give the accretion fraction as a function of $\\beta$ and $q$.',
          solution: `For a circular orbit of the NS around the OB star,
$$v_{\\text{orb}}^2=\\frac{GM_{\\text{OB}}}{a}.$$
In the frame of the NS, the wind velocity is the vector sum of the radial wind velocity $v_w$ and the NS orbital velocity $v_{\\text{orb}}$, so
$$\\tan\\beta=\\frac{v_{\\text{orb}}}{v_w}.$$
The accretion-to-mass-loss ratio is
$$\\frac{\\dot M_{\\text{acc}}}{\\dot M_{\\text{OB}}}
\\sim\\frac{\\pi R_{\\text{acc}}^2\\rho_w v_{\\text{rel}}}{4\\pi a^2\\rho_w v_w}
=\\frac14\\left(\\frac{R_{\\text{acc}}}{a}\\right)^2
\\frac{\\sqrt{v_{\\text{orb}}^2+v_w^2}}{v_w}
=\\frac14\\left(\\frac{R_{\\text{acc}}}{a}\\right)^2\\sqrt{1+\\tan^2\\beta}.$$
The capture radius is $R_{\\text{acc}}=2GM_{\\text{NS}}/v_{\\text{rel}}^2$, so
$$\\frac{R_{\\text{acc}}}{a}
=\\frac{2GM_{\\text{NS}}}{a v_{\\text{rel}}^2}
=\\frac{2qGM_{\\text{OB}}}{a v_{\\text{rel}}^2}
=\\frac{2q v_{\\text{orb}}^2}{v_{\\text{rel}}^2}
=\\frac{2q\\tan^2\\beta}{1+\\tan^2\\beta}.$$
Substituting,
$$\\frac{\\dot M_{\\text{acc}}}{\\dot M_{\\text{OB}}}
=\\frac14\\left(\\frac{2q\\tan^2\\beta}{1+\\tan^2\\beta}\\right)^2\\sqrt{1+\\tan^2\\beta}
=q^2\\frac{\\tan^4\\beta}{(1+\\tan^2\\beta)^{3/2}}.$$
Therefore
$$f(\\tan\\beta,q)=q^2\\frac{\\tan^4\\beta}{(1+\\tan^2\\beta)^{3/2}}.$$`,
          rubric: [
            r('B1', 'Uses $v_{\\text{orb}}^2=GM_{\\text{OB}}/a$ and $\\tan\\beta=v_{\\text{orb}}/v_w$.'),
            r('M2', 'Writes the accretion ratio in terms of $R_{\\text{acc}}/a$ and $\\sqrt{1+\\tan^2\\beta}$.'),
            r('M2', 'Derives $R_{\\text{acc}}/a=2q\\tan^2\\beta/(1+\\tan^2\\beta)$.'),
            r('A1', 'Obtains $f=q^2\\tan^4\\beta/(1+\\tan^2\\beta)^{3/2}$.')
          ]
        },
        {
          label: 'T07.4a',
          marks: 1,
          prompt: `The fully ionized material accretes radially and is hindered by the strong magnetic field $\\vec B$ of the NS. The magnetic pressure is $B^2/(2\\mu_0)$. Assume that the NS has a dipole magnetic field whose magnitude in the equatorial plane varies with distance $r$ from the NS, for $r\\gg R_{\\text{NS}}$, as
$$B(r)=B_0\\left(\\frac{R_{\\text{NS}}}{r}\\right)^3,$$
where $B_0$ is the magnetic field at the equator of the NS. The magnetic dipole axis aligns with the rotation axis.

Obtain the magnetic pressure $P_{\\text{mag}}^{\\text{eq}}$ in the equatorial plane in terms of $B_0$, $R_{\\text{NS}}$, $r$ and other suitable constants.`,
          answer: `$P_{\\text{mag}}^{\\text{eq}}=\\dfrac{B_0^2R_{\\text{NS}}^6}{2\\mu_0 r^6}$.`,
          principle:
            'Substitute the dipole field $B(r)=B_0(R_{\\text{NS}}/r)^3$ into the magnetic pressure $P_{\\text{mag}}=B^2/(2\\mu_0)$.',
          solution: `The magnetic pressure is
$$P_{\\text{mag}}=\\frac{B^2}{2\\mu_0}.$$
Using the dipole field,
$$B(r)=B_0\\left(\\frac{R_{\\text{NS}}}{r}\\right)^3,$$
we obtain
$$P_{\\text{mag}}^{\\text{eq}}
=\\frac{1}{2\\mu_0}\\left[B_0\\left(\\frac{R_{\\text{NS}}}{r}\\right)^3\\right]^2
=\\frac{B_0^2R_{\\text{NS}}^6}{2\\mu_0r^6}.$$`,
          rubric: [r('A1', 'Obtains $P_{\\text{mag}}^{\\text{eq}}=B_0^2R_{\\text{NS}}^6/(2\\mu_0r^6)$.')]
        },
        {
          label: 'T07.4b',
          marks: 7,
          prompt: `The maximum distance where the accretion flow is stopped by the magnetic field at the equatorial plane is called the magnetospheric radius $R_m$. This flow exerts a pressure due to the relative motion between the incoming stellar wind and the NS.

Obtain an approximate expression for the critical magnetic field $B_{0,c}$ for which $R_m$ coincides with $R_{\\text{acc}}$, and calculate its value in tesla. Magnetic effects are neglected for $r>R_m$ and take $v_w\\gg v_{\\text{orb}}$.`,
          answer: `$B_{0,c}=\\left[\\dfrac{2\\mu_0\\dot M_{\\text{acc}}\\sqrt{2GM_{\\text{NS}}}}{\\pi R_{\\text{NS}}^6}\\right]^{1/2}R_{\\text{acc}}^{7/4}\\approx4.0\\times10^9\\ \\text{T}$.`,
          principle:
            'At $R_m=R_{\\text{acc}}$, the ram pressure of the infalling wind equals the magnetic pressure of the dipole; the wind density follows from the accretion rate and the free-fall speed.',
          solution: `At the magnetospheric radius, balance the wind ram pressure against the magnetic pressure:
$$\\frac{B_{0,c}^2R_{\\text{NS}}^6}{2\\mu_0R_{\\text{acc}}^6}=\\rho_wv_{\\text{rel}}^2.$$
For $v_w\\gg v_{\\text{orb}}$, the relative speed is approximately the free-fall speed,
$$v_{\\text{rel}}\\approx\\sqrt{\\frac{2GM_{\\text{NS}}}{R_{\\text{acc}}}}.$$
The wind density is
$$\\rho_w=\\frac{\\dot M_{\\text{acc}}}{\\pi R_{\\text{acc}}^2v_{\\text{rel}}}.$$
Hence
$$\\frac{B_{0,c}^2R_{\\text{NS}}^6}{2\\mu_0R_{\\text{acc}}^6}
=\\frac{\\dot M_{\\text{acc}}}{\\pi R_{\\text{acc}}^2}\\sqrt{\\frac{2GM_{\\text{NS}}}{R_{\\text{acc}}}}.$$
Solving for $B_{0,c}$,
$$B_{0,c}=\\left[\\frac{2\\mu_0\\dot M_{\\text{acc}}\\sqrt{2GM_{\\text{NS}}}}{\\pi R_{\\text{NS}}^6}\\right]^{1/2}R_{\\text{acc}}^{7/4}.$$
Using $\\dot M_{\\text{acc}}\\approx9.74\\times10^{11}\\ \\text{kg s}^{-1}$, $M_{\\text{NS}}=2.0\\,M_\\odot$, $R_{\\text{NS}}=11\\ \\text{km}$ and $R_{\\text{acc}}=5.9\\times10^7\\ \\text{m}$,
$$B_{0,c}\\approx4.0\\times10^9\\ \\text{T}.$$`,
          rubric: [
            r('B1', 'Equates the wind ram pressure to the magnetic pressure at $R_m=R_{\\text{acc}}$.'),
            r('M2', 'Uses $v_{\\text{rel}}\\approx\\sqrt{2GM_{\\text{NS}}/R_{\\text{acc}}}$ and $\\rho_w=\\dot M_{\\text{acc}}/(\\pi R_{\\text{acc}}^2v_{\\text{rel}})$.'),
            r('M2', 'Solves for $B_{0,c}$ and obtains the correct power $R_{\\text{acc}}^{7/4}$.'),
            r('A2', 'Evaluates $B_{0,c}\\approx4.0\\times10^9$ T.')
          ]
        }
      ]
    },
    {
      no: 8,
      title: 'T08 - Shadow of a Black Hole',
      marks: 20,
      stem: `The Event Horizon Telescope (EHT) has released an image of the supermassive black hole at the centre of the M87 galaxy. We consider a simplified model of a non-rotating, static, spherically symmetric black hole of mass $M=6.5\\times10^9\\,M_\\odot$, surrounded by a massless, thin, planar accretion disk of inner and outer radii $a_{\\text{inner}}=6R_{\\text{SC}}$ and $a_{\\text{outer}}=10R_{\\text{SC}}$, where $R_{\\text{SC}}$ is the Schwarzschild radius.

The accretion disk is the only source of light. Every point on the disk emits light in all directions, and the light travels under the influence of the gravitational field of the black hole. The path of the light rays is governed by
$$\\frac12v_r^2+\\frac{L^2}{2r^2}\\left(1-\\frac{2GM}{c^2r}\\right)=E,
\\qquad v_\\phi=r\\omega=\\frac{L}{r},$$
where $r\\in(R_{\\text{SC}},\\infty)$ is the radial coordinate, $\\phi\\in[0,2\\pi)$ is the azimuthal angle, and $E$ and $L$ are constants related to the conserved energy and angular momentum. Here $v_r\\equiv dr/dt$, $v_\\phi$ is the tangential velocity, and $\\omega\\equiv d\\phi/dt$. The impact parameter is $b=L/\\sqrt{2E}$. Time dilation is neglected.

Differentiating the first equation gives
$$\\frac{dv_r}{dt}-\\frac{L^2}{r^3}+\\frac{3GML^2}{c^2r^4}=0.$$`,
      parts: [
        {
          label: 'T08.1',
          marks: 4,
          prompt:
            'Circular light trajectories can exist around the black hole. Find the radius $r_{\\text{ph}}$ and impact parameter $b_{\\text{ph}}$ for such photon trajectories in terms of $M$ and relevant constants.',
          answer: `$r_{\\text{ph}}=\\dfrac{3GM}{c^2}$, $b_{\\text{ph}}=\\dfrac{3\\sqrt3\\,GM}{c^2}$.`,
          principle:
            'A circular photon trajectory has constant $r$, so both $v_r$ and $dv_r/dt$ vanish; the radial equation then gives the impact parameter at that radius.',
          solution: `For a circular trajectory, $r$ is constant, hence
$$v_r=0,\\qquad \\frac{dv_r}{dt}=0.$$
Substituting into the differentiated radial equation,
$$-\\frac{L^2}{r^3}+\\frac{3GML^2}{c^2r^4}=0
\\quad\\Longrightarrow\\quad
r_{\\text{ph}}=\\frac{3GM}{c^2}.$$
With $v_r=0$, the radial equation gives
$$\\frac{L^2}{2r_{\\text{ph}}^2}\\left(1-\\frac{2GM}{c^2r_{\\text{ph}}}\\right)=E.$$
Since $2GM/(c^2r_{\\text{ph}})=2/3$,
$$\\frac{L^2}{2r_{\\text{ph}}^2}\\times\\frac13=E
\\quad\\Longrightarrow\\quad
b_{\\text{ph}}=\\frac{L}{\\sqrt{2E}}
=\\frac{r_{\\text{ph}}}{\\sqrt{1/3}}=\\sqrt3\\,r_{\\text{ph}}
=\\frac{3\\sqrt3\\,GM}{c^2}.$$`,
          rubric: [
            r('B1', 'Imposes $v_r=0$ and $dv_r/dt=0$ for a circular photon trajectory.'),
            r('M1', 'Obtains $r_{\\text{ph}}=3GM/c^2$ from the differentiated radial equation.'),
            r('A2', 'Obtains $b_{\\text{ph}}=3\\sqrt3\\,GM/c^2$.')
          ]
        },
        {
          label: 'T08.2',
          marks: 2,
          prompt:
            'Calculate the time $T_{\\text{ph}}$ taken for completing one full orbit of the circular light trajectory in seconds.',
          answer: `$T_{\\text{ph}}=\\dfrac{6\\pi GM}{c^3}\\approx6.0\\times10^5\\ \\text{s}$ (full credit $5.9$-$6.1\\times10^5$ s).`,
          principle:
            'The photon travels around the circular orbit at speed $c$, so the period is the circumference divided by $c$.',
          solution: `The circumference of the circular photon orbit is $2\\pi r_{\\text{ph}}$, and the photon moves at speed $c$. Therefore
$$T_{\\text{ph}}=\\frac{2\\pi r_{\\text{ph}}}{c}
=\\frac{2\\pi}{c}\\frac{3GM}{c^2}
=\\frac{6\\pi GM}{c^3}.$$
With $M=6.5\\times10^9\\,M_\\odot=1.292\\times10^{40}\\ \\text{kg}$,
$$T_{\\text{ph}}=\\frac{6\\pi\\times6.674\\times10^{-11}\\times1.292\\times10^{40}}{(2.998\\times10^8)^3}
\\approx6.0\\times10^5\\ \\text{s}.$$`,
          rubric: [
            r('B1', 'Uses $T_{\\text{ph}}=2\\pi r_{\\text{ph}}/c=6\\pi GM/c^3$.'),
            r('A1', 'Obtains $T_{\\text{ph}}\\approx6.0\\times10^5$ s.')
          ]
        },
        {
          label: 'T08.3a',
          marks: 2,
          prompt: `The radial velocity equation can be compared with an equation of the form $v_r^2/2+V_{\\text{eff}}(r)=E$. The effective potential $V_{\\text{eff}}/L^2$ has two special radii, $r_\\alpha$ and $r_\\beta$: one where it vanishes and one where it has its maximum.

Obtain expressions for $r_\\alpha$ and $r_\\beta$ in terms of $M$ and relevant constants.`,
          answer: `$r_\\alpha=\\dfrac{2GM}{c^2}=R_{\\text{SC}}$, $r_\\beta=\\dfrac{3GM}{c^2}=r_{\\text{ph}}$.`,
          principle:
            '$r_\\alpha$ is the radius where $V_{\\text{eff}}$ vanishes, and $r_\\beta$ is the radius where $V_{\\text{eff}}$ has its maximum (zero derivative).',
          solution: `From the radial equation, the effective potential is
$$\\frac{V_{\\text{eff}}}{L^2}=\\frac{1}{2r^2}\\left(1-\\frac{2GM}{c^2r}\\right).$$
The radius $r_\\alpha$ where $V_{\\text{eff}}=0$ satisfies
$$1-\\frac{2GM}{c^2r_\\alpha}=0
\\quad\\Longrightarrow\\quad
r_\\alpha=\\frac{2GM}{c^2}=R_{\\text{SC}}.$$
The radius $r_\\beta$ of the maximum is found from $dV_{\\text{eff}}/dr=0$. Differentiating,
$$\\frac{d}{dr}\\left[\\frac{1}{2r^2}\\left(1-\\frac{2GM}{c^2r}\\right)\\right]
=-\\frac{1}{r^3}+\\frac{3GM}{c^2r^4}=0,$$
which gives
$$r_\\beta=\\frac{3GM}{c^2}=r_{\\text{ph}}.$$`,
          rubric: [
            r('B1', 'Identifies $r_\\alpha$ as the zero of $V_{\\text{eff}}$ and $r_\\beta$ as its maximum.'),
            r('A1', 'Obtains $r_\\alpha=2GM/c^2$ and $r_\\beta=3GM/c^2$.')
          ]
        },
        {
          label: 'T08.3b',
          marks: 3,
          prompt:
            'A photon travelling inward from the accretion disk towards the black hole can still escape to infinity in some cases. Find the expression for the smallest value of the turning-point radius $r_t$ for such a photon, in terms of $M$ and relevant constants. Find the expression for the minimum value of the impact parameter $b_{\\text{min}}$ for this photon.',
          answer: `$r_t=\\dfrac{3GM}{c^2}$, $b_{\\text{min}}=\\dfrac{3\\sqrt3\\,GM}{c^2}$.`,
          principle:
            'The smallest possible turning point is the radius of the maximum of the effective potential; a photon with this impact parameter asymptotically circles the black hole before escaping.',
          solution: `A photon can escape to infinity only if its turning point lies at or outside the peak of the effective potential. The smallest possible turning-point radius is therefore the radius of the peak,
$$r_t=r_\\beta=\\frac{3GM}{c^2}.$$
The corresponding impact parameter is the critical one,
$$b_{\\text{min}}=b_{\\text{ph}}=\\frac{3\\sqrt3\\,GM}{c^2}.$$
Photons with $b<b_{\\text{min}}$ fall into the black hole; photons with $b>b_{\\text{min}}$ are deflected and escape.`,
          rubric: [
            r('B1', 'Identifies the smallest turning point with the peak of $V_{\\text{eff}}$.'),
            r('M1', 'Obtains $r_t=3GM/c^2$.'),
            r('A1', 'Obtains $b_{\\text{min}}=3\\sqrt3\\,GM/c^2$.')
          ]
        },
        {
          label: 'T08.4',
          marks: 5,
          prompt: `A ray of light coming from a radius $r_{\\text{actual}}$ from the centre of the system in the plane of the sky suffers strong bending and reaches an observer at a large distance. To this observer the ray appears to have originated from a distance $r_{\\text{app}}\\approx b$ from the black-hole centre in the plane of the sky, where $b$ is the impact parameter. For points on the accretion disk at $r=r_{\\text{actual}}$,
$$b(r_{\\text{actual}})\\approx r_{\\text{actual}}\\left(1+\\frac{R_{\\text{SC}}}{r_{\\text{actual}}}\\right)^{1/2}.$$
For a distant observer with a face-on view, the image is circularly symmetric.

Determine the outermost apparent radius $r_{\\text{outer}}$ and the innermost apparent radius $r_{\\text{inner}}$ of the image in units of au.`,
          answer: `$r_{\\text{outer}}\\approx1.3\\times10^3\\ \\text{au}$ (full credit $1.2$-$1.4\\times10^3$ au), $r_{\\text{inner}}\\approx3.3\\times10^2\\ \\text{au}$ (full credit $3.2$-$3.4\\times10^2$ au).`,
          principle:
            'The outer edge of the image comes from the outer edge of the disk, while the inner edge is set by the critical impact parameter of the photon sphere, not by the disk’s inner radius.',
          solution: `The outer apparent radius corresponds to light emitted from the outer edge of the disk, $a_{\\text{outer}}=10R_{\\text{SC}}$:
$$r_{\\text{outer}}\\approx b_{\\text{outer}}
=a_{\\text{outer}}\\left(1+\\frac{R_{\\text{SC}}}{a_{\\text{outer}}}\\right)^{1/2}
=10R_{\\text{SC}}\\sqrt{1.1}=10.488R_{\\text{SC}}.$$
For $M=6.5\\times10^9\\,M_\\odot$,
$$R_{\\text{SC}}=\\frac{2GM}{c^2}
=\\frac{2\\times6.674\\times10^{-11}\\times1.292\\times10^{40}}{(2.998\\times10^8)^2}
=1.92\\times10^{13}\\ \\text{m}=128\\ \\text{au}.$$
Hence
$$r_{\\text{outer}}\\approx10.488\\times128\\ \\text{au}\\approx1.3\\times10^3\\ \\text{au}.$$

The innermost apparent radius is set by the photon that goes closest to the black hole and still escapes, i.e. the circular photon orbit. Thus
$$r_{\\text{inner}}\\approx b_{\\text{ph}}=\\frac{3\\sqrt3\\,GM}{c^2}
=\\frac{3\\sqrt3}{2}R_{\\text{SC}}
=2.598\\times128\\ \\text{au}\\approx3.3\\times10^2\\ \\text{au}.$$`,
          rubric: [
            r('B1', 'Uses $r_{\\text{outer}}\\approx b(a_{\\text{outer}})$ with $a_{\\text{outer}}=10R_{\\text{SC}}$.'),
            r('M2', 'Computes $R_{\\text{SC}}\\approx128$ au and $r_{\\text{outer}}\\approx1.3\\times10^3$ au.'),
            r('A2', 'Identifies $r_{\\text{inner}}\\approx b_{\\text{ph}}$ and obtains $r_{\\text{inner}}\\approx3.3\\times10^2$ au.')
          ]
        },
        {
          label: 'T08.5a',
          marks: 2,
          prompt: `Consider an isolated supermassive black hole of mass $M=6.5\\times10^9\\,M_\\odot$ without any accretion disk. A brief strong burst of electromagnetic radiation occurs for $5\\ \\text{s}$ at a point Z at a distance $r_Z=6R_{\\text{SC}}$ from the black hole. The burst emits light in all directions. An observer far from the black hole takes a long-exposure image of the region around the black hole for $60\\ \\text{s}$.

Choose the correct option: the number of possible paths for light to travel from Z to the observer is
(A) at most one; (B) exactly one; (C) exactly two; (D) greater than two.`,
          answer: '(D) Greater than two.',
          principle:
            'A point source near a black hole has infinitely many lensed paths to the observer, corresponding to different numbers of half-orbits around the black hole in both senses of rotation.',
          solution: `The shortest path is the direct path from Z to the observer, bent by gravity. The next path can go half-way around the black hole in the anti-clockwise sense, then one and a half revolutions, then two and a half, and so on. The same series exists in the clockwise sense. Therefore there are infinitely many possible paths, i.e. greater than two.`,
          rubric: [
            r('B1', 'Recognises the direct path plus the series of paths with additional half-orbits around the black hole in both senses.'),
            r('A1', 'Selects option (D).')
          ]
        },
        {
          label: 'T08.5b',
          marks: 2,
          prompt:
            'Choose the correct option: the number of images of the electromagnetic burst at Z that will be seen in the long-exposure image is (A) at most one; (B) exactly one; (C) exactly two; (D) greater than two.',
          answer: '(A) At most one.',
          principle:
            'The arrival times of the lensed paths differ by at least the light-crossing time of the orbit, which is much longer than the 60 s exposure; the burst itself lasts only 5 s.',
          solution: `From T08.2, light takes about $6.0\\times10^5\\ \\text{s}\\approx166.7\\ \\text{h}$ to complete a circular orbit around this black hole. The difference in arrival times between successive lensed paths is at least about half of this, i.e. about $83\\ \\text{h}$. Each signal lasts only the $5\\ \\text{s}$ duration of the burst. A 60 s exposure can therefore catch either one image or none, depending on whether it happens to include the short arrival window of one signal. Hence the number of images is at most one.`,
          rubric: [
            r('B1', 'Compares the $166.7$ h orbital light time and the $5$ s burst duration with the $60$ s exposure.'),
            r('A1', 'Selects option (A).')
          ]
        }
      ]
    },
    {
      no: 9,
      title: 'T09 - Atmospheric Seeing',
      marks: 35,
      stem: `A telescope with an achromatic convex objective lens of diameter $D=15\\ \\text{cm}$ and focal length $f=200\\ \\text{cm}$ is pointed at a star at the zenith.

The image of an astronomical source is affected by “atmospheric seeing”. The boundaries between atmospheric layers and the refractive indices of the layers change continuously due to turbulence and temperature variation. This leads to tiny changes in the position of the image in the focal plane, known as the “twinkling effect”. Apart from the diffraction-limited finite size of the image, no interference effects are considered.

We consider two lowest atmospheric layers with refractive indices $n_1$ and $n_2$ ($n_1>n_2$). The boundary between them is at a height $H=1\\ \\text{km}$ directly above the telescope objective, with a tilt $\\theta=30^\\circ$ with respect to the horizontal plane. In all parts, $\\theta$ is positive in the anti-clockwise direction. For monochromatic light, $n_1=1.00027$ and $n_2=1.00026$. Let $\\alpha$ be the angular shift in the position of the image at the focal plane for a star at the zenith.`,
      parts: [
        {
          label: 'T09.1',
          marks: 1,
          prompt:
            'Find the diameter $d_{\\text{image}}$ (in m) of the image of a point source produced by the objective lens at its focal plane for green light ($\\lambda=550\\ \\text{nm}$), considering only diffraction.',
          answer: `$d_{\\text{image}}=1.22\\dfrac{\\lambda f}{D}=8.95\\times10^{-6}\\ \\text{m}$.`,
          principle:
            'The diffraction-limited angular radius of the image is $1.22\\lambda/D$, so the linear diameter in the focal plane is $1.22\\lambda f/D$.',
          solution: `The angular radius of the diffraction disk is $1.22\\lambda/D$, so its diameter in the focal plane is
$$d_{\\text{image}}=1.22\\frac{\\lambda f}{D}.$$
Substituting $\\lambda=550\\ \\text{nm}=5.50\\times10^{-7}\\ \\text{m}$, $f=2.00\\ \\text{m}$ and $D=0.15\\ \\text{m}$,
$$d_{\\text{image}}=1.22\\frac{5.50\\times10^{-7}\\times2.00}{0.15}
=8.95\\times10^{-6}\\ \\text{m}.$$`,
          rubric: [r('A1', 'Uses $d_{\\text{image}}=1.22\\lambda f/D$ and obtains $8.95\\times10^{-6}$ m.')]
        },
        {
          label: 'T09.2a',
          marks: 2,
          prompt:
            'Draw an appropriately labelled ray diagram at the boundary showing $n_1$, $n_2$, $\\theta$ and $\\alpha$. (Describe the diagram in words if you are not drawing it.)',
          answer: `A horizontal reference line and a boundary inclined at $\\theta=30^\\circ$ to it, with $n_2$ above the boundary and $n_1$ below. A vertical incident ray from the zenith meets the boundary; the normal to the boundary is drawn dashed. The refracted ray lies closer to the normal than the incident ray, making a small angle $\\alpha$ with the incident direction. $\\theta$ is marked between the boundary and the horizontal, and $\\alpha$ between the incident and refracted rays.`,
          principle:
            'The diagram must show the geometry of refraction at a tilted interface: the incident ray, the normal, the refracted ray, the layer indices, the tilt angle $\\theta$ and the angular deviation $\\alpha$.',
          solution: `Draw the boundary as a straight line tilted by $\\theta=30^\\circ$ above the horizontal, with $n_2$ on the upper side and $n_1$ on the lower side. Draw the normal perpendicular to the boundary at the point of incidence. A ray from the zenith is vertical; the angle between this ray and the normal is $\\theta$. Because $n_1>n_2$, the refracted ray bends toward the normal. The angle between the incident vertical ray and the refracted ray is $\\alpha$. Label the incident ray, the refracted ray, the normal, $n_1$, $n_2$, $\\theta$ and $\\alpha$, and add arrows showing the direction of propagation.`,
          rubric: [
            r('B1', 'Draws the incident and refracted rays, the normal to the boundary, and arrows showing the direction of propagation.'),
            r('A1', 'Labels $n_1$, $n_2$, the tilt angle $\\theta$ and the angular shift $\\alpha$ correctly.')
          ]
        },
        {
          label: 'T09.2b',
          marks: 2,
          prompt:
            'Find the expression for $\\alpha$ in terms of $\\theta$, $n_1$ and $n_2$. Use the small-angle approximations $\\sin\\alpha\\approx\\alpha$ and $\\cos\\alpha\\approx1$.',
          answer: `$\\alpha=\\tan\\theta\\left(1-\\dfrac{n_2}{n_1}\\right)$.`,
          principle:
            'Apply Snell’s law at the tilted boundary. The angle of incidence is $\\theta$ and the angle of refraction is $\\theta-\\alpha$; expanding for small $\\alpha$ gives the required expression.',
          solution: `At the boundary, the angle of incidence (between the vertical ray and the normal) is $\\theta$, and the refracted ray makes an angle $\\theta-\\alpha$ with the normal. Snell’s law gives
$$n_2\\sin\\theta=n_1\\sin(\\theta-\\alpha).$$
Expanding,
$$\\frac{n_2}{n_1}\\sin\\theta=\\sin\\theta\\cos\\alpha-\\cos\\theta\\sin\\alpha.$$
Using $\\sin\\alpha\\approx\\alpha$ and $\\cos\\alpha\\approx1$,
$$\\frac{n_2}{n_1}\\sin\\theta=\\sin\\theta-\\alpha\\cos\\theta.$$
Hence
$$\\alpha\\cos\\theta=\\sin\\theta\\left(1-\\frac{n_2}{n_1}\\right)
\\quad\\Longrightarrow\\quad
\\alpha=\\tan\\theta\\left(1-\\frac{n_2}{n_1}\\right).$$`,
          rubric: [
            r('B1', 'Writes Snell’s law as $n_2\\sin\\theta=n_1\\sin(\\theta-\\alpha)$ and expands for small $\\alpha$.'),
            r('A1', 'Obtains $\\alpha=\\tan\\theta\\,(1-n_2/n_1)$.')
          ]
        },
        {
          label: 'T09.2c',
          marks: 3,
          prompt:
            'Calculate the displacement $\\Delta x_\\theta$ (in m) in the position of the image if $\\theta$ increases by $1\\%$ (keeping $n_1$ and $n_2$ fixed).',
          answer: `$\\Delta x_\\theta=1.40\\times10^{-7}\\ \\text{m}$ (in the direction of increasing $\\theta$).`,
          principle:
            'The image displacement is $f\\Delta\\alpha$; differentiate $\\alpha(\\theta)$ and use $d(\\tan\\theta)/d\\theta=\\sec^2\\theta$ for a small fractional change in $\\theta$.',
          solution: `The shift in the image position is
$$\\Delta x_\\theta=f\\Delta\\alpha=f\\left(1-\\frac{n_2}{n_1}\\right)\\Delta(\\tan\\theta).$$
For a small change $\\Delta\\theta$,
$$\\Delta(\\tan\\theta)=\\sec^2\\theta\\,\\Delta\\theta.$$
Here $\\Delta\\theta=0.01\\theta=0.01\\times30^\\circ=0.3^\\circ=5.236\\times10^{-3}$ rad, and
$$1-\\frac{n_2}{n_1}=1-\\frac{1.00026}{1.00027}=9.997\\times10^{-6}.$$
Thus
$$\\Delta\\alpha=9.997\\times10^{-6}\\times\\sec^230^\\circ\\times5.236\\times10^{-3}
=6.98\\times10^{-8}\\ \\text{rad},$$
and
$$\\Delta x_\\theta=2.00\\times6.98\\times10^{-8}
=1.40\\times10^{-7}\\ \\text{m}.$$`,
          rubric: [
            r('B1', 'Uses $\\Delta x_\\theta=f\\Delta\\alpha$ and $\\Delta(\\tan\\theta)=\\sec^2\\theta\\,\\Delta\\theta$.'),
            r('M1', 'Computes $\\Delta\\theta=5.24\\times10^{-3}$ rad and the factor $1-n_2/n_1\\approx1.0\\times10^{-5}$.'),
            r('A1', 'Obtains $\\Delta x_\\theta\\approx1.40\\times10^{-7}$ m.')
          ]
        },
        {
          label: 'T09.2d',
          marks: 3,
          prompt:
            'Calculate the displacement $\\Delta x_n$ (in m) in the position of the image if $n_2$ increases by $0.0001\\%$ (keeping $n_1$ and $\\theta$ fixed).',
          answer: `$\\Delta x_n=-1.15\\times10^{-6}\\ \\text{m}$ (opposite to the direction of increasing $\\theta$).`,
          principle:
            'Differentiate $\\alpha=\\tan\\theta(1-n_2/n_1)$ with respect to $n_2$; a fractional increase in $n_2$ reduces $\\alpha$ and therefore shifts the image in the negative direction.',
          solution: `From $\\alpha=\\tan\\theta(1-n_2/n_1)$,
$$\\Delta\\alpha=-\\tan\\theta\\frac{\\Delta n_2}{n_1}.$$
The fractional change is $\\Delta n_2/n_2=0.0001\\%=1.0\\times10^{-6}$, so
$$\\Delta n_2=1.0\\times10^{-6}\\times1.00026=1.00026\\times10^{-6}.$$
Hence
$$\\Delta\\alpha=-\\tan30^\\circ\\frac{1.00026\\times10^{-6}}{1.00027}
=-5.77\\times10^{-7}\\ \\text{rad},$$
and
$$\\Delta x_n=f\\Delta\\alpha=2.00\\times(-5.77\\times10^{-7})
=-1.15\\times10^{-6}\\ \\text{m}.$$`,
          rubric: [
            r('B1', 'Differentiates $\\alpha$ with respect to $n_2$ and writes $\\Delta\\alpha=-\\tan\\theta\\,\\Delta n_2/n_1$.'),
            r('M1', 'Computes $\\Delta n_2/n_1\\approx1.0\\times10^{-6}$ and $\\Delta\\alpha\\approx-5.77\\times10^{-7}$ rad.'),
            r('A1', 'Obtains $\\Delta x_n\\approx-1.15\\times10^{-6}$ m with the correct sign.')
          ]
        },
        {
          label: 'T09.3',
          marks: 2,
          prompt: `For white light from a star at the zenith, choose which of the following most closely describes the shape and colour of the image. $x$ increases from left to right.

| Option | Image colour | Image shape | Left edge | Right edge |
|---|---|---|---|---|
| A | White | Circular | - | - |
| B | White | Elliptical | - | - |
| C | Coloured | Circular | Blue | Red |
| D | Coloured | Circular | Red | Blue |
| E | Coloured | Elliptical | Blue | Red |
| F | Coloured | Elliptical | Red | Blue |`,
          answer: 'Option F: a coloured elliptical image, with the red edge on the left and the blue edge on the right.',
          principle:
            'Because the refractive index increases with frequency, blue light is deviated more than red light. The angular shift $\\alpha$ therefore differs across the spectrum, producing an elongated coloured image; the lens inverts the image but does not change the order of the refractive bending.',
          solution: `Blue light has a larger refractive index than red light, so it is bent more at the atmospheric boundary. The image is therefore not a point but an elongated (elliptical) coloured patch. The colour varies from red to blue toward the direction of increasing deviation, i.e. from left to right. The convex lens inverts the image, but this does not affect the refractive-index-dependent ordering of the colours. Hence the correct description is a coloured elliptical image with a red left edge and a blue right edge, option F.`,
          rubric: [
            r('B1', 'States that blue light is refracted more than red light and that the image is therefore coloured and elongated.'),
            r('A1', 'Selects option F (red left edge, blue right edge).')
          ]
        },
        {
          label: 'T09.4a',
          marks: 4,
          prompt: `For the remaining parts, consider monochromatic green light with $\\lambda=550\\ \\text{nm}$. Model the boundary between the layers as a set of infinite zigzag planes (running perpendicular to the page) separated by $d=10\\ \\text{cm}$ along the $x$-axis, with either $\\theta=10^\\circ$ or $\\theta=-10^\\circ$. The atmosphere has width $W\\ll H$.

Consider a section of the atmosphere containing several consecutive zigzag planes. Draw the paths of the incident light rays up to the plane where the telescope objective is placed, and mark the region(s), if any, by “X” where no light rays will reach. (Describe the diagram in words if you are not drawing it.)`,
          answer: `Three families of parallel rays are drawn: the incident vertical rays above the boundary, and two refracted families below it, inclined at $+\\alpha$ and $-\\alpha$ to the vertical, where $\\alpha\\approx1.76\\times10^{-6}$ rad. The two refracted families are separated by $2\\alpha$. Below each ridge where a $+10^\\circ$ plane meets a $-10^\\circ$ plane, the two families leave a dark strip of width $W_X=0.35\\ \\text{cm}$; these strips are marked “X”. All rays carry arrow marks.`,
          principle:
            'Each zigzag facet refracts the vertical rays by $\\pm\\alpha$; adjacent facets therefore produce two sets of parallel rays whose angular separation is $2\\alpha$. Where the two sets fail to overlap at the objective plane, no light arrives.',
          solution: `For $\\theta=10^\\circ$, the angular deviation is
$$\\alpha=\\tan10^\\circ\\left(1-\\frac{1.00026}{1.00027}\\right)
=0.1763\\times9.997\\times10^{-6}
=1.76\\times10^{-6}\\ \\text{rad}.$$
The $+10^\\circ$ and $-10^\\circ$ facets therefore produce two families of parallel rays, one deviated by $+\\alpha$ and the other by $-\\alpha$, with an angular separation $2\\alpha=3.52\\times10^{-6}$ rad. Above the boundary the rays are vertical. Draw the incident vertical rays, the two refracted families with their arrows, and the objective plane at depth $H$ below the boundary. At a ridge where the boundary changes from $+10^\\circ$ to $-10^\\circ$, the two refracted families separate; just below the ridge there is a strip where neither family reaches the objective plane. Mark this strip “X”. Its width is calculated in T09.4b.`,
          rubric: [
            r('B2', 'Draws the incident vertical rays and the two refracted families of parallel rays with the correct inclinations $\\pm\\alpha$ and arrow marks.'),
            r('A2', 'Marks the dark strips below the ridges with “X” and indicates their location correctly.')
          ]
        },
        {
          label: 'T09.4b',
          marks: 3,
          prompt:
            'Calculate the width $W_X$ of such region(s).',
          answer: `$W_X=0.35\\ \\text{cm}$.`,
          principle:
            'The two ray families are separated by an angle $2\\alpha$; after propagating a vertical distance $H$, their horizontal separation is approximately $2\\alpha H$.',
          solution: `The angular separation between the two families is $2\\alpha$, with
$$\\alpha=\\tan10^\\circ\\frac{n_1-n_2}{n_1}
=1.76\\times10^{-6}\\ \\text{rad}.$$
At the objective plane, a vertical distance $H=1\\ \\text{km}=10^5\\ \\text{cm}$ below the boundary, the horizontal separation is
$$W_X\\approx2\\alpha H
=2\\times1.76\\times10^{-6}\\times10^5\\ \\text{cm}
=0.35\\ \\text{cm}.$$`,
          rubric: [
            r('B1', 'Uses the angular separation $2\\alpha$ between the two refracted families.'),
            r('M1', 'Computes $2\\alpha H=2\\times1.76\\times10^{-6}\\times10^5$ cm.'),
            r('A1', 'Obtains $W_X\\approx0.35$ cm.')
          ]
        },
        {
          label: 'T09.4c',
          marks: 4,
          prompt:
            'Find the largest diameter $D_{\\text{max}}$ of the telescope objective with which it will be possible to obtain a single image of a star, by appropriately choosing the location of the telescope relative to the structure of the boundary.',
          answer: `$D_{\\text{max}}=10.0\\ \\text{cm}$.`,
          principle:
            'Two adjacent downward-bending facets produce overlapping stripes of rays and hence two images. A single image is possible only if the objective is placed within one 10 cm period of the zigzag, including the dark strip.',
          solution: `Two adjacent facets with the same downward bend produce overlapping stripes of rays, which form two images. To obtain a single image, the objective must be placed so that it intercepts only one family of rays. The available region spans one full zigzag period,
$$d=10.0\\ \\text{cm},$$
including the dark strip $W_X$. Therefore the largest objective diameter that can be placed entirely within a single-image region is
$$D_{\\text{max}}=10.0\\ \\text{cm}.$$`,
          rubric: [
            r('B1', 'Recognises that adjacent facets produce overlapping stripes and two images.'),
            r('M2', 'Identifies the single-image region with one zigzag period of $10$ cm.'),
            r('A1', 'Obtains $D_{\\text{max}}=10.0$ cm.')
          ]
        },
        {
          label: 'T09.5',
          marks: 6,
          prompt:
            'Consider the case when the zigzag shape of the boundary is allowed in both $x$ and $y$ directions (like a field of pyramids), and $D=100\\ \\text{cm}$ (with $f=200\\ \\text{cm}$). Draw the qualitative pattern of the resulting speckles. Describe the number, arrangement, separation and size of the spots.',
          answer: `Four circular spots arranged in a cross on the $x$ and $y$ axes: two spots on the $x$-axis, each about $3.5\\ \\mu\\text{m}$ from the centre, and two on the $y$-axis at the same distance. The separation between the two spots along each axis is about $7.0\\ \\mu\\text{m}$. Each diffraction spot has a diameter of about $1.3\\ \\mu\\text{m}$, so the four spots are clearly separated and do not overlap.`,
          principle:
            'The $x$-zigzag produces two images displaced along $x$ by $f(2\\alpha)$; the $y$-zigzag produces two images displaced along $y$ by the same amount. The observed pattern is the union of these two pairs, giving four spots on the axes, while the finite aperture sets the diffraction spot size.',
          solution: `For the $x$-zigzag, the angular separation between the two ray families is
$$2\\alpha=3.52\\times10^{-6}\\ \\text{rad}.$$
With $f=2.00\\ \\text{m}$, the image separation is
$$\\Delta x=f(2\\alpha)=2.00\\times3.52\\times10^{-6}
=7.0\\times10^{-6}\\ \\text{m}=7.0\\ \\mu\\text{m}.$$
The same separation occurs along $y$ because the zigzag is symmetric in the two directions. The diffraction-limited diameter of each spot for $D=100\\ \\text{cm}$ is
$$d_{\\text{image}}=1.22\\frac{\\lambda f}{D}
=1.22\\frac{5.50\\times10^{-7}\\times2.00}{1.00}
=1.34\\times10^{-6}\\ \\text{m}\\approx1.3\\ \\mu\\text{m}.$$
Since $7.0\\ \\mu\\text{m}\\gg1.3\\ \\mu\\text{m}$, the four spots are well separated. They lie on the $x$ and $y$ axes, each $3.5\\ \\mu\\text{m}$ from the centre, forming a cross centred on the undeviated direction.`,
          rubric: [
            r('B2', 'Explains that the $x$- and $y$-zigzags each produce two images, giving four spots in total.'),
            r('M2', 'Computes the separation $7.0\\ \\mu\\text{m}$ and the diffraction spot size $1.3\\ \\mu\\text{m}$.'),
            r('A2', 'Describes/draws four clearly separated circular spots lying on the $x$ and $y$ axes (a cross).')
          ]
        },
        {
          label: 'T09.6',
          marks: 5,
          prompt: `For a turbulent atmosphere, again consider the parallel zigzag shape of the boundary layer only along the $x$-direction, but now the angle between two planes changes at a uniform rate from $10^\\circ$ to $-10^\\circ$ in $1.0\\ \\text{s}$. Assume that this leads to a uniform rate of shift of the image position.

Consider a telescope with $D=8\\ \\text{cm}$ and $f=1\\ \\text{m}$. Estimate the longest exposure time $t_{\\text{max}}$ allowed for its CCD camera so that one gets only a single image, and any possible deviation in its position remains less than $1\\%$ of the diffraction-limited diameter of the image.`,
          answer: `$t_{\\text{max}}=0.024\\ \\text{s}$.`,
          principle:
            'Only one stripe of rays may fall on the objective to keep a single image. The image moves at a uniform rate as the facet angle sweeps from $+10^\\circ$ to $-10^\\circ$; the exposure must be short enough that the total motion is less than $1\\%$ of the diffraction image diameter.',
          solution: `The diffraction-limited image diameter for $D=8\\ \\text{cm}$ is
$$d_{\\text{image}}=1.22\\frac{\\lambda f}{D}
=1.22\\frac{5.50\\times10^{-7}\\times1.00}{0.08}
=8.4\\times10^{-6}\\ \\text{m}.$$
The allowed shift is $1\\%$ of this:
$$\\Delta x_{\\text{allowed}}=0.01\\times8.4\\times10^{-6}
=8.4\\times10^{-8}\\ \\text{m}=0.084\\ \\mu\\text{m}.$$
As the facet angle changes from $+10^\\circ$ to $-10^\\circ$, the angular direction of the rays changes by
$$2\\alpha=3.52\\times10^{-6}\\ \\text{rad},$$
so the image shifts by
$$\\Delta x_{\\text{total}}=f(2\\alpha)=1.00\\times3.52\\times10^{-6}
=3.52\\times10^{-6}\\ \\text{m}=3.52\\ \\mu\\text{m}$$
in $1.0\\ \\text{s}$. Therefore the time for a shift of $0.084\\ \\mu\\text{m}$ is
$$t_{\\text{max}}=1.0\\ \\text{s}\\times\\frac{0.084}{3.52}
=0.024\\ \\text{s}.$$`,
          rubric: [
            r('B1', 'Requires a single stripe on the objective and uses the $1\\%$ image-size limit.'),
            r('M2', 'Computes the diffraction image diameter $8.4\\times10^{-6}$ m and the allowed shift $0.084\\ \\mu\\text{m}$.'),
            r('M1', 'Computes the full image shift $3.52\\ \\mu\\text{m}$ in $1.0$ s.'),
            r('A1', 'Obtains $t_{\\text{max}}\\approx0.024$ s.')
          ]
        }
      ]
    },
    {
      no: 10,
      title: 'T10 - Big Bang Nucleosynthesis',
      marks: 35,
      stem: `During the radiation-dominated era in the early Universe, the scale factor of the Universe is $a\\propto t^{1/2}$, where $t$ is the time since the Big Bang. During most of this era, neutrons (n) and protons (p) remain in thermal equilibrium with each other via weak interactions. The number density $N$ of free neutrons or protons is related to the temperature $T$ and their masses $m$ by
$$N\\propto m^{3/2}\\exp\\left(-\\frac{mc^2}{k_BT}\\right),$$
as long as $t\\le t_{\\text{wk}}=1.70\\ \\text{s}$, when $k_BT\\ge k_BT_{\\text{wk}}=800\\ \\text{keV}$. After $t_{\\text{wk}}$, the weak interactions can no longer maintain equilibrium, and free neutrons decay to protons with a half-life of $610.4\\ \\text{s}$.`,
      parts: [
        {
          label: 'T10.1',
          marks: 4,
          prompt:
            'Let the number density of protons be $N_p$ and that of neutrons be $N_n$. Calculate the relative abundance of neutrons, $X_{n,\\text{wk}}=N_n/(N_n+N_p)$, at time $t_{\\text{wk}}$.',
          answer: `$X_{n,\\text{wk}}=0.166$.`,
          principle:
            'In thermal equilibrium, the neutron-to-proton ratio is set by the Boltzmann factor for the mass difference and the $m^{3/2}$ density-of-states factor; the abundance is $X_n=N_n/(N_n+N_p)$.',
          solution: `At $t_{\\text{wk}}$, the number densities satisfy
$$\\frac{N_n}{N_p}
=\\left(\\frac{m_n}{m_p}\\right)^{3/2}
\\exp\\left[-\\frac{(m_n-m_p)c^2}{k_BT_{\\text{wk}}}\\right].$$
Using $m_n\\approx1.675\\times10^{-27}\\ \\text{kg}$, $m_p\\approx1.673\\times10^{-27}\\ \\text{kg}$, so $(m_n-m_p)c^2\\approx1.293\\ \\text{MeV}$, and $k_BT_{\\text{wk}}=0.800\\ \\text{MeV}$,
$$\\frac{N_n}{N_p}
=(1.0012)^{3/2}\\exp\\left(-\\frac{1.293}{0.800}\\right)
\\approx0.199.$$
Therefore
$$X_{n,\\text{wk}}=\\frac{N_n/N_p}{1+N_n/N_p}
=\\frac{0.199}{1.199}\\approx0.166.$$`,
          rubric: [
            r('B1', 'Writes the equilibrium ratio $N_n/N_p=(m_n/m_p)^{3/2}\\exp[-(m_n-m_p)c^2/k_BT_{\\text{wk}}]$.'),
            r('M1', 'Uses $(m_n-m_p)c^2\\approx1.293$ MeV and $k_BT_{\\text{wk}}=0.800$ MeV.'),
            r('M1', 'Computes $N_n/N_p\\approx0.199$.'),
            r('A1', 'Obtains $X_{n,\\text{wk}}\\approx0.166$.')
          ]
        },
        {
          label: 'T10.2a',
          marks: 2,
          prompt:
            'Photons maintain thermal equilibrium and retain a blackbody spectrum at all epochs. Find the index $\\beta$ such that $T(a)\\propto a^\\beta$.',
          answer: `$\\beta=-1$.`,
          principle:
            'For a blackbody spectrum, $\\lambda_{\\text{max}}T$ is constant; cosmological expansion stretches every wavelength as $\\lambda\\propto a$, so $T\\propto a^{-1}$.',
          solution: `Wien’s law gives $\\lambda_{\\text{max}}T=\\text{constant}$. The expansion of the Universe stretches wavelengths as $\\lambda\\propto a$, so
$$T\\propto\\lambda_{\\text{max}}^{-1}\\propto a^{-1}.$$
Therefore
$$\\beta=-1.$$`,
          rubric: [
            r('B1', 'Uses $\\lambda_{\\text{max}}T=$ constant and $\\lambda\\propto a$.'),
            r('A1', 'Obtains $\\beta=-1$.')
          ]
        },
        {
          label: 'T10.2b',
          marks: 2,
          prompt:
            'Five candidate graphs show the spectral energy density versus $\\log\\lambda$ for two temperatures $T_1$ and $T_2$ with $T_2>T_1$. In the correct graph, Wien’s law must hold and the Planck curves at different temperatures must not intersect. Identify the correct graph and describe its essential features.',
          answer: `Graph B. The hotter $T_2$ curve lies above the cooler $T_1$ curve at every wavelength, peaks at a shorter wavelength, and the two curves do not intersect.`,
          principle:
            'Wien’s law requires the hotter blackbody to peak at a shorter wavelength, and Planck curves for different temperatures cannot cross; the hotter curve also has the higher peak intensity.',
          solution: `For $T_2>T_1$, Wien’s law requires the $T_2$ peak at a shorter wavelength. Planck’s law also requires the $T_2$ curve to lie above the $T_1$ curve at every wavelength, so the two curves must not intersect. Graph B satisfies both conditions: its $T_2$ curve is higher everywhere, peaks at a shorter wavelength, and never crosses the $T_1$ curve. Graphs D and E violate Wien’s law, while A and C have intersecting curves.`,
          rubric: [
            r('B1', 'Applies Wien’s law (hotter curve peaks at shorter wavelength) and the non-intersection of Planck curves.'),
            r('A1', 'Selects Graph B.')
          ]
        },
        {
          label: 'T10.3a',
          marks: 5,
          prompt: `After $t_{\\text{wk}}$, deuterium formation is governed by the Saha equation
$$\\frac{N_D}{N_n}=6.5\\eta\\left(\\frac{k_BT}{m_nc^2}\\right)^{3/2}
\\exp\\left[-\\frac{(m_D-m_p-m_n)c^2}{k_BT}\\right],$$
where the baryon-to-photon ratio is $\\eta=6.1\\times10^{-10}$ and $N_D$ is the deuterium number density.

Compute $N_D/N_n$ for at least four reasonably spaced temperatures in the domain $k_BT=60$-$70\\ \\text{keV}$, and draw a smooth curve through the points. Give the computed values.`,
          answer: `A suitable table is
$$\\begin{array}{c|ccccc}
k_BT\\ (\\text{keV}) & 60 & 63 & 66 & 69 & 70\\\\ \\hline
N_D/N_n & 25.5 & 4.64 & 1.01 & 0.247 & 0.159
\\end{array}$$
The smooth curve falls steeply with increasing temperature and crosses $N_D/N_n=1$ near $66$ keV.`,
          principle:
            'Evaluate the Saha equation at several temperatures; the exponential factor dominates, so the ratio falls rapidly as $k_BT$ increases.',
          solution: `Use $(m_D-m_p-m_n)c^2=-2.224\\ \\text{MeV}$, so the exponential is $\\exp(2.224\\ \\text{MeV}/k_BT)$, and $m_nc^2=939.565\\ \\text{MeV}$. At $k_BT=60$ keV,
$$\\frac{N_D}{N_n}=6.5(6.1\\times10^{-10})
\\left(\\frac{0.060}{939.565}\\right)^{3/2}
\\exp\\left(\\frac{2.224}{0.060}\\right)
\\approx25.5.$$
Repeating at $63,66,69$ and $70$ keV gives $4.64$, $1.01$, $0.247$ and $0.159$. Plotting these points and joining them smoothly gives a steeply falling curve that passes through $N_D/N_n=1$ at about $66$ keV.`,
          rubric: [
            r('B1', 'Uses the Saha equation with the correct sign of the exponential (the deuteron is bound, so $(m_D-m_p-m_n)c^2=-2.224$ MeV).'),
            r('M2', 'Computes at least four values of $N_D/N_n$ in the interval $60$-$70$ keV.'),
            r('M1', 'Plots the points and draws a smooth curve through them.'),
            r('A1', 'Obtains a curve crossing unity near $66$ keV with values consistent with the table.')
          ]
        },
        {
          label: 'T10.3b',
          marks: 1,
          prompt:
            'From the plot, find $k_BT_{\\text{nuc}}$ (in keV) when $N_D=N_n$.',
          answer: `$k_BT_{\\text{nuc}}=66.0\\ \\text{keV}$ (full credit $65.4$-$66.6$ keV).`,
          principle:
            'The nucleosynthesis temperature is the temperature at which the Saha ratio $N_D/N_n$ equals unity.',
          solution: `Reading the smooth curve at $N_D/N_n=1$ gives
$$k_BT_{\\text{nuc}}=66.0\\ \\text{keV}.$$`,
          rubric: [r('A1', 'Reads $k_BT_{\\text{nuc}}\\approx66.0$ keV from the curve.')]
        },
        {
          label: 'T10.3c',
          marks: 4,
          prompt:
            'Assume that all free neutrons combine instantaneously with protons at $k_BT_{\\text{nuc}}$ to form deuterium, and all of it immediately converts to helium ($^4_2\\text{He}$). Compute the corresponding epoch or time of nucleosynthesis $t_{\\text{nuc}}$ (in s) for the formation of helium.',
          answer: `$t_{\\text{nuc}}=250\\ \\text{s}$.`,
          principle:
            'During the radiation era $T\\propto a^{-1}$ and $a\\propto t^{1/2}$, so $T\\propto t^{-1/2}$; the time follows from the temperature ratio between $t_{\\text{wk}}$ and $t_{\\text{nuc}}$.',
          solution: `Since $T\\propto a^{-1}$ and $a\\propto t^{1/2}$,
$$T\\propto t^{-1/2}.$$
Therefore
$$\\frac{t_{\\text{nuc}}}{t_{\\text{wk}}}
=\\left(\\frac{T_{\\text{wk}}}{T_{\\text{nuc}}}\\right)^2.$$
With $T_{\\text{wk}}=800$ keV and $T_{\\text{nuc}}=66.0$ keV,
$$t_{\\text{nuc}}=1.70\\left(\\frac{800}{66.0}\\right)^2
=1.70\\times146.9\\approx250\\ \\text{s}.$$`,
          rubric: [
            r('B1', 'Uses $T\\propto t^{-1/2}$ during the radiation-dominated era.'),
            r('M2', 'Forms $t_{\\text{nuc}}=t_{\\text{wk}}(T_{\\text{wk}}/T_{\\text{nuc}})^2$.'),
            r('A1', 'Obtains $t_{\\text{nuc}}\\approx250$ s.')
          ]
        },
        {
          label: 'T10.4',
          marks: 5,
          prompt:
            'Calculate the value of $X_{n,\\text{nuc}}$ immediately before $t_{\\text{nuc}}$.',
          answer: `$X_{n,\\text{nuc}}=0.125$.`,
          principle:
            'Between $t_{\\text{wk}}$ and $t_{\\text{nuc}}$, neutrons decay with mean life $\\tau=t_{1/2}/\\ln2$; the neutron fraction is reduced by $\\exp[-(t_{\\text{nuc}}-t_{\\text{wk}})/\\tau]$, while the total number of nucleons is conserved.',
          solution: `The mean life of the neutron is
$$\\tau=\\frac{t_{1/2}}{\\ln2}=\\frac{610.4}{0.6931}=880.6\\ \\text{s}.$$
The total number of nucleons in a comoving volume, $(N_p+N_n)a^3$, stays constant because neutron decay converts a neutron into a proton. The number of neutrons, $N_na^3$, decreases exponentially:
$$X_{n,\\text{nuc}}=X_{n,\\text{wk}}
\\exp\\left(-\\frac{t_{\\text{nuc}}-t_{\\text{wk}}}{\\tau}\\right).$$
Substituting,
$$X_{n,\\text{nuc}}=0.166\\exp\\left(-\\frac{250-1.70}{880.6}\\right)
=0.166\\,e^{-0.282}\\approx0.125.$$`,
          rubric: [
            r('B1', 'Computes the mean life $\\tau=880.6$ s from the half-life $610.4$ s.'),
            r('M2', 'Writes $X_{n,\\text{nuc}}=X_{n,\\text{wk}}\\exp[-(t_{\\text{nuc}}-t_{\\text{wk}})/\\tau]$ and justifies the conserved total nucleon number.'),
            r('M1', 'Substitutes $t_{\\text{nuc}}=250$ s and $t_{\\text{wk}}=1.70$ s.'),
            r('A1', 'Obtains $X_{n,\\text{nuc}}\\approx0.125$.')
          ]
        },
        {
          label: 'T10.5',
          marks: 3,
          prompt:
            'The primordial helium abundance $Y_{\\text{prim}}$ is defined as the fraction of the total mass in the Universe bound in helium at $T_{\\text{nuc}}$. Obtain a theoretical estimate for $Y_{\\text{prim}}$. For this calculation alone, assume $m_p\\approx m_n$ and $m_{\\text{He}}\\approx4m_n$.',
          answer: `$Y_{\\text{prim}}=0.250$.`,
          principle:
            'Each helium nucleus locks up two neutrons and two protons, so the helium mass fraction is twice the neutron mass fraction when $m_p\\approx m_n$ and $m_{\\text{He}}\\approx4m_n$.',
          solution: `Helium ($^4_2\\text{He}$) forms from two protons and two neutrons, so the number of neutrons locked in helium equals the number of helium nuclei, and the same number of protons is used. With $m_p\\approx m_n$ and $m_{\\text{He}}\\approx4m_n$, the helium mass fraction is
$$Y_{\\text{prim}}=\\frac{4m_nN_{\\text{He}}}{m_pN_p+m_nN_n}
\\approx\\frac{2N_n}{N_p+N_n}=2X_{n,\\text{nuc}}.$$
Using $X_{n,\\text{nuc}}=0.125$,
$$Y_{\\text{prim}}=2\\times0.125=0.250.$$`,
          rubric: [
            r('B1', 'States that helium uses two neutrons and two protons per nucleus.'),
            r('M1', 'Shows that the helium mass fraction is $2X_{n,\\text{nuc}}$ under the stated mass approximations.'),
            r('A1', 'Obtains $Y_{\\text{prim}}=0.250$.')
          ]
        },
        {
          label: 'T10.6a',
          marks: 2,
          prompt: `The primordial helium abundance is difficult to measure because stars continuously convert hydrogen to helium. The amount of stellar processing is characterised by the oxygen-to-hydrogen ratio $(\\text{O/H})$. A compilation of measurements of $(\\text{O/H})$ and helium abundance $Y$ for different galaxies is represented by the following tabulation (the original scatter plot is replaced by these representative values):
$$\\begin{array}{c|cccccccccccc}
(\\text{O/H})\\times10^4 & 0.20 & 0.35 & 0.45 & 0.60 & 0.75 & 0.90 & 1.05 & 1.20 & 1.35 & 1.50 & 1.65 & 1.80\\\\ \\hline
Y & 0.2445 & 0.2449 & 0.2450 & 0.2455 & 0.2456 & 0.2462 & 0.2463 & 0.2469 & 0.2470 & 0.2476 & 0.2477 & 0.2483
\\end{array}$$

Estimate $Y$ for a blue compact dwarf galaxy with $(\\text{O/H})=1.75\\times10^{-4}$.`,
          answer: `$Y=0.2480$ (full credit $0.2475$-$0.2485$).`,
          principle:
            'Fit a straight line to the $Y$ versus $(\\text{O/H})$ data and evaluate it at the specified oxygen abundance.',
          solution: `A least-squares straight-line fit to the tabulated points gives approximately
$$Y=0.244+23\\left(\\frac{\\text{O}}{\\text{H}}\\right).$$
At $(\\text{O/H})=1.75\\times10^{-4}$,
$$Y=0.244+23\\times1.75\\times10^{-4}
=0.244+0.004025=0.2480.$$`,
          rubric: [
            r('B1', 'Fits a straight line to the $Y$ versus $(\\text{O/H})$ data.'),
            r('A1', 'Evaluates the fit at $(\\text{O/H})=1.75\\times10^{-4}$ and obtains $Y\\approx0.2480$.')
          ]
        },
        {
          label: 'T10.6b',
          marks: 2,
          prompt:
            'Obtain the slope $dY/d(\\text{O/H})$ of the straight-line fit to the above data.',
          answer: `$dY/d(\\text{O/H})=23$ (full credit $19$-$27$).`,
          principle:
            'The slope of the linear fit is $\\Delta Y/\\Delta(\\text{O/H})$ between two well-separated points on the fitted line.',
          solution: `Using the fitted line $Y=0.244+23(\\text{O/H})$, the slope is the coefficient of $(\\text{O/H})$:
$$\\frac{dY}{d(\\text{O/H})}=23.$$
Equivalently, from the endpoints of the fit, $(0.2445$ at $0.20\\times10^{-4})$ and $(0.2483$ at $1.80\\times10^{-4})$,
$$\\frac{\\Delta Y}{\\Delta(\\text{O/H})}
=\\frac{0.0038}{1.60\\times10^{-4}}\\approx24,$$
consistent with the quoted value $23$.`,
          rubric: [
            r('B1', 'Computes the slope from two well-separated points on the fitted line.'),
            r('A1', 'Obtains $dY/d(\\text{O/H})\\approx23$.')
          ]
        },
        {
          label: 'T10.6c',
          marks: 2,
          prompt:
            'Estimate the primordial helium abundance $Y_{\\text{prim}}^{\\text{obs}}$ based on the above observations.',
          answer: `$Y_{\\text{prim}}^{\\text{obs}}=0.2440$ (full credit $0.2435$-$0.2445$).`,
          principle:
            'The primordial abundance is the intercept of the linear fit: extrapolate the observed $Y$ versus $(\\text{O/H})$ relation to zero oxygen abundance, where stellar processing vanishes.',
          solution: `Extrapolating the fitted line to $(\\text{O/H})=0$,
$$Y_{\\text{prim}}^{\\text{obs}}=0.2440.$$
This intercept represents the helium abundance before any stellar processing.`,
          rubric: [
            r('B1', 'Identifies the primordial abundance with the zero-abundance intercept of the fit.'),
            r('A1', 'Obtains $Y_{\\text{prim}}^{\\text{obs}}\\approx0.2440$.')
          ]
        },
        {
          label: 'T10.7',
          marks: 3,
          prompt:
            'The deviation between $Y_{\\text{prim}}$ and $Y_{\\text{prim}}^{\\text{obs}}$ can be reconciled by changing the baryon-to-photon ratio $\\eta$. When $\\eta$ is decreased, indicate whether each of $N_D/N_n(T)$, $T_{\\text{nuc}}$ (when $N_D=N_n$), $t_{\\text{nuc}}$, $X_{n,\\text{nuc}}$ and $Y_{\\text{prim}}$ increases ($\\uparrow$) or decreases ($\\downarrow$).',
          answer: `$N_D/N_n(T)\\downarrow$, $T_{\\text{nuc}}\\downarrow$, $t_{\\text{nuc}}\\uparrow$, $X_{n,\\text{nuc}}\\downarrow$, $Y_{\\text{prim}}\\downarrow$.`,
          principle:
            'The Saha ratio is proportional to $\\eta$; lowering $\\eta$ shifts the $N_D=N_n$ crossing to a lower temperature, which delays nucleosynthesis, allows more neutron decay, and lowers the final helium fraction.',
          solution: `From the Saha equation, $N_D/N_n(T)\\propto\\eta$. If $\\eta$ decreases, then at fixed $T$ the ratio $N_D/N_n$ decreases.

The condition $N_D=N_n$ is therefore reached at a lower temperature, so $T_{\\text{nuc}}\\downarrow$. Since $T\\propto t^{-1/2}$, a lower $T_{\\text{nuc}}$ corresponds to a longer time, so $t_{\\text{nuc}}\\uparrow$.

A longer interval between $t_{\\text{wk}}$ and $t_{\\text{nuc}}$ allows more neutrons to decay, so $X_{n,\\text{nuc}}\\downarrow$ and hence $Y_{\\text{prim}}=2X_{n,\\text{nuc}}\\downarrow$.

Thus:
$$\\eta\\downarrow\\quad\\Rightarrow\\quad
\\frac{N_D}{N_n}(T)\\downarrow,\\quad
T_{\\text{nuc}}\\downarrow,\\quad
t_{\\text{nuc}}\\uparrow,\\quad
X_{n,\\text{nuc}}\\downarrow,\\quad
Y_{\\text{prim}}\\downarrow.$$`,
          rubric: [
            r('B1', 'Uses $N_D/N_n\\propto\\eta$ to conclude that $N_D/N_n$ and $T_{\\text{nuc}}$ decrease.'),
            r('M2', 'Uses $T\\propto t^{-1/2}$ to conclude $t_{\\text{nuc}}$ increases, then more neutron decay lowers $X_{n,\\text{nuc}}$ and $Y_{\\text{prim}}$.')
          ]
        }
      ]
    },
    {
      no: 11,
      title: 'T11 - Stars through Graphs',
      marks: 50,
      stem: `Stars can be well approximated as spherically symmetric objects, so the radial distance $r$ from the centre can be chosen as the only independent variable in modelling stellar interiors. The mass contained within a sphere of radius $r$ is $m(r)$. The luminosity $l(r)$ is the net energy flowing outward through a spherical surface of radius $r$ per unit time. Other quantities of interest, such as the density $\\rho(r)$, temperature $T(r)$, hydrogen mass fraction $X(r)$, helium mass fraction $Y(r)$ and nuclear energy generation rate per unit mass per unit time $\\epsilon_{\\text{nuc}}(r)$, are functions of $r$. Diffusion and gravitational settling of elements are neglected. The symbol “log” refers to logarithm to base 10. The problem consists of three independent parts.`,
      parts: [
        {
          label: 'T11.1a',
          marks: 6,
          prompt: `**Part 1: Inside a star.** A graph shows three structural quantities A, B and C as functions of the fractional radius $r/R$ in a stellar model of mass $1\\,M_\\odot$ and age $4\\ \\text{Gyr}$, where $R$ is the photospheric radius. The surface helium mass fraction and metallicity are $(Y_s,Z_s)=(0.28,0.02)$. All quantities are normalised by their respective maximum values.

The curves have the following shapes: curve A starts at $0.55$ at $r/R=0$ and rises monotonically to $1.0$ at $r/R\\approx0.30$, then remains at $1.0$ out to the surface. Curve B starts at $0$ at the centre and rises monotonically to $1.0$ at $r/R\\approx0.30$, then remains at $1.0$. Curve C starts at $1.0$ at the centre and decreases monotonically to about $0.02$ at $r/R=1$.

Identify the three quantities A, B and C uniquely from among the five possibilities $T(r)$, $l(r)$, $\\epsilon_{\\text{nuc}}(r)$, $X(r)$ and $Y(r)$.`,
          answer: `A $\\to X(r)$ (hydrogen mass fraction), B $\\to l(r)$ (luminosity), C $\\to T(r)$ (temperature).`,
          principle:
            'Hydrogen and luminosity increase outward and saturate just outside the hydrogen-burning core, while temperature, nuclear energy generation and helium decrease outward from the centre. The central value and the surface value distinguish the decreasing quantities.',
          solution: `Both $X$ and $l$ increase with $r$, while $T$, $\\epsilon_{\\text{nuc}}$ and $Y$ decrease with $r$. Therefore A and B must be $X$ and $l$.

For a $1\\,M_\\odot$ star of age $4\\ \\text{Gyr}$, hydrogen is not exhausted at the centre ($X\\neq0$), so B cannot be $X$. Also $l=0$ at the centre, which matches B. Hence B is $l(r)$ and A is $X(r)$.

Both $X$ and $l$ saturate to their maximum values just outside the hydrogen-burning core, at $r/R\\approx0.30$, consistent with the curves.

The decreasing quantity C is one of $T$, $\\epsilon_{\\text{nuc}}$ and $Y$. $Y$ cannot be close to zero at the surface compared with its central value, and $\\epsilon_{\\text{nuc}}$ becomes extremely small just outside the core ($r/R\\lesssim0.3$), not at the surface. Therefore C is $T(r)$: its surface value is about $10^3$ K, compared with about $10^6$ K at the centre.`,
          rubric: [
            r('B2', 'Notes that $X$ and $l$ increase outward, so A and B are $X$ and $l$.'),
            r('M2', 'Uses $l=0$ and $X\\neq0$ at the centre to assign B to $l$ and A to $X$.'),
            r('A2', 'Identifies C as $T(r)$ by excluding $Y$ and $\\epsilon_{\\text{nuc}}$.')
          ]
        },
        {
          label: 'T11.1b',
          marks: 3,
          prompt:
            'What is the mass fraction of helium at the centre, $Y_c$, of the star?',
          answer: `$Y_c=0.59$ (full credit $0.59$-$0.61$).`,
          principle:
            'The surface hydrogen fraction follows from $X_s=1-Y_s-Z_s$; the central hydrogen fraction is the central normalised value of curve A multiplied by $X_s$, and $Y_c=1-X_c-Z_c$ with $Z_c=Z_s$.',
          solution: `The surface hydrogen mass fraction is
$$X_s=1-Y_s-Z_s=1-0.28-0.02=0.70.$$
The central normalised value of curve A is about $0.55$, so
$$X_c\\approx0.55X_s=0.55\\times0.70=0.385\\approx0.39.$$
Metals are not settled or diffused, so $Z_c=Z_s=0.02$. Therefore
$$Y_c=1-X_c-Z_c=1-0.39-0.02=0.59.$$`,
          rubric: [
            r('B1', 'Computes $X_s=1-Y_s-Z_s=0.70$.'),
            r('M1', 'Reads the central normalised value $0.55$ and obtains $X_c\\approx0.39$.'),
            r('A1', 'Obtains $Y_c\\approx0.59$.')
          ]
        },
        {
          label: 'T11.1c',
          marks: 5,
          prompt:
            'Sketch the remaining two quantities from the list of five (which were not identified as curves A, B or C) as functions of $r/R$ on the same graph, and label them by their respective quantities. Describe the shape and key values of each curve.',
          answer: `$\\epsilon_{\\text{nuc}}(r)$: starts at its normalised maximum $1.0$ at $r/R=0$, decreases smoothly and reaches zero near $r/R\\approx0.30$; it mirrors the luminosity curve. $Y(r)$: starts at its normalised maximum $1.0$ at the centre, decreases smoothly, and flattens beyond $r/R\\approx0.30$ at the surface value $Y_s/Y_c=0.28/0.59\\approx0.47$; it mirrors the hydrogen curve.`,
          principle:
            'Nuclear energy generation is concentrated in the core and must mirror the luminosity profile, while helium is produced where hydrogen is consumed and therefore mirrors the hydrogen profile, flattening outside the core at the surface abundance.',
          solution: `The remaining quantities are $\\epsilon_{\\text{nuc}}(r)$ and $Y(r)$.

- $\\epsilon_{\\text{nuc}}$ must mirror $l(r)$: it is maximal at the centre, falls smoothly through the hydrogen-burning core, and is essentially zero for $r/R\\gtrsim0.30$. The sketch therefore starts at $(0,1)$ and goes smoothly to zero between $r/R=0.25$ and $0.35$.
- $Y$ must mirror $X$: it starts at its maximum at the centre, decreases through the core, and flattens outside the core. The flattened value corresponds to $Y_s=0.28$, normalised by the central value $Y_c=0.59$:
$$\\frac{Y_s}{Y_c}=\\frac{0.28}{0.59}\\approx0.47.$$
Thus the $Y$ curve starts at $(0,1)$, decreases smoothly, and flattens at about $0.47$ for $r/R\\gtrsim0.30$.`,
          rubric: [
            r('B2', 'Sketch of $\\epsilon_{\\text{nuc}}$ starts at $(0,1)$, falls smoothly and reaches zero near $r/R\\approx0.30$, mirroring $l(r)$.'),
            r('M2', 'Sketch of $Y$ starts at $(0,1)$, decreases and flattens outside the core at $Y_s/Y_c\\approx0.47$, mirroring $X(r)$.'),
            r('A1', 'Both curves are correctly labelled and have the correct overall shapes.')
          ]
        },
        {
          label: 'T11.2a',
          marks: 1,
          prompt: `**Part 2: Evolving stars.** Consider a $1\\,M_\\odot$ star with initial uniform composition $Y_0=0.28$ and $Z_0=0.02$. The evolutionary track and the four panels of $T_{\\text{eff}}$, $\\log(L/L_\\odot)$, $\\log(R/R_\\odot)$ and $Y_c$ versus age are represented by the following key read-off points:
$$\\begin{array}{c|c|c|c|c}
\\text{Age (Gyr)} & T_{\\text{eff}}\\ (\\text{K}) & \\log(L/L_\\odot) & \\log(R/R_\\odot) & Y_c\\\\ \\hline
0.0 & 5800 & 0.00 & 0.00 & 0.28\\\\
4.0 & 5700 & 0.00 & 0.00 & 0.60\\\\
5.0 & 5600 & 0.10 & 0.00 & 0.70\\\\
8.5 & 5200 & 0.50 & 0.25 & 0.98\\\\
11.0\\ (P) & 5500 & 0.20 & 0.25 & 0.98\\\\
11.884\\ (Q) & 4000 & 2.50 & 1.60 & 0.98\\\\
11.896 & 4700 & 1.90 & 1.50 & 0.98\\\\
11.960 & 5000 & 2.20 & 1.30 & 0.00
\\end{array}$$

What is the approximate main-sequence lifetime $t_{\\text{MS}}$ (in years) of the star?`,
          answer: `$t_{\\text{MS}}\\approx8.5\\times10^9\\ \\text{yr}$ (full credit $8.0$-$9.0\\times10^9$ yr).`,
          principle:
            'The main-sequence lifetime ends when the central helium fraction reaches its maximum, $Y_{c,\\text{max}}=1-Z_c$, which occurs at the end of core hydrogen burning.',
          solution: `During the main sequence, the central helium mass fraction rises steadily to its maximum $Y_{c,\\text{max}}=1-Z_c=0.98$. The tabulated track reaches $Y_c=0.98$ at an age of about $8.5\\ \\text{Gyr}$. Therefore
$$t_{\\text{MS}}\\approx8.5\\times10^9\\ \\text{yr}.$$`,
          rubric: [r('A1', 'Reads $t_{\\text{MS}}\\approx8.5\\times10^9$ yr.')]
        },
        {
          label: 'T11.2b',
          marks: 1,
          prompt:
            'What is the approximate duration $\\Delta t_{\\text{He}}$ (in years) for which the star burns helium in its core?',
          answer: `$\\Delta t_{\\text{He}}\\approx64\\times10^6\\ \\text{yr}$ (full credit $62$-$66\\times10^6$ yr).`,
          principle:
            'Core helium burning lasts from the onset of helium burning, when $Y_c$ starts to fall from its maximum, until $Y_c$ reaches zero.',
          solution: `The helium-burning phase begins when $Y_c$ starts to decrease from its maximum $0.98$ at about $11.896\\ \\text{Gyr}$, and ends when $Y_c=0$ at about $11.960\\ \\text{Gyr}$. Hence
$$\\Delta t_{\\text{He}}=(11.960-11.896)\\times10^9\\ \\text{yr}
=0.064\\times10^9\\ \\text{yr}=64\\ \\text{Myr}.$$`,
          rubric: [r('A1', 'Reads $\\Delta t_{\\text{He}}\\approx64\\times10^6$ yr.')]
        },
        {
          label: 'T11.2c',
          marks: 3,
          prompt:
            'What fraction $f_H$ of the initial amount of hydrogen at its centre has been burnt when the luminosity of the star is $1\\,L_\\odot$?',
          answer: `$f_H=0.46$ (full credit $0.45$-$0.46$; percentages accepted).`,
          principle:
            'Locate the age at which $\\log(L/L_\\odot)=0$, read $Y_c$ at that age, convert to $X_c$, and compare with the initial central hydrogen fraction $X_0=1-Y_0-Z_0$.',
          solution: `From the luminosity-age panel, $\\log(L/L_\\odot)=0$ occurs at an age of about $4\\ \\text{Gyr}$. At this age the $Y_c$ panel gives $Y_c\\approx0.60$, so
$$X_c=1-Y_c-Z_c=1-0.60-0.02=0.38.$$
The initial central hydrogen fraction is
$$X_0=1-Y_0-Z_0=1-0.28-0.02=0.70.$$
Therefore
$$f_H=1-\\frac{X_c}{X_0}=1-\\frac{0.38}{0.70}=1-0.543=0.457\\approx0.46.$$`,
          rubric: [
            r('B1', 'Reads the age $\\approx4$ Gyr at which $L=1\\,L_\\odot$.'),
            r('M1', 'Reads $Y_c\\approx0.60$ and converts to $X_c\\approx0.38$.'),
            r('A1', 'Obtains $f_H\\approx0.46$.')
          ]
        },
        {
          label: 'T11.2d',
          marks: 3,
          prompt:
            'What is the radius of the star, $R_1$ (in units of $R_\\odot$), when $60\\%$ of the initial amount of hydrogen at its centre has been burnt?',
          answer: `$R_1=1\\,R_\\odot$.`,
          principle:
            'Sixty percent of the initial central hydrogen burnt means $X_c=0.40X_0$; use the composition to find $Y_c$, locate the corresponding age, and read $\\log(R/R_\\odot)$.',
          solution: `The initial central hydrogen fraction is
$$X_0=1-Y_0-Z_0=1-0.28-0.02=0.70.$$
After $60\\%$ of it has been burnt,
$$X_c=0.40X_0=0.40\\times0.70=0.28.$$
Therefore
$$Y_c=1-X_c-Z_c=1-0.28-0.02=0.70.$$
From the $Y_c$-age panel, $Y_c=0.70$ corresponds to an age of about $5\\times10^9\\ \\text{yr}$. At this age the radius panel gives $\\log(R/R_\\odot)\\approx0$, so
$$R_1\\approx1\\,R_\\odot.$$`,
          rubric: [
            r('B1', 'Computes $X_0=0.70$ and $X_c=0.40X_0=0.28$.'),
            r('M1', 'Obtains $Y_c=0.70$ and reads the age $\\approx5$ Gyr.'),
            r('A1', 'Reads $\\log(R/R_\\odot)\\approx0$ and obtains $R_1\\approx1\\,R_\\odot$.')
          ]
        },
        {
          label: 'T11.2e',
          marks: 4,
          prompt:
            'What are the radii of the star, $R_P$ and $R_Q$ (in units of $R_\\odot$), corresponding to its positions P and Q marked on the HR diagram?',
          answer: `$R_P=1.78\\,R_\\odot$ (full credit $1.78$-$1.80$), $R_Q=39.8\\,R_\\odot$ (full credit $39.8$-$40.0$).`,
          principle:
            'For each point, read $\\log T_{\\text{eff}}$ or $\\log(L/L_\\odot)$ from the HR diagram, find the corresponding age from the $T_{\\text{eff}}$ or $L$ panel, and then read $\\log(R/R_\\odot)$ at that age.',
          solution: `For P, the HR diagram gives $\\log T_{\\text{eff}}=3.74$, so $T_{\\text{eff}}\\approx5500$ K. The $T_{\\text{eff}}$-age panel gives an age of about $11\\times10^9$ yr. At that age, the radius panel gives
$$\\log(R/R_\\odot)\\approx0.25
\\quad\\Longrightarrow\\quad
R_P=10^{0.25}\\,R_\\odot\\approx1.78\\,R_\\odot.$$

For Q, the HR diagram gives $\\log(L/L_\\odot)=2.5$. The luminosity-age panel gives an age of about $11.884\\times10^9$ yr; this value of $\\log L$ occurs twice, and the relevant one is the first crossing on the ascending red-giant branch. At that age, the radius panel gives
$$\\log(R/R_\\odot)\\approx1.6
\\quad\\Longrightarrow\\quad
R_Q=10^{1.6}\\,R_\\odot\\approx39.8\\,R_\\odot.$$`,
          rubric: [
            r('B1', 'Reads $\\log T_{\\text{eff}}=3.74$ for P and $\\log(L/L_\\odot)=2.5$ for Q.'),
            r('M1', 'For P, finds the age $\\approx11$ Gyr and $\\log(R/R_\\odot)\\approx0.25$, giving $R_P\\approx1.78\\,R_\\odot$.'),
            r('M1', 'For Q, finds the age $\\approx11.884$ Gyr and $\\log(R/R_\\odot)\\approx1.6$, giving $R_Q\\approx39.8\\,R_\\odot$.'),
            r('A1', 'Reports both radii with the correct units and significant figures.')
          ]
        },
        {
          label: 'T11.3a',
          marks: 2,
          prompt: `**Part 3: Mass distribution inside a star.** The equation governing the distribution of mass is
$$\\frac{dm(r)}{dr}=4\\pi r^2\\rho(r).$$
Define the fractional mass $q=m/M$, fractional radius $x=r/R$ and relative density $\\sigma=\\rho/\\bar\\rho$, where $M$ and $R$ are the total mass and radius and
$$\\bar\\rho=\\frac{M}{\\frac43\\pi R^3}$$
is the mean density.

Express the mass equation in terms of $x$, $dq(x)/dx$ and $\\sigma(x)$.`,
          answer: `$\\dfrac{dq}{dx}=3x^2\\sigma(x)$.`,
          principle:
            'Apply the chain rule $dq/dx=(dq/dm)(dm/dr)(dr/dx)$ and use the definitions of $q$, $x$, $\\sigma$ and $\\bar\\rho$.',
          solution: `Using the chain rule,
$$\\frac{dq}{dx}=\\frac{dq}{dm}\\frac{dm}{dr}\\frac{dr}{dx}.$$
With $q=m/M$, $m=Mq$, $r=Rx$ and $dm/dr=4\\pi r^2\\rho$,
$$\\frac{dq}{dx}=\\frac1M\\left[4\\pi(Rx)^2\\rho\\right]R
=3\\left(\\frac{4\\pi R^3}{3M}\\right)x^2\\rho
=3\\frac{\\rho}{\\bar\\rho}x^2.$$
Therefore
$$\\frac{dq}{dx}=3x^2\\sigma(x).$$`,
          rubric: [
            r('B1', 'Applies the chain rule and substitutes $q=m/M$, $r=Rx$ and $dm/dr=4\\pi r^2\\rho$.'),
            r('A1', 'Obtains $dq/dx=3x^2\\sigma$.')
          ]
        },
        {
          label: 'T11.3b',
          marks: 4,
          prompt: `The density is approximated separately in the inner part $0\\le x\\le0.32$ and the middle part $0.32<x<0.80$. In the middle part, $\\log\\sigma$ is approximated by a straight line in $\\log x$ over $-0.5<\\log x<-0.1$. The line passes through the endpoints $(-0.5,1.0)$ and $(-0.1,-1.0)$, and its slope is approximated by the nearest integer.

Use this approximation to write $\\sigma(x)$ in the domain $0.32<x<0.80$.`,
          answer: `$\\sigma(x)=0.030\\,x^{-5}$ for $0.32<x<0.80$.`,
          principle:
            'A straight line in the $\\log\\sigma$–$\\log x$ plane corresponds to a power law $\\sigma\\propto x^\\alpha$; the slope is the exponent and the intercept gives the coefficient.',
          solution: `Write the line as
$$\\log\\sigma=\\alpha\\log x+\\beta.$$
Using the two endpoints,
$$1.0=-0.5\\alpha+\\beta,\\qquad -1.0=-0.1\\alpha+\\beta.$$
Subtracting,
$$2.0=-0.4\\alpha\\quad\\Longrightarrow\\quad\\alpha=-5.$$
Then
$$1.0=-0.5(-5)+\\beta=2.5+\\beta
\\quad\\Longrightarrow\\quad\\beta=-1.5.$$
Thus
$$\\log\\sigma=-5\\log x-1.5,$$
so
$$\\sigma(x)=10^{-1.5}x^{-5}=0.030\\,x^{-5}.$$`,
          rubric: [
            r('B1', 'Writes $\\log\\sigma=\\alpha\\log x+\\beta$ and uses the two endpoints.'),
            r('M2', 'Solves for $\\alpha=-5$ and $\\beta=-1.5$.'),
            r('A1', 'Obtains $\\sigma(x)=0.030x^{-5}$.')
          ]
        },
        {
          label: 'T11.3c',
          marks: 6,
          prompt:
            'Use the result of T11.3b to derive an expression for $q(x)$ in the domain $0.32<x<0.80$. Given that $q(0.35)=0.70$.',
          answer: `$q(x)=1.065-\\dfrac{0.045}{x^2}$ for $0.32<x<0.80$.`,
          principle:
            'Substitute $\\sigma(x)$ into $dq/dx=3x^2\\sigma$ and integrate; the constant of integration is fixed by the given value $q(0.35)=0.70$.',
          solution: `With $\\sigma=0.030x^{-5}$,
$$\\frac{dq}{dx}=3x^2(0.030x^{-5})=0.090x^{-3}.$$
Integrating,
$$q(x)=\\int0.090x^{-3}\\,dx=-\\frac{0.045}{x^2}+C.$$
Using $q(0.35)=0.70$,
$$0.70=-\\frac{0.045}{0.35^2}+C
=-\\frac{0.045}{0.1225}+C=-0.367+C,$$
so $C=1.067$. Rounding the coefficient as specified,
$$q(x)=1.065-\\frac{0.045}{x^2}.$$`,
          rubric: [
            r('B1', 'Substitutes $\\sigma=0.030x^{-5}$ into $dq/dx=3x^2\\sigma$ and obtains $dq/dx=0.090x^{-3}$.'),
            r('M2', 'Integrates to $q(x)=-0.045/x^2+C$.'),
            r('M1', 'Uses $q(0.35)=0.70$ to obtain $C\\approx1.067$.'),
            r('A2', 'Obtains $q(x)=1.065-0.045/x^2$.')
          ]
        },
        {
          label: 'T11.3d',
          marks: 8,
          prompt: `For the inner part $0\\le x\\le0.32$, the density is approximated by a linear function,
$$\\sigma(x)=Ax+B.$$
The central density is $\\rho(0)=80\\bar\\rho$, half the star’s mass is contained within $x=0.25$, and $70\\%$ of the mass is contained within $x=0.35$. Determine $A$ and $B$, and hence obtain $q(x)$ in $0\\le x\\le0.32$.`,
          answer: `$A=-256$, $B=80$, and $q(x)=-192x^4+80x^3$ for $0\\le x\\le0.32$.`,
          principle:
            'Integrate $dq/dx=3x^2(Ax+B)$ and apply the boundary conditions $q(0)=0$, $\\sigma(0)=80$ and $q(0.25)=0.50$ to fix the three constants.',
          solution: `With $\\sigma=Ax+B$,
$$\\frac{dq}{dx}=3x^2(Ax+B)=3Ax^3+3Bx^2.$$
Integrating,
$$q(x)=\\frac{3A}{4}x^4+Bx^3+D.$$
The boundary conditions are:

1. $q(0)=0$, so $D=0$.
2. $\\sigma(0)=80$, so $B=80$.
3. $q(0.25)=0.50$:
$$0.50=\\frac{3A}{4}(0.25)^4+80(0.25)^3
=0.0029297A+1.25.$$
Hence
$$A=\\frac{0.50-1.25}{0.0029297}=-256.$$
Therefore
$$q(x)=\\frac{3(-256)}{4}x^4+80x^3=-192x^4+80x^3.$$`,
          rubric: [
            r('B2', 'Writes $dq/dx=3Ax^3+3Bx^2$ and integrates to $q=3Ax^4/4+Bx^3+D$.'),
            r('M2', 'Applies $q(0)=0$ to get $D=0$ and $\\sigma(0)=80$ to get $B=80$.'),
            r('M2', 'Applies $q(0.25)=0.50$ to obtain $A=-256$.'),
            r('A2', 'Obtains $q(x)=-192x^4+80x^3$.')
          ]
        },
        {
          label: 'T11.3e',
          marks: 4,
          prompt:
            'The expressions for $q(x)$ from T11.3c and T11.3d are approximations valid in specific regions. For $0.80\\le x\\le1$, use appropriate extrapolation from the neighbouring region. Using these expressions and the given data, sketch a smooth curve (without discontinuities in $q(x)$ or its derivative) for $q(x)$ versus $x$ over the entire star $0\\le x\\le1$. Describe the curve’s key features.',
          answer: `The curve starts at $(0,0)$, rises with zero slope, passes through $(0.25,0.50)$ and $(0.35,0.70)$, follows the cubic-quartic form near the centre and the $1.065-0.045/x^2$ form in the middle, then bends over smoothly to reach $(1,1)$ with zero slope at the surface. It is continuous and smooth everywhere.`,
          principle:
            'The mass profile must satisfy $q(0)=0$, $q(1)=1$, have zero slope at both ends as required by the official marking scheme, and pass through the two given interior points; the inner and middle approximations are joined smoothly and extrapolated to the surface.',
          solution: `The required curve has the following features:

- It begins at $(0,0)$ and ends at $(1,1)$, since the fractional mass runs from zero at the centre to the total mass at the surface.
- The slope is zero at both ends of the required sketch: at $x=0$ because $dq/dx=3x^2\\sigma\\to0$, and at $x=1$ the outer extrapolation is drawn with a horizontal tangent as it reaches the total mass.
- It passes through the given points $(0.25,0.50)$ and $(0.35,0.70)$.
- The inner part resembles the cubic-quartic form $q=-192x^4+80x^3$; the middle part resembles the negative inverse-square form $q=1.065-0.045/x^2$ with a constant shift.
- The outer part is extrapolated smoothly so that the curve bends over and reaches $(1,1)$ with zero slope.
- The whole curve is smooth, with no discontinuity in $q$ or $dq/dx$.`,
          rubric: [
            r('B1', 'Curve begins at $(0,0)$ and ends at $(1,1)$.'),
            r('M1', 'Slope is zero at both ends.'),
            r('M1', 'Curve passes through the two given points $(0.25,0.50)$ and $(0.35,0.70)$.'),
            r('A1', 'Curve is overall smooth and has the correct cubic-quartic and inverse-square character in the respective regions.')
          ]
        }
      ]
    },
    {
      no: 12,
      title: 'T12 - Hawking Radiation from Black Holes',
      marks: 50,
      stem: `A black hole (BH) typically forms by the gravitational collapse of a massive star. Nothing that enters the event horizon, a spherical surface at $r=R_{\\text{SC}}$, can escape. $R_{\\text{SC}}$ is the Schwarzschild radius. For a solar-mass BH, $R_{\\text{SC},\\odot}=2.952\\ \\text{km}$. Use Wien’s displacement constant $b=2.898\\times10^{-3}\\ \\text{m K}$.`,
      parts: [
        {
          label: 'T12.1a',
          marks: 4,
          prompt: `**Stellar-mass black holes.** Consider a pair of particles, each of mass $m$, produced on either side of the BH horizon. One particle is slightly outside the horizon at $r\\approx R_{\\text{SC}}$, while the other is inside at $r=\\kappa R_{\\text{SC}}$. Assume that the total energy of a particle is the sum of its rest-mass energy $mc^2$ and the gravitational potential energy due to the BH. Determine the value of $\\kappa$ for which the particle pair has zero total energy.`,
          answer: `$\\kappa=1/3$.`,
          principle:
            'The total energy of each particle is $mc^2-GM_{\\text{bh}}m/r$; requiring the sum of the two energies to vanish, and using $R_{\\text{SC}}=2GM_{\\text{bh}}/c^2$, fixes $\\kappa$.',
          solution: `The energies of the two particles are
$$E_1=-\\frac{GM_{\\text{bh}}m}{R_{\\text{SC}}}+mc^2,$$
$$E_2=-\\frac{GM_{\\text{bh}}m}{\\kappa R_{\\text{SC}}}+mc^2.$$
Requiring $E_1+E_2=0$,
$$2mc^2-\\frac{GM_{\\text{bh}}m}{R_{\\text{SC}}}\\left(1+\\frac1\\kappa\\right)=0.$$
Thus
$$\\frac1\\kappa=\\frac{2c^2R_{\\text{SC}}}{GM_{\\text{bh}}}-1.$$
Using $R_{\\text{SC}}=2GM_{\\text{bh}}/c^2$,
$$\\frac1\\kappa=2(2)-1=3,$$
so
$$\\kappa=\\frac13.$$`,
          rubric: [
            r('B1', 'Writes $E_1=-GM_{\\text{bh}}m/R_{\\text{SC}}+mc^2$ and $E_2=-GM_{\\text{bh}}m/(\\kappa R_{\\text{SC}})+mc^2$.'),
            r('M1', 'Imposes $E_1+E_2=0$ and solves for $1/\\kappa$.'),
            r('M1', 'Uses $R_{\\text{SC}}=2GM_{\\text{bh}}/c^2$.'),
            r('A1', 'Obtains $\\kappa=1/3$.')
          ]
        },
        {
          label: 'T12.1b',
          marks: 4,
          prompt: `If the particle produced outside the horizon has enough kinetic energy, it may escape in a process called Hawking radiation. The particle inside the horizon has negative energy, is absorbed, and decreases the mass of the BH. Assume that all Hawking radiation is made of photons with a blackbody spectrum peaking at $\\lambda_{\\text{bb}}\\approx16R_{\\text{SC}}$.

Obtain an expression for the temperature $T_{\\text{bh}}$ of the BH in terms of its mass $M_{\\text{bh}}$ and physical constants. Calculate the Schwarzschild radius $R_{\\text{SC},10\\odot}$ and temperature $T_{\\text{bh},10\\odot}$ for a BH of mass $10\\,M_\\odot$.`,
          answer: `$T_{\\text{bh}}=\\dfrac{bc^2}{32GM_{\\text{bh}}}$, $R_{\\text{SC},10\\odot}=29.52\\ \\text{km}$, $T_{\\text{bh},10\\odot}=6.1\\times10^{-9}\\ \\text{K}$ (full credit $6.0$-$6.2\\times10^{-9}$ K).`,
          principle:
            'Wien’s law relates the peak wavelength to the temperature, $\\lambda_{\\text{bb}}=b/T_{\\text{bh}}$; substituting $\\lambda_{\\text{bb}}=16R_{\\text{SC}}$ and $R_{\\text{SC}}=2GM_{\\text{bh}}/c^2$ gives the Hawking temperature.',
          solution: `By Wien’s law,
$$\\lambda_{\\text{bb}}=\\frac{b}{T_{\\text{bh}}}.$$
With $\\lambda_{\\text{bb}}=16R_{\\text{SC}}$,
$$T_{\\text{bh}}=\\frac{b}{16R_{\\text{SC}}}.$$
Using $R_{\\text{SC}}=2GM_{\\text{bh}}/c^2$,
$$T_{\\text{bh}}=\\frac{bc^2}{32GM_{\\text{bh}}}.$$

For $M_{\\text{bh}}=10\\,M_\\odot$, and $R_{\\text{SC},\\odot}=2.952\\ \\text{km}$,
$$R_{\\text{SC},10\\odot}=10R_{\\text{SC},\\odot}=29.52\\ \\text{km}\\approx29.5\\ \\text{km}.$$
Then
$$T_{\\text{bh},10\\odot}
=\\frac{2.898\\times10^{-3}}{16\\times2.952\\times10^4}
=6.1\\times10^{-9}\\ \\text{K}.$$`,
          rubric: [
            r('B1', 'Uses Wien’s law $\\lambda_{\\text{bb}}=b/T_{\\text{bh}}$ with $\\lambda_{\\text{bb}}=16R_{\\text{SC}}$.'),
            r('M1', 'Substitutes $R_{\\text{SC}}=2GM_{\\text{bh}}/c^2$ and obtains $T_{\\text{bh}}=bc^2/(32GM_{\\text{bh}})$.'),
            r('M1', 'Computes $R_{\\text{SC},10\\odot}=29.52$ km.'),
            r('A1', 'Computes $T_{\\text{bh},10\\odot}\\approx6.1\\times10^{-9}$ K.')
          ]
        },
        {
          label: 'T12.1c',
          marks: 8,
          prompt: `**Mass loss of a black hole.** Assume that Hawking radiation is emitted from the event horizon. Using mass–energy equivalence, obtain an expression for the rate of mass loss $dM_{\\text{bh}}(t)/dt$ in terms of $M_{\\text{bh}}(t)$ and physical constants. Hence obtain an expression for $M_{\\text{bh}}(t)$ for a BH with initial mass $M_0$. Describe the sketch of $M_{\\text{bh}}(t)$ from $M_{\\text{bh}}=M_0$ to $M_{\\text{bh}}=0$.`,
          answer: `$\\dfrac{dM_{\\text{bh}}}{dt}=-\\dfrac{\\pi b^4\\sigma c^2}{16^4G^2}\\dfrac{1}{M_{\\text{bh}}^2}$, and
$$M_{\\text{bh}}(t)=\\left(M_0^3-\\frac{3\\pi b^4\\sigma c^2}{16^4G^2}t\\right)^{1/3}.$$
The sketch starts at $(0,M_0)$ with a small negative slope, curves downward with increasing steepness, and reaches zero at $t=\\tau_{\\text{bh}}$ with a vertical tangent.`,
          principle:
            'The radiated power is the Stefan–Boltzmann luminosity of a sphere of radius $R_{\\text{SC}}$ at temperature $T_{\\text{bh}}$; mass–energy equivalence converts this power into $-c^2dM_{\\text{bh}}/dt$.',
          solution: `The power emitted by the evaporating BH is
$$P=\\sigma T_{\\text{bh}}^4(4\\pi R_{\\text{SC}}^2).$$
Using $E=M_{\\text{bh}}c^2$,
$$\\frac{dM_{\\text{bh}}}{dt}=-\\frac{P}{c^2}
=-\\frac{4\\pi\\sigma R_{\\text{SC}}^2T_{\\text{bh}}^4}{c^2}.$$
Substitute $T_{\\text{bh}}=b/(16R_{\\text{SC}})$ and $R_{\\text{SC}}=2GM_{\\text{bh}}/c^2$:
$$\\frac{dM_{\\text{bh}}}{dt}
=-\\frac{4\\pi\\sigma R_{\\text{SC}}^2}{c^2}\\frac{b^4}{16^4R_{\\text{SC}}^4}
=-\\frac{\\pi b^4\\sigma c^2}{16^4G^2}\\frac{1}{M_{\\text{bh}}^2}.$$
Let
$$A=\\frac{\\pi b^4\\sigma c^2}{16^4G^2}\\approx3.868\\times10^{15}\\ \\text{kg}^3\\ \\text{s}^{-1}.$$
Then
$$\\frac{dM_{\\text{bh}}}{dt}=-\\frac{A}{M_{\\text{bh}}^2}.$$
Separating and integrating,
$$\\int M_{\\text{bh}}^2\\,dM_{\\text{bh}}=-A\\int dt
\\quad\\Longrightarrow\\quad
\\frac{M_{\\text{bh}}^3}{3}=-At+C.$$
With $M_{\\text{bh}}=M_0$ at $t=0$, $C=M_0^3/3$, so
$$M_{\\text{bh}}(t)=\\left(M_0^3-3At\\right)^{1/3}.$$

The sketch starts at $M_0$ on the vertical axis with a small negative slope, becomes steeper as $M_{\\text{bh}}$ decreases, and reaches zero at $t=M_0^3/(3A)$ with a vertical tangent.`,
          rubric: [
            r('B1', 'Writes the Hawking luminosity $P=\\sigma T_{\\text{bh}}^4 4\\pi R_{\\text{SC}}^2$.'),
            r('M1', 'Uses $dM_{\\text{bh}}/dt=-P/c^2$ and substitutes $T_{\\text{bh}}$ and $R_{\\text{SC}}$.'),
            r('M2', 'Obtains $dM_{\\text{bh}}/dt=-A/M_{\\text{bh}}^2$ and integrates to $M_{\\text{bh}}^3/3=-At+C$.'),
            r('M1', 'Applies $M_{\\text{bh}}(0)=M_0$ and obtains $M_{\\text{bh}}(t)=(M_0^3-3At)^{1/3}$.'),
            r('A3', 'Sketch has the correct initial value, negative slope, increasing steepness, zero at $\\tau_{\\text{bh}}$, and vertical tangent there.')
          ]
        },
        {
          label: 'T12.1d',
          marks: 3,
          prompt:
            '**Lifetime of a black hole.** Obtain an expression for the lifetime $\\tau_{\\text{bh}}$ at which a black hole with initial mass $M_0$ completely evaporates due to Hawking radiation, in terms of $M_0$ and physical constants. Calculate the lifetime $\\tau_{\\text{bh},10\\odot}$ (in seconds) for a black hole with $M_0=10\\,M_\\odot$.',
          answer: `$\\tau_{\\text{bh}}=\\dfrac{M_0^3}{3A}=8.617\\times10^{-17}\\left(\\dfrac{M_0}{\\text{kg}}\\right)^3\\ \\text{s}$, $\\tau_{\\text{bh},10\\odot}\\approx6.8\\times10^{77}\\ \\text{s}$.`,
          principle:
            'The lifetime is the time at which $M_{\\text{bh}}(t)=0$ in the evaporation solution, $\\tau_{\\text{bh}}=M_0^3/(3A)$.',
          solution: `From T12.1c,
$$M_{\\text{bh}}(t)=\\left(M_0^3-3At\\right)^{1/3}.$$
Setting $M_{\\text{bh}}=0$,
$$\\tau_{\\text{bh}}=\\frac{M_0^3}{3A}.$$
With $A\\approx3.868\\times10^{15}\\ \\text{kg}^3\\ \\text{s}^{-1}$,
$$\\tau_{\\text{bh}}=\\frac{M_0^3}{3\\times3.868\\times10^{15}}
=8.617\\times10^{-17}\\left(\\frac{M_0}{\\text{kg}}\\right)^3\\ \\text{s}.$$
For $M_0=10\\,M_\\odot=1.988\\times10^{31}\\ \\text{kg}$,
$$\\tau_{\\text{bh},10\\odot}
=8.617\\times10^{-17}\\left(1.988\\times10^{31}\\right)^3
\\approx6.8\\times10^{77}\\ \\text{s}.$$`,
          rubric: [
            r('B1', 'Sets $M_{\\text{bh}}(t)=0$ and obtains $\\tau_{\\text{bh}}=M_0^3/(3A)$.'),
            r('M1', 'Uses $A\\approx3.868\\times10^{15}\\ \\text{kg}^3\\ \\text{s}^{-1}$ and writes the numerical coefficient $8.617\\times10^{-17}$.'),
            r('A1', 'Obtains $\\tau_{\\text{bh},10\\odot}\\approx6.8\\times10^{77}$ s.')
          ]
        },
        {
          label: 'T12.1e',
          marks: 6,
          prompt: `**Black hole in a CMB radiation bath.** Consider an isolated black hole with current temperature $T_{\\text{bh}}^{\\text{now}}$, surrounded by the cosmic microwave background at $T_{\\text{cmb}}^{\\text{now}}=2.7\\ \\text{K}$. The BH can grow by absorbing CMB radiation and lose mass by Hawking radiation. The CMB redshifts away at large times.

Six candidate histories of $T_{\\text{bh}}(t)$ are:
- I: constant at $T_{\\text{bh}}^{\\text{now}}$ for all $t$;
- II: starts at $T_{\\text{bh}}^{\\text{now}}$, remains constant for a while, then increases;
- III: starts at $T_{\\text{bh}}^{\\text{now}}$ and increases immediately;
- IV: starts at $T_{\\text{bh}}^{\\text{now}}$, rises, then decreases;
- V: starts at $T_{\\text{bh}}^{\\text{now}}$, decreases, then flattens;
- VI: starts at $T_{\\text{bh}}^{\\text{now}}$, decreases initially, then increases.

Identify which history applies to each case: (X) $T_{\\text{bh}}^{\\text{now}}>T_{\\text{cmb}}^{\\text{now}}$, (Y) $T_{\\text{bh}}^{\\text{now}}=T_{\\text{cmb}}^{\\text{now}}$, (Z) $T_{\\text{bh}}^{\\text{now}}<T_{\\text{cmb}}^{\\text{now}}$.`,
          answer: `X $\\to$ III, Y $\\to$ II, Z $\\to$ VI.`,
          principle:
            'The sign of $dT_{\\text{bh}}/dt$ at the present epoch distinguishes the three cases: a BH hotter than the CMB cools only by evaporation and heats up; an equal-temperature BH is initially in equilibrium; a colder BH initially absorbs CMB radiation, cools, and later heats up once the CMB redshifts away.',
          solution: `The CMB eventually redshifts away, so at large $t$ the BH can only lose mass and its temperature must increase. Thus only histories that eventually rise are relevant, and the initial slope distinguishes the cases.

- (X) If $T_{\\text{bh}}^{\\text{now}}>T_{\\text{cmb}}^{\\text{now}}$, the BH loses more energy by Hawking radiation than it gains from the CMB, so its mass decreases and its temperature increases immediately: $(dT/dt)_{\\text{now}}>0$. This is history III.
- (Y) If $T_{\\text{bh}}^{\\text{now}}=T_{\\text{cmb}}^{\\text{now}}$, the temperature is initially in equilibrium, $(dT/dt)_{\\text{now}}=0$; after the CMB redshifts to lower temperatures, the BH begins to heat up. This is history II.
- (Z) If $T_{\\text{bh}}^{\\text{now}}<T_{\\text{cmb}}^{\\text{now}}$, the BH initially gains mass and cools, $(dT/dt)_{\\text{now}}<0$; eventually the CMB redshifts away and the BH heats up. This is history VI.`,
          rubric: [
            r('B2', 'Explains that all cases eventually heat up as the CMB redshifts away, and uses the sign of $(dT/dt)_{\\text{now}}$ to distinguish them.'),
            r('A4', 'Matches X $\\to$ III, Y $\\to$ II and Z $\\to$ VI.')
          ]
        },
        {
          label: 'T12.2a',
          marks: 4,
          prompt: `**Primordial black holes (PBHs).** Find the initial mass $M_{0,\\text{PBH}}$ (in kg), Schwarzschild radius $R_{\\text{SC,PBH}}$ (in m) and temperature $T_{\\text{PBH}}$ (in K) of a black hole that may be evaporating away completely at the present epoch, i.e. with lifetime $\\tau_{\\text{PBH}}=14$ billion years.`,
          answer: `$M_{0,\\text{PBH}}\\approx1.7\\times10^{11}\\ \\text{kg}$, $R_{\\text{SC,PBH}}\\approx2.6\\times10^{-16}\\ \\text{m}$, $T_{\\text{PBH}}\\approx7.1\\times10^{11}\\ \\text{K}$.`,
          principle:
            'Use the lifetime–mass relation $\\tau_{\\text{bh}}=8.617\\times10^{-17}(M_0/\\text{kg})^3$ s, then scale $R_{\\text{SC}}\\propto M$ and $T_{\\text{bh}}\\propto1/M$ from the solar-mass or $10\\,M_\\odot$ reference values.',
          solution: `Convert the lifetime to seconds:
$$\\tau_{\\text{PBH}}=14\\times10^9\\times3.156\\times10^7
=4.418\\times10^{17}\\ \\text{s}.$$
From T12.1d,
$$\\tau_{\\text{bh}}=8.617\\times10^{-17}
\\left(\\frac{M_0}{\\text{kg}}\\right)^3\\ \\text{s},$$
so
$$M_{0,\\text{PBH}}^3=\\frac{4.418\\times10^{17}}{8.617\\times10^{-17}}
=5.13\\times10^{33}\\ \\text{kg}^3,$$
and
$$M_{0,\\text{PBH}}\\approx1.7\\times10^{11}\\ \\text{kg}.$$

Since $R_{\\text{SC}}\\propto M$ and $R_{\\text{SC},\\odot}=2952\\ \\text{m}$,
$$R_{\\text{SC,PBH}}
=2952\\times\\frac{1.7\\times10^{11}}{1.988\\times10^{30}}
\\approx2.6\\times10^{-16}\\ \\text{m}.$$
Since $T_{\\text{bh}}\\propto1/M$ and $T_{\\text{bh},10\\odot}=6.1\\times10^{-9}\\ \\text{K}$,
$$T_{\\text{PBH}}
=6.1\\times10^{-9}\\times\\frac{10\\times1.988\\times10^{30}}{1.7\\times10^{11}}
\\approx7.1\\times10^{11}\\ \\text{K}.$$`,
          rubric: [
            r('B1', 'Converts $14$ billion years to $4.418\\times10^{17}$ s and uses the lifetime–mass relation.'),
            r('M1', 'Obtains $M_{0,\\text{PBH}}\\approx1.7\\times10^{11}$ kg.'),
            r('M1', 'Scales $R_{\\text{SC}}\\propto M$ and obtains $R_{\\text{SC,PBH}}\\approx2.6\\times10^{-16}$ m.'),
            r('A1', 'Scales $T\\propto1/M$ and obtains $T_{\\text{PBH}}\\approx7.1\\times10^{11}$ K.')
          ]
        },
        {
          label: 'T12.2b',
          marks: 6,
          prompt: `**Formation of a PBH.** In the radiation-dominated early Universe, $a(t)\\propto t^{1/2}$. PBHs form from the collapse of all the energy contained in a region of physical size $ct$, where $t$ is the age of the Universe. A PBH with mass $10^{12}\\ \\text{kg}$ forms when the age of the Universe is about $10^{-23}\\ \\text{s}$. Calculate the age of the Universe $t_{20}$ when a PBH of mass $10^{20}\\ \\text{kg}$ forms.`,
          answer: `$t_{20}=10^{-15}\\ \\text{s}$.`,
          principle:
            'The horizon mass scales as $M\\propto\\rho (ct)^3$; in the radiation era $\\rho\\propto T^4$ and $t\\propto T^{-2}$, so $\\rho\\propto t^{-2}$ and the horizon mass is proportional to $t$.',
          solution: `The horizon volume is of order $(ct)^3$, so the mass enclosed is
$$M\\sim\\frac{\\rho}{c^2}(ct)^3\\propto\\rho t^3.$$
In the radiation-dominated era, $a\\propto t^{1/2}$ and $a\\propto1/T$, so
$$t\\propto T^{-2}.$$
The energy density scales as $\\rho\\propto T^4\\propto t^{-2}$, hence
$$M\\propto\\rho t^3\\propto t^{-2}t^3=t.$$
Thus the PBH mass is proportional to the age of the Universe at formation:
$$\\frac{M_{20}}{M_{12}}=\\frac{t_{20}}{t_{12}}.$$
With $M_{12}=10^{12}\\ \\text{kg}$, $M_{20}=10^{20}\\ \\text{kg}$ and $t_{12}=10^{-23}\\ \\text{s}$,
$$t_{20}=10^{-23}\\times\\frac{10^{20}}{10^{12}}
=10^{-23}\\times10^8=10^{-15}\\ \\text{s}.$$`,
          rubric: [
            r('B2', 'Writes the horizon mass $M\\sim\\rho(ct)^3/c^2$ and uses $\\rho\\propto T^4$.'),
            r('M2', 'Uses $t\\propto T^{-2}$ to show $M\\propto t$.'),
            r('A2', 'Obtains $t_{20}=10^{-15}$ s.')
          ]
        },
        {
          label: 'T12.2c',
          marks: 5,
          prompt: `**Observed spectrum of Hawking radiation from a PBH.** A PBH of initial mass $10^{10}\\ \\text{kg}$ completely evaporates at the end of its lifetime $\\tau_{\\text{PBH}}$. Assume that most of the Hawking radiation is emitted at this time, with a temperature corresponding to its initial mass. Take the scale factor to evolve as $a(t)\\propto t^{2/3}$. Calculate the peak wavelength of this radiation as observed at Earth, $\\lambda_{\\text{earth}}$, at the present epoch ($t=14$ billion years).`,
          answer: `$\\lambda_{\\text{earth}}\\approx7.1\\times10^{-14}\\ \\text{m}$.`,
          principle:
            'The emitted peak wavelength is $\\lambda_0\\approx16R_{\\text{SC}}\\propto M$; cosmological expansion stretches it by $a(t_{\\text{now}})/a(\\tau_{\\text{PBH}})=(t_{\\text{now}}/\\tau_{\\text{PBH}})^{2/3}$.',
          solution: `The lifetime of a $10^{10}\\ \\text{kg}$ PBH is
$$\\tau_{\\text{PBH}}=8.617\\times10^{-17}\\times(10^{10})^3
=8.617\\times10^{13}\\ \\text{s}.$$
The emitted peak wavelength is
$$\\lambda_0\\approx16R_{\\text{SC}}
=16\\times2952\\times\\frac{10^{10}}{1.988\\times10^{30}}
=2.4\\times10^{-16}\\ \\text{m}.$$
The observed wavelength is redshifted by the ratio of scale factors:
$$\\lambda_{\\text{earth}}=\\lambda_0\\frac{a(t_{\\text{now}})}{a(\\tau_{\\text{PBH}})}.$$
With $a\\propto t^{2/3}$ and $t_{\\text{now}}=14\\times10^9\\times3.156\\times10^7=4.418\\times10^{17}\\ \\text{s}$,
$$\\lambda_{\\text{earth}}
=2.4\\times10^{-16}\\left(\\frac{4.418\\times10^{17}}{8.617\\times10^{13}}\\right)^{2/3}
=7.1\\times10^{-14}\\ \\text{m}.$$`,
          rubric: [
            r('B1', 'Computes the PBH lifetime $\\tau_{\\text{PBH}}\\approx8.617\\times10^{13}$ s.'),
            r('M2', 'Uses $\\lambda_0\\approx16R_{\\text{SC}}\\propto M$ and obtains $\\lambda_0\\approx2.4\\times10^{-16}$ m.'),
            r('M1', 'Applies the redshift factor $(t_{\\text{now}}/\\tau_{\\text{PBH}})^{2/3}$.'),
            r('A1', 'Obtains $\\lambda_{\\text{earth}}\\approx7.1\\times10^{-14}$ m.')
          ]
        },
        {
          label: 'T12.2d',
          marks: 10,
          prompt: `**High-energy cosmic radiation from PBH.** Assume that the Hawking radiation emitted at a given time $t$ corresponds to photons of energy $k_BT_{\\text{bh}}(t)$, and that the highest possible temperature for a black hole is the Planck temperature $T_{\\text{Planck}}$, with $k_BT_{\\text{Planck}}=10^{19}\\ \\text{GeV}$.

The evolution of the scale factor over the relevant time scales is given by a straight line in the $\\log a$–$\\log t$ plane passing through $(\\log t=0,\\log a=-10)$ and $(\\log t\\approx17.1,\\log a=0)$, where $t$ is in seconds and $a(t_{\\text{now}})=1$. A photon of energy $E_{\\text{det}}=3.0\\times10^{20}\\ \\text{eV}$ is observed on Earth. Determine the largest and smallest possible values of the initial mass of the PBH, $M_0^{\\text{max}}$ and $M_0^{\\text{min}}$, which could be responsible for this photon.`,
          answer: `$M_0^{\\text{max}}\\approx1.7\\times10^{11}\\ \\text{kg}$, $M_0^{\\text{min}}\\approx4.9\\times10^{6}\\ \\text{kg}$ (full credit $2.5$-$10.0\\times10^{6}$ kg).`,
          principle:
            'The emitted photon energy is $E_{\\text{emitted}}=k_BT_{\\text{bh}}\\propto1/M_{\\text{bh}}$; cosmological redshift gives $E_{\\text{det}}=a(t)E_{\\text{emitted}}$. The largest initial mass comes from the latest possible emission (today), and the smallest from the earliest possible emission, limited by the Planck temperature.',
          solution: `Using $T_{\\text{bh}}=bc^2/(32GM_{\\text{bh}})$, the emitted photon energy is
$$E_{\\text{emitted}}(t)=k_BT_{\\text{bh}}(t)
=\\frac{bc^2k_B}{32GM_{\\text{bh}}(t)}.$$
From the evaporation solution,
$$M_0^3=3At+M_{\\text{bh}}(t)^3
=3At+\\left(\\frac{bc^2k_B}{32GE_{\\text{emitted}}(t)}\\right)^3.$$

The observed energy is redshifted:
$$E_{\\text{det}}=a(t)E_{\\text{emitted}}(t).$$
The smallest possible emitted energy is $E_{\\text{det}}=3.0\\times10^{20}$ eV, which gives the largest value of the second term,
$$\\left(\\frac{bc^2k_B}{32GE_{\\text{det}}}\\right)^3
\\approx4.3\\times10^{-5}\\ \\text{kg}^3.$$
For $t\\gtrsim10^{-19}$ s, this term is negligible compared with $3At$, so
$$M_0\\approx(3At)^{1/3}.$$

The largest $M_0$ occurs for the largest possible $t$, i.e. $t=t_{\\text{now}}$:
$$M_0^{\\text{max}}\\approx(3At_{\\text{now}})^{1/3}
=(5.13\\times10^{33}\\ \\text{kg}^3)^{1/3}
\\approx1.7\\times10^{11}\\ \\text{kg}.$$

The smallest $M_0$ occurs for the earliest possible evaporation, which gives the largest redshift and therefore the largest emitted energy. The maximum emitted energy is the Planck energy,
$$E_{\\text{emitted}}^{\\text{max}}=k_BT_{\\text{Planck}}=10^{19}\\ \\text{GeV}
=10^{28}\\ \\text{eV}.$$
The required scale factor is
$$a(t)=\\frac{E_{\\text{det}}}{E_{\\text{emitted}}^{\\text{max}}}
=\\frac{3.0\\times10^{20}}{10^{28}}
=3.0\\times10^{-8}.$$
On the $\\log a$–$\\log t$ line through $(0,-10)$ and $(17.1,0)$, $a=3.0\\times10^{-8}$ corresponds to $t\\approx1.0\\times10^{4}$ s. Therefore
$$M_0^{\\text{min}}\\approx(3At)^{1/3}
\\approx(1.16\\times10^{20})^{1/3}
\\approx4.9\\times10^{6}\\ \\text{kg}.$$`,
          rubric: [
            r('B2', 'Writes $E_{\\text{emitted}}=k_BT_{\\text{bh}}\\propto1/M_{\\text{bh}}$ and $E_{\\text{det}}=a(t)E_{\\text{emitted}}$.'),
            r('M2', 'Uses $M_0^3=3At+M_{\\text{bh}}^3$ and shows that the $M_{\\text{bh}}^3$ term is negligible for $t\\gtrsim10^{-19}$ s.'),
            r('M2', 'Identifies the largest $M_0$ with $t=t_{\\text{now}}$ and computes $M_0^{\\text{max}}\\approx1.7\\times10^{11}$ kg.'),
            r('M2', 'Identifies the smallest $M_0$ with the Planck-temperature limit, finds $a=3.0\\times10^{-8}$ and $t\\approx10^4$ s.'),
            r('A2', 'Obtains $M_0^{\\text{min}}\\approx4.9\\times10^6$ kg.')
          ]
        }
      ]
    }
  ]
};
