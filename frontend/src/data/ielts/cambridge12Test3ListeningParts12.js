// Cambridge IELTS 12 Test 3 (Book Test 7) - Listening Parts 1 & 2 (Pages 53–55)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Public Library",
    instructions: "Questions 1–10\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "PUBLIC LIBRARY",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Example\nThe library re-opened last month.", noBullet: true }
          ]
        },
        {
          heading: "The library now has",
          lines: [
            { text: "a seating area with magazines", noMarker: true, indent: true },
            { prefix: "an expanded section for books on ", number: 1, suffix: "", noMarker: true, indent: true },
            { prefix: "a new section on local ", number: 2, suffix: "", noMarker: true, indent: true },
            { prefix: "a community room for meetings (also possible to ", number: 3, suffix: " there)", noMarker: true, indent: true },
            { prefix: "a new section of books for ", number: 4, suffix: "", noMarker: true, indent: true }
          ]
        },
        {
          heading: "For younger children",
          lines: [
            { prefix: "the next Science Club meeting: experiments using things from your ", number: 5, suffix: "", noMarker: true, indent: true },
            { text: "Reading Challenge: read six books during the holidays", noMarker: true, indent: true }
          ]
        },
        {
          heading: "For adults",
          lines: [
            { prefix: "this Friday: a local author talks about a novel based on a real ", number: 6, suffix: "" },
            { prefix: "IT support is available on Tuesdays – no ", number: 7, suffix: " is necessary" },
            { prefix: "free check of blood ", number: 8, suffix: " and cholesterol levels (over 60s only)" }
          ]
        },
        {
          heading: "Other information",
          lines: [
            { prefix: "the library shop sells wall-charts, cards and ", number: 9, suffix: "", noMarker: true, indent: true },
            { prefix: "evenings and weekends: free ", number: 10, suffix: " is available", noMarker: true, indent: true }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["travel", "travelling", "traveling"] },
      { number: 2, type: "fill_notes", answers: ["history"] },
      { number: 3, type: "fill_notes", answers: ["study"] },
      { number: 4, type: "fill_notes", answers: ["teenagers"] },
      { number: 5, type: "fill_notes", answers: ["kitchen"] },
      { number: 6, type: "fill_notes", answers: ["crime"] },
      { number: 7, type: "fill_notes", answers: ["appointment", "booking"] },
      { number: 8, type: "fill_notes", answers: ["sugar"] },
      { number: 9, type: "fill_notes", answers: ["stamps"] },
      { number: 10, type: "fill_notes", answers: ["parking"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: BC Travel",
    instructions: "Questions 11 and 12: Choose TWO letters, A–E.\nQuestions 13 and 14: Choose TWO letters, A–E.\nQuestions 15–17: Choose the correct letter, A, B or C.\nQuestions 18–20: Complete the table below. Write ONE WORD ONLY for each answer.",
    questionsRange: [11, 20],
    tableBlock: {
      groupTitle: "Questions 18–20",
      instructions: "Complete the table below.\nWrite ONE WORD ONLY for each answer.",
      title: "Fitness Holidays",
      headers: ["Location", "Main focus", "Other comments"],
      rows: [
        [
          { text: "Ireland and Italy" },
          { text: "general fitness" },
          [
            { text: "personally designed programme" },
            { prefix: "also reduces ", number: 18, suffix: "" }
          ]
        ],
        [
          { text: "Greece" },
          { prefix: "", number: 19, suffix: " control" },
          { text: "includes exercise on the beach" }
        ],
        [
          { text: "Morocco" },
          { text: "mountain biking" },
          [
            { text: "wide variety of levels" },
            { prefix: "one holiday that is specially designed for ", number: 20, suffix: "" }
          ]
        ]
      ]
    },
    items: [
      {
        number: 11,
        type: "choose_two",
        pairNumber: 12,
        groupHeader: "Questions 11 and 12\nChoose TWO letters, A–E.",
        question: "Which TWO age groups are taking increasing numbers of holidays with BC Travel?",
        options: [
          "A 16–30 years",
          "B 31–42 years",
          "C 43–54 years",
          "D 55–64 years",
          "E over 65 years"
        ],
        answers: ["D", "E"]
      },
      { number: 12, type: "choose_two", pairNumber: 11, answers: ["D", "E"] },
      {
        number: 13,
        type: "choose_two",
        pairNumber: 14,
        groupHeader: "Questions 13 and 14\nChoose TWO letters, A–E.",
        question: "Which TWO are the main reasons given for the popularity of activity holidays?",
        options: [
          "A Clients make new friends.",
          "B Clients learn a useful skill.",
          "C Clients learn about a different culture.",
          "D Clients are excited by the risk involved.",
          "E Clients find them good value for money."
        ],
        answers: ["A", "C"]
      },
      { number: 14, type: "choose_two", pairNumber: 13, answers: ["A", "C"] },
      {
        number: 15,
        type: "multiple_choice",
        groupHeader: "Questions 15–17\nChoose the correct letter, A, B or C.",
        question: "How does BC Travel plan to expand the painting holidays?",
        options: [
          "A by adding to the number of locations",
          "B by increasing the range of levels",
          "C by employing more teachers"
        ],
        answers: ["C"]
      },
      {
        number: 16,
        type: "multiple_choice",
        question: "Why are BC Travel's cooking holidays unusual?",
        options: [
          "A They only use organic foods.",
          "B They have an international focus.",
          "C They mainly involve vegetarian dishes."
        ],
        answers: ["B"]
      },
      {
        number: 17,
        type: "multiple_choice",
        question: "What does the speaker say about the photography holidays?",
        options: [
          "A Clients receive individual tuition.",
          "B The tutors are also trained guides.",
          "C Advice is given on selling photographs."
        ],
        answers: ["A"]
      },
      { number: 18, type: "fill_table", answers: ["stress"] },
      { number: 19, type: "fill_table", answers: ["weight"] },
      { number: 20, type: "fill_table", answers: ["families"] }
    ]
  }
];
