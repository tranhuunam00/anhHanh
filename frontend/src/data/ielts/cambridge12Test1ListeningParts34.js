// Cambridge IELTS 12 Test 1 (Book Test 5) - Listening Parts 3 & 4 (Pages 14–15)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Paper on Public Libraries",
    instructions: "Questions 21–23: Choose the correct letter, A, B or C.\nQuestions 24–30: Complete the notes below. Write ONE WORD ONLY for each answer.",
    questionsRange: [21, 30],
    noteBlock: {
      groupTitle: "Questions 24–30",
      instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
      title: "Study of local library: possible questions",
      sections: [
        {
          heading: "",
          lines: [
            { prefix: "whether it has a ", number: 24, suffix: " of its own" },
            { text: "its policy regarding noise of various kinds" },
            { prefix: "how it's affected by laws regarding all aspects of ", number: 25, suffix: "" },
            { prefix: "how the design needs to take the ", number: 26, suffix: " of customers into account" },
            { prefix: "what ", number: 27, suffix: " is required in case of accidents" },
            { prefix: "why a famous person's ", number: 28, suffix: " is located in the library" },
            { prefix: "whether it has a ", number: 29, suffix: " of local organisations" },
            { prefix: "how it's different from a library in a ", number: 30, suffix: "" }
          ]
        }
      ]
    },
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–23\nChoose the correct letter, A, B or C.\n\nPaper on Public Libraries",
        question: "What will be the main topic of Trudie and Stewart's paper?",
        options: [
          "A how public library services are organised in different countries",
          "B how changes in society are reflected in public libraries",
          "C how the funding of public libraries has changed"
        ],
        answers: ["B"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "They agree that one disadvantage of free digitalised books is that",
        options: [
          "A they may take a long time to read.",
          "B they can be difficult to read.",
          "C they are generally old."
        ],
        answers: ["C"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "Stewart expects that in the future libraries will",
        options: [
          "A maintain their traditional function.",
          "B become centres for local communities.",
          "C no longer contain any books."
        ],
        answers: ["C"]
      },
      { number: 24, type: "fill_notes", answers: ["budget"] },
      { number: 25, type: "fill_notes", answers: ["employment"] },
      { number: 26, type: "fill_notes", answers: ["safety"] },
      { number: 27, type: "fill_notes", answers: ["insurance"] },
      { number: 28, type: "fill_notes", answers: ["diary"] },
      { number: 29, type: "fill_notes", answers: ["database"] },
      { number: 30, type: "fill_notes", answers: ["museum"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Four business values",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite NO MORE THAN TWO WORDS for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Four business values",
      sections: [
        {
          heading: "",
          lines: [
            { prefix: "Many business values can result in ", number: 31, suffix: ".", noBullet: true },
            { prefix: "Senior managers need to understand and deal with the potential ", number: 32, suffix: " that may result.", noBullet: true }
          ]
        },
        {
          heading: "Collaboration",
          lines: [
            { prefix: "During a training course, the speaker was in a team that had to build a ", number: 33, suffix: ".", noBullet: true },
            { prefix: "Other teams experienced ", number: 34, suffix: " from trying to collaborate.", noBullet: true },
            { text: "The speaker's team won because they reduced collaboration.", noBullet: true },
            { prefix: "Sales of a ", number: 35, suffix: " were poor because of collaboration.", noBullet: true }
          ]
        },
        {
          heading: "Industriousness",
          lines: [
            { prefix: "Hard work may be a bad use of various company ", number: 36, suffix: ".", noBullet: true },
            { prefix: "The word 'lazy' in this context refers to people who avoid doing tasks that are ", number: 37, suffix: ".", noBullet: true }
          ]
        },
        {
          heading: "Creativity",
          lines: [
            { prefix: "An advertising campaign for a ", number: 38, suffix: " was memorable but failed to boost sales.", noBullet: true },
            { prefix: "Creativity should be used as a response to a particular ", number: 39, suffix: ".", noBullet: true }
          ]
        },
        {
          heading: "Excellence",
          lines: [
            { prefix: "According to one study, on average, pioneers had a ", number: 40, suffix: " that was far higher than that of followers.", noBullet: true },
            { text: "Companies that always aim at excellence may miss opportunities.", noBullet: true }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["damage"] },
      { number: 32, type: "fill_notes", answers: ["side effects"] },
      { number: 33, type: "fill_notes", answers: ["bridge"] },
      { number: 34, type: "fill_notes", answers: ["confusion"] },
      { number: 35, type: "fill_notes", answers: ["smartphone"] },
      { number: 36, type: "fill_notes", answers: ["resources"] },
      { number: 37, type: "fill_notes", answers: ["unnecessary", "not necessary"] },
      { number: 38, type: "fill_notes", answers: ["chocolate bar"] },
      { number: 39, type: "fill_notes", answers: ["problem"] },
      { number: 40, type: "fill_notes", answers: ["market share"] }
    ]
  }
];
