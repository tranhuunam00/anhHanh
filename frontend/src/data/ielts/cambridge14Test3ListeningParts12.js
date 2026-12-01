// Cambridge IELTS 14 Test 3 - Listening Parts 1 & 2 (Pages 53–55)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Flanders Conference Hotel",
    instructions: "Complete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "Flanders Conference Hotel",
      sections: [
        {
          heading: "",
          noBullets: true,
          lines: [
            { text: "Example: Customer Services Manager: Angela" }
          ]
        },
        {
          heading: "Date available",
          lines: [
            { text: "• weekend beginning February 4th" }
          ]
        },
        {
          heading: "Conference facilities",
          lines: [
            { prefix: "• the ", number: 1, suffix: " room for talks" },
            { prefix: "(projector and ", number: 2, suffix: " available)", noBullet: true },
            { prefix: "• area for coffee and an ", number: 3, suffix: "" },
            { prefix: "• free ", number: 4, suffix: " throughout" },
            { prefix: "• a standard buffet lunch costs $", number: 5, suffix: " per head" }
          ]
        },
        {
          heading: "Accommodation",
          lines: [
            { prefix: "• Rooms will cost $", number: 6, suffix: " including breakfast." }
          ]
        },
        {
          heading: "Other facilities",
          lines: [
            { prefix: "• The hotel also has a spa and rooftop ", number: 7, suffix: "" },
            { prefix: "• There's a free shuttle service to the ", number: 8, suffix: "" }
          ]
        },
        {
          heading: "Location",
          lines: [
            { prefix: "• Wilby Street (quite near the ", number: 9, suffix: ")" },
            { prefix: "• near to restaurants and many ", number: 10, suffix: "" }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["Tesla"] },
      { number: 2, type: "fill_notes", answers: ["microphone"] },
      { number: 3, type: "fill_notes", answers: ["exhibition"] },
      { number: 4, type: "fill_notes", answers: ["wifi", "wi-fi"] },
      { number: 5, type: "fill_notes", answers: ["45", "$45"] },
      { number: 6, type: "fill_notes", answers: ["135", "$135"] },
      { number: 7, type: "fill_notes", answers: ["pool"] },
      { number: 8, type: "fill_notes", answers: ["airport"] },
      { number: 9, type: "fill_notes", answers: ["sea"] },
      { number: 10, type: "fill_notes", answers: ["clubs"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Community Volunteering Stories",
    instructions: "Questions 11–14: Choose TWO letters, A–E.\nQuestions 15–20: Choose SIX answers from the box and write the correct letter, A–G.",
    questionsRange: [11, 20],
    boxTitle: "What volunteers have helped people to do",
    boxOptions: [
      "A overcome physical difficulties",
      "B rediscover skills not used for a long time",
      "C improve their communication skills",
      "D solve problems independently",
      "E escape isolation",
      "F remember past times",
      "G start a new hobby"
    ],
    items: [
      {
        number: 11,
        type: "choose_two",
        pairNumber: 12,
        groupHeader: "Questions 11 and 12\nChoose TWO letters, A–E.",
        question: "Which TWO activities that volunteers do are mentioned?",
        options: [
          "A decorating",
          "B cleaning",
          "C delivering meals",
          "D shopping",
          "E childcare"
        ],
        answers: ["A", "E"]
      },
      {
        number: 12,
        type: "choose_two",
        pairNumber: 11,
        answers: ["A", "E"]
      },
      {
        number: 13,
        type: "choose_two",
        pairNumber: 14,
        groupHeader: "Questions 13 and 14\nChoose TWO letters, A–E.",
        question: "Which TWO ways that volunteers can benefit from volunteering are mentioned?",
        options: [
          "A learning how to be part of a team",
          "B having a sense of purpose",
          "C realising how lucky they are",
          "D improved ability at time management",
          "E boosting their employment prospects"
        ],
        answers: ["B", "E"]
      },
      {
        number: 14,
        type: "choose_two",
        pairNumber: 13,
        answers: ["B", "E"]
      },
      {
        number: 15,
        type: "matching",
        groupHeader: "Questions 15–20\nWhat has each of the following volunteers helped someone to do?\nChoose SIX answers from the box and write the correct letter, A–G, next to Questions 15–20.\nVolunteers",
        question: "Habib",
        options: ["A", "B", "C", "D", "E", "F", "G"],
        answers: ["F"]
      },
      { number: 16, type: "matching", question: "Consuela", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["A"] },
      { number: 17, type: "matching", question: "Minh", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["E"] },
      { number: 18, type: "matching", question: "Tanya", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["G"] },
      { number: 19, type: "matching", question: "Alexei", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["D"] },
      { number: 20, type: "matching", question: "Juba", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["C"] }
    ]
  }
];
