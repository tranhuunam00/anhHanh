// Cambridge IELTS 12 Test 2 (Book Test 6) - Listening Parts 3 & 4 (Pages 33–35)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Scandinavian Studies",
    instructions: "Questions 21–25: Choose the correct letter, A, B or C.\nQuestions 26–30: Complete the flow-chart below. Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.",
    questionsRange: [21, 30],
    flowchartBlock: {
      groupTitle: "Questions 26–30",
      instructions: "Complete the flow-chart below.\nChoose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.",
      title: "How James will write his paper on the Vikings",
      boxOptions: [
        "A bullet points",
        "B film",
        "C notes",
        "D structure",
        "E student paper",
        "F textbook",
        "G documentary"
      ],
      steps: [
        { prefix: "He'll read a ", number: 26, suffix: " and choose his topic." },
        { prefix: "He'll borrow a ", number: 27, suffix: " from Beth." },
        { prefix: "He'll plan the ", number: 28, suffix: " of the paper." },
        { prefix: "He'll read some source material and write ", number: 29, suffix: "." },
        { prefix: "He'll write the paper using ", number: 30, suffix: "." },
        { text: "He'll write the complete paper." }
      ]
    },
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–25\nChoose the correct letter, A, B or C.\n\nScandinavian Studies",
        question: "James chose to take Scandinavian Studies because when he was a child",
        options: [
          "A he was often taken to Denmark.",
          "B his mother spoke to him in Danish.",
          "C a number of Danish people visited his family."
        ],
        answers: ["C"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "When he graduates, James would like to",
        options: [
          "A take a postgraduate course.",
          "B work in the media.",
          "C become a translator."
        ],
        answers: ["B"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "Which course will end this term?",
        options: [
          "A Swedish cinema",
          "B Danish television programmes",
          "C Scandinavian literature"
        ],
        answers: ["C"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "They agree that James's literature paper this term will be on",
        options: [
          "A 19th century playwrights.",
          "B the Icelandic sagas.",
          "C modern Scandinavian novels."
        ],
        answers: ["A"]
      },
      {
        number: 25,
        type: "multiple_choice",
        question: "Beth recommends that James's paper should be",
        options: [
          "A a historical overview of the genre.",
          "B an in-depth analysis of a single writer.",
          "C a study of the social background to the literature."
        ],
        answers: ["C"]
      },
      { number: 26, type: "matching", answers: ["E"] },
      { number: 27, type: "matching", answers: ["G"] },
      { number: 28, type: "matching", answers: ["D"] },
      { number: 29, type: "matching", answers: ["C"] },
      { number: 30, type: "matching", answers: ["A"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Conflict at work",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Conflict at work",
      sections: [
        {
          heading: "",
          lines: [
            { prefix: "Conflict mostly consists of behaviour in the general category of ", number: 31, suffix: "", noBullet: true },
            { prefix: "Often a result of people wanting to prove their ", number: 32, suffix: "", noBullet: true },
            { prefix: "Also caused by differences in ", number: 33, suffix: " between people", noBullet: true },
            { prefix: "'", number: 34, suffix: "' conflicts: people more concerned about own team than about company", noBullet: true },
            { prefix: "Conflict-related stress can cause ", number: 35, suffix: " that may last for months", noBullet: true }
          ]
        },
        {
          heading: "Chief Executives (CEOs)",
          lines: [
            { prefix: "Many have both ", number: 36, suffix: " and anxiety", noBullet: true },
            { text: "May not like to have their decisions questioned", noBullet: true },
            { prefix: "There may be conflict between people who have different ", number: 37, suffix: "", noBullet: true }
          ]
        },
        {
          heading: "Other managers",
          lines: [
            { prefix: "A structure that is more ", number: 38, suffix: " may create a feeling of uncertainty about who staff should report to.", noBullet: true }
          ]
        },
        {
          heading: "Minimising conflict",
          lines: [
            { prefix: "Bosses need to try hard to gain ", number: 39, suffix: "", noBullet: true },
            { prefix: "Someone from outside the company may be given the role of ", number: 40, suffix: " in order to resolve conflicts.", noBullet: true }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["bullying"] },
      { number: 32, type: "fill_notes", answers: ["superiority"] },
      { number: 33, type: "fill_notes", answers: ["personality"] },
      { number: 34, type: "fill_notes", answers: ["structural"] },
      { number: 35, type: "fill_notes", answers: ["absence"] },
      { number: 36, type: "fill_notes", answers: ["confidence"] },
      { number: 37, type: "fill_notes", answers: ["visions"] },
      { number: 38, type: "fill_notes", answers: ["democratic"] },
      { number: 39, type: "fill_notes", answers: ["respect"] },
      { number: 40, type: "fill_notes", answers: ["mediator"] }
    ]
  }
];
