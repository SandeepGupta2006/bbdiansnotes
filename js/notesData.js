const notesData = [
  // // B.Tech First Year Syllabus

  // Basic Electronics Engineering
  {
    subject: "Basic Electronics Engineering",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "1st",
      "B.Tech CSE-AI": "2nd",
      "B.Tech CSE-CCML": "2nd",
      "B.Tech CSE-AIBC": "1st",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Diodes",
        files: "BEE Module 1.pdf",
      },
      {
        moduleName: "Module 2: Transistors",
        files: "BEE Module 2.pdf",
      },
      {
        moduleName: "Module 3: Operational Amplifiers & Digital Electronics",
        chapters: [
          { name: "Operational Amplifiers", file: "BEE Module 3 Ch 1.pdf" },
          { name: "Digital Electronics", file: "BEE Module 3 Ch 2.pdf" },
        ],
      },
    ],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Basic Electronics Engineering 2026 Even Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Even",
        file: "Basic Electronics Engineering 2024-25 Even Semester.pdf",
      },
      {
        year: "2025-26",
        term: "Odd",
        file: "Basic Electronics Engineering 2025-26 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Even",
        file: "Basic Electronics Engineering 2023-24 Even Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Basic Electronics Engineering 2023-24 Odd Semester.pdf",
      },
    ],
  },

  // Engineering Physics
  {
    subject: "Engineering Physics",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "1st",
      "B.Tech CSE-AI": "2nd",
      "B.Tech CSE-CCML": "2nd",
      "B.Tech CSE-AIBC": "1st",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Wave Optics",
        chapters: [
          { name: "Interference", file: "EP Module 1 Ch 1.pdf" },
          { name: "Diffraction", file: "EP Module 1 Ch 2.pdf" },
          { name: "Polarization", file: "EP Module 1 Ch 3.pdf" },
        ],
      },
      {
        moduleName: "Module 2: Quantum Mechanics & X-ray Diffraction",
        chapters: [
          { name: "Quantum Mechanics", file: "EP Module 2 Ch 1.pdf" },
          { name: "Diffraction of X-rays", file: "EP Module 2 Ch 2.pdf" },
        ],
      },
      {
        moduleName: "Module 3: Electromagnetic Theory & Fibre Optics",
        chapters: [
          { name: "Electromagnetic Theory", file: "EP Module 3 Ch 1.pdf" },
          { name: "Fibre Optics", file: "EP Module 3 Ch 2.pdf" },
        ],
      },
      {
        moduleName: "Module 4: Relativistic Mechanics",
        files: "EP Module 4.pdf",
      },
    ],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Engineering Physics 2026 Even Semester.pdf",
      },
      {
        year: "2025-26",
        term: "Odd",
        file: "Engineering Physics 2025-26 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Odd",
        file: "Engineering Physics 2024-25 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Even",
        file: "Engineering Physics 2024-25 Even Semester.pdf",
      },
      {
        year: "September 2024",
        term: "SCoP",
        file: "Engineering Physics September 2024 SCoP.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Engineering Physics 2023-24 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Even",
        file: "Engineering Physics 2023-24 Even Semester.pdf",
      },
    ],
  },

  // Engineering Mechanics
  {
    subject: "Engineering Mechanics",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "1st",
      "B.Tech CSE-AI": "2nd",
      "B.Tech CSE-CCML": "2nd",
      "B.Tech CSE-AIBC": "1st",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1",
        chapters: [
          {
            name: "Two Dimensional Concurrent Force Systems",
            file: "EM Module 1 Ch 1.pdf",
          },
          {
            name: "Two Dimensional Non-Concurrent Force Systems",
            file: "EM Module 1 Ch 2.pdf",
          },
        ],
      },
      {
        moduleName: "Module 2",
        chapters: [
          { name: "Beams", file: "EM Module 2 Ch 1.pdf" },
          { name: "Friction", file: "EM Module 2 Ch 2.pdf" },
        ],
      },
      {
        moduleName: "Module 3",
        chapters: [
          { name: "Trusses", file: "EM Module 3 Ch 1.pdf" },
          {
            name: "Centroid & Moment of Inertia",
            file: "EM Module 3 Ch 2.pdf",
          },
        ],
      },
      {
        moduleName: "Module 4",
        chapters: [
          { name: "Kinematics & Kinetics", file: "EM Module 4 Ch 1.pdf" },
          { name: "Simple Stress & Strain", file: "EM Module 4 Ch 2.pdf" },
        ],
      },
    ],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Engineering Mechanics 2026 Even Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Even",
        file: "Engineering Mechanics 2024-25 Even Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Even",
        file: "Engineering Mechanics 2023-24 Even Semester.pdf",
      },
    ],
  },

  // Programming Concepts with Python
  {
    subject: "Programming Concepts with Python",
    branch: ["B.Tech CSE", "B.Tech CSE-AI"],
    semester: {
      "B.Tech CSE": "2nd",
      "B.Tech CSE-AI": "2nd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Introduction & Conditional Statements",
        files: "PCP Module 1.pdf",
      },
      {
        moduleName: "Module 2: Loop, Function & Strings",
        files: "PCP Module 2.pdf",
      },
      {
        moduleName: "Module 3: Sieve of Eratosthenes & File I/O",
        files: "PCP Module 3.pdf",
      },
    ],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Programming Concepts with Python 2026 Even Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Even",
        file: "Programming Concepts with Python 2024-25 Even Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Even",
        file: "Programming Concepts with Python 2023-24 Even Semester.pdf",
      },
    ],
  },

  // Differential Equations & Fourier Analysis
  {
    subject: "Differential Equations & Fourier Analysis",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "2nd",
      "B.Tech CSE-AI": "2nd",
      "B.Tech CSE-CCML": "2nd",
      "B.Tech CSE-AIBC": "2nd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Differential Equations",
        chapters: [
          { name: "Differential Equations", file: "DEFA Module 1 Ch 1.pdf" },
          {
            name: "Complementary Function & Particular Integral",
            file: "DEFA Module 1 Ch 2.pdf",
          },
          {
            name: "Homogeneous Linear Differential Equations",
            file: "DEFA Module 1 Ch 3.pdf",
          },
          {
            name: "Method of Variation of Parameters",
            file: "DEFA Module 1 Ch 4.pdf",
          },
          {
            name: "Ordinary Simultaneous Differential Equation",
            file: "DEFA Module 1 Ch 5.pdf",
          },
          {
            name: "Changing the Independent & Dependent Variable Method",
            file: "DEFA Module 1 Ch 6.pdf",
          },
        ],
      },
      {
        moduleName: "Module 2: Series Solution & Special Functions",
        chapters: [
          {
            name: "Series Solution of 2nd Order Differential Equations",
            file: "DEFA Module 2 Ch 1.pdf",
          },
          {
            name: "Bessel's Equation & Functions",
            file: "DEFA Module 2 Ch 2.pdf",
          },
          {
            name: "Legendre's Equation & Polynomials",
            file: "DEFA Module 2 Ch 3.pdf",
          },
        ],
      },
      {
        moduleName: "Module 3: Fourier Series",
        chapters: [
          { name: "Fourier Series", file: "DEFA Module 3 Ch 1.pdf" },
          { name: "Discontinuous Functions", file: "DEFA Module 3 Ch 2.pdf" },
          { name: "Half-Range Fourier Series", file: "DEFA Module 3 Ch 3.pdf" },
          { name: "Change of Interval", file: "DEFA Module 3 Ch 4.pdf" },
        ],
      },
      {
        moduleName:
          "Module 4: Partial Differential Equations & Its Applications",
        chapters: [
          {
            name: "Partial Differential Equations",
            file: "DEFA Module 4 Ch 1.pdf",
          },
          {
            name: "Method of Separation of Variables",
            file: "DEFA Module 4 Ch 2.pdf",
          },
          { name: "Wave Equation", file: "DEFA Module 4 Ch 3.pdf" },
          { name: "Heat/Laplace Equation", file: "DEFA Module 4 Ch 4.pdf" },
        ],
      },
    ],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Differential Equations & Fourier Analysis 2026 Even Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Even",
        file: "Differential Equations & Fourier Analysis 2024-25 Even Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Even",
        file: "Differential Equations & Fourier Analysis 2023-24 Even Semester.pdf",
      },
      {
        year: "2022-23",
        term: "Even",
        file: "Differential Equations & Fourier Analysis 2022-23 Even Semester.pdf",
      },
      {
        year: "2021-22",
        term: "Even",
        file: "Differential Equations & Fourier Analysis 2021-22 Even Semester.pdf",
      },
    ],
  },

  // Environment & Ecological Sustainability
  {
    subject: "Environment & Ecological Sustainability",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "1st",
      "B.Tech CSE-AI": "2nd",
      "B.Tech CSE-CCML": "2nd",
      "B.Tech CSE-AIBC": "1st",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Environment & Ecology",
        chapters: [
          { name: "Environment & Ecology", file: "EES Module 1 Ch 1.pdf" },
          {
            name: "Human Impact on Environment",
            file: "EES Module 1 Ch 2.pdf",
          },
          {
            name: "Environmental Impact Assessment (EIA)",
            file: "EES Module 1 Ch 3.pdf",
          },
        ],
      },
      {
        moduleName: "Module 2: Natural Resource & Its Sustainable Uses",
        chapters: [
          { name: "Natural Resources", file: "EES Module 2 Ch 1.pdf" },
          { name: "Energy", file: "EES Module 2 Ch 2.pdf" },
        ],
      },
      {
        moduleName: "Module 3: Environmental Pollution & Protection",
        chapters: [
          { name: "Environmental Pollution", file: "EES Module 3 Ch 1.pdf" },
          {
            name: "Current Environmental Issues",
            file: "EES Module 3 Ch 2.pdf",
          },
          { name: "Environmental Protection", file: "EES Module 3 Ch 3.pdf" },
        ],
      },
    ],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Environment & Ecological Sustainability 2026 Even Semester.pdf",
      },
      {
        year: "2025-26",
        term: "Odd",
        file: "Environment & Ecological Sustainability 2025-26 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Even",
        file: "Environment & Ecological Sustainability 2024-25 Even Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Odd",
        file: "Environment & Ecological Sustainability 2024-25 Odd Semester.pdf",
      },
    ],
  },

  // Computer Concepts & Programming in C
  {
    subject: "Computer Concepts & Programming in C",
    branch: ["B.Tech CSE", "B.Tech CSE-AI"],
    semester: {
      "B.Tech CSE": "1st",
      "B.Tech CSE-AI": "1st",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Full Module",
        files: "Computer Concepts & Programming in C.pdf",
      },
    ],
    pyqs: [
      {
        year: "2025-26",
        term: "Odd",
        file: "Computer Concepts & Programming in C 2025-26 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Computer Concepts & Programming in C 2023-24 Odd Semester.pdf",
      },
    ],
  },

  // Matrices & Calculus
  {
    subject: "Matrices & Calculus",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "1st",
      "B.Tech CSE-AI": "1st",
      "B.Tech CSE-CCML": "1st",
      "B.Tech CSE-AIBC": "1st",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Matrices",
        files: "",
      },
      {
        moduleName: "Module 2: Differential Calculus",
        files: "",
      },
      {
        moduleName: "Module 3: Multiple Integrals",
        files: "",
      },
      {
        moduleName: "Module 4: Vector Calculus",
        files: "",
      },
    ],
    pyqs: [
      {
        year: "2025-26",
        term: "SCoP",
        file: "Matrices & Calculus 2025-26 SCoP.pdf",
      },
      {
        year: "2025-26",
        term: "Odd",
        file: "Matrices & Calculus 2025-26 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Matrices & Calculus 2023-24 Odd Semester.pdf",
      },
      {
        year: "2022-23",
        term: "Odd",
        file: "Matrices & Calculus 2022-23 Odd Semester.pdf",
      },
      {
        year: "2019-20",
        term: "Odd",
        file: "Matrices & Calculus 2019-20 Odd Semester.pdf",
      },
      {
        year: "2018-19",
        term: "Odd",
        file: "Matrices & Calculus 2018-19 Odd Semester.pdf",
      },
    ],
  },

  // Engineering Chemistry
  {
    subject: "Engineering Chemistry",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "2nd",
      "B.Tech CSE-AI": "1st",
      "B.Tech CSE-CCML": "1st",
      "B.Tech CSE-AIBC": "2nd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1",
        chapters: [
          {
            name: "Atomic Structure & Chemical Bonding",
            file: "EC Module 1 Ch 1.pdf",
          },
          { name: "Reactions Kinetics", file: "EC Module 1 Ch 2.pdf" },
          { name: "Electrochemistry", file: "EC Module 1 Ch 3.pdf" },
          { name: "Allotropes of Carbon", file: "EC Module 1 Ch 4.pdf" },
          { name: "Nanomaterials", file: "EC Module 1 Ch 5.pdf" },
          { name: "Solid State", file: "EC Module 1 Ch 6.pdf" },
          { name: "Liquid Crystals", file: "EC Module 1 Ch 7.pdf" },
        ],
      },
      {
        moduleName: "Module 2",
        chapters: [
          { name: "Stereochemistry", file: "EC Module 2 Ch 1.pdf" },
          { name: "Green Chemistry", file: "EC Module 2 Ch 2.pdf" },
        ],
      },
      {
        moduleName: "Module 3",
        chapters: [
          { name: "Principles of Polymer Chemistry", file: "EC Module 3.pdf" },
        ],
      },
      {
        moduleName: "Module 4",
        chapters: [
          { name: "Analytical Techniques", file: "EC Module 4 Ch 1.pdf" },
          { name: "Water Technology", file: "EC Module 4 Ch 2.pdf" },
          {
            name: "BIS (Bureau of Indian Standards)",
            file: "EC Module 4 Ch 3.pdf",
          },
          { name: "Biofuels", file: "EC Module 4 Ch 4.pdf" },
        ],
      },
    ],
    pyqs: [
      {
        year: "2025-26",
        term: "Odd",
        file: "Engineering Chemistry 2025-26 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Engineering Chemistry 2023-24 Odd Semester.pdf",
      },
    ],
  },

  // Basic Electrical Engineering
  {
    subject: "Basic Electrical Engineering",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "2nd",
      "B.Tech CSE-AI": "1st",
      "B.Tech CSE-CCML": "1st",
      "B.Tech CSE-AIBC": "2nd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Electric Circuit & Basic Theorems",
        files: "BEE Module 1.pdf",
      },
      {
        moduleName: "Module 2: A.C. Circuits",
        files: "BEE Module 2.pdf",
      },
      {
        moduleName:
          "Module 3: Measuring Instruments , Electromagnetic and Transformer",
        files: "BEE Module 3.pdf",
      },
      {
        moduleName: "Module 4: Electrical Machines",
        files: "BEE Module 4.pdf",
      },
    ],
    pyqs: [
      {
        year: "2025-26",
        term: "Odd",
        file: "Basics Electrical Engineering 2025-26 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Even",
        file: "Basics Electrical Engineering 2024-25 Even Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Basics Electrical Engineering 2023-24 Odd Semester.pdf",
      },
    ],
  },

  // Communicative English
  {
    subject: "Communicative English",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "2nd",
      "B.Tech CSE-AI": "1st",
      "B.Tech CSE-CCML": "1st",
      "B.Tech CSE-AIBC": "2nd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Fundamentals of Communication",
        files: "CE Module 1.pdf",
      },
      {
        moduleName: "Module 2: Vocabulary & Composition",
        files: "CE Module 2.pdf",
      },
      {
        moduleName: "Module 3: Elements of Writing & Oral Communication",
        files: "CE Module 3.pdf",
      },
    ],
    pyqs: [
      {
        year: "2025-26",
        term: "Odd",
        file: "Communicative English 2025-26 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Communicative English 2023-24 Odd Semester.pdf",
      },
    ],
  },

  // Basics of Artificial Intelligence
  {
    subject: "Basics of Artificial Intelligence",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "2nd",
      "B.Tech CSE-AI": "1st",
      "B.Tech CSE-CCML": "1st",
      "B.Tech CSE-AIBC": "2nd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Introduction to Artificial Intelligence",
        files: "BAI Module 1.pdf",
      },
      {
        moduleName: "Module 2: AI Terminologies & Basic Concepts",
        files: "BAI Module 2.pdf",
      },
      {
        moduleName:
          "Module 3: Applications & Future of Artificial Intelligence",
        files: "BAI Module 3.pdf",
      },
    ],
    pyqs: [
      {
        year: "2025-26",
        term: "Odd",
        file: "Basics of Artificial Intelligence 2025-26 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Basics of Artificial Intelligence 2023-24 Odd Semester.pdf",
      },
    ],
  },

  // // B.Tech Second Year Syllabus

  // Artificial Intelligence in Mechanical Engineering Systems
  {
    subject: "Artificial Intelligence in Mechanical Engineering Systems",
    branch: ["B.Tech CSE-AI"],
    semester: {
      "B.Tech CSE-AI": "3rd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1",
        files: "AIMES Module 1.pdf",
      },
      {
        moduleName: "Module 2",
        chapters: [
          {
            name: "Handwritten Notes",
            file: "AIMES Module 2 handwritten.pdf",
          },
          {
            name: "Digital Handwritten Notes",
            file: "AIMES Module 2 digihandwritten.pdf",
          },
        ],
      },
      {
        moduleName: "Module 3",
        files: "AIMES Module 3.pdf",
      },
      {
        moduleName: "Module 4",
        files: "",
      },
    ],
    pyqs: [
      {
        year: "2026-27",
        term: "Odd",
        file: "Artificial Intelligence in Mechanical Engineering Systems 2026-27 Odd Semester.pdf",
      },
      {
        year: "2025-26",
        term: "Odd",
        file: "Artificial Intelligence in Mechanical Engineering Systems 2025-26 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Odd",
        file: "Artificial Intelligence in Mechanical Engineering Systems 2024-25 Odd Semester.pdf",
      },
      {
        year: "2022-23",
        term: "Odd",
        file: "Artificial Intelligence in Mechanical Engineering Systems 2022-23 Odd Semester.pdf",
      },
    ],
  },

  // Complex Analysis and Integral Transforms
  {
    subject: "Complex Analysis and Integral Transforms",
    branch: ["All"],
    semester: {
      "B.Tech CSE": "3rd",
      "B.Tech CSE-AI": "3rd",
      "B.Tech CSE-CCML": "3rd",
      "B.Tech CSE-AIBC": "3rd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Complex Analysis I",
        chapters: [
          {
            name: "Analytic Function & Cauchy-Riemann Equations",
            file: "CAIT Module 1 Ch 1.pdf",
          },
          {
            name: "Harmonic Functions & Conjugate Harmonic Functions",
            file: "CAIT Module 1 Ch 2.pdf",
          },
          {
            name: "Line Integral in Complex Plane",
            file: "CAIT Module 1 Ch 3.pdf",
          },
          {
            name: "Cauchy's Integral Theorem & Formula",
            file: "CAIT Module 1 Ch 4.pdf",
          },
          {
            name: "Key Theorems",
            file: "CAIT Module 1 Ch 5.pdf",
          },
        ],
      },
      {
        moduleName: "Module 2: Complex Analysis II",
        chapters: [
          {
            name: "Taylor's & Laurent's Series",
            file: "CAIT Module 2 Ch 1.pdf",
          },
          {
            name: "Singularities",
            file: "CAIT Module 2 Ch 2.pdf",
          },
          {
            name: "Residue Theory",
            file: "CAIT Module 2 Ch 3.pdf",
          },
          {
            name: "Contour Integration",
            file: "CAIT Module 2 Ch 4.pdf",
          },
        ],
      },
      {
        moduleName: "Module 3: Laplace Transform",
        files: "CAIT Module 3.pdf",
      },
      {
        moduleName: "Module 4: Fourier & Z-Transform",
        chapters: [
          {
            name: "Fourier Transform",
            file: "CAIT Module 4 Ch 1.pdf",
          },
          {
            name: "Z-transform",
            file: "CAIT Module 4 Ch 2.pdf",
          },
        ],
      },
    ],
    pyqs: [
      {
        year: "2026-27",
        term: "Odd",
        file: "Complex Analysis and Integral Transforms 2026-27 Odd Semester.pdf",
      },
      {
        year: "2025-26",
        term: "Odd",
        file: "Complex Analysis and Integral Transforms 2025-26 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Odd",
        file: "Complex Analysis and Integral Transforms 2024-25 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Complex Analysis and Integral Transforms 2023-24 Odd Semester.pdf",
      },
      {
        year: "2022-23",
        term: "Odd",
        file: "Complex Analysis and Integral Transforms 2022-23 Odd Semester.pdf",
      },
    ],
  },

  // Discrete Mathematics
  {
    subject: "Discrete Mathematics",
    branch: [
      "B.Tech CSE",
      "B.Tech CSE-AI",
      "B.Tech CSE-CCML",
      "B.Tech CSE-AIBC",
    ],
    semester: {
      "B.Tech CSE": "3rd",
      "B.Tech CSE-AI": "3rd",
      "B.Tech CSE-CCML": "3rd",
      "B.Tech CSE-AIBC": "3rd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName:
          "Module 1: Set Theory, Relations, Functions & Natural Numbers",
        chapters: [
          {
            name: "Set Theory",
            file: "DM Module 1 Ch 1.pdf",
          },
          {
            name: "Relations",
            file: "DM Module 1 Ch 2.pdf",
          },
          {
            name: "Functions",
            file: "DM Module 1 Ch 3.pdf",
          },
          {
            name: "Mathematical Induction",
            file: "DM Module 1 Ch 4.pdf",
          },
        ],
      },
      {
        moduleName: "Module 2: Groups, Rings, Fields & Lattice",
        chapters: [
          {
            name: "Algebraic Structures & Group Theory",
            file: "DM Module 2 Ch 1.pdf",
          },
          {
            name: "Order of an Element & Cyclic Groups",
            file: "DM Module 2 Ch 2.pdf",
          },
          {
            name: "Subgroups & Cosets",
            file: "DM Module 2 Ch 3.pdf",
          },
          {
            name: "Rings & Fields",
            file: "DM Module 2 Ch 4.pdf",
          },
          {
            name: "Hasse Diagram Lattices",
            file: "DM Module 2 Ch 5.pdf",
          },
        ],
      },
      {
        moduleName:
          "Module 3: Propositional Logic, Recurrence Relation & Combinatorics",
        chapters: [
          { name: "Proposition Logic", file: "DM Module 3 Ch 1.pdf" },
          {
            name: "Proposition Logic Second Notes",
            file: "DM Module 3 Ch 1 Second.pdf",
          },
          { name: "Recurrence Relation & Combinatorics", file: "" },
        ],
      },
    ],
    pyqs: [
      {
        year: "2026-27",
        term: "Odd",
        file: "Discrete Mathematics 2026-27 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Odd",
        file: "Discrete Mathematics 2024-25 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Discrete Mathematics 2023-24 Odd Semester.pdf",
      },
      {
        year: "2022-23",
        term: "Odd",
        file: "Discrete Mathematics 2022-23 Odd Semester.pdf",
      },
    ],
  },

  // Data Structure Using C
  {
    subject: "Data Structure Using C",
    branch: [
      "B.Tech CSE",
      "B.Tech CSE-AI",
      "B.Tech CSE-CCML",
      "B.Tech CSE-AIBC",
    ],
    semester: {
      "B.Tech CSE": "3rd",
      "B.Tech CSE-AI": "3rd",
      "B.Tech CSE-CCML": "4th",
      "B.Tech CSE-AIBC": "4th",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1: Introduction & Arrays",
        chapters: [
          {
            name: "Introduction",
            file: "DSUC Module 1 Ch 1.pdf",
          },
          {
            name: "Arrays",
            file: "DSUC Module 1 Ch 2.pdf",
          },
          {
            name: "Recursions & Tower of Hanoi",
            file: "DSUC Module 1 Ch 3.pdf",
          },
        ],
      },
      {
        moduleName: "Module 2: Stack, Queue & Linked List",
        chapters: [
          {
            name: "Linked List",
            file: "DSUC Module 2 Ch 1.pdf",
          },
          {
            name: "Stack & Its Application (Infix, Postfix & Prefix)",
            file: "DSUC Module 2 Ch 2.pdf",
          },
          {
            name: "Queue",
            file: "DSUC Module 2 Ch 3.pdf",
          },
        ],
      },
      {
        moduleName: "Module 3: Tree, Searching, Sorting & Hashing",
        files: "",
      },
      {
        moduleName: "Module 4: Graphs",
        files: "",
      },
    ],
    pyqs: [
      {
        year: "2026-27",
        term: "Odd",
        file: "Data Structure Using C 2026-27 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Odd",
        file: "Data Structure Using C 2024-25 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Even",
        file: "Data Structure Using C 2023-24 Even Semester.pdf",
      },
    ],
  },

  // Digital Logic Design
  {
    subject: "Digital Logic Design",
    branch: ["B.Tech CSE", "B.Tech CSE-AI"],
    semester: {
      "B.Tech CSE": "3rd",
      "B.Tech CSE-AI": "3rd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1",
        files: "DLD Module 1.pdf",
      },
      {
        moduleName: "Module 2",
        files: "DLD Module 2.pdf",
      },
      {
        moduleName: "Module 3",
        files: "DLD Module 3.pdf",
      },
    ],
    pyqs: [
      {
        year: "2026-27",
        term: "Odd",
        file: "Digital Logic Design 2026-27 Odd Semester.pdf",
      },
      {
        year: "2025-26",
        term: "Odd",
        file: "Digital Logic Design 2025-26 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Odd",
        file: "Digital Logic Design 2024-25 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Digital Logic Design 2023-24 Odd Semester.pdf",
      },
      {
        year: "2022-23",
        term: "Odd",
        file: "Digital Logic Design 2022-23 Odd Semester.pdf",
      },
      {
        year: "2021-22",
        term: "Odd",
        file: "Digital Logic Design 2021-22 Odd Semester.pdf",
      },
      {
        year: "2019-20",
        term: "Odd",
        file: "Digital Logic Design 2019-20 Odd Semester.pdf",
      },
    ],
  },

  // Industrial Sociology
  {
    subject: "Industrial Sociology",
    branch: [
      "B.Tech CSE",
      "B.Tech CSE-AI",
      "B.Tech CSE-CCML",
      "B.Tech CSE-AIBC",
    ],
    semester: {
      "B.Tech CSE": "4th",
      "B.Tech CSE-AI": "3rd",
      "B.Tech CSE-CCML": "4th",
      "B.Tech CSE-AIBC": "3rd",
    },
    type: "Notes",
    available: "yes",
    modules: [
      {
        moduleName: "Module 1",
        files: "IS Module 1.pdf",
      },
      {
        moduleName: "Module 2",
        files: "",
      },
    ],
    pyqs: [
      {
        year: "2026-27",
        term: "Odd",
        file: "Industrial Sociology 2026-27 Odd Semester.pdf",
      },
      {
        year: "2026",
        term: "Even",
        file: "Industrial Sociology 2026 Even Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Odd",
        file: "Industrial Sociology 2024-25 Odd Semester.pdf",
      },
      {
        year: "2024-25",
        term: "Even",
        file: "Industrial Sociology 2024-25 Even Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Odd",
        file: "Industrial Sociology 2023-24 Odd Semester.pdf",
      },
      {
        year: "2023-24",
        term: "Even",
        file: "Industrial Sociology 2023-24 Even Semester.pdf",
      },
    ],
  },

  // Organizational Behavior
  {
    subject: "Organizational Behavior",
    branch: [
      "B.Tech CSE",
      "B.Tech CSE-AI",
      "B.Tech CSE-CCML",
      "B.Tech CSE-AIBC",
    ],
    semester: {
      "B.Tech CSE": "3rd",
      "B.Tech CSE-AI": "4th",
      "B.Tech CSE-CCML": "4th",
      "B.Tech CSE-AIBC": "3rd",
    },
    type: "Notes",
    available: "no",
    modules: [],
    pyqs: [],
  },

  // INDIAN CONSITUTION
  {
    subject: "Indian Constitution",
    branch: [
      "B.Tech CSE",
      "B.Tech CSE-AI",
      "B.Tech CSE-CCML",
      "B.Tech CSE-AIBC",
    ],
    semester: {
      "B.Tech CSE": "3rd",
      "B.Tech CSE-AI": "4th",
      "B.Tech CSE-CCML": "4th",
      "B.Tech CSE-AIBC": "3rd",
    },
    type: "Notes",
    available: "no",
    modules: [],
    pyqs: [],
  },

  // Core and Advance Java
  {
    subject: "Core and Advance Java",
    branch: ["B.Tech CSE"],
    semester: {
      "B.Tech CSE": "3rd",
    },
    type: "Notes",
    available: "no",
    modules: [],
    pyqs: [],
  },

  // Statistical & Numerical Techniques
  {
    subject: "Statistical & Numerical Techniques",
    branch: [
      "B.Tech CSE",
      "B.Tech CSE-AI",
      "B.Tech CSE-CCML",
      "B.Tech CSE-AIBC",
    ],
    semester: {
      "B.Tech CSE": "4th",
      "B.Tech CSE-AI": "4th",
      "B.Tech CSE-CCML": "4th",
      "B.Tech CSE-AIBC": "4th",
    },
    type: "Notes",
    available: "no",
    modules: [],
    pyqs: [],
  },

  // Concepts of Machine Learning With Python
  {
    subject: "Concepts of Machine Learning With Python",
    branch: ["B.Tech CSE-AI"],
    semester: {
      "B.Tech CSE-AI": "4th",
    },
    type: "Notes",
    available: "no",
    modules: [],
    pyqs: [],
  },

  // Database Management Systems
  {
    subject: "Database Management Systems",
    branch: [
      "B.Tech CSE",
      "B.Tech CSE-AI",
      "B.Tech CSE-CCML",
      "B.Tech CSE-AIBC",
    ],
    semester: {
      "B.Tech CSE": "4th",
      "B.Tech CSE-AI": "4th",
      "B.Tech CSE-CCML": "4th",
      "B.Tech CSE-AIBC": "4th",
    },
    type: "Notes",
    available: "yes",
    modules: [],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Database Management Systems 2026 Even Semester.pdf",
      },
    ],
  },

  // Operating Systems
  {
    subject: "Operating Systems",
    branch: [
      "B.Tech CSE",
      "B.Tech CSE-AI",
      "B.Tech CSE-CCML",
      "B.Tech CSE-AIBC",
    ],
    semester: {
      "B.Tech CSE": "4th",
      "B.Tech CSE-AI": "4th",
      "B.Tech CSE-CCML": "3rd",
      "B.Tech CSE-AIBC": "3rd",
    },
    type: "Notes",
    available: "yes",
    modules: [],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Operating Systems 2026 Even Semester.pdf",
      },
    ],
  },

  // Computer Organization and Architecture
  {
    subject: "Computer Organization & Architecture",
    branch: ["B.Tech CSE", "B.Tech CSE-AI"],
    semester: {
      "B.Tech CSE": "4th",
      "B.Tech CSE-AI": "4th",
    },
    type: "Notes",
    available: "yes",
    modules: [],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Computer Organization & Architecture 2026 Even Semester.pdf",
      },
    ],
  },

  // Software Engineering
  {
    subject: "Software Engineering",
    branch: ["B.Tech CSE"],
    semester: {
      "B.Tech CSE": "4th",
    },
    type: "Notes",
    available: "yes",
    modules: [],
    pyqs: [
      {
        year: "2026",
        term: "Even",
        file: "Software Engineering 2026 Even Semester.pdf",
      },
    ],
  },
];

window.notesData = notesData;
