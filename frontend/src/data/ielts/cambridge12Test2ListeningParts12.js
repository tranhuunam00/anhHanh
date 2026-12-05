// Cambridge IELTS 12 Test 2 (Book Test 6) - Listening Parts 1 & 2 (Pages 30–32)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Events during Kenton Festival",
    instructions: "Questions 1–10\nComplete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "Events during Kenton Festival",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Example\nStart date: 16th May", noBullet: true }
          ]
        },
        {
          heading: "Opening ceremony (first day)",
          lines: [
            { prefix: "In town centre, starting at ", number: 1, suffix: "" },
            { text: "The mayor will make a speech", noMarker: true, indent: true },
            { prefix: "A ", number: 2, suffix: " will perform", noMarker: true, indent: true },
            {
              segments: [
                { prefix: "Performance of a ", number: 3, suffix: " about Helen Tungate (" },
                { prefix: "a ", number: 4, suffix: ")" }
              ]
            },
            { prefix: "Evening fireworks display situated across the ", number: 5, suffix: "", noMarker: true, indent: true }
          ]
        },
        {
          heading: "Other events",
          lines: [
            { prefix: "Videos about relationships that children have with their ", number: 6, suffix: "" },
            { prefix: "Venue: ", number: 7, suffix: " House", noMarker: true, indent: true },
            { prefix: "Performance of ", number: 8, suffix: " dances" },
            { prefix: "Venue: the ", number: 9, suffix: " market in the town centre", noMarker: true, indent: true },
            { text: "Time: 2 and 5 pm every day except 1st day of festival", noMarker: true, indent: true },
            { text: "Several professional concerts and one by children" },
            { text: "Venue: library", noMarker: true, indent: true },
            { text: "Time: 6.30 pm on the 18th", noMarker: true, indent: true },
            { prefix: "Tickets available online from festival box office and from shops which have the festival ", number: 10, suffix: " in their windows", noBullet: true }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["2.45", "2:45"] },
      { number: 2, type: "fill_notes", answers: ["band"] },
      { number: 3, type: "fill_notes", answers: ["play"] },
      { number: 4, type: "fill_notes", answers: ["scientist"] },
      { number: 5, type: "fill_notes", answers: ["river"] },
      { number: 6, type: "fill_notes", answers: ["grandparents"] },
      { number: 7, type: "fill_notes", answers: ["Handsworth"] },
      { number: 8, type: "fill_notes", answers: ["traditional"] },
      { number: 9, type: "fill_notes", answers: ["outdoor"] },
      { number: 10, type: "fill_notes", answers: ["logo"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Theatre trip to Munich",
    instructions: "Questions 11–15: Choose the correct letter, A, B or C.\nQuestions 16–20: What does the man say about the play on each of the following days? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.",
    questionsRange: [11, 20],
    boxTitle: "Comments",
    boxOptions: [
      "A The playwright will be present.",
      "B The play was written to celebrate an anniversary.",
      "C The play will be performed inside a historic building.",
      "D The play will be accompanied by live music.",
      "E The play will be performed outdoors.",
      "F The play will be performed for the first time.",
      "G The performance will be attended by officials from the town."
    ],
    items: [
      {
        number: 11,
        type: "multiple_choice",
        groupHeader: "Questions 11–15\nChoose the correct letter, A, B or C.\n\nTheatre trip to Munich",
        question: "When the group meet at the airport they will have",
        options: [
          "A breakfast.",
          "B coffee.",
          "C lunch."
        ],
        answers: ["B"]
      },
      {
        number: 12,
        type: "multiple_choice",
        question: "The group will be met at Munich Airport by",
        options: [
          "A an employee at the National Theatre.",
          "B a theatre manager.",
          "C a tour operator."
        ],
        answers: ["C"]
      },
      {
        number: 13,
        type: "multiple_choice",
        question: "How much will they pay per night for a double room at the hotel?",
        options: [
          "A 110 euros",
          "B 120 euros",
          "C 150 euros"
        ],
        answers: ["A"]
      },
      {
        number: 14,
        type: "multiple_choice",
        question: "What type of restaurant will they go to on Tuesday evening?",
        options: [
          "A an Italian restaurant",
          "B a Lebanese restaurant",
          "C a typical restaurant of the region"
        ],
        answers: ["B"]
      },
      {
        number: 15,
        type: "multiple_choice",
        question: "Who will they meet on Wednesday afternoon?",
        options: [
          "A an actor",
          "B a playwright",
          "C a theatre director"
        ],
        answers: ["C"]
      },
      {
        number: 16,
        type: "matching",
        groupHeader: "Questions 16–20\nWhat does the man say about the play on each of the following days?\nChoose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.\n\nDays",
        question: "Wednesday",
        answers: ["F"]
      },
      { number: 17, type: "matching", question: "Thursday", answers: ["B"] },
      { number: 18, type: "matching", question: "Friday", answers: ["E"] },
      { number: 19, type: "matching", question: "Saturday", answers: ["G"] },
      { number: 20, type: "matching", question: "Monday", answers: ["C"] }
    ]
  }
];
