export const profile = {
  name: "Amir Lajevardi",
  portrait: "/amir-home.jpg",
  role: "Computer science student & developer",
  email: "amir.lajevardi84@gmail.com",
  linkedin: "https://www.linkedin.com/in/amirlajevardi/",
  github: "https://github.com/Amirlaj",
  university: "City St George’s, University of London",
  degree: "BSc Computer Science, final year",
  years: "Sep 2024 – May 2027 (expected)",
  academicProgress: "Achieved first-class results in both the first and second years.",
  modules: [
    "Programming and Mathematics for AI",
    "Data Structures and Algorithms",
    "Mathematics for Computing",
    "Theory of Computation",
    "Digital Signal Processing and Audio Programming",
    "Advanced Programming (Concurrency)",
  ],
  interests: ["machine learning", "AI safety"],
  availability: "Open to internships and collaborative projects.",
  location: "London, United Kingdom",
  resume: "/Amir-Lajevardi-CV.pdf",
};

export const now = [
  "I’m writing my final-year dissertation, matching charities to the funders behind them.",
  "I read AI safety papers each week with a research reading group in London.",
  "I’m finishing my BSc in Computer Science at City St George’s, University of London.",
];

export const projects = [
  {
    id: "neural-network",
    type: "Machine learning",
    title: "Neural Network for Forest Cover Classification",
    dates: "Oct – Dec 2026",
    description:
      "A multilayer neural network built from scratch with a team in Python and NumPy, including forward and backward propagation, inverted dropout and two optimisation methods. A planned PyTorch comparison will measure how hyperparameter choices affect performance against a baseline.",
    tags: ["Python", "NumPy", "Neural networks", "PyTorch"],
    repository: "https://github.com/Amirlaj/Neural-Networks-Project",
  },
  {
    id: "key-value",
    type: "Distributed systems",
    title: "Distributed Key–Value Network",
    dates: "Apr – May 2026",
    description:
      "An implementation of the CRN-25 protocol in Java over UDP sockets without external libraries, supporting peer discovery, reads, writes and compare-and-swap. SHA-256 distance calculations and iterative nearest-node lookup locate peers, with multi-hop relaying, transaction matching, timeouts and retries tested across networks of 2, 5 and 10 nodes.",
    tags: ["Java", "UDP sockets", "SHA-256", "Distributed systems"],
    repository: "https://github.com/Amirlaj/Networks-",
  },
  {
    id: "compiler",
    type: "Compiler construction",
    title: "LPL26 Compiler",
    dates: "Mar – Apr 2026",
    description:
      "A Java compiler for LPL26, a language designed by Dr Sebastian Hunt. Recursive-descent parsing turns source code into an abstract syntax tree, then generates assembly for a stack-based machine supporting functions, arrays, records and dynamic memory allocation, with symbol tables for scopes and runtime memory checks.",
    tags: ["Java", "Recursive-descent parsing", "Code generation", "Symbol tables"],
    repository: "https://github.com/Amirlaj/LPL26-Compiler",
  },
  {
    id: "pharmacy",
    type: "Team project",
    title: "InfoPharma Ordering System",
    dates: "Mar – Apr 2026",
    description:
      "UML component and class diagrams to agree interfaces with the other development teams, Spring Boot modules with JWT authentication and role-based access control, and a 12-table MySQL schema for users, merchants, orders, invoices, payments and audit logs. 86 JUnit and Mockito tests verify service behaviour, business rules and exception handling.",
    tags: ["Java", "Spring Boot", "MySQL", "JWT", "JUnit", "Mockito", "UML"],
    repository: "https://github.com/IPOS-system/subsystem-SA",
  },
  {
    id: "crypto",
    type: "iOS development",
    title: "iOS Cryptocurrency Tracker",
    dates: "Mar 2025 – Jun 2026",
    description:
      "A SwiftUI app built with MVVM and Combine, using the CoinGecko API for asynchronous data retrieval, search and sorting. Passed Apple’s TestFlight App Review for external beta testing.",
    tags: ["Swift", "SwiftUI", "MVVM", "Combine", "CoinGecko API", "TestFlight"],
    repository: "https://github.com/Amirlaj/SwiftfulCrypto",
  },
  {
    id: "game",
    type: "Game development",
    title: "2D Java Platform Game",
    dates: "Feb – Apr 2025",
    description:
      "A platform game that uses JBox2D to simulate physics, with event-driven collision listeners that manage interactions between game objects and update the game state.",
    tags: ["Java", "JBox2D", "Event-driven design"],
    repository: "https://github.com/Amirlaj/JBOX2D-engine-game",
  },
];

