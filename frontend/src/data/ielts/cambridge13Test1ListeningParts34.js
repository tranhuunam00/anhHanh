// Cambridge IELTS 13 Test 1 - Listening Parts 3 & 4 (Pages 13–15)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Research on seed germination",
    instructions: "Questions 21–25: Choose the correct letter, A, B or C.\nQuestions 26–30: Complete the flow-chart below. Choose FIVE answers from the box and write the correct letter, A–H, next to Questions 26–30.",
    questionsRange: [21, 30],
    flowchartBlock: {
      groupTitle: "Questions 26–30",
      instructions: "Complete the flow-chart below.\nChoose FIVE answers from the box and write the correct letter, A–H, next to Questions 26–30.",
      title: "Stages in the experiment",
      boxOptions: [
        "A container",
        "B soil",
        "C weight",
        "D condition",
        "E height",
        "F colour",
        "G types",
        "H depths"
      ],
      steps: [
        { prefix: "Select seeds of different ", number: 26, suffix: " and sizes." },
        { prefix: "Measure and record the ", number: 27, suffix: " and size of each one." },
        { prefix: "Decide on the ", number: 28, suffix: " to be used." },
        { prefix: "Use a different ", number: 29, suffix: " for each seed and label it." },
        { prefix: "After about 3 weeks, record the plant's ", number: 30, suffix: "." },
        { text: "Investigate the findings." }
      ]
    },
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–25\nChoose the correct letter, A, B or C.",
        question: "Why is Jack interested in investigating seed germination?",
        options: [
          "A He may do a module on a related topic later on.",
          "B He wants to have a career in plant science.",
          "C He is thinking of choosing this topic for his dissertation."
        ],
        answers: ["A"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "Jack and Emma agree the main advantage of their present experiment is that it can be",
        options: [
          "A described very easily.",
          "B carried out inside the laboratory.",
          "C completed in the time available."
        ],
        answers: ["C"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "What do they decide to check with their tutor?",
        options: [
          "A whether their aim is appropriate",
          "B whether anyone else has chosen this topic",
          "C whether the assignment contributes to their final grade"
        ],
        answers: ["B"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "They agree that Graves' book on seed germination is disappointing because",
        options: [
          "A it fails to cover recent advances in seed science.",
          "B the content is irrelevant for them.",
          "C its focus is very theoretical."
        ],
        answers: ["C"]
      },
      {
        number: 25,
        type: "multiple_choice",
        question: "What does Jack say about the article on seed germination by Lee Hall?",
        options: [
          "A The diagrams of plant development are useful.",
          "B The analysis of seed germination statistics is thorough.",
          "C The findings on seed germination after fires are surprising."
        ],
        answers: ["B"]
      },
      { number: 26, type: "matching", answers: ["G"] },
      { number: 27, type: "matching", answers: ["C"] },
      { number: 28, type: "matching", answers: ["H"] },
      { number: 29, type: "matching", answers: ["A"] },
      { number: 30, type: "matching", answers: ["E"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Effects of urban environments on animals",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Effects of urban environments on animals",
      sections: [
        {
          heading: "Introduction",
          lines: [
            { text: "Recent urban developments represent massive environmental changes. It was previously thought that only a few animals were suitable for city life, e.g.", noBullet: true },
            { prefix: "the ", number: 31, suffix: " – because of its general adaptability" },
            { prefix: "the pigeon – because walls of city buildings are similar to ", number: 32, suffix: "" },
            { prefix: "In fact, many urban animals are adapting with unusual ", number: 33, suffix: ".", noBullet: true }
          ]
        },
        {
          heading: "Recent research",
          lines: [
            { text: "Emilie Snell-Rood studied small urbanised mammal specimens from museums in Minnesota." },
            { prefix: "– She found the size of their ", number: 34, suffix: " had increased.", isSubItem: true },
            { prefix: "– She suggests this may be due to the need to locate new sources of ", number: 35, suffix: " and to deal with new dangers.", isSubItem: true },
            { prefix: "Catarina Miranda focused on the ", number: 36, suffix: " of urban and rural blackbirds." },
            { prefix: "– She found urban birds were often braver, but were afraid of situations that were ", number: 37, suffix: ".", isSubItem: true },
            { text: "Jonathan Atwell studies how animals respond to urban environments." },
            { prefix: "– He found that some animals respond to ", number: 38, suffix: " by producing lower levels of hormones.", isSubItem: true },
            { prefix: "Sarah Partan's team found urban squirrels use their ", number: 39, suffix: " to help them communicate." }
          ]
        },
        {
          heading: "Long-term possibilities",
          lines: [
            { prefix: "Species of animals may develop which are unique to cities. However, some changes may not be ", number: 40, suffix: ".", noBullet: true }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["crow"] },
      { number: 32, type: "fill_notes", answers: ["cliffs"] },
      { number: 33, type: "fill_notes", answers: ["speed"] },
      { number: 34, type: "fill_notes", answers: ["brain", "brains"] },
      { number: 35, type: "fill_notes", answers: ["food"] },
      { number: 36, type: "fill_notes", answers: ["behaviour", "behaviours", "behavior", "behaviors"] },
      { number: 37, type: "fill_notes", answers: ["new"] },
      { number: 38, type: "fill_notes", answers: ["stress"] },
      { number: 39, type: "fill_notes", answers: ["tail", "tails"] },
      { number: 40, type: "fill_notes", answers: ["permanent"] }
    ]
  }
];
