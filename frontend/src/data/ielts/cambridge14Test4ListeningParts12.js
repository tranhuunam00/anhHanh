// Cambridge IELTS 14 Test 4 - Listening Parts 1 & 2 (Pages 75–78)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Enquiry about booking hotel room for event",
    instructions: "Questions 1–7: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.\nQuestions 8–10: Choose THREE answers from the box and write the correct letter, A, B or C.",
    questionsRange: [1, 10],
    noteBlock: {
      groupTitle: "Questions 1–7",
      title: "Enquiry about booking hotel room for event",
      noBullets: true,
      sections: [
        {
          heading: "",
          lines: [
            { text: "Example: Andrew is the Events Manager" }
          ]
        },
        {
          heading: "Rooms",
          lines: [
            { text: "Adelphi Room", isSubheading: true },
            { prefix: "number of people who can sit down to eat: ", number: 1, suffix: "", isSubItem: true },
            { text: "has a gallery suitable for musicians", isSubItem: true },
            { prefix: "can go out and see the ", number: 2, suffix: " in pots on the terrace", isSubItem: true },
            { prefix: "terrace has a view of a group of ", number: 3, suffix: "", isSubItem: true },
            { text: "Carlton Room", isSubheading: true },
            { text: "number of people who can sit down to eat: 110", isSubItem: true },
            { prefix: "has a ", number: 4, suffix: "", isSubItem: true },
            { text: "view of the lake", isSubItem: true }
          ]
        },
        {
          heading: "Options",
          lines: [
            { text: "Master of Ceremonies:", isSubheading: true },
            { prefix: "can give a ", number: 5, suffix: " while people are eating", isSubItem: true },
            { prefix: "will provide ", number: 6, suffix: " if there are any problems", isSubItem: true },
            { text: "Accommodation:", isSubheading: true },
            { prefix: "in hotel rooms or ", number: 7, suffix: "", isSubItem: true }
          ]
        }
      ]
    },
    boxTitle: "Availability",
    boxOptions: [
      "A included in cost of hiring room",
      "B available at extra charge",
      "C not available"
    ],
    items: [
      { number: 1, type: "fill_notes", answers: ["85", "eighty-five"] },
      { number: 2, type: "fill_notes", answers: ["roses"] },
      { number: 3, type: "fill_notes", answers: ["trees"] },
      { number: 4, type: "fill_notes", answers: ["stage"] },
      { number: 5, type: "fill_notes", answers: ["speech"] },
      { number: 6, type: "fill_notes", answers: ["support"] },
      { number: 7, type: "fill_notes", answers: ["cabins"] },
      {
        number: 8,
        type: "matching",
        groupHeader: "Questions 8–10\nWhat is said about using each of the following hotel facilities?\nChoose THREE answers from the box and write the correct letter, A, B or C, next to Questions 8–10.\nHotel facilities",
        question: "outdoor swimming pool",
        options: ["A", "B", "C"],
        answers: ["C"]
      },
      { number: 9, type: "matching", question: "gym", options: ["A", "B", "C"], answers: ["A"] },
      { number: 10, type: "matching", question: "tennis courts", options: ["A", "B", "C"], answers: ["B"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Excursions & Entertainment",
    instructions: "Questions 11–16: Choose SIX answers from the box and write the correct letter, A–H.\nQuestions 17–20: Choose TWO letters, A–E.",
    questionsRange: [11, 20],
    boxTitle: "Information",
    boxOptions: [
      "A all downhill",
      "B suitable for beginners",
      "C only in good weather",
      "D food included",
      "E no charge",
      "F swimming possible",
      "G fully booked today",
      "H transport not included"
    ],
    items: [
      {
        number: 11,
        type: "matching",
        groupHeader: "Questions 11–16\nWhat information does the speaker give about each of the following excursions?\nChoose SIX answers from the box and write the correct letter, A–H, next to Questions 11–16.\nExcursions",
        question: "dolphin watching",
        options: ["A", "B", "C", "D", "E", "F", "G", "H"],
        answers: ["G"]
      },
      { number: 12, type: "matching", question: "forest walk", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["D"] },
      { number: 13, type: "matching", question: "cycle trip", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["A"] },
      { number: 14, type: "matching", question: "local craft tour", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["E"] },
      { number: 15, type: "matching", question: "observatory trip", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["F"] },
      { number: 16, type: "matching", question: "horse riding", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["B"] },
      {
        number: 17,
        type: "choose_two",
        pairNumber: 18,
        groupHeader: "Questions 17 and 18\nChoose TWO letters, A–E.",
        question: "Which TWO things does the speaker say about the attraction called Musical Favourites?",
        options: [
          "A You pay extra for drinks.",
          "B You must book it in advance.",
          "C You get a reduction if you buy two tickets.",
          "D You can meet the performers.",
          "E You can take part in the show."
        ],
        answers: ["B", "D"]
      },
      {
        number: 18,
        type: "choose_two",
        pairNumber: 17,
        answers: ["B", "D"]
      },
      {
        number: 19,
        type: "choose_two",
        pairNumber: 20,
        groupHeader: "Questions 19 and 20\nChoose TWO letters, A–E.",
        question: "Which TWO things does the speaker say about the Castle Feast?",
        options: [
          "A Visitors can dance after the meal.",
          "B There is a choice of food.",
          "C Visitors wear historical costume.",
          "D Knives and forks are not used.",
          "E The entertainment includes horse races."
        ],
        answers: ["A", "D"]
      },
      {
        number: 20,
        type: "choose_two",
        pairNumber: 19,
        answers: ["A", "D"]
      }
    ]
  }
];
