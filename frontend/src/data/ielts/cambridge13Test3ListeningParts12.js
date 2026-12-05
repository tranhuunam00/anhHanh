// Cambridge IELTS 13 Test 3 - Listening Parts 1 & 2 (Pages 54–56)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Moving to Banford City",
    instructions: "Questions 1–10\nComplete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "Moving to Banford City",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Example\nLinda recommends living in suburb of: Dalton", noBullet: true }
          ]
        },
        {
          heading: "Accommodation",
          lines: [
            { prefix: "Average rent: £", number: 1, suffix: " a month" }
          ]
        },
        {
          heading: "Transport",
          lines: [
            { prefix: "Linda travels to work by ", number: 2, suffix: "" },
            { prefix: "Limited ", number: 3, suffix: " in city centre" },
            { prefix: "Trains to London every ", number: 4, suffix: " minutes" },
            { prefix: "Poor train service at ", number: 5, suffix: "" }
          ]
        },
        {
          heading: "Advantages of living in Banford",
          lines: [
            { prefix: "New ", number: 6, suffix: " opened recently" },
            { prefix: "", number: 7, suffix: " has excellent reputation" },
            { prefix: "Good ", number: 8, suffix: " on Bridge Street" }
          ]
        },
        {
          heading: "Meet Linda",
          lines: [
            { prefix: "Meet Linda on ", number: 9, suffix: " after 5.30 pm" },
            { prefix: "In the ", number: 10, suffix: " opposite the station" }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["850", "£850"] },
      { number: 2, type: "fill_notes", answers: ["bike", "bicycle"] },
      { number: 3, type: "fill_notes", answers: ["parking"] },
      { number: 4, type: "fill_notes", answers: ["30", "thirty"] },
      { number: 5, type: "fill_notes", answers: ["weekend", "weekends"] },
      { number: 6, type: "fill_notes", answers: ["cinema"] },
      { number: 7, type: "fill_notes", answers: ["hospital"] },
      { number: 8, type: "fill_notes", answers: ["dentist"] },
      { number: 9, type: "fill_notes", answers: ["Thursday"] },
      { number: 10, type: "fill_notes", answers: ["café", "cafe"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Physical activities",
    instructions: "Questions 11–16: What advantage does the speaker mention for each of the following physical activities?\nQuestions 17–20: Choose TWO letters, A–E.",
    questionsRange: [11, 20],
    boxTitle: "Advantages",
    boxOptions: [
      "A not dependent on season",
      "B enjoyable",
      "C low risk of injury",
      "D fitness level unimportant",
      "E sociable",
      "F fast results",
      "G motivating"
    ],
    items: [
      {
        number: 11,
        type: "matching",
        groupHeader: "Questions 11–16\nWhat advantage does the speaker mention for each of the following physical activities?\nChoose SIX answers from the box and write the correct letter, A–G, next to Questions 11–16.\n\nPhysical activities",
        question: "using a gym",
        answers: ["F"]
      },
      { number: 12, type: "matching", question: "running", answers: ["D"] },
      { number: 13, type: "matching", question: "swimming", answers: ["A"] },
      { number: 14, type: "matching", question: "cycling", answers: ["B"] },
      { number: 15, type: "matching", question: "doing yoga", answers: ["C"] },
      { number: 16, type: "matching", question: "training with a personal trainer", answers: ["G"] },
      {
        number: 17,
        type: "choose_two",
        pairNumber: 18,
        groupHeader: "Questions 17 and 18\nChoose TWO letters, A–E.",
        question: "For which TWO reasons does the speaker say people give up going to the gym?",
        options: [
          "A lack of time",
          "B loss of confidence",
          "C too much effort required",
          "D high costs",
          "E feeling less successful than others"
        ],
        answers: ["B", "C"]
      },
      {
        number: 18,
        type: "choose_two",
        pairNumber: 17,
        answers: ["B", "C"]
      },
      {
        number: 19,
        type: "choose_two",
        pairNumber: 20,
        groupHeader: "Questions 19 and 20\nChoose TWO letters, A–E.",
        question: "Which TWO pieces of advice does the speaker give for setting goals?",
        options: [
          "A write goals down",
          "B have achievable aims",
          "C set a time limit",
          "D give yourself rewards",
          "E challenge yourself"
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
