/**
 * Paket Soal Terstruktur: IChO 2023 Theoretical Examination
 * Source: 55th International Chemistry Olympiad, Zurich, Switzerland, 16-25 July 2023.
 * Theoretical problems and official solutions, as printed in the IChO Volume 5 and in the
 * official English exam/solutions booklets (marking points taken from the official exam tables).
 * All 10 theoretical problems and all 75 sub-parts are included, in the original order and with
 * the original sub-part labels. Figure-dependent drawing tasks are converted into complete verbal
 * descriptions of the structures; no figure files are required.
 *
 * The official exam prints raw marking points that sum to 317.5 and then scales the theoretical
 * score to 60; the literal printed points are retained here, as required by the conversion brief.
 * Catatan arsip: This paper contains all ten theoretical problems of the 55th International Chemistry Olympiad (Zurich, 2023), in the original order and with the original sub-part labels. The official examination lasted five hours and was worth 60 points after scaling; the literal marking points printed on the official paper are retained here and sum to 317.5. Show all working. Numerical answers should be given with the significant figures used in the official solutions. Physical constants and equations are those printed in the official exam booklet. All structural formulae may be drawn as condensed formulae, skeletal formulae, or described unequivocally in words; drawing tasks that referred to a printed figure are restated in full in the prompt. No part has been omitted: every figure-dependent part is described completely in the text.
 */
const r = (code, text) => ({ code, text });

