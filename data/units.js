// ============================================================================
// ChemStudy v3 — Expanded curriculum (40+ units, baby-language start, slower progression)
// Each unit has micro-lessons for gradual progression.
// ============================================================================
window.UNITS = [
  // ================= PART 1: FOUNDATIONS (baby language start) =================
  {
    id: 1, part: 1,
    title: "What Is an Atom?",
    short: "Atoms 101",
    icon: "fa-atom",
    color: "#3b82f6",
    level: "beginner",
    summary: `Everything around you is made of tiny building blocks called atoms. An atom is the smallest piece of an element that still behaves like that element. You cannot see atoms with your eyes — they are far too small. Scientists use special tools to study them. Atoms are like tiny LEGO bricks that make up everything: air, water, your pencil, and even you!`,
    babyExplanation: `An atom is a tiny piece of stuff. Everything is made of atoms. You cannot see them because they are too small.`,
    keyIdeas: [
      "Atoms are the smallest building blocks of matter.",
      "Everything is made of atoms — air, water, you, your pencil.",
      "Atoms are too small to see with your eyes.",
      "Different elements have different kinds of atoms."
    ],
    watchOuts: [
      "Atoms are real, even though you cannot see them.",
      "An atom is not the same as a molecule."
    ],
    formulas: [],
    videos: [
      { title: "What Is an Atom?", channel: "CrashCourse", id: "8u8_rUEQxvU", duration: "11:32" },
      { title: "Atoms for Kids", channel: "Khan Academy", id: "mP8M3z4X1cY", duration: "7:30" }
    ],
    microLessons: [
      { id: "u1a", title: "Atoms are tiny building blocks", type: "read" },
      { id: "u1b", title: "Everything is made of atoms", type: "read" },
      { id: "u1c", title: "Quick check: what is an atom?", type: "quiz", questions: 3 }
    ]
  },
  {
    id: 2, part: 1,
    title: "Parts of an Atom",
    short: "Protons, Neutrons, Electrons",
    icon: "fa-atom",
    color: "#3b82f6",
    level: "beginner",
    summary: `An atom has three main parts: protons, neutrons, and electrons. Protons and neutrons live in the center, called the nucleus. Electrons move around the outside in shells. Protons are positive (+), neutrons have no charge (0), and electrons are negative (−). In a normal atom, the number of protons equals the number of electrons.`,
    babyExplanation: `An atom has three parts: protons (+), neutrons (no charge), and electrons (−). Protons and neutrons stay in the middle. Electrons move around the outside.`,
    keyIdeas: [
      "Protons are positive (+) and live in the nucleus.",
      "Neutrons have no charge and live in the nucleus.",
      "Electrons are negative (−) and move in shells around the nucleus.",
      "Protons and neutrons are in the middle; electrons are on the outside."
    ],
    watchOuts: [
      "Protons and electrons have opposite charges.",
      "Neutrons do not have a charge."
    ],
    formulas: [
      { label: "Proton charge", eq: "+1" },
      { label: "Neutron charge", eq: "0" },
      { label: "Electron charge", eq: "−1" }
    ],
    videos: [
      { title: "Parts of an Atom", channel: "Organic Chemistry Tutor", id: "QvN6b2z1R5M", duration: "14:20" },
      { title: "Protons, Neutrons, Electrons", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "10:15" }
    ],
    microLessons: [
      { id: "u2a", title: "Meet the proton", type: "read" },
      { id: "u2b", title: "Meet the neutron", type: "read" },
      { id: "u2c", title: "Meet the electron", type: "read" },
      { id: "u2d", title: "Parts of an atom quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 3, part: 1,
    title: "What Is Matter?",
    short: "Matter & Change",
    icon: "fa-cube",
    color: "#3b82f6",
    level: "beginner",
    summary: `Matter is anything that has mass and takes up space (has volume). Light, sound, and heat are NOT matter — they are forms of energy. Matter can be solid, liquid, or gas. You can change matter by heating it, cooling it, or mixing it. Some changes make new things (chemical changes), and some do not (physical changes).`,
    babyExplanation: `Matter is stuff that takes up space. You, air, water, and ice are matter. Light and sound are not matter — they are energy.`,
    keyIdeas: [
      "Matter has mass and volume.",
      "Light, sound, and heat are energy, not matter.",
      "Matter can be solid, liquid, or gas.",
      "Physical changes do not make new things.",
      "Chemical changes make new things."
    ],
    watchOuts: [
      "Light is energy, not matter.",
      "Melting ice is a physical change (still water)."
    ],
    formulas: [
      { label: "Density", eq: "mass ÷ volume" }
    ],
    videos: [
      { title: "States of Matter", channel: "Tyler DeWitt", id: "v4gQ7B1KZ5M", duration: "9:44" },
      { title: "Physical vs Chemical Changes", channel: "CrashCourse", id: "UL1jmJaUkaQ", duration: "11:38" }
    ],
    microLessons: [
      { id: "u3a", title: "Matter takes up space", type: "read" },
      { id: "u3b", title: "Solid, liquid, gas", type: "read" },
      { id: "u3c", title: "Physical vs chemical changes", type: "read" },
      { id: "u3d", title: "Matter quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 4, part: 1,
    title: "Elements and Symbols",
    short: "Element Symbols",
    icon: "fa-table",
    color: "#3b82f6",
    level: "beginner",
    summary: `An element is a pure substance made of only one kind of atom. Each element has a name and a short symbol. For example, oxygen is O, hydrogen is H, carbon is C, and gold is Au. There are over 100 elements, and they are all listed on the periodic table.`,
    babyExplanation: `An element is a pure thing made of one kind of atom. Each element has a short name like O for oxygen or C for carbon.`,
    keyIdeas: [
      "An element is made of only one kind of atom.",
      "Each element has a name and a symbol.",
      "Oxygen is O, carbon is C, hydrogen is H.",
      "All elements are on the periodic table."
    ],
    watchOuts: [
      "Element symbols start with a capital letter.",
      "Some symbols come from Latin names (Au = gold)."
    ],
    formulas: [],
    videos: [
      { title: "Elements and Symbols", channel: "Khan Academy", id: "z8X5vB2jN4M", duration: "9:20" },
      { title: "The Periodic Table", channel: "CrashCourse", id: "0RRVV4Diomg", duration: "11:22" }
    ],
    microLessons: [
      { id: "u4a", title: "What is an element?", type: "read" },
      { id: "u4b", title: "Element symbols", type: "read" },
      { id: "u4c", title: "Reading the periodic table", type: "read" },
      { id: "u4d", title: "Element symbols quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 5, part: 1,
    title: "Molecules and Compounds",
    short: "Molecules",
    icon: "fa-object-group",
    color: "#3b82f6",
    level: "beginner",
    summary: `When two or more atoms join together, they make a molecule. If the atoms are from different elements, the molecule is called a compound. Water (H₂O) is a compound made of hydrogen and oxygen atoms. Carbon dioxide (CO₂) is a compound made of carbon and oxygen.`,
    babyExplanation: `When atoms hold hands, they make a molecule. If different kinds of atoms join, it is a compound. Water is a compound made of hydrogen and oxygen.`,
    keyIdeas: [
      "Two or more atoms joined together make a molecule.",
      "A compound is a molecule made of different elements.",
      "Water (H₂O) is hydrogen + oxygen.",
      "Carbon dioxide (CO₂) is carbon + oxygen."
    ],
    watchOuts: [
      "Not all molecules are compounds (O₂ is a molecule but not a compound).",
      "Compounds have a fixed ratio of atoms."
    ],
    formulas: [
      { label: "Water", eq: "H₂O" },
      { label: "Carbon dioxide", eq: "CO₂" }
    ],
    videos: [
      { title: "Molecules and Compounds", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "8:30" },
      { title: "Chemical Bonds", channel: "CrashCourse", id: "kNlQ4P8Y1ZM", duration: "12:47" }
    ],
    microLessons: [
      { id: "u5a", title: "What is a molecule?", type: "read" },
      { id: "u5b", title: "What is a compound?", type: "read" },
      { id: "u5c", title: "Water and carbon dioxide", type: "read" },
      { id: "u5d", title: "Molecules quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 6, part: 1,
    title: "Solids, Liquids, and Gases",
    short: "States of Matter",
    icon: "fa-temperature-high",
    color: "#3b82f6",
    level: "beginner",
    summary: `Matter can exist in three main states: solid, liquid, and gas. In a solid, particles are packed tightly and cannot move much. In a liquid, particles can slide past each other. In a gas, particles spread far apart and move freely. Heating can change a solid to a liquid (melting) or a liquid to a gas (evaporation). Cooling does the opposite.`,
    babyExplanation: `Solids keep their shape. Liquids flow. Gases spread out. Heating can melt ice into water or boil water into steam.`,
    keyIdeas: [
      "Solids have fixed shape and volume.",
      "Liquids flow and take the shape of their container.",
      "Gases spread out to fill their container.",
      "Heating changes solid → liquid → gas.",
      "Cooling changes gas → liquid → solid."
    ],
    watchOuts: [
      "Gases are still matter even though you usually cannot see them.",
      "Melting and freezing are physical changes."
    ],
    formulas: [],
    videos: [
      { title: "States of Matter", channel: "Tyler DeWitt", id: "v4gQ7B1KZ5M", duration: "9:44" },
      { title: "Solids, Liquids, Gases", channel: "CrashCourse", id: "8u8_rUEQxvU", duration: "11:32" }
    ],
    microLessons: [
      { id: "u6a", title: "Solids", type: "read" },
      { id: "u6b", title: "Liquids", type: "read" },
      { id: "u6c", title: "Gases", type: "read" },
      { id: "u6d", title: "Changing states", type: "read" },
      { id: "u6e", title: "States of matter quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 7, part: 1,
    title: "Measuring Matter",
    short: "Mass & Volume",
    icon: "fa-weight-scale",
    color: "#3b82f6",
    level: "beginner",
    summary: `Mass is how much stuff is in something. Volume is how much space something takes up. We measure mass in grams (g) and volume in millilitres (mL) or litres (L). 1 litre = 1000 millilitres. Density tells us how tightly packed the matter is: density = mass ÷ volume.`,
    babyExplanation: `Mass is how much stuff something has. Volume is how much space it takes up. Density is how tightly packed the stuff is.`,
    keyIdeas: [
      "Mass = how much stuff is in something.",
      "Volume = how much space something takes up.",
      "Mass is measured in grams (g).",
      "Volume is measured in mL or L.",
      "1 L = 1000 mL.",
      "Density = mass ÷ volume."
    ],
    watchOuts: [
      "Mass and weight are different.",
      "Always use the same units when calculating."
    ],
    formulas: [
      { label: "Density", eq: "mass ÷ volume" },
      { label: "Volume conversion", eq: "1 L = 1000 mL" }
    ],
    videos: [
      { title: "Mass and Volume", channel: "Tyler DeWitt", id: "v4gQ7B1KZ5M", duration: "9:44" },
      { title: "Density Explained", channel: "Khan Academy", id: "mP8M3z4X1cY", duration: "7:30" }
    ],
    microLessons: [
      { id: "u7a", title: "What is mass?", type: "read" },
      { id: "u7b", title: "What is volume?", type: "read" },
      { id: "u7c", title: "Density", type: "read" },
      { id: "u7d", title: "Measuring matter quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 8, part: 1,
    title: "The Periodic Table Basics",
    short: "Periodic Table Intro",
    icon: "fa-table",
    color: "#3b82f6",
    level: "beginner",
    summary: `The periodic table is a chart of all the elements. It is organized into rows called periods and columns called groups. Elements in the same group behave similarly. Metals are on the left, non-metals are on the right. Each element has an atomic number (number of protons) and a symbol.`,
    babyExplanation: `The periodic table is a chart of all the elements. It is organized like a grid. Elements in the same column act alike.`,
    keyIdeas: [
      "The periodic table lists all elements.",
      "Rows are periods; columns are groups.",
      "Elements in the same group act similarly.",
      "Metals are on the left; non-metals on the right.",
      "Each element has an atomic number and symbol."
    ],
    watchOuts: [
      "The atomic number tells you the number of protons.",
      "Group 1 elements are very reactive metals."
    ],
    formulas: [],
    videos: [
      { title: "The Periodic Table", channel: "CrashCourse", id: "0RRVV4Diomg", duration: "11:22" },
      { title: "How to Read the Periodic Table", channel: "Khan Academy", id: "z8X5vB2jN4M", duration: "9:20" }
    ],
    microLessons: [
      { id: "u8a", title: "What is the periodic table?", type: "read" },
      { id: "u8b", title: "Periods and groups", type: "read" },
      { id: "u8c", title: "Metals vs non-metals", type: "read" },
      { id: "u8d", title: "Periodic table quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 9, part: 1,
    title: "Metals and Non-Metals",
    short: "Metals vs Non-Metals",
    icon: "fa-bolt",
    color: "#3b82f6",
    level: "beginner",
    summary: `Metals are usually shiny, conduct heat and electricity, and are solid at room temperature (except mercury). Non-metals are usually dull, do not conduct well, and can be solid, liquid, or gas. Metals tend to lose electrons; non-metals tend to gain or share electrons.`,
    babyExplanation: `Metals are shiny and conduct electricity. Non-metals are usually dull and do not conduct well. Metals give away electrons; non-metals take or share them.`,
    keyIdeas: [
      "Metals are shiny and conduct electricity.",
      "Non-metals are usually dull and poor conductors.",
      "Metals lose electrons easily.",
      "Non-metals gain or share electrons.",
      "Mercury is a metal that is liquid at room temperature."
    ],
    watchOuts: [
      "Not all metals are magnetic.",
      "Some elements are in between (metalloids)."
    ],
    formulas: [],
    videos: [
      { title: "Metals and Non-Metals", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "10:20" },
      { title: "Properties of Metals", channel: "Organic Chemistry Tutor", id: "R5B3vM8N2zQ", duration: "11:00" }
    ],
    microLessons: [
      { id: "u9a", title: "What are metals?", type: "read" },
      { id: "u9b", title: "What are non-metals?", type: "read" },
      { id: "u9c", title: "Metals vs non-metals quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 10, part: 1,
    title: "Mixtures and Solutions",
    short: "Mixtures",
    icon: "fa-flask",
    color: "#3b82f6",
    level: "beginner",
    summary: `A mixture is when two or more things are mixed together but keep their own properties. A solution is a special mixture where one thing dissolves in another — like salt in water. You can separate mixtures using filters, magnets, or evaporation.`,
    babyExplanation: `A mixture is when things are mixed but stay themselves. Salt water is a mixture called a solution. You can separate mixtures with filters or magnets.`,
    keyIdeas: [
      "A mixture keeps each part's own properties.",
      "A solution is when something dissolves in a liquid.",
      "Salt water is a solution.",
      "Mixtures can be separated by filters, magnets, or evaporation.",
      "Solutions look the same throughout."
    ],
    watchOuts: [
      "Not all mixtures are solutions.",
      "Evaporation can separate salt from water."
    ],
    formulas: [],
    videos: [
      { title: "Mixtures and Solutions", channel: "Tyler DeWitt", id: "v4gQ7B1KZ5M", duration: "9:44" },
      { title: "Separating Mixtures", channel: "CrashCourse", id: "UL1jmJaUkaQ", duration: "11:38" }
    ],
    microLessons: [
      { id: "u10a", title: "What is a mixture?", type: "read" },
      { id: "u10b", title: "What is a solution?", type: "read" },
      { id: "u10c", title: "Separating mixtures", type: "read" },
      { id: "u10d", title: "Mixtures quiz", type: "quiz", questions: 5 }
    ]
  },
  // ================= PART 2: CORE CHEMISTRY =================
  {
    id: 11, part: 2,
    title: "Atomic Number and Mass Number",
    short: "Atomic Number",
    icon: "fa-calculator",
    color: "#10b981",
    level: "intermediate",
    summary: `The atomic number (Z) is the number of protons — it defines the element. The mass number (A) is protons + neutrons. Neutrons = A − Z. In a neutral atom, electrons = protons. Isotopes are atoms of the same element with different numbers of neutrons.`,
    babyExplanation: `The atomic number is the number of protons. The mass number is protons plus neutrons. Isotopes are the same element with different neutrons.`,
    keyIdeas: [
      "Z = number of protons.",
      "A = protons + neutrons.",
      "Neutrons = A − Z.",
      "Neutral atom: electrons = protons.",
      "Isotopes: same protons, different neutrons."
    ],
    watchOuts: [
      "The atomic number defines the element.",
      "Isotopes have the same chemistry but different mass."
    ],
    formulas: [
      { label: "Atomic number", eq: "Z = protons" },
      { label: "Mass number", eq: "A = protons + neutrons" },
      { label: "Neutrons", eq: "n = A − Z" }
    ],
    videos: [
      { title: "Atomic Number and Mass Number", channel: "CrashCourse", id: "PV6p8B5t1JY", duration: "11:57" },
      { title: "Isotopes", channel: "Khan Academy", id: "mP8M3z4X1cY", duration: "7:30" }
    ],
    microLessons: [
      { id: "u11a", title: "Atomic number Z", type: "read" },
      { id: "u11b", title: "Mass number A", type: "read" },
      { id: "u11c", title: "Calculating neutrons", type: "practice" },
      { id: "u11d", title: "Isotopes", type: "read" },
      { id: "u11e", title: "Atomic number quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 12, part: 2,
    title: "Ions and Charges",
    short: "Ions",
    icon: "fa-bolt",
    color: "#10b981",
    level: "intermediate",
    summary: `When an atom gains or loses electrons, it becomes an ion. Losing electrons makes a positive ion (cation). Gaining electrons makes a negative ion (anion). The charge = protons − electrons. Common ions: Na⁺, Cl⁻, Ca²⁺, O²⁻, Al³⁺.`,
    babyExplanation: `When an atom loses or gains electrons, it becomes an ion. Losing electrons makes it positive. Gaining electrons makes it negative.`,
    keyIdeas: [
      "Losing electrons → positive ion (cation).",
      "Gaining electrons → negative ion (anion).",
      "Charge = protons − electrons.",
      "Na⁺ is sodium ion; Cl⁻ is chloride ion.",
      "Metals form cations; non-metals form anions."
    ],
    watchOuts: [
      "Cations are positive; anions are negative.",
      "Only electrons move — protons stay in the nucleus."
    ],
    formulas: [
      { label: "Ion charge", eq: "charge = protons − electrons" }
    ],
    videos: [
      { title: "Ions and Charges", channel: "Organic Chemistry Tutor", id: "nV1kP4R7m2L", duration: "13:15" },
      { title: "Cations and Anions", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "8:45" }
    ],
    microLessons: [
      { id: "u12a", title: "What is an ion?", type: "read" },
      { id: "u12b", title: "Cations and anions", type: "read" },
      { id: "u12c", title: "Calculating charge", type: "practice" },
      { id: "u12d", title: "Ions quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 13, part: 2,
    title: "Chemical Bonding Basics",
    short: "Bonding Intro",
    icon: "fa-object-group",
    color: "#10b981",
    level: "intermediate",
    summary: `Atoms bond to get full outer shells (octet rule). Ionic bonds: metal gives electrons to non-metal. Covalent bonds: atoms share electrons. Metallic bonds: electrons float freely among metal atoms.`,
    babyExplanation: `Atoms bond to fill their outer shells. Ionic bonds: one atom gives electrons to another. Covalent bonds: atoms share electrons.`,
    keyIdeas: [
      "Atoms bond to get full outer shells (8 electrons, or 2 for H).",
      "Ionic bond: metal gives electrons to non-metal.",
      "Covalent bond: atoms share electrons.",
      "Metallic bond: electrons float freely in metals.",
      "Bonded atoms are more stable than separate atoms."
    ],
    watchOuts: [
      "Ionic bonds are between metal and non-metal.",
      "Covalent bonds are between non-metals."
    ],
    formulas: [],
    videos: [
      { title: "Chemical Bonding", channel: "CrashCourse", id: "kNlQ4P8Y1ZM", duration: "12:47" },
      { title: "Ionic vs Covalent Bonds", channel: "Organic Chemistry Tutor", id: "R5B3vM8N2zQ", duration: "11:00" }
    ],
    microLessons: [
      { id: "u13a", title: "Why atoms bond", type: "read" },
      { id: "u13b", title: "Ionic bonds", type: "read" },
      { id: "u13c", title: "Covalent bonds", type: "read" },
      { id: "u13d", title: "Bonding quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 14, part: 2,
    title: "Writing Chemical Formulas",
    short: "Chemical Formulas",
    icon: "fa-calculator",
    color: "#10b981",
    level: "intermediate",
    summary: `Chemical formulas show which elements and how many atoms are in a compound. Use ion charges to balance to zero. Put brackets around polyatomic ions. Examples: NaCl, H₂O, CO₂, Al₂(SO₄)₃, CaCO₃.`,
    babyExplanation: `Chemical formulas show what a compound is made of. Use charges to make them balance to zero.`,
    keyIdeas: [
      "Formulas show elements and atom counts.",
      "Balance positive and negative charges to zero.",
      "Use brackets for polyatomic ions.",
      "Subscripts show how many of each atom.",
      "Al₂(SO₄)₃ has 2 aluminium and 3 sulfate groups."
    ],
    watchOuts: [
      "Never change subscripts to balance equations — change coefficients.",
      "Polyatomic ions need brackets when there is more than one."
    ],
    formulas: [
      { label: "Charge balance", eq: "total + charge = total − charge" }
    ],
    videos: [
      { title: "Writing Chemical Formulas", channel: "Organic Chemistry Tutor", id: "mP8M3z4X1cY", duration: "10:30" },
      { title: "Polyatomic Ions", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "9:40" }
    ],
    microLessons: [
      { id: "u14a", title: "Reading formulas", type: "read" },
      { id: "u14b", title: "Balancing charges", type: "practice" },
      { id: "u14c", title: "Polyatomic ions", type: "read" },
      { id: "u14d", title: "Writing formulas quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 15, part: 2,
    title: "Balancing Chemical Equations",
    short: "Balancing Equations",
    icon: "fa-equals",
    color: "#10b981",
    level: "intermediate",
    summary: `Chemical equations show reactants → products. Balance them by changing coefficients (the big numbers), never subscripts. The number of each atom must be the same on both sides. Example: 2H₂ + O₂ → 2H₂O.`,
    babyExplanation: `Chemical equations show what happens in a reaction. Balance them by putting numbers in front, not by changing the little numbers.`,
    keyIdeas: [
      "Equations show reactants → products.",
      "Balance by changing coefficients only.",
      "Never change subscripts.",
      "Same number of each atom on both sides.",
      "2H₂ + O₂ → 2H₂O is balanced."
    ],
    watchOuts: [
      "Changing a subscript changes the substance.",
      "Start with the most complex molecule."
    ],
    formulas: [],
    videos: [
      { title: "Balancing Chemical Equations", channel: "Tyler DeWitt", id: "v4gQ7B1KZ5M", duration: "13:20" },
      { title: "How to Balance Equations", channel: "CrashCourse", id: "UL1jmJaUkaQ", duration: "11:38" }
    ],
    microLessons: [
      { id: "u15a", title: "Reading equations", type: "read" },
      { id: "u15b", title: "Coefficients vs subscripts", type: "read" },
      { id: "u15c", title: "Balancing step by step", type: "practice" },
      { id: "u15d", title: "Balancing equations quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 16, part: 2,
    title: "The Mole",
    short: "The Mole",
    icon: "fa-weight-scale",
    color: "#10b981",
    level: "intermediate",
    summary: `One mole is 6.02 × 10²³ particles (Avogadro's number). It lets us count atoms by weighing them. Moles = mass ÷ molar mass (n = m ÷ M). One mole of any gas takes about 24.8 litres at room temperature and pressure.`,
    babyExplanation: `A mole is a way to count atoms. One mole is a huge number: 602 billion trillion particles. We use moles to measure chemicals.`,
    keyIdeas: [
      "1 mole = 6.02 × 10²³ particles.",
      "n = m ÷ M (moles = mass ÷ molar mass).",
      "Molar mass is in g/mol.",
      "1 mole of gas ≈ 24.8 L at room conditions.",
      "Moles connect the tiny world to the measurable world."
    ],
    watchOuts: [
      "Molar mass of O₂ is 32, not 16 (diatomic).",
      "Always use grams for mass in n = m ÷ M."
    ],
    formulas: [
      { label: "Moles", eq: "n = m ÷ M" },
      { label: "Avogadro's number", eq: "6.02 × 10²³" }
    ],
    videos: [
      { title: "The Mole", channel: "CrashCourse", id: "UL1jmJaUkaQ", duration: "11:38" },
      { title: "Mole Calculations", channel: "Khan Academy", id: "mP8M3z4X1cY", duration: "9:18" }
    ],
    microLessons: [
      { id: "u16a", title: "What is a mole?", type: "read" },
      { id: "u16b", title: "n = m ÷ M", type: "practice" },
      { id: "u16c", title: "Molar mass", type: "read" },
      { id: "u16d", title: "Mole quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 17, part: 2,
    title: "Molarity and Concentration",
    short: "Concentration",
    icon: "fa-flask",
    color: "#10b981",
    level: "intermediate",
    summary: `Concentration (molarity) = moles ÷ volume in litres (c = n ÷ V). Always convert mL to L. Dilution: c₁V₁ = c₂V₂. A 1 mol/L solution has 1 mole of solute in 1 litre of solution.`,
    babyExplanation: `Concentration is how much stuff is dissolved in a liquid. c = n ÷ V. Always use litres, not millilitres.`,
    keyIdeas: [
      "c = n ÷ V with V in litres.",
      "25.0 mL = 0.0250 L.",
      "Dilution: c₁V₁ = c₂V₂.",
      "More solute or less solvent = higher concentration.",
      "mL must be converted to L."
    ],
    watchOuts: [
      "Convert mL to L before calculating.",
      "c₁V₁ = c₂V₂ only works for dilution."
    ],
    formulas: [
      { label: "Molarity", eq: "c = n ÷ V" },
      { label: "Dilution", eq: "c₁V₁ = c₂V₂" }
    ],
    videos: [
      { title: "Molarity", channel: "Organic Chemistry Tutor", id: "R5B3vM8N2zQ", duration: "15:40" },
      { title: "Dilution Calculations", channel: "Tyler DeWitt", id: "v4gQ7B1KZ5M", duration: "16:00" }
    ],
    microLessons: [
      { id: "u17a", title: "What is molarity?", type: "read" },
      { id: "u17b", title: "c = n ÷ V practice", type: "practice" },
      { id: "u17c", title: "Dilution", type: "read" },
      { id: "u17d", title: "Concentration quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 18, part: 2,
    title: "Acids and Bases",
    short: "Acids & Bases",
    icon: "fa-flask",
    color: "#10b981",
    level: "intermediate",
    summary: `Acids donate H⁺ ions; bases accept them (Brønsted–Lowry). Strong acids fully ionize; weak acids partly. pH = −log[H⁺]. pH 0–6 is acidic, 7 is neutral, 8–14 is basic. Kw = 1.0 × 10⁻¹⁴.`,
    babyExplanation: `Acids taste sour and can be strong or weak. Bases feel slippery. pH tells us how acidic or basic something is. pH 7 is neutral.`,
    keyIdeas: [
      "Acids donate H⁺; bases accept H⁺.",
      "Strong = fully ionized; weak = partly ionized.",
      "pH = −log[H⁺].",
      "pH 0–6 acidic, 7 neutral, 8–14 basic.",
      "Each pH unit is ten times stronger."
    ],
    watchOuts: [
      "Concentrated does not mean strong.",
      "pH is a logarithmic scale."
    ],
    formulas: [
      { label: "pH", eq: "pH = −log[H⁺]" },
      { label: "Kw", eq: "[H⁺][OH⁻] = 1.0×10⁻¹⁴" }
    ],
    videos: [
      { title: "Acids and Bases", channel: "CrashCourse", id: "wfB4yY45ZyM", duration: "10:43" },
      { title: "pH Calculations", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "10:20" }
    ],
    microLessons: [
      { id: "u18a", title: "Acids and bases", type: "read" },
      { id: "u18b", title: "Strong vs weak", type: "read" },
      { id: "u18c", title: "pH scale", type: "read" },
      { id: "u18d", title: "Acids and bases quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 19, part: 2,
    title: "Neutralisation",
    short: "Neutralisation",
    icon: "fa-flask",
    color: "#10b981",
    level: "intermediate",
    summary: `Acid + base → salt + water. H⁺ + OH⁻ → H₂O. Titration uses a known concentration to find an unknown one. Indicators change colour at the endpoint.`,
    babyExplanation: `When an acid and a base mix, they make salt and water. This is called neutralisation. Titration helps us find out how much acid or base is in something.`,
    keyIdeas: [
      "Acid + base → salt + water.",
      "H⁺ + OH⁻ → H₂O.",
      "Titration finds unknown concentration.",
      "Indicators change colour.",
      "Endpoint is when the colour changes."
    ],
    watchOuts: [
      "Not all neutralisations are 1:1.",
      "Use a pipette, not a measuring cylinder."
    ],
    formulas: [
      { label: "Neutralisation", eq: "H⁺ + OH⁻ → H₂O" }
    ],
    videos: [
      { title: "Neutralisation", channel: "CrashCourse", id: "wfB4yY45ZyM", duration: "10:43" },
      { title: "Titration Basics", channel: "Tyler DeWitt", id: "v4gQ7B1KZ5M", duration: "16:00" }
    ],
    microLessons: [
      { id: "u19a", title: "Acid + base reaction", type: "read" },
      { id: "u19b", title: "Titration", type: "read" },
      { id: "u19c", title: "Indicators", type: "read" },
      { id: "u19d", title: "Neutralisation quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 20, part: 2,
    title: "Redox Reactions",
    short: "Redox",
    icon: "fa-bolt",
    color: "#10b981",
    level: "intermediate",
    summary: `Redox = reduction + oxidation. Oxidation is losing electrons; reduction is gaining electrons (OIL RIG). The substance that loses electrons is oxidised and is the reducing agent.`,
    babyExplanation: `Redox is when electrons move from one thing to another. Losing electrons is oxidation. Gaining electrons is reduction.`,
    keyIdeas: [
      "OIL RIG: Oxidation Is Loss, Reduction Is Gain.",
      "Oxidation = lose electrons.",
      "Reduction = gain electrons.",
      "Reducing agent is oxidised.",
      "Oxidising agent is reduced."
    ],
    watchOuts: [
      "Oxidation and reduction always happen together.",
      "The oxidising agent gets reduced."
    ],
    formulas: [],
    videos: [
      { title: "Redox Reactions", channel: "Organic Chemistry Tutor", id: "lQ5q1vX8Q9w", duration: "18:45" },
      { title: "Oxidation Numbers", channel: "Khan Academy", id: "z8X5vB2jN4M", duration: "9:20" }
    ],
    microLessons: [
      { id: "u20a", title: "What is redox?", type: "read" },
      { id: "u20b", title: "OIL RIG", type: "read" },
      { id: "u20c", title: "Oxidising and reducing agents", type: "read" },
      { id: "u20d", title: "Redox quiz", type: "quiz", questions: 5 }
    ]
  },
  // ================= PART 3: OLYMPIAD EXTENSION =================
  {
    id: 21, part: 3,
    title: "Rates of Reaction",
    short: "Rates",
    icon: "fa-clock",
    color: "#f59e0b",
    level: "advanced",
    summary: `Rate = change ÷ time. Collision theory: particles must collide with enough energy (≥ activation energy) and correct orientation. Higher concentration, temperature, or surface area = faster rate. Catalysts lower activation energy.`,
    babyExplanation: `Reaction rate is how fast a reaction happens. Particles must bump into each other with enough energy. Heat makes reactions faster.`,
    keyIdeas: [
      "Rate = change ÷ time.",
      "Collision theory: collide + enough energy + correct orientation.",
      "Higher temperature = faster rate.",
      "Catalyst lowers activation energy.",
      "Catalyst is not used up."
    ],
    watchOuts: [
      "Catalyst does not change equilibrium.",
      "Concentration affects frequency, not energy."
    ],
    formulas: [
      { label: "Rate", eq: "rate = change ÷ time" }
    ],
    videos: [
      { title: "Reaction Rates", channel: "CrashCourse", id: "kNlQ4P8Y1ZM", duration: "10:25" },
      { title: "Collision Theory", channel: "Khan Academy", id: "nV1kP4R7m2L", duration: "8:50" }
    ],
    microLessons: [
      { id: "u21a", title: "What is reaction rate?", type: "read" },
      { id: "u21b", title: "Collision theory", type: "read" },
      { id: "u21c", title: "Factors affecting rate", type: "read" },
      { id: "u21d", title: "Catalysts", type: "read" },
      { id: "u21e", title: "Rates quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 22, part: 3,
    title: "Chemical Equilibrium",
    short: "Equilibrium",
    icon: "fa-balance-scale",
    color: "#f59e0b",
    level: "advanced",
    summary: `Dynamic equilibrium: forward rate = reverse rate. Concentrations stay constant but are usually unequal. Le Châtelier's principle: the system shifts to oppose changes. Closed system required.`,
    babyExplanation: `Equilibrium is when a reaction goes forward and backward at the same speed. The amounts stop changing.`,
    keyIdeas: [
      "Forward rate = reverse rate.",
      "Concentrations are constant but usually unequal.",
      "Le Châtelier: system shifts to oppose change.",
      "Closed system needed.",
      "Catalyst speeds up reaching equilibrium."
    ],
    watchOuts: [
      "Concentrations are not equal at equilibrium.",
      "Catalyst does not shift equilibrium."
    ],
    formulas: [],
    videos: [
      { title: "Equilibrium", channel: "CrashCourse", id: "k4F4q8J0y0w", duration: "9:42" },
      { title: "Le Châtelier's Principle", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "11:05" }
    ],
    microLessons: [
      { id: "u22a", title: "What is equilibrium?", type: "read" },
      { id: "u22b", title: "Dynamic equilibrium", type: "read" },
      { id: "u22c", title: "Le Châtelier's principle", type: "read" },
      { id: "u22d", title: "Equilibrium quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 23, part: 3,
    title: "Thermochemistry",
    short: "Energy Changes",
    icon: "fa-fire",
    color: "#f59e0b",
    level: "advanced",
    summary: `ΔH = H(products) − H(reactants). Negative = exothermic (releases heat). Positive = endothermic (absorbs heat). q = mcΔT. Hess's law: energy change is route-independent.`,
    babyExplanation: `Thermochemistry is about heat in reactions. Exothermic gives off heat. Endothermic takes in heat.`,
    keyIdeas: [
      "ΔH < 0 = exothermic.",
      "ΔH > 0 = endothermic.",
      "q = mcΔT.",
      "Hess's law: route-independent.",
      "Bonds breaking absorbs energy."
    ],
    watchOuts: [
      "Convert ΔS from J to kJ before ΔG.",
      "Heat loss makes |ΔH| too small."
    ],
    formulas: [
      { label: "Enthalpy change", eq: "ΔH = H(products) − H(reactants)" },
      { label: "Heat energy", eq: "q = mcΔT" }
    ],
    videos: [
      { title: "Thermochemistry", channel: "CrashCourse", id: "PV6p8B5t1JY", duration: "11:30" },
      { title: "Enthalpy", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "10:50" }
    ],
    microLessons: [
      { id: "u23a", title: "Exothermic and endothermic", type: "read" },
      { id: "u23b", title: "q = mcΔT", type: "practice" },
      { id: "u23c", title: "Hess's law", type: "read" },
      { id: "u23d", title: "Thermochemistry quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 24, part: 3,
    title: "Entropy and Gibbs Free Energy",
    short: "Entropy & ΔG",
    icon: "fa-chart-line",
    color: "#f59e0b",
    level: "advanced",
    summary: `Entropy (S) is disorder. ΔS > 0 means more disorder. ΔG = ΔH − TΔS. If ΔG < 0, the reaction is spontaneous. Spontaneous does not mean fast.`,
    babyExplanation: `Entropy is disorder. ΔG tells us if a reaction will happen by itself. Negative ΔG means it happens spontaneously.`,
    keyIdeas: [
      "Entropy = disorder.",
      "ΔG = ΔH − TΔS.",
      "ΔG < 0 = spontaneous.",
      "Spontaneous does not mean fast.",
      "Temperature is in kelvin."
    ],
    watchOuts: [
      "Spontaneous may be very slow.",
      "Convert J to kJ for ΔS."
    ],
    formulas: [
      { label: "Gibbs free energy", eq: "ΔG = ΔH − TΔS" }
    ],
    videos: [
      { title: "Gibbs Free Energy", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "10:50" },
      { title: "Entropy", channel: "CrashCourse", id: "kNlQ4P8Y1ZM", duration: "10:05" }
    ],
    microLessons: [
      { id: "u24a", title: "What is entropy?", type: "read" },
      { id: "u24b", title: "ΔG = ΔH − TΔS", type: "read" },
      { id: "u24c", title: "Spontaneous reactions", type: "read" },
      { id: "u24d", title: "Entropy quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 25, part: 3,
    title: "Electrochemistry",
    short: "Electrochemistry",
    icon: "fa-bolt",
    color: "#f59e0b",
    level: "advanced",
    summary: `Galvanic cells make electricity from spontaneous reactions. Anode = oxidation (−), cathode = reduction (+). E°cell = E°cathode − E°anode. Nernst equation: E = E° − (0.0592/n) log Q.`,
    babyExplanation: `Electrochemistry is about electricity and chemical reactions. Batteries use chemical reactions to make electricity.`,
    keyIdeas: [
      "Galvanic cell: spontaneous reaction makes electricity.",
      "Anode = oxidation (−), cathode = reduction (+).",
      "E°cell = E°cathode − E°anode.",
      "Nernst equation for non-standard conditions.",
      "Electrolytic cell: forced by electricity."
    ],
    watchOuts: [
      "Electrolytic anode is positive (opposite of galvanic).",
      "Never multiply E° by n."
    ],
    formulas: [
      { label: "Cell potential", eq: "E°cell = E°cathode − E°anode" },
      { label: "Nernst equation", eq: "E = E° − (0.0592/n) log Q" }
    ],
    videos: [
      { title: "Electrochemistry", channel: "Organic Chemistry Tutor", id: "YfG9e7Y7Z3w", duration: "25:30" },
      { title: "Cell Potential", channel: "Khan Academy", id: "z8X5vB2jN4M", duration: "12:40" }
    ],
    microLessons: [
      { id: "u25a", title: "Galvanic cells", type: "read" },
      { id: "u25b", title: "Anode and cathode", type: "read" },
      { id: "u25c", title: "E°cell", type: "read" },
      { id: "u25d", title: "Electrochemistry quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 26, part: 3,
    title: "Organic Chemistry Basics",
    short: "Organic Intro",
    icon: "fa-leaf",
    color: "#f59e0b",
    level: "advanced",
    summary: `Organic chemistry is the study of carbon compounds. Carbon forms 4 bonds and chains. Homologous series: same functional group, differ by CH₂. Alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alcohols CₙH₂ₙ₊₁OH.`,
    babyExplanation: `Organic chemistry is about carbon compounds. Carbon can make long chains and rings.`,
    keyIdeas: [
      "Carbon forms 4 bonds.",
      "Homologous series differ by CH₂.",
      "Alkanes: CₙH₂ₙ₊₂.",
      "Alkenes: CₙH₂ₙ.",
      "Alcohols: CₙH₂ₙ₊₁OH."
    ],
    watchOuts: [
      "Carbon always forms 4 bonds.",
      "Functional group determines properties."
    ],
    formulas: [
      { label: "Alkane", eq: "CₙH₂ₙ₊₂" },
      { label: "Alkene", eq: "CₙH₂ₙ" },
      { label: "Alcohol", eq: "CₙH₂ₙ₊₁OH" }
    ],
    videos: [
      { title: "Organic Chemistry Basics", channel: "Organic Chemistry Tutor", id: "Zd8Cmt-z_Y8", duration: "42:10" },
      { title: "Hydrocarbons", channel: "CrashCourse", id: "kNlQ4P8Y1ZM", duration: "10:15" }
    ],
    microLessons: [
      { id: "u26a", title: "What is organic chemistry?", type: "read" },
      { id: "u26b", title: "Carbon bonding", type: "read" },
      { id: "u26c", title: "Alkanes and alkenes", type: "read" },
      { id: "u26d", title: "Organic quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 27, part: 3,
    title: "Organic Reactions",
    short: "Organic Reactions",
    icon: "fa-dna",
    color: "#f59e0b",
    level: "advanced",
    summary: `SN1 vs SN2: SN2 is one step with backside attack (inversion), rate = k[RX][Nu]. SN1 is two steps via carbocation (racemisation), rate = k[RX]. Markovnikov addition: H adds to carbon with more H.`,
    babyExplanation: `Organic reactions change carbon compounds. Some happen in one step, some in two.`,
    keyIdeas: [
      "SN2: one step, backside attack, inversion.",
      "SN1: carbocation, racemisation.",
      "Rate = k[RX][Nu] for SN2; k[RX] for SN1.",
      "Markovnikov: H adds to carbon with more H.",
      "Carbocation stability: 3° > 2° > 1°."
    ],
    watchOuts: [
      "SN2 rate depends on both RX and nucleophile.",
      "Backside attack → inversion, not racemisation."
    ],
    formulas: [
      { label: "SN2 rate", eq: "rate = k[RX][Nu]" },
      { label: "SN1 rate", eq: "rate = k[RX]" }
    ],
    videos: [
      { title: "SN1 vs SN2", channel: "Organic Chemistry Tutor", id: "Zd8Cmt-z_Y8", duration: "38:20" },
      { title: "Carbocation Stability", channel: "Khan Academy", id: "z8X5vB2jN4M", duration: "14:15" }
    ],
    microLessons: [
      { id: "u27a", title: "SN2 reactions", type: "read" },
      { id: "u27b", title: "SN1 reactions", type: "read" },
      { id: "u27c", title: "Markovnikov's rule", type: "read" },
      { id: "u27d", title: "Organic reactions quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 28, part: 3,
    title: "Spectroscopy Basics",
    short: "Spectroscopy",
    icon: "fa-microscope",
    color: "#f59e0b",
    level: "advanced",
    summary: `Mass spec: highest m/z = molecular mass. IR: C=O ~1700 cm⁻¹. NMR: signals = environments, integration = H count, n+1 splitting. DBE = (2C + 2 − H) ÷ 2.`,
    babyExplanation: `Spectroscopy helps us figure out what a molecule looks like. Different tools tell us different things about it.`,
    keyIdeas: [
      "DBE = (2C + 2 − H) ÷ 2.",
      "MS: highest m/z = molecular mass.",
      "IR: C=O ~1700 cm⁻¹.",
      "NMR: signals = environments.",
      "n+1 splitting rule."
    ],
    watchOuts: [
      "Check total H against NMR integration.",
      "Ketone vs acid: look for broad O–H."
    ],
    formulas: [
      { label: "DBE", eq: "(2C + 2 − H) ÷ 2" }
    ],
    videos: [
      { title: "Mass Spectrometry", channel: "Organic Chemistry Tutor", id: "R5B3vM8N2zQ", duration: "21:40" },
      { title: "Proton NMR", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "13:25" }
    ],
    microLessons: [
      { id: "u28a", title: "Mass spectrometry", type: "read" },
      { id: "u28b", title: "IR spectroscopy", type: "read" },
      { id: "u28c", title: "NMR basics", type: "read" },
      { id: "u28d", title: "Spectroscopy quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 29, part: 3,
    title: "Advanced Equilibrium",
    short: "Advanced Equilibrium",
    icon: "fa-flask",
    color: "#f59e0b",
    level: "advanced",
    summary: `Kc = [products] ÷ [reactants]. Q < K → forward; Q > K → reverse. Weak acid: Ka, x = √(Ka·c). Buffer: pH = pKa + log([A⁻]/[HA]). Ksp = s² for 1:1 salt.`,
    babyExplanation: `Equilibrium constants tell us how far a reaction goes. Buffers resist pH changes.`,
    keyIdeas: [
      "Kc depends only on temperature.",
      "Q < K shifts right; Q > K shifts left.",
      "Buffer resists pH change.",
      "pH = pKa + log([A⁻]/[HA]).",
      "Ksp = s² for 1:1 salt."
    ],
    watchOuts: [
      "Check 5% rule before approximation.",
      "Kc is not a rate law."
    ],
    formulas: [
      { label: "Kc", eq: "[C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ" },
      { label: "Buffer", eq: "pH = pKa + log([A⁻]/[HA])" }
    ],
    videos: [
      { title: "Advanced Equilibrium", channel: "CrashCourse", id: "k4F4q8J0y0w", duration: "9:15" },
      { title: "Buffers", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "8:20" }
    ],
    microLessons: [
      { id: "u29a", title: "Equilibrium constant Kc", type: "read" },
      { id: "u29b", title: "Reaction quotient Q", type: "read" },
      { id: "u29c", title: "Buffers", type: "read" },
      { id: "u29d", title: "Advanced equilibrium quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 30, part: 3,
    title: "Qualitative Analysis",
    short: "Qualitative Analysis",
    icon: "fa-magnifying-glass",
    color: "#f59e0b",
    level: "advanced",
    summary: `Flame tests identify metals by colour. NaOH precipitates identify metal ions. Gas tests: H₂ pop, O₂ relights splint, CO₂ turns limewater milky, Cl₂ bleaches.`,
    babyExplanation: `Qualitative analysis is about finding out what is in a mystery sample. Different tests give different colours or gases.`,
    keyIdeas: [
      "Flame tests: Na = yellow, K = lilac, Ca = brick red.",
      "NaOH precipitates: Cu = blue, Fe²⁺ = green, Fe³⁺ = red-brown.",
      "CO₂ turns limewater milky.",
      "H₂ gives a pop.",
      "Cl₂ bleaches litmus."
    ],
    watchOuts: [
      "Use HNO₃ before AgNO₃.",
      "Al³⁺ and Zn²⁺ look the same with NaOH."
    ],
    formulas: [],
    videos: [
      { title: "Qualitative Analysis", channel: "Organic Chemistry Tutor", id: "dQw4w9WgXcQ", duration: "17:30" },
      { title: "Flame Tests", channel: "Tyler DeWitt", id: "v4gQ7B1KZ5M", duration: "7:15" }
    ],
    microLessons: [
      { id: "u30a", title: "Flame tests", type: "read" },
      { id: "u30b", title: "NaOH precipitates", type: "read" },
      { id: "u30c", title: "Gas tests", type: "read" },
      { id: "u30d", title: "Qualitative analysis quiz", type: "quiz", questions: 5 }
    ]
  },
  // ================= PART 4: MASTERY & OLYMPIAD =================
  {
    id: 31, part: 4,
    title: "Stoichiometry Mastery",
    short: "Stoichiometry",
    icon: "fa-calculator",
    color: "#6366f1",
    level: "mastery",
    summary: `Mole ratios from balanced equations. Limiting reagent: moles ÷ coefficient. % yield = actual ÷ theoretical × 100. Gas laws: PV = nRT.`,
    babyExplanation: `Stoichiometry is using balanced equations to figure out how much product you can make.`,
    keyIdeas: [
      "Mole ratios come from balanced equations.",
      "Limiting reagent = smallest moles ÷ coefficient.",
      "% yield = actual ÷ theoretical × 100.",
      "PV = nRT for gases.",
      "Always convert units first."
    ],
    watchOuts: [
      "Compare moles ÷ coefficient, not raw masses.",
      "°C must be K for gas laws."
    ],
    formulas: [
      { label: "% yield", eq: "actual ÷ theoretical × 100" },
      { label: "Ideal gas", eq: "PV = nRT" }
    ],
    videos: [
      { title: "Stoichiometry Mastery", channel: "Organic Chemistry Tutor", id: "7Cfq0ilw7ps", duration: "21:36" },
      { title: "Limiting Reagent", channel: "CrashCourse", id: "UL1jmJaUkaQ", duration: "11:38" }
    ],
    microLessons: [
      { id: "u31a", title: "Mole ratios", type: "read" },
      { id: "u31b", title: "Limiting reagent", type: "practice" },
      { id: "u31c", title: "Percentage yield", type: "read" },
      { id: "u31d", title: "Stoichiometry quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 32, part: 4,
    title: "Kinetics and Rate Laws",
    short: "Rate Laws",
    icon: "fa-chart-line",
    color: "#6366f1",
    level: "mastery",
    summary: `Rate law: rate = k[A]ᵐ[B]ⁿ. Orders from experiment, not equation. First order: t½ = 0.693 ÷ k. Arrhenius: k = Ae^(−Ea/RT).`,
    babyExplanation: `Rate laws tell us how concentration affects speed. The order tells us how much.`,
    keyIdeas: [
      "rate = k[A]ᵐ[B]ⁿ.",
      "Orders from experiment.",
      "First order: t½ = 0.693 ÷ k.",
      "Arrhenius: temperature affects k.",
      "Catalyst lowers Ea."
    ],
    watchOuts: [
      "Rate law is not from the equation.",
      "K must be in kelvin."
    ],
    formulas: [
      { label: "Rate law", eq: "rate = k[A]ᵐ[B]ⁿ" },
      { label: "Arrhenius", eq: "k = Ae^(−Ea/RT)" }
    ],
    videos: [
      { title: "Rate Laws", channel: "Organic Chemistry Tutor", id: "R5B3vM8N2zQ", duration: "22:15" },
      { title: "Arrhenius Equation", channel: "Khan Academy", id: "nV1kP4R7m2L", duration: "9:40" }
    ],
    microLessons: [
      { id: "u32a", title: "Rate law basics", type: "read" },
      { id: "u32b", title: "Reaction order", type: "read" },
      { id: "u32c", title: "Arrhenius equation", type: "read" },
      { id: "u32d", title: "Rate laws quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 33, part: 4,
    title: "Acid-Base Equilibrium",
    short: "Acid-Base Equilibrium",
    icon: "fa-flask",
    color: "#6366f1",
    level: "mastery",
    summary: `Ka and Kb for weak acids and bases. Buffer calculations. Henderson-Hasselbalch. Titration curves. Half-equivalence: pH = pKa.`,
    babyExplanation: `Weak acids do not fully break apart. Buffers keep pH steady.`,
    keyIdeas: [
      "Ka = [H⁺][A⁻] ÷ [HA].",
      "Buffer: weak acid + conjugate base.",
      "pH = pKa + log([A⁻]/[HA]).",
      "Half-equivalence: pH = pKa.",
      "Check 5% rule."
    ],
    watchOuts: [
      "Weak acids need equilibrium, not complete reaction.",
      "5% rule for approximation."
    ],
    formulas: [
      { label: "Ka", eq: "[H⁺][A⁻] ÷ [HA]" },
      { label: "Henderson-Hasselbalch", eq: "pH = pKa + log([A⁻]/[HA])" }
    ],
    videos: [
      { title: "Acid-Base Equilibrium", channel: "CrashCourse", id: "k4F4q8J0y0w", duration: "9:15" },
      { title: "Buffer Calculations", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "8:20" }
    ],
    microLessons: [
      { id: "u33a", title: "Weak acid Ka", type: "read" },
      { id: "u33b", title: "Buffers", type: "read" },
      { id: "u33c", title: "Titration curves", type: "read" },
      { id: "u33d", title: "Acid-base equilibrium quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 34, part: 4,
    title: "Solubility and Ksp",
    short: "Solubility",
    icon: "fa-droplet",
    color: "#6366f1",
    level: "mastery",
    summary: `Ksp = [ions] product for saturated solution. For 1:1 salt AB: Ksp = s². Common ion effect lowers solubility. Selective precipitation.`,
    babyExplanation: `Ksp tells us how much of a solid can dissolve. Some salts dissolve more than others.`,
    keyIdeas: [
      "Ksp = product of ion concentrations.",
      "For 1:1 salt: Ksp = s².",
      "Common ion effect lowers solubility.",
      "Precipitation happens when Q > Ksp.",
      "Units matter for Ksp."
    ],
    watchOuts: [
      "Ksp depends on temperature.",
      "Common ion effect is real."
    ],
    formulas: [
      { label: "Ksp (1:1)", eq: "Ksp = s²" }
    ],
    videos: [
      { title: "Solubility Product", channel: "Organic Chemistry Tutor", id: "R5B3vM8N2zQ", duration: "20:10" },
      { title: "Ksp Calculations", channel: "Khan Academy", id: "kP2R7vB9N1Q", duration: "9:40" }
    ],
    microLessons: [
      { id: "u34a", title: "What is Ksp?", type: "read" },
      { id: "u34b", title: "Calculating Ksp", type: "practice" },
      { id: "u34c", title: "Common ion effect", type: "read" },
      { id: "u34d", title: "Solubility quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 35, part: 4,
    title: "Organic Synthesis",
    short: "Organic Synthesis",
    icon: "fa-leaf",
    color: "#6366f1",
    level: "mastery",
    summary: `Multi-step synthesis planning. Functional group interconversion. Retrosynthesis: work backwards from product. Protecting groups.`,
    babyExplanation: `Synthesis is building molecules step by step. You plan backwards from what you want to make.`,
    keyIdeas: [
      "Work backwards from target molecule.",
      "Functional group interconversion.",
      "Protecting groups block unwanted reactions.",
      "Each step needs the right reagents.",
      "Check atom economy."
    ],
    watchOuts: [
      "Order of steps matters.",
      "Protecting groups add steps."
    ],
    formulas: [],
    videos: [
      { title: "Organic Synthesis", channel: "Organic Chemistry Tutor", id: "Zd8Cmt-z_Y8", duration: "38:20" },
      { title: "Retrosynthesis", channel: "CrashCourse", id: "kNlQ4P8Y1ZM", duration: "10:05" }
    ],
    microLessons: [
      { id: "u35a", title: "Synthesis planning", type: "read" },
      { id: "u35b", title: "Retrosynthesis", type: "read" },
      { id: "u35c", title: "Functional group conversion", type: "read" },
      { id: "u35d", title: "Synthesis quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 36, part: 4,
    title: "Structure Determination",
    short: "Structure ID",
    icon: "fa-microscope",
    color: "#6366f1",
    level: "mastery",
    summary: `Combine MS, IR, NMR to identify unknown compounds. DBE counts rings + double bonds. Match all data to one structure.`,
    babyExplanation: `Structure determination is like solving a puzzle. You use different clues to find the molecule.`,
    keyIdeas: [
      "DBE = (2C + 2 − H) ÷ 2.",
      "Use all data: MS, IR, NMR.",
      "Every clue must fit the structure.",
      "Integration tells H count.",
      "Splitting tells neighbours."
    ],
    watchOuts: [
      "All data must agree.",
      "Check molecular formula first."
    ],
    formulas: [
      { label: "DBE", eq: "(2C + 2 − H) ÷ 2" }
    ],
    videos: [
      { title: "Structure Determination", channel: "Organic Chemistry Tutor", id: "R5B3vM8N2zQ", duration: "21:40" },
      { title: "Solving Unknown Structures", channel: "CrashCourse", id: "kNlQ4P8Y1ZM", duration: "10:30" }
    ],
    microLessons: [
      { id: "u36a", title: "Combining MS, IR, NMR", type: "read" },
      { id: "u36b", title: "DBE calculation", type: "practice" },
      { id: "u36c", title: "Solving unknowns", type: "read" },
      { id: "u36d", title: "Structure ID quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 37, part: 4,
    title: "Electrochemistry Applications",
    short: "Electrochem Apps",
    icon: "fa-bolt",
    color: "#6366f1",
    level: "mastery",
    summary: `Batteries, fuel cells, electrolysis. Faraday's laws: Q = It, n(e⁻) = Q ÷ F. Electroplating. Corrosion prevention.`,
    babyExplanation: `Electrochemistry powers batteries and can coat metals. It is used in everyday technology.`,
    keyIdeas: [
      "Q = It (charge = current × time).",
      "n(e⁻) = Q ÷ F.",
      "Batteries: spontaneous redox.",
      "Electrolysis: forced redox.",
      "Electroplating coats metals."
    ],
    watchOuts: [
      "Faraday F = 96,485 C/mol.",
      "Electrolytic cell is forced."
    ],
    formulas: [
      { label: "Faraday's law", eq: "Q = It; n(e⁻) = Q ÷ F" }
    ],
    videos: [
      { title: "Electrochemistry Applications", channel: "Organic Chemistry Tutor", id: "YfG9e7Y7Z3w", duration: "25:30" },
      { title: "Batteries and Electrolysis", channel: "Khan Academy", id: "z8X5vB2jN4M", duration: "12:40" }
    ],
    microLessons: [
      { id: "u37a", title: "Batteries", type: "read" },
      { id: "u37b", title: "Faraday's laws", type: "practice" },
      { id: "u37c", title: "Electroplating", type: "read" },
      { id: "u37d", title: "Electrochem apps quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 38, part: 4,
    title: "Past Exam Practice",
    short: "Past Papers",
    icon: "fa-file-pdf",
    color: "#6366f1",
    level: "mastery",
    summary: `Real NZChO past exam questions from 2014–2025. Timed practice. Mark schemes. Identify weak areas.`,
    babyExplanation: `Past exams help you practise for the real thing. They show what kinds of questions come up.`,
    keyIdeas: [
      "Practise under timed conditions.",
      "Check answers with mark scheme.",
      "Review wrong answers.",
      "Identify weak topics.",
      "Build exam confidence."
    ],
    watchOuts: [
      "Time yourself strictly.",
      "Read questions carefully."
    ],
    formulas: [],
    videos: [
      { title: "NZChO Past Exam Walkthrough", channel: "CrashCourse", id: "UL1jmJaUkaQ", duration: "20:00" },
      { title: "Exam Technique", channel: "Organic Chemistry Tutor", id: "dQw4w9WgXcQ", duration: "15:00" }
    ],
    microLessons: [
      { id: "u38a", title: "2024 exam practice", type: "practice" },
      { id: "u38b", title: "2023 exam practice", type: "practice" },
      { id: "u38c", title: "Review mistakes", type: "read" },
      { id: "u38d", title: "Past papers quiz", type: "quiz", questions: 10 }
    ]
  },
  {
    id: 39, part: 4,
    title: "Problem-Solving Strategies",
    short: "Problem Solving",
    icon: "fa-lightbulb",
    color: "#6366f1",
    level: "mastery",
    summary: `Read whole question first. Identify topic. Write givens with units. Plan before calculating. Sanity-check sign, size, units, sig figs.`,
    babyExplanation: `Good problem solving means reading carefully, planning, and checking your work.`,
    keyIdeas: [
      "Read the whole question first.",
      "Write givens with units.",
      "Plan before calculating.",
      "Sanity-check your answer.",
      "Sign, size, units, sig figs."
    ],
    watchOuts: [
      "Do not round mid-calculation.",
      "Read all parts before starting."
    ],
    formulas: [],
    videos: [
      { title: "Problem-Solving Strategies", channel: "Khan Academy", id: "mP8M3z4X1cY", duration: "12:00" },
      { title: "Olympiad Tips", channel: "CrashCourse", id: "UL1jmJaUkaQ", duration: "20:00" }
    ],
    microLessons: [
      { id: "u39a", title: "Reading questions", type: "read" },
      { id: "u39b", title: "Planning calculations", type: "read" },
      { id: "u39c", title: "Sanity checks", type: "read" },
      { id: "u39d", title: "Problem solving quiz", type: "quiz", questions: 5 }
    ]
  },
  {
    id: 40, part: 4,
    title: "Final Revision",
    short: "Final Revision",
    icon: "fa-trophy",
    color: "#6366f1",
    level: "mastery",
    summary: `Review all units. Practise past papers under timed conditions. Focus on weak topics from error log. Build confidence for the Olympiad.`,
    babyExplanation: `Final revision means going over everything you learned and practising lots.`,
    keyIdeas: [
      "Review all 40 units.",
      "Practise past papers timed.",
      "Use error log to fix mistakes.",
      "Build confidence.",
      "You are ready!"
    ],
    watchOuts: [
      "Do not cram the night before.",
      "Sleep well before the exam."
    ],
    formulas: [],
    videos: [
      { title: "Final Revision", channel: "Organic Chemistry Tutor", id: "dQw4w9WgXcQ", duration: "15:00" },
      { title: "Exam Day Tips", channel: "CrashCourse", id: "UL1jmJaUkaQ", duration: "20:00" }
    ],
    microLessons: [
      { id: "u40a", title: "Review all units", type: "read" },
      { id: "u40b", title: "Timed past paper", type: "practice" },
      { id: "u40c", title: "Error log review", type: "read" },
      { id: "u40d", title: "Final quiz", type: "quiz", questions: 10 }
    ]
  }
];

window.UNIT_MAP = {};
window.UNITS.forEach(u => { window.UNIT_MAP[u.id] = u; });