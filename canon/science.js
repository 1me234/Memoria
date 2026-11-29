/* Scientific models; the modern additions: economics, epistemology, politics; and the reference tables of geography, art and music. */
(function(){const {v,s,f,q,t}=K;
/* Physics */
s("s-ph-newton","physics","Mechanics","Newton's laws and universal gravitation","Newton, Principia (1687)","State the three laws and the law of gravitation, and what they presuppose.",[
 "I: a body persists in rest or uniform straight-line motion unless compelled to change by impressed force (inertia)",
 "II: F = ma; more exactly F = dp/dt, change of momentum proportional to impressed force",
 "III: to every action there is an equal and opposite reaction",
 "Gravitation: F = Gm₁m₂/r², along the line joining the bodies",
 "Kepler's laws follow: elliptical orbits, equal areas in equal times, T² ∝ a³",
 "Presupposes absolute space and absolute time; inertial frames; instantaneous action at a distance"]);
s("s-ph-sr","physics","Relativity","Special relativity: postulates and consequences","Einstein, 'Zur Elektrodynamik bewegter Körper' (1905)","State the two postulates and derive the principal consequences.",[
 "Postulate 1: the laws of physics are the same in all inertial frames",
 "Postulate 2: the speed of light in vacuum c is the same for all inertial observers",
 "Relativity of simultaneity: events simultaneous in one frame are not in another",
 "Lorentz factor γ = 1/√(1 − v²/c²)",
 "Time dilation: moving clocks run slow, Δt = γΔτ",
 "Length contraction along the motion: L = L₀/γ",
 "Mass–energy equivalence: E = mc² (rest energy); E² = (pc)² + (mc²)²",
 "Worldview shift: space and time are frame-dependent aspects of one spacetime (Minkowski 1908)"],{ordered:true});
s("s-ph-gr","physics","Relativity","General relativity in outline","Einstein (1915)","Reconstruct the core ideas of general relativity.",[
 "Equivalence principle: locally, gravity is indistinguishable from acceleration",
 "Gravity is not a force but the curvature of spacetime",
 "Einstein field equations: G_μν = 8πG T_μν / c⁴ — matter-energy tells spacetime how to curve; curvature tells matter how to move (Wheeler)",
 "Free bodies follow geodesics",
 "Confirmations: Mercury's perihelion (1915), light bending (Eddington 1919), gravitational redshift, gravitational waves (LIGO 2015)",
 "Predicts black holes and an expanding universe"]);
s("s-ph-qm","physics","Quantum mechanics","Quantum mechanics: the shift in worldview","Planck 1900; Einstein 1905; Bohr 1913; Heisenberg 1925; Schrödinger 1926; Born 1926","Reconstruct the central ideas of quantum mechanics and what they overturned.",[
 "Quantisation: energy comes in discrete quanta, E = hν (Planck, black-body radiation)",
 "Wave–particle duality: light as photons (photoelectric effect); matter waves, λ = h/p (de Broglie)",
 "State described by a wave function ψ evolving by the Schrödinger equation iħ∂ψ/∂t = Ĥψ",
 "Born rule: |ψ|² gives probabilities of measurement outcomes",
 "Superposition: a system can be in a combination of states until measured",
 "Uncertainty: Δx·Δp ≥ ħ/2 (Heisenberg); non-commuting observables",
 "Entanglement: correlations no local hidden-variable theory can reproduce (Bell 1964; Aspect 1982)",
 "Overturned: determinism of state evolution into outcomes, and the picture of definite properties prior to measurement"]);
s("s-ph-thermo","physics","Thermodynamics","The laws of thermodynamics","Carnot 1824; Clausius 1850–65; Kelvin; Boltzmann 1877; Nernst 1906","State the zeroth to third laws and give the statistical reading of entropy.",[
 "Zeroth: systems in equilibrium with a third are in equilibrium with each other (grounds temperature)",
 "First: ΔU = Q − W; energy is conserved",
 "Second: the entropy of an isolated system never decreases; no engine converts heat wholly into work",
 "Carnot efficiency: η = 1 − T_cold/T_hot",
 "Third: entropy approaches a constant minimum as T → 0 K; absolute zero is unattainable in finitely many steps",
 "Boltzmann: S = k_B ln W, W the number of microstates of a macrostate",
 "The arrow of time follows from the low-entropy past"]);
s("s-ph-maxwell","physics","Electromagnetism","Maxwell's equations in words","Maxwell, 'A Dynamical Theory of the Electromagnetic Field' (1865)","State the four equations in words and their great consequence.",[
 "Gauss's law: electric flux out of a closed surface is proportional to the enclosed charge (∇·E = ρ/ε₀)",
 "Gauss's law for magnetism: no magnetic monopoles; net magnetic flux through a closed surface is zero (∇·B = 0)",
 "Faraday's law: a changing magnetic field induces a circulating electric field (∇×E = −∂B/∂t)",
 "Ampère–Maxwell law: currents and changing electric fields produce circulating magnetic fields (∇×B = μ₀J + μ₀ε₀∂E/∂t)",
 "Consequence: self-propagating electromagnetic waves travelling at c = 1/√(μ₀ε₀): light is electromagnetic"]);
s("s-info-shannon","physics","Information","Shannon's information theory","Shannon (1948)","Define information entropy and state the source and channel coding theorems.",[
 "Information content of an outcome of probability p: −log₂ p bits (surprise)",
 "Entropy H(X) = −Σ p(x) log₂ p(x): the average information per symbol",
 "Maximal, log₂ n, when n outcomes are equiprobable; zero when one is certain",
 "Source coding theorem: H is the lower bound on average bits per symbol for lossless compression",
 "Channel capacity C: the maximum mutual information between input and output",
 "Channel coding theorem: below C, error rates can be made arbitrarily small",
 "Landauer: erasing one bit dissipates at least k_B T ln 2 of heat — information is physical"],{ordered:true});
s("s-systems","physics","Systems","Systems thinking: the core concepts","Wiener, Cybernetics (1948); von Bertalanffy; Meadows, Thinking in Systems","Reconstruct the concepts of systems thinking with an example of each.",[
 "Stocks and flows: a stock changes only through its inflows and outflows (bathtub, population, capital)",
 "Negative (balancing) feedback: deviation triggers correction (thermostat, homeostasis)",
 "Positive (reinforcing) feedback: change amplifies itself (compound interest, bank runs)",
 "Delays in feedback produce oscillation and overshoot",
 "Non-linearity: effects not proportional to causes; thresholds and tipping points",
 "Emergence: properties of the whole not present in parts (traffic jams, consciousness, markets)",
 "Scale: what holds at one scale may fail at another (square–cube law)"]);
t("t-ph-const","physics","Constants and units","Fundamental constants","Give the symbol and approximate value.",["Constant","Symbol","Value"],[
 ["Speed of light in vacuum","c","3.00 × 10⁸ m/s | 299792458 m/s"],["Gravitational constant","G","6.67 × 10⁻¹¹ N m²/kg²"],["Planck constant","h","6.63 × 10⁻³⁴ J s"],["Boltzmann constant","k_B | k","1.38 × 10⁻²³ J/K"],["Avogadro constant","N_A","6.02 × 10²³ /mol"],["Elementary charge","e","1.60 × 10⁻¹⁹ C"],["Electron mass","m_e","9.11 × 10⁻³¹ kg"]],"CODATA");
t("t-si","physics","Constants and units","The seven SI base units","Give the unit and symbol for each base quantity.",["Quantity","Unit","Symbol"],[
 ["Time","second","s"],["Length","metre | meter","m"],["Mass","kilogram","kg"],["Electric current","ampere","A"],["Temperature","kelvin","K"],["Amount of substance","mole","mol"],["Luminous intensity","candela","cd"]],"SI (2019 redefinition)");
f("physics","Physics: key equations",[
 ["Kinetic energy","½mv² | 1/2 mv²"],["Gravitational potential energy near Earth","mgh"],["Momentum","p = mv | mv"],["Work","W = Fd cos θ | F·d"],["Power","P = W/t | dW/dt"],["Ohm's law","V = IR"],["Ideal gas law","PV = nRT"],["Photon energy","E = hν | E = hf"],["de Broglie wavelength","λ = h/p"],["Wave speed","v = fλ"],["Coulomb's law","F = kq₁q₂/r²"],["Hooke's law","F = −kx | F = -kx"]]);
/* Chemistry */
f("chemistry","Chemistry: groups",[
 ["Group 1 (excluding hydrogen)","alkali metals"],["Group 2","alkaline earth metals"],["Group 17","halogens"],["Group 18","noble gases"],["Elements 57–71","lanthanides"],["Elements 89–103","actinides"],["Groups 3–12","transition metals"]]);
s("s-chem-trends","chemistry","Chemistry: principles","Periodic trends","Mendeleev (1869); Moseley (1913)","State the main periodic trends and explain them from atomic structure.",[
 "The table is ordered by atomic number (proton count, Moseley), not atomic mass",
 "Rows (periods) fill one electron shell; columns (groups) share valence configuration, hence chemistry",
 "Atomic radius decreases across a period (rising nuclear charge, same shell) and increases down a group (more shells)",
 "Ionisation energy rises across a period and falls down a group",
 "Electronegativity rises across and falls down; fluorine is the most electronegative",
 "Metallic character falls across, rises down",
 "Mendeleev left gaps and predicted eka-aluminium (gallium) and eka-silicon (germanium)"]);
/* Biology */
s("s-bio-darwin","biology","Evolution","Darwin's argument from natural selection","Darwin, On the Origin of Species (1859)","Reconstruct the argument as premises and conclusion, then add the modern synthesis.",[
 "Variation: individuals in a population differ",
 "Heredity: much of the variation is heritable",
 "Superfecundity: more offspring are born than can survive (Malthus)",
 "Hence a struggle for existence",
 "Variants better suited to conditions leave more offspring: natural selection",
 "Over many generations this produces adaptation and the divergence of species (descent with modification, the tree of life)",
 "Modern synthesis (1930s–40s): Mendelian particulate inheritance plus population genetics (Fisher, Haldane, Wright); mutation as the source of variation; drift, gene flow",
 "Population thinking: species are variable populations, not types (Mayr)"],{ordered:true});
s("s-bio-mendel","biology","Genetics","Mendel's laws and Hardy–Weinberg","Mendel (1866); Hardy, Weinberg (1908)","State Mendel's laws and the Hardy–Weinberg principle.",[
 "Law of segregation: each organism carries two alleles per gene, which separate in gamete formation",
 "Law of independent assortment: genes for different traits assort independently (for unlinked genes)",
 "Dominance: in a heterozygote one allele may mask the other; monohybrid F2 ratio 3:1; dihybrid 9:3:3:1",
 "Hardy–Weinberg: with allele frequencies p and q (p + q = 1), genotype frequencies are p², 2pq, q²",
 "These stay constant absent selection, mutation, migration, drift and non-random mating",
 "Departure from Hardy–Weinberg is the signature of evolution at work"]);
s("s-bio-dogma","biology","Molecular biology","The central dogma and the structure of DNA","Watson and Crick (1953); Crick (1958)","Reconstruct the structure of DNA and the flow of genetic information.",[
 "DNA is a double helix of two antiparallel strands with a sugar–phosphate backbone",
 "Base pairing: adenine with thymine, guanine with cytosine (Chargaff's rules)",
 "Replication is semi-conservative (Meselson–Stahl 1958)",
 "Transcription: DNA → mRNA (uracil replaces thymine)",
 "Translation: mRNA → protein at the ribosome, read in codons of three bases; 64 codons, 20 amino acids",
 "Central dogma: information flows from nucleic acid to protein, not back (reverse transcription is DNA ← RNA)"],{ordered:true});
q("q-mitosis","biology","Cell biology","Phases of mitosis","Give the phases in order.",["Prophase","Prometaphase","Metaphase","Anaphase","Telophase"],"Followed by cytokinesis");
q("q-taxa","biology","Classification","Taxonomic ranks","Give the Linnaean ranks from broadest to narrowest.",["Domain","Kingdom","Phylum","Class","Order","Family","Genus","Species"],"");
/* Economics */
f("economics","Economics: concepts",[
 ["The value of the next-best alternative forgone","opportunity cost"],
 ["Trade benefits both parties if each specialises in what it produces at lower opportunity cost","comparative advantage"],
 ["The extra satisfaction from one more unit of a good","marginal utility"],
 ["Responsiveness of quantity demanded to price","price elasticity of demand | elasticity"],
 ["A cost or benefit falling on third parties outside a transaction","externality"],
 ["A good that is non-rival and non-excludable","public good"],
 ["Overuse of an unowned common resource","tragedy of the commons"],
 ["With well-defined property rights and low transaction costs, parties bargain to an efficient outcome regardless of initial allocation","Coase theorem"],
 ["Firms exist because using the market has transaction costs","Coase, The Nature of the Firm (1937) | theory of the firm"],
 ["Insured parties take more risk because they do not bear its full cost","moral hazard"],
 ["Hidden information before a contract leads bad risks to dominate the market","adverse selection"],
 ["Seeking gains by manipulating the political or legal environment rather than creating wealth","rent-seeking"],
 ["Applying economic self-interest to politicians, bureaucrats and voters","public choice theory | public choice"],
 ["A conflict when one party acts on behalf of another with different interests","principal–agent problem | agency problem"],
 ["Bad money drives out good","Gresham's law"],
 ["An allocation in which no one can be made better off without making someone worse off","Pareto efficiency | Pareto optimality"],
 ["Rising output per worker with specialisation, illustrated by the pin factory","division of labour"],
 ["The idea that individuals pursuing self-interest promote the public good unintentionally","invisible hand"],
 ["Rational voters may not bother to inform themselves when one vote is unlikely to matter","rational ignorance"],
 ["Prices aggregate dispersed knowledge no single planner possesses","Hayek's knowledge problem | the use of knowledge in society"]]);
s("s-econ-supply","economics","Economics: models","Supply and demand","Marshall, Principles of Economics (1890)","Reconstruct the supply and demand model and its standard comparative statics.",[
 "Demand slopes down: as price rises, quantity demanded falls (substitution and income effects)",
 "Supply slopes up: higher price makes more production profitable (rising marginal cost)",
 "Equilibrium where they cross: market-clearing price and quantity",
 "A rise in demand raises price and quantity; a rise in supply lowers price and raises quantity",
 "A binding price ceiling causes shortage; a binding floor causes surplus",
 "A tax drives a wedge between buyers' and sellers' prices; incidence depends on relative elasticities, not on who pays legally",
 "Deadweight loss: surplus destroyed by the distortion"]);
q("q-econ-schools","economics","Economics: schools","Schools of economics","Give the main schools in chronological order of emergence.",["Mercantilism","Physiocracy | physiocrats","Classical (Smith, Ricardo)","Marxian","Marginalist | neoclassical","Austrian","Keynesian","Monetarist | Chicago","New classical | rational expectations","Behavioural"],"");
/* Epistemology of the modern world */
f("epistemology","Cognitive biases",[
 ["Judging probability by how easily examples come to mind","availability heuristic"],
 ["Judging probability by resemblance to a stereotype, ignoring base rates","representativeness heuristic"],
 ["Over-relying on the first number offered","anchoring"],
 ["Seeking and weighting evidence that confirms existing beliefs","confirmation bias"],
 ["Losses loom larger than equivalent gains","loss aversion"],
 ["Different choices from logically equivalent descriptions","framing effect"],
 ["Seeing past events as having been predictable","hindsight bias"],
 ["Overestimating the accuracy of one's own judgements","overconfidence"],
 ["Continuing because of what has already been invested","sunk cost fallacy"],
 ["Attributing others' behaviour to character rather than situation","fundamental attribution error"],
 ["Judging a conjunction more probable than one of its parts (Linda problem)","conjunction fallacy"],
 ["Underestimating how long tasks will take","planning fallacy"],
 ["Drawing conclusions only from those who passed a selection process","survivorship bias"],
 ["Valuing something more because you own it","endowment effect"],
 ["Kahneman's names for the fast intuitive and slow deliberate modes","System 1 and System 2"],
 ["The less competent overrate their competence","Dunning–Kruger effect"]]);
f("epistemology","Statistical traps",[
 ["A trend in every subgroup reverses when the groups are combined","Simpson's paradox"],
 ["Extreme results tend to be followed by less extreme ones","regression to the mean"],
 ["Trying many analyses and reporting the one that reaches significance","p-hacking | data dredging"],
 ["Journals publish positive results, so the literature overstates effects","publication bias | file-drawer problem"],
 ["When a measure becomes a target, it ceases to be a good measure","Goodhart's law"],
 ["A third variable causes both of two correlated variables","confounding | confounder"],
 ["Many published findings fail to reproduce in new samples","replication crisis"],
 ["Neither participants nor experimenters know who received the treatment","double-blind"]]);
s("s-epi-popper","epistemology","Philosophy of science","Popper and Kuhn on how science advances","Popper, Logik der Forschung (1934); Kuhn, The Structure of Scientific Revolutions (1962)","Contrast Popper's falsificationism with Kuhn's account of paradigms.",[
 "Popper: induction cannot verify universal laws; but one counter-instance can falsify",
 "Demarcation: a theory is scientific if it is falsifiable (Einstein yes; Freud and Marx as practised, no)",
 "Conjectures and refutations: bold hypotheses severely tested",
 "Kuhn: normal science works within a paradigm, solving puzzles",
 "Anomalies accumulate; crisis; revolution; paradigm shift",
 "Incommensurability: rival paradigms lack a fully neutral measure",
 "Lakatos: research programmes with a hard core and protective belt; progressive vs degenerating"]);
/* Politics */
t("t-pol-contract","politics","Political theory","Social contract theories","For each theorist give the state of nature and the contract's result.",["Theorist","State of nature","Result"],[
 ["Hobbes (Leviathan, 1651)","war of all against all | solitary, poor, nasty, brutish and short","absolute sovereign | Leviathan"],
 ["Locke (Second Treatise, 1689)","natural law and natural rights; inconvenient lack of a judge","limited government by consent; right of revolution"],
 ["Rousseau (Social Contract, 1762)","free, isolated, amour de soi; corrupted by society and property","general will | sovereignty of the people"]],"");
s("s-pol-montesq","politics","Political theory","Montesquieu on the separation of powers","Montesquieu, De l'esprit des lois (1748) XI.6","State the doctrine and its rationale.",[
 "Three powers: legislative, executive, judicial",
 "When legislative and executive are united in one person or body there is no liberty",
 "No liberty if the judicial power is not separated from the other two",
 "Power must check power (le pouvoir arrête le pouvoir)",
 "Modelled on his reading of the English constitution",
 "Influence: the US Constitution and the Federalist Papers (no. 47, 51)"]);
s("s-weber","politics","Modern canon","Weber: three types of legitimate authority and the Protestant ethic","Weber, Wirtschaft und Gesellschaft (1922); Die protestantische Ethik (1904–05)","Reconstruct Weber's typology of authority and the Protestant ethic thesis.",[
 "Traditional authority: the sanctity of age-old rules and powers (patriarchs, kings)",
 "Charismatic authority: devotion to the exceptional sanctity, heroism or character of a person",
 "Legal-rational authority: belief in the legality of enacted rules; bureaucracy as its purest form",
 "Routinisation of charisma after the leader's death",
 "Protestant ethic: Calvinist predestination produces anxiety about election; worldly success read as a sign",
 "Inner-worldly asceticism: methodical labour in a calling, reinvestment not consumption",
 "This 'spirit of capitalism' outlives its religious roots: the iron cage (stahlhartes Gehäuse)",
 "The state: the monopoly of the legitimate use of physical force within a territory (Politik als Beruf, 1919)"]);
/* Geography */
const CAP=[["France","Paris"],["Germany","Berlin"],["Italy","Rome"],["Spain","Madrid"],["Portugal","Lisbon"],["United Kingdom","London"],["Ireland","Dublin"],["Netherlands","Amsterdam"],["Belgium","Brussels"],["Switzerland","Bern"],["Austria","Vienna"],["Poland","Warsaw"],["Czechia","Prague"],["Hungary","Budapest"],["Greece","Athens"],["Turkey","Ankara"],["Sweden","Stockholm"],["Norway","Oslo"],["Denmark","Copenhagen"],["Finland","Helsinki"],["Russia","Moscow"],["Ukraine","Kyiv | Kiev"],["Romania","Bucharest"],["Bulgaria","Sofia"],["Serbia","Belgrade"],["Croatia","Zagreb"],
 ["Egypt","Cairo"],["Morocco","Rabat"],["Algeria","Algiers"],["Tunisia","Tunis"],["Nigeria","Abuja"],["Ethiopia","Addis Ababa"],["Kenya","Nairobi"],["South Africa","Pretoria (executive) | Pretoria | Cape Town | Bloemfontein"],["Ghana","Accra"],["Senegal","Dakar"],
 ["Israel","Jerusalem"],["Jordan","Amman"],["Lebanon","Beirut"],["Syria","Damascus"],["Iraq","Baghdad"],["Iran","Tehran"],["Saudi Arabia","Riyadh"],["Afghanistan","Kabul"],["Pakistan","Islamabad"],["India","New Delhi"],["China","Beijing"],["Japan","Tokyo"],["South Korea","Seoul"],["Indonesia","Jakarta"],["Vietnam","Hanoi"],["Thailand","Bangkok"],["Philippines","Manila"],["Australia","Canberra"],["New Zealand","Wellington"],
 ["United States","Washington, D.C. | Washington"],["Canada","Ottawa"],["Mexico","Mexico City"],["Brazil","Brasília | Brasilia"],["Argentina","Buenos Aires"],["Chile","Santiago"],["Peru","Lima"],["Colombia","Bogotá | Bogota"],["Venezuela","Caracas"],["Cuba","Havana"]];
f("geography","Capitals",CAP.map(([c,k])=>[`Capital of ${c}`,k]));
q("q-rivers","geography","Physical geography","The longest rivers","Name the five longest rivers, longest first.",["Nile","Amazon","Yangtze","Mississippi–Missouri | Mississippi | Missouri","Yenisei"],"(Nile and Amazon are disputed)");
q("q-continents","geography","Physical geography","Continents by area","Name the seven continents, largest first.",["Asia","Africa","North America","South America","Antarctica","Europe","Australia | Oceania"],"");
f("geography","Physical geography",[
 ["Highest mountain","Everest"],["Second-highest mountain","K2"],["Largest ocean","Pacific"],["Largest hot desert","Sahara"],["Deepest point in the ocean","Challenger Deep | Mariana Trench"],["Largest lake by area","Caspian Sea"],["Deepest lake","Baikal"],["Strait between Europe and Africa","Strait of Gibraltar | Gibraltar"],["Strait dividing Europe and Asia at Istanbul","Bosporus | Bosphorus"],["Mountain range dividing Europe from Asia","Urals | Ural Mountains"],["River on which Rome stands","Tiber"],["River crossed by Caesar's legions into Germany (55 BC)","Rhine"]]);
/* Art */
const ART=[["The School of Athens","Raphael"],["The Last Supper","Leonardo da Vinci | Leonardo"],["Mona Lisa","Leonardo da Vinci | Leonardo"],["Sistine Chapel ceiling","Michelangelo"],["David (marble, 1504)","Michelangelo"],["The Birth of Venus","Botticelli"],["Primavera","Botticelli"],["The Night Watch","Rembrandt"],["Las Meninas","Velázquez | Velazquez"],["The Garden of Earthly Delights","Hieronymus Bosch | Bosch"],["The Arnolfini Portrait","Jan van Eyck | van Eyck"],["The Ghent Altarpiece","Jan van Eyck | van Eyck"],["Girl with a Pearl Earring","Vermeer"],["The Calling of Saint Matthew","Caravaggio"],["Ecstasy of Saint Teresa","Bernini"],["The Third of May 1808","Goya"],["Wanderer above the Sea of Fog","Caspar David Friedrich | Friedrich"],["The Raft of the Medusa","Géricault | Gericault"],["Liberty Leading the People","Delacroix"],["Impression, Sunrise","Monet"],["The Starry Night","Van Gogh"],["A Sunday Afternoon on the Island of La Grande Jatte","Seurat"],["The Scream","Munch"],["Les Demoiselles d'Avignon","Picasso"],["Guernica","Picasso"],["The Persistence of Memory","Dalí | Dali"],["The Kiss (1907–08)","Klimt"],["The Tempest (c. 1508)","Giorgione"],["The Death of Socrates","Jacques-Louis David | David"],["Melencolia I","Dürer | Durer"]];
f("art","Artworks",ART.map(([w,a])=>[`Who made “${w}”?`,a]));
q("q-art-periods","art","Art history","Periods of Western art","Give the major periods in order.",["Classical","Byzantine","Romanesque","Gothic","Renaissance","Mannerism","Baroque","Rococo","Neoclassicism","Romanticism","Realism","Impressionism","Post-Impressionism","Cubism","Surrealism","Abstract Expressionism"],"");
/* Music */
const MUS=[["The Well-Tempered Clavier","Bach"],["St Matthew Passion","Bach"],["Mass in B minor","Bach"],["Messiah","Handel"],["The Four Seasons","Vivaldi"],["Don Giovanni","Mozart"],["The Magic Flute","Mozart"],["Requiem in D minor (K. 626)","Mozart"],["Symphony No. 9 'Choral'","Beethoven"],["Symphony No. 3 'Eroica'","Beethoven"],["Missa Solemnis","Beethoven"],["Winterreise","Schubert"],["Symphonie fantastique","Berlioz"],["Tristan und Isolde","Wagner"],["Der Ring des Nibelungen","Wagner"],["A German Requiem","Brahms"],["La traviata","Verdi"],["Symphony No. 6 'Pathétique'","Tchaikovsky"],["Prélude à l'après-midi d'un faune","Debussy"],["The Rite of Spring","Stravinsky"],["Pierrot lunaire","Schoenberg"],["Symphony No. 9 'From the New World'","Dvořák | Dvorak"],["Das Lied von der Erde","Mahler"],["Goldberg Variations","Bach"],["Orfeo (1607)","Monteverdi"]];
f("music","Musical works",MUS.map(([w,c])=>[`Who composed “${w}”?`,c]));
q("q-fifths","music","Music theory","The circle of fifths (sharps)","Name the major keys going round the circle of fifths from C through the sharp keys.",["C","G","D","A","E","B","F♯ | F#"],"");
t("t-intervals","music","Music theory","Intervals","Give the number of semitones.",["Interval","Semitones"],[["Minor second","1"],["Major second","2"],["Minor third","3"],["Major third","4"],["Perfect fourth","5"],["Tritone","6"],["Perfect fifth","7"],["Minor sixth","8"],["Major sixth","9"],["Minor seventh","10"],["Major seventh","11"],["Octave","12"]],"");
q("q-modes","music","Music theory","The church modes","Name the modes starting on C, D, E, F, G, A, B (white notes).",["Ionian","Dorian","Phrygian","Lydian","Mixolydian","Aeolian","Locrian"],"");
q("q-music-periods","music","Music history","Periods of Western music","Give the periods in order.",["Medieval","Renaissance","Baroque","Classical","Romantic","Modern | Twentieth century"],"");
/* Art of memory */
s("s-mem-loci","memory","Art of memory","The method of loci","Rhetorica ad Herennium III.16–24; Cicero, De oratore II.351–354; Quintilian XI.2","Reconstruct the classical art of memory: its origin story and its rules.",[
 "Origin: Simonides of Ceos, called out from a banquet just before the roof collapsed, identified the crushed guests by recalling where each had sat",
 "Order is what gives memory light: arrange places (loci) and put images (imagines) in them",
 "Places: a familiar building walked in fixed order; moderately lit, not too alike, of moderate size and spacing; mark every fifth",
 "Images: striking, active, beautiful or ugly, bloodied or comic (imagines agentes)",
 "Memory for things (memoria rerum) vs memory for words (memoria verborum)",
 "The places are like a wax tablet, reused; the images like letters written on it",
 "Modern evidence: spaced repetition and retrieval practice outperform rereading (Ebbinghaus forgetting curve; the testing effect)"],{ordered:true});
})();
