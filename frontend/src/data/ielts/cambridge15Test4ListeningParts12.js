// Cambridge IELTS 15 Test 4 - Listening Parts 1 & 2 (Pages 74–76)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Customer Satisfaction Survey",
    instructions: "Complete the form below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    formBlock: {
      title: "Customer Satisfaction Survey",
      sections: [
        {
          heading: "Customer details",
          rows: [
            { label: "Name:", value: "Sophie Bird" },
            { label: "Occupation:", number: 1, prefix: "", suffix: "" },
            { label: "Reason for travel today:", number: 2, prefix: "", suffix: "" }
          ]
        },
        {
          heading: "Journey information",
          rows: [
            { label: "Name of station returning to:", number: 3, prefix: "", suffix: "" },
            { label: "Type of ticket purchased:", number: 4, prefix: "standard ", suffix: " ticket" },
            { label: "Cost of ticket:", number: 5, prefix: "£", suffix: "" },
            { label: "When ticket was purchased:", value: "yesterday" },
            { label: "Where ticket was bought:", number: 6, prefix: "", suffix: "" }
          ]
        },
        {
          heading: "Satisfaction with journey",
          rows: [
            { label: "Most satisfied with:", value: "the wifi" },
            { label: "Least satisfied with:", number: 7, prefix: "the ", suffix: " this morning" }
          ]
        },
        {
          heading: "Satisfaction with station facilities",
          rows: [
            { label: "Most satisfied with:", number: 8, prefix: "how much ", suffix: " was provided" },
            { label: "Least satisfied with:", number: 9, prefix: "lack of seats, particularly on the ", suffix: "" },
            { label: "Neither satisfied nor dissatisfied with:", number: 10, prefix: "the ", suffix: " available" }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", prefix: "Occupation: ", suffix: "", answer: "journalist", answers: ["journalist"] },
      { number: 2, type: "fill_notes", prefix: "Reason for travel today: ", suffix: "", answer: "shopping", answers: ["shopping"] },
      { number: 3, type: "fill_notes", prefix: "Name of station returning to: ", suffix: "", answer: "Staunfirth", answers: ["Staunfirth"] },
      { number: 4, type: "fill_notes", prefix: "standard ", suffix: " ticket", answer: "return", answers: ["return"] },
      { number: 5, type: "fill_notes", prefix: "Cost of ticket: £", suffix: "", answer: "23.70", answers: ["23.70"] },
      { number: 6, type: "fill_notes", prefix: "Where ticket was bought: ", suffix: "", answer: "online", answers: ["online"] },
      { number: 7, type: "fill_notes", prefix: "the ", suffix: " this morning", answer: "delay", answers: ["delay"] },
      { number: 8, type: "fill_notes", prefix: "how much ", suffix: " was provided", answer: "information", answers: ["information"] },
      { number: 9, type: "fill_notes", prefix: "lack of seats, particularly on the ", suffix: "", answer: "platform", answers: ["platform", "platforms"] },
      { number: 10, type: "fill_notes", prefix: "the ", suffix: " available", answer: "parking", answers: ["parking"] }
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
