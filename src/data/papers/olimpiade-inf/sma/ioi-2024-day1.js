/**
 * Paket Soal Terstruktur: IOI 2024 Day 1 (Nile, Message, Tree)
 * Source: official IOI 2024 Day 1 statements (content-inbox/official/ioi/2024-day1-*.pdf).
 * All three tasks and all sixteen official subtasks are included, in the original order and
 * with the original subtask numbers. The official points are preserved literally: Nile
 * 6+13+17+11+20+15+18 = 100, Message 10+90 = 100 (each scaled by the official multiplier X),
 * Tree 10+13+18+7+11+22+19 = 100, for a total of 300 marks.
 *
 * The official statements contain no solutions. Every editorial, answer and rubric below was
 * written for this paper. Interactive protocols are explained in words, and no part depends on
 * a figure: the only drawings in the original statements are illustrative (the example tree of
 * Tree and the coefficient table of its first sample), and both are fully described here.
 */
const r = (code, text) => ({ code, text });

export default {
  id: 'ioi-2024-day1',
  slug: 'ioi-2024-day1',
  subject: 'olimpiade-inf',
  grade: 11,
  track: 'olimpiade-sma',
  accessTier: 'free',
  competition: 'IOI',
  year: 2024,
  lang: 'en',
  langDisplay: 'EN',
  title: 'IOI 2024 Day 1 (Nile, Message, Tree)',
  topic:
    'IOI 2024 Day 1: minimum-cost pairing of artifacts under a boat-balance threshold (Nile), an interactive communication protocol in which 15 of 31 packet bits are adversarially controlled (Message), and a tree coefficient optimisation with subtree-sum bounds (Tree).',
  relatedChapterIds: [
    'sma10-bab2-barisan-deret',
    'sma12-bab3-kaidah-pencacahan'
  ],
  totalMarks: 300,
  instructions: `This paper reproduces the three tasks of IOI 2024 Day 1, in the original order: Nile (Question 1), Message (Question 2) and Tree (Question 3). Every official subtask is one part, labelled with its official number, and every part keeps the official points. Nile totals 6+13+17+11+20+15+18 = 100, Message totals 10+90 = 100, and Tree totals 10+13+18+7+11+22+19 = 100, so the paper totals 300 marks.

The official statements contain no solutions. All answers, principles, editorials and rubrics in this paper were written independently for Duta e-dukasi. The subtask points of Message are multiplied by the official factor $X$: $X=1$ when the maximum number of packets is at most 66, and $X=0.95^{Q-66}$ when it is between 67 and 100. The base points printed in the official table are 10 and 90, and those are the marks used here.

Message is interactive. The protocol is explained in words in Question 2: Aisha's procedure may call \`send_packet\` at most 100 times per call, each call sends 31 bits and returns the tainted packet, Aisha sees every tainted packet, and Basma's procedure receives all tainted packets in order and must return the original message. The two procedures run in separate programs, so they may not share variables; the strategy must be public.

No part depends on a figure. The original statement contains only two illustrations: the six-vertex example tree (described vertex by vertex in Question 3) and the table of coefficients for the sample calls (the coefficients are listed in the text). Every numerical answer is an exact integer unless a part says otherwise; integer overflow matters, so costs should be accumulated in 64-bit integers.`,
  source: {
    org: 'IOI (International Olympiad in Informatics)',
    file: 'IOI 2024 Day 1 statements',
    license: 'Official IOI paper',
    url: 'https://ioi.te.lv/contest/prev.shtml'
  },
  status: 'published',
  questions: [
    {
      no: 1,
      title: 'Nile - transporting artifacts in balanced boats',
      marks: 100,
      stem: `You want to transport $N$ artifacts through the Nile. The artifacts are numbered from $0$ to $N-1$. The weight of artifact $i$ is $W[i]$.

To transport the artifacts you use specialized boats. Each boat can carry at most two artifacts. If you put a single artifact in a boat, its weight can be arbitrary. If you put two artifacts in the same boat, the boat must be balanced evenly: artifacts $p$ and $q$ with $0 \\le p < q < N$ may share a boat only if
$$|W[p]-W[q]| \\le D.$$
The cost of transporting artifact $i$ is $A[i]$ if it travels in its own boat, and $B[i]$ if it travels in a boat with another artifact; in the latter case you pay for both artifacts, so sharing artifacts $p$ and $q$ costs $B[p]+B[q]$. It is always true that $B[i] < A[i]$.

The value of $D$ changes often. You are given $Q$ questions: for each $j$, find the minimum total cost of transporting all $N$ artifacts when $D=E[j]$.

**Implementation.** Implement
\`std::vector<long long> calculate_costs(std::vector<int> W, std::vector<int> A, std::vector<int> B, std::vector<int> E)\`
which is called exactly once per test case and returns an array $R$ of $Q$ integers, where $R[j]$ is the answer for $D=E[j]$.

**Constraints.**
- $1 \\le N \\le 100\\,000$ and $1 \\le Q \\le 100\\,000$.
- $1 \\le W[i] \\le 10^{9}$ for every $i$.
- $1 \\le B[i] < A[i] \\le 10^{9}$ for every $i$.
- $1 \\le E[j] \\le 10^{9}$ for every $j$.

**Official subtasks.** (1) $Q \\le 5$, $N \\le 2000$, all $W[i]=1$: 6 points. (2) $Q \\le 5$, $W[i]=i+1$: 13 points. (3) $Q \\le 5$, $A[i]=2$, $B[i]=1$: 17 points. (4) $Q \\le 5$, $N \\le 2000$: 11 points. (5) $Q \\le 5$: 20 points. (6) $A[i]=2$, $B[i]=1$: 15 points. (7) no additional constraints: 18 points.

**Example.** The call
\`\`\`
calculate_costs([15, 12, 2, 10, 21],
                [5, 4, 5, 6, 3],
                [1, 2, 2, 3, 2],
                [5, 9, 1])
\`\`\`
has $N=5$ and $Q=3$. For $D=5$ the best plan pairs artifacts $0$ and $3$ (difference $5$) and pays $1+4+5+3+3=16$. For $D=9$ it pairs $0$ with $1$ and $2$ with $3$, paying $1+2+2+3+3=11$. For $D=1$ no pair is allowed and the cost is $5+4+5+6+3=23$. The procedure must return $[16,11,23]$.

**Sample grader.** The input is $N$, then $N$ lines \`W[i] A[i] B[i]\`, then $Q$, then the $Q$ values $E[j]$ one per line. The output is $R[0],R[1],\\ldots$ one per line, where the number of lines is the length of the returned array.`,
      parts: [
        {
          label: '1',
          marks: 6,
          prompt:
            'Subtask 1 has $Q \\le 5$, $N \\le 2000$ and $W[i]=1$ for every $i$. Give a closed-form formula for the minimum total cost of one query, treating even and odd $N$ separately, and prove both that the formula is attainable and that no cheaper plan exists. Explain why the answer does not depend on the query value $D$ under these constraints.',
          answer:
            '$\\displaystyle\\sum_{i=0}^{N-1} B[i]$ when $N$ is even, and $\\displaystyle\\sum_{i=0}^{N-1} B[i] + \\min_{0\\le i<N}\\bigl(A[i]-B[i]\\bigr)$ when $N$ is odd. Both values are independent of $D$.',
          principle:
            'With equal weights every two artifacts are compatible, so the only structural question is how many artifacts can travel in pairs; since $A[i]-B[i]>0$, every paired artifact saves exactly $A[i]-B[i]$, and at most $\\lfloor N/2\\rfloor$ pairs exist.',
          solution: `All weights are equal to $1$, so for every pair $p\\ne q$ we have $|W[p]-W[q]|=0\\le D$ because $D\\ge 1$. Hence every partition of the artifacts into singles and pairs is feasible.

Write $c_i=A[i]-B[i]>0$. If a set $S$ of artifacts travels in pairs, the total cost is
$$\\sum_{i\\notin S}A[i]+\\sum_{i\\in S}B[i]=\\sum_{i=0}^{N-1}A[i]-\\sum_{i\\in S}c_i.$$
So minimizing the cost is the same as maximizing the total saving $\\sum_{i\\in S}c_i$ over all pair-sets $S$.

If $N$ is even, take $S$ to be all artifacts: pair them arbitrarily, for instance $(0,1),(2,3),\\ldots$. The cost is $\\sum_i B[i]$, which is a lower bound because every artifact pays at least $B[i]$ (a paired artifact pays $B[i]$, a single one pays $A[i]>B[i]$). Hence the bound is attained and is optimal.

If $N$ is odd, at least one artifact must travel alone, so $|S|\\le N-1$. Choosing $S$ to be all artifacts except an artifact $t$ gives cost $\\sum_i B[i]+(A[t]-B[t])$, and this is feasible for every $t$ because the remaining $N-1$ artifacts can be paired arbitrarily. The best choice is the artifact with the smallest $A[t]-B[t]$, so the optimum is $\\sum_i B[i]+\\min_i(A[i]-B[i])$. This is also a lower bound: at most $N-1$ artifacts can be paired, and every unpaired artifact contributes at least $A[t]-B[t]$ more than its paired price.

Both formulas contain no $D$, because $D\\ge 1$ and all differences are $0$. With $Q\\le 5$ the answer is computed directly for each query in $O(N)$ time, or once and reused for all queries.`,
          rubric: [
            r('B2', 'Observes that all weights are equal, so every pair satisfies $|W[p]-W[q]|=0\\le D$ for every legal $D$.'),
            r('M2', 'Rewrites the cost as $\\sum A[i]-\\sum_{i\\in S}(A[i]-B[i])$ and argues that at most $\\lfloor N/2\\rfloor$ pairs exist, with all savings positive.'),
            r('A2', 'Obtains $\\sum B[i]$ for even $N$ and $\\sum B[i]+\\min_i(A[i]-B[i])$ for odd $N$, with the attainability and lower-bound argument for both cases.')
          ]
        },
        {
          label: '2',
          marks: 13,
          prompt:
            'Subtask 2 has $Q \\le 5$ and $W[i]=i+1$, so the input order is already sorted by weight. Solve a query with $E[j]\\ge 2$ in closed form, and solve a query with $E[j]=1$ with an $O(N)$ dynamic program over the path of artifacts. Justify why every artifact can be the single one when $N$ is odd and $E[j]\\ge 2$.',
          answer:
            'For $D\\ge 2$: $\\sum_i B[i]$ if $N$ is even, and $\\sum_i B[i]+\\min_i(A[i]-B[i])$ if $N$ is odd. For $D=1$: the path DP $dp[0]=0$, $dp[i]=\\min\\bigl(dp[i-1]+A[i-1],\\,dp[i-2]+B[i-2]+B[i-1]\\bigr)$ for $i\\ge 1$ (with $dp[-1]=\\infty$), and the answer is $dp[N]$; it runs in $O(N)$ time.',
          principle:
            'After sorting, two artifacts can share a boat only if their indices differ by $1$ or $2$: the difference of indices $1$ gives weight difference $1$, and the difference $2$ gives weight difference $2$. For $D\\ge2$ every such pair is allowed, and the only obstruction to pairing everything is the parity of $N$; for $D=1$ only consecutive artifacts may be paired, which is ordinary minimum-cost matching on a path.',
          solution: `Because $W[i]=i+1$, the difference between the weights of artifacts $i$ and $i+d$ is exactly $d$. Thus for $D\\ge 2$ the allowed pairs include every pair of indices at distance $1$ or $2$, and for $D=1$ only pairs of consecutive indices.

**Case $D\\ge 2$.** If $N$ is even, pair $(0,1),(2,3),\\ldots,(N-2,N-1)$; each pair has weight difference $1\\le D$, and the cost is $\\sum_i B[i]$, which is optimal because every artifact pays at least $B[i]$.

If $N$ is odd, leave one artifact $t$ alone and pair the rest. This is possible for every $t$:
- if $t$ is even, pair $(0,1),\\ldots,(t-2,t-1)$ and $(t+1,t+2),(t+3,t+4),\\ldots$, all at distance $1$;
- if $t$ is odd, pair $(t-1,t+1)$ (distance $2$) and the remaining artifacts by consecutive pairs on both sides.

The cost is $\\sum_i B[i]+A[t]-B[t]$, and the best choice is the minimum of $A[t]-B[t]$, giving the stated formula. The lower bound is the same parity argument as in Subtask 1: at most $N-1$ artifacts can be paired.

**Case $D=1$.** Only pairs $(i,i+1)$ are feasible, so the artifacts form a path and we need a minimum-cost matching that covers some vertices. Let $dp[i]$ be the minimum cost for the first $i$ artifacts. Artifact $i-1$ is either single, contributing $A[i-1]$ and leaving $dp[i-1]$, or paired with $i-2$, contributing $B[i-2]+B[i-1]$ and leaving $dp[i-2]$. Hence
$$dp[i]=\\min\\bigl(dp[i-1]+A[i-1],\\,dp[i-2]+B[i-2]+B[i-1]\\bigr),$$
with $dp[0]=0$ and $dp[1]=A[0]$. The answer is $dp[N]$. Every valid plan decomposes uniquely by the status of the last artifact, and conversely every transition describes a valid plan, so the recurrence is correct. The DP uses $O(N)$ time and $O(1)$ extra memory (or $O(N)$ if the whole table is stored).

With $Q\\le5$, both cases are far inside the limits; the closed form is $O(N)$ and the DP is $O(N)$.`,
          rubric: [
            r('B3', 'Notes that the sorted order makes the weight difference equal to the index difference, so distances $1$ and $2$ correspond to weight differences $1$ and $2$.'),
            r('M3', 'For $D\\ge2$, constructs the pairing of all artifacts except one and shows that every choice of the single artifact is realizable (even $t$ and odd $t$ cases).'),
            r('M3', 'For $D=1$, sets up the path matching DP with the two transitions (last artifact single or paired with its predecessor) and the correct base cases.'),
            r('A4', 'Obtains the closed forms for $D\\ge2$ (including the parity and minimum-$c_i$ term) and the $O(N)$ DP for $D=1$, with a matching lower bound.')
          ]
        },
        {
          label: '3',
          marks: 17,
          prompt:
            'Subtask 3 has $Q \\le 5$ and $A[i]=2$, $B[i]=1$ for every $i$. Prove that the answer is $N$ plus the number of connected components of odd size, where the components are the maximal runs of artifacts joined by adjacent pairs with $W[i+1]-W[i]\\le D$. Give an $O(N)$ algorithm per query and explain why no pair can join two different components.',
          answer:
            'The minimum cost is $\\displaystyle N+c_{\\mathrm{odd}}(D)$, where $c_{\\mathrm{odd}}(D)$ is the number of odd-size runs of artifacts whose consecutive weight differences are all at most $D$. The runs are found by one scan, so each query costs $O(N)$ after $O(N\\log N)$ sorting.',
          principle:
            'With $A=2$ and $B=1$ every paired artifact saves exactly $1$, so minimizing the cost is the same as maximizing the number of paired artifacts. Inside a run of consecutive compatible artifacts, consecutive pairing matches all artifacts when the run is even and all but one when it is odd; pairs never cross a gap with weight difference larger than $D$.',
          solution: `Assume the artifacts are sorted by weight. Call an edge $(i,i+1)$ good when $W[i+1]-W[i]\\le D$, and let the maximal runs of consecutive artifacts joined by good edges be the components.

**No pair crosses components.** If $W[j]-W[i]\\le D$ for some $j>i+1$, then for every $k$ with $i\\le k<j$,
$$W[k+1]-W[k]\\le W[j]-W[i]\\le D,$$
because the weights are sorted. Hence all edges between $i$ and $j$ are good and $i,j$ lie in the same component.

**Matched artifacts inside a component of size $m$.** Pair consecutive artifacts of the component: $(s_1,s_2),(s_3,s_4),\\ldots$; every pair is good. If $m$ is even, all $m$ artifacts are paired; if $m$ is odd, exactly one is left single. No solution can do better, because each component contributes at most $m$ matched artifacts when $m$ is even and at most $m-1$ when $m$ is odd.

Since every matched artifact saves $A[i]-B[i]=2-1=1$, the total cost is
$$\\sum_{i=0}^{N-1}A[i]-\\#\\{\\text{matched artifacts}\\}=2N-\\bigl(N-c_{\\mathrm{odd}}(D)\\bigr)=N+c_{\\mathrm{odd}}(D).$$
The scan over the sorted array finds every component in $O(N)$, so each of the at most five queries costs $O(N)$ after the initial $O(N\\log N)$ sort.`,
          rubric: [
            r('B3', 'Rewrites the cost as $2N$ minus the number of paired artifacts, so the task is to maximize the number of pairs.'),
            r('M5', 'Defines the runs of good adjacent edges and proves that a pair cannot join two different runs (monotonicity of sorted weights).'),
            r('M4', 'Shows that a run of size $m$ can be matched completely when $m$ is even and with one unmatched artifact when $m$ is odd, and that this is optimal.'),
            r('A5', 'Concludes that the answer is $N+c_{\\mathrm{odd}}(D)$ and gives an $O(N)$ per-query scan with the initial sort.')
          ]
        },
        {
          label: '4',
          marks: 11,
          prompt:
            'Subtask 4 has $Q \\le 5$ and $N \\le 2000$, but arbitrary weights and costs. Give an $O(N^2)$ dynamic program per query that tries every possible partner of the last artifact, charges the artifacts between the two partners as singles, states the recurrence and its base case, and justifies why the decomposition is exhaustive. Estimate the total work for $N=2000$ and $Q=5$.',
          answer:
            'After sorting, let $S_A[t]=A[0]+\\cdots+A[t-1]$. Then $dp[0]=0$ and for $i\\ge1$ $$dp[i]=\\min\\Bigl(dp[i-1]+A[i-1],\\ \\min_{0\\le j<i-1,\\ W[i-1]-W[j]\\le D}\\bigl(dp[j]+B[j]+B[i-1]+(S_A[i-1]-S_A[j+1])\\bigr)\\Bigr),$$ where the inner minimum is empty when no partner exists. The answer is $dp[N]$. The work is $O(N^2)$ per query, about $2\\times10^{7}$ pair checks for $N=2000$, $Q=5$.',
          principle:
            'Look at the last artifact in sorted order. In the canonical optimal solution the matched artifacts are paired consecutively in sorted order, so if the last artifact is paired with an earlier artifact $j$, every artifact strictly between $j$ and the last one is single; the prefix before $j$ is solved independently.',
          solution: `Sort the artifacts by weight and rename the arrays so that $W[0]\\le\\cdots\\le W[N-1]$. Let $dp[i]$ be the minimum cost of transporting the first $i$ artifacts (indices $0,\\ldots,i-1$), with $dp[0]=0$.

**Canonical form.** By the exchange argument used in Subtask 5, there is an optimal solution in which the matched artifacts, listed in sorted order as $s_1<s_2<\\cdots<s_{2m}$, are paired as $(s_1,s_2),(s_3,s_4),\\ldots$. Consequently, if artifact $i-1$ is paired with artifact $j$, then no artifact strictly between $j$ and $i-1$ is matched: all of them travel alone.

Consider artifact $i-1$ in an optimal plan for the first $i$ artifacts.
- If it travels alone, the remaining artifacts $0,\\ldots,i-2$ are an optimal plan for $dp[i-1]$, so the cost is $dp[i-1]+A[i-1]$.
- If it is paired with artifact $j<i-1$, then $W[i-1]-W[j]\\le D$, the pair pays $B[j]+B[i-1]$, the artifacts $j+1,\\ldots,i-2$ travel alone and contribute $\\sum_{k=j+1}^{i-2}A[k]$, and the artifacts $0,\\ldots,j-1$ are an optimal plan for $dp[j]$. With the prefix sums $S_A[t]=A[0]+\\cdots+A[t-1]$, the middle sum is $S_A[i-1]-S_A[j+1]$, so the cost is $dp[j]+B[j]+B[i-1]+S_A[i-1]-S_A[j+1]$.

These cases exhaust the possibilities for artifact $i-1$, and each transition produces a valid plan, so the recurrence is correct by induction on $i$. The inner minimum scans all $j<i-1$ that are compatible with $i-1$, which is why the algorithm is $O(N^2)$ per query. With $N\\le2000$ and $Q\\le5$ the total is at most about $5\\cdot 2000^2/2=10^7$ pair checks, well within the limits. The DP uses $O(N)$ memory.`,
          rubric: [
            r('B2', 'Sorts by weight and defines $dp[i]$ as the optimum for the prefix of $i$ artifacts, with $dp[0]=0$ and prefix sums of $A$.'),
            r('M5', 'Derives both transitions (last artifact single; last artifact paired with an arbitrary earlier compatible artifact, with all intermediate artifacts charged as singles) and argues the decomposition is exhaustive using the canonical consecutive-pair form.'),
            r('A4', 'States the full recurrence with the middle-sum term, the answer $dp[N]$, the $O(N^2)$ per-query complexity and the resulting total work for the subtask.')
          ]
        },
        {
          label: '5',
          marks: 20,
          prompt:
            'Subtask 5 has $Q \\le 5$ but no bound on $N$ beyond the full constraints. Prove the pairing lemma: after sorting by weight, there is an optimal solution in which every boat contains either one artifact or two artifacts whose sorted indices differ by at most $2$. Then derive the resulting $O(N)$ DP per query and give the total complexity.',
          answer:
            'With sorted weights, an optimal solution uses only singles, pairs $(i,i+1)$ with $W[i+1]-W[i]\\le D$, and triples of consecutive indices in which the middle artifact is single and the outer two are paired when $W[i+2]-W[i]\\le D$. Hence $$dp[i+1]=\\min\\bigl(dp[i]+A[i],\\ dp[i-1]+B[i-1]+B[i],\\ dp[i-2]+B[i-2]+A[i-1]+B[i]\\bigr),$$ with the last two terms present only when the corresponding weight difference is at most $D$. Each query is $O(N)$ and the bound for this subtask is $O(NQ)$.',
          principle:
            'Exchange argument: a matching of sorted artifacts can be normalized so that matched artifacts are paired consecutively, and then any pair spanning at least three indices leaves two consecutive unmatched artifacts that are compatible and can be inserted, contradicting optimality because every saving is positive.',
          solution: `Sort by weight and rename the arrays.

**Lemma 1 (consecutive pairing).** If a set $S$ of artifacts admits a perfect matching in which every pair has weight difference at most $D$, then the matching that pairs the elements of $S$ in sorted order, $(s_1,s_2),(s_3,s_4),\\ldots$, is also feasible.

Proof. Take any feasible matching of $S$ and look at the smallest element $s_1$; suppose it is paired with $s_k$, $k>2$. Let $s_2$ be paired with $s_\\ell$. Replace the pairs $(s_1,s_k)$ and $(s_2,s_\\ell)$ by $(s_1,s_2)$ and $(s_k,s_\\ell)$. The first pair is feasible because $W[s_2]\\le W[s_k]$ implies $W[s_2]-W[s_1]\\le W[s_k]-W[s_1]\\le D$. For the second pair, if $\\ell<k$ then $s_\\ell$ lies between $s_1$ and $s_k$, so $|W[s_k]-W[s_\\ell]|\\le W[s_k]-W[s_1]\\le D$; if $\\ell>k$ then $s_k$ lies between $s_2$ and $s_\\ell$, so $|W[s_\\ell]-W[s_k]|\\le W[s_\\ell]-W[s_2]\\le D$. In both cases the swap keeps a feasible matching, and it increases the number of pairs among the first elements. Repeating the argument normalizes the matching to consecutive pairs.

**Lemma 2 (no long pair).** There is an optimal solution in which every pair has sorted-index distance at most $2$.

Proof. Take an optimal solution whose set $S$ of matched artifacts is paired as in Lemma 1 and which has the minimum number of pairs of distance at least $3$. Suppose a pair is $(s_t,s_{t+1})$ with $s_{t+1}-s_t\\ge3$. Then $u=s_t+1$ and $u+1=s_t+2$ are not in $S$. Since $W[s_{t+1}]-W[s_t]\\le D$ and the weights are sorted,
$$W[u+1]-W[u]\\le W[s_{t+1}]-W[s_t]\\le D.$$
Inserting the compatible adjacent pair $(u,u+1)$ into $S$ keeps the set matchable: pair the elements of $S$ consecutively; inserting two adjacent elements at an even position adds the pair $(u,u+1)$ and changes nothing else, while inserting at an odd position re-pairs only the two neighbouring pairs, and monotonicity of the sorted weights keeps both new pairs feasible. The objective increases by $c_u+c_{u+1}>0$, contradicting optimality.

**DP.** By Lemma 2, in sorted order an artifact is either single, or paired with its immediate successor, or paired with the artifact two places later (leaving the middle artifact single). Let $dp[i]$ be the minimum cost for the first $i$ artifacts. Then
$$dp[i+1]=\\min\\begin{cases} dp[i]+A[i],\\\\ dp[i-1]+B[i-1]+B[i] & \\text{if } W[i]-W[i-1]\\le D,\\\\ dp[i-2]+B[i-2]+A[i-1]+B[i] & \\text{if } W[i]-W[i-2]\\le D, \\end{cases}$$
with out-of-range terms omitted. The three cases are exhaustive by Lemma 2 and each is feasible by the stated condition, so the DP is correct. It uses $O(N)$ time and memory per query; with $Q\\le5$ the total is $O(NQ)$, which is at most $5\\times10^5$ steps.`,
          rubric: [
            r('B4', 'States the two structural lemmas: consecutive pairing of any matchable set, and the existence of an optimal solution whose pairs have sorted-index distance at most $2$.'),
            r('M5', 'Proves the consecutive-pairing lemma by the partner-swap argument, using monotonicity of the sorted weights in both cases $\\ell<k$ and $\\ell>k$.'),
            r('M4', 'Proves the distance-at-most-two lemma: a longer pair leaves two consecutive unmatched compatible artifacts whose insertion strictly improves the objective, with the parity of the insertion position handled.'),
            r('A7', 'Derives the three-transition $O(N)$ DP from the lemma, states the feasibility conditions and the answer $dp[N]$, and gives the $O(NQ)$ total complexity.')
          ]
        },
        {
          label: '6',
          marks: 15,
          prompt:
            'Subtask 6 has $A[i]=2$ and $B[i]=1$ for every $i$, but $Q$ may be as large as $100\\,000$. Give an offline algorithm in $O((N+Q)\\log N)$: sort the queries by $D$, add the good adjacent edges in increasing order of weight difference, and maintain the number of odd-size components with a disjoint-set union structure. Prove that the maintained quantity is exactly the number of artifacts that must travel alone.',
          answer:
            'Sort the queries by $E$. For each adjacent pair with $W[i+1]-W[i]\\le E$, union $i$ and $i+1$. If the current number of odd-size components is $c_{\\mathrm{odd}}$, the answer to the query is $N+c_{\\mathrm{odd}}$. Each union changes $c_{\\mathrm{odd}}$ by at most one, so all queries are answered in $O((N+Q)\\log N)$ total time after sorting.',
          principle:
            'For unit savings the cost is $N$ plus the number of artifacts left alone, and inside a connected run of compatible adjacent artifacts the maximum number of paired artifacts is the run size rounded down to even, so exactly the odd runs contribute one unmatched artifact.',
          solution: `Assume the artifacts are sorted by weight and write $d_i=W[i+1]-W[i]$ for $0\\le i<N-1$.

**Components.** For a fixed $D$, join $i$ and $i+1$ whenever $d_i\\le D$. As in Subtask 3, a pair of non-adjacent artifacts can be compatible only if every adjacent difference between them is at most $D$, so the connected components are exactly the maximal runs of good edges and no pair joins two components.

**Unmatched count.** A component of size $m$ is a path; pairing consecutive vertices matches all $m$ vertices when $m$ is even and $m-1$ when $m$ is odd, and no plan can match more. Hence the number of artifacts that travel alone is exactly the number of odd-size components, and the cost is
$$2N-\\bigl(N-c_{\\mathrm{odd}}\\bigr)=N+c_{\\mathrm{odd}}.$$

**Offline processing.** Sort the at most $N-1$ edges by $d_i$ and the $Q$ queries by $E[j]$. Sweep the queries in increasing $E$; before answering a query, union every edge with $d_i\\le E$. Maintain $c_{\\mathrm{odd}}$ explicitly: initially every vertex is a component of size $1$, so $c_{\\mathrm{odd}}=N$. When two components of sizes $x$ and $y$ merge, the parity contribution changes from $[x\\text{ odd}]+[y\\text{ odd}]$ to $[x+y\\text{ odd}]$, so $c_{\\mathrm{odd}}$ decreases by $1$ if both sizes are odd and stays the same otherwise. With path compression and union by size, all unions cost $O(N\\alpha(N))$, sorting costs $O((N+Q)\\log(N+Q))$, and each query is answered in $O(1)$ after its unions. The total is $O((N+Q)\\log(N+Q))$.`,
          rubric: [
            r('B3', 'Reformulates the unit-cost case as $N$ plus the number of unmatched artifacts, with the cost identity $2N-(N-c_{\\mathrm{odd}})$ explained.'),
            r('M4', 'Proves that components are maximal runs of good adjacent edges and that a component of size $m$ contributes exactly $m\\bmod 2$ unmatched artifacts.'),
            r('M3', 'Designs the offline sweep: sort edges by $d_i$, sort queries by $E$, and update the odd-component count on each union.'),
            r('A5', 'Obtains $O((N+Q)\\log(N+Q))$ total time, states the union rule for $c_{\\mathrm{odd}}$ explicitly, and proves the answer formula for every query.')
          ]
        },
        {
          label: '7',
          marks: 18,
          prompt:
            'Subtask 7 has the full constraints. Describe the $O((N+Q)\\log N)$ solution that combines the three-transition DP with offline processing: build a segment tree of $3\\times3$ min-plus transfer matrices, schedule the two possible pair events of every index by their weight difference, activate the events in increasing $D$, and read the answer from the root matrix. Give the matrix, the event list, the correctness argument and the complexity.',
          answer:
            'Sort by weight. For each index $i$, let $M_i$ be the $3\\times3$ min-plus matrix with row $0$ equal to $(A[i],\\ B[i-1]+B[i],\\ B[i-2]+A[i-1]+B[i])$, row $1$ equal to $(0,\\infty,\\infty)$ and row $2$ equal to $(\\infty,0,\\infty)$, where the second entry of row $0$ is enabled when $W[i]-W[i-1]\\le D$ and the third when $W[i]-W[i-2]\\le D$. Each index contributes two events with thresholds $W[i]-W[i-1]$ and $W[i]-W[i-2]$; after activating all events with threshold at most $E[j]$, the answer is the $(0,0)$ entry of the min-plus product $M_{N-1}\\otimes\\cdots\\otimes M_0$. The segment tree maintains this product under point updates in $O(\\log N)$ each, so the total is $O((N+Q)\\log N)$.',
          principle:
            'The three-transition DP is a linear recurrence in the min-plus semiring, so it is computed by a product of fixed-size matrices; a pair transition becomes available exactly when $D$ reaches its weight difference, so sorting the $2N$ events and the queries turns the parametric problem into point updates of a segment-tree product.',
          solution: `Sort the artifacts by weight and rename all arrays. Let $dp[i]$ be the minimum cost for the first $i$ artifacts, with $dp[0]=0$ and $dp[i]=\\infty$ for $i<0$.

**Transfer matrix.** By the pairing lemma of Subtask 5, the only transitions into position $i$ are:
- single: $dp[i+1]\\le dp[i]+A[i]$;
- pair $(i-1,i)$: $dp[i+1]\\le dp[i-1]+B[i-1]+B[i]$, allowed when $W[i]-W[i-1]\\le D$;
- pair $(i-2,i)$ with $i-1$ single: $dp[i+1]\\le dp[i-2]+B[i-2]+A[i-1]+B[i]$, allowed when $W[i]-W[i-2]\\le D$.

Pack the last three DP values into the column vector $v_i=(dp[i],dp[i-1],dp[i-2])^{\\mathsf T}$. Then $v_{i+1}=M_i\\otimes v_i$ in the min-plus semiring, where
$$M_i=\\begin{pmatrix} A[i] & B[i-1]+B[i] & B[i-2]+A[i-1]+B[i]\\\\ 0 & \\infty & \\infty\\\\ \\infty & 0 & \\infty\\end{pmatrix},$$
with the unavailable entries set to $\\infty$ (for $i=0$ the last two entries of row $0$ are $\\infty$; for $i=1$ the last entry is $\\infty$). The initial vector is $v_0=(0,\\infty,\\infty)^{\\mathsf T}$, so the answer is the $(0,0)$ entry of the product $P=M_{N-1}\\otimes\\cdots\\otimes M_0$: indeed $P\\otimes v_0$ has first coordinate $P[0][0]$.

**Events.** For every $i\\ge1$ create the event $(W[i]-W[i-1],\\,i,\\,1)$ and for every $i\\ge2$ the event $(W[i]-W[i-2],\\,i,\\,2)$. Sorting the events by threshold and sweeping the queries in increasing $E[j]$, before a query activate every event with threshold at most $E[j]$: an event of type $1$ sets $M_i[0][1]=B[i-1]+B[i]$, and an event of type $2$ sets $M_i[0][2]=B[i-2]+A[i-1]+B[i]$. Ties are processed before answering, so a pair whose difference equals $D$ is available.

**Segment tree.** Store the min-plus product of a range of matrices in every node, with the identity matrix (zero diagonal, $\\infty$ elsewhere) on the leaves outside $[0,N-1]$. A point update recomputes $O(\\log N)$ matrices, each multiplication costing $3^3=27$ min-plus operations. After all activations for a query, the root product is $P$, and the answer is $P[0][0]$. Since each of the $2N$ events is activated once and each query is answered after its updates, the total is $O((N+Q)\\log N)$ time and $O(N)$ memory.

**Correctness.** The DP is the one proved correct in Subtask 5. For a fixed $D$, the matrix product reproduces exactly the same recurrence, and the segment tree maintains the product of precisely the matrices whose enabled entries correspond to pairs with weight difference at most $D$. Hence every query returns the true optimum.`,
          rubric: [
            r('B3', 'Sorts by weight and restates the three transitions (single, pair with the predecessor, pair at distance two with the middle single) with their exact weight conditions.'),
            r('M5', 'Builds the $3\\times3$ min-plus transfer matrix, including the shift rows, and shows that the product reproduces the DP from the initial vector $(0,\\infty,\\infty)$.'),
            r('M4', 'Lists the $2N$ events with thresholds $W[i]-W[i-1]$ and $W[i]-W[i-2]$, activates them in increasing $D$ with ties handled, and explains the point updates.'),
            r('A6', 'States the segment-tree product, the answer $P[0][0]$, the $O((N+Q)\\log N)$ time and $O(N)$ memory, and argues correctness for every query against the Subtask 5 DP.')
          ]
        }
      ]
    },
    {
      no: 2,
      title: 'Message - sending bits through 15 tainted positions',
      marks: 100,
      stem: `Aisha has a message $M$ of $S$ bits that she wants to send to Basma. A packet is a sequence of 31 bits indexed from $0$ to $30$. Cleopatra controls exactly 15 of the 31 positions: there is an array $C$ of length 31 with exactly 15 ones and 16 zeros, and for every packet Cleopatra may change the bits in the positions where $C[i]=1$; the other 16 bits arrive unchanged. The set of controlled positions is the same for all packets, Aisha knows $C$ exactly, and Basma knows only that there are 15 controlled positions but not which ones.

**Interaction protocol (in words).** Aisha implements
\`void send_message(std::vector<bool> M, std::vector<bool> C)\`.
Inside it she may call
\`std::vector<bool> send_packet(std::vector<bool> A)\`
at most 100 times; the argument $A$ is the 31-bit packet she wants to send, and the return value is the tainted packet that Basma will receive. Immediately after each call Aisha learns the tainted packet, so she may adapt the next packet to what Basma has received so far.

Basma implements
\`std::vector<bool> receive_message(std::vector<std::vector<bool>> R)\`.
Here $R$ contains all tainted packets of one \`send_message\` call, in the order in which Aisha sent them. Basma does not see $C$, does not see the original packets, and does not communicate back; she must return the original message $M$ of length $S$.

The two procedures run in two separate programs: they cannot share variables or call each other, and the only information that crosses from Aisha to Basma is the list of tainted packets. The strategy, however, is public and may be different for every possible $C$ (Aisha knows $C$), while Basma's decoder must work for every $C$ and every legal behaviour of Cleopatra. \`send_message\` is called at most 2100 times in each test case, and each call is matched by exactly one \`receive_message\` call (the two sequences may be interleaved in any order).

**Constraints.** $1 \\le S \\le 1024$; $C$ has exactly 31 entries, 16 of them zero and 15 of them one.

**Official subtasks and scoring.** If any call is illegal or any returned message is wrong, that test case scores $0$. Otherwise let $Q$ be the maximum number of \`send_packet\` calls over all \`send_message\` calls. Define $X=1$ if $Q\\le66$ and $X=0.95^{Q-66}$ if $66<Q\\le100$. Subtask 1 ($S\\le64$) is worth $10X$ points and Subtask 2 (no additional constraints) is worth $90X$ points. The base points used in this paper are 10 and 90.

**Example.** Take $S=4$, $M=[0,1,1,0]$, and $C$ with zeros in positions $0,\\ldots,15$ and ones in positions $16,\\ldots,30$. Suppose Cleopatra fills her positions with alternating bits, starting with $0$ at position $16$. Aisha may send the first two message bits by writing the first bit in positions $0,\\ldots,7$ and the second bit in positions $8,\\ldots,15$; the tainted packet is
\`[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0]\`.
A second packet sends the last two bits analogously. Basma can then take the first pair of equal consecutive bits and the last pair of equal consecutive bits from each packet and recover $[0,1,1,0]$. This particular decoding is correct for the example but is not correct in general.

**Sample grader.** The input begins with $T$, then for each scenario the length $S$, the $S$ message bits, and the 31 entries of $C$. For each scenario the output is $K$ (the number of packets), then $L$ (the length of the returned message), then the returned bits.`,
      parts: [
        {
          label: '1',
          marks: 10,
          prompt:
            'Subtask 1 has $S\\le64$. Give a strategy that uses at most 66 packets, prove that Basma recovers every bit correctly for every possible controlled set $C$ and every legal Cleopatra behaviour, and check the constraints on the number of calls. State the resulting value of $X$ and the subtask score.',
          answer:
            'For each message bit $b$, Aisha sends one packet consisting of 31 copies of $b$. Basma reads each packet by majority and obtains $b$ because at least 16 of the 31 received bits equal $b$. The number of packets is $S\\le64\\le66$, so $X=1$ and the subtask scores 10 points.',
          principle:
            'The 16 uncontrolled positions are a strict majority of 31: whatever Cleopatra writes in her 15 positions, a packet of 31 equal bits always contains at least 16 copies of the sent bit, so majority decoding is exact.',
          solution: `**Strategy.** For each bit $b$ of $M$, in order, Aisha calls \`send_packet\` with the packet $(b,b,\\ldots,b)$ of length 31. She ignores the returned tainted packet; the strategy needs no feedback. Basma, on receiving the $t$-th packet $B_t$, outputs the majority value of its 31 bits.

**Correctness.** The 16 positions with $C[i]=0$ are received exactly as sent, so $B_t$ contains $b$ in those 16 positions. The remaining 15 positions may contain either value. Hence $B_t$ contains at least 16 copies of $b$ and at most 15 copies of $1-b$, so its majority is $b$ for every possible behaviour of Cleopatra. Basma therefore recovers every bit of $M$ in order.

**Complexity and limits.** Aisha sends exactly $S$ packets, each of 31 bits, so the number of calls is $S\\le64<100$, and both procedures run in $O(31S)$ time. Since $S\\le64\\le66$, the multiplier is $X=1$ and the subtask is worth the full 10 points. The strategy works for every $C$ without knowing it, so no assumption on Cleopatra is needed.`,
          rubric: [
            r('B2', 'Uses the fact that exactly 16 positions are uncontrolled and 15 are controlled, so the uncontrolled positions form a strict majority of every packet.'),
            r('M4', 'Sends each message bit as one packet of 31 equal bits and decodes each packet by majority, without relying on knowing $C$ or on the returned packets.'),
            r('A4', 'Proves the majority is always the sent bit, counts $Q=S\\le64\\le66$, and concludes $X=1$ and a score of 10 points.')
          ]
        },
        {
          label: '2',
          marks: 90,
          prompt:
            'Subtask 2 has the full constraints $S\\le1024$. Give a 66-packet construction. First reduce the message to a fixed length of 1025 bits. Then let $a_1<\\cdots<a_{16}$ be the uncontrolled indices and let $h(a_t)=(a_{t+1}-a_t)\\bmod31$ be the cyclic gap to the next uncontrolled index, with $a_{17}=a_1$. Encode the gap $h(i)$ in column $i$ by a one-hot unary code: $h(i)-1$ zeros followed by a one, and then message bits. Explain Basma\'s decoder (the first one in each column defines a successor function; the unique directed cycle of length 16 is exactly the set of uncontrolled indices), count the available cells, and prove that the construction is correct for every $C$ and every Cleopatra behaviour.',
          answer:
            'Pad $M$ to exactly 1025 bits by appending copies of the complement of its last bit; Basma strips the maximal trailing run. For each of the 16 uncontrolled columns $i$, write $0$ in packets $0,\\ldots,h(i)-2$, write $1$ in packet $h(i)-1$, and write the next message bits in packets $h(i),\\ldots,65$. The 16 uncontrolled columns contain $66\\cdot16-\\sum_i h(i)=1056-31=1025$ message cells. Basma computes, for each column $i$, the position $r_i$ of its first $1$ and sets $\\mathrm{nxt}(i)=(i+r_i+1)\\bmod31$; the unique cycle of length 16 consists exactly of the uncontrolled columns. Reading those columns after their first $1$, in increasing column order, gives the 1025 padded bits, and removing the trailing run recovers $M$. The number of packets is $Q=66$, so $X=1$ and the subtask scores 90 points.',
          principle:
            'The cyclic gaps between consecutive uncontrolled indices sum to 31, so encoding them by unary one-hot codes costs exactly 31 of the $66\\cdot16=1056$ safe cells and leaves 1025 cells, the fixed message length. Basma does not need to know $C$: the successor function built from the first one in each column has the uncontrolled columns as a 16-cycle, and no cycle can contain a controlled column because a controlled column has no constraint on its first one.',
          solution: `**Step 1: fixed length.** A message of length $S\\le1024$ is transformed into a string of exactly 1025 bits: let $b$ be the last bit of $M$, append copies of $1-b$ until the length is 1025, and call the result $M'$. Basma inverts this by taking the last bit $z$ of the 1025 decoded bits and deleting the maximal suffix all of whose bits equal $z$; the bit before that suffix is $1-z$, so exactly the appended bits are removed and $M$ is recovered. The map is injective because the appended run is determined by $M$, and $1025=1024+1$ covers all lengths $1,\\ldots,1024$.

**Step 2: the safe columns and their gaps.** Sort the indices with $C[i]=0$ as $a_1<\\cdots<a_{16}$ and put $a_{17}=a_1$. Define $h(a_t)=(a_{t+1}-a_t)\\bmod31$, computed in $\\{1,\\ldots,30\\}$ (the value $0$ is impossible because the indices are distinct). Since the 16 indices are distinct, $h(a_t)\\le16$ for every $t$, and
$$\\sum_{t=1}^{16}h(a_t)=31,$$
because the cyclic gaps tile the 31 positions exactly once. Write $h(i)$ for the gap starting at an uncontrolled index $i$.

**Step 3: encoding.** Aisha prepares 66 packets, each a 31-bit vector. For every uncontrolled column $i$:
- in packets $0,1,\\ldots,h(i)-2$ write $0$ in column $i$;
- in packet $h(i)-1$ write $1$ in column $i$;
- in packets $h(i),h(i)+1,\\ldots,65$ write the next unused bits of $M'$ in column $i$.

The columns are processed in increasing order of $i$, and the message pointer advances across all 16 uncontrolled columns. The 15 controlled columns can be filled with arbitrary bits, for example all zeros, because Cleopatra overwrites them. The total number of cells used for the encoding is $\\sum_i h(i)=31$ (one $1$ and $h(i)-1$ zeros per column), and the total number of cells in the 16 uncontrolled columns is $16\\cdot66=1056$, so exactly $1056-31=1025$ cells carry $M'$. This is exactly the budget that makes 66 packets sufficient for this construction; with 65 packets the 16 uncontrolled columns would have only $65\\cdot16-31=1009<1025$ cells.

**Step 4: decoding.** Basma receives 66 packets. For each column $i$, let $r_i$ be the smallest packet index in which column $i$ contains a $1$; if the column contains no $1$ at all, set $r_i=66$ (any sentinel value works). Define
$$\\mathrm{nxt}(i)=(i+r_i+1)\\bmod31.$$
For an uncontrolled column $i$, the first $1$ is exactly at packet $h(i)-1$, so $r_i=h(i)-1$ and $\\mathrm{nxt}(i)=i+h(i)=a_{t+1}$, the next uncontrolled index. Hence the 16 uncontrolled indices form a directed cycle of length 16 in the functional graph $i\\mapsto\\mathrm{nxt}(i)$.

Now Basma looks for a cycle of length exactly 16. One exists (the uncontrolled cycle). A cycle containing a controlled index cannot exist: along the cycle, every uncontrolled index is followed by the next uncontrolled index, so once the walk enters the uncontrolled set it never leaves it; therefore a cycle that contains a controlled index consists only of controlled indices, and there are only 15 of them. So the 16-cycle is unique and consists exactly of the uncontrolled indices. Basma finds it by starting from every vertex $s$, following $\\mathrm{nxt}$ 16 times, and keeping the $s$ that returns to itself after exactly 16 steps and not after fewer steps; equivalently, she follows the walk and marks the vertices of the unique 16-cycle. The sentinel choice for columns without a $1$ does not affect this argument, because all 16 uncontrolled columns do contain their one-hot $1$ within the first 16 packets.

Knowing the 16 uncontrolled columns and, for each, the value $h(i)=(\\mathrm{nxt}(i)-i)\\bmod31$, Basma reads the bits in packets $h(i),\\ldots,65$ of column $i$, in increasing order of $i$. This concatenation is exactly $M'$. She then removes the maximal trailing run to obtain $M$.

**Correctness.** The encoding is a deterministic function of $M$ and $C$, so the decoder sees the $16\\cdot66$ safe cells exactly as Aisha wrote them; the controlled cells are arbitrary but the decoder never reads them (it only reads the columns of the 16-cycle, all of which are uncontrolled). The 16-cycle is identified correctly by the argument above, and the message order matches the encoder's column order. Hence the returned message is always $M$, for every legal behaviour of Cleopatra, and the strategy does not even need the feedback that Aisha receives.

**Complexity and score.** Aisha writes $66\\cdot31$ cells and Basma scans the same number, so both procedures run in $O(66\\cdot31+S)$ time and $O(66\\cdot31)$ memory. The number of packets is $Q=66$, hence $X=1$ and the subtask is worth 90 points. The construction also works for $S\\le64$ (with $Q=66$), but Subtask 1 uses the cheaper majority strategy.`,
          rubric: [
            r('B10', 'Pads the message to exactly 1025 bits using copies of the complement of the last bit, and proves that stripping the maximal trailing run inverts the padding injectively for every $S\\le1024$.'),
            r('B6', 'Orders the 16 uncontrolled indices cyclically and defines the gaps $h(i)$; proves $1\\le h(i)\\le16$ and $\\sum_i h(i)=31$.'),
            r('M14', 'Describes the one-hot unary encoding in every uncontrolled column: $h(i)-1$ zeros, then one $1$, then message bits; verifies that the encoding occupies exactly 31 cells.'),
            r('M12', 'Defines the decoder successor $\\mathrm{nxt}(i)=(i+r_i+1)\\bmod31$ from the first $1$ in each column and proves that every uncontrolled column points to the next uncontrolled column.'),
            r('M10', 'Proves that no cycle of length 16 can contain a controlled index, so the unique 16-cycle is exactly the uncontrolled set, and explains how Basma finds it.'),
            r('M8', 'Reads the message cells after the first $1$ in each of the 16 uncontrolled columns in increasing column order and strips the padding, matching the encoder order.'),
            r('A18', 'Counts $66\\cdot16-31=1025$ message cells, so 66 packets suffice; states $Q=66$ and $X=1$.'),
            r('A12', 'Gives the $O(66\\cdot31+S)$ time and memory bounds and argues correctness for every $C$ and every legal Cleopatra behaviour, including columns with no $1$.')
          ]
        }
      ]
    },
    {
      no: 3,
      title: 'Tree - coefficients with bounded subtree sums',
      marks: 100,
      stem: `Consider a tree with $N$ vertices numbered from $0$ to $N-1$. Vertex $0$ is the root, and for every $i$ with $1\\le i<N$ the parent of $i$ is $P[i]$, where $P[i]<i$; set $P[0]=-1$. The subtree of $i$ consists of $i$ and all vertices whose parent, parent's parent, parent's parent's parent, and so on, is $i$. In the example tree with $N=6$ from the original statement, the parent array is $[-1,0,0,2,2,2]$: the root $0$ has children $1$ and $2$, and vertex $2$ has children $3,4,5$. The subtree of $2$ is $\\{2,3,4,5\\}$, the subtree of $4$ is $\\{4\\}$, and the subtree of $0$ is all six vertices. Every vertex $i$ has a nonnegative integer weight $W[i]$.

A coefficient sequence assigns an integer $C[i]$ to every vertex; the entries may be negative, zero or positive. For a query $(L,R)$, the sequence is valid if for every vertex $i$ the sum of the coefficients in the subtree of $i$ lies between $L$ and $R$ inclusive. The cost of vertex $i$ is $|C[i]|\\cdot W[i]$, and the total cost is the sum over all vertices. For each query compute the minimum total cost of a valid coefficient sequence. A valid sequence always exists.

**Implementation.** Implement
\`void init(std::vector<int> P, std::vector<int> W)\`
(called once per test case) and
\`long long query(int L, int R)\`
(called $Q$ times after \`init\`), which returns the answer for that query.

**Constraints.** $1\\le N\\le200\\,000$; $1\\le Q\\le100\\,000$; $P[0]=-1$ and $0\\le P[i]<i$; $0\\le W[i]\\le10^{6}$; $1\\le L\\le R\\le10^{6}$ in every query.

**Official subtasks.** (1) $Q\\le10$, $W[P[i]]\\le W[i]$ for all $i\\ge1$: 10 points. (2) $Q\\le10$, $N\\le2000$: 13 points. (3) $Q\\le10$, $N\\le60\\,000$: 18 points. (4) $W[i]=1$ for all $i$: 7 points. (5) $W[i]\\le1$ for all $i$: 11 points. (6) $L=1$: 22 points. (7) no additional constraints: 19 points.

**Example.** With \`init([-1,0,0],[1,1,1])\` the tree is a root with two leaves and all weights are $1$. The call \`query(1,1)\` requires every subtree sum to equal $1$. The coefficients $[-1,1,1]$ are the only valid sequence: the leaves have $C=1$, the root has $C=-1$ since $1+1-1=1$, and the cost is $1+1+1=3$. The call \`query(1,2)\` has optimum $2$, attained by $[0,1,1]$: the root subtree sum is $2\\in[1,2]$ and the leaves cost $1$ each.

**Sample grader.** The input is $N$; the $N-1$ values $P[1],\\ldots,P[N-1]$; the $N$ values $W[0],\\ldots,W[N-1]$; then $Q$; then $Q$ lines with $L[j]$ and $R[j]$. The output is the answer $A[j]$ for each query, one per line.`,
      parts: [
        {
          label: '1',
          marks: 10,
          prompt:
            'Subtask 1 has $Q\\le10$ and $W[P[i]]\\le W[i]$ for every $i\\ge1$, so weights never decrease from parent to child. Prove that there is an optimal solution in which every leaf has $C=L$ and every internal vertex has $C\\le0$, and that in the same solution every internal vertex dumps only its forced excess, that is, the subtree sum equals $\\min(R,T)$ where $T$ is the sum of its children\'s subtree sums. Give the resulting $O(N)$ per-query algorithm.',
          answer:
            'Every leaf has $C=L$. For an internal vertex with children sums adding to $T$, set $S=\\min(R,T)$ and pay $W[i]\\cdot(T-S)$; this is forced excess only. A bottom-up pass computes all subtree sums and the total cost in $O(N)$ per query, so the subtask costs $O(NQ)$.',
          principle:
            'An internal vertex never benefits from adding water: $C[i]>0$ can be reduced by one, lowering the cost and keeping every subtree sum at least $L$. Since the parent is at most as expensive as the child, moving an optional dump one level up never increases the cost, so only the excess that cannot be passed up is dumped.',
          solution: `Let $S_i$ be the sum of the coefficients in the subtree of $i$. Then $S_i\\in[L,R]$ and
$$C_i=S_i-\\sum_{j\\text{ child of }i}S_j.$$
For a leaf, $C_i=S_i\\ge L$.

**Internal vertices never add water.** If $C_i>0$ for an internal vertex, subtract $1$ from $C_i$. Then $S_i$ decreases by $1$, and $S_i\\ge C_i+L>L$, so the lower bound at $i$ still holds; no other subtree sum changes, and $|C_i|$ decreases. This contradicts optimality. Hence $C_i\\le0$ for every internal vertex, and the cost of $i$ is $W[i](T_i-S_i)$ where $T_i=\\sum_{j\\text{ child}}S_j$.

**Leaves can be taken at $L$.** Suppose a leaf has $C_i>L$. Decrease $C_i$ by $1$: $S_i$ and every ancestor's subtree sum decrease by $1$, and $S_i$ stays at least $L$. If no ancestor's lower bound breaks, the cost decreases by $W[i]$, contradicting optimality. Otherwise let $u$ be the lowest ancestor whose subtree sum would fall below $L$; its sum was exactly $L$. The vertex $u$ cannot have $C_u=0$: then $T_u=L$, and since every child of $u$ has subtree sum at least $L$, one child would already have sum $L$, contradicting the choice of $u$ as the lowest such ancestor. Hence $C_u<0$. Increase $C_u$ by $1$: then $S_u$ is restored to $L$ and all sums above $u$ are restored, while no sum between the leaf and $u$ is affected by this second change, and $|C_u|$ decreases by $1$. The net change is $-W[i]-W[u]<0$, again a contradiction. Therefore an optimal solution with every leaf at $C=L$ exists.

**Forced dumping only.** Take an optimal solution with leaves at $L$ and internal $C\\le0$. Consider a non-root internal vertex $i$ with $T_i>R$ and suppose it dumps more than $T_i-R$, i.e. $S_i<R$. Undo one unit of this optional dump: increase $S_i$ by $1$ and decrease $C_{\\mathrm{par}(i)}$ by $1$. Then $S_i$ stays at most $R$, the parent's subtree sum is unchanged, and the cost changes by $-W[i]+W[\\mathrm{par}(i)]\\ge0$ because $W[\\mathrm{par}(i)]\\le W[i]$. The root never dumps optionally, because an extra unit at the root has no ancestor that could benefit. Repeating removes all optional dumps without increasing the cost, so $S_i=\\min(R,T_i)$ at every internal vertex.

**Algorithm.** Process the vertices in reverse index order (children have larger indices than their parents, so a single reverse pass is bottom-up). For a leaf set $S_i=L$ and add $W[i]L$. For an internal vertex compute $T_i$ from its children, set $S_i=\\min(R,T_i)$, and add $W[i](T_i-S_i)$. The answer is the total. The pass visits every vertex and every edge once, so each query costs $O(N)$; with $Q\\le10$ the subtask is $O(NQ)$, well within the limits.`,
          rubric: [
            r('B2', 'Introduces $S_i$ and the identity $C_i=S_i-\\sum_{\\text{children}}S_j$, and records the leaf identity $C_i=S_i\\ge L$.'),
            r('M4', 'Proves that an optimal solution has $C_i\\le0$ at internal vertices (reducing a positive coefficient lowers the cost and keeps $S_i\\ge L$).'),
            r('M2', 'Proves that optional dumping can be moved to the parent without increasing the cost, using $W[\\mathrm{par}(i)]\\le W[i]$, and that leaves can be taken at $C=L$.'),
            r('A2', 'Gives the bottom-up $S_i=\\min(R,T_i)$ algorithm, its $O(N)$ per-query cost and the $O(NQ)$ total for the subtask.')
          ]
        },
        {
          label: '2',
          marks: 13,
          prompt:
            'Subtask 2 has $Q\\le10$ and $N\\le2000$, with arbitrary weights. Introduce the bottom-up ticket greedy: every subtree maintains a multiset of tickets $(c,q)$ meaning that the subtree can lower its output by up to $q$ units at cost $c$ per unit. At a vertex with children sums adding to $T$, explain why the vertex can dump up to $T-L$ units itself and why the ticket it passes to its parent has cost $W[i]$ and capacity equal to its remaining slack. Describe the $O(N^2\\log N)$ per-query implementation with vectors.',
          answer:
            'At vertex $i$ merge the children\'s ticket multisets, compute $T$, pay the forced excess $\\max(0,T-R)$ using the cheapest tickets (including the vertex\'s own dumping at $W[i]$), then insert the ticket $(W[i],\\,S_i-L)$ and pass the multiset to the parent; a leaf passes the empty set and costs $W[i]L$. With vectors and sorting the implementation is $O(N^2\\log N)$ per query, which is at most about $10^{7}\\log N$ operations for $N\\le2000$, $Q\\le10$.',
          principle:
            'With leaves fixed at $L$ and internal coefficients nonpositive, the only decisions are how much each vertex dumps. Every unit of excess can be dumped at any vertex on the way up, so the marginal cost of a unit is the cheapest available ticket; the laminar structure of subtrees makes the cheapest-first greedy optimal by a standard exchange argument.',
          solution: `Keep the conventions of Subtask 1: $S_i$ is the subtree sum, $T_i$ is the sum of the children's subtree sums, $C_i\\le0$ at internal vertices, leaves have $C_i=L$, and the cost of an internal vertex is $W[i]\\cdot(T_i-S_i)$.

**Tickets.** A ticket $(c,q)$ attached to a subtree means: the subtree can reduce its output $S_i$ by any amount $x\\le q$, at cost $c$ per unit, without violating any constraint inside the subtree. Equivalently, $c$ is the cost of the next unit of dumping inside that subtree.

**Processing a vertex.** Let the child subtrees have outputs $S_j$ and ticket multisets $M_j$, and let $T=\\sum_j S_j$. The vertex may dump at most $T-L$ units itself (because $S_i\\ge L$), at cost $W[i]$ per unit. The excess that must be removed to satisfy $S_i\\le R$ is $F=\\max(0,T-R)$. Pay $F$ by repeatedly taking the cheapest available option among the merged children tickets and the vertex's own dumping (cost $W[i]$); each consumed unit lowers the required excess by one. After this, the vertex's output is $S_i=T-d_i$ where $d_i$ is the amount dumped at $i$, and its remaining own capacity is $S_i-L$ (if the forced units were removed by children's tickets, $T$ itself decreased, so $S_i-L$ is correspondingly smaller). Pass to the parent the multiset consisting of the unused children tickets plus the new ticket $(W[i],\\,S_i-L)$. A leaf has $T=0$, $S_i=L$, passes no ticket, and contributes $W[i]L$.

**Why the greedy is optimal.** The constraints "the total dumped inside subtree $i$ is at most $S_i-L$" are laminar: for nested subtrees the allowed regions are nested, and for disjoint subtrees they are independent. In a laminar family, if a unit is dumped at cost $c_1$ while a cheaper available unit of capacity $c_2<c_1$ exists, swapping the two units keeps every constraint satisfied and does not increase the cost. Repeating the swap produces the cheapest-first solution, which is exactly the ticket greedy. Forced units must be paid because $S_i\\le R$ cannot be violated; optional units are never paid early, since the parent can decide later whether they are needed.

**Implementation for this subtask.** Store each subtree's tickets as a vector of pairs $(c,q)$. At a vertex, concatenate the children's vectors (total size proportional to the subtree size), sort by $c$, and consume the forced amount from the front, splitting the last used ticket if necessary. Then append $(W[i],S_i-L)$. The concatenation and sorting cost $O(s\\log s)$ at a subtree of size $s$; summed over the tree this is $O(N^2\\log N)$ in the worst case (a path), which is acceptable for $N\\le2000$ and $Q\\le10$.`,
          rubric: [
            r('B3', 'Defines a ticket as a pair (per-unit cost, capacity) describing how much a subtree can lower its own output, and fixes leaves at $C=L$ and internal $C\\le0$.'),
            r('M3', 'Derives the forced excess $\\max(0,T-R)$, the vertex\'s own dumping capacity $T-L$ at cost $W[i]$, and the remaining slack $S_i-L$ passed to the parent.'),
            r('M2', 'Explains the cheapest-first exchange on the laminar family of subtree capacities and why optional dumping is deferred to the parent.'),
            r('A5', 'Gives the vector implementation, the leaf and internal transitions, the recurrence for $S_i$ and the total cost, and the $O(N^2\\log N)$ per-query bound with the subtask limits.')
          ]
        },
        {
          label: '3',
          marks: 18,
          prompt:
            'Subtask 3 has $Q\\le10$ and $N\\le60\\,000$. Replace the vectors of the ticket greedy by priority queues merged small-to-large, so that each query costs $O(N\\log^2 N)$ (or $O(N\\log N)$ with a meldable heap). Describe the data structure, the merge order, the consumption of the forced amount with lazy splits, and the resulting complexity for the subtask.',
          answer:
            'At every vertex keep a min-heap of tickets keyed by unit cost. Merge the children\'s heaps small-to-large (insert every element of the smaller heap into the larger), consume the forced amount from the cheapest child ticket while it is cheaper than $W[i]$ and finish at the vertex otherwise, then insert the ticket $(W[i],S_i-L)$ and pass the heap up. Each ticket is moved $O(\\log N)$ times, each heap operation costs $O(\\log N)$, so one query costs $O(N\\log^2 N)$; with $Q\\le10$ this is about $6\\times10^{7}$ heap operations and fits the limits.',
          principle:
            'Small-to-large merging bounds the number of times a ticket changes heap; a min-heap exposes the cheapest marginal unit, and the forced excess is exactly the prefix of the sorted marginal costs that must be paid.',
          solution: `Use the ticket semantics of Subtask 2, but store each subtree's tickets in a min-heap keyed by unit cost $c$; equal costs may be merged into one entry $(c,q)$ to save space.

**Using a heap.** At vertex $i$:
1. Choose the largest child heap and insert all tickets of the other child heaps into it (small-to-large). If a vertex has no children, start an empty heap.
2. Compute $T=\\sum_j S_j$ and $F=\\max(0,T-R)$.
3. Compute $T=\\sum_j S_j$ and $F=\\max(0,T-R)$. While $F>0$, look at the minimum child ticket $(c,q)$ (if any). If $c<W[i]$, consume $x=\\min(F,q)$ units from it at cost $cx$, decrease $F$ by $x$, and push back the remainder $(c,q-x)$ if it is nonzero. Otherwise, or when no child ticket remains, dump the rest of $F$ at the vertex at cost $W[i]$ per unit and stop. (Dumping at $W[i]$ can always finish, because the vertex's own capacity $T-L$ is at least $F$.)
4. Let $S_i$ be the vertex's output after these reductions. Insert the ticket $(W[i],S_i-L)$ into the heap, discard zero-capacity tickets, and pass the heap to the parent.

**Small-to-large bound.** When two heaps are merged, every ticket of the smaller heap is inserted into the larger one. After a merge, the containing heap has at least twice the size of the smaller heap, so each ticket is reinserted at most $O(\\log N)$ times along the path to the root. Every insertion, deletion and split costs $O(\\log N)$, hence all merges and consumptions in one query cost $O(N\\log^2 N)$.

**Correctness.** The greedy is the one justified in Subtask 2; the heap only changes the order in which the cheapest ticket is found, not the set of tickets or the forced amount. The local comparison between the cheapest child ticket and the vertex's own dumping at $W[i]$ implements the cheapest-first rule, and splitting preserves the capacities exactly. The final answer is the sum of the leaf costs $W[i]L$ and all payments made while consuming forced units.

**Complexity for the subtask.** One query is $O(N\\log^2 N)$ time and $O(N)$ memory; $Q\\le10$ and $N\\le60\\,000$ give roughly $10\\cdot60\\,000\\cdot17^2\\approx1.7\\times10^8$ elementary operations, which is the intended subtask-3 bound. With a meldable heap (pairing heap or leftist heap) that supports meld in $O(1)$ amortized, the per-query bound improves to $O(N\\log N)$.`,
          rubric: [
            r('B4', 'Keeps the ticket model and the forced-excess rule of Subtask 2, and states that a min-heap exposes the cheapest marginal unit.'),
            r('M4', 'Describes the small-to-large merge (insert the smaller heap into the larger) and proves that each ticket is reinserted at most $O(\\log N)$ times.'),
            r('M4', 'Handles the forced amount by consuming the cheapest child tickets and finishing at the vertex when $W[i]$ is no larger, with lazy splitting of the last ticket and discarding of zero-capacity tickets.'),
            r('A6', 'Gives $O(N\\log^2 N)$ per query (or $O(N\\log N)$ with a meldable heap), the resulting subtask bound, and the correctness argument reducing to Subtask 2.')
          ]
        },
        {
          label: '4',
          marks: 7,
          prompt:
            'Subtask 4 has $W[i]=1$ for every vertex. Prove that the answer depends only on the number $t$ of leaves and is $tL+\\max(0,tL-R)$, and give an $O(1)$ per-query formula after computing $t$. Include the lower bound and an explicit construction.',
          answer:
            'If $t$ is the number of leaves, the minimum total cost is $tL+\\max(0,tL-R)$ for every query. Hence each query is answered in $O(1)$ after one $O(N)$ pass that counts the leaves.',
          principle:
            'Every leaf costs exactly $L$ and every internal vertex costs one per unit it dumps; the root subtree can pass up at most $R$, so at least $tL-R$ units must be dumped, and dumping all of them at the root attains the bound.',
          solution: `**Lower bound.** By Subtask 1 (or directly), an optimal solution has every leaf at $C=L$, contributing $tL$. The root's subtree sum $S_0$ is at most $R$, while the total production of the leaves is $tL$; every unit of the difference $tL-S_0$ must be removed by some internal vertex, and with all weights equal to $1$ each removed unit costs $1$. Hence the total cost is at least
$$tL+\\max(0,tL-R).$$

**Construction.** Set every leaf to $C=L$. For every internal vertex $v$, set $S_v=\\min(R,T_v)$, where $T_v$ is the sum of the subtree sums of the children of $v$; then $C_v=S_v-T_v\\le0$. We claim that in fact $S_v=\\min(R,P_v)$ for every vertex, where $P_v$ is the total leaf production below $v$ (that is, $L$ times the number of leaves in the subtree of $v$). This holds at the leaves, and at an internal vertex the induction hypothesis gives $T_v=\\sum_j\\min(R,P_j)$. If $P_v\\le R$, then every child has $P_j\\le R$, so $T_v=\\sum_jP_j=P_v$ and $S_v=P_v=\\min(R,P_v)$. If $P_v>R$, then
$$T_v=\\sum_j\\min(R,P_j)\\ge\\min\\Bigl(R,\\sum_jP_j\\Bigr)=\\min(R,P_v)=R,$$
so $S_v=R=\\min(R,P_v)$. Thus $S_0=\\min(R,tL)$, every subtree sum lies in $[L,R]$, and the total dump is
$$tL-S_0=tL-\\min(R,tL)=\\max(0,tL-R).$$
Since every dumped unit costs $1$, the total cost is $tL+\\max(0,tL-R)$, matching the lower bound. The number of leaves is computed once in $O(N)$, and every query is then $O(1)$.`,
          rubric: [
            r('B1', 'Uses leaves at $C=L$ and the fact that every unit dumped costs exactly $1$ when all weights are $1$.'),
            r('M3', 'Proves the lower bound $tL+\\max(0,tL-R)$ from the root\'s upper bound $S_0\\le R$ and constructs $S_v=\\min(R,T_v)$ with total dump exactly $\\max(0,tL-R)$.'),
            r('A3', 'States the formula, the $O(N)$ leaf count and the $O(1)$ per-query answer.')
          ]
        },
        {
          label: '5',
          marks: 11,
          prompt:
            'Subtask 5 has $W[i]\\le1$ for every vertex, so weights are $0$ or $1$. Prove that a vertex of weight $0$ can output exactly $L$ for free, decompose the tree into maximal connected components of weight-$1$ vertices, and show that a component with $t$ leaves and $u$ children outside the component contributes $tL+\\max(0,(t+u)L-R)$. Then answer all queries with sorting and prefix sums in $O(N+Q\\log N)$.',
          answer:
            'Deleting the weight-$0$ vertices leaves the weight-$1$ components. A component with $t$ leaves inside it and $u$ edges leaving it towards weight-$0$ vertices contributes $tL+\\max(0,(t+u)L-R)$: the $t$ leaves cost $tL$, the $u$ outside children pass $L$ each, and the excess $(t+u)L-R$ is dumped inside the component at unit cost. Hence the total is $L\\cdot(\\#\\text{weight-}1\\text{ leaves})+\\sum_c\\max(0,s_cL-R)$ with $s_c=t_c+u_c$; sort the $s_c$, build prefix sums, and each query is a binary search plus an arithmetic suffix sum, $O(N+Q\\log N)$ overall.',
          principle:
            'A zero-weight vertex can add or remove any amount for free, so its subtree sum can always be chosen in $[L,R]$ and its output can be fixed at the minimum $L$; this decouples the weight-$1$ components, inside which the only cost is the excess that the component cannot pass up.',
          solution: `**Zero-weight vertices.** If $W[v]=0$, the coefficient $C_v$ is free: for any choice of the children's outputs with sum $T_v$, set $S_v=L$ and $C_v=L-T_v$. This is always feasible because $L$ lies in $[L,R]$, and it costs nothing; every child already outputs at least $L$, so the children's own constraints are untouched. A zero-weight leaf has $T_v=0$ and $C_v=L$, also free. Hence every zero-weight vertex passes exactly $L$ to its parent and separates the constraints above it from the constraints below it.

**Components.** Remove all zero-weight vertices. The remaining vertices form maximal connected components of weight-$1$ vertices, each a rooted subtree whose top vertex has either a zero-weight parent or is the root. For a component $C$, let $t$ be the number of original leaves in $C$, and let $u$ be the number of children of vertices of $C$ that are outside $C$; all of them have weight $0$ and pass $L$ each. The total water entering the component is $(t+u)L$. The top vertex must output at least $L$ and at most $R$; the excess $(t+u)L-R$, if positive, must be dumped somewhere in $C$, and every dump costs $1$. The component can always route exactly this excess: set $S_v=\\min(R,T_v)$ from the leaves upwards, as in Subtask 4. Then the top outputs $\\min(R,(t+u)L)$ and the total dump is exactly $\\max(0,(t+u)L-R)$, so the cost of the component is
$$tL+\\max\\bigl(0,(t+u)L-R\\bigr).$$
The components are independent: their only interaction is through zero-weight vertices, which absorb or supply any amount for free and pass $L$ upwards.

**Answering the queries.** Let $s_c=t_c+u_c$ for every component. The answer is
$$L\\cdot\\#\\{\\text{weight-}1\\text{ leaves}\\}+\\sum_c\\max(0,s_cL-R).$$
Sort the $s_c$ and build prefix sums of $s_c$ and of their counts. For a query, let $q$ be the first index with $s_cL>R$; the components from $q$ onward contribute $(\\sum s_c)L-R\\cdot\\#\\{\\text{those components}\\}$, which the prefix sums give in $O(1)$ after a binary search. The preprocessing is $O(N\\log N)$ (or $O(N)$ with counting sort, since $s_c\\le N$), and each query is $O(\\log N)$.`,
          rubric: [
            r('B2', 'Proves that a zero-weight vertex can choose its subtree sum freely in $[L,R]$ at zero cost and therefore passes exactly $L$ upwards, decoupling the weight-$1$ components.'),
            r('M4', 'Defines the weight-$1$ components, their internal leaves $t_c$ and outside children $u_c$, and derives the total inflow $(t_c+u_c)L$ and the excess.'),
            r('M3', 'Shows that the excess can be routed inside the component by setting $S_v=\\min(R,T_v)$ from the leaves upwards, giving $tL+\\max(0,(t+u)L-R)$.'),
            r('A2', 'Gives the sorted-$s_c$ prefix-sum formula, the $O(N\\log N)$ preprocessing and the $O(\\log N)$ per-query answer.')
          ]
        },
        {
          label: '6',
          marks: 22,
          prompt:
            'Subtask 6 fixes $L=1$. Show that the answer as a function of $R$ is piecewise linear with breakpoints only at integers, and that the ticket greedy can be run once with $R$ as a parameter so that every ticket contributes a piecewise-linear function of $R$ with at most two breakpoints. Explain how a difference array over $R=1,\\ldots,N$ answers all queries in $O(1)$ each after $O(N\\log N)$ preprocessing.',
          answer:
            'With $L=1$ the demand is $k-R$ and each subtree capacity is an integer, so the answer is a piecewise-linear function of $R$ whose breakpoints are integers $1\\le R\\le N$. Run the ticket greedy in weight order once; each ticket contributes a piecewise-linear function of $R$ with at most two breakpoints (a clamped linear function with slope $-1$ when its capacity is treated as fixed). Accumulate these functions with a difference array over $R$; each query then costs $O(1)$.',
          principle:
            'Only the demand $kL-R$ and the capacities $S_i-L$ change with $R$; the order of the tickets depends only on $W$, so one symbolic run suffices, and every used amount is a minimum of linear functions with integer breakpoints.',
          solution: `Set $L=1$. For a query $R$, the total demand for dumping is $D=\\max(0,k-R)$, where $k$ is the number of leaves, and the capacity structure is unchanged: a subtree with $k_i$ leaves can absorb at most $k_i-1$ units, and a vertex can dump at most its current slack.

**Piecewise linearity.** Run the ticket greedy in increasing order of ticket cost (ties broken arbitrarily but fixed). The set of tickets and their order do not depend on $R$. For a ticket with capacity $q_t$ whose cheaper tickets have total capacity $Q_t$, the amount consumed would be
$$x_t(R)=\\min\\bigl(q_t,\\max(0,k-R-Q_t)\\bigr),$$
a trapezoid in $R$: zero for $R\\ge k-Q_t$, slope $-1$ for $k-Q_t-q_t<R<k-Q_t$, and constant $q_t$ below that. In the real algorithm a capacity may itself depend on $R$, because the slack $S_i-L$ that a vertex passes up is computed after its forced units are paid. That dependence is again piecewise linear with integer breakpoints: the forced amount and every slack are integer-linear functions of $R$, so each consumed amount is a minimum or maximum of finitely many affine functions of $R$ whose breakpoints are integers in $[1,N]$. The number of breakpoints over the whole run is $O(N)$, because the greedy processes each ticket once.

**Accumulation.** The total cost is $k+\\sum_t c_t x_t(R)$ (the $k$ is the leaf cost $L\\cdot k$). Since every $x_t(R)$ is piecewise linear with $O(1)$ breakpoints, add each piece to a difference array indexed by $R=1,\\ldots,N$: store the change of slope at each breakpoint, then integrate twice over $R$ to obtain the answer for every $R$. For $R\\ge N$ the demand is zero and the answer is $k$.

**Complexity.** The ticket greedy runs once in $O(N\\log N)$ (sorting the tickets by cost, or $O(N\\log^2 N)$ with the heap implementation of Subtask 3), the difference-array accumulation is $O(N)$, and every query is answered in $O(1)$ by table lookup, or $O(\\log N)$ with a binary search if the table is compressed. This is well within the limits.`,
          rubric: [
            r('B4', 'Sets $L=1$, identifies the demand $k-R$ and states that the ticket order depends only on $W$, not on $R$.'),
            r('M4', 'Derives the clamped linear form $x_t(R)=\\min(q_t,\\max(0,k-R-Q_t))$ for the amount consumed from a ticket, with $Q_t$ the total capacity of cheaper tickets.'),
            r('M3', 'Shows that each ticket contributes a trapezoid with integer breakpoints and explains how to add it to a difference array over $R$.'),
            r('M3', 'Combines the leaf cost $k$ with the accumulated ticket costs and handles $R\\ge N$ (zero demand).'),
            r('A8', 'States the $O(N\\log N)$ preprocessing and $O(1)$ (or $O(\\log N)$) per-query answer, with the correctness argument for every integer $R$.')
          ]
        },
        {
          label: '7',
          marks: 19,
          prompt:
            'Subtask 7 has the full constraints. Prove that the answer has the form $a[t]L+b[t]R$ with $t=\\min(N,\\lfloor R/L\\rfloor)$. State the official top-down greedy lemma: if the current component has $k$ leaves and $kL-R>0$, then the first $kL-R$ units of excess cost $(kL-R)m$, where $m$ is the minimum weight of a non-leaf vertex, and after subtracting $m$ from every non-leaf weight the zero-weight vertices decouple the component. Explain how one generic run produces the terms $(k_tL-R)W\'_t$, and how prefix sums over $k_t$ answer every query in $O(\\log N)$ or $O(1)$ after $O(N\\log N)$ preprocessing.',
          answer:
            'The answer is $L\\cdot(\\text{sum of leaf weights})+\\sum_t\\max(0,k_tL-R)\\,W\'_t$, where $(k_t,W\'_t)$ are the terms produced by the top-down greedy. Grouping by $k_t$ gives coefficients $a[t],b[t]$ with $t=\\min(N,\\lfloor R/L\\rfloor)$, so the answer is $a[t]L+b[t]R$; suffix sums over $k_t$ give $a$ and $b$ in $O(N)$ after the generic run, and each query is $O(1)$ (plus $O(1)$ for the division), for $O((N+Q)\\log N)$ overall.',
          principle:
            'Every capacity in the dump formulation is a multiple of $L$ and the demand is $kL-R$, so the greedy amounts are homogeneous linear functions of $L$ and $R$ that change only when $R/L$ crosses an integer. The top-down greedy finds the marginal weight of each block of units, and the block sizes $k_t$ are exactly the leaf counts of the nested components.',
          solution: `**The dump formulation.** From Subtasks 1-3, an optimal solution has leaves at $C=L$ and internal $C\\le0$; the cost is
$$L\\sum_{\\text{leaves}}W[i]+\\sum_{\\text{internal }i}W[i]\\,d_i,$$
where $d_i=T_i-S_i\\ge0$ is the amount dumped at $i$. The total dumped must be $D=\\max(0,kL-R)$, where $k$ is the number of leaves, and the dumped amount inside the subtree of $i$ is at most $k_iL-L=(k_i-1)L$, where $k_i$ is the number of leaves in that subtree.

**Top-down greedy (Lemma 5).** Consider a component with $k$ leaves and current non-leaf weights $W^{\\prime}$. If $kL\\le R$, no dumping is needed anywhere in the component and only the leaf cost remains. Otherwise there is an optimal solution whose total dump is exactly $D=kL-R$ (take $S_{\\mathrm{root}}=\\min(R,kL)$), and every solution dumps at least $D$ because $S_{\\mathrm{root}}\\le R$. Let $m=\\min W^{\\prime}$ over the non-leaf vertices and raise every non-leaf weight by $m$. The cost of any solution increases by exactly $m$ times its total dump; in particular the chosen optimal solution increases by $Dm$, and every other solution increases by at least $Dm$. The relative marginal costs among non-leaf vertices are unchanged, so the same dump distribution stays optimal and
$$\\operatorname{opt}(W^{\\prime})=Dm+\\operatorname{opt}(W^{\\prime}-m).$$
This is the official Lemma 5. After the subtraction at least one non-leaf weight is $0$; a zero-weight vertex can absorb or release any amount for free, so it decouples the constraints above it from those below it, and the recursion continues on the resulting components. Repeating produces the terms $(k_tL-R)W^{\\prime}_t$.

**Terms and coefficients.** In a call with $k$ leaves, the greedy adds $(kL-R)W^{\\prime}$ when $kL>R$, and stops when $kL\\le R$. Hence
$$\\text{answer}=L\\sum_{\\text{leaves}}W[i]+\\sum_{t}\\max(0,k_tL-R)\\,W^{\\prime}_t.$$
For a query, the term $t$ is active exactly when $k_t>R/L$, i.e. when $k_t\\ge\\lfloor R/L\\rfloor+1$ (with $k_t\\le N$). Let $t_0=\\min(N,\\lfloor R/L\\rfloor)$. Then
$$\\text{answer}=L\\Bigl(\\sum_{\\text{leaves}}W[i]+\\sum_{k_t>t_0}k_tW^{\\prime}_t\\Bigr)-R\\sum_{k_t>t_0}W^{\\prime}_t=L\\,a[t_0]+R\\,b[t_0],$$
where $a$ and $b$ are suffix sums over the recorded pairs $(k_t,W^{\\prime}_t)$. Since the greedy's choices depend only on the weights and the tree shape (not on $L$ or $R$), one generic run produces all terms in $O(N\\log N)$; prefix or suffix sums over $k_t=1,\\ldots,N$ produce $a$ and $b$, and each query is a division and two array lookups. The total is $O((N+Q)\\log N)$ time and $O(N)$ memory.`,
          rubric: [
            r('B3', 'Derives the dump formulation: leaves at $C=L$, internal $C\\le0$, total demand $\\max(0,kL-R)$ and subtree capacity $(k_i-1)L$.'),
            r('M5', 'Proves the top-down greedy identity $\\operatorname{opt}(W^{\\prime})=Dm+\\operatorname{opt}(W^{\\prime}-m)$ for $D=kL-R>0$: a uniform increase of all non-leaf weights raises every solution cost by $m$ times its total dump, there is an optimal solution with dump exactly $D$, and every solution dumps at least $D$.'),
            r('M4', 'Explains the subtraction of $m$ from all non-leaf weights, the resulting zero-weight vertex and the decoupling of the component into independent subcomponents.'),
            r('M3', 'Shows that one generic run produces the terms $(k_tL-R)W\'_t$, and that a term is active exactly when $k_t>R/L$.'),
            r('A4', 'Obtains the suffix-sum coefficients $a[t],b[t]$ with $t=\\min(N,\\lfloor R/L\\rfloor)$, the $O((N+Q)\\log N)$ total and the correctness argument for every query.')
          ]
        }
      ]
    }
  ]
};