export const skillGroups = [
  {
    id: "languages",
    title: "Programming languages",
    items: ["Python", "Java", "C++", "JavaScript", "Swift", "SQL"],
  },
  {
    id: "libraries",
    title: "Libraries, frameworks and databases",
    items: ["NumPy", "scikit-learn", "FastAPI", "Spring Boot", "Node.js", "Express", "SwiftUI", "MySQL", "MongoDB"],
  },
  {
    id: "practice",
    title: "Development and testing",
    items: ["Git", "GitHub", "REST APIs", "UML", "JUnit", "Mockito", "Agile development"],
  },
];

export const skills = skillGroups.flatMap((group) => group.items);

export const research = [
  {
    id: "dissertation",
    title: "Who Funds Whom? Matching Charities to Their Funders",
    subtitle: "Final-year dissertation for Charity in a Box, with Antonio Di Stasio as project consultant",
    dates: "Oct 2026 – present",
    description:
      "Designing a Python and FastAPI service that identifies funding statements in charity annual reports, matches funder names to 360Giving identifiers and leaves uncertain matches unresolved. The planned comparison of a rule-based classifier, TF-IDF with logistic regression and DistilBERT uses 365 labelled training examples and 164 independent test inputs, with the client holding the test labels. The evaluation measures precision, recall, F1 score, probability calibration and inference time to assess when a prediction is reliable enough to use.",
  },
  {
    id: "reading-group",
    title: "AI Research Reading Group",
    subtitle: "London, UK",
    dates: "2025 – present",
    description:
      "Discusses research papers weekly with PhD students, focusing on AI safety and applications of AI in medicine. Attended the AE Global Summit 2026, including talks and discussions with academics and representatives from Google DeepMind and NVIDIA.",
  },
  {
    id: "tutoring",
    title: "Private Tutor in Mathematics and Computer Science",
    subtitle: "London, UK",
    dates: "Sep 2024 – Oct 2025",
    description:
      "Tutored GCSE and A-level students in problem-solving and exam preparation.",
  },
];

export const awards = [
  {
    id: "hackathon",
    title: "ETHGlobal Lisbon 2026 · RWA Outlet",
    subtitle: "Lisbon, Portugal",
    dates: "24–26 Jul 2026",
    description:
      "Assembled and led the team that won the Uniswap Foundation’s Best Uniswap API Integration prize for a liquidity platform for tokenised real-world assets. Built REST endpoints for redemption requests, vault positions, trade history and notifications using Node.js, Express and MongoDB.",
  },
];

export const certifications = [
  {
    id: "maths-for-ml",
    title: "Mathematics for Machine Learning",
    issuer: "Imperial College London via Coursera",
    dates: "Dec 2026",
    description: "Linear algebra, multivariate calculus and principal component analysis.",
  },
  {
    id: "ml-foundations",
    title: "Machine Learning Foundations",
    issuer: "Codecademy",
    dates: "Jan 2026",
    description: "",
  },
  {
    id: "swiftui-architecture",
    title: "SwiftUI Advanced Architecture",
    issuer: "Swiftful Thinking",
    dates: "Jan 2026",
    description: "",
  },
];

export const languages = ["English and Farsi (native)", "Mandarin (HSK 2)"];

export const societies = ["DSAI", "Computer Science", "Blockchain", "Debating", "Entrepreneurship", "Optimize"];

// The assistant answers one broad "experience" question from both CV sections.
export const experience = [...research, ...awards];
