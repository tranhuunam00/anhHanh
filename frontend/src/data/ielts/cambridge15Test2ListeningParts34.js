// Cambridge IELTS 15 Test 2 - Listening Parts 3 & 4 (Pages 34–36)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Charles Dickens Display",
    instructions: "Questions 21 and 22: Choose TWO letters, A–E.\nQuestions 23 and 24: Choose TWO letters, A–E.\nQuestions 25–30: What topic do Cathy and Graham choose to illustrate with each novel? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.",
    questionsRange: [21, 30],
    boxTitle: "Topics",
    boxOptions: [
      "A poverty",
      "B education",
      "C Dickens's travels",
      "D entertainment",
      "E crime and the law",
      "F wealth",
      "G medicine",
      "H a woman's life"
    ],
    items: [
      {
        number: 21,
        groupHeader: "Questions 21 and 22\nChoose TWO letters, A–E.",
        type: "choose_two",
        pairNumber: 22,
        question: "Which TWO groups of people is the display primarily intended for?",
        options: [
          "A students from the English department",
          "B residents of the local area",
          "C the university's teaching staff",
          "D potential new students",
          "E students from other departments"
        ],
        answer: "B",
        acceptedAnswers: ["B", "D"],
        answers: ["B", "D"]
      },
      {
        number: 22,
        type: "choose_two",
        pairNumber: 21,
        question: "Which TWO groups of people is the display primarily intended for? (Second choice)",
        options: [
          "A students from the English department",
          "B residents of the local area",
          "C the university's teaching staff",
          "D potential new students",
          "E students from other departments"
        ],
        answer: "D",
        acceptedAnswers: ["B", "D"],
        answers: ["B", "D"]
      },
      {
        number: 23,
        groupHeader: "Questions 23 and 24\nChoose TWO letters, A–E.",
        type: "choose_two",
        pairNumber: 24,
        question: "What are Cathy and Graham's TWO reasons for choosing the novelist Charles Dickens?",
        options: [
          "A His speeches inspired others to try to improve society.",
          "B He used his publications to draw attention to social problems.",
          "C His novels are well-known now.",
          "D He was consulted on a number of social issues.",
          "E His reputation has changed in recent times."
        ],
        answer: "B",
        acceptedAnswers: ["B", "C"],
        answers: ["B", "C"]
      },
      {
        number: 24,
        type: "choose_two",
        pairNumber: 23,
        question: "What are Cathy and Graham's TWO reasons for choosing the novelist Charles Dickens? (Second choice)",
        options: [
          "A His speeches inspired others to try to improve society.",
          "B He used his publications to draw attention to social problems.",
          "C His novels are well-known now.",
          "D He was consulted on a number of social issues.",
          "E His reputation has changed in recent times."
        ],
        answer: "C",
        acceptedAnswers: ["B", "C"],
        answers: ["B", "C"]
      },
      { number: 25, groupHeader: "Questions 25–30\nWhat topic do Cathy and Graham choose to illustrate with each novel?\nChoose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.\nNovels by Dickens", type: "matching", sectionTitle: "Novels by Dickens", question: "The Pickwick Papers", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "G", answers: ["G"] },
      { number: 26, type: "matching", question: "Oliver Twist", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "B", answers: ["B"] },
      { number: 27, type: "matching", question: "Nicholas Nickleby", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "D", answers: ["D"] },
      { number: 28, type: "matching", question: "Martin Chuzzlewit", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "C", answers: ["C"] },
      { number: 29, type: "matching", question: "Bleak House", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "H", answers: ["H"] },
      { number: 30, type: "matching", question: "Little Dorrit", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "F", answers: ["F"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Agricultural programme in Mozambique",
    instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Agricultural programme in Mozambique",
      sections: [
        {
          heading: "How the programme was organised",
          lines: [
            { text: "It focused on a dry and arid region in Chicualacuala district, near the Limpopo River." },
            { text: "People depended on the forest to provide charcoal as a source of income." },
            { prefix: "", number: 31, suffix: " was seen as the main priority to ensure the supply of water." },
            { prefix: "Most of the work organised by farmers' associations was done by ", number: 32, suffix: "." },
            { text: "Fenced areas were created to keep animals away from crops." },
            { text: "The programme provided" },
            { prefix: "– ", number: 33, suffix: " for the fences", isSubItem: true },
            { prefix: "– ", number: 34, suffix: " for suitable crops", isSubItem: true },
            { text: "– water pumps.", isSubItem: true },
            { text: "The farmers provided" },
            { text: "– labour", isSubItem: true },
            { prefix: "– ", number: 35, suffix: " for the fences on their land.", isSubItem: true }
          ]
        },
        {
          heading: "Further developments",
          lines: [
            { prefix: "The marketing of produce was sometimes difficult due to lack of ", number: 36, suffix: "." },
            { prefix: "Training was therefore provided in methods of food ", number: 37, suffix: "." },
            { prefix: "Farmers made special places where ", number: 38, suffix: " could be kept." },
            { prefix: "Local people later suggested keeping ", number: 39, suffix: "." }
          ]
        },
        {
          heading: "Evaluation and lessons learned",
          lines: [
            { text: "Agricultural production increased, improving incomes and food security." },
            { prefix: "Enough time must be allowed, particularly for the ", number: 40, suffix: " phase of the programme." }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", prefix: "", suffix: " was seen as the main priority to ensure the supply of water.", answer: "Irrigation", answers: ["Irrigation"] },
      { number: 32, type: "fill_notes", prefix: "Most of the work organised by farmers' associations was done by ", suffix: ".", answer: "women", answers: ["women"] },
      { number: 33, type: "fill_notes", prefix: "", suffix: " for the fences", answer: "wire", answers: ["wire", "wires"] },
      { number: 34, type: "fill_notes", prefix: "", suffix: " for suitable crops", answer: "seed", answers: ["seed", "seeds"] },
      { number: 35, type: "fill_notes", prefix: "", suffix: " for the fences on their land.", answer: "posts", answers: ["posts"] },
      { number: 36, type: "fill_notes", prefix: "due to lack of ", suffix: ".", answer: "transport", answers: ["transport"] },
      { number: 37, type: "fill_notes", prefix: "Training was therefore provided in methods of food ", suffix: ".", answer: "preservation", answers: ["preservation"] },
      { number: 38, type: "fill_notes", prefix: "Farmers made special places where ", suffix: " could be kept.", answer: "fish", answers: ["fish", "fishes"] },
      { number: 39, type: "fill_notes", prefix: "Local people later suggested keeping ", suffix: ".", answer: "bees", answers: ["bees"] },
      { number: 40, type: "fill_notes", prefix: "particularly for the ", suffix: " phase of the programme.", answer: "design", answers: ["design"] }
    ]
  }
];
