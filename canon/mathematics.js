/* Mathematics: Euclid, then the ladder from arithmetic to analysis, probability, linear algebra and discrete maths. */
(function(){const {v,s,f,q,t}=K;
/* Euclid */
v("v-euc-def","mathematics","Euclid","Elements I, Definitions 1–5","Euclid, Elements I, tr. Heath","en",`1. A point is that which has no part.
2. A line is breadthless length.
3. The extremities of a line are points.
4. A straight line is a line which lies evenly with the points on itself.
5. A surface is that which has length and breadth only.`);
v("v-euc-def8","mathematics","Euclid","Elements I, Definitions 8 and 10: angle, right angle","Euclid, Elements I, tr. Heath","en",`8. A plane angle is the inclination to one another of two lines in a plane which meet one another and do not lie in a straight line.
10. When a straight line set up on a straight line makes the adjacent angles equal to one another, each of the equal angles is right, and the straight line standing on the other is called a perpendicular to that on which it stands.`);
v("v-euc-def15","mathematics","Euclid","Elements I, Definitions 15–17: circle, centre, diameter","Euclid, Elements I, tr. Heath","en",`15. A circle is a plane figure contained by one line such that all the straight lines falling upon it from one point among those lying within the figure are equal to one another;
16. And the point is called the centre of the circle.
17. A diameter of the circle is any straight line drawn through the centre and terminated in both directions by the circumference of the circle, and such a straight line also bisects the circle.`);
v("v-euc-def23","mathematics","Euclid","Elements I, Definition 23: parallels","Euclid, Elements I, tr. Heath","en",`23. Parallel straight lines are straight lines which, being in the same plane and being produced indefinitely in both directions, do not meet one another in either direction.`);
v("v-euc-post","mathematics","Euclid","Elements I, the five Postulates","Euclid, Elements I, tr. Heath","en",`Let the following be postulated:
1. To draw a straight line from any point to any point.
2. To produce a finite straight line continuously in a straight line.
3. To describe a circle with any centre and distance.
4. That all right angles are equal to one another.
5. That, if a straight line falling on two straight lines make the interior angles on the same side less than two right angles, the two straight lines, if produced indefinitely, meet on that side on which are the angles less than the two right angles.`);
v("v-euc-cn","mathematics","Euclid","Elements I, the Common Notions","Euclid, Elements I, tr. Heath","en",`1. Things which are equal to the same thing are also equal to one another.
2. If equals be added to equals, the wholes are equal.
3. If equals be subtracted from equals, the remainders are equal.
4. Things which coincide with one another are equal to one another.
5. The whole is greater than the part.`);
v("v-euc-def1-gr","mathematics","Euclid","Elements I, Definition 1 in Greek","Euclid, Στοιχεῖα Α´, ὅρος α´","grc",`Σημεῖόν ἐστιν, οὗ μέρος οὐθέν.`);
f("mathematics","Euclid: propositions",[
 ["Euclid I.1","On a given finite straight line to construct an equilateral triangle"],
 ["Euclid I.4 (side-angle-side)","If two triangles have two sides equal to two sides respectively and the included angles equal, they are equal in all respects | SAS congruence"],
 ["Euclid I.5 (pons asinorum)","In isosceles triangles the angles at the base are equal to one another"],
 ["Euclid I.8 (side-side-side)","If two triangles have all three sides equal respectively, the angles contained by equal sides are equal | SSS congruence"],
 ["Euclid I.29 (first to use Postulate 5)","A straight line falling on parallel straight lines makes the alternate angles equal"],
 ["Euclid I.32","In any triangle the three interior angles are equal to two right angles (and an exterior angle equals the two interior opposite)"],
 ["Euclid I.47","In right-angled triangles the square on the side subtending the right angle is equal to the squares on the sides containing the right angle"],
 ["Euclid I.48","Converse of I.47: if the square on one side equals the squares on the other two, the angle they contain is right"],
 ["Euclid III.31","The angle in a semicircle is right"],
 ["Euclid IX.20","Prime numbers are more than any assigned multitude of prime numbers | there are infinitely many primes"],
 ["Euclid VII.1–2 (the Euclidean algorithm)","Finding the greatest common measure of two numbers by repeated subtraction | the Euclidean algorithm for the gcd"]]);
s("s-euc-1-1","mathematics","Euclid","Elements I.1: the equilateral triangle","Euclid, Elements I, prop. 1","On a given finite straight line, construct an equilateral triangle. Give the construction and proof, citing the justification for each step.",[
 "Let AB be the given finite straight line",
 "With centre A and distance AB describe the circle BCD (Postulate 3)",
 "With centre B and distance BA describe the circle ACE (Postulate 3)",
 "From C, where the circles cut, join CA and CB (Postulate 1)",
 "AC = AB, since A is the centre of circle CDB (Definition 15)",
 "BC = BA, since B is the centre of circle CAE (Definition 15)",
 "CA = CB, since things equal to the same thing are equal (Common Notion 1)",
 "So ABC is equilateral, constructed on AB: which was to be done (Q.E.F.)"],{ordered:true});
s("s-euc-1-32","mathematics","Euclid","Elements I.32: the angle sum of a triangle","Euclid, Elements I, prop. 32","Prove that the angles of a triangle equal two right angles.",[
 "Let ABC be a triangle; produce BC to D",
 "Through C draw CE parallel to AB (I.31)",
 "Angle ACE = angle BAC, alternate angles (I.29)",
 "Angle ECD = angle ABC, exterior and interior opposite (I.29)",
 "So exterior angle ACD = angles BAC + ABC",
 "Add angle ACB to both: ACD + ACB = the three angles of the triangle",
 "But ACD + ACB = two right angles (I.13)",
 "So the three interior angles equal two right angles (Common Notions 1, 2)"],{ordered:true});
s("s-euc-1-47","mathematics","Euclid","Elements I.47: the windmill proof","Euclid, Elements I, prop. 47","Give the construction and proof of I.47.",[
 "Let ABC have right angle BAC; describe squares BDEC on BC, GB on BA, HC on AC (I.46)",
 "Through A draw AL parallel to BD (I.31); join AD and FC",
 "Since BAC and BAG are right, CA and AG lie in a straight line (I.14)",
 "Angle DBA = angle FBC (each a right angle plus ABC)",
 "Triangles ABD and FBC are equal: DB = BC, BA = FB, included angles equal (I.4)",
 "Parallelogram BL is double triangle ABD, same base BD, between parallels BD and AL (I.41)",
 "Square GB is double triangle FBC, same base FB, between parallels FB and GC (I.41)",
 "So BL = square GB; similarly, joining AE and BK, CL = square HC",
 "So the whole square BDEC = squares GB + HC (Common Notion 2)"],{ordered:true});
s("s-euc-primes","mathematics","Number theory","The infinity of primes (Euclid IX.20)","Euclid, Elements IX.20","Prove there are infinitely many primes.",[
 "Suppose the primes are finitely many: p₁, …, pₙ",
 "Form N = p₁p₂…pₙ + 1",
 "N is either prime or has a prime factor q",
 "No pᵢ divides N, since dividing leaves remainder 1",
 "So q (or N itself) is a prime not on the list",
 "Contradiction: there are more primes than any given finite collection"],{ordered:true});
s("s-sqrt2","mathematics","Number theory","The irrationality of √2","Aristotle, Prior Analytics I.23; Euclid X (app.)","Prove that √2 is irrational.",[
 "Suppose √2 = p/q with p, q integers in lowest terms",
 "Then p² = 2q², so p² is even",
 "If p² is even then p is even (an odd number squared is odd); write p = 2k",
 "Then 4k² = 2q², so q² = 2k², so q is even",
 "Both p and q even contradicts lowest terms",
 "So √2 is not a ratio of integers"],{ordered:true});
/* Arithmetic and algebra */
t("t-alg-exp","mathematics","Algebra","Laws of exponents and logarithms","Complete each identity.",["Law","Expression","Equals"],[
 ["Product of powers","aᵐ · aⁿ","aᵐ⁺ⁿ | a^(m+n)"],["Quotient of powers","aᵐ / aⁿ","aᵐ⁻ⁿ | a^(m-n)"],["Power of a power","(aᵐ)ⁿ","aᵐⁿ | a^(mn)"],["Zero exponent","a⁰","1"],["Negative exponent","a⁻ⁿ","1/aⁿ | 1/a^n"],["Fractional exponent","a^(1/n)","ⁿ√a | nth root of a"],
 ["Log of product","log(xy)","log x + log y"],["Log of quotient","log(x/y)","log x − log y | log x - log y"],["Log of power","log(xⁿ)","n log x"],["Change of base","log_b x","log x / log b | ln x / ln b"]],"");
t("t-alg-ident","mathematics","Algebra","Algebraic identities","Expand or give the result.",["Name","Expression","Result"],[
 ["Square of a sum","(a + b)²","a² + 2ab + b²"],["Square of a difference","(a − b)²","a² − 2ab + b² | a² - 2ab + b²"],["Difference of squares","a² − b²","(a + b)(a − b) | (a+b)(a-b)"],["Cube of a sum","(a + b)³","a³ + 3a²b + 3ab² + b³"],["Sum of cubes","a³ + b³","(a + b)(a² − ab + b²) | (a+b)(a²-ab+b²)"],["Quadratic formula","roots of ax² + bx + c = 0","x = (−b ± √(b² − 4ac)) / 2a | (-b ± √(b²-4ac))/2a"],["Discriminant","Δ for ax² + bx + c","b² − 4ac | b²-4ac"],["Arithmetic series","1 + 2 + … + n","n(n + 1)/2 | n(n+1)/2"],["Geometric series","a + ar + … + arⁿ⁻¹","a(1 − rⁿ)/(1 − r) | a(1-r^n)/(1-r)"],["Infinite geometric series (|r| < 1)","a + ar + ar² + …","a/(1 − r) | a/(1-r)"]],"");
/* Trigonometry */
t("t-trig-vals","mathematics","Trigonometry","Exact values on the unit circle","Give sin, cos and tan of each angle.",["Angle","sin","cos","tan"],[
 ["0","0","1","0"],["30° (π/6)","1/2","√3/2","1/√3 | √3/3"],["45° (π/4)","√2/2 | 1/√2","√2/2 | 1/√2","1"],["60° (π/3)","√3/2","1/2","√3"],["90° (π/2)","1","0","undefined | ∞"]],"");
t("t-trig-ident","mathematics","Trigonometry","Trigonometric identities","Complete each identity.",["Identity","Expression","Equals"],[
 ["Pythagorean","sin²θ + cos²θ","1"],["Pythagorean (tan)","1 + tan²θ","sec²θ"],["Sine of a sum","sin(a + b)","sin a cos b + cos a sin b"],["Cosine of a sum","cos(a + b)","cos a cos b − sin a sin b | cos a cos b - sin a sin b"],["Double angle (sin)","sin 2θ","2 sin θ cos θ"],["Double angle (cos)","cos 2θ","cos²θ − sin²θ | 1 − 2sin²θ | 2cos²θ − 1"],["Law of sines","a / sin A","b / sin B = c / sin C | 2R"],["Law of cosines","c²","a² + b² − 2ab cos C | a²+b²-2ab cos C"],["Euler's formula","e^(iθ)","cos θ + i sin θ"],["Euler's identity","e^(iπ) + 1","0"]],"");
/* Calculus */
s("s-calc-limit","mathematics","Calculus","The ε–δ definition of a limit and continuity","Cauchy, Weierstrass","Define limit and continuity precisely and say what the definition rules out.",[
 "lim_{x→a} f(x) = L means: for every ε > 0 there exists δ > 0 such that 0 < |x − a| < δ implies |f(x) − L| < ε",
 "The order of quantifiers matters: ∀ε ∃δ, with δ allowed to depend on ε (and on a)",
 "0 < |x − a| excludes x = a: the value at a is irrelevant to the limit",
 "f is continuous at a if f(a) is defined and lim_{x→a} f(x) = f(a)",
 "Uniform continuity: δ depends on ε alone, not on the point",
 "Removes infinitesimals from the foundations (Berkeley's 'ghosts of departed quantities')"]);
s("s-calc-deriv","mathematics","Calculus","The derivative","Newton (fluxions, 1666); Leibniz (1684)","Define the derivative and derive d/dx(x²) from the definition.",[
 "f′(x) = lim_{h→0} [f(x + h) − f(x)] / h, when the limit exists",
 "Geometrically: the slope of the tangent, the limit of secant slopes",
 "Physically: instantaneous rate of change (velocity as derivative of position)",
 "For f(x) = x²: [(x + h)² − x²]/h = (2xh + h²)/h = 2x + h",
 "As h → 0 this tends to 2x",
 "Differentiability implies continuity, not conversely (|x| at 0)"],{ordered:true});
t("t-calc-deriv","mathematics","Calculus","Table of derivatives","Give the derivative.",["f(x)","f′(x)"],[
 ["xⁿ","nxⁿ⁻¹ | n x^(n-1)"],["eˣ","eˣ | e^x"],["aˣ","aˣ ln a | a^x ln a"],["ln x","1/x"],["sin x","cos x"],["cos x","−sin x | -sin x"],["tan x","sec²x | 1/cos²x"],["arctan x","1/(1 + x²) | 1/(1+x²)"],["f(g(x)) (chain rule)","f′(g(x))·g′(x) | f'(g(x)) g'(x)"],["f·g (product rule)","f′g + fg′ | f'g + fg'"],["f/g (quotient rule)","(f′g − fg′)/g² | (f'g - fg')/g²"]],"");
t("t-calc-integ","mathematics","Calculus","Table of integrals","Give the antiderivative (omit + C).",["f(x)","∫ f(x) dx"],[
 ["xⁿ (n ≠ −1)","xⁿ⁺¹/(n + 1) | x^(n+1)/(n+1)"],["1/x","ln|x| | ln x"],["eˣ","eˣ | e^x"],["sin x","−cos x | -cos x"],["cos x","sin x"],["1/(1 + x²)","arctan x"],["Integration by parts: ∫ u dv","uv − ∫ v du | uv - ∫ v du"]],"");
s("s-calc-ftc","mathematics","Calculus","The Fundamental Theorem of Calculus","Barrow, Newton, Leibniz; Cauchy's proof","State both parts precisely and sketch why part I holds.",[
 "Part I: if f is continuous on [a, b] and F(x) = ∫ₐˣ f(t) dt, then F is differentiable and F′(x) = f(x)",
 "Part II: if F′ = f on [a, b] and f is integrable, then ∫ₐᵇ f(x) dx = F(b) − F(a)",
 "Sketch of I: [F(x + h) − F(x)]/h = (1/h)∫ₓ^{x+h} f(t) dt",
 "By continuity, this average of f over [x, x + h] tends to f(x) as h → 0",
 "Meaning: differentiation and integration are inverse operations; area becomes computable through antiderivatives"],{ordered:true});
t("t-calc-taylor","mathematics","Calculus","Taylor series","Give the series about 0.",["Function","Series"],[
 ["eˣ","1 + x + x²/2! + x³/3! + … | Σ xⁿ/n!"],["sin x","x − x³/3! + x⁵/5! − … | x - x³/3! + x⁵/5!"],["cos x","1 − x²/2! + x⁴/4! − … | 1 - x²/2! + x⁴/4!"],["ln(1 + x)","x − x²/2 + x³/3 − … | x - x²/2 + x³/3"],["1/(1 − x)","1 + x + x² + x³ + … | Σ xⁿ"],["General Taylor series of f about a","Σ f⁽ⁿ⁾(a)(x − a)ⁿ/n! | Σ f^(n)(a)(x-a)^n/n!"]],"");
s("s-calc-ode","mathematics","Calculus","Exponential growth and decay: the first ODE","Differential equations","Solve dy/dt = ky and interpret it.",[
 "Separate variables: dy/y = k dt",
 "Integrate: ln|y| = kt + C",
 "So y = y₀e^{kt}, with y₀ = y(0)",
 "k > 0: growth (compound interest, unchecked populations); k < 0: decay (radioactivity)",
 "Half-life: t½ = ln 2 / |k|",
 "Logistic modification dy/dt = ky(1 − y/K) adds a carrying capacity K (Verhulst)"],{ordered:true});
/* Probability and statistics */
s("s-prob-bayes","mathematics","Probability and statistics","Bayes' theorem","Bayes (1763); Laplace (1774)","Derive Bayes' theorem and work the standard base-rate example.",[
 "P(A|B) = P(A ∩ B)/P(B), for P(B) > 0",
 "So P(A ∩ B) = P(A|B)P(B) = P(B|A)P(A)",
 "Hence P(A|B) = P(B|A)P(A)/P(B)",
 "Total probability: P(B) = P(B|A)P(A) + P(B|¬A)P(¬A)",
 "Prior P(A), likelihood P(B|A), evidence P(B), posterior P(A|B)",
 "Example: disease prevalence 1%, test sensitivity 99%, false-positive rate 5% ⇒ P(disease | positive) = 0.0099/(0.0099 + 0.0495) ≈ 17%",
 "Base-rate neglect is ignoring P(A)"],{ordered:true});
t("t-prob-dists","mathematics","Probability and statistics","Distributions: mean and variance","Give the mean and variance.",["Distribution","Mean","Variance"],[
 ["Bernoulli(p)","p","p(1 − p) | p(1-p)"],["Binomial(n, p)","np","np(1 − p) | np(1-p)"],["Poisson(λ)","λ","λ"],["Uniform(a, b)","(a + b)/2 | (a+b)/2","(b − a)²/12 | (b-a)²/12"],["Exponential(λ)","1/λ","1/λ²"],["Normal(μ, σ²)","μ","σ²"]],"");
s("s-prob-clt","mathematics","Probability and statistics","The law of large numbers and the central limit theorem","Bernoulli (1713); de Moivre, Laplace; Lindeberg–Lévy","State both theorems and what they license.",[
 "Law of large numbers: the sample mean of i.i.d. variables with mean μ converges to μ as n grows",
 "Central limit theorem: for i.i.d. variables with mean μ and finite variance σ², (X̄ − μ)/(σ/√n) tends in distribution to N(0, 1)",
 "So the sample mean is approximately N(μ, σ²/n) for large n, whatever the underlying distribution",
 "Standard error of the mean: σ/√n — precision grows only with the square root of sample size",
 "Licenses confidence intervals and many tests; fails for heavy tails with infinite variance (Cauchy)"],{ordered:true});
s("s-stat-test","mathematics","Probability and statistics","Hypothesis testing and the p-value","Fisher; Neyman–Pearson","Define the p-value and the errors of a test, and say what a p-value is not.",[
 "Null hypothesis H₀ and alternative H₁",
 "p-value: probability, assuming H₀ true, of data at least as extreme as observed",
 "Reject H₀ if p < α (significance level, often 0.05)",
 "Type I error: rejecting a true H₀ (probability α); Type II error: failing to reject a false H₀ (probability β)",
 "Power = 1 − β: probability of detecting a real effect",
 "A p-value is not the probability that H₀ is true, nor the size or importance of the effect",
 "Multiple comparisons inflate false positives (p-hacking, garden of forking paths)"]);
s("s-stat-reg","mathematics","Probability and statistics","Linear regression and causation","Galton, Pearson, Fisher; Pearl","State the least-squares regression model and the conditions under which a coefficient can be read causally.",[
 "Model: y = β₀ + β₁x + ε",
 "Least squares chooses β to minimise Σ(yᵢ − ŷᵢ)²",
 "β̂₁ = Cov(x, y)/Var(x); the line passes through (x̄, ȳ)",
 "R²: share of variance in y explained by the model",
 "Correlation is not causation: confounders, reverse causation, selection effects",
 "Randomised controlled trials break confounding by design",
 "Regression to the mean (Galton): extreme measurements tend to be followed by less extreme ones"]);
/* Linear algebra */
s("s-la-eigen","mathematics","Linear algebra","Eigenvalues and eigenvectors","Linear algebra","Define them, show how they are found, and state diagonalisation.",[
 "A non-zero v with Av = λv is an eigenvector of A with eigenvalue λ",
 "Av = λv ⇔ (A − λI)v = 0 has a non-trivial solution ⇔ det(A − λI) = 0",
 "det(A − λI) is the characteristic polynomial",
 "Trace = sum of eigenvalues; determinant = product",
 "A diagonalisable: A = PDP⁻¹ with eigenvectors as columns of P",
 "Symmetric real matrices have real eigenvalues and orthogonal eigenvectors (spectral theorem)",
 "Meaning: directions the transformation only stretches"],{ordered:true});
t("t-la-core","mathematics","Linear algebra","Core definitions","Give the definition or formula.",["Concept","Definition"],[
 ["Linear map T","T(au + bv) = aT(u) + bT(v)"],["Matrix product entry (AB)ᵢⱼ","Σₖ AᵢₖBₖⱼ | sum of a_ik b_kj"],["2×2 determinant of [[a, b], [c, d]]","ad − bc | ad-bc"],["2×2 inverse of [[a, b], [c, d]]","(1/(ad − bc))[[d, −b], [−c, a]]"],["Dot product u · v","Σ uᵢvᵢ | |u||v|cos θ"],["Rank–nullity theorem","dim V = rank T + nullity T | rank + nullity = n"],["Linear independence","Σ cᵢvᵢ = 0 only if all cᵢ = 0"],["Basis","a linearly independent spanning set"],["Orthogonal matrix","QᵀQ = I"]],"");
/* Discrete mathematics and computation */
q("q-bigo","computation","Algorithms","Growth rates from slowest to fastest","Order these complexity classes by growth.",["O(1)","O(log n)","O(n)","O(n log n)","O(n²)","O(n³)","O(2ⁿ) | O(2^n)","O(n!)"],"");
t("t-sorts","computation","Algorithms","Sorting algorithms","Give average-case time and whether it is stable.",["Algorithm","Average time","Stable?"],[
 ["Bubble sort","O(n²)","yes"],["Insertion sort","O(n²)","yes"],["Merge sort","O(n log n)","yes"],["Quicksort","O(n log n)","no"],["Heapsort","O(n log n)","no"]],"");
t("t-ds","computation","Data structures","Data structures: costs","Give the typical cost of each operation.",["Structure","Access / lookup","Insert"],[
 ["Array (by index)","O(1)","O(n)"],["Linked list","O(n)","O(1)"],["Hash table","O(1)","O(1)"],["Balanced binary search tree","O(log n)","O(log n)"],["Binary heap (min)","O(1)","O(log n)"]],"Average case");
s("s-comp-halt","computation","Theory of computation","The halting problem","Turing, 'On Computable Numbers' (1936)","Prove that no program decides halting.",[
 "Suppose H(P, x) always halts and returns true iff program P halts on input x",
 "Construct D(P): if H(P, P) then loop forever, else halt",
 "Consider D(D)",
 "If D(D) halts, then H(D, D) is true, so D(D) loops: contradiction",
 "If D(D) loops, then H(D, D) is false, so D(D) halts: contradiction",
 "So no such H exists; halting is undecidable (a diagonal argument, like Cantor's)"],{ordered:true});
s("s-comp-pnp","computation","Theory of computation","P, NP and NP-completeness","Cook (1971), Levin, Karp (1972)","Define the classes and state the open question.",[
 "P: decision problems solvable in polynomial time by a deterministic machine",
 "NP: problems whose yes-instances have certificates checkable in polynomial time",
 "P ⊆ NP; whether P = NP is open",
 "Reduction: A reduces to B if a fast B-solver yields a fast A-solver",
 "NP-complete: in NP and every NP problem reduces to it (Cook–Levin: SAT is NP-complete)",
 "Examples: SAT, travelling salesman (decision), graph colouring, subset sum",
 "If any NP-complete problem is in P, then P = NP"]);
s("s-cantor","mathematics","Foundations","Cantor's diagonal argument","Cantor (1891)","Prove that the real numbers in (0, 1) are uncountable.",[
 "Suppose the reals in (0, 1) can be listed r₁, r₂, r₃, …",
 "Write each as a decimal expansion",
 "Build d whose n-th digit differs from the n-th digit of rₙ (avoiding 0 and 9 to dodge double expansions)",
 "d differs from every rₙ in at least one place, so is not on the list",
 "Contradiction: no list exhausts the reals; |ℝ| > |ℕ|",
 "Generalised: any set is strictly smaller than its power set"],{ordered:true});
f("mathematics","Graph theory",[
 ["Euler's polyhedron formula","V − E + F = 2 | V - E + F = 2"],
 ["Condition for an Euler circuit in a connected graph","every vertex has even degree"],
 ["Problem Euler solved in 1736 that founded graph theory","the seven bridges of Königsberg | Königsberg bridges"],
 ["Sum of all vertex degrees in a graph","twice the number of edges | 2E"],
 ["A connected graph with no cycles","tree"],
 ["Number of edges in a tree with n vertices","n − 1 | n-1"],
 ["Smallest number of colours that always suffices for a planar map (proved 1976)","four"]]);
})();
