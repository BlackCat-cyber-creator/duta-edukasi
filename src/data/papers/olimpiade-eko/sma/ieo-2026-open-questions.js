/**
 * Paket Soal Terstruktur: IEO 2026 Economics & Finance Open Questions
 * Source: official IEO 2026 Economics and Finance Open Questions and Solutions
 * (content-inbox/official/ieo/2026-economics-finance-oq-tasks.pdf and
 * ...-oq-solutions.pdf).
 * All five open questions and all 21 parts are included, in the original order and with
 * the original part labels. The official point allocation printed in the paper is preserved
 * literally (30 marks per question, 150 marks in total); no part was skipped and no mark was
 * inferred. The official marking schemes are condensed into B/M/A rubrics that reproduce the
 * criterion ladders and their partial-credit rules.
 */
const r = (code, text) => ({ code, text });

export default {
  id: 'ieo-2026-open-questions',
  slug: 'ieo-2026-open-questions',
  subject: 'olimpiade-eko',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  competition: 'IEO',
  year: 2026,
  lang: 'en',
  langDisplay: 'EN',
  title: 'IEO 2026 Economics & Finance Open Questions',
  topic:
    'Mikroekonomi dan keuangan IEO 2026: monopoli ekspor AI dengan eksternalitas keamanan, biaya pengelolaan reksa dana dan closet indexing, keunggulan komparatif desain dan manufaktur chip, utilitas dengan aversion ketimpangan serta kontribusi barang publik, dan lokasi pusat data AI di Bumi versus orbit.',
  totalMarks: 150,
  instructions: `This paper reproduces all five Open Questions of the official IEO 2026 Economics and Finance Open Questions and all 21 parts, in the original order and with the original part labels (a, b, c, ...). The official point allocation printed in the paper is preserved literally: 30 marks for each open question, distributed as Question 1 (a)-(e) 8 + 8 + 4 + 5 + 5, Question 2 (a)-(c) 12 + 12 + 6, Question 3 (a)-(d) 6 + 7 + 9 + 8, Question 4 (a)-(e) 6 + 6 + 6 + 6 + 6, and Question 5 (a)-(d) 6 + 9 + 8 + 7, for a total of 150 marks. No part was skipped and no mark was inferred; every part has an explicit official score.

All data needed to answer the questions are stated in the prompts. The original paper contains no figure that is required for a part; the orbital and data-centre descriptions are entirely verbal. Monetary amounts that the original printed with a dollar sign are written here as USD (for example, USD 2,000 and USD 1,500/kg) to avoid any ambiguity with the mathematics delimiters. Amounts in pounds are written with the pound sign.

Questions 1-5 are open-response questions. Show your method: the rubrics use B codes for a condition, principle or setup, M codes for a method or intermediate step, and A codes for a result or conclusion, and they follow the official partial-credit ladders (including error-carried-forward credit where the official scheme allows it). A bare correct number without visible method earns at most the answer point of the relevant criterion.`,
  source: {
    org: 'IEO (International Economics Olympiad)',
    file: 'IEO 2026 Economics & Finance Open Questions',
    license: 'Official IEO paper',
    url: 'https://ieo-official.org/prepare'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'The Model That Could Not Cross the Border',
      marks: 30,
      stem: `Frontier AI systems are dual-use technologies: they may help firms improve productivity, but at the same time they may help foreign users discover and exploit vulnerabilities or attempt to replicate some of the model's capabilities or extract sensitive information from it.

Country A's firm AlphaAI owns the best AI model and sells monitored access to entities in Country B (one unit = one standardized access contract during the policy period). Country B's inverse demand is
$$P = 100 - Q.$$
AlphaAI's marginal cost is 20 and it is a foreign monopolist in Country B.

The government of Country A believes exports create an expected national-security external cost
$$E(Q) = 8Q + \\frac{Q^2}{2},$$
where $8Q$ captures ordinary misuse risk, while $Q^2/2$ is due to risks rising disproportionately with scale, e.g. jailbreaks.

Country A defines welfare as: AlphaAI profit + government license revenue − external cost.`,
      parts: [
        {
          label: 'a',
          marks: 8,
          prompt:
            'Suppose exports are unregulated. With unregulated exports, find AlphaAI\'s profit, the external cost, and Country A\'s welfare. Is a complete export ban better for Country A compared to unregulated exports? Explain.',
          answer:
            '$Q = 40$, $P = 60$, profit $= 1600$, $E(40) = 1120$, and $W = 480$. A complete ban gives $W_{\\text{ban}} = 0$, so unregulated exports are better for Country A: the domestic profit captured exceeds the national-security externality, so a ban destroys more surplus than the risk it removes.',
          principle:
            'A foreign monopolist equates marginal revenue with marginal cost, and Country A\'s welfare adds the domestic profit and any license revenue while subtracting the external cost; a ban must therefore be compared with the positive welfare under laissez-faire, not with zero profit alone.',
          solution: `With $P = 100 - Q$, AlphaAI's profit is
$$\\pi(Q) = (100 - Q)Q - 20Q.$$
Marginal revenue is $MR = 100 - 2Q$, so $MR = MC = 20$ gives
$$100 - 2Q = 20 \\quad\\Longrightarrow\\quad Q = 40, \\qquad P = 100 - 40 = 60.$$
Profit is
$$\\pi = (60 - 20)\\cdot 40 = 1600.$$
The external cost is
$$E(40) = 8\\cdot 40 + \\frac{40^2}{2} = 320 + 800 = 1120,$$
so Country A's welfare is
$$W = 1600 + 0 - 1120 = 480.$$
Under a complete ban $Q = 0$, so profit, government revenue and external cost are all zero and $W_{\\text{ban}} = 0$. Since $480 > 0$, unregulated exports are better than a ban: even at the monopoly quantity, the profit captured by the domestic firm exceeds the security externality. Country B's consumer surplus is irrelevant because Country A's welfare definition excludes foreign consumers.`,
          rubric: [
            r('B1', 'Sets up the monopolist problem with inverse demand $P = 100 - Q$ and profit $\\pi = (100 - Q)Q - 20Q$ (or equivalently $MR = MC$).'),
            r('M1', 'Applies the first-order condition $100 - 2Q = 20$.'),
            r('A1', 'Obtains $Q = 40$ and $P = 60$.'),
            r('A1', 'Computes profit $(60 - 20)\\cdot 40 = 1600$.'),
            r('B1', 'Computes both terms of the external cost, $8\\cdot 40$ and $40^2/2$.'),
            r('A1', 'Obtains $E(40) = 1120$ and hence $W = 1600 + 0 - 1120 = 480$.'),
            r('A1', 'Shows that a ban gives $Q = 0$, zero profit, zero revenue and zero external cost, so $W_{\\text{ban}} = 0$.'),
            r('A1', 'Concludes that unregulated exports are preferable because $480 > 0$, explaining that domestic profit exceeds the security externality; a ranking that contradicts the contestant\'s own numbers earns nothing.')
          ]
        },
        {
          label: 'b',
          marks: 8,
          prompt:
            'Instead of a ban, suppose Country A requires AlphaAI to buy one export license for every unit of access sold abroad. Find the per-unit license fee that maximizes Country A\'s welfare. Compare this policy with both unregulated exports and a complete ban on profit, government revenue, welfare, and the external cost.',
          answer:
            'The optimal fee is $t^* = 32$ per unit, with $Q^* = 24$, $P = 76$, profit $= 576$, government revenue $= 768$, $E = 480$ and $W = 864$. The license dominates both alternatives: $864 > 480 > 0$. Relative to laissez-faire the external cost is cut by more than half and welfare rises, although the firm\'s profit falls from 1600 to 576.',
          principle:
            'The license fee raises AlphaAI\'s effective marginal cost, so the firm responds with $Q(t) = 40 - t/2$. Because the fee is a pure transfer inside Country A, welfare can be written as $(P - 20)Q - E(Q)$; maximizing this with respect to $Q$ gives the Pigouvian quantity at which the optimal fee equals the marginal external cost, $t = E\'(Q)$.',
          solution: `With a per-unit fee $t$, AlphaAI's effective marginal cost is $20 + t$, so
$$100 - 2Q = 20 + t \\quad\\Longrightarrow\\quad Q(t) = 40 - \\frac{t}{2},$$
or equivalently $t = 80 - 2Q$. License revenue $tQ$ is a transfer within Country A, so Country A's welfare expressed in terms of $Q$ is
$$W(Q) = (P - 20)Q - E(Q) = (80 - Q)Q - 8Q - \\frac{Q^2}{2} = 72Q - \\frac{3}{2}Q^2.$$
Maximizing,
$$72 - 3Q = 0 \\quad\\Longrightarrow\\quad Q^* = 24,$$
hence
$$t^* = 80 - 2(24) = 32, \\qquad P^* = 100 - 24 = 76.$$
The outcomes at $Q = 24$ are:
- Profit: $(76 - 20 - 32)\\cdot 24 = 24\\cdot 24 = 576$.
- Government revenue: $32\\cdot 24 = 768$.
- External cost: $8\\cdot 24 + 24^2/2 = 192 + 288 = 480$.
- Welfare: $576 + 768 - 480 = 864$.

The three-way comparison is therefore:

| Regime | Profit | Gov. revenue | External cost | Welfare |
| --- | ---: | ---: | ---: | ---: |
| Unregulated | 1600 | 0 | 1120 | 480 |
| License fee $t = 32$ | 576 | 768 | 480 | 864 |
| Complete ban | 0 | 0 | 0 | 0 |

The license dominates both alternatives on welfare ($864 > 480 > 0$). It cuts the external cost by more than half relative to laissez-faire while preserving a positive, monitored export flow; the ban minimizes the externality but destroys all surplus. Profit falls from 1600 to 576: the firm loses and the country gains.`,
          rubric: [
            r('B1', 'Writes the firm\'s response to the fee, $Q(t) = 40 - t/2$ (or $t = 80 - 2Q$), from the effective marginal cost $20 + t$.'),
            r('M1', 'Recognizes that the license revenue $tQ$ is an internal transfer and writes welfare as $W(Q) = (P - 20)Q - E(Q)$ (or uses the equivalent Pigouvian condition $t = E\'(Q)$ together with the firm\'s first-order condition).'),
            r('M1', 'Simplifies the welfare objective to $W(Q) = 72Q - \\frac{3}{2}Q^2$.'),
            r('A1', 'Obtains $Q^* = 24$, $t^* = 32$ and $P = 76$.'),
            r('A1', 'Computes all four outcomes: profit 576, government revenue 768, external cost 480 and welfare 864.'),
            r('M1', 'Constructs the three-way comparison with unregulated exports and the complete ban on profit, revenue, external cost and welfare.'),
            r('A2', 'Ranks the regimes $864 > 480 > 0$ and gives at least one substantive observation: the external cost is more than halved, the firm loses while the country gains, or the ban minimizes the externality but destroys all surplus.')
          ]
        },
        {
          label: 'c',
          marks: 4,
          prompt: `Instead, Country A imposes an export quota equal to the quantity found in part (b). Consider two methods of allocating the quota rights:
(i) the rights are given to AlphaAI for free;
(ii) AlphaAI pays the government, for each unit of quota used, the per-unit fee found in part (b).

Under each method, calculate AlphaAI's profit, government revenue, Country A's welfare, and the external cost. Identify which parameters differ between the two methods and which remain unchanged.`,
          answer:
            'The quota binds at $Q = 24$, so $P = 76$ and $E = 480$ under both methods. (i) Free allocation: profit $= 1344$, revenue $= 0$, $W = 864$. (ii) Paying 32 per unit: profit $= 576$, revenue $= 768$, $W = 864$. Profit and government revenue differ; quantity, price, external cost and total welfare are unchanged, because the quota, not the payment, determines behaviour at the margin and the payment is a pure transfer.',
          principle:
            'A binding quota fixes quantity independently of how the quota rent is distributed. Giving the rights away or charging for them changes only the split of the rent between the firm and the government, not the quantity, price, external cost or total welfare.',
          solution: `The unconstrained monopoly quantity is 40, which exceeds 24, so the quota binds. Hence under both methods
$$Q = 24, \\qquad P = 76, \\qquad E = 8\\cdot 24 + \\frac{24^2}{2} = 480.$$
(i) With free allocation, AlphaAI keeps the whole quota rent:
$$\\pi = (76 - 20)\\cdot 24 = 56\\cdot 24 = 1344, \\qquad \\text{revenue} = 0,$$
$$W = 1344 - 480 = 864.$$
(ii) If AlphaAI pays 32 per unit used, its profit is reduced by $32\\cdot 24 = 768$:
$$\\pi = 1344 - 768 = 576, \\qquad \\text{revenue} = 768,$$
$$W = 576 + 768 - 480 = 864.$$
The two methods differ only in the division of the quota rent of 768 between the firm and the government, i.e. in profit and government revenue. Quantity, price, external cost and total welfare are identical: the quota determines behaviour, and the payment is a transfer rather than a social cost. Method (ii) reproduces the license outcome of part (b) in every respect.`,
          rubric: [
            r('B1', 'Notes that the quota binds because the unconstrained monopoly quantity 40 exceeds 24, so $Q = 24$, $P = 76$ and $E = 480$ under both methods.'),
            r('A1', 'Computes method (i): profit $= (76 - 20)\\cdot 24 = 1344$, revenue $= 0$, welfare $= 864$.'),
            r('A1', 'Computes method (ii): profit $= 1344 - 768 = 576$, revenue $= 768$, welfare $= 864$.'),
            r('A1', 'States that profit and government revenue differ while quantity, price, external cost and welfare are unchanged, because the quota fixes behaviour and the payment is a pure transfer.')
          ]
        },
        {
          label: 'd',
          marks: 5,
          prompt:
            'Alternatively AlphaAI sells a copy of the model weights outright to a foreign firm, for a one-time payment of 900. There would be no license revenue afterwards. Country A\'s government estimates that this sale would create an external cost of 700. Would AlphaAI prefer this to the licensing like in (b)? Would Country A prefer it? Explain.',
          answer:
            'AlphaAI prefers the sale: the licensing regime of part (b) gives it 576, and $900 > 576$. Country A prefers licensing: the sale gives $W_{\\text{sale}} = 900 + 0 - 700 = 200$, which is below $W_{\\text{licensing}} = 864$. The interests diverge because AlphaAI internalizes neither the higher external cost (700 instead of 480) nor the lost license revenue (768); the sale is also irreversible and unmonitored.',
          principle:
            'The firm compares the sale price only with its own licensing profit, while Country A compares total welfare, which includes the external cost and the lost license revenue. A private gain can therefore coexist with a social loss.',
          solution: `AlphaAI's relevant baseline is the licensing regime of part (b), under which it earns 576. The sale pays 900, and $900 > 576$, so AlphaAI prefers to sell the weights.

For Country A, the 900 accrues to a domestic firm and counts in welfare, there is no license revenue, and the external cost is 700:
$$W_{\\text{sale}} = 900 + 0 - 700 = 200.$$
Since $200 < 864 = W_{\\text{licensing}}$, Country A prefers licensing.

The interests diverge because AlphaAI internalizes neither the increase in the external cost (700 instead of 480) nor the loss of government license revenue (768). A further structural point is that selling weights is irreversible and unmonitored: the "monitored access" structure that made controlled exporting relatively safe disappears, which is exactly why the external cost jumps despite the transaction being privately profitable.`,
          rubric: [
            r('B1', 'Takes the licensing profit of part (b), 576, as the correct baseline.'),
            r('A1', 'Concludes that AlphaAI prefers the sale because $900 > 576$.'),
            r('B1', 'Computes Country A\'s sale welfare as $900 - 700 = 200$ (or compares the external cost 700 with 480 and the lost license revenue 768).'),
            r('A1', 'Concludes that Country A prefers licensing because $200 < 864$.'),
            r('A1', 'Explains the divergence: the firm does not internalize the higher external cost or the lost license revenue; the sale is irreversible and removes monitoring. A comparison based only on external costs, with no welfare computation, earns at most the explanation point.')
          ]
        },
        {
          label: 'e',
          marks: 5,
          prompt:
            'After Country A restricts access, Country B builds its own substitute AI model. Give one potential benefit and two potential costs/risks of this response for Country A.',
          answer:
            'Benefit: the security externality tied to AlphaAI\'s model shrinks or disappears, because Country B\'s users no longer probe, jailbreak or extract capabilities from AlphaAI\'s model, and Country A retains its frontier weights. Costs: (1) AlphaAI loses profit and license revenue, and Country B\'s model may later compete in third-country markets, eroding Country A\'s lead; (2) the risk does not vanish but migrates outside Country A\'s monitoring and licensing, so misuse risk may rise and Country A loses access conditionality as a policy lever.',
          principle:
            'Restricting exports closes one externality channel but creates new strategic costs: the foreign substitute can erode the domestic firm\'s market position, and the loss of monitoring can worsen the very risks the restriction was meant to control.',
          solution: `One potential benefit: the security externality from Country A's own exports shrinks or disappears. Country B's users no longer probe, jailbreak or attempt capability extraction from AlphaAI's model, so the risk channel $E(Q)$ tied to that model is closed, and Country A retains its frontier weights domestically.

Two potential costs or risks:
1. **Loss of revenue and market position.** AlphaAI's profit and Country A's license revenue from market B may fall substantially or disappear if Country B substitutes away from AlphaAI, and Country B's substitute may compete with AlphaAI in third-country markets, eroding Country A's technological and commercial lead over time.
2. **Loss of oversight and leverage.** The risk does not vanish; it migrates. Country B's model operates entirely outside Country A's monitoring, licensing and safety controls, so misuse risk may end up higher than under monitored access, and Country A loses the policy lever of access conditionality.

Other creditable answers include weaker safety standards in Country B's model, accelerated indigenous capability development, reduced visibility into Country B's capability level, or the retention of AlphaAI's brand and first-mover advantage.`,
          rubric: [
            r('B1', 'Identifies one valid benefit for Country A from Country B building a substitute model.'),
            r('A1', 'Gives the causal mechanism: the externality channel tied to AlphaAI\'s model closes because Country B no longer probes or extracts from it, and Country A retains its weights.'),
            r('M1', 'Identifies a first cost with a mechanism: lost profit and license revenue, possibly followed by third-market competition that erodes Country A\'s lead.'),
            r('M1', 'Identifies a second, distinct cost with a mechanism: risk migration and lost oversight or leverage, weaker safety standards, or accelerated indigenous capability.'),
            r('A1', 'Frames both costs from Country A\'s perspective and keeps the two channels distinct; two restatements of lost revenue count as one channel.')
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Mutual Funds, Fees, and Closet Indexing',
      marks: 30,
      stem: `A mutual fund pools money from many investors and invests it on their behalf. Some mutual funds are passively managed: they simply track a benchmark, such as a stock index. Other mutual funds are actively managed: the fund manager tries to beat the benchmark by choosing investments.

Mutual fund managers are often paid a management fee equal to a percentage of the fund's assets under management, or AUM.

Suppose investors are risk neutral. They care only about expected return, not about risk. Each investor can always put money into a passive benchmark fund that earns zero excess return. Therefore, an active mutual fund can attract money only if investors expect its net excess return, after management fees, to be at least zero. If expected net excess return is positive, investors are willing to supply unlimited funds to the mutual fund. If expected net excess return is negative, no investor is willing to invest. In equilibrium, if the fund receives any money, its expected net excess return must be exactly zero.

Suppose a fund manager has skill, but there are decreasing returns to scale. If the manager actively manages $x$ billion dollars, the fund generates total gross excess return
$$G(x) = 0.08x - 0.005x^2$$
(billions per period).`,
      parts: [
        {
          label: 'a',
          marks: 12,
          prompt: `Suppose the manager freely sets a fee rate and actively invests all money.
(i) If the fund has $x$ billion dollars under management, what is the maximum fee rate $f(x)$ that investors are willing to pay?
(ii) Which $x$ maximises the manager's fee revenue $f(x)\\cdot x$?
(iii) What fee rate does the manager charge, and how much money does the manager earn in one period?`,
          answer:
            '(i) $f(x) = G(x)/x = 0.08 - 0.005x$. (ii) $x = 8$ billion, because fee revenue equals $G(x)$ and $G\'(x) = 0.08 - 0.01x = 0$. (iii) The manager charges $f(8) = 0.04$, a 4% fee rate, and earns $0.04\\times 8 = 0.32$ billion, i.e. USD 320 million per period.',
          principle:
            'Investors supply funds until the expected net excess return is zero, so the maximum fee rate satisfies $f(x)x = G(x)$. The manager\'s fee revenue is therefore the gross excess return itself, and maximizing it means maximizing $G(x)$ over AUM.',
          solution: `(i) With AUM $x$ and fee rate $f$, the net excess return is $G(x) - f x$. The maximum acceptable fee rate makes this zero:
$$f(x)x = G(x) \\quad\\Longrightarrow\\quad f(x) = \\frac{G(x)}{x} = 0.08 - 0.005x.$$
(ii) Fee revenue is
$$f(x)x = G(x) = 0.08x - 0.005x^2.$$
The manager maximizes the gross excess return itself:
$$G'(x) = 0.08 - 0.01x = 0 \\quad\\Longrightarrow\\quad x = 8\\ \\text{billion}.$$
The second-order condition holds because $G''(x) = -0.01 < 0$.
(iii) At $x = 8$,
$$f(8) = 0.08 - 0.005(8) = 0.04,$$
so the fee rate is 4%. Earnings are
$$f(8)\\cdot 8 = 0.04\\cdot 8 = 0.32\\ \\text{billion} = \\text{USD } 320\\ \\text{million}.$$
Because the zero-net-return condition ties total fees to gross excess return, the manager extracts the entire value of her skill, $G(8) = 0.32$, as fees; investors receive exactly the passive benchmark return.`,
          rubric: [
            r('B1', 'States the zero-net-return participation condition $G(x) - f(x)x = 0$ (equivalently, fee revenue equals gross excess return).'),
            r('B1', 'Explains that in equilibrium investors earn zero net excess return, so the manager can charge up to the average gross excess return per dollar.'),
            r('M2', 'Divides by $x$ to derive $f(x) = G(x)/x = 0.08 - 0.005x$.'),
            r('A1', 'States the correct expression $f(x) = 0.08 - 0.005x$.'),
            r('M1', 'Writes the manager\'s objective as $f(x)x = 0.08x - 0.005x^2$.'),
            r('M1', 'Differentiates to get $G\'(x) = 0.08 - 0.01x$ and sets it to zero.'),
            r('A1', 'Obtains $x = 8$ billion and verifies the second-order condition.'),
            r('A1', 'Obtains $f(8) = 0.04$, i.e. a 4% fee rate.'),
            r('A2', 'Computes earnings $0.04\\times 8 = 0.32$ billion, i.e. USD 320 million per period.'),
            r('A1', 'Interprets the result: the manager captures the entire value of her skill as fees, while investors earn the benchmark return.')
          ]
        },
        {
          label: 'b',
          marks: 12,
          prompt: `Now suppose regulation or market convention fixes the fee at 2 percent of AUM. The manager can actively manage only $x$ billion dollars and put the rest of the fund into the passive benchmark. This is called closet indexing: the fund charges active-management fees on all AUM, while some money is invested passively. Find:
(i) If the manager actively manages $x$ billion dollars, what is the maximum total AUM $Q(x)$ that the fund can attract?
(ii) Which $x$ maximises the manager's fee revenue?
(iii) How much total AUM does the fund attract?
(iv) How much money is invested passively?
(v) How much does the manager earn in fees?`,
          answer:
            '(i) $Q(x) = 50G(x) = 4x - 0.25x^2$. (ii) $x = 8$ billion, because fee revenue $0.02Q(x) = G(x)$ is the same objective as in (a). (iii) $Q(8) = 16$ billion. (iv) $Q - x = 8$ billion is invested passively. (v) Fees $= 0.02\\times 16 = 0.32$ billion, i.e. USD 320 million, exactly as in (a).',
          principle:
            'Fees are charged on all AUM, but gross excess return comes only from the actively managed portion. The participation condition therefore ties total AUM to gross excess return through the fixed fee rate: $0.02Q = G(x)$.',
          solution: `(i) The fund actively manages $x$ and puts $Q - x$ into the passive benchmark, which contributes zero excess return. Gross excess return is still $G(x)$, but fees are charged on all AUM, $0.02Q$. The participation condition $G(x) - 0.02Q = 0$ gives
$$Q(x) = \\frac{G(x)}{0.02} = 50(0.08x - 0.005x^2) = 4x - 0.25x^2.$$
(ii) Fee revenue is
$$0.02Q(x) = G(x) = 0.08x - 0.005x^2,$$
which is identical to the objective in part (a). Maximization therefore gives $x = 8$ again.
(iii) $Q(8) = 4(8) - 0.25(64) = 32 - 16 = 16$ billion of total AUM.
(iv) Passively invested money is $Q - x = 16 - 8 = 8$ billion, i.e. half the fund is closet-indexed.
(v) Fees are $0.02\\cdot 16 = 0.32$ billion, i.e. USD 320 million, exactly as in part (a).

The economic point is that the fee cap does not reduce the manager's income. Because the participation constraint ties total fees to total gross excess return, the manager who cannot raise the fee rate instead inflates the base: she attracts excess AUM and parks it in the index. Closet indexing is the equilibrium response to fee regulation, not a scam that fools investors: investors still earn exactly zero net, but they hold a diluted product. The distortion is real, although distributionally neutral here; what changes is fund size (16 instead of 8), not who gets what.`,
          rubric: [
            r('B1', 'Charges the 2% fee on all AUM, $0.02Q$, while recognizing that gross excess return comes only from the actively managed $x$.'),
            r('B1', 'Writes the participation condition $G(x) - 0.02Q = 0$.'),
            r('M1', 'Solves for $Q(x) = 50G(x) = 4x - 0.25x^2$.'),
            r('A1', 'States the correct expression $Q(x) = 4x - 0.25x^2$.'),
            r('M2', 'Recognizes that fee revenue $0.02Q(x) = G(x)$ is the same objective as in part (a), so the optimum is $x = 8$.'),
            r('A1', 'Obtains $x = 8$.'),
            r('A1', 'Obtains $Q(8) = 16$ billion of total AUM.'),
            r('A1', 'Obtains passive investment $Q - x = 8$ billion.'),
            r('A2', 'Computes fees $0.02\\times 16 = 0.32$ billion (USD 320 million), equal to part (a).'),
            r('A1', 'Explains that the fee cap does not reduce the manager\'s income; the manager inflates the base, and investors still earn zero net.')
          ]
        },
        {
          label: 'c',
          marks: 6,
          prompt:
            'Suppose a fund had very high excess returns during the last period, so a rational investor infers the manager is highly skilled. Should the investor expect positive net excess returns next period? Explain.',
          answer:
            'No. The investor should expect a net excess return of exactly zero. Inferring high skill from past returns is rational, but skill is scarce and its rents accrue to the manager, not to investors. The good signal attracts capital; decreasing returns to scale push gross excess return per dollar down until the marginal investor again earns zero net. Past performance predicts fund flows and manager compensation, not future net returns to investors.',
          principle:
            'Competition among investors, combined with decreasing returns to scale, equalizes expected net returns at zero. Managerial skill determines the size of the fund and the manager\'s fee income, not the net return left for investors.',
          solution: `No. The investor should expect a net excess return of exactly zero. Inferring high skill from past returns is rational, but skill is a scarce resource whose rents accrue to its owner, the manager, not to investors.

Upon the good signal, capital flows into the fund. Because of decreasing returns to scale, gross excess return per dollar falls (and the manager may also raise the fee or dilute the portfolio with passive holdings) until the marginal investor again earns zero net. Past performance therefore predicts fund flows and manager compensation, not future net returns to investors. The absence of net-of-fee return persistence in the data is consistent with managerial skill, because competition among investors, not lack of skill, drives net returns to zero.`,
          rubric: [
            r('A2', 'Answers no: the expected net excess return next period is zero.'),
            r('M3', 'Gives the flow mechanism: the good signal attracts capital inflows, and decreasing returns to scale (or a fee increase or passive dilution) push the gross return per dollar down until the net return is again zero.'),
            r('A1', 'States the incidence of skill rents: the manager, not investors, captures the value of skill; past performance predicts flows and manager income, not investor net returns.')
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Designed Here, Assembled There',
      marks: 30,
      stem: `A finished chip requires one design blueprint (D) and one manufactured component (C): chips = min(D, C). Each worker performs one activity, and may divide working time between activities. Per period:
- an engineer produces 2 blueprints or 1 component;
- a machinist produces 1 blueprint or 3 components.

There are two countries in the world: Northia and Fabrica. Northia has 60 engineers and 20 machinists. Fabrica has 20 engineers and 60 machinists. Countries consume only finished chips, assembled domestically.`,
      parts: [
        {
          label: 'a',
          marks: 6,
          prompt:
            'Each country lives in autarky. Find the maximum number of chips each country can produce. Explain why the opportunity cost of blueprints in terms of components is increasing in each country, even though every individual worker has constant productivity.',
          answer:
            'Northia can produce 80 chips; Fabrica can produce 75 chips. In each country, blueprints are first supplied by engineers, whose opportunity cost is 0.5 component per blueprint, and only then by machinists, whose opportunity cost is 3 components per blueprint. As more blueprints are wanted, the country must shift from the low-cost to the high-cost supplier, so the opportunity cost rises and the PPF is kinked. The cause is heterogeneous resources, not diminishing productivity of any individual worker.',
          principle:
            'With fixed worker productivities, the production possibility frontier is built from the comparative advantage of each worker type. The maximum chip output occurs where blueprints and components are balanced, $D = C$, and the opportunity cost of a blueprint rises as the country moves from engineers to machinists.',
          solution: `In autarky each country allocates workers so that $D = C$.

**Northia.** With all engineers designing and all machinists manufacturing, Northia would have $60\\cdot 2 = 120$ blueprints and $20\\cdot 3 = 60$ components. Let $x$ engineers move into components; then
$$D = 120 - 2x, \\qquad C = 60 + x.$$
Setting $D = C$,
$$120 - 2x = 60 + x \\quad\\Longrightarrow\\quad x = 20,$$
so Northia produces $120 - 40 = 80$ blueprints and $60 + 20 = 80$ components, hence 80 chips.

**Fabrica.** With all engineers designing and all machinists manufacturing, Fabrica would have $20\\cdot 2 = 40$ blueprints and $60\\cdot 3 = 180$ components. Let $m$ machinists move into design; then
$$D = 40 + m, \\qquad C = 180 - 3m.$$
Setting $D = C$,
$$40 + m = 180 - 3m \\quad\\Longrightarrow\\quad m = 35,$$
so Fabrica produces $40 + 35 = 75$ blueprints and $180 - 105 = 75$ components, hence 75 chips.

**Increasing opportunity cost.** Blueprints are supplied first by engineers: an engineer who switches from components to design gives up 1 component to produce 2 blueprints, so the opportunity cost is 0.5 component per blueprint. Once the engineers are exhausted, additional blueprints must come from machinists: a machinist who switches from components to design gives up 3 components to produce 1 blueprint, so the opportunity cost is 3 components per blueprint. The PPF is therefore kinked and its slope rises as the country produces more blueprints. The increasing cost comes from the heterogeneity of the two worker types, not from any diminishing productivity of an individual worker.`,
          rubric: [
            r('A1', 'Obtains Northia\'s maximum output of 80 chips.'),
            r('M1', 'Justifies Northia\'s output with a valid method, e.g. shifting $x$ engineers so that $120 - 2x = 60 + x$, giving $x = 20$.'),
            r('A1', 'Obtains Fabrica\'s maximum output of 75 chips.'),
            r('M1', 'Justifies Fabrica\'s output with a valid method, e.g. $40 + m = 180 - 3m$, giving $m = 35$.'),
            r('B1', 'Gives the cost ranking: engineers supply blueprints first at 0.5 component per blueprint, then machinists at 3 components per blueprint.'),
            r('A1', 'Explains the kink/increasing opportunity cost by heterogeneous worker types, explicitly not by diminishing individual productivity; attributing it to fatigue or falling productivity earns nothing.')
          ]
        },
        {
          label: 'b',
          marks: 7,
          prompt:
            'Blueprints and components can now be traded freely, but labor cannot migrate. Find the maximum world chip output and describe who does what. Is each country fully specialized? Explain why or why not.',
          answer:
            'Maximum world output is 180 chips. All 80 engineers design; 20 machinists also design; the remaining 60 machinists manufacture. Country-level specialization is not unique: the 20 designing machinists may come from Northia, Fabrica or both. If they come from Northia, Northia produces only blueprints (140) while Fabrica produces 40 blueprints and 180 components, so Northia is fully specialized in design and Fabrica produces both goods. If they come from Fabrica, both countries produce both goods. Only the world allocation is determinate.',
          principle:
            'Free trade lets the world pool its workers and allocate each type to its comparative advantage, but the location of the marginal designing machinists is indeterminate because machinists are identical across countries. World output is maximized where total blueprints equal total components.',
          solution: `Pool the workforce. If all 80 engineers design and all 80 machinists manufacture, the world has $80\\cdot 2 = 160$ blueprints and $80\\cdot 3 = 240$ components. Move $m$ machinists into design:
$$D = 160 + m, \\qquad C = 240 - 3m.$$
Setting $D = C$,
$$160 + m = 240 - 3m \\quad\\Longrightarrow\\quad m = 20,$$
so $D = C = 180$ chips. The output-maximizing allocation is therefore: all 80 engineers design; 20 machinists design; 60 machinists manufacture.

The location of the 20 designing machinists is not unique. They may come from Fabrica, Northia, or both, and the country-level specialization depends on which machinists are selected:
- If the 20 come from Northia, Northia produces $60\\cdot 2 + 20\\cdot 1 = 140$ blueprints and no components, while Fabrica produces $20\\cdot 2 = 40$ blueprints and $60\\cdot 3 = 180$ components. Northia is fully specialized in design; Fabrica produces both goods.
- If the 20 come from Fabrica, Northia produces 120 blueprints and 60 components, while Fabrica produces 60 blueprints and 120 components. Both countries produce both goods.

Thus the world allocation is determinate, but no unique country-level specialization follows. Each country is not necessarily fully specialized; full specialization of Northia in design is only one of several equivalent allocations.`,
          rubric: [
            r('B1', 'Pools the workforce and starts from 160 blueprints (80 engineers) and 240 components (80 machinists).'),
            r('M1', 'Moves $m$ machinists into design and solves $160 + m = 240 - 3m$, giving $m = 20$.'),
            r('A1', 'Gives the output-maximizing allocation: all 80 engineers design, 20 machinists design, 60 machinists manufacture.'),
            r('A1', 'Obtains the maximum world output of 180 chips.'),
            r('A1', 'Justifies maximality by balancing blueprints and components (or an equivalent PPF or opportunity-cost argument).'),
            r('A1', 'States a country-level specialization conclusion consistent with the chosen allocation, e.g. Northia fully specializes in design while Fabrica produces both goods, or both countries produce both goods.'),
            r('A1', 'Explains that the location of the 20 designing machinists is not unique, so country-level specialization is not uniquely determined.')
          ]
        },
        {
          label: 'c',
          marks: 9,
          prompt: `Northia's parliament, worried that "we design brilliantly but have lost the ability to make things," caps component imports, forcing some engineers into manufacturing. The government announces: "The policy created new jobs." Evaluate three claims without detailed calculation:
(i) the claim that employment was increased;
(ii) a Fabrica newspaper's claim that Northia's quota will help Fabrica's design sector;
(iii) Northia's claim that the quota is insurance: "if trade is ever cut off completely, we will be better prepared." This is not true within this model, but in reality, this argument can make sense. What real-world feature, absent from the model, makes this true?`,
          answer:
            '(i) False. Both countries already have full employment; the quota merely reallocates engineers from design to manufacturing, where each produces 1 component instead of 2 blueprints, so total employment is unchanged and output falls. (ii) True. Northia supplies fewer blueprints, so Fabrica must shift additional machinists into design, expanding Fabrica\'s design sector (although Fabrica\'s overall income may fall). (iii) In reality, reallocation is slow and capacity may be irreversible: factories take years to build, specific capital cannot be redeployed instantly, and skills decay. Maintaining domestic production today reduces the cost and delay of responding to a future trade cutoff. The static model lacks these adjustment lags and irreversible investment, so the insurance argument fails there.',
          principle:
            'In a static full-employment model with homogeneous, freely mobile labour, protection only reallocates workers and cannot create employment. Real-world adjustment costs, specific capital and learning-by-doing can instead make current production a form of insurance against future disruption.',
          solution: `(i) **False.** Both countries have full employment throughout: every worker is already employed. The quota relocates engineers into manufacturing, where each produces 1 component instead of 2 blueprints. Total employment is unchanged, and output falls; no employment is created.

(ii) **True.** Fabrica now receives fewer blueprints from Northia and must shift additional machinists into design to replace them. Northia's protectionism is therefore an involuntary subsidy to Fabrica's design sector. A contestant may add the correct welfare caveat that Fabrica's overall income can still fall; the claim about the design sector remains true.

(iii) In the real world, reallocation is slow and capacity may be irreversible. Factories take years to build, specific capital cannot be redeployed instantly, and designers do not become production technicians overnight; skills may decay when production stops. Maintaining domestic production today therefore reduces the cost, difficulty or delay of responding if trade is cut off in the future. This insurance logic is absent from the static model, where labour is homogeneous and instantly mobile and there is no learning-by-doing or specific capital.`,
          rubric: [
            r('A1', 'Clearly rejects the claim that total employment increased.'),
            r('M1', 'Explains that both countries were already at full employment and the quota merely reallocates existing workers between activities, leaving total employment unchanged.'),
            r('A1', 'Adds a valid supporting observation, e.g. output falls because each engineer now produces 1 component instead of 2 blueprints.'),
            r('A1', 'Concludes that Fabrica\'s design sector expands.'),
            r('M1', 'Explains that Northia supplies or exports fewer blueprints, so Fabrica must devote more domestic workers or resources to producing blueprints.'),
            r('A1', 'States the welfare caveat that Fabrica\'s overall income may fall while its design sector expands.'),
            r('A1', 'Identifies a relevant real-world friction or dynamic feature: construction lags, specific capital, retraining, learning-by-doing, supplier relationships, capability decay or irreversible investment.'),
            r('M1', 'Explains how that feature makes maintaining domestic production today reduce the cost, difficulty or delay of responding to a future trade cutoff.'),
            r('A1', 'Notes that the static model lacks this feature, so the insurance argument is not true within the model.')
          ]
        },
        {
          label: 'd',
          marks: 8,
          prompt: `The production function chips = min(D, C) assumes one blueprint is "used up" per chip. In the real semiconductor industry, a single design is copied onto millions of chips at almost zero extra cost, while manufacturing capacity requires enormous investment. Suppose we replaced the assumption with: one blueprint is enough for any number of components, but designing a blueprint requires 10 engineers. Without calculations, explain:
(i) how the world's optimal allocation of workers between design and manufacturing would change;
(ii) why, under this technology, a country specializing in design might capture a share of world income far larger than its share of world labor.`,
          answer:
            '(i) Design becomes a fixed input: only a small design team, enough to produce the required blueprint or blueprints (for example 10 engineers), is needed, and nearly all remaining labour should move into manufacturing. Components, not blueprints, become the binding constraint, and the design-manufacturing PPF trade-off collapses because design is a one-time cost. (ii) A blueprint is non-rival and replicable: once it exists it can be copied for every chip at negligible cost, so the value of the design scales with worldwide production. The design country captures that value through ownership, licensing, royalties, patents or bargaining power, so its income share can greatly exceed its share of world labour, as with US chip designers relative to East Asian manufacturers.',
          principle:
            'When design is a fixed, non-rival input, additional design labour does not raise output once the blueprint exists, while additional manufacturing labour does. The owner of the design can license it across global production and capture rents proportional to world output rather than to local labour.',
          solution: `(i) Design becomes a fixed input. The world needs only enough designers to produce the required blueprint (or one blueprint per chip model), here a small team of about 10 engineers, and virtually all remaining labour should move into manufacturing. Components, not blueprints, become the binding constraint on output. The very notion of a design-manufacturing PPF trade-off collapses: design is a one-time cost, while manufacturing scales with labour.

(ii) A replicable blueprint is a non-rival input with increasing returns. Once the design exists, it can be copied onto any number of components at almost zero additional design cost, so the economic value of the design scales with worldwide production. Whoever owns the design can license it for every chip produced worldwide, so design income is proportional to global output, while manufacturing income is proportional to the labour employed. A small design country can therefore earn a share of world income far exceeding its share of world labour, which is roughly the position of US chip designers relative to East Asian manufacturers.`,
          rubric: [
            r('A2', 'Concludes that only a small fixed design team is needed (about 10 engineers, or enough for the required blueprint) and nearly all remaining labour should be allocated to manufacturing.'),
            r('M2', 'Explains that one blueprint can serve any number of components, so extra design labour does not raise chip output once the blueprint exists, whereas extra manufacturing capacity does.'),
            r('A1', 'Explains that the same blueprint can be reused or copied for many chips at negligible additional design cost.'),
            r('A1', 'Explains that the economic value or revenue of the design can scale across worldwide production or many manufacturers.'),
            r('M1', 'Explains how the design country captures that value, e.g. through ownership, licensing, royalties, patents, sale of access or bargaining power.'),
            r('A1', 'Connects this scalability to the conclusion that the country\'s share of world income can substantially exceed its share of world labour.')
          ]
        }
      ]
    },
    {
      no: 4,
      title: 'Utility Maximization, Social Preferences, and Public Goods',
      marks: 30,
      stem: `Anil has won £100 in the lottery and is deciding how to split it between himself ($x$, the amount he keeps) and his friend Bala ($y$, the amount he gives). Suppose Anil has the utility function
$$u(x,y) = x - \\delta(y - x)^2, \\qquad \\delta \\ge 0,$$
where $\\delta$ represents Anil's degree of inequality aversion.`,
      parts: [
        {
          label: 'a',
          marks: 6,
          prompt:
            'Suppose you observe Anil giving £37.5 (out of £100) to Bala and keeping the rest for himself. What value of $\\delta$ is consistent with this behaviour?',
          answer:
            '$\\delta = 0.01 = 1/100$. At the optimum $x - y = 1/(4\\delta)$, and the observed split has $x = 62.5$ and $y = 37.5$, so $x - y = 25 = 1/(4\\delta)$.',
          principle:
            'Substituting the budget constraint $x + y = 100$ turns the problem into a one-variable maximization. The first-order condition equates the constant marginal benefit of keeping money with the marginal inequality penalty, and the observed split identifies $\\delta$.',
          solution: `With $x + y = 100$, substitute $x = 100 - y$:
$$u = (100 - y) - \\delta(y - (100 - y))^2 = (100 - y) - \\delta(2y - 100)^2.$$
The first-order condition is
$$-1 - 4\\delta(2y - 100) = 0,$$
so
$$2y - 100 = -\\frac{1}{4\\delta} \\quad\\Longrightarrow\\quad y = 50 - \\frac{1}{8\\delta},$$
or equivalently $x - y = 1/(4\\delta)$. The second-order condition holds because $u'' = -8\\delta < 0$ for $\\delta > 0$.

The observed gift is $y = 37.5$, so
$$\\frac{1}{8\\delta} = 50 - 37.5 = 12.5 \\quad\\Longrightarrow\\quad \\delta = \\frac{1}{8\\cdot 12.5} = 0.01.$$
Check: $x = 62.5$, so $x - y = 25 = 1/(4\\cdot 0.01)$.`,
          rubric: [
            r('B1', 'Imposes the budget constraint $x + y = 100$ and writes the problem in one variable.'),
            r('M1', 'Substitutes $x = 100 - y$ to obtain $u = (100 - y) - \\delta(2y - 100)^2$.'),
            r('M1', 'Differentiates and obtains the first-order condition $-1 - 4\\delta(2y - 100) = 0$ (or $1 = 4\\delta(x - y)$).'),
            r('A1', 'Solves for the optimal gap $x - y = 1/(4\\delta)$, or $y = 50 - 1/(8\\delta)$.'),
            r('A1', 'Inserts the observed values $y = 37.5$, $x = 62.5$ and gap 25.'),
            r('A1', 'Obtains $\\delta = 0.01 = 1/100$; a negative $\\delta$ as the final answer earns nothing.')
          ]
        },
        {
          label: 'b',
          marks: 6,
          prompt:
            'How does the amount Anil gives to Bala vary with $\\delta$? Refer to Anil\'s utility function when explaining your answer. (You can give a mathematical and/or an intuitive explanation.)',
          answer:
            'The gift rises with $\\delta$: $y(\\delta) = 50 - 1/(8\\delta)$, so $dy/d\\delta = 1/(8\\delta^2) > 0$. The benefit of keeping money is linear with constant marginal utility 1, while the inequality penalty is quadratic with marginal penalty $4\\delta(x - y)$; a higher $\\delta$ raises the price of any gap, so the optimal gap $1/(4\\delta)$ shrinks. For small $\\delta$ the corner $y = 0$ applies (specifically for $\\delta \\le 1/400$), and as $\\delta \\to \\infty$, $y \\to 50$ but never exceeds it.',
          principle:
            'The utility function trades a linear private benefit of keeping money against a quadratic penalty for inequality. Comparative statics on the first-order condition show that a higher $\\delta$ reduces the optimal gap between $x$ and $y$, so the gift increases.',
          solution: `From part (a),
$$y(\\delta) = 50 - \\frac{1}{8\\delta}.$$
Differentiating,
$$\\frac{dy}{d\\delta} = \\frac{1}{8\\delta^2} > 0,$$
so the gift rises with $\\delta$.

The mechanism is visible in the utility function. Keeping an extra pound raises utility by 1, a constant marginal benefit. The inequality penalty is quadratic, with marginal penalty $4\\delta(x - y)$; a higher $\\delta$ raises the price of any given gap, so Anil chooses a smaller gap and gives more. The optimal gap is $1/(4\\delta)$, which shrinks as $\\delta$ rises.

Boundaries: the unconstrained formula gives a positive gift only when $50 \\ge 1/(8\\delta)$, i.e. $\\delta \\ge 1/400$; for $\\delta \\le 1/400$ the corner $y = 0$ applies. As $\\delta \\to \\infty$, $y \\to 50$ but never exceeds it. At equality the marginal penalty is zero while a kept pound still yields 1, so Anil always keeps more than half.`,
          rubric: [
            r('A3', 'States that the gift increases with $\\delta$, supported either by $dy/d\\delta = 1/(8\\delta^2) > 0$ or by a verbal argument grounded in the utility function.'),
            r('M2', 'Explains the trade-off inside $u$: constant marginal benefit of keeping money versus an inequality penalty whose weight is $\\delta$; the optimal gap $1/(4\\delta)$ shrinks as $\\delta$ rises.'),
            r('A1', 'Recognizes the boundary: the corner $y = 0$ applies for small $\\delta$ (threshold value not required), and $y$ approaches but never exceeds 50.')
          ]
        },
        {
          label: 'c',
          marks: 6,
          prompt: `Now suppose that Anil becomes purely selfish and plays a one-round game with Bala, Cindy and David (4 people total).
- Each player is given £20 and chooses a contribution to a common pot.
- At the end of the round, every player receives $k = 0.2$ times the total amount in the pot plus the money they chose not to contribute.
- If a player contributes less than some expected amount $C$, they are punished: an amount $P$ deducted from their money at the end of the round.

Suppose $P = £6$. What is the largest minimum contribution that Anil would be willing to make (that is, find maximum $C$ that he will agree to contribute)? Assume that he meets the requirement when indifferent.`,
          answer:
            'The largest enforceable minimum contribution is $C = £7.50$. Complying gives $20 - C + 0.2(C + O)$; the best violation is to contribute 0 and gives $20 + 0.2O - 6$. Equating them, $0.8C = 6$, so $C = 7.5$; at that point Anil is indifferent and therefore complies.',
          principle:
            'A selfish player compares the payoff from complying with the payoff from the best possible violation. Because each contributed pound returns only $k = 0.2$ while costing 1, the best violation is to contribute nothing; the punishment must be large enough to make compliance weakly preferred.',
          solution: `Let $O$ be the total contribution of the other three players. If Anil complies and contributes $C$, his payoff is
$$20 - C + 0.2(C + O).$$
If he violates, he chooses a contribution $v < C$. His payoff is
$$20 - v + 0.2(v + O) - 6 = 14 + 0.2O + 0.8v.$$
Since $0.8 > 0$, this payoff is increasing in $v$, so the best violation is $v = 0$, giving
$$20 + 0.2O - 6.$$
Compliance requires
$$20 - C + 0.2(C + O) \\ge 20 + 0.2O - 6.$$
The $0.2O$ terms cancel:
$$-0.8C \\ge -6 \\quad\\Longrightarrow\\quad 0.8C \\le 6,$$
so $C \\le 7.5$. The largest minimum contribution Anil will agree to is therefore
$$C = £7.50.$$
He is indifferent at this value, and the question states that he meets the requirement when indifferent.`,
          rubric: [
            r('B1', 'Writes the compliance payoff $20 - C + 0.2(C + O)$.'),
            r('B1', 'Writes the violation payoff with the best violation, $20 + 0.2O - P$ (with $P = 6$).'),
            r('M1', 'Justifies that the best violation is to contribute 0 because the marginal return $0.2$ is below the marginal cost 1.'),
            r('M1', 'Sets compliance equal to violation and cancels the common $0.2O$ term.'),
            r('A1', 'Obtains $0.8C = 6$.'),
            r('A1', 'Obtains $C = £7.50$ and notes that indifference means compliance.')
          ]
        },
        {
          label: 'd',
          marks: 6,
          prompt:
            'If the share of the total amount in the pot changes to $k = 0.5$, what is the largest minimum contribution $C$ Anil would be willing to contribute if the punishment is $P = £5$?',
          answer:
            '$C = £10$. With $k = 0.5$ the net private cost of contributing a pound is $1 - 0.5 = 0.5$, so compliance is worthwhile up to $0.5C = 5$. The higher $k$ cheapens compliance while the lower $P$ weakens the threat; on net the enforceable minimum rises from £7.50 to £10.',
          principle:
            'The same comparison applies with a new marginal cost of contributing: each pound contributed returns $k = 0.5$, so the private cost per pound is 0.5. Equating that cost times $C$ with the punishment gives the largest enforceable contribution.',
          solution: `With $k = 0.5$, complying and contributing $C$ gives
$$20 - C + 0.5(C + O) = 20 - 0.5C + 0.5O.$$
The best violation is still to contribute 0, since each contributed pound returns only 0.5 at a cost of 1. The violation payoff is
$$20 + 0.5O - 5 = 15 + 0.5O.$$
Indifference requires
$$20 - 0.5C + 0.5O = 15 + 0.5O \\quad\\Longrightarrow\\quad 0.5C = 5,$$
so
$$C = £10.$$
Relative to part (c), the higher $k$ cheapens compliance while the lower $P$ weakens the threat; on net the enforceable minimum rises.`,
          rubric: [
            r('B1', 'Adapts the compliance payoff to $k = 0.5$, giving net private cost $1 - 0.5 = 0.5$ per pound contributed.'),
            r('B1', 'Uses the violation payoff with $P = 5$ and recognizes that contributing 0 remains the best violation.'),
            r('M1', 'Sets the compliance and violation payoffs equal, or writes $0.5C = 5$.'),
            r('M1', 'Solves $0.5C = 5$ to obtain $C = 10$.'),
            r('A1', 'Obtains $C = £10$.'),
            r('A1', 'Explains the comparison with part (c): higher $k$ cheapens compliance while lower $P$ weakens the threat, and the net enforceable minimum rises.')
          ]
        },
        {
          label: 'e',
          marks: 6,
          prompt: `Before the round, the four players jointly agree on a single punishment size $P$ and a single required minimum contribution $C$ that will apply to all of them. Once play begins each player is again purely selfish. Anticipating this behaviour, the group picks $P$ and $C$ to maximise the combined end-of-round wealth of all four players. If indifferent between different levels of $P$, they choose the smallest. Determine the $P$ and $C$ the group should agree on when (i) $k = 0.2$ and (ii) $k = 0.5$, and give the resulting combined wealth in each case.`,
          answer:
            '(i) $k = 0.2$: contributions destroy wealth because $4k - 1 < 0$, so $C = 0$ and, by the tiebreak, $P = 0$; combined wealth is £80. (ii) $k = 0.5$: $4k - 1 > 0$, so push $C$ to the feasible maximum, $C = 20$; enforceability requires $P \\ge 0.5\\cdot 20 = 10$, so the smallest punishment is $P = £10$; combined wealth is £160.',
          principle:
            'With common compliance, each contributed pound returns $4k$ to the group at a private cost of 1, so group wealth is $80 + 4C(4k - 1)$. Punishment is never paid in equilibrium; it matters only through the enforceability constraint $C \\le P/(1 - k)$ and the endowment cap $C \\le 20$.',
          solution: `With all four players contributing $C$, each player receives
$$20 - C + k(4C) = 20 + C(4k - 1),$$
so combined wealth is
$$W = 4[20 + C(4k - 1)] = 80 + 4C(4k - 1).$$
No punishment is paid in a compliant equilibrium, so $P$ affects welfare only through enforceability. From parts (c)-(d), compliance requires
$$C \\le \\frac{P}{1 - k},$$
and the endowment imposes $C \\le 20$.

(i) **$k = 0.2$.** Here $4k - 1 = -0.2 < 0$, so contributions destroy wealth. The group therefore sets $C = 0$. With $C = 0$, no punishment is needed, and the tiebreak selects the smallest $P$, so $P = 0$. Combined wealth is
$$W = 80 + 4\\cdot 0\\cdot(4k - 1) = £80.$$

(ii) **$k = 0.5$.** Here $4k - 1 = 1 > 0$, so wealth increases with $C$. The group pushes $C$ to the endowment cap, $C = 20$. Enforceability then requires
$$P \\ge (1 - k)C = 0.5\\cdot 20 = 10,$$
so the smallest punishment is $P = £10$. The pot is $4\\cdot 20 = 80$, each player receives $0.5\\cdot 80 = 40$, and combined wealth is
$$W = 4\\cdot 40 = £160.$$

The two values of $k$ sit on opposite sides of the threshold $4k = 1$ that separates a wasteful pot from a genuine public good. Punishment is worth using only in the second case, and then at the minimal self-enforcing size.`,
          rubric: [
            r('B1', 'Writes combined wealth as $W = 80 + 4C(4k - 1)$, with no punishment paid in a compliant equilibrium.'),
            r('B1', 'Recognizes the enforceability constraint $C \\le P/(1 - k)$ and the endowment cap $C \\le 20$.'),
            r('A1', 'For $k = 0.2$, states that $4k - 1 < 0$ so $C = 0$.'),
            r('A1', 'For $k = 0.2$, applies the tiebreak to get $P = 0$ and $W = £80$.'),
            r('A1', 'For $k = 0.5$, states that $4k - 1 > 0$ so $C$ is pushed to 20.'),
            r('A1', 'For $k = 0.5$, obtains $P = 10$ and $W = £160$.')
          ]
        }
      ]
    },
    {
      no: 5,
      title: 'AI Data Centres: Earth or Orbit?',
      marks: 30,
      stem: `Firm SpaceY must decide whether to locate an AI training facility on Earth or in low-Earth orbit. Consider sunlight in orbit is free and continuous, but every piece of orbital equipment must first be launched from Earth.

Assume the orbital facility is technically feasible and ignore every private cost not stated explicitly: computing hardware, cooling and heat rejection, communications, radiation shielding, maintenance, insurance, and end-of-life disposal. All quantities and prices below are hypothetical.`,
      parts: [
        {
          label: 'a',
          marks: 6,
          prompt:
            'In choosing a location, is an AI training data centre more like a shopping mall or an aluminium smelter facility? Name the location principle at work, and state which location factors matter most and which barely matter for such a centre.',
          answer:
            'It is like an aluminium smelter, not a shopping mall. The principle is least-cost, input-oriented (resource-oriented) location: locate where the dominant, hard-to-transport input is cheapest because the output is cheap to ship relative to its value. Factors that matter most are cheap and reliable electricity, cooling conditions, land, connectivity and regulatory stability. Factors that barely matter are proximity to customers or population centres, local market size, consumer footfall and large local labour pools.',
          principle:
            'A location decision weighs the transport cost of inputs against the transport cost of output. When the output is weightless and the dominant input is expensive to move, production migrates to the cheapest source of that input, exactly as in an aluminium smelter.',
          solution: `It is like an aluminium smelter, not a shopping mall. The principle is least-cost, input-oriented (resource-oriented) location: locate where the dominant, hard-to-transport input is cheapest, because the output is cheap to ship relative to its value (Weber's location theory).

A smelter sits next to cheap power and exports metal; a mall must sit next to customers because its output, retail service, cannot travel. An AI training centre's output, a trained model and data through fibre, moves at near-zero cost, while its dominant variable input, electricity, is expensive to move and difficult to store. The centre consumes a very large quantity of electricity during training, and the trained model is a set of weights that can be transferred through a communications network at a very low cost relative to its economic value.

Factors that matter most: cheap and reliable electricity, cooling conditions, land, adequate connectivity, and regulatory or political stability. Factors that barely matter: proximity to customers or population centres, local market size, consumer footfall, and large local labour pools (on-site staff is minimal). The orbital framing is the extreme case: the site has the cheapest possible energy and zero market access, which is irrelevant precisely because the product is weightless.`,
          rubric: [
            r('B1', 'Chooses the aluminium smelter analogy, not the shopping mall.'),
            r('M1', 'Gives the explicit reasoning: the output is cheap to move relative to its value, while the dominant input, electricity, is expensive to move.'),
            r('A1', 'Names the location principle: input-oriented, resource-oriented or least-cost location (Weber acceptable but not required).'),
            r('A1', 'Contrasts market-oriented and input-oriented location, or explains why customer proximity is irrelevant here.'),
            r('A1', 'Names at least two factors that matter most: electricity price and reliability, cooling, land, connectivity, regulatory stability.'),
            r('A1', 'Names at least two factors that barely matter: proximity to customers, local market size, footfall, large labour pools.')
          ]
        },
        {
          label: 'b',
          marks: 9,
          prompt: `Electricity on Earth costs USD 0.05/kWh. A centre draws power continuously, operating 8,000 hours per year for 5 years. Ignore discounting unless explicitly asked. On Earth the firm buys grid power. In orbit power is free, but supplying 1 kW of continuous power requires launching 10 kg of equipment, at a current launch price of USD 1,500/kg.
(i) For a 1 kW load, compute the lifetime Earth electricity bill and the orbital launch cost.
(ii) At what launch price per kg does orbit just break even? By what factor must today's launch price fall to reach it?
(iii) Ignoring discounting was assumed above. Does that assumption favour Earth or orbit, and why?`,
          answer:
            '(i) Earth: $1\\ \\text{kW}\\times 8{,}000\\ \\text{h/yr}\\times 5\\ \\text{yr} = 40{,}000\\ \\text{kWh}$, costing $40{,}000\\times 0.05 = \\text{USD } 2{,}000$. Orbit: $10\\ \\text{kg}\\times \\text{USD } 1{,}500/\\text{kg} = \\text{USD } 15{,}000$. (ii) Break-even requires $10p = 2{,}000$, so $p = \\text{USD } 200/\\text{kg}$; today\'s price must fall by a factor $1{,}500/200 = 7.5$ (about 86.7%). (iii) Ignoring discounting favours orbit, because the launch cost is paid upfront while the Earth electricity bills are paid gradually over five years; discounting would shrink the present value of the Earth bills but not the upfront launch cost.',
          principle:
            'The two options have different cash-flow timing. Comparing undiscounted totals treats a dollar paid today as equal to a dollar paid in five years, which overstates the present value of the Earth bill relative to the upfront orbital launch cost.',
          solution: `(i) For a 1 kW load operating 8,000 hours per year for 5 years, the energy consumed on Earth is
$$1\\ \\text{kW}\\times 8{,}000\\ \\text{h/yr}\\times 5\\ \\text{yr} = 40{,}000\\ \\text{kWh}.$$
At USD 0.05/kWh, the lifetime Earth bill is
$$40{,}000\\times 0.05 = \\text{USD } 2{,}000.$$
In orbit, 1 kW of continuous power requires 10 kg of equipment at USD 1,500/kg, so the launch cost is
$$10\\times 1{,}500 = \\text{USD } 15{,}000.$$
(ii) Let $p$ be the launch price per kg at which orbit just breaks even. Then
$$10p = 2{,}000 \\quad\\Longrightarrow\\quad p = \\text{USD } 200/\\text{kg}.$$
Today's price must fall by a factor
$$\\frac{1{,}500}{200} = 7.5,$$
i.e. by about 86.7%.
(iii) Ignoring discounting favours orbit. The orbital launch cost is paid at or near the beginning of the project, while the Earth electricity costs are paid gradually over the five years of operation. With a positive discount rate, a payment made in the future has a lower present value than an equal payment made today, so discounting would reduce the present value of the Earth bills. The orbital launch cost is upfront, so its present value remains 15,000. Discounting would therefore make Earth cheaper relative to orbit; ignoring it overstates the present value of the Earth option and makes orbit look more favourable than it would under a discounted comparison.`,
          rubric: [
            r('M1', 'Computes the Earth energy use as $1\\ \\text{kW}\\times 8{,}000\\ \\text{h}\\times 5 = 40{,}000\\ \\text{kWh}$.'),
            r('A1', 'Obtains the Earth bill $40{,}000\\times 0.05 = \\text{USD } 2{,}000$.'),
            r('M1', 'Computes the orbital equipment mass and cost basis, $10\\ \\text{kg}\\times \\text{USD } 1{,}500/\\text{kg}$.'),
            r('A1', 'Obtains the orbital launch cost USD 15,000.'),
            r('M1', 'Writes the break-even equation $10p = 2{,}000$.'),
            r('A1', 'Obtains $p = \\text{USD } 200/\\text{kg}$.'),
            r('A1', 'Obtains the factor $1{,}500/200 = 7.5$ (or the equivalent fall of 86.7%).'),
            r('A1', 'States that ignoring discounting favours orbit.'),
            r('A1', 'Explains that the launch cost is upfront while electricity is paid over time, so discounting would shrink the present value of the Earth bill only.')
          ]
        },
        {
          label: 'c',
          marks: 8,
          prompt:
            'Today a firm pays to launch, but pays nothing else. Identify two costs an orbital centre imposes on parties other than the firm and its customers, and state who bears each. Then name precisely the economic problem associated with these costs. Choose one of the two suggested costs and propose a corrective instrument and the single obstacle to enforcing it.',
          answer:
            'Two external costs: (1) space debris and collision risk, borne by other satellite operators, space agencies and future users of orbit; (2) launch emissions, including black carbon and alumina in the upper atmosphere and local launch-site pollution, borne by the general public, including people in other countries and future generations. The economic problem is a negative externality: the firm\'s private launch cost excludes costs imposed on third parties, so orbit is overused relative to the social optimum; for debris, it is an open-access commons, so the tragedy of the commons applies. A Pigouvian launch or orbit fee equal to marginal expected debris damage (or a deposit-refund scheme for deorbit) would correct it. The single obstacle is enforcement: no jurisdiction controls space, so a unilateral fee shifts launches to non-participating flag states (leakage), and legacy debris is hard to attribute.',
          principle:
            'A negative externality drives a wedge between private and social cost, so the activity is overused. When the resource is an unpriced open-access commons, the same logic appears as the tragedy of the commons; corrective instruments must internalize the third-party cost.',
          solution: `Two external costs (others are acceptable if correctly argued):
1. **Space debris and collision risk.** Each launch and each object in orbit raises the collision probability for everyone else's satellites and can cascade (Kessler syndrome). It is borne by other satellite operators, space agencies and future users of orbit.
2. **Launch emissions.** Rocket exhaust deposits black carbon and alumina in the upper atmosphere and pollutes near launch sites. It is borne by the general public, including people in other countries and future generations.

The economic problem is precisely a **negative externality**: the firm's private cost of launching excludes costs imposed on third parties, so orbit is overused relative to the social optimum. For debris specifically, the sharper diagnosis is an **open-access commons**: orbital slots are unpriced and non-excludable, so the tragedy of the commons applies.

Corrective instrument for debris: a Pigouvian launch or orbit fee equal to the marginal expected debris damage, or a deposit-refund scheme (deposit refunded on verified deorbit). The single key obstacle is enforcement: it requires international coordination, because no jurisdiction controls space. A unilateral fee simply shifts launches to non-participating flag states (leakage), and unpriced legacy debris is hard to attribute.`,
          rubric: [
            r('A1', 'Identifies a first external cost, e.g. space debris or collision risk.'),
            r('A1', 'States who bears the first cost, e.g. other satellite operators, space agencies or future space users.'),
            r('A1', 'Identifies a second external cost distinct in channel, e.g. launch emissions, light pollution or re-entry risk.'),
            r('A1', 'States who bears the second cost, e.g. the general public, other countries, future generations or ground populations.'),
            r('B1', 'Names the economic problem as a negative externality or an open-access commons.'),
            r('A1', 'States the wedge precisely: private cost excludes third-party cost and the activity is overused, or the commons is unpriced and overused.'),
            r('A1', 'Proposes a corrective instrument matched to the chosen cost, e.g. a Pigouvian launch fee, deposit-refund, tradable permits or liability rules.'),
            r('A1', 'States the single enforcement obstacle with its mechanism, e.g. no international jurisdiction and leakage to non-participating states, or difficulty of attributing debris.')
          ]
        },
        {
          label: 'd',
          marks: 7,
          prompt:
            'Some regions have abundant electricity that is effectively stuck (stranded) — remote hydro with no transmission line, associated gas which is burnt off — so its local value is near zero. Electricity is costly to transport and to store; a trained model is a small file (weights). Explain in what sense building an AI training centre at such a site lets a firm "export electricity" that otherwise would be difficult to sell.',
          answer:
            'Electricity is nearly non-tradable because transmission and storage are expensive, so power with no line to a market has a local value near zero. A trained model is the opposite extreme: a few hundred gigabytes of weights, transportable worldwide at essentially zero cost. Building the training centre at the stranded-energy site converts the immobile input into a weightless mobile output, so the energy is exported indirectly, embodied in the valuable digital output, much as aluminium is "packaged electricity". The firm arbitrages the gap between the near-zero local energy price and the value embodied in the model; the site\'s lack of transmission is irrelevant because the product needs only a data link, not a power line.',
          principle:
            'When an input is immobile and its output is weightless, production at the input source is equivalent to exporting the input embodied in the output. The transport cost of the output is so low that the usual disadvantage of a remote site disappears.',
          solution: `Electricity is nearly non-tradable: transmission lines and storage are expensive, so power with no line to a market has a local value near zero. If the site cannot reach buyers, the local value of the electricity may therefore be close to zero.

A trained model is the opposite extreme: a few hundred gigabytes of weights, transportable worldwide at essentially zero cost. Building the training centre at the stranded-energy site converts the immobile input into a weightless mobile output: the energy is exported indirectly, embodied in the valuable digital output, exactly as aluminium is "packaged electricity." The firm arbitrages the gap between the near-zero local price of energy and its value embodied in the model. The site's disadvantage, no transmission line, is irrelevant because the product needs only a data link, not a power line. This is the same least-cost logic as part (a) taken to its conclusion: when output transport cost is near zero, production migrates to wherever the immobile input is cheapest, whether flare-gas fields, remote hydro, or, in the limit, orbit.`,
          rubric: [
            r('B1', 'Explains that electricity is nearly non-tradable because transmission and storage are costly.'),
            r('A1', 'Concludes that the local value of stranded power is near zero because no buyer can be reached.'),
            r('M1', 'Explains that training converts the immobile energy into model weights, a good with near-zero transport cost.'),
            r('A1', 'Articulates the embodiment mechanism: the energy is exported indirectly, embodied in the digital output, not transmitted as electricity.'),
            r('A1', 'Explains that model weights have near-zero transport cost relative to their value, which is what makes the embodied export possible.'),
            r('A1', 'Explains that the firm arbitrages the gap between the near-zero local energy price and the value embodied in the model.'),
            r('A1', 'Explains why the site\'s lack of transmission becomes irrelevant: only a data link is needed, not a power line.')
          ]
        }
      ]
    }
  ]
};
