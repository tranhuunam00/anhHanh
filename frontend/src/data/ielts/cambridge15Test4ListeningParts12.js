// Cambridge IELTS 15 Test 4 - Listening Parts 1 & 2 (Pages 74–76)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Customer Satisfaction Survey",
    instructions: "Complete the form below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "Customer Satisfaction Survey",
      noBullets: true,
      sections: [
        {
          heading: "Customer details",
          lines: [
            { text: "Name: Sophie Bird" },
            { prefix: "Occupation: ", number: 1, suffix: "" },
            { prefix: "Reason for travel today: ", number: 2, suffix: "" }
          ]
        },
        {
          heading: "Journey information",
          lines: [
            { prefix: "Name of station returning to: ", number: 3, suffix: "" },
            { prefix: "Type of ticket purchased: standard ", number: 4, suffix: " ticket" },
            { prefix: "Cost of ticket: £", number: 5, suffix: "" },
            { text: "When ticket was purchased: yesterday" },
            { prefix: "Where ticket was bought: ", number: 6, suffix: "" }
          ]
        },
        {
          heading: "Satisfaction with journey",
          lines: [
            { text: "Most satisfied with: the wifi" },
            { prefix: "Least satisfied with: the ", number: 7, suffix: " this morning" }
          ]
        },
        {
          heading: "Satisfaction with station facilities",
          lines: [
            { prefix: "Most satisfied with: how much ", number: 8, suffix: " was provided" },
            { prefix: "Least satisfied with: lack of seats, particularly on the ", number: 9, suffix: "" },
            { prefix: "Neither satisfied nor dissatisfied with: the ", number: 10, suffix: " available" }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", prefix: "Occupation: ", suffix: "", answer: "journalist", answers: ["journalist"] },
      { number: 2, type: "fill_notes", prefix: "Reason for travel today: ", suffix: "", answer: "shopping", answers: ["shopping"] },
      { number: 3, type: "fill_notes", prefix: "Name of station returning to: ", suffix: "", answer: "Staunfirth", answers: ["Staunfirth"] },
      { number: 4, type: "fill_notes", prefix: "Type of ticket purchased: standard ", suffix: " ticket", answer: "return", answers: ["return"] },
      { number: 5, type: "fill_notes", prefix: "Cost of ticket: £", suffix: "", answer: "23.70", answers: ["23.70"] },
      { number: 6, type: "fill_notes", prefix: "Where ticket was bought: ", suffix: "", answer: "online", answers: ["online"] },
      { number: 7, type: "fill_notes", prefix: "Least satisfied with: the ", suffix: " this morning", answer: "delay", answers: ["delay"] },
      { number: 8, type: "fill_notes", prefix: "Most satisfied with: how much ", suffix: " was provided", answer: "information", answers: ["information"] },
      { number: 9, type: "fill_notes", prefix: "Least satisfied with: lack of seats, particularly on the ", suffix: "", answer: "platform", answers: ["platform", "platforms"] },
      { number: 10, type: "fill_notes", prefix: "Neither satisfied nor dissatisfied with: the ", suffix: " available", answer: "parking", answers: ["parking"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Croft Valley Park",
    instructions: "Questions 11–16: Label the map below. Write the correct letter, A–H, next to Questions 11–16.\nQuestions 17 and 18: Choose TWO letters, A–E.\nQuestions 19 and 20: Choose TWO letters, A–E.",
    questionsRange: [11, 20],
    mapImage: "/images/ielts/cam15_test4_listening_map.png",
    mapLetters: ["A", "B", "C", "D", "E", "F", "G", "H"],
    mapInstructions: "Label the map below.\nWrite the correct letter, A–H, next to Questions 11–16.",
    items: [
      { number: 11, type: "map_labeling", question: "café", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "D", answers: ["D"] },
      { number: 12, type: "map_labeling", question: "toilets", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "C", answers: ["C"] },
      { number: 13, type: "map_labeling", question: "formal gardens", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "G", answers: ["G"] },
      { number: 14, type: "map_labeling", question: "outdoor gym", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "H", answers: ["H"] },
      { number: 15, type: "map_labeling", question: "skateboard ramp", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "A", answers: ["A"] },
      { number: 16, type: "map_labeling", question: "wild flowers", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: "E", answers: ["E"] },
      {
        number: 17,
        groupHeader: "Questions 17 and 18\nChoose TWO letters, A–E.",
        type: "choose_two",
        pairNumber: 18,
        question: "What does the speaker say about the adventure playground?",
        options: [
          "A Children must be supervised.",
          "B It costs more in winter.",
          "C Some activities are only for younger children.",
          "D No payment is required.",
          "E It was recently expanded."
        ],
        answer: "A",
        acceptedAnswers: ["A", "D"],
        answers: ["A", "D"]
      },
      {
        number: 18,
        type: "choose_two",
        pairNumber: 17,
        question: "What does the speaker say about the adventure playground? (Second choice)",
        options: [
          "A Children must be supervised.",
          "B It costs more in winter.",
          "C Some activities are only for younger children.",
          "D No payment is required.",
          "E It was recently expanded."
        ],
        answer: "D",
        acceptedAnswers: ["A", "D"],
        answers: ["A", "D"]
      },
      {
        number: 19,
        groupHeader: "Questions 19 and 20\nChoose TWO letters, A–E.",
        type: "choose_two",
        pairNumber: 20,
        question: "What does the speaker say about the glass houses?",
        options: [
          "A They are closed at weekends.",
          "B Volunteers are needed to work there.",
          "C They were badly damaged by fire.",
          "D More money is needed to repair some of the glass.",
          "E Visitors can see palm trees from tropical regions."
        ],
        answer: "A",
        acceptedAnswers: ["A", "C"],
        answers: ["A", "C"]
      },
      {
        number: 20,
        type: "choose_two",
        pairNumber: 19,
        question: "What does the speaker say about the glass houses? (Second choice)",
        options: [
          "A They are closed at weekends.",
          "B Volunteers are needed to work there.",
          "C They were badly damaged by fire.",
          "D More money is needed to repair some of the glass.",
          "E Visitors can see palm trees from tropical regions."
        ],
        answer: "C",
        acceptedAnswers: ["A", "C"],
        answers: ["A", "C"]
      }
    ]
  }
];
