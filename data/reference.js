// ============================================================================
// ChemStudy v3 — Cheat-sheet reference data
// Constants, ions, solubility rules and glossary used by the Cheat Sheet view.
// ============================================================================

window.CONSTANTS = [
  ['Avogadro constant', 'N_A', '6.022 × 10²³ mol⁻¹'],
  ['Gas constant', 'R', '8.314 J mol⁻¹ K⁻¹'],
  ['Molar volume (25 °C, 100 kPa)', 'V_m', '24.8 L mol⁻¹'],
  ['Planck constant', 'h', '6.626 × 10⁻³⁴ J s'],
  ['Speed of light', 'c', '3.00 × 10⁸ m s⁻¹'],
  ['Faraday constant', 'F', '96 485 C mol⁻¹'],
  ['Elementary charge', 'e', '1.602 × 10⁻¹⁹ C'],
  ['Ion product of water (25 °C)', 'K_w', '1.0 × 10⁻¹⁴'],
  ['Specific heat capacity of water', 'c_w', '4.18 J g⁻¹ K⁻¹'],
  ['Density of water (25 °C)', 'ρ_w', '1.00 g mL⁻¹'],
  ['Ideal gas law', 'PV = nRT', 'T in kelvin'],
  ['Moles', 'n = m / M', 'mass ÷ molar mass'],
  ['Concentration', 'c = n / V', 'V in litres'],
  ['Dilution', 'c₁V₁ = c₂V₂', 'moles are conserved'],
  ['Percentage yield', '% yield = (actual / theoretical) × 100', '']
];

window.IONS = [
  { charge: '+1', ions: ['Na⁺', 'K⁺', 'Li⁺', 'Ag⁺', 'NH₄⁺', 'H₃O⁺', 'H⁺'] },
  { charge: '+2', ions: ['Mg²⁺', 'Ca²⁺', 'Ba²⁺', 'Cu²⁺', 'Fe²⁺', 'Zn²⁺', 'Pb²⁺'] },
  { charge: '+3', ions: ['Al³⁺', 'Fe³⁺', 'Cr³⁺', 'Ga³⁺'] },
  { charge: '−1', ions: ['Cl⁻', 'Br⁻', 'I⁻', 'OH⁻', 'NO₃⁻', 'HCO₃⁻', 'HSO₄⁻', 'CH₃COO⁻'] },
  { charge: '−2', ions: ['O²⁻', 'S²⁻', 'SO₄²⁻', 'CO₃²⁻', 'SO₃²⁻', 'CrO₄²⁻', 'Cr₂O₇²⁻'] },
  { charge: '−3', ions: ['N³⁻', 'PO₄³⁻', 'P³⁻'] },
  { charge: 'polyatomic', ions: ['MnO₄⁻', 'Cr₂O₇²⁻', 'S₂O₃²⁻', 'C₂O₄²⁻', 'ClO₄⁻', 'NO₂⁻'] }
];

window.SOLUBILITY = [
  ['Group 1 salts and ammonium salts', 'Soluble', 'no exceptions'],
  ['Nitrates (NO₃⁻)', 'Soluble', 'no exceptions'],
  ['Chlorides, bromides, iodides', 'Soluble', 'except Ag⁺, Pb²⁺, Hg₂²⁺'],
  ['Sulfates (SO₄²⁻)', 'Soluble', 'except Ba²⁺, Pb²⁺, Hg₂²⁺; Ca²⁺ and Ag⁺ sparingly'],
  ['Carbonates (CO₃²⁻)', 'Insoluble', 'except Group 1 and NH₄⁺'],
  ['Hydroxides (OH⁻)', 'Insoluble', 'except Group 1 and NH₄⁺; Ba(OH)₂ is soluble'],
  ['Phosphates (PO₄³⁻)', 'Insoluble', 'except Group 1 and NH₄⁺'],
  ['Sulfides (S²⁻)', 'Insoluble', 'except Group 1, NH₄⁺; Group 2 are sparingly soluble'],
  ['Oxides (O²⁻)', 'Insoluble', 'except Group 1; CaO reacts with water']
];

window.GLOSSARY = [
  { term: 'Mole', def: 'The amount of substance containing 6.022 × 10²³ particles (the Avogadro constant).' },
  { term: 'Molar mass (M)', def: 'The mass of one mole of a substance, in g mol⁻¹.' },
  { term: 'Limiting reagent', def: 'The reactant that is used up first; it limits how much product can form.' },
  { term: 'Empirical formula', def: 'The simplest whole-number ratio of atoms in a compound.' },
  { term: 'Molecular formula', def: 'The actual number of each atom in one molecule (a whole-number multiple of the empirical formula).' },
  { term: 'Electronegativity', def: 'The tendency of an atom to attract bonding electrons; increases across a period and up a group.' },
  { term: 'Oxidation', def: 'Loss of electrons (OIL RIG); oxidation number increases.' },
  { term: 'Reduction', def: 'Gain of electrons (OIL RIG); oxidation number decreases.' },
  { term: 'Equilibrium constant (Kc)', def: 'Ratio of product concentrations to reactant concentrations at equilibrium, each raised to its coefficient.' },
  { term: "Le Châtelier's principle", def: 'A system at equilibrium shifts to oppose a change in concentration, pressure or temperature.' },
  { term: 'Endothermic', def: 'Absorbs heat (ΔH > 0); favoured by heating.' },
  { term: 'Exothermic', def: 'Releases heat (ΔH < 0).' },
  { term: 'Enthalpy (H)', def: 'Heat content; ΔH is the heat exchanged at constant pressure.' },
  { term: 'Entropy (S)', def: 'A measure of disorder or energy dispersal; ΔS > 0 favours spontaneity.' },
  { term: 'Gibbs free energy (G)', def: 'ΔG = ΔH − TΔS. Negative ΔG means the process is spontaneous at that temperature.' },
  { term: 'Catalyst', def: 'Speeds up a reaction by lowering the activation energy; not consumed and does not change the equilibrium position.' },
  { term: 'Strong acid', def: 'An acid that ionises essentially completely in water (e.g. HCl, HNO₃, H₂SO₄).' },
  { term: 'Buffer', def: 'A solution of a weak acid and its conjugate base (or weak base and conjugate acid) that resists pH change.' },
  { term: 'Isomer', def: 'Same molecular formula, different arrangement of atoms.' },
  { term: 'Chiral centre', def: 'A carbon atom bonded to four different groups, giving non-superimposable mirror images.' },
  { term: 'Nucleophile', def: 'An electron-rich species that donates an electron pair to an electrophile.' },
  { term: 'Electrophile', def: 'An electron-poor species that accepts an electron pair.' },
  { term: 'Rf (retention factor)', def: 'Distance travelled by the spot divided by distance travelled by the solvent front in chromatography.' },
  { term: 'Absorbance (A)', def: 'A = εcl from the Beer–Lambert law; measures how much light a solution absorbs.' },
  { term: 'Standard electrode potential (E°)', def: 'The potential of a half-cell relative to the standard hydrogen electrode under standard conditions.' }
];