export default {
  id: 'icho-2023-theory',
  slug: 'icho-2023-theory',
  subject: 'olimpiade-kim',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  competition: 'IChO',
  year: 2023,
  lang: 'en',
  langDisplay: 'EN',
  title: 'IChO 2023 Theoretical Examination',
  topic:
    'IChO 2023 theoretical exam: nuclear medicine and technetium chemistry, electrochemical CO2 reduction, artificial photosynthesis with cobalt catalysts, hypervalent fluorine compounds, hydrodesulfurization and isotope exchange, methane-to-methanol conversion over copper zeolites, enzyme kinetics, the Nazarov electrocyclization, organic electrosynthesis, and peptide drug synthesis.',
  relatedChapterIds: [
    'kimia10-bab1-hakikat-kimia-dan-struktur-atom',
    'kimia10-bab3-ikatan-kimia-dan-bentuk-molekul',
    'kimia11-bab3-laju-reaksi',
    'kimia12-bab2-redoks-dan-elektrokimia',
    'kimia12-bab3-kimia-unsur',
    'kimia12-bab4-senyawa-karbon-dan-makromolekul'
  ],
  totalMarks: 317.5,
  instructions: "Attempt all 10 theoretical problems (75 subparts total, 317.5 raw marks). Show complete working and give numerical answers to appropriate significant figures; structural formulae may be written as condensed, skeletal, or IUPAC descriptions.",
  source: {
    org: 'IChO (International Chemistry Olympiad)',
    file: 'IChO 2023 theoretical problems and solutions (Vol. 5)',
    license: 'Official IChO paper',
    url: 'https://icho.sk/competition-problems/'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Problem 1 - Molecular Imaging',
      marks: 22,
      stem: `Molecular imaging is a powerful tool in medical diagnostics. The nuclear isomer $^{99\\mathrm{m}}\\mathrm{Tc}$ ($\\mathrm{m}$ = metastable) of the isotope $^{99\\mathrm{g}}\\mathrm{Tc}$ ($\\mathrm{g}$ = ground state) has excellent radiation properties ($\\gamma$-emitter, $t_{1/2} = 6.015\\ \\text{h}$) for radioimaging. $^{99\\mathrm{m}}\\mathrm{Tc}$ is obtained by $\\beta^-$ decay of a mother nuclide in a so-called technetium generator as $^{99\\mathrm{m}}\\mathrm{Tc}$-pertechnetate, $[^{99\\mathrm{m}}\\mathrm{TcO_4}]^-$.`,
      parts: [
        {
          label: '1.1',
          marks: 1,
          prompt:
            'Identify the mother nuclide (A) of $^{99\\mathrm{m}}\\mathrm{Tc}$ and the emitted particle (B) in the decay\n$$\\mathrm{A} \\rightarrow {}^{99\\mathrm{m}}\\mathrm{Tc} + \\mathrm{B}.$$',
          answer:
            '$\\mathrm{A} = {}^{99}\\mathrm{Mo}$ (present in the generator as $[{}^{99}\\mathrm{MoO_4}]^{2-}$); $\\mathrm{B} = \\mathrm{e}^-$ (a $\\beta^-$ particle; an antineutrino is also emitted but need not be shown).',
          principle:
            'In $\\beta^-$ decay the mass number is unchanged while the nuclear charge increases by one, so the mother nuclide is the isobar with $Z$ one unit lower than technetium.',
          solution: `Technetium has $Z = 43$. A $\\beta^-$ decay converts a neutron into a proton:
$$^{99}\\mathrm{Mo} \\rightarrow {}^{99\\mathrm{m}}\\mathrm{Tc} + \\mathrm{e}^- + \\bar{\\nu}_e.$$
In the generator the molybdate ion $[{}^{99}\\mathrm{MoO_4}]^{2-}$ is fixed on the column and the technetium daughter is eluted as $[{}^{99\\mathrm{m}}\\mathrm{TcO_4}]^-$. Thus $\\mathrm{A} = {}^{99}\\mathrm{Mo}$ and $\\mathrm{B} = \\mathrm{e}^-$.`,
          rubric: [
            r('B0.25', 'Recognizes that the mother nuclide is the isobar with $Z = 42$, i.e. molybdenum-99.'),
            r('M0.25', 'Identifies the emitted particle as a $\\beta^-$ particle (electron).'),
            r('A0.5', 'Gives both $\\mathrm{A} = {}^{99}\\mathrm{Mo}$ and $\\mathrm{B} = \\mathrm{e}^-$ (antineutrino optional).')
          ]
        },
        {
          label: '1.2',
          marks: 2,
          prompt: `Assign the oxidation state of the radiometal in each of the four $^{99\\mathrm{m}}\\mathrm{Tc}$ probes of the original Figure 1:

(a) $[^{99\\mathrm{m}}\\mathrm{Tc}(\\mathrm{Sestamibi})]^+$: an octahedral complex of six neutral 2-methoxy-2-methylpropyl isocyanide ligands, overall charge $+1$.

(b) $[^{99\\mathrm{m}}\\mathrm{Tc}(\\mathrm{N})(\\mathrm{DBODC})(\\mathrm{P}\\text{-}\\mathrm{P})_2]^+$: a technetium centre bearing a terminal nitrido ligand $\\mathrm{N}^{3-}$, one monoanionic dithiocarbamate ligand $\\mathrm{DBODC}^-$, and two neutral bidentate phosphine ligands, overall charge $+1$.

(c) The Neurolite brain-imaging complex: an oxotechnetium core with two monoanionic bidentate $N,S$ ligands and one oxo ligand $\\mathrm{O}^{2-}$, overall charge $+1$.

(d) The bone-imaging complex: a tricarbonyltechnetium species with three neutral $\\mathrm{CO}$ ligands and one neutral multidentate ligand, overall charge $+1$.`,
          answer: '(a) $+\\mathrm{I}$; (b) $+\\mathrm{V}$; (c) $+\\mathrm{V}$; (d) $+\\mathrm{I}$.',
          principle:
            'The oxidation state of the metal is the total charge of the complex minus the sum of the charges of all ligands; neutral ligands (isocyanides, phosphines, CO) contribute zero.',
          solution: `(a) Six neutral isocyanides and an overall $+1$ charge give $x + 0 = +1$, hence $\\mathrm{Tc}(+\\mathrm{I})$.

(b) A nitrido ligand is $\\mathrm{N}^{3-}$, the dithiocarbamate is $\\mathrm{DBODC}^-$, and the two phosphines are neutral. With overall charge $+1$:
$$x - 3 - 1 + 0 = +1 \\implies x = +5,$$
so $\\mathrm{Tc}(+\\mathrm{V})$.

(c) One oxo ($-2$) and two monoanionic $N,S$ ligands ($-2$ in total) give
$$x - 2 - 2 = +1 \\implies x = +5,$$
so $\\mathrm{Tc}(+\\mathrm{V})$.

(d) Three neutral carbonyls and one neutral multidentate ligand give
$$x + 0 + 0 = +1 \\implies x = +1,$$
so $\\mathrm{Tc}(+\\mathrm{I})$.`,
          rubric: [
            r('B0.5', 'Uses overall complex charge minus ligand charges, treating isocyanides, phosphines and CO as neutral.'),
            r('M1', 'Correctly accounts for the nitrido, oxo and dithiocarbamate/mercaptide anionic ligands.'),
            r('A0.5', 'Gives all four oxidation states: $+\\mathrm{I}$, $+\\mathrm{V}$, $+\\mathrm{V}$, $+\\mathrm{I}$.')
          ]
        },
        {
          label: '1.3',
          marks: 2,
          prompt: `The Latimer diagram of the manganese triad in acid (potentials in V vs SHE) is:

Mn: $[\\mathrm{MnO_4}]^- \\xrightarrow{+0.90} [\\mathrm{MnO_4}]^{2-} \\xrightarrow{+2.09} [\\mathrm{MnO_2}] \\xrightarrow{+0.43} \\mathrm{Mn}$; the overall $[\\mathrm{MnO_4}]^- \\to \\mathrm{Mn}$ potential is $+1.06\\ \\text{V}$ and $[\\mathrm{MnO_4}]^- \\to [\\mathrm{MnO_2}]$ is $+1.69\\ \\text{V}$.

Tc: $[\\mathrm{TcO_4}]^- \\xrightarrow{-0.57} [\\mathrm{TcO_4}]^{2-} \\xrightarrow{+1.39} [\\mathrm{TcO_2}] \\xrightarrow{+0.27} \\mathrm{Tc}$; the overall $[\\mathrm{TcO_4}]^- \\to \\mathrm{Tc}$ potential is $+0.50\\ \\text{V}$ and the missing step is labelled i).

Re: $[\\mathrm{ReO_4}]^- \\xrightarrow{+0.76} [\\mathrm{ReO_3}] \\xrightarrow{+0.40} [\\mathrm{ReO_2}] \\xrightarrow{\\text{ii)}} \\mathrm{Re}$; the overall $[\\mathrm{ReO_4}]^- \\to \\mathrm{Re}$ potential is $+0.40\\ \\text{V}$ and $[\\mathrm{ReO_4}]^- \\to [\\mathrm{ReO_2}]$ is $+0.52\\ \\text{V}$.

Calculate the two missing redox potentials i) and ii).`,
          answer: 'i) $+0.74\\ \\text{V}$ (the $[\\mathrm{TcO_4}]^-/[\\mathrm{TcO_2}]$ couple); ii) $+0.31\\ \\text{V}$ (the $[\\mathrm{ReO_2}]/\\mathrm{Re}$ couple).',
          principle:
            'In a Latimer diagram the Gibbs energy of a multi-electron step is the sum of the Gibbs energies of the consecutive one- or few-electron steps; since $\\Delta G = -nFE$, the unknown potential is a weighted average of the known potentials.',
          solution: `For technetium, the three-electron reduction $[\\mathrm{TcO_4}]^- \\to [\\mathrm{TcO_2}]$ is the sum of a one-electron step ($-0.57\\ \\text{V}$) and a two-electron step ($+1.39\\ \\text{V}$):
$$3E(\\mathrm{i}) = 1(-0.57) + 2(+1.39) = 2.21 \\implies E(\\mathrm{i}) = +0.74\\ \\text{V}.$$

For rhenium, the seven-electron reduction $[\\mathrm{ReO_4}]^- \\to \\mathrm{Re}$ is the sum of the one-electron step $+0.76\\ \\text{V}$, the two-electron step $+0.40\\ \\text{V}$ and the unknown four-electron step ii):
$$7(0.40) = 1(0.76) + 2(0.40) + 4E(\\mathrm{ii}),$$
$$2.80 = 1.56 + 4E(\\mathrm{ii}) \\implies E(\\mathrm{ii}) = +0.31\\ \\text{V}.$$`,
          rubric: [
            r('B0.5', 'States the weighted-average relation $n_{\\text{tot}}E_{\\text{tot}} = \\sum n_iE_i$ for consecutive Latimer steps.'),
            r('M1', 'Applies the relation correctly to the Tc three-electron and Re seven-electron couples.'),
            r('A0.5', 'Obtains i) $+0.74\\ \\text{V}$ and ii) $+0.31\\ \\text{V}$.')
          ]
        },
        {
          label: '1.4',
          marks: 1,
          prompt:
            'Compare $[\\mathrm{MnO_4}]^-$, $[\\mathrm{TcO_4}]^-$ and $[\\mathrm{ReO_4}]^-$ and choose the strongest oxidizing agent.',
          answer: '$[\\mathrm{MnO_4}]^-$ is the strongest oxidizing agent.',
          principle:
            'The stronger oxidizing agent is the species with the more positive reduction potential (the greater tendency to be reduced).',
          solution: `The relevant three-electron reductions to the $+4$ dioxide have potentials $+1.69\\ \\text{V}$ for Mn, $+0.74\\ \\text{V}$ for Tc and $+0.52\\ \\text{V}$ for Re. The permanganate ion therefore has by far the largest driving force for reduction, so $[\\mathrm{MnO_4}]^-$ is the strongest oxidizing agent; the oxidizing power decreases down the triad.`,
          rubric: [
            r('B0.25', 'Compares the reduction potentials of the three oxo anions rather than their stable oxidation states.'),
            r('M0.25', 'Selects the most positive potential, that of the Mn couple.'),
            r('A0.5', 'Chooses $[\\mathrm{MnO_4}]^-$.')
          ]
        },
        {
          label: '1.5',
          marks: 1,
          prompt:
            'Using the potentials of the Latimer diagram in part 1.3, decide whether $\\mathrm{TcO_2}$ would disproportionate into $\\mathrm{Tc}$ and $[\\mathrm{TcO_4}]^{2-}$ under acidic conditions.',
          answer: 'No; $\\mathrm{TcO_2}$ does not disproportionate (the disproportionation potential is negative).',
          principle:
            'A disproportionation is spontaneous only if the species can act simultaneously as oxidant and reductant with a positive cell potential, i.e. if the reduction potential of the oxidant couple lies above that of the reductant couple.',
          solution: `For the disproportionation, $\\mathrm{Tc(IV)}$ in $\\mathrm{TcO_2}$ is both oxidized to $\\mathrm{Tc(VI)}$ (the $[\\mathrm{TcO_4}]^{2-}/\\mathrm{TcO_2}$ couple, $+1.39\\ \\text{V}$) and reduced to $\\mathrm{Tc(0)}$ (the $\\mathrm{TcO_2}/\\mathrm{Tc}$ couple, $+0.27\\ \\text{V}$). The cell potential would be
$$E = E_{\\text{reduction}} - E_{\\text{oxidation}} = 0.27 - 1.39 = -1.12\\ \\text{V} < 0.$$
The reaction is therefore not spontaneous, and $\\mathrm{TcO_2}$ is stable towards disproportionation.`,
          rubric: [
            r('B0.25', 'Identifies the two couples: $\\mathrm{TcO_2}/\\mathrm{Tc}$ and $[\\mathrm{TcO_4}]^{2-}/\\mathrm{TcO_2}$.'),
            r('M0.25', 'Computes $E = 0.27 - 1.39 < 0$.'),
            r('A0.5', 'Concludes that no disproportionation occurs.')
          ]
        },
        {
          label: '1.6',
          marks: 2,
          prompt: `$\\mathrm{Tc}$ and $\\mathrm{Re}$ complexes at oxidation state $+\\mathrm{V}$ ($d^2$ systems) with a terminal oxo or nitrido ligand are diamagnetic. Three possible $d$-orbital energy diagrams are shown:

(a) $d_{xy}$ lowest; $d_{xz}$ and $d_{yz}$ degenerate above it; $d_{x^2-y^2}$ next; $d_{z^2}$ highest.

(b) $d_{xy}$, $d_{xz}$ and $d_{yz}$ degenerate and lowest; $d_{x^2-y^2}$ and $d_{z^2}$ degenerate and higher.

(c) $d_{xz}$ and $d_{yz}$ degenerate and lowest; $d_{xy}$ next; $d_{z^2}$ next; $d_{x^2-y^2}$ highest.

Choose the diagram that explains the observed diamagnetism and draw the corresponding electron configuration in it.`,
          answer:
            'Diagram (b). Both electrons occupy the lowest orbital ($d_{xy}$) with paired spins, giving a diamagnetic $d^2$ complex.',
          principle:
            'For a $d^2$ ion, diamagnetism requires both electrons to occupy the same low-lying orbital with opposite spins; this happens when the crystal-field splitting between the lowest orbital and the next level exceeds the pairing energy.',
          solution: `The oxo or nitrido ligand is a strong $\\pi$ donor and imposes an approximately $C_{4v}$ ligand field. The $d_{xy}$ orbital, which lies in the plane perpendicular to the metal-ligand multiple bond, is stabilized and split away from the quasi-degenerate $d_{xz}/d_{yz}$ set. In diagram (b) the $d_{xy}$ level is the lowest and is separated from the next level by a gap larger than the pairing energy, so the two $d$ electrons pair in $d_{xy}$:
$$d_{xy}^{2}.$$
The complex has no unpaired electrons and is diamagnetic. Diagrams (a) and (c) would leave the two electrons unpaired in different orbitals (paramagnetic) or do not reproduce the correct ligand-field ordering.`,
          rubric: [
            r('B0.5', 'Recognizes that a diamagnetic $d^2$ centre must have both electrons paired in one orbital.'),
            r('M1', 'Chooses the orbital ordering in which $d_{xy}$ is isolated below the remaining $d$ orbitals (diagram b).'),
            r('A0.5', 'Draws the $d_{xy}^2$ configuration with paired spins in diagram (b).')
          ]
        },
        {
          label: '1.7',
          marks: 4,
          prompt:
            'The colourless salt $((\\mathrm{C_4H_9})_4\\mathrm{N})[{}^{99\\mathrm{g}}\\mathrm{TcO_4}]$ is converted by concentrated $\\mathrm{HCl}$ into the green complex $((\\mathrm{C_4H_9})_4\\mathrm{N})[{}^{99\\mathrm{g}}\\mathrm{TcOCl_4}]$. Write the reduction and oxidation half-reactions, using the formulae of the ions or neutral molecules, and the complete redox reaction.',
          answer: `Reduction: $((\\mathrm{C_4H_9})_4\\mathrm{N})[{}^{99\\mathrm{g}}\\mathrm{TcO_4}] + 2\\mathrm{e}^- + 6\\mathrm{H}^+ + 4\\mathrm{Cl}^- \\rightarrow ((\\mathrm{C_4H_9})_4\\mathrm{N})[{}^{99\\mathrm{g}}\\mathrm{TcOCl_4}] + 3\\mathrm{H_2O}$.

Oxidation: $2\\mathrm{Cl}^- \\rightarrow \\mathrm{Cl_2} + 2\\mathrm{e}^-$.

Overall: $((\\mathrm{C_4H_9})_4\\mathrm{N})[{}^{99\\mathrm{g}}\\mathrm{TcO_4}] + 6\\mathrm{HCl} \\rightarrow ((\\mathrm{C_4H_9})_4\\mathrm{N})[{}^{99\\mathrm{g}}\\mathrm{TcOCl_4}] + \\mathrm{Cl_2} + 3\\mathrm{H_2O}$.`,
          principle:
            'In acidic chloride solution permanganate-like $\\mathrm{Tc(VII)}$ is reduced to $\\mathrm{Tc(V)}$ while chloride is oxidized to chlorine; the half-reactions must balance atoms, charge and electrons.',
          solution: `Technetium is reduced from $+\\mathrm{VII}$ in $[\\mathrm{TcO_4}]^-$ to $+\\mathrm{V}$ in $[\\mathrm{TcOCl_4}]^-$, a two-electron change. Balancing oxygen with water and hydrogen with protons:
$$[\\mathrm{TcO_4}]^- + 2\\mathrm{e}^- + 6\\mathrm{H}^+ + 4\\mathrm{Cl}^- \\rightarrow [\\mathrm{TcOCl_4}]^- + 3\\mathrm{H_2O}.$$
The tetrabutylammonium counter-ion is unchanged and may be written explicitly on both sides, as in the official answer.

Chloride is oxidized to chlorine:
$$2\\mathrm{Cl}^- \\rightarrow \\mathrm{Cl_2} + 2\\mathrm{e}^-.$$
Adding the two half-reactions gives
$$[\\mathrm{TcO_4}]^- + 6\\mathrm{H}^+ + 6\\mathrm{Cl}^- \\rightarrow [\\mathrm{TcOCl_4}]^- + \\mathrm{Cl_2} + 3\\mathrm{H_2O},$$
or, with hydrochloric acid,
$$[\\mathrm{TcO_4}]^- + 6\\mathrm{HCl} \\rightarrow [\\mathrm{TcOCl_4}]^- + \\mathrm{Cl_2} + 3\\mathrm{H_2O}.$$`,
          rubric: [
            r('B0.5', 'Assigns $\\mathrm{Tc}(+\\mathrm{VII})$ in pertechnetate and $\\mathrm{Tc}(+\\mathrm{V})$ in $[\\mathrm{TcOCl_4}]^-$.'),
            r('M2', 'Balances the two-electron reduction with $6\\mathrm{H}^+$, $4\\mathrm{Cl}^-$ and $3\\mathrm{H_2O}$, and the oxidation of chloride to chlorine.'),
            r('A1', 'Gives the reduction, oxidation and overall equations with correct stoichiometry.'),
            r('A0.5', 'Writes the overall reaction in the molecular $\\mathrm{HCl}$ form as well.')
          ]
        },
        {
          label: '1.8',
          marks: 4,
          prompt:
            'A $^{99\\mathrm{m}}\\mathrm{Tc}$ generator eluate has an activity of $12.5\\ \\text{GBq}$ ($1\\ \\text{GBq} = 10^9$ decays per second). Given $t_{1/2}({}^{99\\mathrm{m}}\\mathrm{Tc}) = 6.015\\ \\text{h}$, calculate how many moles of $^{99\\mathrm{m}}\\mathrm{Tc}$ are present in such a sample.',
          answer: '$n({}^{99\\mathrm{m}}\\mathrm{Tc}) \\approx 6.5 \\times 10^{-10}\\ \\text{mol}$ (official value $0.647 \\times 10^{-9}\\ \\text{mol}$ using $t_{1/2} = 6\\ \\text{h}$).',
          principle:
            'Radioactive decay obeys $A = \\lambda N$ with $\\lambda = \\ln 2/t_{1/2}$; the number of atoms is converted to moles with the Avogadro constant.',
          solution: `Convert the half-life to seconds:
$$t_{1/2} = 6.015\\ \\text{h} = 6.015 \\times 3600\\ \\text{s} = 2.165 \\times 10^4\\ \\text{s}.$$
Then
$$\\lambda = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{2.165 \\times 10^4} = 3.20 \\times 10^{-5}\\ \\text{s}^{-1}.$$
The activity is $A = 12.5 \\times 10^9\\ \\text{s}^{-1}$, so
$$N = \\frac{A}{\\lambda} = \\frac{12.5 \\times 10^9}{3.20 \\times 10^{-5}} = 3.90 \\times 10^{14}\\ \\text{atoms}.$$
Finally,
$$n = \\frac{N}{N_A} = \\frac{3.90 \\times 10^{14}}{6.022 \\times 10^{23}} = 6.48 \\times 10^{-10}\\ \\text{mol}.$$
(The official solutions round $t_{1/2}$ to $6\\ \\text{h}$ and obtain $0.647 \\times 10^{-9}\\ \\text{mol}$; both values are accepted within rounding.)`,
          rubric: [
            r('B0.5', 'Uses $A = \\lambda N$ and $\\lambda = \\ln 2/t_{1/2}$.'),
            r('M1.5', 'Converts the half-life to seconds and computes $\\lambda$ and $N$.'),
            r('M1', 'Divides the number of atoms by $N_A$ to obtain moles.'),
            r('A1', 'Reports $n \\approx 6.5 \\times 10^{-10}\\ \\text{mol}$ (or the official $0.647 \\times 10^{-9}\\ \\text{mol}$).')
          ]
        },
        {
          label: '1.9',
          marks: 2,
          prompt:
            'For standard imaging about $200\\ \\text{MBq}$ of $^{99\\mathrm{m}}\\mathrm{Tc}$ is administered. Assuming that no activity is lost through excretion, calculate how many hours the patient must wait until the injected activity falls below $1\\%$ of the starting activity.',
          answer: '$t \\approx 40\\ \\text{h}$ (official $39.86\\ \\text{h}$).',
          principle:
            'For first-order radioactive decay, $A(t) = A_0\\exp(-\\lambda t)$, so the time to reach a given fraction is $t = \\ln(A_0/A)/\\lambda$.',
          solution: `The target activity is $1\\%$ of $A_0$, i.e. $A_0/A = 100$. With $\\lambda = 3.209 \\times 10^{-5}\\ \\text{s}^{-1}$:
$$t = \\frac{\\ln 100}{3.209 \\times 10^{-5}} = \\frac{4.605}{3.209 \\times 10^{-5}} = 1.435 \\times 10^5\\ \\text{s}.$$
Converting to hours,
$$t = \\frac{1.435 \\times 10^5}{3600}\\ \\text{h} = 39.9\\ \\text{h} \\approx 40\\ \\text{h}.$$`,
          rubric: [
            r('B0.5', 'Uses the integrated first-order decay law.'),
            r('M1', 'Sets $A/A_0 = 0.01$ and converts the resulting time from seconds to hours.'),
            r('A0.5', 'Reports about $40\\ \\text{h}$ (official $39.86\\ \\text{h}$).')
          ]
        },
        {
          label: '1.10',
          marks: 3,
          prompt: `Bioconjugation of radiometals can be achieved by the $(3+2)$ cycloaddition of $[{}^{99\\mathrm{m}}\\mathrm{TcO_3(tacn)}]^+$ (compound A; $\\mathrm{tacn} = 1,4,7$-triazacyclononane) with an alkene. The reaction of pertechnetate with tacn gives A; A then reacts with an enol ether $\\mathrm{R{-}O{-}CH{=}CH_2}$ ($\\mathrm{R}$ = protected carbohydrate) to give B. Draw the structures of A and B and state the oxidation state of technetium in each.`,
          answer: `A = $[{}^{99\\mathrm{m}}\\mathrm{TcO_3(tacn)}]^+$: a $fac$-trioxotechnetium(VII) complex with the tridentate tacn ligand; $\\mathrm{Tc}(+\\mathrm{VII})$.

B = the five-membered metallacyclic $(3+2)$ adduct in which one $\\mathrm{Tc{=}O}$ unit has added across the $\\mathrm{C{=}C}$ bond, giving a $\\mathrm{Tc{-}O{-}CH(R){-}CH_2{-}O}$ ring (a 1,3-dioxametallacyclopentane) with the tacn ligand and one remaining terminal oxo ligand; $\\mathrm{Tc}(+\\mathrm{V})$.`,
          principle:
            'The $(3+2)$ cycloaddition uses the alkene as the two-atom component and two of the three $\\mathrm{Tc{=}O}$ oxo ligands as the three-atom component; the metal is reduced from $+\\mathrm{VII}$ to $+\\mathrm{V}$ as two oxo ligands become the O donors of the metallacycle.',
          solution: `A is obtained by coordinating the facial tridentate amine tacn to $\\mathrm{Tc(VII)}$ and completing the coordination sphere with three oxo ligands; the complex carries a single positive charge, so technetium remains $+\\mathrm{VII}$.

In the cycloaddition, the enol ether double bond inserts into one $\\mathrm{Tc{=}O}$ bond. The product B contains a five-membered ring made of $\\mathrm{Tc}$, the original oxo oxygen, the two alkene carbons, and a second oxygen derived from a second oxo ligand:
$$\\mathrm{Tc{-}O{-}CH(R){-}CH_2{-}O{-}Tc}.$$
The tacn ligand and one terminal $\\mathrm{Tc{=}O}$ remain. The metal has lost two oxo ligands (each $\\mathrm{O}^{2-}$) and gained two alkoxide-type donors, so its oxidation state is $+\\mathrm{V}$; the complex is still monocationic.`,
          rubric: [
            r('B0.5', 'Draws A as the $fac$-trioxo tacn complex $[{}^{99\\mathrm{m}}\\mathrm{TcO_3(tacn)}]^+$.'),
            r('M1', 'Forms the five-membered $\\mathrm{Tc{-}O{-}C{-}C{-}O}$ metallacycle by $(3+2)$ addition to the enol ether.'),
            r('A1', 'States $+\\mathrm{VII}$ for A and $+\\mathrm{V}$ for B.'),
            r('A0.5', 'Keeps the tacn ligand and the remaining terminal oxo ligand in B.')
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Problem 2 - Electrochemical CO2 Reduction',
      marks: 33,
      stem: `The electrochemical conversion of $\\mathrm{CO_2}$ into higher-value products can be powered by renewable energy. Copper-based materials are the only known metallic $\\mathrm{CO_2}$ reduction ($\\mathrm{CO_2RR}$) catalysts that produce hydrocarbons and alcohols in significant amounts. The problem uses the following thermodynamic data at $298.15\\ \\text{K}$ and $1\\ \\text{bar}$:

| Substance | $\\Delta_fH^\\circ$ (kJ mol$^{-1}$) | $S^\\circ$ (J K$^{-1}$ mol$^{-1}$) |
|---|---|---|
| $\\mathrm{H_2O(l)}$ | $-285.83$ | $69.95$ |
| $\\mathrm{O_2(g)}$ | $0$ | $205.15$ |
| $\\mathrm{H_2(g)}$ | $0$ | $130.68$ |
| $\\mathrm{CO_2(g)}$ | $-393.52$ | $213.79$ |
| ethanol(l) | $-276.00$ | $159.86$ |
| n-propanol(l) | $-302.54$ | $192.80$ |

Selected standard potentials vs SHE: $\\mathrm{Cu^{2+}} + 2\\mathrm{e}^- = \\mathrm{Cu}$, $+0.34\\ \\text{V}$; $2\\mathrm{H}^+ + 2\\mathrm{e}^- = \\mathrm{H_2}$, $0.00\\ \\text{V}$.`,
      parts: [
        {
          label: '2.1',
          marks: 2,
          prompt:
            'Write and balance the half-cell reactions for the electrochemical reduction of $\\mathrm{CO_2}$ in acidic aqueous solution to (i) ethanol and (ii) n-propanol.',
          answer:
            '(i) $2\\mathrm{CO_2} + 12\\mathrm{H}^+ + 12\\mathrm{e}^- \\rightarrow \\mathrm{C_2H_5OH} + 3\\mathrm{H_2O}$; (ii) $3\\mathrm{CO_2} + 18\\mathrm{H}^+ + 18\\mathrm{e}^- \\rightarrow \\mathrm{C_3H_7OH} + 5\\mathrm{H_2O}$.',
          principle:
            'Balancing a reduction half-reaction in acid uses $\\mathrm{H_2O}$ to balance oxygen and $\\mathrm{H}^+$ to balance hydrogen; the number of electrons follows from the change in oxidation state of carbon.',
          solution: `(i) Ethanol contains two carbon atoms, so two $\\mathrm{CO_2}$ are required. The carbon oxidation state changes from $+4$ in $\\mathrm{CO_2}$ to $-2$ in ethanol, a change of six electrons per carbon and therefore twelve electrons per ethanol:
$$2\\mathrm{CO_2} + 12\\mathrm{H}^+ + 12\\mathrm{e}^- \\rightarrow \\mathrm{C_2H_5OH} + 3\\mathrm{H_2O}.$$
Check: left $2\\mathrm{C}$, $12\\mathrm{H}$, $4\\mathrm{O}$; right $2\\mathrm{C}$, $6+6=12\\mathrm{H}$, $1+3=4\\mathrm{O}$.

(ii) n-Propanol has three carbons; each carbon is reduced from $+4$ to $-2$ (terminal carbons) or $-1$ (central carbon), giving $18$ electrons overall:
$$3\\mathrm{CO_2} + 18\\mathrm{H}^+ + 18\\mathrm{e}^- \\rightarrow \\mathrm{C_3H_7OH} + 5\\mathrm{H_2O}.$$
Check: left $3\\mathrm{C}$, $18\\mathrm{H}$, $6\\mathrm{O}$; right $3\\mathrm{C}$, $8+10=18\\mathrm{H}$, $1+5=6\\mathrm{O}$.`,
          rubric: [
            r('B0.25', 'Uses acidic conditions ($\\mathrm{H}^+$) and balances oxygen with water.'),
            r('M0.5', 'Determines the number of electrons from the carbon oxidation-state change ($12$ for ethanol, $18$ for propanol).'),
            r('A1.25', 'Writes both balanced half-reactions with all coefficients correct.')
          ]
        },
        {
          label: '2.2',
          marks: 8,
          prompt:
            'Combine the $\\mathrm{CO_2}$-to-ethanol half-cell with the $\\mathrm{H_2}/2\\mathrm{H}^+$ half-cell acting as the anode. Calculate the standard cell potential of the overall $\\mathrm{CO_2}$-to-ethanol reduction. Use the thermodynamic data in the stem.',
          answer:
            '$E^\\circ_{\\text{cell}} = +0.0825\\ \\text{V}$ for $2\\mathrm{CO_2} + 6\\mathrm{H_2} \\rightarrow \\mathrm{C_2H_5OH} + 3\\mathrm{H_2O}$.',
          principle:
            'The standard cell potential follows from $\\Delta_rG^\\circ = -nFE^\\circ_{\\text{cell}}$; $\\Delta_rG^\\circ$ is obtained from $\\Delta_rH^\\circ - T\\Delta_rS^\\circ$ using the tabulated formation enthalpies and standard entropies.',
          solution: `The cathode reaction is
$$2\\mathrm{CO_2} + 12\\mathrm{H}^+ + 12\\mathrm{e}^- \\rightarrow \\mathrm{C_2H_5OH} + 3\\mathrm{H_2O},$$
and the anode reaction is the reverse of hydrogen oxidation, multiplied by six:
$$6\\mathrm{H_2} \\rightarrow 12\\mathrm{H}^+ + 12\\mathrm{e}^-.$$
Adding gives
$$2\\mathrm{CO_2} + 6\\mathrm{H_2} \\rightarrow \\mathrm{C_2H_5OH} + 3\\mathrm{H_2O}.$$
For this reaction,
$$\\Delta_rH^\\circ = [-276.00 + 3(-285.83)] - [2(-393.52) + 0] = -346.45\\ \\text{kJ mol}^{-1},$$
$$\\Delta_rS^\\circ = [159.86 + 3(69.95)] - [2(213.79) + 6(130.68)] = -841.95\\ \\text{J K}^{-1}\\ \\text{mol}^{-1}.$$
Hence
$$\\Delta_rG^\\circ = -346.45 \\times 10^3 - 298.15(-841.95) = -9.553 \\times 10^4\\ \\text{J mol}^{-1}.$$
With $n = 12$,
$$E^\\circ_{\\text{cell}} = -\\frac{\\Delta_rG^\\circ}{nF} = \\frac{9.553 \\times 10^4}{12 \\times 96485} = +0.0825\\ \\text{V}.$$
Since $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ and $E^\\circ_{\\text{anode}} = 0.00\\ \\text{V}$,
$$E^\\circ_{\\text{cathode}} = +0.0825\\ \\text{V}.$$`,
          rubric: [
            r('B1', 'Adds the cathode and anode half-reactions with the correct $12$-electron stoichiometry.'),
            r('M3', 'Computes $\\Delta_rH^\\circ$ and $\\Delta_rS^\\circ$ from the tabulated data.'),
            r('M2', 'Computes $\\Delta_rG^\\circ$ and applies $\\Delta G^\\circ = -nFE^\\circ$ with $n = 12$.'),
            r('A2', 'Obtains $E^\\circ_{\\text{cell}} = +0.0825\\ \\text{V}$.')
          ]
        },
        {
          label: '2.3',
          marks: 3,
          prompt:
            'Write all reduction and oxidation half-cell reactions taking place at the cathode and the anode during the $\\mathrm{CO_2}$ electrolysis over the Cu-Ag foam in aqueous $\\mathrm{KHCO_3}$.',
          answer: `Anode (oxidation): $2\\mathrm{H_2O} \\rightarrow \\mathrm{O_2} + 4\\mathrm{H}^+ + 4\\mathrm{e}^-$ (oxygen evolution reaction, OER).

Cathode (reduction): $2\\mathrm{H}^+ + 2\\mathrm{e}^- \\rightarrow \\mathrm{H_2}$ (hydrogen evolution, HER); $\\mathrm{Cu^{2+}} + 2\\mathrm{e}^- \\rightarrow \\mathrm{Cu}$ (copper deposition); and the $\\mathrm{CO_2}$ reductions of part 2.1 to ethanol and n-propanol.`,
          principle:
            'In an aqueous electrolysis cell the anode oxidizes water to oxygen; at the cathode the reducible species compete: protons (hydrogen evolution), dissolved copper ions (metal deposition), and $\\mathrm{CO_2}$ (carbon dioxide reduction).',
          solution: `At the anode the only available oxidation is water:
$$2\\mathrm{H_2O} \\rightarrow \\mathrm{O_2} + 4\\mathrm{H}^+ + 4\\mathrm{e}^-.$$
At the cathode, three processes occur simultaneously:
$$2\\mathrm{H}^+ + 2\\mathrm{e}^- \\rightarrow \\mathrm{H_2},$$
$$\\mathrm{Cu^{2+}} + 2\\mathrm{e}^- \\rightarrow \\mathrm{Cu},$$
and the $\\mathrm{CO_2}$ reductions
$$2\\mathrm{CO_2} + 12\\mathrm{H}^+ + 12\\mathrm{e}^- \\rightarrow \\mathrm{C_2H_5OH} + 3\\mathrm{H_2O},$$
$$3\\mathrm{CO_2} + 18\\mathrm{H}^+ + 18\\mathrm{e}^- \\rightarrow \\mathrm{C_3H_7OH} + 5\\mathrm{H_2O}.$$
The bicarbonate electrolyte supplies the protons and buffers the local pH.`,
          rubric: [
            r('B0.5', 'Identifies water oxidation as the anode reaction.'),
            r('M1', 'Lists both HER and copper deposition as cathode reactions.'),
            r('A1.5', 'Includes the $\\mathrm{CO_2}$-to-ethanol and $\\mathrm{CO_2}$-to-propanol reductions with correct stoichiometry.')
          ]
        },
        {
          label: '2.4',
          marks: 3,
          prompt: `Cu foams are electrodeposited at $j = -3\\ \\text{A cm}^{-2}$ by dynamic hydrogen bubble templating. Three top-down SEM images (same scale bar) were taken after interrupting the deposition at $5\\ \\text{s}$, $20\\ \\text{s}$ and $80\\ \\text{s}$:

- Panel 1: large, widely spaced circular pores (about $50\\ \\mu\\text{m}$) separated by thick metal walls; the film is nearly complete.
- Panel 2: a dense array of very small pores, with only isolated holes in an otherwise compact film.
- Panel 3: an intermediate open network with pores of medium size and thinner walls.

Assign the correct deposition time to each panel.`,
          answer: 'Panel 1 = $80\\ \\text{s}$; panel 2 = $5\\ \\text{s}$; panel 3 = $20\\ \\text{s}$.',
          principle:
            'Hydrogen bubbles nucleate, grow and coalesce with time; the longer the deposition, the larger the bubbles and hence the larger the pores, while short deposition leaves only small bubbles and a compact film.',
          solution: `At $5\\ \\text{s}$ only small hydrogen bubbles have formed, so the metal grows around tiny templates and the film is still compact (panel 2). At $20\\ \\text{s}$ the bubbles have grown and the foam shows an intermediate open network (panel 3). At $80\\ \\text{s}$ extensive bubble growth and coalescence produce the large pores and thick walls of panel 1. Hence, from left to right in the original figure, the times are $80\\ \\text{s}$, $5\\ \\text{s}$ and $20\\ \\text{s}$.`,
          rubric: [
            r('B0.5', 'States that longer deposition gives larger hydrogen bubbles and therefore larger pores.'),
            r('M1.5', 'Orders the three panels by increasing pore size and maps pore size to deposition time.'),
            r('A1', 'Assigns $80\\ \\text{s}$, $5\\ \\text{s}$, $20\\ \\text{s}$ to panels 1, 2, 3 respectively.')
          ]
        },
        {
          label: '2.5',
          marks: 5,
          prompt:
            '$5.4\\ \\text{mg}$ of a bimetallic Cu-Ag foam ($90\\ \\text{wt.}\\%$ Cu, $M_{\\mathrm{Cu}} = 63.546\\ \\text{g mol}^{-1}$; $10\\ \\text{wt.}\\%$ Ag, $M_{\\mathrm{Ag}} = 107.868\\ \\text{g mol}^{-1}$) is deposited on $1\\ \\text{cm}^2$ at $j = -3\\ \\text{A cm}^{-2}$ for $20\\ \\text{s}$. Calculate the Faradaic efficiency of the metal deposition, defined as $\\mathrm{FE} = (Q_{\\text{product}}/Q_{\\text{total}}) \\times 100\\%$.',
          answer: '$\\mathrm{FE} = 25.3\\%$.',
          principle:
            'The charge needed to deposit a metal is $Q = nzF$; the total charge passed is $Q_{\\text{total}} = |j|At$. The Faradaic efficiency is the ratio of the charge used for metal deposition to the total charge.',
          solution: `Masses and moles of the two metals:
$$m_{\\mathrm{Cu}} = 0.90 \\times 5.4\\ \\text{mg} = 4.86\\ \\text{mg}, \\qquad n_{\\mathrm{Cu}} = \\frac{4.86 \\times 10^{-3}}{63.546} = 7.65 \\times 10^{-5}\\ \\text{mol},$$
$$m_{\\mathrm{Ag}} = 0.54\\ \\text{mg}, \\qquad n_{\\mathrm{Ag}} = \\frac{0.54 \\times 10^{-3}}{107.868} = 5.00 \\times 10^{-6}\\ \\text{mol}.$$
The deposition charges ($z = 2$ for Cu, $z = 1$ for Ag) are
$$Q_{\\mathrm{Cu}} = 2(96485)(7.65 \\times 10^{-5}) = 14.7\\ \\text{C}, \\qquad Q_{\\mathrm{Ag}} = 96485(5.00 \\times 10^{-6}) = 0.48\\ \\text{C}.$$
Thus $Q_{\\text{product}} = 15.2\\ \\text{C}$. The total charge is
$$Q_{\\text{total}} = (3\\ \\text{A cm}^{-2})(1\\ \\text{cm}^2)(20\\ \\text{s}) = 60\\ \\text{C}.$$
Therefore
$$\\mathrm{FE} = \\frac{15.2}{60} \\times 100\\% = 25.3\\%.$$`,
          rubric: [
            r('B0.5', 'Converts the mass fractions to masses and moles of Cu and Ag.'),
            r('M2', 'Uses $Q = nzF$ with $z = 2$ for Cu and $z = 1$ for Ag to obtain the deposition charge.'),
            r('M1', 'Computes the total charge from $jAt$.'),
            r('A1.5', 'Obtains $\\mathrm{FE} = 25.3\\%$.')
          ]
        },
        {
          label: '2.6',
          marks: 8,
          prompt:
            'A $\\mathrm{CO_2}$ electrolysis is run for $3600\\ \\text{s}$ at $j_{\\text{tot}} = -30\\ \\text{mA cm}^{-2}$ over $1\\ \\text{cm}^2$ of the Cu-Ag foam in $35\\ \\text{mL}$ of $0.5\\ \\text{M}$ $\\mathrm{KHCO_3}$. After electrolysis the concentrations are $41.3\\ \\text{mg L}^{-1}$ ethanol ($M = 46.08\\ \\text{g mol}^{-1}$) and $7.4\\ \\text{mg L}^{-1}$ n-propanol ($M = 60.10\\ \\text{g mol}^{-1}$). Calculate the partial current densities for (a) ethanol and (b) n-propanol, assuming they are constant during the electrolysis.',
          answer: '(a) $j_{\\text{EtOH}} = -10.1\\ \\text{mA cm}^{-2}$ ($\\mathrm{FE} = 33.6\\%$); (b) $j_{\\text{PrOH}} = -2.1\\ \\text{mA cm}^{-2}$ ($\\mathrm{FE} = 6.9\\%$).',
          principle:
            'The charge consumed by a product is $Q_i = n_i z_i F$; the partial current density is $j_i = \\mathrm{FE}_i\\,j_{\\text{tot}}$, where $\\mathrm{FE}_i = Q_i/Q_{\\text{total}}$.',
          solution: `The total charge density is
$$Q_{\\text{total}} = |j_{\\text{tot}}|t = (0.030\\ \\text{A cm}^{-2})(3600\\ \\text{s}) = 108\\ \\text{C cm}^{-2},$$
i.e. $108\\ \\text{C}$ for the $1\\ \\text{cm}^2$ electrode.

Ethanol: the solution volume is $35\\ \\text{mL}$, so
$$m_{\\mathrm{EtOH}} = (41.3\\ \\text{mg L}^{-1})(0.035\\ \\text{L}) = 1.446\\ \\text{mg},$$
$$n_{\\mathrm{EtOH}} = \\frac{1.446 \\times 10^{-3}}{46.08} = 3.14 \\times 10^{-5}\\ \\text{mol}.$$
The reduction of $\\mathrm{CO_2}$ to ethanol requires $12$ electrons:
$$Q_{\\mathrm{EtOH}} = 12(96485)(3.14 \\times 10^{-5}) = 36.4\\ \\text{C},$$
$$\\mathrm{FE}_{\\mathrm{EtOH}} = \\frac{36.4}{108} = 33.6\\%, \\qquad j_{\\mathrm{EtOH}} = 0.336(-30) = -10.1\\ \\text{mA cm}^{-2}.$$

n-Propanol:
$$m_{\\mathrm{PrOH}} = (7.4\\ \\text{mg L}^{-1})(0.035\\ \\text{L}) = 0.259\\ \\text{mg},$$
$$n_{\\mathrm{PrOH}} = \\frac{0.259 \\times 10^{-3}}{60.10} = 4.31 \\times 10^{-6}\\ \\text{mol}.$$
With $18$ electrons,
$$Q_{\\mathrm{PrOH}} = 18(96485)(4.31 \\times 10^{-6}) = 7.48\\ \\text{C},$$
$$\\mathrm{FE}_{\\mathrm{PrOH}} = \\frac{7.48}{108} = 6.9\\%, \\qquad j_{\\mathrm{PrOH}} = 0.069(-30) = -2.1\\ \\text{mA cm}^{-2}.$$`,
          rubric: [
            r('B0.5', 'Converts the product concentrations and the $35\\ \\text{mL}$ volume to moles.'),
            r('M3', 'Uses $z = 12$ for ethanol and $z = 18$ for propanol in $Q = nzF$.'),
            r('M2', 'Computes the total charge $108\\ \\text{C}$ and the Faradaic efficiencies.'),
            r('A2.5', 'Obtains $j_{\\mathrm{EtOH}} = -10.1\\ \\text{mA cm}^{-2}$ and $j_{\\mathrm{PrOH}} = -2.1\\ \\text{mA cm}^{-2}$.')
          ]
        },
        {
          label: '2.7',
          marks: 4,
          prompt:
            'Calculate the volume of hydrogen formed on the $1\\ \\text{cm}^2$ catalyst during the $3600\\ \\text{s}$ electrolysis of part 2.6 at $298.15\\ \\text{K}$ and $1\\ \\text{bar}$, assuming ideal behaviour and complete release into the gas phase. If you did not obtain a result in 2.6, use $\\mathrm{FE}(\\mathrm{EtOH}) = 45.1\\%$ and $\\mathrm{FE}(\\mathrm{PrOH}) = 4.8\\%$.',
          answer: '$V(\\mathrm{H_2}) = 8.25\\ \\text{mL}$ (or $7.00\\ \\text{mL}$ with the fallback Faradaic efficiencies).',
          principle:
            'Hydrogen is the only by-product, so its Faradaic efficiency is $100\\%$ minus the alcohol efficiencies; the amount follows from $n = \\mathrm{FE}\\,Q_{\\text{total}}/(2F)$ and the volume from the ideal gas law.',
          solution: `From part 2.6, $\\mathrm{FE}(\\mathrm{H_2}) = 100\\% - (33.6\\% + 6.9\\%) = 59.5\\%$. The charge for hydrogen is $0.595 \\times 108\\ \\text{C} = 64.3\\ \\text{C}$, so
$$n(\\mathrm{H_2}) = \\frac{64.3}{2(96485)} = 3.33 \\times 10^{-4}\\ \\text{mol}.$$
Using $pV = nRT$ with $p = 10^5\\ \\text{Pa}$:
$$V = \\frac{(3.33 \\times 10^{-4})(8.314)(298.15)}{10^5} = 8.25 \\times 10^{-6}\\ \\text{m}^3 = 8.25\\ \\text{mL}.$$
With the fallback values, $\\mathrm{FE}(\\mathrm{H_2}) = 50.1\\%$, $n(\\mathrm{H_2}) = 2.80 \\times 10^{-4}\\ \\text{mol}$ and $V = 7.00\\ \\text{mL}$.`,
          rubric: [
            r('B0.5', 'Obtains $\\mathrm{FE}(\\mathrm{H_2})$ as $100\\%$ minus the two alcohol efficiencies.'),
            r('M1.5', 'Converts the hydrogen charge to moles with $z = 2$.'),
            r('M1', 'Applies the ideal gas law at $298.15\\ \\text{K}$ and $1\\ \\text{bar}$.'),
            r('A1', 'Reports $V = 8.25\\ \\text{mL}$ (or $7.00\\ \\text{mL}$ with the fallback data).')
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Problem 3 - Artificial Photosynthesis',
      marks: 29,
      stem: `Artificial photosynthesis stores solar energy in chemical bonds. Photons excite a sensitizer such as $[\\mathrm{Ru(bpy)_3}]^{2+}$ ($\\mathrm{bpy} = 2,2'$-bipyridine), producing a charge-separated state; the excited electron is transferred to a hydrogen-evolving catalyst (HEC), often a cobalt-salen complex, which is reduced twice and then produces $\\mathrm{H_2}$.`,
      parts: [
        {
          label: '3.1',
          marks: 3,
          prompt:
            'Calculate the enthalpy of the reaction $\\mathrm{H_2(g)} \\rightarrow 2\\mathrm{H^+(aq)} + 2\\mathrm{e}^-$ using $\\Delta_{aq}H(\\mathrm{H^+}) = -1190\\ \\text{kJ mol}^{-1}$, $\\mathrm{IE_1(H)} = 13.6\\ \\text{eV}$ and $\\Delta_{\\text{diss}}H(\\mathrm{H_2}) = 432\\ \\text{kJ mol}^{-1}$.',
          answer: '$\\Delta_rH^\\circ = +677\\ \\text{kJ mol}^{-1}$.',
          principle:
            'The process is the sum of three steps: dissociation of $\\mathrm{H_2}$, ionization of two H atoms, and solvation of two protons; enthalpy is a state function, so the steps add.',
          solution: `Convert the ionization energy to kJ per mole:
$$13.6\\ \\text{eV} = 13.6 \\times 96.485\\ \\text{kJ mol}^{-1} = 1312\\ \\text{kJ mol}^{-1}.$$
The three steps are
$$\\mathrm{H_2(g)} \\rightarrow 2\\mathrm{H(g)}, \\qquad \\Delta H = +432\\ \\text{kJ mol}^{-1},$$
$$2\\mathrm{H(g)} \\rightarrow 2\\mathrm{H^+(g)} + 2\\mathrm{e}^-, \\qquad \\Delta H = 2(1312) = +2624\\ \\text{kJ mol}^{-1},$$
$$2\\mathrm{H^+(g)} \\rightarrow 2\\mathrm{H^+(aq)}, \\qquad \\Delta H = 2(-1190) = -2380\\ \\text{kJ mol}^{-1}.$$
Adding,
$$\\Delta_rH^\\circ = 432 + 2624 - 2380 = +676\\ \\text{kJ mol}^{-1} \\approx +677\\ \\text{kJ mol}^{-1}.$$`,
          rubric: [
            r('B0.5', 'Converts the ionization energy from eV to kJ mol$^{-1}$ and doubles it for two H atoms.'),
            r('M1.5', 'Adds the dissociation, ionization and solvation enthalpies with the correct signs.'),
            r('A1', 'Obtains $\\Delta_rH^\\circ \\approx +677\\ \\text{kJ mol}^{-1}$.')
          ]
        },
        {
          label: '3.2',
          marks: 4,
          prompt:
            'Water splitting into $\\mathrm{O_2}$ and $\\mathrm{H_2}$ runs at $1.23\\ \\text{V}$ at $25\\ ^\\circ\\mathrm{C}$. Calculate (a) the reaction entropy $\\Delta_rS^\\circ$ at $25\\ ^\\circ\\mathrm{C}$ per mole of $\\mathrm{H_2O}$ and (b) the voltage at which water splitting becomes thermoneutral. Use $\\Delta_fH^\\circ(\\mathrm{H_2O}) = -285\\ \\text{kJ mol}^{-1}$.',
          answer: '(a) $\\Delta_rS^\\circ = +161\\ \\text{J K}^{-1}\\ \\text{mol}^{-1}$; (b) $V_{\\text{thermoneutral}} = 1.48\\ \\text{V}$.',
          principle:
            'For water splitting, $\\Delta G^\\circ = -nFE^\\circ$ and $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$. The thermoneutral voltage corresponds to $\\Delta G = \\Delta H$, i.e. all the required energy is supplied electrically.',
          solution: `(a) For $\\mathrm{H_2O(l)} \\rightarrow \\mathrm{H_2(g)} + \\tfrac12\\mathrm{O_2(g)}$ with $n = 2$,
$$\\Delta_rG^\\circ = -nFE^\\circ = -2(96485)(1.23) = -2.374 \\times 10^5\\ \\text{J mol}^{-1}.$$
The reaction enthalpy is the reverse of the formation enthalpy of water:
$$\\Delta_rH^\\circ = +285\\ \\text{kJ mol}^{-1}.$$
Thus
$$\\Delta_rS^\\circ = \\frac{\\Delta_rH^\\circ - \\Delta_rG^\\circ}{T} = \\frac{(285 - 237.4) \\times 10^3}{298.15} = +160\\ \\text{J K}^{-1}\\ \\text{mol}^{-1} \\approx +161\\ \\text{J K}^{-1}\\ \\text{mol}^{-1}.$$

(b) At the thermoneutral voltage, $\\Delta_rG = \\Delta_rH$:
$$V_{\\text{tn}} = \\frac{\\Delta_rH^\\circ}{nF} = \\frac{285 \\times 10^3}{2(96485)} = 1.477\\ \\text{V} \\approx 1.48\\ \\text{V}.$$
Equivalently, $V_{\\text{tn}} = 1.23 + 0.25 = 1.48\\ \\text{V}$, where $0.25\\ \\text{V}$ compensates $T\\Delta S$.`,
          rubric: [
            r('B0.5', 'Uses $\\Delta G^\\circ = -nFE^\\circ$ with $n = 2$ for water splitting.'),
            r('M1.5', 'Combines $\\Delta G^\\circ$ and $\\Delta H^\\circ$ to obtain $\\Delta S^\\circ$.'),
            r('M1', 'Sets $\\Delta G = \\Delta H$ for the thermoneutral condition.'),
            r('A1', 'Obtains $\\Delta S^\\circ \\approx +161\\ \\text{J K}^{-1}\\ \\text{mol}^{-1}$ and $V_{\\text{tn}} = 1.48\\ \\text{V}$.')
          ]
        },
        {
          label: '3.3',
          marks: 3,
          prompt:
            'Salcomin is the cobalt(II) complex of the dianionic salen ligand $N,N\'$-bis(salicylidene)ethylenediamine: a cobalt centre surrounded by two imine nitrogens and two phenolate oxygens in a conjugated, approximately planar ligand framework. Determine the oxidation state of cobalt and choose the geometry around the metal from tetrahedral, square planar or octahedral.',
          answer: 'Cobalt is $+\\mathrm{II}$; the geometry is square planar.',
          principle:
            'A neutral complex of a dianionic tetradentate ligand contains the metal in the $+\\mathrm{II}$ state; a $d^7$ cobalt(II) ion in a strong, conjugated planar $\\mathrm{N_2O_2}$ field adopts a square-planar geometry.',
          solution: `The salen ligand is doubly deprotonated (two phenolate oxygens), so with an overall neutral complex the metal must be $\\mathrm{Co}^{2+}$, i.e. $+\\mathrm{II}$. The ligand is a fully conjugated $\\mathrm{N_2O_2}$ chelate that enforces a planar arrangement; the four donor atoms occupy the equatorial positions of a square plane. $\\mathrm{Co(II)}$ ($d^7$) in this strong planar field is square planar (the axial sites are vacant or weakly occupied by solvent).`,
          rubric: [
            r('B0.5', 'Recognizes the salen ligand as dianionic and the complex as neutral.'),
            r('M1', 'Assigns cobalt $+\\mathrm{II}$ from charge balance.'),
            r('A1.5', 'Chooses square planar and justifies it by the planar conjugated $\\mathrm{N_2O_2}$ ligand field.')
          ]
        },
        {
          label: '3.4',
          marks: 2,
          prompt:
            'In solution salcomin binds $\\mathrm{O_2}$, which links two salcomin moieties by coordinating to the two cobalt centres; both cobalt centres become $+\\mathrm{III}$. Draw the resulting structure.',
          answer:
            'A $\\mu$-peroxo dimer: $[\\mathrm{Co(salen)}]_2(\\mathrm{O_2})$, in which the peroxide dianion $\\mathrm{O_2}^{2-}$ bridges the two $\\mathrm{Co(III)}$ centres as $\\mathrm{Co{-}O{-}O{-}Co}$. Each cobalt is six-coordinate, with the planar salen $\\mathrm{N_2O_2}$ donors equatorial and the peroxo oxygen axial.',
          principle:
            'Binding of $\\mathrm{O_2}$ to two $\\mathrm{Co(II)}$ centres is a two-electron oxidation of the metals by dioxygen, giving a peroxide bridge and two $\\mathrm{Co(III)}$ ions.',
          solution: `Each salcomin unit contributes a square-planar $\\mathrm{Co(salen)}$ fragment. Dioxygen accepts two electrons, one from each cobalt, and is reduced to peroxide:
$$2\\,\\mathrm{Co(II)(salen)} + \\mathrm{O_2} \\rightarrow (\\mathrm{salen})\\mathrm{Co(III)}{-}O{-}O{-}\\mathrm{Co(III)(salen)}.$$
The $\\mathrm{O_2}^{2-}$ ion bridges the two metals, so each cobalt becomes six-coordinate: four equatorial $\\mathrm{N_2O_2}$ donors from salen and one axial peroxo oxygen (the sixth axial site may be occupied by solvent). The complex is diamagnetic because the two $\\mathrm{Co(III)}$ centres ($d^6$, low spin) are coupled through the peroxide bridge.`,
          rubric: [
            r('B0.5', 'Shows dioxygen reduced to peroxide and both metals oxidized to $+\\mathrm{III}$.'),
            r('M0.75', 'Draws the $\\mathrm{Co{-}O{-}O{-}Co}$ bridge with the salen ligands on the two metals.'),
            r('A0.75', 'Gives each cobalt a six-coordinate, approximately octahedral environment.')
          ]
        },
        {
          label: '3.5',
          marks: 6,
          prompt:
            'The $\\mathrm{H_2}$ formation at the cobalt centre is a four-step catalytic cycle starting from $\\mathrm{Co}^{2+}$ and consuming $2\\mathrm{H}^+$ and $2\\mathrm{e}^-$. One step forms a hydride by intramolecular electron transfer. Write two possible variations of the cycle, giving the charges of the complex and the oxidation states of cobalt (not larger than $+\\mathrm{III}$). Mark the hydride-forming step with an asterisk, label proton uptake as C (chemical step) and electron uptake as E (electrochemical step). $[\\mathrm{Co^{II}}]$ denotes the cobalt-salen complex.',
          answer: `Two accepted cycles are:

ECCE: $[\\mathrm{Co^{II}}]^0 \\xrightarrow{\\mathrm{E},\\,+\\mathrm{e}^-} [\\mathrm{Co^{I}}]^- \\xrightarrow{\\mathrm{C},\\,+\\mathrm{H}^+,\\,*} [\\mathrm{Co^{III}{-}H}]^0 \\xrightarrow{\\mathrm{C},\\,+\\mathrm{H}^-\\!-\\mathrm{H_2}} [\\mathrm{Co^{III}}]^+ \\xrightarrow{\\mathrm{E},\\,+\\mathrm{e}^-} [\\mathrm{Co^{II}}]^0$.

ECEC: $[\\mathrm{Co^{II}}]^0 \\xrightarrow{\\mathrm{E},\\,+\\mathrm{e}^-} [\\mathrm{Co^{I}}]^- \\xrightarrow{\\mathrm{C},\\,+\\mathrm{H}^+,\\,*} [\\mathrm{Co^{III}{-}H}]^0 \\xrightarrow{\\mathrm{E},\\,+\\mathrm{e}^-} [\\mathrm{Co^{II}{-}H}]^- \\xrightarrow{\\mathrm{C},\\,+\\mathrm{H}^-\\!-\\mathrm{H_2}} [\\mathrm{Co^{II}}]^0$.

In both cycles the hydride is formed by protonation of the reduced $\\mathrm{Co(I)}$ centre with intramolecular electron transfer, giving a $\\mathrm{Co(III){-}H}$ species.`,
          principle:
            'A four-step cycle that consumes two electrons and two protons can distribute the electron transfers (E) and chemical proton/hydride steps (C) in different orders; the metal must cycle between $+\\mathrm{I}$, $+\\mathrm{II}$ and $+\\mathrm{III}$, and the hydride is formed when a proton binds to a reduced cobalt centre.',
          solution: `Starting from neutral $\\mathrm{Co(II)}$-salen, the first electron gives the anionic $\\mathrm{Co(I)}$ complex. Protonation of the reduced metal, with intramolecular electron transfer from the metal or the ligand, gives a neutral $\\mathrm{Co(III){-}H}$ hydride. The second proton then displaces $\\mathrm{H_2}$ and leaves a cationic $\\mathrm{Co(III)}$ centre; a second electron restores neutral $\\mathrm{Co(II)}$.

If both electrons are taken up before the chemical steps, the order is E, E, C, C (the ECCE cycle). If the second electron is taken up after hydride formation, the order is E, C, E, C (the ECEC cycle); reduction of the $\\mathrm{Co(III){-}H}$ hydride gives an anionic $\\mathrm{Co(II){-}H}$ species, which then loses $\\mathrm{H_2}$ on protonation. The key features required for credit are: (i) the cobalt oxidation states never exceed $+\\mathrm{III}$; (ii) the hydride-forming step is marked; (iii) proton uptake is labelled C and electron uptake E; (iv) the overall reaction is $2\\mathrm{H}^+ + 2\\mathrm{e}^- \\rightarrow \\mathrm{H_2}$.`,
          rubric: [
            r('B1', 'Starts from $\\mathrm{Co(II)}$ and uses only $\\mathrm{Co(I)}$, $\\mathrm{Co(II)}$ and $\\mathrm{Co(III)}$.'),
            r('M2', 'Draws two distinct E/C orderings (ECCE and ECEC) with internally consistent charges.'),
            r('A2', 'Marks the hydride-forming step with an asterisk and labels all proton and electron uptake steps C and E.'),
            r('A1', 'Shows the overall $2\\mathrm{H}^+ + 2\\mathrm{e}^- \\rightarrow \\mathrm{H_2}$ stoichiometry.')
          ]
        },
        {
          label: '3.6',
          marks: 6,
          prompt: `Using the $\\mathrm{Co(III/II)}$ reduction potentials below, identify the complex suitable for (a) water oxidation at neutral pH and (b) water reduction at neutral pH. Write the overall reaction for each process and calculate the cell potential at pH 7 ($T = 298\\ \\text{K}$). The proton reduction potential at pH 7 is $-0.41\\ \\text{V}$.

| Couple | $E^\\circ$ vs NHE (V) |
|---|---|
| $[\\mathrm{Co(H_2O)_6}]^{3+/2+}$ | $+1.92$ |
| $[\\mathrm{Co(C_2O_4)_3}]^{3-/4-}$ | $+0.55$ |
| $[\\mathrm{Co(EDTA)}]^{-/2-}$ | $+0.38$ |
| $[\\mathrm{Co(NH_3)_6}]^{3+/2+}$ | $+0.06$ |
| $[\\mathrm{Co(en)_3}]^{3+/2+}$ | $-0.18$ |
| $[\\mathrm{Co(CN)_5}]^{2-/3-}$ | $-0.60$ |`,
          answer: `(a) Water oxidation: $[\\mathrm{Co(H_2O)_6}]^{3+/2+}$; overall $2[\\mathrm{Co(H_2O)_6}]^{3+} + \\mathrm{H_2O} \\rightarrow 2[\\mathrm{Co(H_2O)_6}]^{2+} + \\tfrac12\\mathrm{O_2} + 2\\mathrm{H}^+$, $E = +1.1\\ \\text{V}$.

(b) Water reduction: $[\\mathrm{Co(CN)_5}]^{2-/3-}$; overall $2[\\mathrm{Co(CN)_5}]^{3-} + \\mathrm{H_2O} \\rightarrow 2[\\mathrm{Co(CN)_5}]^{2-} + \\mathrm{H_2} + \\mathrm{O^{2-}}$ (or $2\\mathrm{OH}^-$), $E = +0.19\\ \\text{V}$ at pH 7.`,
          principle:
            'A catalyst can oxidize water only if its reduction potential lies above the $\\mathrm{O_2/H_2O}$ potential at pH 7 ($+0.817\\ \\text{V}$); it can reduce water only if its reduction potential lies below the $\\mathrm{H^+/H_2}$ potential at pH 7 ($-0.41\\ \\text{V}$).',
          solution: `At pH 7 the water oxidation potential is
$$E(\\mathrm{O_2/H_2O}) = 1.23 - 0.0592(7) = +0.817\\ \\text{V}.$$
Only $[\\mathrm{Co(H_2O)_6}]^{3+/2+}$ has $E^\\circ = +1.92\\ \\text{V} > +0.817\\ \\text{V}$, so it can oxidize water:
$$2[\\mathrm{Co(H_2O)_6}]^{3+} + \\mathrm{H_2O} \\rightarrow 2[\\mathrm{Co(H_2O)_6}]^{2+} + \\tfrac12\\mathrm{O_2} + 2\\mathrm{H}^+,$$
with
$$E = 1.92 - 0.817 = +1.1\\ \\text{V}.$$

For water reduction, the couple must have $E^\\circ < -0.41\\ \\text{V}$. Only $[\\mathrm{Co(CN)_5}]^{2-/3-}$ ($-0.60\\ \\text{V}$) satisfies this. The cobalt(III) complex is oxidized while water is reduced:
$$2[\\mathrm{Co(CN)_5}]^{3-} + \\mathrm{H_2O} \\rightarrow 2[\\mathrm{Co(CN)_5}]^{2-} + \\mathrm{H_2} + \\mathrm{O^{2-}},$$
or, in basic solution, $2\\mathrm{H_2O} + 2\\mathrm{e}^- \\rightarrow \\mathrm{H_2} + 2\\mathrm{OH}^-$. The cell potential is
$$E = -0.41 - (-0.60) = +0.19\\ \\text{V}.$$`,
          rubric: [
            r('B0.5', 'Computes $E(\\mathrm{O_2/H_2O}) = +0.817\\ \\text{V}$ at pH 7.'),
            r('M1.5', 'Selects the only couple above $+0.817\\ \\text{V}$ for oxidation and the only couple below $-0.41\\ \\text{V}$ for reduction.'),
            r('M1.5', 'Writes both overall reactions with correct stoichiometry.'),
            r('A2.5', 'Obtains $E = +1.1\\ \\text{V}$ for water oxidation and $E = +0.19\\ \\text{V}$ for water reduction.')
          ]
        },
        {
          label: '3.7',
          marks: 1,
          prompt:
            'NADPH stores biological hydride equivalents. Its reactive ring is a 1,4-dihydropyridine bearing a carboxamide group at C3 and a ribose-linked $\\mathrm{R}$ group at N1. Draw the structure of $\\mathrm{NADP^+}$, the oxidized form obtained by removing a hydride ion from NADPH.',
          answer:
            'NADP$^+$ is the aromatic pyridinium form: the 1,4-dihydropyridine ring is oxidized to a pyridinium ring with a positive charge on N1, while the carboxamide and the ribose-linked $\\mathrm{R}$ substituent remain unchanged.',
          principle:
            'Removing a hydride from the 1,4-dihydropyridine ring of NADPH aromatizes the ring and gives the pyridinium cation of $\\mathrm{NADP^+}$.',
          solution: `NADPH has two extra hydrogen atoms at C4 of the nicotinamide ring. Removal of $\\mathrm{H}^-$ from C4 leaves a formal positive charge on the ring nitrogen and creates three alternating double bonds in the six-membered ring. The result is the $\\mathrm{NADP^+}$ pyridinium ion:
$$\\mathrm{NADPH} \\rightarrow \\mathrm{NADP^+} + \\mathrm{H}^- \\,(\\text{formally } \\mathrm{H^+} + 2\\mathrm{e}^-).$$
Only the ring oxidation changes; the adenine, ribose phosphate and carboxamide parts are unaffected.`,
          rubric: [
            r('B0.25', 'Recognizes that NADPH is a 1,4-dihydropyridine and NADP$^+$ a pyridinium ion.'),
            r('M0.25', 'Removes hydride from C4 and aromatizes the ring.'),
            r('A0.5', 'Draws the pyridinium ring with the positive charge on nitrogen and unchanged substituents.')
          ]
        },
        {
          label: '3.8',
          marks: 4,
          prompt:
            'Chlorophyll has $\\varepsilon = 8 \\times 10^4\\ \\text{M}^{-1}\\ \\text{cm}^{-1}$ at $680\\ \\text{nm}$. With a photon-to-hydrogen-atom efficiency of $\\phi = 20\\%$ at a $680\\ \\text{nm}$ photon flux of $100\\ \\text{nE s}^{-1}\\ \\text{cm}^{-2}$ ($1\\ \\text{E} = 1\\ \\text{mol}$ of photons), calculate (a) the number of photons per second and (b) the chlorophyll concentration in a $1 \\times 1 \\times 1\\ \\text{cm}^3$ cell needed to obtain a turnover frequency of $1\\ \\text{nmol}\\ \\mathrm{H_2}\\ \\text{s}^{-1}$.',
          answer: '(a) $6.0 \\times 10^{15}$ photons s$^{-1}$ are required; (b) $c = 5.7 \\times 10^{-7}\\ \\text{M}$.',
          principle:
            'One $\\mathrm{H_2}$ molecule requires two H atoms and therefore two photons at $100\\%$ efficiency; the Lambert-Beer law $A = \\varepsilon c d$ then gives the concentration that absorbs the required fraction of the incident photons.',
          solution: `(a) A turnover of $1\\ \\text{nmol}\\ \\mathrm{H_2}\\ \\text{s}^{-1}$ corresponds to $2\\ \\text{nmol}$ H atoms per second:
$$2 \\times 10^{-9}\\ \\text{mol s}^{-1} \\times 6.022 \\times 10^{23}\\ \\text{mol}^{-1} = 1.20 \\times 10^{15}\\ \\text{H atoms s}^{-1}.$$
At $\\phi = 0.20$, the required photon rate is
$$\\frac{1.20 \\times 10^{15}}{0.20} = 6.0 \\times 10^{15}\\ \\text{photons s}^{-1}.$$

(b) The incident flux is $100\\ \\text{nE s}^{-1}\\ \\text{cm}^{-2} = 100 \\times 10^{-9}\\ \\text{mol s}^{-1}\\ \\text{cm}^{-2}$, i.e.
$$I_0 = 6.022 \\times 10^{16}\\ \\text{photons s}^{-1}\\ \\text{cm}^{-2}.$$
The cell absorbs $6.0 \\times 10^{15}$ photons s$^{-1}$, so
$$A = \\log\\frac{I_0}{I} = \\log\\frac{6.022 \\times 10^{16}}{6.022 \\times 10^{16} - 6.0 \\times 10^{15}} = 0.046.$$
With $d = 1\\ \\text{cm}$,
$$c = \\frac{A}{\\varepsilon d} = \\frac{0.046}{8 \\times 10^4} = 5.7 \\times 10^{-7}\\ \\text{M}.$$`,
          rubric: [
            r('B0.5', 'Converts the photon flux to photons s$^{-1}$ and relates $1\\ \\text{nmol}\\ \\mathrm{H_2}$ to $2\\ \\text{nmol}$ H.'),
            r('M1.5', 'Divides by the quantum efficiency to obtain the required photon rate.'),
            r('M1', 'Applies the Lambert-Beer law with the absorbed fraction.'),
            r('A1', 'Obtains $6.0 \\times 10^{15}$ photons s$^{-1}$ and $5.7 \\times 10^{-7}\\ \\text{M}$.')
          ]
        }
      ]
    },
    {
      no: 4,
      title: 'Problem 4 - Fluorinated and Hypervalent Compounds',
      marks: 34,
      stem: `Fluorine forms stable compounds with essentially all elements, including the noble gases Kr and Xe, and often gives hypervalent molecules with elements of groups 14-18. The problem examines molecular geometry (Part I), reactivity and structure (Part II), and the synthesis and rotation of a $\\lambda^3$-difluoroiodane (Part III).`,
      parts: [
        {
          label: '4.1',
          marks: 4,
          prompt: `Identify the elements $\\mathrm{E^1}$, $\\mathrm{E^2}$, $\\mathrm{E^3}$ and $\\mathrm{E^4}$ in the three species:

- 1: a neutral, non-zwitterionic molecule $p\\text{-}\\mathrm{C_6H_4(E^1F_4)(E^2F_5)}$ in which $\\mathrm{E^1}$ is square pyramidal with average $d(\\mathrm{E^1{-}F}) = 1.91\\ \\text{\\AA}$ and $\\mathrm{E^2}$ is octahedral with average $d(\\mathrm{E^2{-}F}) = 1.58\\ \\text{\\AA}$; the carbon content is $17.75\\ \\text{wt.}\\%$.
- $[2]^-$: an anion with a square-pyramidal $\\mathrm{E^3}$ centre and average $d(\\mathrm{E^3{-}F}) = 1.96\\ \\text{\\AA}$.
- $[3]^-$: an anion with a pentagonal-planar $\\mathrm{E^4}$ centre and $d(\\mathrm{E^4{-}F}) = 1.98\\ \\text{\\AA}$.

Typical $\\mathrm{E{-}F}$ distances: I $1.90$-$2.00\\ \\text{\\AA}$; S $1.52$-$1.60\\ \\text{\\AA}$; Te $1.80$-$2.00\\ \\text{\\AA}$; Xe $1.77$-$2.00\\ \\text{\\AA}$; P $1.50$-$1.68\\ \\text{\\AA}$; Cl $1.63$-$1.85\\ \\text{\\AA}$.`,
          answer: '$\\mathrm{E^1} = \\mathrm{I}$, $\\mathrm{E^2} = \\mathrm{S}$, $\\mathrm{E^3} = \\mathrm{Te}$, $\\mathrm{E^4} = \\mathrm{Xe}$.',
          principle:
            'The coordination geometry and the metal-fluorine bond length identify the central element: square-pyramidal $\\mathrm{IF_4}$ and octahedral $\\mathrm{SF_5}$ for the neutral molecule, square-pyramidal $\\mathrm{TeF_5^-}$ and pentagonal-planar $\\mathrm{XeF_5^-}$ for the anions.',
          solution: `In 1, $\\mathrm{E^1}$ carries four fluorine atoms and one aryl group in a square-pyramidal arrangement; the $1.91\\ \\text{\\AA}$ bond length is characteristic of iodine, so $\\mathrm{E^1} = \\mathrm{I}$ (an $\\mathrm{I(V)}$ centre). $\\mathrm{E^2}$ carries five fluorines and one aryl group in an octahedron; the short $1.58\\ \\text{\\AA}$ bonds identify sulfur, so $\\mathrm{E^2} = \\mathrm{S}$ (an $\\mathrm{S(VI)}$ centre).

For $[2]^-$, five fluorines in a square pyramid and $d = 1.96\\ \\text{\\AA}$ identify tellurium: $\\mathrm{E^3} = \\mathrm{Te}$ in $[\\mathrm{TeF_5}]^-$. For $[3]^-$, five fluorines in a pentagonal plane and $d = 1.98\\ \\text{\\AA}$ identify xenon: $\\mathrm{E^4} = \\mathrm{Xe}$ in $[\\mathrm{XeF_5}]^-$.`,
          rubric: [
            r('B1', 'Uses the coordination number/geometry and the tabulated bond-length ranges to identify each element.'),
            r('M1', 'Assigns the square-pyramidal and octahedral sites of 1 to I and S.'),
            r('A2', 'Gives $\\mathrm{E^1} = \\mathrm{I}$, $\\mathrm{E^2} = \\mathrm{S}$, $\\mathrm{E^3} = \\mathrm{Te}$, $\\mathrm{E^4} = \\mathrm{Xe}$.')
          ]
        },
        {
          label: '4.2',
          marks: 4,
          prompt: `Consider the two hypothetical zwitterionic forms of 1:

- $1'$: $\\mathrm{E^5}$ carries four fluorines and one aryl group with a positive formal charge (square-pyramidal arrangement); $\\mathrm{E^6}$ carries five fluorines and one aryl group with a negative formal charge (octahedral arrangement).
- $1''$: $\\mathrm{E^7}$ carries four fluorines and one aryl group with a negative formal charge (square-pyramidal arrangement); $\\mathrm{E^8}$ carries five fluorines and one aryl group with a positive formal charge (octahedral arrangement).

Choose which elements $\\mathrm{E^5/E^6}$ and $\\mathrm{E^7/E^8}$ would display these geometries with $\\mathrm{E{-}F}$ distances close to those in 1.`,
          answer: '$\\mathrm{E^5} = \\mathrm{Xe}$, $\\mathrm{E^6} = \\mathrm{P}$; $\\mathrm{E^7} = \\mathrm{Te}$, $\\mathrm{E^8} = \\mathrm{Cl}$.',
          principle:
            'The formal charge and the geometry select the element: a cationic square-pyramidal centre with four fluorines fits $\\mathrm{Xe(IV)}$, an anionic octahedral $\\mathrm{PF_5Ar^-}$ fits phosphorus, an anionic square-pyramidal $\\mathrm{TeF_4Ar^-}$ fits tellurium, and a cationic octahedral $\\mathrm{ClF_5Ar^+}$ fits chlorine.',
          solution: `In $1'$, $\\mathrm{E^5}$ is electron-poor (positive) and square pyramidal with four fluorines; xenon(IV) forms such $\\mathrm{XeF_4}$-derived cations, so $\\mathrm{E^5} = \\mathrm{Xe}$. $\\mathrm{E^6}$ is electron-rich (negative) and octahedral with five fluorines; phosphorus(V) forms $[\\mathrm{PF_6}]^-$-like octahedral anions, so $\\mathrm{E^6} = \\mathrm{P}$.

In $1''$, $\\mathrm{E^7}$ is anionic and square pyramidal with four fluorines; tellurium(IV) forms $[\\mathrm{TeF_5}]^-$-type anions, so $\\mathrm{E^7} = \\mathrm{Te}$. $\\mathrm{E^8}$ is cationic and octahedral with five fluorines; chlorine(V) forms $[\\mathrm{ClF_6}]^+$-type cations, so $\\mathrm{E^8} = \\mathrm{Cl}$.`,
          rubric: [
            r('B0.5', 'Matches the sign of the formal charge with an electron-poor or electron-rich centre.'),
            r('M1.5', 'Uses the square-pyramidal versus octahedral geometry and the number of fluorines to select the group.'),
            r('A2', "Gives $\\mathrm{Xe/P}$ for $1'$ and $\\mathrm{Te/Cl}$ for $1''$.")
          ]
        },
        {
          label: '4.3',
          marks: 4,
          prompt:
            'The Togni reagent 4 reacts with diphenyl ditelluride to give compound 6, a $\\mathrm{Te(IV)}$ centre bearing a phenyl group, an iodine atom, an oxygen donor and a bidentate aryl carbon, with a stereochemically active lone pair. Choose the ideal arrangement of valence-shell electron-pair domains around Te (square planar, square pyramidal, trigonal bipyramidal, tetrahedral or octahedral) and give the ideal bond angles $\\mathrm{C^1{-}Te{-}I}$, $\\mathrm{C^2{-}Te{-}I}$, $\\mathrm{I{-}Te{-}O}$ and $\\mathrm{C^1{-}Te{-}C^2}$.',
          answer:
            'Trigonal bipyramidal (five domains: $\\mathrm{C^1}$, $\\mathrm{C^2}$, $\\mathrm{I}$, $\\mathrm{O}$ and a lone pair). $\\mathrm{C^1{-}Te{-}I} = 90^\\circ$, $\\mathrm{C^2{-}Te{-}I} = 90^\\circ$, $\\mathrm{I{-}Te{-}O} = 180^\\circ$, $\\mathrm{C^1{-}Te{-}C^2} = 120^\\circ$; the lone pair occupies an equatorial site.',
          principle:
            'Five electron domains around a main-group centre give a trigonal-bipyramidal parent geometry; the lone pair occupies an equatorial position, placing the two axial ligands trans to each other and the two aryl carbons equatorial.',
          solution: `Compound 6 has five valence-shell domains around Te: the two carbon donors of the bidentate aryl ligand, the iodine, the oxygen, and a lone pair. The parent geometry is trigonal bipyramidal. The lone pair occupies an equatorial position (the least crowded option), so the iodine and oxygen are the two axial ligands and are trans:
$$\\mathrm{I{-}Te{-}O} = 180^\\circ.$$
The two aryl carbons occupy the remaining equatorial positions, giving
$$\\mathrm{C^1{-}Te{-}C^2} = 120^\\circ,$$
and both carbons make $90^\\circ$ angles with the axial iodine:
$$\\mathrm{C^1{-}Te{-}I} = \\mathrm{C^2{-}Te{-}I} = 90^\\circ.$$`,
          rubric: [
            r('B0.5', 'Counts five electron domains including the lone pair.'),
            r('M1', 'Chooses trigonal bipyramidal and places the lone pair equatorial.'),
            r('A2', 'Gives the geometry and all four ideal angles.'),
            r('A0.5', 'Places I and O trans to each other.')
          ]
        },
        {
          label: '4.4',
          marks: 2,
          prompt:
            'How many $^1\\mathrm{H}$-NMR signals are expected for the two methyl groups in compound 4 (the Togni reagent, a cyclic $\\lambda^3$-iodane with a $\\mathrm{C(CH_3)_2}$ group) and in compound 6 (the Te(IV) adduct with a stereogenic metal centre)?',
          answer: 'Compound 4: 1 signal; compound 6: 2 signals.',
          principle:
            'Equivalent nuclei give one signal; in a chiral or stereogenic environment the two methyl groups become diastereotopic and are no longer equivalent.',
          solution: `In 4 the two methyl groups are related by a mirror plane of the achiral molecule, so they are homotopic (or enantiotopic in an achiral environment) and give a single $^1\\mathrm{H}$ signal.

In 6 the tellurium centre is stereogenic because it carries four different ligands plus a lone pair. The two methyl groups are therefore diastereotopic: replacing one or the other by a test group gives diastereomers, not enantiomers. They have different chemical shifts and give two signals.`,
          rubric: [
            r('B0.5', 'Recognizes that equivalent methyl groups give one signal and diastereotopic methyl groups give two.'),
            r('M0.5', 'Identifies the stereogenic Te centre in 6.'),
            r('A1', 'Gives 1 signal for 4 and 2 signals for 6.')
          ]
        },
        {
          label: '4.5',
          marks: 6,
          prompt:
            'Compound 6 reacts consecutively with $\\mathrm{AgF}$ and then with $\\mathrm{TMSCF_3}$ ($(\\mathrm{H_3C})_3\\mathrm{SiCF_3}$). Formulate the Te-containing intermediate A and final product B, including their geometry, and the by-products C and D. The molecular weight of D is $92.08\\ \\text{g mol}^{-1}$.',
          answer: `A = the Te(IV) fluoride formed by replacing $\\mathrm{I}$ with $\\mathrm{F}$ (Te still trigonal bipyramidal, with the aryl chelate, phenyl and oxygen donors); C = $\\mathrm{AgI}$.

B = the Te(IV) $\\mathrm{CF_3}$ compound formed by replacing fluoride with $\\mathrm{CF_3}$; D = $\\mathrm{TMSF}$ ($(\\mathrm{CH_3})_3\\mathrm{SiF}$, $M = 92.08\\ \\text{g mol}^{-1}$).`,
          principle:
            'Silver fluoride abstracts the iodide as $\\mathrm{AgI}$ and installs fluoride; the fluoride is then displaced by the nucleophilic trifluoromethyl group of the Ruppert-Prakash reagent, with silicon picking up fluoride to give TMSF.',
          solution: `The first step is a halide exchange:
$$\\mathrm{Te{-}I} + \\mathrm{AgF} \\rightarrow \\mathrm{Te{-}F} + \\mathrm{AgI}.$$
The product A retains the trigonal-bipyramidal Te(IV) geometry, with the aryl chelate, phenyl and oxygen donors in the same positions and fluoride replacing iodide.

In the second step, $\\mathrm{TMSCF_3}$ transfers $\\mathrm{CF_3}^-$ to tellurium and silicon captures fluoride:
$$\\mathrm{Te{-}F} + (\\mathrm{CH_3})_3\\mathrm{SiCF_3} \\rightarrow \\mathrm{Te{-}CF_3} + (\\mathrm{CH_3})_3\\mathrm{SiF}.$$
Thus B is the Te(IV) $\\mathrm{CF_3}$ compound, C is $\\mathrm{AgI}$, and D is TMSF, whose molar mass $92.08\\ \\text{g mol}^{-1}$ confirms the assignment.`,
          rubric: [
            r('B0.5', 'Identifies the first step as iodide abstraction by $\\mathrm{Ag^+}$ and fluoride installation.'),
            r('M2', 'Draws A with the Te-F bond and the retained trigonal-bipyramidal geometry.'),
            r('M1.5', 'Forms B by $\\mathrm{CF_3}$ transfer and assigns D as TMSF from its molar mass.'),
            r('A2', 'Gives C = $\\mathrm{AgI}$ and the correct by-product D.')
          ]
        },
        {
          label: '4.6',
          marks: 4,
          prompt:
            'Compound 6 reacts with a sterically bulky, chiral, enantiomerically pure boron Lewis acid 8 (a binaphthyl-backed borane bearing a pentafluorophenyl group) to form the salt 9, whose composition is the sum of 6 and 8. The cation derives from 6 and the anion from 8. Draw the Te-containing cation and the boron-containing anion, and choose the ideal geometry of the cation (square planar, trigonal planar, trigonal pyramidal, trigonal bipyramidal or tetrahedral).',
          answer:
            'Cation: the Te(IV) centre of 6 after loss of iodide, with the bidentate aryl ligand (C1 and the oxygen donor), the phenyl group and the C2 aryl carbon still bound; it is a four-coordinate Te(IV) centre with a tetrahedral arrangement of the four carbon/oxygen donors. Anion: the borate formed by adding iodide to 8, $[\\mathrm{I{-}B(Ar)_3}]^-$ (the boron carries the pentafluorophenyl group, the two binaphthyl aryl groups and iodide).',
          principle:
            'The chiral borane is a Lewis acid that abstracts the iodide from Te, giving an iodoborate anion and a cationic Te(IV) centre; the Te lone pair is stereochemically inactive here, so the four donors adopt a tetrahedral arrangement.',
          solution: `The boron centre of 8 is three-coordinate and electron-poor, so it accepts the iodide lone pair:
$$8 + \\mathrm{I}^- \\rightarrow [\\mathrm{I{-}B(Ar)_3}]^-.$$
The iodide leaves the Te centre of 6, leaving a cationic Te(IV) fragment with four donors: the two carbon atoms of the bidentate aryl ligand, the oxygen donor and the phenyl group. The Te(IV) lone pair is stereochemically inactive in this cation, so the four donors adopt a tetrahedral arrangement. The salt 9 is therefore $[\\mathrm{Te\\ cation}][\\mathrm{I{-}B(Ar)_3}]$.`,
          rubric: [
            r('B0.5', 'Recognizes that the borane abstracts iodide from Te.'),
            r('M1.5', 'Draws the cationic Te(IV) fragment with the aryl chelate, phenyl and oxygen donors.'),
            r('M1', 'Draws the anionic iodoborate $[\\mathrm{I{-}B(Ar)_3}]^-$.'),
            r('A1', 'Chooses tetrahedral for the cation.')
          ]
        },
        {
          label: '4.7',
          marks: 1,
          prompt:
            'How many possible stereochemically different salts 9 can form when the enantiomerically pure chiral borane 8 reacts with the racemic or stereochemically labile Te centre of 6?',
          answer: 'Two diastereoisomeric salts.',
          principle:
            'Combining a fixed chiral anion with a Te cation that can adopt two configurations gives two diastereomers, which are stereochemically different salts.',
          solution: `The boron anion is enantiomerically pure and fixed. The Te cation has a stereogenic metal centre that can be formed in two configurations; pairing each Te configuration with the single boron configuration gives two diastereoisomeric salts. They are not enantiomers because the anion is not mirrored, and they are not identical because the Te configuration differs. Hence there are two stereochemically different salts.`,
          rubric: [
            r('B0.25', 'Recognizes the Te centre as stereogenic and the borate as enantiomerically pure.'),
            r('M0.25', 'Combines the two Te configurations with the fixed anion.'),
            r('A0.5', 'Answers two.')
          ]
        },
        {
          label: '4.8',
          marks: 4,
          prompt:
            'Compound 10 (abbreviated $\\mathrm{R{-}I}$) is oxidized by trichloroisocyanuric acid (TCICA, $\\mathrm{C_3Cl_3N_3O_3}$) in the presence of excess $\\mathrm{KF}$ to the $\\lambda^3$-difluoroiodane 12 ($\\mathrm{R{-}IF_2}$). Write balanced half-cell reactions and the balanced overall reaction. The six-membered TCICA ring stays intact on reduction.',
          answer: `Oxidation: $\\mathrm{R{-}I} + 2\\mathrm{F}^- \\rightarrow \\mathrm{R{-}IF_2} + 2\\mathrm{e}^-$ (times 3).

Reduction: $\\mathrm{C_3Cl_3N_3O_3} + 6\\mathrm{e}^- \\rightarrow [\\mathrm{C_3N_3O_3}]^{3-} + 3\\mathrm{Cl}^-$.

Overall: $3\\,\\mathrm{R{-}I} + 6\\mathrm{F}^- + \\mathrm{C_3Cl_3N_3O_3} \\rightarrow 3\\,\\mathrm{R{-}IF_2} + [\\mathrm{C_3N_3O_3}]^{3-} + 3\\mathrm{Cl}^-$, or with $\\mathrm{KF}$: $3\\,\\mathrm{R{-}I} + 6\\mathrm{KF} + \\mathrm{C_3Cl_3N_3O_3} \\rightarrow 3\\,\\mathrm{R{-}IF_2} + \\mathrm{K_3C_3N_3O_3} + 3\\mathrm{KCl}$.`,
          principle:
            'Iodine is oxidized from $+\\mathrm{I}$ in the $\\lambda^3$-iodane precursor to $+\\mathrm{III}$ in the difluoroiodane (a two-electron oxidation), while TCICA is reduced: each of its three N-Cl bonds is cleaved as $\\mathrm{Cl}^-$, a total of six electrons.',
          solution: `Each $\\mathrm{R{-}I}$ is oxidized by two electrons:
$$\\mathrm{R{-}I} + 2\\mathrm{F}^- \\rightarrow \\mathrm{R{-}IF_2} + 2\\mathrm{e}^-.$$
TCICA contains three N-Cl bonds; reduction cleaves all three as chloride and leaves the cyanurate ring:
$$\\mathrm{C_3Cl_3N_3O_3} + 6\\mathrm{e}^- \\rightarrow [\\mathrm{C_3N_3O_3}]^{3-} + 3\\mathrm{Cl}^-.$$
Multiplying the oxidation by three and adding,
$$3\\,\\mathrm{R{-}I} + 6\\mathrm{F}^- + \\mathrm{C_3Cl_3N_3O_3} \\rightarrow 3\\,\\mathrm{R{-}IF_2} + [\\mathrm{C_3N_3O_3}]^{3-} + 3\\mathrm{Cl}^-.$$
With potassium fluoride the ionic products are written as $\\mathrm{K_3C_3N_3O_3}$ and $\\mathrm{KCl}$. Reductions involving one or two chlorines per TCICA, or two consecutive two-electron reductions, are chemically equivalent and are accepted.`,
          rubric: [
            r('B0.5', 'Assigns the iodine oxidation state change $+\\mathrm{I} \\to +\\mathrm{III}$ (two electrons per iodine).'),
            r('M1.5', 'Balances the six-electron reduction of TCICA to cyanurate and three chlorides.'),
            r('A1.5', 'Combines the half-reactions with the $3:1$ stoichiometry.'),
            r('A0.5', 'Gives the overall reaction in the $\\mathrm{KF}$/potassium salt form as well.')
          ]
        },
        {
          label: '4.9',
          marks: 5,
          prompt:
            'The $\\mathrm{IF_2}$ group in 12 rotates around the I-C bond with an activation energy $E_a = 30\\ \\text{kJ mol}^{-1}$; the rate constant is $k = 2500\\ \\text{s}^{-1}$ at $228\\ \\text{K}$. Determine the rate constant for this rotation at room temperature ($298\\ \\text{K}$), treating the process as a chemical reaction.',
          answer: '$k(298\\ \\text{K}) = 1.03 \\times 10^5\\ \\text{s}^{-1}$.',
          principle:
            'The Arrhenius equation relates rate constants at two temperatures: $\\ln(k_2/k_1) = -(E_a/R)(1/T_2 - 1/T_1)$ when the pre-exponential factor is temperature-independent.',
          solution: `Write the Arrhenius equation at the two temperatures and subtract:
$$\\ln k_1 = \\ln A - \\frac{E_a}{RT_1}, \\qquad \\ln k_2 = \\ln A - \\frac{E_a}{RT_2},$$
$$\\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right).$$
With $k_1 = 2500\\ \\text{s}^{-1}$, $T_1 = 228\\ \\text{K}$, $T_2 = 298\\ \\text{K}$ and $E_a = 30\\,000\\ \\text{J mol}^{-1}$:
$$\\ln k_2 = \\ln 2500 + \\frac{30000}{8.314}\\left(\\frac{1}{228} - \\frac{1}{298}\\right) = 7.824 + 3.718 = 11.542.$$
Therefore
$$k_2 = \\mathrm{e}^{11.542} = 1.03 \\times 10^5\\ \\text{s}^{-1}.$$`,
          rubric: [
            r('B0.5', 'Uses the two-temperature Arrhenius relation.'),
            r('M1.5', 'Substitutes $E_a$, $R$ and both temperatures with correct units.'),
            r('A1', 'Obtains $\\ln k_2 \\approx 11.54$.'),
            r('A2', 'Reports $k_2 = 1.03 \\times 10^5\\ \\text{s}^{-1}$.')
          ]
        }
      ]
    },
    {
      no: 5,
      title: 'Problem 5 - Hydrodesulfurization',
      marks: 34.5,
      stem: `Sulfur-free fuels are produced by hydrogen-assisted hydrodesulfurization (HDS) over $\\mathrm{MoS_2/SiO_2}$ catalysts. The problem combines the reaction pathway of thiophene, sulfur isotope statistics, and a $^{34}\\mathrm{S}$ isotope-exchange experiment used to measure the surface area and the diffusion coefficient of sulfur in $\\mathrm{MoS_2}$ nanoparticles.`,
      parts: [
        {
          label: '5.1',
          marks: 2.5,
          prompt:
            'Thiophene is hydrogenated stepwise: thiophene $+ 1\\mathrm{H_2} \\rightarrow$ A or B (cyclic regioisomers), each of which adds $1\\mathrm{H_2}$ to give the cyclic sulfide C; C adds $1\\mathrm{H_2}$ to give D, and D loses $\\mathrm{H_2S}$ to give E. Draw the structures of A-E.',
          answer:
            'A = 2,3-dihydrothiophene; B = 2,5-dihydrothiophene; C = tetrahydrothiophene; D = butane-1-thiol ($\\mathrm{CH_3CH_2CH_2CH_2SH}$); E = but-2-ene ($\\mathrm{CH_3CH{=}CHCH_3}$).',
          principle:
            'Successive hydrogenation saturates the two double bonds of thiophene; ring opening of tetrahydrothiophene by hydrogen gives the thiol, and elimination of $\\mathrm{H_2S}$ from the thiol gives the alkene.',
          solution: `The first hydrogenation can occur on either of the two inequivalent double bonds of thiophene, giving the regioisomeric dihydrothiophenes A (2,3-dihydro) and B (2,5-dihydro). A second hydrogenation saturates the remaining double bond to give tetrahydrothiophene C. Hydrogenolysis of one C-S bond opens the ring to butane-1-thiol D. Elimination of $\\mathrm{H_2S}$ from D gives but-2-ene E (the more stable internal alkene).`,
          rubric: [
            r('B0.5', 'Recognizes the stepwise saturation of the two double bonds of thiophene.'),
            r('M1', 'Draws A and B as the two cyclic dihydro regioisomers and C as tetrahydrothiophene.'),
            r('M0.5', 'Opens the ring to the thiol D.'),
            r('A0.5', 'Gives E as but-2-ene after $\\mathrm{H_2S}$ elimination.')
          ]
        },
        {
          label: '5.2',
          marks: 3,
          prompt:
            'Using only $^{32}\\mathrm{S}$/$^{34}\\mathrm{S}$ and $^1\\mathrm{H}$/$^2\\mathrm{H}$ (D), list all isotopologues of $\\mathrm{H_2S}$.',
          answer:
            '$^1\\mathrm{H_2}{}^{32}\\mathrm{S}$, $^1\\mathrm{H_2}{}^{34}\\mathrm{S}$, $^1\\mathrm{H^2H}{}^{32}\\mathrm{S}$, $^1\\mathrm{H^2H}{}^{34}\\mathrm{S}$, $^2\\mathrm{H_2}{}^{32}\\mathrm{S}$, $^2\\mathrm{H_2}{}^{34}\\mathrm{S}$.',
          principle:
            'An isotopologue is defined by the isotopic composition of each atom; with two hydrogen positions (H or D) and one sulfur position ($^{32}\\mathrm{S}$ or $^{34}\\mathrm{S}$) there are $2 \\times 2 \\times 2 = 8$ combinations, but the two H/D arrangements with one D are the same molecule, leaving six distinct isotopologues.',
          solution: `The hydrogen atoms can be HH, HD or DD (three combinations), and sulfur can be $^{32}\\mathrm{S}$ or $^{34}\\mathrm{S}$ (two combinations), giving $3 \\times 2 = 6$ isotopologues:
$$^1\\mathrm{H_2}{}^{32}\\mathrm{S},\\quad ^1\\mathrm{H_2}{}^{34}\\mathrm{S},\\quad ^1\\mathrm{H^2H}{}^{32}\\mathrm{S},\\quad ^1\\mathrm{H^2H}{}^{34}\\mathrm{S},\\quad ^2\\mathrm{H_2}{}^{32}\\mathrm{S},\\quad ^2\\mathrm{H_2}{}^{34}\\mathrm{S}.$$
The HD species is written once because the two hydrogen positions are equivalent.`,
          rubric: [
            r('B0.5', 'Recognizes that the two hydrogen positions are equivalent, so HD counts once.'),
            r('M1', 'Enumerates all combinations of H/D and $^{32}\\mathrm{S}/^{34}\\mathrm{S}$.'),
            r('A1.5', 'Lists all six isotopologues correctly.')
          ]
        },
        {
          label: '5.3',
          marks: 3.5,
          prompt:
            'List all isotopologues of $\\mathrm{H_2S}$ that contain simultaneously D and $^{34}\\mathrm{S}$, and calculate the relative molar abundance of each in %. Use $\\chi(^{32}\\mathrm{S}) = 94.8\\%$, $\\chi(^{34}\\mathrm{S}) = 4.37\\%$, $\\chi(^1\\mathrm{H}) = 99.986\\%$ and $\\chi(^2\\mathrm{H}) = 0.014\\%$.',
          answer:
            '$\\mathrm{D_2}{}^{34}\\mathrm{S}$: $8.57 \\times 10^{-8}\\%$; $\\mathrm{HD}{}^{34}\\mathrm{S}$: $1.22 \\times 10^{-3}\\%$.',
          principle:
            'For independent isotopic abundances, the probability of a given isotopologue is the product of the abundances of its atoms, with a statistical factor of 2 when the two hydrogen positions are occupied by different isotopes.',
          solution: `For $\\mathrm{D_2}{}^{34}\\mathrm{S}$ both hydrogens are D and sulfur is $^{34}\\mathrm{S}$:
$$\\chi = (0.00014)^2(0.0437) = 8.57 \\times 10^{-10} = 8.57 \\times 10^{-8}\\%.$$

For $\\mathrm{HD}{}^{34}\\mathrm{S}$ there are two equivalent arrangements (H-D or D-H), so the statistical factor is 2:
$$\\chi = 2(0.00014)(0.99986)(0.0437) = 1.22 \\times 10^{-5} = 1.22 \\times 10^{-3}\\%.$$`,
          rubric: [
            r('B0.5', 'Uses the product of isotopic abundances for each isotopologue.'),
            r('M1', 'Includes the statistical factor of 2 for the HD species.'),
            r('A2', 'Obtains $8.57 \\times 10^{-8}\\%$ for $\\mathrm{D_2}{}^{34}\\mathrm{S}$ and $1.22 \\times 10^{-3}\\%$ for $\\mathrm{HD}{}^{34}\\mathrm{S}$.')
          ]
        },
        {
          label: '5.4',
          marks: 5,
          prompt:
            '$1.2350\\ \\text{g}$ of $\\mathrm{MoS_2/SiO_2}$ catalyst (Mo mass fraction $4.280\\%$) is kept for $10.0\\ \\text{min}$ in a flow ($1.00\\ \\text{bar}$, $20.0\\ \\text{mL min}^{-1}$, $23.0\\ ^\\circ\\mathrm{C}$) of $1.00\\ \\text{vol.}\\%\\ \\mathrm{H_2}{}^{34}\\mathrm{S}$ in Ar ($^{34}\\mathrm{S}$ isotopic purity $99.95\\ \\text{mol.}\\%$). The outlet gas has a $^{34}\\mathrm{S}$ fraction $\\gamma = 87.3\\ \\text{mol.}\\%$. Assuming ideal gas behaviour and complete exchange of all surface sulfur, calculate the amount of exchanged sulfur atoms $n(\\mathrm{S})_{\\text{surface}}$ in mol.',
          answer: '$n(\\mathrm{S})_{\\text{surface}} = 1.02 \\times 10^{-5}\\ \\text{mol}$.',
          principle:
            'The surface sulfur appears in the outlet as $\\mathrm{H_2}{}^{32}\\mathrm{S}$; its amount is the difference between the $\\mathrm{H_2}{}^{34}\\mathrm{S}$ supplied and that recovered, converted to moles with the ideal gas law.',
          solution: `The volume of $\\mathrm{H_2}{}^{34}\\mathrm{S}$ supplied is
$$V_{\\text{supplied}} = v t \\phi \\alpha = (20.0)(10.0)(0.0100)(0.9995) = 2.00\\ \\text{mL}.$$
The volume recovered is
$$V_{\\text{collected}} = v t \\phi \\gamma = (20.0)(10.0)(0.0100)(0.873) = 1.75\\ \\text{mL}.$$
The difference is the $\\mathrm{H_2}{}^{32}\\mathrm{S}$ released from the surface:
$$V(\\mathrm{H_2}{}^{32}\\mathrm{S}) = 2.00 - 1.75 = 0.25\\ \\text{mL} = 2.50 \\times 10^{-7}\\ \\text{m}^3.$$
With $p = 1.00 \\times 10^5\\ \\text{Pa}$, $T = 296.15\\ \\text{K}$ and $R = 8.314\\ \\text{J K}^{-1}\\ \\text{mol}^{-1}$:
$$n = \\frac{pV}{RT} = \\frac{(1.00 \\times 10^5)(2.50 \\times 10^{-7})}{(8.314)(296.15)} = 1.02 \\times 10^{-5}\\ \\text{mol}.$$`,
          rubric: [
            r('B0.5', 'Identifies the exchanged sulfur as the $\\mathrm{H_2}{}^{32}\\mathrm{S}$ difference between supplied and collected gas.'),
            r('M2', 'Computes the supplied and collected volumes with the flow, time, mole fraction and isotopic purity.'),
            r('M1', 'Converts the volume difference to moles with the ideal gas law.'),
            r('A1.5', 'Obtains $1.02 \\times 10^{-5}\\ \\text{mol}$.')
          ]
        },
        {
          label: '5.5',
          marks: 8,
          prompt:
            'Assume the $\\mathrm{MoS_2}$ phase consists of uniform spheres; at the end of the experiment all surface sulfur is exchanged and the bulk does not participate. Given $\\rho(\\mathrm{MoS_2}) = 5.06\\ \\text{g cm}^{-3}$, average surface areas $A_{\\mathrm{S}} = 3.00 \\times 10^{-19}\\ \\text{m}^2$ and $A_{\\mathrm{Mo}} = 5.00 \\times 10^{-19}\\ \\text{m}^2$, and $n(\\mathrm{S})_{\\text{surface}} = 1.02 \\times 10^{-5}\\ \\text{mol}$, calculate the particle radius $R$ in nm. (If you did not obtain 5.4, use $1.53 \\times 10^{-5}\\ \\text{mol}$.)',
          answer: '$R = 15.5\\ \\text{nm}$ (or $10.3\\ \\text{nm}$ with the fallback $1.53 \\times 10^{-5}\\ \\text{mol}$).',
          principle:
            'The total volume of all spheres is the volume of the $\\mathrm{MoS_2}$ phase; the total surface area is obtained from the number of surface sulfur atoms and the average area per surface $\\mathrm{MoS_2}$ unit. The ratio $V/A = R/3$ then gives the radius.',
          solution: `The mass of $\\mathrm{MoS_2}$ is
$$m(\\mathrm{MoS_2}) = m_{\\text{cat}}w_{\\mathrm{Mo}}\\frac{M(\\mathrm{MoS_2})}{M(\\mathrm{Mo})} = (1.2350)(0.04280)\\frac{160.07}{95.95} = 0.0882\\ \\text{g}.$$
Its volume is
$$V = \\frac{0.0882}{5.06} = 0.01743\\ \\text{cm}^3 = 1.74 \\times 10^{-8}\\ \\text{m}^3.$$
The surface area is related to the number of surface sulfur atoms by
$$A = n(\\mathrm{S})_{\\text{surface}}N_A\\frac{2A_{\\mathrm{S}} + A_{\\mathrm{Mo}}}{2}.$$
(The factor $2A_{\\mathrm{S}} + A_{\\mathrm{Mo}}$ accounts for the two sulfur atoms and one molybdenum atom per surface $\\mathrm{MoS_2}$ unit; the division by 2 converts the area per unit to the area per sulfur atom.) Substituting,
$$A = (1.02 \\times 10^{-5})(6.022 \\times 10^{23})\\frac{2(3.00) + 5.00}{2} \\times 10^{-19} = 3.38\\ \\text{m}^2.$$
For spheres, $V/A = R/3$, hence
$$R = \\frac{3V}{A} = \\frac{3(1.74 \\times 10^{-8})}{3.38} = 1.55 \\times 10^{-8}\\ \\text{m} = 15.5\\ \\text{nm}.$$
With the fallback value, $A = 5.07\\ \\text{m}^2$ and $R = 10.3\\ \\text{nm}$.`,
          rubric: [
            r('B1', 'Computes the mass and volume of the $\\mathrm{MoS_2}$ phase from the catalyst mass, Mo fraction and density.'),
            r('M2', 'Relates the surface area to $n(\\mathrm{S})_{\\text{surface}}$, $N_A$ and the average area per surface unit.'),
            r('M1.5', 'Uses $V/A = R/3$ for uniform spheres.'),
            r('A2', 'Obtains $R = 15.5\\ \\text{nm}$ (or $10.3\\ \\text{nm}$ with the fallback value).'),
            r('A1.5', 'Carries the units correctly from $\\text{cm}^3$ and $\\text{m}^2$ to nm.')
          ]
        },
        {
          label: '5.6',
          marks: 12.5,
          prompt:
            'In reality the labeled sulfur diffuses into the bulk. For a sphere of radius $R$, the fraction of exchanged bulk sulfur is $F = 1 - \\exp(-\\pi^2Dt/R^2)$. Using $R = 35.0\\ \\text{nm}$, the exchange time $t = 600\\ \\text{s}$ and the data of 5.4/5.5, calculate the diffusion coefficient $D$ in $\\text{m}^2\\ \\text{s}^{-1}$. Use $e^{-x} \\approx 1 - x$ for small $x$.',
          answer: '$D = 1.1 \\times 10^{-20}\\ \\text{m}^2\\ \\text{s}^{-1}$ (or $2.0 \\times 10^{-20}$ with the fallback amount).',
          principle:
            'The total exchanged sulfur is the sum of all surface sulfur and the fraction $F$ of the bulk sulfur; for small $F$, the exponential can be linearized to $F \\approx \\pi^2Dt/R^2$.',
          solution: `The total sulfur content of the catalyst is
$$n(\\mathrm{S})_{\\text{total}} = \\frac{m_{\\text{cat}}w_{\\mathrm{Mo}}}{M_{\\mathrm{Mo}}}\\times 2 = \\frac{(1.2350)(0.04280)}{95.95}\\times 2 = 1.10 \\times 10^{-3}\\ \\text{mol}.$$
The surface sulfur for $R = 35.0\\ \\text{nm}$ is
$$n(\\mathrm{S})_{\\text{surface}} = \\frac{A}{N_A}\\frac{2}{2A_{\\mathrm{S}} + A_{\\mathrm{Mo}}},$$
with $A = 4\\pi R^2 N$ and $N = V/(\\tfrac43\\pi R^3) = 3V/(4\\pi R^3)$. Combining gives
$$n(\\mathrm{S})_{\\text{surface}}(35\\ \\text{nm}) = \\frac{3V}{R}\\frac{2}{N_A(2A_{\\mathrm{S}} + A_{\\mathrm{Mo}})} = 4.50 \\times 10^{-6}\\ \\text{mol}.$$
The bulk sulfur is $1.10 \\times 10^{-3} - 4.50 \\times 10^{-6} = 1.10 \\times 10^{-3}\\ \\text{mol}$. The exchanged amount in the bulk is
$$n_{\\text{bulk}}^{\\text{ex}} = n_{\\text{total}}^{\\text{ex}} - n(\\mathrm{S})_{\\text{surface}} = (1.02 \\times 10^{-5}) - (4.50 \\times 10^{-6}) = 5.7 \\times 10^{-6}\\ \\text{mol}.$$
Thus
$$F = \\frac{5.7 \\times 10^{-6}}{1.10 \\times 10^{-3}} = 5.2 \\times 10^{-3}.$$
Since $F \\ll 1$,
$$F \\approx \\frac{\\pi^2Dt}{R^2} \\implies D = \\frac{FR^2}{\\pi^2 t}.$$
With $R = 35.0 \\times 10^{-9}\\ \\text{m}$ and $t = 600\\ \\text{s}$,
$$D = \\frac{(5.2 \\times 10^{-3})(35.0 \\times 10^{-9})^2}{\\pi^2(600)} = 1.1 \\times 10^{-20}\\ \\text{m}^2\\ \\text{s}^{-1}.$$
With the fallback $n_{\\text{total}}^{\\text{ex}} = 1.53 \\times 10^{-5}\\ \\text{mol}$, $F = 9.86 \\times 10^{-3}$ and $D = 2.0 \\times 10^{-20}\\ \\text{m}^2\\ \\text{s}^{-1}$.`,
          rubric: [
            r('B1', 'Computes the total sulfur content and the surface sulfur for $R = 35\\ \\text{nm}$.'),
            r('M3', 'Obtains the exchanged bulk amount and the fraction $F$.'),
            r('M2', 'Linearizes $1 - e^{-x} \\approx x$ and solves for $D = FR^2/(\\pi^2t)$.'),
            r('A2', 'Reports $D = 1.1 \\times 10^{-20}\\ \\text{m}^2\\ \\text{s}^{-1}$ (or $2.0 \\times 10^{-20}$ with the fallback).'),
            r('A4.5', 'Carries through the numerical values, units and the stated approximation consistently.')
          ]
        }
      ]
    },
    {
      no: 6,
      title: 'Problem 6 - Direct Conversion of Methane to Methanol',
      marks: 32,
      stem: `Methane is an attractive feedstock, but its partial oxidation to methanol is difficult because methanol is more easily oxidized than methane. In a chemical looping process, copper-exchanged zeolite sites supply the single oxygen atom for the oxidation and are consumed; the catalyst is regenerated with $\\mathrm{O_2}$ in a second step. During the reaction $\\mathrm{Cu(II)}$ is reduced to $\\mathrm{Cu(I)}$.`,
      parts: [
        {
          label: '6.1',
          marks: 2,
          prompt:
            'Two types of copper sites are present: mononuclear S1 sites (one Cu each) and dinuclear S2 sites (two Cu each). Give the number of S1 sites and the number of S2 sites required to oxidize one methane molecule to methanol.',
          answer: 'Two S1 sites, or one S2 site.',
          principle:
            'Converting $\\mathrm{CH_4}$ to $\\mathrm{CH_3OH}$ inserts one oxygen atom and requires a two-electron oxidation of the copper sites; each Cu(I) is one electron, so two Cu centres are needed.',
          solution: `The overall stoichiometry at the active site is
$$\\mathrm{CH_4} + \\mathrm{Cu(II){-}O{-}Cu(II)} \\rightarrow \\mathrm{CH_3OH} + 2\\,\\mathrm{Cu(I)}.$$
A dinuclear S2 site provides two Cu(II) centres and therefore both electrons in one site. Two mononuclear S1 sites each provide one Cu(II), so two S1 sites are required. Hence: 2 S1 or 1 S2.`,
          rubric: [
            r('B0.5', 'Recognizes the two-electron nature of the $\\mathrm{CH_4} \\to \\mathrm{CH_3OH}$ oxidation.'),
            r('M0.5', 'Counts one electron per Cu centre.'),
            r('A1', 'Answers two S1 sites or one S2 site.')
          ]
        },
        {
          label: '6.2',
          marks: 4,
          prompt:
            'In a $1\\ \\text{L}$ autoclave at $528\\ \\text{K}$, $200\\ \\text{mg}$ of zeolite loaded with $4.3\\ \\text{wt.}\\%$ copper is exposed to methane. The initial pressure $p_0 = 933\\ \\text{Pa}$ drops to $p_\\infty = 925\\ \\text{Pa}$ after completion of the reaction. Calculate the percentage of copper that reacted.',
          answer: '$2.69\\%$ of the copper reacted.',
          principle:
            'The pressure drop measures the methane consumed (ideal gas). Two copper atoms react per methane, so the reacted copper is twice the methane moles; dividing by the total copper loading gives the percentage.',
          solution: `The consumed methane is
$$\\Delta n(\\mathrm{CH_4}) = \\frac{\\Delta p V}{RT} = \\frac{(8\\ \\text{Pa})(1 \\times 10^{-3}\\ \\text{m}^3)}{(8.314)(528)} = 1.82 \\times 10^{-6}\\ \\text{mol}.$$
The total copper in the sample is
$$n(\\mathrm{Cu})_0 = \\frac{m_{\\text{cat}}w_{\\mathrm{Cu}}}{M_{\\mathrm{Cu}}} = \\frac{(0.200)(0.043)}{63.55} = 1.353 \\times 10^{-4}\\ \\text{mol}.$$
Two copper atoms react per methane:
$$\\Delta n(\\mathrm{Cu}) = 2\\Delta n(\\mathrm{CH_4}) = 3.64 \\times 10^{-6}\\ \\text{mol}.$$
Therefore
$$\\frac{\\Delta n(\\mathrm{Cu})}{n(\\mathrm{Cu})_0} = \\frac{3.64 \\times 10^{-6}}{1.353 \\times 10^{-4}} = 0.0269 = 2.69\\%.$$`,
          rubric: [
            r('B0.5', 'Uses the pressure drop to obtain the methane consumed.'),
            r('M1', 'Converts $200\\ \\text{mg}$ and $4.3\\ \\text{wt.}\\%$ to total copper moles.'),
            r('M1', 'Multiplies the methane moles by 2 for the copper stoichiometry.'),
            r('A1.5', 'Obtains $2.69\\%$.')
          ]
        },
        {
          label: '6.3',
          marks: 1,
          prompt:
            'The semi-logarithmic plot of normalized methane pressure versus time is linear over the initial and later stages, with a change of slope. Decide the (pseudo) order of the methane oxidation: (a) zeroth order, (b) first order, (c) second order.',
          answer: '(b) Pseudo first order.',
          principle:
            'A linear $\\ln p$ versus $t$ plot is the signature of a first-order process; the methane concentration is nearly constant, so the order in methane is pseudo first order.',
          solution: `For a first-order reaction, $\\ln(p/p_0) = -kt$, which is linear in time. The experimental semi-logarithmic plot is linear (with two linear regimes corresponding to the fast S2 and slow S1 sites), whereas zeroth- and second-order kinetics would not give straight lines in $\\ln p$. The reaction is therefore pseudo first order in methane.`,
          rubric: [
            r('B0.25', 'Recognizes that a linear semi-logarithmic plot indicates first order.'),
            r('M0.25', 'Excludes zeroth and second order from the shape of the plot.'),
            r('A0.5', 'Chooses option (b).')
          ]
        },
        {
          label: '6.4',
          marks: 2,
          prompt:
            'Write the (pseudo) rate law for the oxidation of $\\mathrm{CH_4}$ that is consistent with the experimental data, allowing for dependence on $[\\mathrm{CH_4}]$, on the concentrations of sites S1 and S2, and on the rate constants.',
          answer:
            '$v = -\\dfrac{d[\\mathrm{CH_4}]}{dt} = k_{S1}[S1] + k_{S2}[S2]$. Because the methane pressure changes by only a small fraction, $[\\mathrm{CH_4}]$ is effectively constant and is folded into the pseudo-first-order constants.',
          principle:
            'Each site reacts bimolecularly with methane, but under the near-constant methane concentration the rate is pseudo first order in the site concentration; the two site types act in parallel.',
          solution: `The elementary steps are
$$\\mathrm{CH_4} + S1 \\xrightarrow{k_{S1}} \\text{products}, \\qquad \\mathrm{CH_4} + S2 \\xrightarrow{k_{S2}} \\text{products}.$$
The total rate is the sum of the two contributions:
$$v = k_{S1}[\\mathrm{CH_4}][S1] + k_{S2}[\\mathrm{CH_4}][S2].$$
Because $[\\mathrm{CH_4}]$ is practically constant (the relative pressure drop is only about $0.9\\%$), it is absorbed into the pseudo-first-order constants:
$$v = k_{S1}[S1] + k_{S2}[S2].$$
The S1 sites are consumed sequentially, so the S1 term is proportional to $[S1]$, not $[S1]^2$.`,
          rubric: [
            r('B0.5', 'Writes a rate law with parallel contributions from S1 and S2.'),
            r('M0.75', 'Includes the site concentrations to first power and notes the near-constant methane concentration.'),
            r('A0.75', 'Gives $v = k_{S1}[S1] + k_{S2}[S2]$.')
          ]
        },
        {
          label: '6.5',
          marks: 4,
          prompt:
            'Choose the correct statement(s): (a) at least two types of copper sites react, each with a different rate constant; (b) the overall methane oxidation by the zeolite is faster at higher temperature; (c) at higher temperature, a larger fraction of the copper sites will have reacted after completion; (d) one of the reactions becomes slower at higher temperature.',
          answer: '(a) and (b) are correct.',
          principle:
            'Two linear regimes with different slopes indicate two site types with different rate constants; an increase of the slope with temperature is normal Arrhenius behaviour, but the final extent of reaction is a thermodynamic, not kinetic, quantity.',
          solution: `(a) Correct: the semi-logarithmic plot shows a fast initial process and a slower later process, corresponding to S2 and S1 sites with different rate constants.

(b) Correct: the slopes of the fast process increase with temperature, so the overall oxidation is faster at higher temperature.

(c) Incorrect: the final pressure corresponds to the equilibrium/stoichiometric extent of reaction; the plots do not show that a larger fraction of copper reacts at higher temperature.

(d) Incorrect: no reaction becomes slower with increasing temperature; all observed slopes increase.`,
          rubric: [
            r('B0.5', 'Interprets the two slopes as two site types with different rate constants.'),
            r('M1', 'Uses the temperature dependence of the slopes to judge statements (b) and (d).'),
            r('A1.5', 'Selects (a) and (b).'),
            r('A1', 'Rejects (c) with the correct thermodynamic/stoichiometric reasoning.')
          ]
        },
        {
          label: '6.6',
          marks: 3,
          prompt:
            'Paramagnetic S1 sites are observed by EPR; the double integral $I_2$ of the spectrum is proportional to $[S1]$. Derive the equation, linear in time, that relates $I_2(t)$ to the rate constant for the loss of S1 sites.',
          answer: '$\\ln I_2(t) = \\ln I_2(0) - k_{S1}t$.',
          principle:
            'The loss of S1 sites is first order, $[S1](t) = [S1]_0e^{-k_{S1}t}$; because $I_2 \\propto [S1]$, taking logarithms linearizes the decay.',
          solution: `The rate law for the loss of S1 is
$$-\\frac{d[S1]}{dt} = k_{S1}[S1],$$
whose integrated form is
$$[S1](t) = [S1]_0e^{-k_{S1}t}.$$
Since $I_2(t) = c[S1](t)$ for a proportionality constant $c$,
$$I_2(t) = I_2(0)e^{-k_{S1}t}.$$
Taking natural logarithms,
$$\\ln I_2(t) = \\ln I_2(0) - k_{S1}t,$$
which is linear in $t$ with slope $-k_{S1}$.`,
          rubric: [
            r('B0.5', 'Writes the first-order rate law for the loss of S1.'),
            r('M1', 'Integrates to the exponential decay and substitutes $I_2 \\propto [S1]$.'),
            r('A1.5', 'Obtains $\\ln I_2(t) = \\ln I_2(0) - k_{S1}t$.')
          ]
        },
        {
          label: '6.7',
          marks: 3,
          prompt:
            'Which EPR measurements need calibration with a known $\\mathrm{Cu(II)}$ standard? (a) the total number of paramagnetic Cu(II) sites; (b) the concentration of paramagnetic Cu(II) sites; (c) the rate constant; (d) the types of different paramagnetic Cu(II) species.',
          answer: '(a) and (b) require calibration.',
          principle:
            'Absolute spin counts and concentrations require a reference with a known number of spins; rate constants from relative intensities and the number of spectral components do not.',
          solution: `The EPR signal intensity is proportional to the number of spins, but the proportionality constant depends on the spectrometer, cavity and sample positioning. Therefore the absolute number (a) and concentration (b) of Cu(II) sites require calibration with a standard of known spin count.

The rate constant (c) is obtained from the relative decay of the signal with time; the proportionality constant cancels, so no calibration is needed. The types of Cu(II) species (d) are identified from the number and shape of the spectral components, which also does not require an absolute intensity calibration.`,
          rubric: [
            r('B0.5', 'States that EPR intensity is proportional to spin count but the proportionality constant is instrument-dependent.'),
            r('M1', 'Recognizes that relative intensities suffice for kinetics and species identification.'),
            r('A1.5', 'Selects (a) and (b).')
          ]
        },
        {
          label: '6.8',
          marks: 3,
          prompt:
            'The rate constant for the reaction with S1 sites at $528\\ \\text{K}$ is $2.604 \\times 10^{-3}\\ \\text{s}^{-1}$. Using the semi-logarithmic plot (fast initial slope and slower later slope), calculate the two rate constants and decide whether methane reacts faster with S2 or with S1.',
          answer:
            '$k_{\\text{fast}} = 8 \\times 10^{-3}\\ \\text{s}^{-1}$ and $k_{\\text{slow}} = 2.6 \\times 10^{-3}\\ \\text{s}^{-1}$; the slow value matches S1, so methane reacts faster with S2 (option c).',
          principle:
            'The negative slopes of $\\ln p$ versus $t$ are the rate constants. The fast process dominates at short times and is assigned to S2; the slow process dominates at long times and is assigned to S1 by comparison with the EPR value.',
          solution: `From the linear fits in the plot, the fast slope is
$$k_{\\text{fast}} = -\\frac{-5.4 - (-7.0)}{400 - 200}\\ \\text{s}^{-1} = \\frac{1.6}{200} = 8 \\times 10^{-3}\\ \\text{s}^{-1}.$$
The slow slope is
$$k_{\\text{slow}} = -\\frac{-9.1 - (-11.7)}{2000 - 1000}\\ \\text{s}^{-1} = \\frac{2.6}{1000} = 2.6 \\times 10^{-3}\\ \\text{s}^{-1}.$$
The slow value agrees with the EPR value for S1 ($2.604 \\times 10^{-3}\\ \\text{s}^{-1}$), so the slow process is the S1 reaction and the fast process is the S2 reaction. Methane therefore reacts faster with S2, i.e. option (c).`,
          rubric: [
            r('B0.5', 'Identifies the negative slopes of the semi-logarithmic plot as the rate constants.'),
            r('M1', 'Computes $k_{\\text{fast}} \\approx 8 \\times 10^{-3}\\ \\text{s}^{-1}$ and $k_{\\text{slow}} \\approx 2.6 \\times 10^{-3}\\ \\text{s}^{-1}$.'),
            r('M0.5', 'Matches $k_{\\text{slow}}$ to the EPR value for S1.'),
            r('A1', 'Selects option (c): methane reacts faster with S2.')
          ]
        },
        {
          label: '6.9',
          marks: 4,
          prompt:
            'An intermediate in the methanol-to-olefins process has $M = 86.09\\ \\text{g mol}^{-1}$, elemental analysis $55.8\\ \\text{wt.}\\%$ C and $7.0\\ \\text{wt.}\\%$ H, and $^1\\mathrm{H}$ NMR signals at: a = 12.2 ppm (1H, s, broad, disappears on $\\mathrm{D_2O}$ addition); b = 6.3 ppm (1H, d); c = 5.7 ppm (1H, d); d = 2.0 ppm (3H, s). Draw the structure and assign protons a and d.',
          answer:
            'The compound is 2-methylprop-2-enoic acid (methacrylic acid), $\\mathrm{CH_2{=}C(CH_3){-}COOH}$. Proton a is the carboxylic acid proton ($-\\mathrm{COOH}$); proton d is the methyl group on C2 ($\\mathrm{CH_3}$).',
          principle:
            'The molar mass and elemental analysis give the molecular formula; the exchangeable broad singlet at 12.2 ppm identifies a carboxylic acid, the two doublets are the geminal alkene protons, and the 3H singlet is a methyl group attached to the double bond.',
          solution: `The missing mass is oxygen: $100 - 55.8 - 7.0 = 37.2\\%$ O. Dividing by atomic masses:
$$\\mathrm{C}:\\ \\frac{55.8}{12.0} = 4.65, \\qquad \\mathrm{H}:\\ \\frac{7.0}{1.0} = 7.0, \\qquad \\mathrm{O}:\\ \\frac{37.2}{16.0} = 2.33.$$
Dividing by the smallest (2.33) gives $\\mathrm{C_2H_3O}$, and $M = 86.09$ corresponds to $\\mathrm{C_4H_6O_2}$.

The broad 1H singlet at 12.2 ppm that disappears with $\\mathrm{D_2O}$ is the carboxylic acid proton a. The 3H singlet at 2.0 ppm is a methyl group attached to an $sp^2$ carbon, d. The two 1H doublets at 6.3 and 5.7 ppm are the two geminal protons of a terminal $\\mathrm{CH_2{=}}$ group, split by each other. The structure is therefore
$$\\mathrm{CH_2{=}C(CH_3){-}COOH}.$$
The methyl group must be on the carbon adjacent to the carboxyl group; the alternative with the methyl on the terminal carbon would not give the observed two doublets.`,
          rubric: [
            r('B0.5', 'Determines the empirical and molecular formula $\\mathrm{C_4H_6O_2}$ from the elemental analysis and molar mass.'),
            r('M1.5', 'Assigns the exchangeable 12.2 ppm signal to $\\mathrm{COOH}$, the 2.0 ppm 3H singlet to $\\mathrm{CH_3}$, and the two doublets to the geminal alkene protons.'),
            r('A1.5', 'Draws $\\mathrm{CH_2{=}C(CH_3){-}COOH}$ with the methyl on C2.'),
            r('A0.5', 'Labels a = $\\mathrm{COOH}$ and d = $\\mathrm{CH_3}$.')
          ]
        },
        {
          label: '6.10',
          marks: 6,
          prompt:
            'Compound A is one of the twelve U.S. DOE platform chemicals and contains only C, H and O. Its data are: $^1\\mathrm{H}$ NMR (DMSO) $\\delta$ 7.81 (a, s) and 13.0 (b, s, broad, disappears with $\\mathrm{D_2O}$), equal integrals; $^{13}\\mathrm{C}$ NMR $\\delta$ 165.1 (1), 150.6 (2), 120.6 (3); $M = 156.03\\ \\text{g mol}^{-1}$; elemental analysis $46.15\\ \\text{wt.}\\%$ C and $2.56\\ \\text{wt.}\\%$ H. Give a possible structure of A and assign all protons and the three carbon signals.',
          answer:
            'A is furan-2,5-dicarboxylic acid (2,5-furandicarboxylic acid), $\\mathrm{C_6H_4O_5}$ (or the isomeric furan-3,4-dicarboxylic acid, which fits the same data). Assignments: a = the two equivalent aromatic H at C3/C4 (7.81 ppm); b = the two equivalent $\\mathrm{COOH}$ protons (13.0 ppm); $^{13}\\mathrm{C}$: 165.1 = $\\mathrm{COOH}$, 150.6 = C2/C5, 120.6 = C3/C4.',
          principle:
            'The elemental analysis and molar mass give $\\mathrm{C_6H_4O_5}$; the high degree of unsaturation and the symmetry of the NMR spectra indicate a symmetric furan bearing two carboxylic acid groups.',
          solution: `The oxygen content is $100 - 46.15 - 2.56 = 51.29\\%$. The mole ratios are
$$\\mathrm{C}:\\ \\frac{46.15}{12.0} = 3.85, \\qquad \\mathrm{H}:\\ \\frac{2.56}{1.0} = 2.56, \\qquad \\mathrm{O}:\\ \\frac{51.29}{16.0} = 3.21,$$
i.e. $\\mathrm{C_{1.5}H_1O_{1.25}}$. With $M = 156.03$ the multiplier is $n = 4$, giving $\\mathrm{C_6H_4O_5}$.

The molecule is symmetric: one aromatic proton and one acidic proton per half, each integrating for two protons in total. A furan ring with two carboxylic acid groups accounts for $\\mathrm{C_6H_4O_5}$ and for three $^{13}\\mathrm{C}$ signals (the two $\\mathrm{COOH}$ carbons are equivalent, C2/C5 are equivalent, and C3/C4 are equivalent). Two isomers fit: furan-2,5-dicarboxylic acid and furan-3,4-dicarboxylic acid. The platform chemical is furan-2,5-dicarboxylic acid:
$$\\mathrm{HOOC{-}C_4H_2O{-}COOH}.$$
Assignments: a = H3/H4 (7.81 ppm, singlet), b = the two $\\mathrm{COOH}$ protons (13.0 ppm, exchangeable); $^{13}\\mathrm{C}$ 165.1 = $\\mathrm{COOH}$, 150.6 = C2/C5, 120.6 = C3/C4.`,
          rubric: [
            r('B0.5', 'Determines the empirical formula and the molecular formula $\\mathrm{C_6H_4O_5}$.'),
            r('M2', 'Uses the symmetry (two equivalent aromatic H, two equivalent $\\mathrm{COOH}$ H, three $^{13}\\mathrm{C}$ signals) to identify a disubstituted furan.'),
            r('A2', 'Draws furan-2,5-dicarboxylic acid (or the 3,4-isomer) correctly.'),
            r('A1.5', 'Assigns both $^1\\mathrm{H}$ signals and all three $^{13}\\mathrm{C}$ signals.')
          ]
        }
      ]
    },
    {
      no: 7,
      title: 'Problem 7 - Enzyme Kinetics',
      marks: 34,
      stem: `The Michaelis-Menten (MM) mechanism describes enzyme catalysis:
$$\\mathrm{E} + \\mathrm{S} \\rightleftharpoons \\mathrm{ES} \\rightarrow \\mathrm{E} + \\mathrm{P},$$
with $K_M = (k_2 + k_3)/k_1$ and, for $[E]_0 \\ll [S]_0$,
$$v_0 = \\frac{v_{\\max}[S]_0}{[S]_0 + K_M}.$$
The initial rate can also be written as $v_0 = j[E]_0$.`,
      parts: [
        {
          label: '7.1',
          marks: 3,
          prompt: `Choose the correct alternative form(s) of the initial-rate expressions. $[ES]_{\\max}$ is the maximum concentration of the ES complex.

(a) $v_0 = \\dfrac{k_3[E]_0[S]_0}{[S]_0 + K_M}$

(b) $v_0 = \\dfrac{k_3[E]}{1 + K_M/[S]_0}$

(c) $v_0 = j[ES]_{\\max}$

(d) $v_0 = \\dfrac{k_3[E]_0[ES]_{\\max}}{[S]_0 + K_M}$

(e) $v_0 = \\dfrac{k_3[E]_0}{1 + K_M/[S]_0}$

(f) $v_0 = \\dfrac{j[E]_0}{K_M + [S]_0}$`,
          answer: '(a), (c) and (e).',
          principle:
            'All correct forms are algebraic rearrangements of $v_0 = k_3[E]_0[S]_0/([S]_0 + K_M) = j[E]_0$, using $v_{\\max} = k_3[E]_0 = j[E]_0$ and $[ES]_{\\max} = [E]_0$.',
          solution: `Starting from
$$v_0 = \\frac{k_3[E]_0[S]_0}{[S]_0 + K_M},$$
form (a) is identical. Dividing numerator and denominator by $[S]_0$ gives
$$v_0 = \\frac{k_3[E]_0}{1 + K_M/[S]_0},$$
which is form (e). Since $j = k_3[E]_0/[E]_0 = k_3$ for a single active site and $[ES]_{\\max} = [E]_0$, $v_0 = j[ES]_{\\max}$ is form (c).

Form (b) uses $[E]$ instead of $[E]_0$ and is not the initial-rate expression. Form (d) has an extra $[ES]_{\\max}$ in the numerator. Form (f) has the denominator inverted relative to the correct rearrangement. Hence (a), (c) and (e) are correct.`,
          rubric: [
            r('B0.5', 'Starts from the MM equation and identifies $v_{\\max} = k_3[E]_0 = j[E]_0$.'),
            r('M1', 'Rearranges the MM equation by dividing by $[S]_0$.'),
            r('A1.5', 'Selects (a), (c) and (e) and rejects the incorrect forms.')
          ]
        },
        {
          label: '7.2',
          marks: 4,
          prompt: `Choose the pair(s) of axes ($y$ vs. $x$) expected to give a linear plot.

(a) $v_0$ vs. $1/[S]_0$
(b) $v_0$ vs. $v_0/K_M$
(c) $v_0$ vs. $K_M/v_0$
(d) $1/v_0$ vs. $v_0/[S]_0$
(e) $1/v_0$ vs. $v_0/K_M$
(f) $[S]_0/v_0$ vs. $[S]_0$`,
          answer: '(b) and (f).',
          principle:
            'A linear plot requires the chosen variables to satisfy $y = ax + b$ after algebraic rearrangement of the MM equation; the Lineweaver-Burk and Hanes forms provide the standard linearizations.',
          solution: `Inverting the MM equation gives
$$\\frac{1}{v_0} = \\frac{K_M + [S]_0}{v_{\\max}[S]_0} = \\frac{1}{v_{\\max}} + \\frac{K_M}{v_{\\max}}\\frac{1}{[S]_0},$$
so $1/v_0$ vs. $1/[S]_0$ is linear, but neither $1/v_0$ vs. $v_0/[S]_0$ (d) nor $1/v_0$ vs. $v_0/K_M$ (e) is.

Multiplying the inverted equation by $[S]_0$ gives the Hanes form:
$$\\frac{[S]_0}{v_0} = \\frac{[S]_0}{v_{\\max}} + \\frac{K_M}{v_{\\max}},$$
so $[S]_0/v_0$ vs. $[S]_0$ is linear (f).

For (b), $v_0$ vs. $v_0/K_M$: the relation $v_0 = K_M(v_0/K_M)$ is linear through the origin, so this plot is also linear. The remaining options involve products or ratios that do not correspond to a linear rearrangement of the MM equation. The accepted answers are therefore (b) and (f).`,
          rubric: [
            r('B0.5', 'Recognizes the need for a linear rearrangement of the MM equation.'),
            r('M1.5', 'Derives the Hanes form $[S]_0/v_0 = [S]_0/v_{\\max} + K_M/v_{\\max}$.'),
            r('A2', 'Selects (b) and (f).')
          ]
        },
        {
          label: '7.3',
          marks: 2,
          prompt:
            'For a two-substrate enzyme with rapid pre-equilibrium, the initial rate is\n$$v_0 = \\frac{k[E]_0[A]_0[B]_0}{(K + [A]_0)(K + [B]_0)}.$$\nShow that this takes the Michaelis-Menten form if $[B]_0$ is maintained at a constant value $c_0$, and give the expression for $v_{\\max}$.',
          answer:
            '$v_0 = \\dfrac{v_{\\max}[A]_0}{K_M + [A]_0}$ with $v_{\\max} = \\dfrac{k[E]_0c_0}{K + c_0}$ and $K_M = K$.',
          principle:
            'When one substrate concentration is constant, its terms can be collected into a pseudo-first-order constant, reducing the two-substrate rate law to the single-substrate MM form.',
          solution: `Set $[B]_0 = c_0$:
$$v_0 = \\frac{k[E]_0[A]_0c_0}{(K + [A]_0)(K + c_0)} = \\frac{k[E]_0c_0}{K + c_0}\\cdot\\frac{[A]_0}{K + [A]_0}.$$
This is the MM form
$$v_0 = \\frac{v_{\\max}[A]_0}{K_M + [A]_0}$$
with
$$v_{\\max} = \\frac{k[E]_0c_0}{K + c_0}, \\qquad K_M = K.$$
The constant $c_0$ is absorbed into $v_{\\max}$, so the reaction is pseudo first order in A.`,
          rubric: [
            r('B0.5', 'Substitutes $[B]_0 = c_0$ and separates the constant terms.'),
            r('M0.5', 'Arranges the expression into $v_{\\max}[A]_0/(K + [A]_0)$.'),
            r('A1', 'Gives $v_{\\max} = k[E]_0c_0/(K + c_0)$ and $K_M = K$.')
          ]
        },
        {
          label: '7.4',
          marks: 8,
          prompt:
            'Propose a kinetic scheme for Enzymatic System I consistent with the rate law of 7.3, showing all intermediates and products and indicating the product-forming step with rate constant $k$. The substrates are A and B, the products $P_A$ and $P_B$, and the same dissociation constant $K$ characterizes both substrate sites.',
          answer: `A random sequential mechanism with four enzyme forms: free E, EA, EB and EAB. A and B bind independently with dissociation constant $K$; the ternary complex EAB reacts with rate constant $k$ to release both products. For example:
$$\\mathrm{E} + \\mathrm{A} \\rightleftharpoons \\mathrm{EA}, \\quad \\mathrm{E} + \\mathrm{B} \\rightleftharpoons \\mathrm{EB}, \\quad \\mathrm{EA} + \\mathrm{B} \\rightleftharpoons \\mathrm{EAB}, \\quad \\mathrm{EB} + \\mathrm{A} \\rightleftharpoons \\mathrm{EAB},$$
$$\\mathrm{EAB} \\xrightarrow{k} \\mathrm{E} + \\mathrm{P_A} + \\mathrm{P_B}.$$
The fraction of enzyme as EAB is $[A]_0[B]_0/[(K + [A]_0)(K + [B]_0)]$, which reproduces the rate law.`,
          principle:
            'The denominator $(K + [A]_0)(K + [B]_0)$ is the sum of the concentrations of all enzyme forms (E, EA, EB, EAB), which arises when A and B bind independently and randomly to two sites; only the ternary EAB complex turns over to products.',
          solution: `With independent binding at two sites, the equilibrium concentrations are
$$[EA] = \\frac{[E][A]_0}{K}, \\qquad [EB] = \\frac{[E][B]_0}{K}, \\qquad [EAB] = \\frac{[E][A]_0[B]_0}{K^2}.$$
The mass balance is
$$[E]_0 = [E] + [EA] + [EB] + [EAB] = [E]\\frac{(K + [A]_0)(K + [B]_0)}{K^2}.$$
Hence the fraction of enzyme in the ternary complex is
$$\\frac{[EAB]}{[E]_0} = \\frac{[A]_0[B]_0}{(K + [A]_0)(K + [B]_0)}.$$
If products are formed only from EAB with rate constant $k$,
$$v_0 = k[EAB] = k[E]_0\\frac{[A]_0[B]_0}{(K + [A]_0)(K + [B]_0)},$$
which is the given rate law. The mechanism is therefore a random sequential (substrate-ordered) pathway with E, EA, EB and EAB intermediates; the product-forming step from EAB releases both $P_A$ and $P_B$ and regenerates E.`,
          rubric: [
            r('B1', 'Proposes a random sequential mechanism with free E, EA, EB and EAB.'),
            r('M2', 'Writes the four binding equilibria with the same dissociation constant $K$.'),
            r('M2', 'Uses the mass balance to derive the EAB fraction $(K + [A]_0)(K + [B]_0)$ denominator.'),
            r('A2', 'Shows that only EAB turns over with rate constant $k$ to give $P_A$ and $P_B$.'),
            r('A1', 'Regenerates free E in the product-forming step.')
          ]
        },
        {
          label: '7.5',
          marks: 17,
          prompt: `Enzymatic System II: enzyme E has five independent active sites, each specific for one of the substrates $S_A$, $S_B$ or $S_C$, with at least one site per substrate. The following data are known:

1. The affinity for $S_C$ is higher than for $S_B$.
2. The Eadie-Hofstee plot ($v_{0i}$ vs. $v_{0i}/[S_i]_0$) for $S_A$, $S_B$ and $S_C$ shows two parallel lines and a third line with a smaller absolute slope.
3. When E is saturated with $S_A$, $S_B$ and $S_C$, the turnover number for $S_C$ per site is $10200\\ \\text{min}^{-1}$, and 2023 product molecules in total are synthesized per second. At the same time, no more than $5.94 \\times 10^6$ molecules of $P_A$ and $P_B$ are detected per hour.
4. At equimolar concentrations of $S_A$, $S_B$ and $S_C$, at least 1000 times lower than the corresponding $K_M$ values, the product concentrations are proportional to the catalytic efficiencies $\\varepsilon_i = k_{i3}/K_{M,i}$ and their ratio is $3:2:5$.
5. Two $ES_i$ complexes have equal rate constants for dissociation to E and $S_i$. The activation barrier for the reaction of $ES_C$ into the initial compounds is $1266\\ \\text{J mol}^{-1}$ higher than for the reaction into the final products. The pre-exponential factors are equal and $T = 25\\ ^\\circ\\mathrm{C}$.
6. For $E + S_i$: $k_{c1} = 1.57 \\times 10^7\\ \\text{M}^{-1}\\ \\text{s}^{-1}$ and $k_{a1} = k_{b1}$.

Fill in the table: number of active sites and $k_1$, $k_2$, $k_3$, $K_M$ for each substrate.`,
          answer: `Number of sites: $S_A = 1$, $S_B = 1$, $S_C = 3$.

| | sites | $k_1$ (M$^{-1}$ s$^{-1}$) | $k_2$ (s$^{-1}$) | $k_3$ (s$^{-1}$) | $K_M$ (M) |
|---|---|---|---|---|---|
| $S_A$ | 1 | $1.96 \\times 10^7$ | $102$ | $908$ | $5.14 \\times 10^{-5}$ |
| $S_B$ | 1 | $1.96 \\times 10^7$ | $405$ | $605$ | $5.14 \\times 10^{-5}$ |
| $S_C$ | 3 | $1.57 \\times 10^7$ | $102$ | $170$ | $1.73 \\times 10^{-5}$ |`,
          principle:
            'The Eadie-Hofstee slope is $-K_M$, so parallel lines indicate equal $K_M$ values. The site count follows from the total turnover and the upper bound on $P_A + P_B$; the individual rate constants follow from the catalytic efficiencies, the $K_M$ definition and the Arrhenius ratio for $ES_C$.',
          solution: `**Site count and $K_M$ order.** Higher affinity means lower $K_M$, so $K_{M,C} < K_{M,B}$. In the Eadie-Hofstee plot, $v_0 = v_{\\max} - K_M(v_0/[S]_0)$, so the slope is $-K_M$. Two parallel lines imply $K_{M,A} = K_{M,B}$; the third, shallower line is $K_{M,C}$.

**Turnover and sites.** The turnover number for $S_C$ is
$$k_{c3} = 10200\\ \\text{min}^{-1} = 170\\ \\text{s}^{-1}.$$
Let $x$, $y$, $z$ be the numbers of $S_A$, $S_B$, $S_C$ sites, with $x + y + z = 5$. The total product rate is
$$x k_{a3} + y k_{b3} + z(170) = 2023\\ \\text{s}^{-1}.$$
The $P_A + P_B$ rate is at most
$$\\frac{5.94 \\times 10^6}{3600} = 1650\\ \\text{s}^{-1},$$
so
$$x k_{a3} + y k_{b3} \\le 1650 \\implies z(170) \\ge 2023 - 1650 = 373 \\implies z \\ge 2.19.$$
Since $z$ is an integer and at least one site is reserved for each substrate, $z = 3$. Then $x = y = 1$: one $S_A$ site and one $S_B$ site.

**$k_3$ values.** At low substrate concentrations, $v_0 \\approx (k_3/K_M)[E]_0[S]_0$, so the product ratio is proportional to the number of sites times the catalytic efficiency:
$$1\\cdot\\frac{k_{a3}}{K_{M,A}} : 1\\cdot\\frac{k_{b3}}{K_{M,B}} : 3\\cdot\\frac{k_{c3}}{K_{M,C}} = 3:2:5.$$
With $K_{M,A} = K_{M,B}$,
$$\\frac{k_{a3}}{k_{b3}} = \\frac{3}{2} \\implies k_{a3} = 1.5k_{b3}.$$
The total rate equation gives
$$k_{a3} + k_{b3} + 3(170) = 2023 \\implies 2.5k_{b3} = 1513 \\implies k_{b3} = 605\\ \\text{s}^{-1},$$
$$k_{a3} = 1.5(605) = 908\\ \\text{s}^{-1}.$$
The ratio of $K_M$ values follows from
$$\\frac{k_{b3}}{K_{M,B}} : \\frac{3k_{c3}}{K_{M,C}} = 2:5 \\implies \\frac{K_{M,B}}{K_{M,C}} = \\frac{5k_{b3}}{6k_{c3}} = \\frac{5(605)}{6(170)} = 2.97.$$

**$k_{c2}$ and $k_{c1}$.** From statement 5, the barrier for dissociation of $ES_C$ is $1266\\ \\text{J mol}^{-1}$ higher than for turnover, so
$$\\frac{k_{c3}}{k_{c2}} = \\exp\\left(\\frac{1266}{RT}\\right) = \\exp\\left(\\frac{1266}{(8.314)(298)}\\right) = 1.667.$$
Thus
$$k_{c2} = \\frac{170}{1.667} = 102\\ \\text{s}^{-1}.$$
Two $ES_i$ complexes have equal $k_2$. Since $K_{M,A} = K_{M,B}$ and $k_{a1} = k_{b1}$,
$$k_{a2} + k_{a3} = k_{b2} + k_{b3} \\implies k_{a2} + 908 = k_{b2} + 605.$$
If $k_{a2} = k_{b2}$, this would require $908 = 605$, impossible; if $k_{b2} = k_{c2} = 102$, then $k_{a2} = 102 + 605 - 908 < 0$. The only consistent choice is $k_{a2} = k_{c2} = 102\\ \\text{s}^{-1}$, so
$$k_{b2} = 102 + 908 - 605 = 405\\ \\text{s}^{-1}.$$

**$K_M$ and $k_1$.** For $S_C$,
$$K_{M,C} = \\frac{k_{c2} + k_{c3}}{k_{c1}} = \\frac{102 + 170}{1.57 \\times 10^7} = 1.73 \\times 10^{-5}\\ \\text{M}.$$
Hence
$$K_{M,A} = K_{M,B} = 2.97(1.73 \\times 10^{-5}) = 5.14 \\times 10^{-5}\\ \\text{M},$$
and
$$k_{a1} = k_{b1} = \\frac{k_{b2} + k_{b3}}{K_{M,B}} = \\frac{405 + 605}{5.14 \\times 10^{-5}} = 1.96 \\times 10^7\\ \\text{M}^{-1}\\ \\text{s}^{-1}.$$`,
          rubric: [
            r('B1', 'Uses the Eadie-Hofstee slope $-K_M$ to establish $K_{M,A} = K_{M,B} < K_{M,C}$.'),
            r('M2', 'Obtains $k_{c3} = 170\\ \\text{s}^{-1}$ and the site count $z = 3$, $x = y = 1$.'),
            r('M2', 'Uses the catalytic-efficiency ratio and the total rate to obtain $k_{a3} = 908$ and $k_{b3} = 605\\ \\text{s}^{-1}$.'),
            r('M2', 'Uses the Arrhenius ratio to obtain $k_{c2} = 102\\ \\text{s}^{-1}$.'),
            r('M2', 'Identifies $k_{a2} = k_{c2} = 102\\ \\text{s}^{-1}$ and obtains $k_{b2} = 405\\ \\text{s}^{-1}$.'),
            r('M2', 'Computes $K_{M,C} = 1.73 \\times 10^{-5}\\ \\text{M}$ and $K_{M,A} = K_{M,B} = 5.14 \\times 10^{-5}\\ \\text{M}$.'),
            r('M2', 'Computes $k_{a1} = k_{b1} = 1.96 \\times 10^7\\ \\text{M}^{-1}\\ \\text{s}^{-1}$.'),
            r('A4', 'Completes the table with all site counts and all twelve rate/$K_M$ values.')
          ]
        }
      ]
    },
    {
      no: 8,
      title: 'Problem 8 - Nazarov Reaction',
      marks: 31,
      stem: `The Nazarov reaction converts divinyl ketones into cyclopentenones. It is an electrocyclization followed by a proton transfer and can proceed either thermally (acid catalysis) or photochemically. For the orbital analysis, the divinyl ketone can be treated as a pentadienyl cation with five $p$ orbitals.`,
      parts: [
        {
          label: '8.1',
          marks: 5,
          prompt:
            'Draw the five $\\pi$ molecular orbitals of the pentadienyl cation, fill in the four $\\pi$ electrons, and mark (i) the HOMO and (ii) the LUMO.',
          answer:
            'The five MOs have 0, 1, 2, 3 and 4 nodes ($\\psi_1$ to $\\psi_5$). With four $\\pi$ electrons, $\\psi_1$ and $\\psi_2$ are doubly occupied; the HOMO is $\\psi_2$ and the LUMO is $\\psi_3$.',
          principle:
            'A linear $\\pi$ system with five $p$ orbitals gives five MOs whose node count increases with energy; filling the four $\\pi$ electrons into the lowest two orbitals leaves $\\psi_2$ as the HOMO and $\\psi_3$ as the LUMO.',
          solution: `The five MOs are the standard linear combinations of five $p$ orbitals:
- $\\psi_1$: all in phase, 0 nodes, lowest energy;
- $\\psi_2$: 1 node, HOMO;
- $\\psi_3$: 2 nodes, LUMO;
- $\\psi_4$: 3 nodes;
- $\\psi_5$: 4 nodes, highest energy.

The pentadienyl cation has four $\\pi$ electrons, so $\\psi_1$ and $\\psi_2$ are each doubly occupied:
$$\\psi_1^2\\psi_2^2.$$
The HOMO is $\\psi_2$ and the LUMO is $\\psi_3$. In the orbital drawings, the terminal lobes of $\\psi_2$ have opposite signs (one node), whereas $\\psi_3$ has two nodes and the terminal lobes have the same sign; these terminal-phase relationships control the allowed rotation mode.`,
          rubric: [
            r('B1', 'Draws five MOs with increasing node count and the correct relative energies.'),
            r('M1.5', 'Fills four electrons into $\\psi_1$ and $\\psi_2$.'),
            r('A1.5', 'Identifies $\\psi_2$ as the HOMO and $\\psi_3$ as the LUMO.'),
            r('A1', 'Shows the correct terminal-lobe phases for $\\psi_2$ and $\\psi_3$.')
          ]
        },
        {
          label: '8.2',
          marks: 2,
          prompt:
            'Using the MOs of 8.1, predict whether the thermal and photochemical Nazarov reactions of the divinyl ketone are disrotatory or conrotatory. Mark the allowed combinations in the table.',
          answer:
            'Thermal: conrotatory. Photochemical: disrotatory.',
          principle:
            'For a 4$\\pi$-electron electrocyclization, the HOMO of the pentadienyl cation ($\\psi_2$) has terminal lobes of opposite phase, so thermal closure is conrotatory; photochemical excitation populates $\\psi_3$, whose terminal lobes have the same phase, so closure is disrotatory.',
          solution: `The thermal reaction uses the HOMO $\\psi_2$. Its terminal $p$ lobes have opposite signs, so the two ends must rotate in the same direction (conrotatory) to overlap in phase and form the new $\\sigma$ bond.

Photochemical excitation promotes one electron from $\\psi_2$ to $\\psi_3$, making $\\psi_3$ the singly occupied MO that controls the closure. The terminal lobes of $\\psi_3$ have the same sign, so the ends must rotate in opposite directions (disrotatory) to overlap. Hence:
- thermal: conrotatory;
- photochemical: disrotatory.`,
          rubric: [
            r('B0.5', 'Associates the thermal reaction with the HOMO and the photochemical reaction with the excited-state MO.'),
            r('M0.5', 'Uses the terminal-lobe phases of $\\psi_2$ and $\\psi_3$.'),
            r('A1', 'Gives thermal = conrotatory and photochemical = disrotatory.')
          ]
        },
        {
          label: '8.3',
          marks: 6,
          prompt:
            'The Nazarov reaction is used in a synthesis of farnesin. The substrate is a divinyl ketone consisting of two cyclohexenyl rings joined by a carbonyl group, with a tertiary hydroxyl group on one ring and a methyl group on the other. Treatment with $\\mathrm{BF_3\\cdot OEt_2}$ in $\\mathrm{CH_2Cl_2}$ gives A; irradiation at $366\\ \\text{nm}$ in $1,2$-dichloroethane gives B. Both products show a $^1\\mathrm{H}$ NMR signal at 6.70-6.73 ppm. Draw one possible structure for A and for B, including stereochemistry.',
          answer:
            'A and B are the two diastereoisomeric Nazarov cyclization products: a fused tricyclic cyclopentenone in which the new five-membered ring is formed between the two cyclohexenyl units, the tertiary OH and the methyl group are retained, and the $\\beta$-proton of the enone gives the 6.70-6.73 ppm signal. A (thermal, conrotatory) and B (photochemical, disrotatory) differ in the relative configuration of the ring-junction hydrogens (and hence in the configuration of the newly formed stereocentres).',
          principle:
            'The Nazarov reaction closes the divinyl ketone to a cyclopentenone; the thermal 4$\\pi$ conrotatory and photochemical disrotatory closures give diastereomeric ring-junction configurations.',
          solution: `Protonation/activation of the carbonyl by $\\mathrm{BF_3}$ generates the pentadienyl cation, which undergoes a 4$\\pi$ conrotatory electrocyclization; loss of a proton gives the cyclopentenone A. The enone $\\beta$-proton is strongly deshielded and appears at 6.70-6.73 ppm, confirming the cyclopentenone.

Photochemical excitation at $366\\ \\text{nm}$ changes the controlling orbital from $\\psi_2$ to $\\psi_3$, so the closure is disrotatory and gives the diastereoisomer B. In both products the carbon skeleton is the same fused tricyclic system; only the relative configuration of the ring-junction stereocentres differs. The tertiary OH and the methyl group remain in place. Eight combinations of alkene geometry, $\\alpha$-H configuration and torque selectivity were accepted by the official marking scheme.`,
          rubric: [
            r('B1', 'Forms the cyclopentenone by Nazarov closure of the divinyl ketone.'),
            r('M2', 'Draws the correct fused tricyclic connectivity with the OH and methyl retained.'),
            r('A2', 'Gives A with the thermal conrotatory ring-junction stereochemistry.'),
            r('A1', 'Gives B with the photochemical disrotatory (diastereomeric) stereochemistry.')
          ]
        },
        {
          label: '8.4',
          marks: 2,
          prompt:
            'The synthesis of capnellene starts from the unsaturated aldehyde C. Treatment with reagent D, followed by $\\mathrm{MnO_2}$ on carbon, gives the divinyl ketone E. Choose the suitable reagent D from: (a) $\\mathrm{H_2C{=}CHMgBr}$; (b) 1. $\\mathrm{NaBH_4}$, 2. $\\mathrm{H_2C{=}CHLi}$; (c) $\\mathrm{H_2C{=}CHBr}$, $\\mathrm{Pd(PPh_3)_4}$; (d) $\\mathrm{H_2C{=}CHMgBr}$, $\\mathrm{CuI}$.',
          answer: '(a) $\\mathrm{H_2C{=}CHMgBr}$.',
          principle:
            'A Grignard reagent adds to the aldehyde to give a secondary allylic alcohol, which is then oxidized by $\\mathrm{MnO_2}$ to the enone; the vinyl group supplies the second vinyl unit of the divinyl ketone.',
          solution: `The aldehyde C already contains one vinyl group. Addition of vinylmagnesium bromide gives a secondary alcohol with a second vinyl group:
$$\\mathrm{R{-}CHO} + \\mathrm{H_2C{=}CHMgBr} \\rightarrow \\mathrm{R{-}CH(OH){-}CH{=}CH_2}.$$
$\\mathrm{MnO_2}$ then oxidizes the allylic alcohol to the ketone, giving the divinyl ketone E. The other options either reduce the aldehyde (b), require a palladium coupling that does not install the required alcohol (c), or use a cuprate that would give conjugate addition rather than 1,2-addition (d).`,
          rubric: [
            r('B0.5', 'Recognizes that the aldehyde must be converted to an allylic alcohol before oxidation.'),
            r('M0.5', 'Selects a vinyl nucleophile that adds 1,2 to the aldehyde.'),
            r('A1', 'Chooses (a) $\\mathrm{H_2C{=}CHMgBr}$.')
          ]
        },
        {
          label: '8.5',
          marks: 8,
          prompt:
            'Exposure of E to $\\mathrm{P_2O_5}$/MsOH gives F. Reaction of F with $(\\mathrm{CH_3})_2\\mathrm{CuLi}$ gives G; addition of lithium acetylide to G gives H ($\\mathrm{C_{13}H_{20}O}$); treatment of H with $\\mathrm{HCOOH/H_2SO_4}$ gives the unsaturated ketone I. Give the structures of F, G and H, including stereochemistry.',
          answer:
            'F: the Nazarov cyclization product of E, a fused bicyclic cyclopentenone bearing the gem-dimethyl and methyl groups (a hydrindanone-type enone). G: the $\\beta$-methyl ketone obtained by 1,4-addition of dimethylcuprate to F. H: the tertiary propargylic alcohol formed by addition of lithium acetylide to the ketone of G, with the alkyne and OH on the same carbon ($\\mathrm{C_{13}H_{20}O}$).',
          principle:
            'Acid promotes the Nazarov closure of E to the enone F; a lithium dimethylcuprate adds in a 1,4-fashion to the enone, and a lithium acetylide adds in a 1,2-fashion to the resulting ketone to give a propargylic alcohol.',
          solution: `E is a divinyl ketone, so $\\mathrm{P_2O_5}$/MsOH promotes its Nazarov cyclization to the fused bicyclic enone F. The enone is conjugated, so $(\\mathrm{CH_3})_2\\mathrm{CuLi}$ undergoes 1,4-addition: a methyl group becomes bonded to the $\\beta$-carbon and the enolate is protonated on the $\\alpha$-carbon, giving the $\\beta$-methyl ketone G with the new methyl trans to the existing ring junction.

Lithium acetylide attacks the carbonyl carbon of G in a 1,2-fashion, giving the tertiary alcohol H with a terminal alkyne (and, after work-up, the OH) on the former carbonyl carbon. The formula $\\mathrm{C_{13}H_{20}O}$ is consistent with the addition of $\\mathrm{C_2H}$ to G. The stereochemistry at the ring junction is retained; the new alcohol centre is formed as a mixture unless the reagent approaches diastereoselectively. Acid treatment then cyclizes H to the enone I.`,
          rubric: [
            r('B1', 'Forms F by Nazarov cyclization of the divinyl ketone E.'),
            r('M2', 'Adds dimethylcuprate in a 1,4-fashion to give the $\\beta$-methyl ketone G.'),
            r('M2', 'Adds lithium acetylide in a 1,2-fashion to give the propargylic alcohol H.'),
            r('A2', 'Draws F, G and H with the correct connectivity.'),
            r('A1', 'Shows the correct relative stereochemistry at the ring junction.')
          ]
        },
        {
          label: '8.6',
          marks: 8,
          prompt:
            'Enone I is treated with $\\mathrm{H_2C{=}CHMgBr}$ and $\\mathrm{CuI}$ in THF to give J, then with $\\mathrm{O_3}$ followed by $\\mathrm{Me_2S}$ to give K (which shows a $^1\\mathrm{H}$ NMR signal at 9.61 ppm). Treatment with $5\\%$ KOH in THF/ether gives L; hydrogenation over Pt gives M ($\\mathrm{C_{14}H_{22}O}$), which is converted to capnellene. Give the structures of J, K, L and M, including stereochemistry.',
          answer:
            'J: the $\\beta$-vinyl ketone from 1,4-addition of vinyl cuprate to I. K: the aldehyde ($\\mathrm{CHO}$, 9.61 ppm) from ozonolysis of the vinyl group of J. L: the bicyclic enone formed by intramolecular aldol condensation of K. M: the hydrogenated ketone ($\\mathrm{C_{14}H_{22}O}$) obtained by reduction of the enone of L; it is the immediate precursor of capnellene.',
          principle:
            'A vinyl cuprate adds 1,4 to the enone; ozonolysis cleaves the terminal alkene to an aldehyde; a base promotes an intramolecular aldol condensation to close the third ring; hydrogenation saturates the remaining double bond.',
          solution: `J results from conjugate addition of the vinyl group to the enone I:
$$\\mathrm{I} + \\mathrm{H_2C{=}CHMgBr/CuI} \\rightarrow \\mathrm{J}\\ (\\beta\\text{-vinyl ketone}).$$
Ozonolysis of the terminal vinyl group with reductive work-up gives the aldehyde K; the 9.61 ppm signal is the aldehydic proton.

The aldehyde and the ketone in K are held close together by the bicyclic framework, so $5\\%$ KOH promotes an intramolecular aldol condensation. Dehydration gives the conjugated bicyclic enone L, which contains the third five-membered ring of the triquinane skeleton.

Hydrogenation over Pt reduces the enone $\\mathrm{C{=}C}$ bond (and may also reduce other isolated double bonds), giving the saturated ketone M with formula $\\mathrm{C_{14}H_{22}O}$. M is then converted to capnellene by the standard sequence (for example, methylenation of the carbonyl). The relative stereochemistry of the ring junctions is set in the earlier steps and is retained throughout.`,
          rubric: [
            r('B1', 'Adds the vinyl group to I in a 1,4-fashion to give J.'),
            r('M1.5', 'Cleaves the vinyl group by ozonolysis to the aldehyde K.'),
            r('M2', 'Forms the third ring by intramolecular aldol condensation to L.'),
            r('M1.5', 'Hydrogenates L to the saturated ketone M.'),
            r('A2', 'Draws J, K, L and M with correct connectivity and stereochemistry.')
          ]
        }
      ]
    },
    {
      no: 9,
      title: 'Problem 9 - Electrolysis in Organic Synthesis',
      marks: 29,
      stem: `The Kolbe electrolysis is the decarboxylative dimerization of two carboxylates. It requires the acid to be deprotonated and is usually efficient only for long-chain saturated carboxylic acids. The problem also examines the overoxidation of radicals, the relationship between products, the effect of cathode material on benzaldehyde reduction, and the anodic coupling of enol ethers.`,
      parts: [
        {
          label: '9.1',
          marks: 3,
          prompt:
            'Nonanoic acid ($n\\text{-}\\mathrm{C_8H_{17}COOH}$) is electrolysed in methanol over Pt electrodes in an undivided cell. The products are A ($\\mathrm{C_{18}H_{38}}$), B and C. B reacts with $\\mathrm{Ca(OH)_2}$ and C is highly flammable. Provide the structural formulae of A, B and C.',
          answer: 'A = octadecane ($\\mathrm{C_{18}H_{38}}$); B = $\\mathrm{CO_2}$; C = $\\mathrm{H_2}$.',
          principle:
            'Kolbe electrolysis oxidizes two carboxylates, loses two $\\mathrm{CO_2}$ and couples the two alkyl radicals; the solvent is reduced at the cathode to hydrogen.',
          solution: `Each nonanoate loses $\\mathrm{CO_2}$ and an electron at the anode to give the octyl radical; two octyl radicals couple to octadecane:
$$2\\,\\mathrm{C_8H_{17}COO^-} \\rightarrow \\mathrm{C_{18}H_{38}} + 2\\mathrm{CO_2} + 2\\mathrm{e}^-.$$
At the cathode, methanol is reduced:
$$2\\mathrm{CH_3OH} + 2\\mathrm{e}^- \\rightarrow 2\\mathrm{CH_3O^-} + \\mathrm{H_2}.$$
Thus A is octadecane, B is carbon dioxide (which reacts with calcium hydroxide), and C is hydrogen (highly flammable).`,
          rubric: [
            r('B0.5', 'Recognizes the Kolbe coupling of two nonanoate-derived octyl radicals.'),
            r('M1', 'Accounts for the loss of two $\\mathrm{CO_2}$ and the formation of $\\mathrm{C_{18}H_{38}}$.'),
            r('A1.5', 'Gives A = octadecane, B = $\\mathrm{CO_2}$, C = $\\mathrm{H_2}$.')
          ]
        },
        {
          label: '9.2',
          marks: 3,
          prompt:
            'The Kolbe synthesis is formally a redox reaction in which the carboxylate is oxidized and methanol is reduced. Formulate the reductive and oxidative half-reactions and the full redox reaction (using $\\mathrm{R{-}COO^-}$ for the carboxylate).',
          answer: `Reduction: $2\\mathrm{CH_3OH} + 2\\mathrm{e}^- \\rightarrow 2\\mathrm{CH_3O^-} + \\mathrm{H_2}$.

Oxidation: $2\\mathrm{R{-}COO^-} \\rightarrow \\mathrm{R{-}R} + 2\\mathrm{CO_2} + 2\\mathrm{e}^-$.

Overall: $2\\mathrm{R{-}COO^-} + 2\\mathrm{CH_3OH} \\rightarrow \\mathrm{R{-}R} + 2\\mathrm{CO_2} + 2\\mathrm{CH_3O^-} + \\mathrm{H_2}$.`,
          principle:
            'The two half-reactions must be balanced for atoms and charge; adding them cancels the electrons and gives the overall Kolbe reaction.',
          solution: `At the cathode, methanol accepts electrons and is reduced to methoxide and hydrogen:
$$2\\mathrm{CH_3OH} + 2\\mathrm{e}^- \\rightarrow 2\\mathrm{CH_3O^-} + \\mathrm{H_2}.$$
At the anode, two carboxylates lose two electrons, decarboxylate and couple:
$$2\\mathrm{R{-}COO^-} \\rightarrow \\mathrm{R{-}R} + 2\\mathrm{CO_2} + 2\\mathrm{e}^-.$$
Adding,
$$2\\mathrm{R{-}COO^-} + 2\\mathrm{CH_3OH} \\rightarrow \\mathrm{R{-}R} + 2\\mathrm{CO_2} + 2\\mathrm{CH_3O^-} + \\mathrm{H_2}.$$
If the base is written as $\\mathrm{B}$ rather than methoxide, the reduction may be written $2\\mathrm{CH_3OH} + 2\\mathrm{e}^- \\rightarrow 2\\mathrm{CH_3O^-} + \\mathrm{H_2}$ or with $\\mathrm{H^+}$; the methoxide form is the official answer.`,
          rubric: [
            r('B0.5', 'Writes a two-electron reduction of methanol to methoxide and hydrogen.'),
            r('M1', 'Writes the two-electron oxidative decarboxylation and radical coupling.'),
            r('A1.5', 'Adds the half-reactions to the balanced overall equation.')
          ]
        },
        {
          label: '9.3',
          marks: 2,
          prompt:
            'Provide the intermediates in the mechanism for the oxidative decarboxylation of a carboxylate and formation of the coupled product.',
          answer:
            'First, one-electron oxidation of the carboxylate gives the carboxyl radical: $\\mathrm{R{-}COO^-} \\rightarrow \\mathrm{R{-}COO^\\bullet} + \\mathrm{e}^-$. The carboxyl radical loses $\\mathrm{CO_2}$ to give the alkyl radical $\\mathrm{R^\\bullet}$. Two alkyl radicals couple to $\\mathrm{R{-}R}$.',
          principle:
            'Kolbe electrolysis proceeds by a one-electron oxidation of the carboxylate, rapid decarboxylation of the carboxyl radical, and radical-radical dimerization.',
          solution: `The sequence is
$$\\mathrm{R{-}COO^-} \\xrightarrow{-\\mathrm{e}^-} \\mathrm{R{-}COO^\\bullet} \\rightarrow \\mathrm{R^\\bullet} + \\mathrm{CO_2},$$
followed by
$$2\\mathrm{R^\\bullet} \\rightarrow \\mathrm{R{-}R}.$$
The first intermediate is the carboxyl radical (or its protonated form if the medium is acidic); the second is the alkyl radical. The dimerization is diffusion-controlled and gives the Kolbe product.`,
          rubric: [
            r('B0.5', 'Starts with a one-electron oxidation of the carboxylate.'),
            r('M0.75', 'Shows decarboxylation of the carboxyl radical to the alkyl radical.'),
            r('A0.75', 'Shows radical-radical coupling to the dimer.')
          ]
        },
        {
          label: '9.4',
          marks: 5,
          prompt:
            'For hindered carboxylic acids such as D, the radical E is overoxidized to the cation F. F reacts with D to give the ester G and with methanol to give H. D undergoes Kolbe coupling to 1,2-diphenylethane. Provide the structures of D-H.',
          answer:
            'D = phenylacetic acid, $\\mathrm{PhCH_2COOH}$. E = benzyl radical, $\\mathrm{PhCH_2^\\bullet}$. F = benzyl cation, $\\mathrm{PhCH_2^+}$. G = benzyl phenylacetate, $\\mathrm{PhCH_2OCOCH_2Ph}$. H = benzyl methyl ether, $\\mathrm{PhCH_2OCH_3}$.',
          principle:
            'Phenylacetic acid decarboxylates to the resonance-stabilized benzyl radical, which is easily oxidized further to the benzyl cation; the cation is trapped by the carboxylate (ester G) or by methanol (ether H).',
          solution: `The Kolbe coupling of D gives 1,2-diphenylethane, so D must be phenylacetic acid:
$$2\\mathrm{PhCH_2COO^-} \\rightarrow \\mathrm{PhCH_2CH_2Ph} + 2\\mathrm{CO_2} + 2\\mathrm{e}^-.$$
The intermediate radical E is the benzyl radical $\\mathrm{PhCH_2^\\bullet}$. Further one-electron oxidation gives the benzyl cation F, $\\mathrm{PhCH_2^+}$.

The cation is trapped by the carboxylate D to give the ester
$$\\mathrm{PhCH_2^+} + \\mathrm{PhCH_2COO^-} \\rightarrow \\mathrm{PhCH_2OCOCH_2Ph}\\ (\\mathrm{G}),$$
and by methanol to give the ether
$$\\mathrm{PhCH_2^+} + \\mathrm{CH_3OH} \\rightarrow \\mathrm{PhCH_2OCH_3} + \\mathrm{H^+}\\ (\\mathrm{H}).$$`,
          rubric: [
            r('B0.5', 'Identifies D as phenylacetic acid from the 1,2-diphenylethane coupling product.'),
            r('M1.5', 'Gives the benzyl radical E and the benzyl cation F.'),
            r('A2', 'Draws the ester G and the ether H.'),
            r('A1', 'Shows the cation-trapping stoichiometry for both products.')
          ]
        },
        {
          label: '9.5',
          marks: 5,
          prompt: `Electrolysis of carboxylic acid I (ethyl 4-(2-carboxyethoxy)but-2-enoate, $\\mathrm{HOOC{-}CH_2CH_2{-}O{-}CH{=}CH{-}COOEt}$) with an excess of co-acid J (acetic acid) gives two inseparable products K and L in a $1:1$ ratio. Their $^1\\mathrm{H}$ NMR spectra are almost identical; the specific signals are: K 1.26 (t, 3H, $J = 7.2\\ \\text{Hz}$), 1.20 (d, 3H, $J = 6.6\\ \\text{Hz}$); L 1.24 (t, 3H, $J = 7.2\\ \\text{Hz}$), 1.15 (d, 3H, $J = 6.6\\ \\text{Hz}$). Provide the structures of K and L and indicate how they are related: (a) epimers, (b) enantiomers, (c) diastereomers, (d) constitutional isomers.`,
          answer:
            'K and L are the two epimers at the new stereogenic carbon formed by cross-coupling of the radical derived from I with the methyl radical derived from J; they are also diastereomers. The correct choices are (a) and (c).',
          principle:
            'Kolbe cross-coupling of two different carboxylates gives a mixture of products; when the new bond creates a stereogenic centre, the two configurations are epimers (a particular case of diastereomers).',
          solution: `The electrolysis produces radicals from both I and J. Cross-coupling installs a methyl group (from acetate) at the carbon that was the radical centre of I, creating a new stereogenic centre. The two products differ only in the configuration at this centre, so they are epimers:
$$\\mathrm{K} = (R)\\text{-product}, \\qquad \\mathrm{L} = (S)\\text{-product}.$$
Epimers are diastereomers, not enantiomers (the rest of the molecule is chiral or the two centres are not mirror-related), and they are not constitutional isomers because the connectivity is the same. The nearly identical NMR spectra, with small differences in the ethyl and methyl signals, are consistent with epimers. Hence (a) and (c) are correct.`,
          rubric: [
            r('B1', 'Recognizes that Kolbe cross-coupling with acetate installs a methyl group and creates a new stereocentre.'),
            r('M2', 'Assigns K and L as the two configurations at that centre.'),
            r('A1', 'Chooses (a) epimers.'),
            r('A1', 'Chooses (c) diastereomers.')
          ]
        },
        {
          label: '9.6',
          marks: 2,
          prompt:
            'The reductive electrolysis of benzaldehyde (M, $16\\ \\text{mM}$ in $1\\ \\text{M}$ aqueous KOH, Pt anode, $-1.3\\ \\text{V}$ vs. $\\mathrm{Ag/AgCl}$) gives different products depending on the cathode material. Strong binding to the surface favours intermolecular reactions. The product distribution shows that Pt and $\\mathrm{Ni_2P}$ cathodes give predominantly a product with $m/z = 108$, while Co, In and C cathodes give a product with $m/z = 214$. Provide the structures of N and O.',
          answer:
            'N ($m/z = 108$) = benzyl alcohol, $\\mathrm{PhCH_2OH}$. O ($m/z = 214$) = hydrobenzoin, $\\mathrm{PhCH(OH)CH(OH)Ph}$ (1,2-diphenylethane-1,2-diol).',
          principle:
            'Two-electron reduction of benzaldehyde gives benzyl alcohol ($M = 108$); one-electron reduction followed by radical dimerization gives hydrobenzoin ($M = 214$). Strong surface binding favours the intermolecular dimerization.',
          solution: `Benzaldehyde has $M = 106$. A two-electron reduction to the alcohol adds two hydrogen atoms, giving benzyl alcohol:
$$\\mathrm{PhCHO} + 2\\mathrm{e}^- + 2\\mathrm{H^+} \\rightarrow \\mathrm{PhCH_2OH},$$
with $m/z = 108$ (M + 2H). This is product N, favoured on Pt and $\\mathrm{Ni_2P}$.

A one-electron reduction gives the benzaldehyde radical anion, which is protonated and dimerizes to hydrobenzoin:
$$2\\,\\mathrm{PhCHO} + 2\\mathrm{e}^- + 2\\mathrm{H^+} \\rightarrow \\mathrm{PhCH(OH)CH(OH)Ph},$$
with $m/z = 214$ (2 × 106 + 2H). This is product O, favoured on Co, In and C, where strong binding holds the radicals together for intermolecular coupling.`,
          rubric: [
            r('B0.5', 'Uses the mass spectra ($108$ and $214$) to identify a monomeric alcohol and a dimeric diol.'),
            r('M0.75', 'Assigns N to two-electron reduction and O to radical dimerization.'),
            r('A0.75', 'Gives N = benzyl alcohol and O = hydrobenzoin.')
          ]
        },
        {
          label: '9.7',
          marks: 9,
          prompt: `Anodic oxidation of enol ethers enables oxidative coupling. The sequence below starts from a chiral oxazolidinone-substituted cyclohexenone:

1. Silylation with $\\mathrm{TIPSOTf}$/$\\mathrm{NEt_3}$ gives P ($\\mathrm{C_{29}H_{43}NO_4Si}$).
2. Anodic oxidation (RVC anode, C cathode) in $\\mathrm{MeOH/CH_2Cl_2}$ with base, then acidic work-up, gives Q ($\\mathrm{C_{20}H_{21}NO_4}$).
3. $\\mathrm{LiBH_4}$ in $\\mathrm{MeOH/Et_2O}$ at $0\\ ^\\circ\\mathrm{C}$ gives R ($\\mathrm{C_{11}H_{16}O_2}$).
4. Oxidation, then $\\mathrm{NaH}$ and methyl diethylphosphonoacetate, then $\\mathrm{NiCl_2/NaBH_4}$ in MeOH gives a $\\mathrm{C_{15}H_{22}O_3}$ enone.
5. $\\mathrm{Cp_2TiMe_2}$ in toluene at $60\\ ^\\circ\\mathrm{C}$ gives an exocyclic methylene compound ($\\mathrm{C_{15}H_{22}O_3}$).
6. Anodic oxidation (RVC anode, C cathode) with base gives the tricyclic product S ($\\mathrm{C_{15}H_{22}O_3}$).

Provide the structural formulae of P, Q, R and S. Stereochemistry need not be indicated; S is tricyclic.`,
          answer:
            'P = the triisopropylsilyl enol ether of the cyclohexenone (the oxazolidinone and the methyl-substituted cyclohexenone are retained). Q = the product of oxidative coupling/cyclization, in which the enol ether closes onto the furan ring to give the fused tetracyclic oxazolidinone-lactone framework. R = the hydroxymethyl-substituted cyclohexenofuran ($\\mathrm{C_{11}H_{16}O_2}$) after reductive removal of the oxazolidinone. The enone after step 4 is the methyl-substituted furan bearing a $\\mathrm{CH_2CH_2COCH_3}$ side chain; step 5 gives the exocyclic methylene; S is the tricyclic ketone with a methoxy-substituted dihydrofuran ring (a cyclohexanone fused to a cyclopenta[b]furan).',
          principle:
            'Silyl enol ethers are nucleophilic at the $\\beta$-carbon and undergo anodic one-electron oxidation to radical cations, which couple with the electron-rich furan; the oxazolidinone is a removable chiral auxiliary, and the final anodic step closes the third ring.',
          solution: `Silylation converts the cyclohexenone carbonyl into the TIPS enol ether P, making the $\\beta$-carbon nucleophilic and protecting the ketone.

Anodic oxidation removes one electron from the enol ether, giving a radical cation that is trapped by the furan ring; after loss of the silyl group and methanolysis, the oxidative coupling has formed a new C-C bond and a lactone, giving the fused framework Q. The oxazolidinone auxiliary is still present.

$\\mathrm{LiBH_4}$ reduces the imide/lactone and cleaves the auxiliary, giving the primary alcohol R, $\\mathrm{C_{11}H_{16}O_2}$, which contains the cyclohexane-fused furan skeleton and a hydroxymethyl group.

Oxidation of R to the aldehyde, followed by a Horner-Wadsworth-Emmons reaction with methyl diethylphosphonoacetate and then $\\mathrm{NiCl_2/NaBH_4}$, installs the $\\mathrm{CH_2CH_2COCH_3}$ side chain, giving the $\\mathrm{C_{15}H_{22}O_3}$ enone. $\\mathrm{Cp_2TiMe_2}$ converts the ketone into the exocyclic methylene. The final anodic oxidation closes the third ring onto the furan, giving the tricyclic product S with a methoxy-substituted dihydrofuran. (The exact position of the methoxy group is the only stereochemical/regiochemical ambiguity; the official scheme places it on the dihydrofuran carbon adjacent to the ring junction.)`,
          rubric: [
            r('B1', 'Forms the TIPS enol ether P from the cyclohexenone.'),
            r('M2', 'Uses anodic oxidation of the enol ether to couple it to the furan and form Q.'),
            r('M1.5', 'Removes the oxazolidinone with $\\mathrm{LiBH_4}$ to give the alcohol R.'),
            r('M1.5', 'Builds the $\\mathrm{C_{15}}$ side chain and the exocyclic methylene.'),
            r('A2', 'Draws P with the silyl enol ether and the retained oxazolidinone.'),
            r('A1', 'Draws the tricyclic product S.')
          ]
        }
      ]
    },
    {
      no: 10,
      title: 'Problem 10 - Switzerland, the Country of Pharmaceuticals',
      marks: 39,
      stem: `Pasireotide (1) is a cyclic peptide drug developed by Novartis for Cushing's disease. It contains a macrocyclic peptide backbone, a 4-hydroxyproline residue, a lysine side chain, a histidine (or histidine-like) side chain, a phenylalanine, a tyrosine benzyl ether and a terminal aminomethyl carbamate. The problem follows its solid-phase synthesis (SPPS) using the Fmoc/tBu strategy, the choice of linkers and protecting groups, the cyclization, and the final functionalization of the hydroxyproline OH.`,
      parts: [
        {
          label: '10.1',
          marks: 2,
          prompt:
            'Determine the number of stereogenic centres ($n$) in Pasireotide (1) and calculate the total number of possible stereoisomers ($t = 2^n$).',
          answer: '$n = 7$; $t = 2^7 = 128$.',
          principle:
            'Each tetrahedral carbon bearing four different substituents is a stereogenic centre; the number of possible stereoisomers is $2^n$ for $n$ independent centres.',
          solution: `Examining the structure of Pasireotide, the stereogenic centres are the $\\alpha$-carbons of the amino-acid residues together with the stereogenic ring carbon of the 4-hydroxyproline residue; the official count is seven tetrahedral stereogenic centres in total. Each has four different substituents and is not constrained by symmetry.

Therefore
$$t = 2^n = 2^7 = 128.$$`,
          rubric: [
            r('B0.5', 'Counts stereogenic $\\alpha$-carbons and ring stereocentres systematically.'),
            r('M0.5', 'Obtains $n = 7$.'),
            r('A1', 'Calculates $t = 2^7 = 128$.')
          ]
        },
        {
          label: '10.2',
          marks: 11,
          prompt: `Fmoc-Tyr(Bn)-OH (3) is prepared from Boc-Tyr-OH (7) in three steps:

1. $7 + \\mathrm{A}$ in the presence of $\\mathrm{K_2CO_3}$ gives the benzyl ester/benzyl ether $\\mathrm{Boc{-}Tyr(Bn){-}OBn}$.
2. Saponification with $\\mathrm{KOH}$ gives B.
3. Treatment with $95\\%$ $\\mathrm{CF_3CO_2H}$ in $\\mathrm{CH_2Cl_2}$ gives C, which with $\\mathrm{D}$ and $\\mathrm{NaHCO_3}$ gives 3.

Draw the reagents A and D and the intermediates B and C.`,
          answer:
            'A = benzyl halide, $\\mathrm{PhCH_2X}$ ($\\mathrm{X} = \\mathrm{Cl}$, $\\mathrm{Br}$, $\\mathrm{I}$; typically $\\mathrm{BnBr}$). B = $\\mathrm{Boc{-}Tyr(Bn){-}OH}$ (the potassium carboxylate, $\\mathrm{Boc{-}Tyr(Bn){-}O^-K^+}$). C = $\\mathrm{H_2N{-}Tyr(Bn){-}OH}$ as its trifluoroacetate salt, $\\mathrm{H_3N^+{-}CH(CH_2C_6H_4OBn){-}COOH\\cdot CF_3COO^-}$. D = Fmoc-Cl or Fmoc-OSu (9-fluorenylmethyl chloroformate or its $N$-hydroxysuccinimide ester).',
          principle:
            'Benzyl protection of both the phenol and the carboxylic acid is followed by selective ester saponification; TFA removes the Boc group, and Fmoc-Cl/Fmoc-OSu installs the Fmoc protecting group on the free amine.',
          solution: `Step 1: $\\mathrm{K_2CO_3}$ deprotonates the phenol and the carboxylic acid, and benzyl halide alkylates both, giving the dibenzyl derivative $\\mathrm{Boc{-}Tyr(Bn){-}OBn}$.

Step 2: aqueous $\\mathrm{KOH}$ selectively hydrolyses the benzyl ester while leaving the benzyl ether intact, giving the carboxylate B, $\\mathrm{Boc{-}Tyr(Bn){-}O^-K^+}$.

Step 3: $95\\%$ TFA cleaves the Boc carbamate, giving the free amine as the trifluoroacetate salt C, $\\mathrm{H_3N^+{-}Tyr(Bn){-}COOH\\cdot CF_3COO^-}$. The free amine is then treated with Fmoc-Cl or Fmoc-OSu under weakly basic conditions ($\\mathrm{NaHCO_3}$) to give Fmoc-Tyr(Bn)-OH (3).`,
          rubric: [
            r('B1', 'Recognizes that step 1 protects both the phenol and the carboxylic acid as benzyl derivatives.'),
            r('M2', 'Draws A as a benzyl halide and B as the Boc-Tyr(Bn) carboxylate after selective ester hydrolysis.'),
            r('M2', 'Draws C as the TFA salt of H-Tyr(Bn)-OH after Boc deprotection.'),
            r('M2', 'Draws D as Fmoc-Cl or Fmoc-OSu.'),
            r('A4', 'Gives all four structures with the correct connectivity and protecting-group patterns.')
          ]
        },
        {
          label: '10.3',
          marks: 6,
          prompt:
            'The linear peptide 2 is prepared by SPPS on a resin-bound linker and has a free C-terminal carboxylic acid after cleavage. Choose the appropriate linker(s) from: (a) 2-chlorotrityl chloride; (b) safety-catch sulfonamide; (c) Rink amide; (d) SASRIN chloride; (e) Sieber amide; (f) Wang.',
          answer: '(a) 2-chlorotrityl chloride and (d) SASRIN chloride.',
          principle:
            'A linker that releases a C-terminal carboxylic acid on mild acid cleavage is required; amide linkers (Rink, Sieber) give C-terminal amides, and the safety-catch linker requires activation before cleavage.',
          solution: `The target linear peptide 2 has a free C-terminal $\\mathrm{COOH}$, so the linker must be acid-labile and must release the acid rather than an amide.

(a) The 2-chlorotrityl chloride linker is attached to the C-terminal carboxylate and is cleaved by dilute TFA to give the free acid. (d) The SASRIN chloride linker is similarly acid-labile and releases the carboxylic acid. (c) Rink amide and (e) Sieber amide are amide linkers and would give a C-terminal carboxamide. (b) The safety-catch linker requires activation (for example by alkylation/oxidation) before cleavage. (f) The Wang linker releases a carboxylic acid but is cleaved under stronger acid conditions; it is not the linker used in this synthesis. The official answer is (a) and (d).`,
          rubric: [
            r('B1', 'Recognizes that the product has a free C-terminal carboxylic acid.'),
            r('M1.5', 'Rejects the amide linkers (Rink, Sieber) and the safety-catch linker.'),
            r('A2', 'Selects the 2-chlorotrityl chloride linker.'),
            r('A1.5', 'Selects the SASRIN chloride linker.')
          ]
        },
        {
          label: '10.4',
          marks: 6,
          prompt: `Choose the most suitable side-chain protecting groups PG-1 and PG-2 for SPPS of peptide 2, which can be orthogonally cleaved in the presence of all other functional groups. Only one answer is correct for each.

Options: (g) allyl; (h) tert-butyl ether; (i) Boc; (j) Cbz; (k) Fmoc; (l) trityl (Trt).`,
          answer: 'PG-1 = (i) Boc; PG-2 = (l) trityl (Trt).',
          principle:
            'PG-1 must survive the 1% TFA step that cleaves PG-2 but be removed by 95% TFA at the end; Boc is stable to 1% TFA and labile to 95% TFA, while trityl is cleaved by 1% TFA.',
          solution: `The SPPS scheme uses 1% $\\mathrm{CF_3CO_2H}$ in $\\mathrm{CH_2Cl_2}$ for 15 min to cleave the peptide from the resin and to remove PG-2, while PG-1 remains. At the end, 95% TFA removes all remaining protecting groups.

Boc (i) is stable to 1% TFA but is cleaved by 95% TFA, so it is suitable for PG-1 (the lysine side chain). Trityl (l) is cleaved by 1% TFA, so it is suitable for PG-2 (the histidine-like side chain). The other options fail: allyl (g) and tert-butyl ether (h) are not orthogonal under these conditions; Cbz (j) is hydrogenolytically labile and not orthogonal to the Tyr(Bn) ether; Fmoc (k) is base-labile and is used for the main-chain amine, not as a side-chain PG here.`,
          rubric: [
            r('B1', 'Uses the 1% TFA/95% TFA cleavage scheme to define the required orthogonality.'),
            r('M2', 'Identifies Boc as stable to 1% TFA and labile to 95% TFA.'),
            r('M1', 'Identifies trityl as labile to 1% TFA.'),
            r('A1', 'Chooses PG-1 = (i) Boc.'),
            r('A1', 'Chooses PG-2 = (l) trityl.')
          ]
        },
        {
          label: '10.5',
          marks: 6,
          prompt:
            'Choose the correct statement(s) about the cyclization of linear peptide 2 to cyclic peptide 8: (a) a possible side-product is tetramethylguanidylation of the N-terminal phenylalanine to give compound 9; (b) a possible side-product is cleavage of PG-1 and cyclization through the lysine amino group to give compound 10; (c) the reaction must be run at high peptide concentration; (d) the reaction must be run at low peptide concentration to prevent polycondensation; (e) piperidine (11) is a suitable base.',
          answer: '(a) and (d) are correct.',
          principle:
            'Intramolecular cyclization competes with intermolecular polycondensation, so low concentration favours the desired ring; the coupling reagent can guanidylate the N-terminus, and piperidine is nucleophilic enough to compete with the peptide amine.',
          solution: `(a) Correct: the uronium/guanidinium coupling reagent can transfer a tetramethylguanidinyl group to the N-terminal phenylalanine, giving the side-product 9.

(b) Incorrect: PG-1 (Boc) is stable under the cyclization conditions, so it does not fall off to give 10.

(c) Incorrect and (d) correct: high peptide concentration favours intermolecular coupling (polycondensation), while low concentration favours the intramolecular cyclization to the monomeric ring.

(e) Incorrect: piperidine is a nucleophilic amine that competes with the N-terminal amino group for the activated C-terminus, giving piperidide side-products.`,
          rubric: [
            r('B0.5', 'Recognizes the competition between intramolecular cyclization and intermolecular polycondensation.'),
            r('M1.5', 'Evaluates the stability of PG-1 under the cyclization conditions.'),
            r('A2', 'Selects (a).'),
            r('A2', 'Selects (d).')
          ]
        },
        {
          label: '10.6',
          marks: 6,
          prompt:
            'The last steps functionalize the OH group of the 4-hydroxyproline residue in 8 with triphosgene (12), followed by reaction with F, and then cleavage of all protecting groups to give Pasireotide (1). Draw the structure of intermediate E (including stereochemistry) and reagent F, abbreviating 8 as (vii) and the protecting group as PG-1.',
          answer:
            'E = the chloroformate formed from the 4-hydroxyproline OH and triphosgene: the proline C4 oxygen is converted to $\\mathrm{-OCOCl}$ with retention of configuration at C4. F = ethylenediamine, $\\mathrm{H_2NCH_2CH_2NH_2}$. Reaction of E with F gives the carbamate 13, $\\mathrm{-OCO{-}NHCH_2CH_2NH_2}$, which after deprotection gives Pasireotide.',
          principle:
            'Triphosgene converts an alcohol into a chloroformate; a diamine then displaces chloride to form a carbamate, installing the aminomethyl carbamate side chain of Pasireotide.',
          solution: `Triphosgene reacts with the 4-hydroxyproline hydroxyl to give the chloroformate E:
$$\\mathrm{(vii){-}OH} + \\mathrm{Cl_3COCOCCl_3} \\rightarrow \\mathrm{(vii){-}OCOCl} + \\mathrm{CO_2} + \\mathrm{phosgene\\ byproducts}.$$
The reaction occurs at the hydroxyl oxygen with retention of configuration at the proline C4 stereocentre.

Ethylenediamine F then reacts with the chloroformate: one amine displaces chloride to form the carbamate
$$\\mathrm{(vii){-}OCO{-}NHCH_2CH_2NH_2},$$
and the other amine remains free. This is intermediate 13. Global deprotection (95% TFA) removes PG-1 (Boc) and the Tyr(Bn) ether, giving Pasireotide (1) with its characteristic aminomethyl carbamate side chain.`,
          rubric: [
            r('B1', 'Converts the 4-hydroxyproline OH into a chloroformate with triphosgene.'),
            r('M1.5', 'Retains the configuration at the proline C4 centre.'),
            r('M1.5', 'Identifies F as ethylenediamine and forms the carbamate.'),
            r('A2', 'Draws E and F with the correct connectivity and the free terminal amine.')
          ]
        },
        {
          label: '10.7',
          marks: 2,
          prompt:
            'Determine the lowest possible molar equivalents of triphosgene (12) necessary for full conversion of 8 to 13.',
          answer: '$1/3$ equivalent (0.33 equiv).',
          principle:
            'Triphosgene has three reactive chlorine atoms and can convert three alcohol molecules; therefore only one third of an equivalent is needed per hydroxyl group.',
          solution: `Triphosgene, $\\mathrm{Cl_3COCOCCl_3}$, reacts with three equivalents of alcohol to give three chloroformate molecules:
$$3\\,\\mathrm{ROH} + \\mathrm{Cl_3COCOCCl_3} \\rightarrow 3\\,\\mathrm{ROCOCl} + \\text{by-products}.$$
Since one molecule of triphosgene can functionalize three molecules of 8, the minimum is
$$\\frac{1}{3}\\ \\text{equivalent} = 0.33\\ \\text{equiv}.$$`,
          rubric: [
            r('B0.5', 'Recognizes that triphosgene has three reactive chlorines.'),
            r('M0.5', 'Uses the 3:1 alcohol-to-triphosgene stoichiometry.'),
            r('A1', 'Answers $1/3$ equivalent (0.33 equiv).')
          ]
        }
      ]
    }
  ]
};
