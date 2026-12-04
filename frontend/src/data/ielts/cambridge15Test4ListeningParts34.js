// Cambridge IELTS 15 Test 4 - Listening Parts 3 & 4 (Pages 77–79)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Presentation about refrigeration",
    instructions: "Questions 21–24: Choose the correct letter, A, B or C.\nQuestions 25–30: Who is going to do research into each topic? Write the correct letter, A, B or C, next to Questions 25–30.",
    questionsRange: [21, 30],
    boxTitle: "People",
    boxOptions: [
      "A Annie",
      "B Jack",
      "C both Annie and Jack"
    ],
    items: [
      {
        number: 21,
        groupHeader: "Questions 21–24\nChoose the correct letter, A, B or C.\nPresentation about refrigeration",
        type: "multiple_choice",
        sectionTitle: "Presentation about refrigeration",
        question: "What did Annie discover from reading about icehouses?",
        options: [
          "A why they were first created",
          "B how the ice was kept frozen",
          "C where they were located"
        ],
        answer: "B",
        answers: ["B"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "What point does Annie make about refrigeration in ancient Rome?",
        options: [
          "A It became a commercial business.",
          "B It used snow from nearby.",
          "C It took a long time to become popular."
        ],
        answer: "A",
        answers: ["A"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "In connection with modern refrigerators, both Annie and Jack are worried about",
        options: [
          "A the complexity of the technology.",
          "B the fact that some are disposed of irresponsibly.",
          "C the large number that quickly break down."
        ],
        answer: "B",
        answers: ["B"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "What do Jack and Annie agree regarding domestic fridges?",
        options: [
          "A They are generally good value for money.",
          "B There are plenty of useful variations.",
          "C They are more useful than other domestic appliances."
        ],
        answer: "A",
        answers: ["A"]
      },
      { number: 25, groupHeader: "Questions 25–30\nWho is going to do research into each topic?\nWrite the correct letter, A, B or C, next to Questions 25–30.\nTopics", type: "matching", sectionTitle: "Topics", question: "the goods that are refrigerated", options: ["A", "B", "C"], answer: "A", answers: ["A"] },
      { number: 26, type: "matching", question: "the effects on health", options: ["A", "B", "C"], answer: "A", answers: ["A"] },
      { number: 27, type: "matching", question: "the impact on food producers", options: ["A", "B", "C"], answer: "B", answers: ["B"] },
      { number: 28, type: "matching", question: "the impact on cities", options: ["A", "B", "C"], answer: "B", answers: ["B"] },
      { number: 29, type: "matching", question: "refrigerated transport", options: ["A", "B", "C"], answer: "A", answers: ["A"] },
      { number: 30, type: "matching", question: "domestic fridges", options: ["A", "B", "C"], answer: "C", answers: ["C"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: How the Industrial Revolution affected life in Britain",
    instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "How the Industrial Revolution affected life in Britain",
      sections: [
        {
          heading: "19th century",
          lines: [
            { prefix: "For the first time, people's possessions were used to measure Britain's ", number: 31, suffix: "." },
            { prefix: "Developments in production of goods and in ", number: 32, suffix: " greatly changed lives." }
          ]
        },
        {
          heading: "MAIN AREAS OF CHANGE",
          lines: [
            { text: "Manufacturing", isSubheading: true },
            { prefix: "The Industrial Revolution would not have happened without the new types of ", number: 33, suffix: " that were used then." },
            { prefix: "The leading industry was ", number: 34, suffix: " (its products became widely available)." },
            { prefix: "New ", number: 35, suffix: " made factories necessary and so more people moved into towns." },
            { text: "Transport", isSubheading: true },
            { text: "The railways took the place of canals." },
            { text: "Because of the new transport:" },
            { prefix: "– greater access to ", number: 36, suffix: " made people more aware of what they could buy in shops.", isSubItem: true },
            { prefix: "– when shopping, people were not limited to buying ", number: 37, suffix: " goods.", isSubItem: true },
            { text: "Retailing", isSubheading: true },
            { text: "The first department stores were opened." },
            { text: "The displays of goods were more visible:" },
            { prefix: "– inside stores because of better ", number: 38, suffix: ".", isSubItem: true },
            { prefix: "– outside stores, because ", number: 39, suffix: " were bigger.", isSubItem: true },
            { prefix: "", number: 40, suffix: " that was persuasive became much more common." }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", prefix: "For the first time, people's possessions were used to measure Britain's ", suffix: ".", answer: "wealth", answers: ["wealth"] },
      { number: 32, type: "fill_notes", prefix: "Developments in production of goods and in ", suffix: " greatly changed lives.", answer: "technology", answers: ["technology"] },
      { number: 33, type: "fill_notes", prefix: "without the new types of ", suffix: " that were used then.", answer: "power", answers: ["power"] },
      { number: 34, type: "fill_notes", prefix: "The leading industry was ", suffix: " (its products became widely available).", answer: "textile", answers: ["textile", "textiles"] },
      { number: 35, type: "fill_notes", prefix: "New ", suffix: " made factories necessary and so more people moved into towns.", answer: "machines", answers: ["machines"] },
      { number: 36, type: "fill_notes", prefix: "greater access to ", suffix: " made people more aware of what they could buy in shops.", answer: "newspapers", answers: ["newspapers"] },
      { number: 37, type: "fill_notes", prefix: "people were not limited to buying ", suffix: " goods.", answer: "local", answers: ["local"] },
      { number: 38, type: "fill_notes", prefix: "inside stores because of better ", suffix: ".", answer: "lighting", answers: ["lighting"] },
      { number: 39, type: "fill_notes", prefix: "outside stores, because ", suffix: " were bigger.", answer: "windows", answers: ["windows"] },
      { number: 40, type: "fill_notes", prefix: "", suffix: " that was persuasive became much more common.", answer: "Advertising", answers: ["Advertising"] }
    ]
  }
];
