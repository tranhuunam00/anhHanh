// Cambridge IELTS 13 Test 2 - Listening Parts 1 & 2 (Pages 32–34)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: South City Cycling Club",
    instructions: "Questions 1–10\nComplete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "South City Cycling Club",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Example\nName of club secretary: Jim Hunter", noBullet: true }
          ]
        },
        {
          heading: "Membership",
          lines: [
            { prefix: "Full membership costs $260; this covers cycling and ", number: 1, suffix: " all over Australia" },
            { text: "Recreational membership costs $108" },
            { prefix: "Cost of membership includes the club fee and ", number: 2, suffix: "" },
            { prefix: "The club kit is made by a company called ", number: 3, suffix: "" }
          ]
        },
        {
          heading: "Training rides",
          lines: [
            { text: "Chance to improve cycling skills and fitness" },
            { prefix: "Level B: speed about ", number: 4, suffix: " kph" },
            { text: "Weekly sessions" },
            { prefix: "– Tuesdays at 5.30 am, meet at the ", number: 5, suffix: "", isSubItem: true },
            { prefix: "– Thursdays at 5.30 am, meet at the entrance to the ", number: 6, suffix: "", isSubItem: true }
          ]
        },
        {
          heading: "Further information",
          lines: [
            { text: "Rides are about an hour and a half" },
            { prefix: "Members often have ", number: 7, suffix: " together afterwards" },
            { prefix: "There is not always a ", number: 8, suffix: " with the group on these rides" },
            { prefix: "Check and print the ", number: 9, suffix: " on the website beforehand" },
            { prefix: "Bikes must have ", number: 10, suffix: "" }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["races"] },
      { number: 2, type: "fill_notes", answers: ["insurance"] },
      { number: 3, type: "fill_notes", answers: ["Jerriz"] },
      { number: 4, type: "fill_notes", answers: ["25", "twenty-five", "twenty five"] },
      { number: 5, type: "fill_notes", answers: ["stadium"] },
      { number: 6, type: "fill_notes", answers: ["park"] },
      { number: 7, type: "fill_notes", answers: ["coffee"] },
      { number: 8, type: "fill_notes", answers: ["leader"] },
      { number: 9, type: "fill_notes", answers: ["route"] },
      { number: 10, type: "fill_notes", answers: ["lights"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Information on company volunteering projects",
    instructions: "Questions 11–16: Choose the correct letter, A, B or C.\nQuestions 17–20: Choose TWO letters, A–E.",
    questionsRange: [11, 20],
    items: [
      {
        number: 11,
        type: "multiple_choice",
        groupHeader: "Questions 11–16\nChoose the correct letter, A, B or C.\n\nInformation on company volunteering projects",
        question: "How much time for volunteering does the company allow per employee?",
        options: [
          "A two hours per week",
          "B one day per month",
          "C 8 hours per year"
        ],
        answers: ["C"]
      },
      {
        number: 12,
        type: "multiple_choice",
        question: "In feedback almost all employees said that volunteering improved their",
        options: [
          "A chances of promotion.",
          "B job satisfaction.",
          "C relationships with colleagues."
        ],
        answers: ["B"]
      },
      {
        number: 13,
        type: "multiple_choice",
        question: "Last year some staff helped unemployed people with their",
        options: [
          "A literacy skills.",
          "B job applications.",
          "C communication skills."
        ],
        answers: ["C"]
      },
      {
        number: 14,
        type: "multiple_choice",
        question: "This year the company will start a new volunteering project with a local",
        options: [
          "A school.",
          "B park.",
          "C charity."
        ],
        answers: ["B"]
      },
      {
        number: 15,
        type: "multiple_choice",
        question: "Where will the Digital Inclusion Day be held?",
        options: [
          "A at the company's training facility",
          "B at a college",
          "C in a community centre"
        ],
        answers: ["B"]
      },
      {
        number: 16,
        type: "multiple_choice",
        question: "What should staff do if they want to take part in the Digital Inclusion Day?",
        options: [
          "A fill in a form",
          "B attend a training workshop",
          "C get permission from their manager"
        ],
        answers: ["A"]
      },
      {
        number: 17,
        type: "choose_two",
        pairNumber: 18,
        groupHeader: "Questions 17 and 18\nChoose TWO letters, A–E.",
        question: "What TWO things are mentioned about the participants on the last Digital Inclusion Day?",
        options: [
          "A They were all over 70.",
          "B They never used their computer.",
          "C Their phones were mostly old-fashioned.",
          "D They only used their phones for making calls.",
          "E They initially showed little interest."
        ],
        answers: ["C", "E"]
      },
      {
        number: 18,
        type: "choose_two",
        pairNumber: 17,
        answers: ["C", "E"]
      },
      {
        number: 19,
        type: "choose_two",
        pairNumber: 20,
        groupHeader: "Questions 19 and 20\nChoose TWO letters, A–E.",
        question: "What TWO activities on the last Digital Inclusion Day did participants describe as useful?",
        options: [
          "A learning to use tablets",
          "B communicating with family",
          "C shopping online",
          "D playing online games",
          "E sending emails"
        ],
        answers: ["B", "D"]
      },
      {
        number: 20,
        type: "choose_two",
        pairNumber: 19,
        answers: ["B", "D"]
      }
    ]
  }
];
