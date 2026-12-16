// Cambridge IELTS 11 Test 3 - Listening Parts 1 & 2 (Pages 57–60)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Free activities in the Burnham area",
    instructions: "Questions 1–6: Choose the correct letter, A, B or C.\nQuestions 7–10: Complete the sentences below. Write ONE WORD ONLY for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      groupTitle: "Questions 7–10",
      instructions: "Complete the sentences below.\nWrite ONE WORD ONLY for each answer.",
      title: "Paxton Nature Reserve",
      sections: [
        {
          heading: "",
          lines: [
            { prefix: "Paxton is a good place for seeing rare ", number: 7, suffix: " all year round.", noBullet: true },
            { prefix: "This is a particularly good time for seeing certain unusual ", number: 8, suffix: ".", noBullet: true },
            { prefix: "Visitors will be able to learn about ", number: 9, suffix: " and then collect some.", noBullet: true },
            { prefix: "Part of the ", number: 10, suffix: " has been made suitable for swimming.", noBullet: true }
          ]
        }
      ]
    },
    items: [
      {
        number: 1,
        type: "multiple_choice",
        groupHeader: "Questions 1–6\nChoose the correct letter, A, B or C.\n\nFree activities in the Burnham area\nExample: The caller wants to find out about events on C (29 June).",
        question: "The 'Family Welcome' event in the art gallery begins at",
        options: [
          "A 10 am.",
          "B 10.30 am.",
          "C 2 pm."
        ],
        answers: ["B"]
      },
      {
        number: 2,
        type: "multiple_choice",
        question: "The film that is now shown in the 'Family Welcome' event is about",
        options: [
          "A sculpture.",
          "B painting.",
          "C ceramics."
        ],
        answers: ["C"]
      },
      {
        number: 3,
        type: "multiple_choice",
        question: "When do most of the free concerts take place?",
        options: [
          "A in the morning",
          "B at lunchtime",
          "C in the evening"
        ],
        answers: ["B"]
      },
      {
        number: 4,
        type: "multiple_choice",
        question: "Where will the 4 pm concert of Latin American music take place?",
        options: [
          "A in a museum",
          "B in a theatre",
          "C in a library"
        ],
        answers: ["A"]
      },
      {
        number: 5,
        type: "multiple_choice",
        question: "The boat race begins at",
        options: [
          "A Summer Pool.",
          "B Charlesworth Bridge.",
          "C Offord Marina."
        ],
        answers: ["C"]
      },
      {
        number: 6,
        type: "multiple_choice",
        question: "One of the boat race teams",
        options: [
          "A won a regional competition earlier this year.",
          "B has represented the region in a national competition.",
          "C has won several regional competitions."
        ],
        answers: ["A"]
      },
      { number: 7, type: "fill_notes", answers: ["birds"] },
      { number: 8, type: "fill_notes", answers: ["flowers"] },
      { number: 9, type: "fill_notes", answers: ["mushrooms"] },
      { number: 10, type: "fill_notes", answers: ["river"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Changes in Barford over the last 50 years",
    instructions: "Questions 11–15: Choose the correct letter, A, B or C.\nQuestions 16–20: What is planned for each of the following facilities? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.",
    questionsRange: [11, 20],
    boxTitle: "Plans",
    boxOptions: [
      "A It will move to a new location.",
      "B It will have its opening hours extended.",
      "C It will be refurbished.",
      "D It will be used for a different purpose.",
      "E It will have its opening hours reduced.",
      "F It will have new management.",
      "G It will be expanded."
    ],
    items: [
      {
        number: 11,
        type: "multiple_choice",
        groupHeader: "Questions 11–15\nChoose the correct letter, A, B or C.\n\nChanges in Barford over the last 50 years",
        question: "In Shona's opinion, why do fewer people use buses in Barford these days?",
        options: [
          "A The buses are old and uncomfortable.",
          "B Fares have gone up too much.",
          "C There are not so many bus routes."
        ],
        answers: ["C"]
      },
      {
        number: 12,
        type: "multiple_choice",
        question: "What change in the road network is known to have benefited the town most?",
        options: [
          "A the construction of a bypass",
          "B the development of cycle paths",
          "C the banning of cars from certain streets"
        ],
        answers: ["B"]
      },
      {
        number: 13,
        type: "multiple_choice",
        question: "What is the problem affecting shopping in the town centre?",
        options: [
          "A lack of parking spaces",
          "B lack of major retailers",
          "C lack of restaurants and cafés"
        ],
        answers: ["B"]
      },
      {
        number: 14,
        type: "multiple_choice",
        question: "What does Shona say about medical facilities in Barford?",
        options: [
          "A There is no hospital.",
          "B New medical practices are planned.",
          "C The number of dentists is too low."
        ],
        answers: ["A"]
      },
      {
        number: 15,
        type: "multiple_choice",
        question: "The largest number of people are employed in",
        options: [
          "A manufacturing.",
          "B services.",
          "C education."
        ],
        answers: ["C"]
      },
      {
        number: 16,
        type: "matching",
        groupHeader: "Questions 16–20\nWhat is planned for each of the following facilities?\nChoose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.\n\nFacilities",
        question: "railway station car park",
        answers: ["G"]
      },
      { number: 17, type: "matching", question: "cinema", answers: ["A"] },
      { number: 18, type: "matching", question: "indoor market", answers: ["C"] },
      { number: 19, type: "matching", question: "library", answers: ["B"] },
      { number: 20, type: "matching", question: "nature reserve", answers: ["F"] }
    ]
  }
];
