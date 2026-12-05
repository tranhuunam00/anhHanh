// Cambridge IELTS 13 Test 1 - Listening Parts 1 & 2 (Pages 10–12)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Cookery Classes",
    instructions: "Questions 1–10\nComplete the table below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    tableBlock: {
      title: "COOKERY CLASSES",
      headers: ["Cookery Class", "Focus", "Other Information"],
      rows: [
        [
          { text: "Example\nThe Food Studio" },
          { prefix: "how to ", number: 1, suffix: "\nand cook with seasonal products" },
          [
            { text: "• small classes" },
            { prefix: "• also offers ", number: 2, suffix: " classes" },
            { prefix: "• clients who return get a ", number: 3, suffix: " discount" }
          ]
        ],
        [
          { text: "Bond's Cookery School" },
          { prefix: "food that\nis ", number: 4, suffix: "" },
          [
            { prefix: "• includes recipes to strengthen your ", number: 5, suffix: "" },
            { prefix: "• they have a free ", number: 6, suffix: " every Thursday" }
          ]
        ],
        [
          { prefix: "The\n", number: 7, suffix: "\nCentre" },
          { prefix: "mainly ", number: 8, suffix: "\nfood" },
          [
            { prefix: "• located near the ", number: 9, suffix: "" },
            { prefix: "• a special course in skills with a ", number: 10, suffix: " is sometimes available" }
          ]
        ]
      ]
    },
    items: [
      { number: 1, type: "fill_table", answers: ["choose"] },
      { number: 2, type: "fill_table", answers: ["private"] },
      { number: 3, type: "fill_table", answers: ["20", "20%", "twenty percent", "20 percent"] },
      { number: 4, type: "fill_table", answers: ["healthy"] },
      { number: 5, type: "fill_table", answers: ["bones"] },
      { number: 6, type: "fill_table", answers: ["lecture"] },
      { number: 7, type: "fill_table", answers: ["Arretsa"] },
      { number: 8, type: "fill_table", answers: ["vegetarian"] },
      { number: 9, type: "fill_table", answers: ["market"] },
      { number: 10, type: "fill_table", answers: ["knife"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Traffic Changes in Granford",
    instructions: "Questions 11–13: Choose the correct letter, A, B or C.\nQuestions 14–20: Label the map below. Write the correct letter, A–I, next to Questions 14–20.",
    questionsRange: [11, 20],
    mapImage: "/images/ielts/cam13_test1_listening_map.png",
    mapTitle: "Proposed traffic changes in Granford",
    mapInstructions: "Label the map below.\nWrite the correct letter, A–I, next to Questions 14–20.",
    mapLetters: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    items: [
      {
        number: 11,
        type: "multiple_choice",
        groupHeader: "Questions 11–13\nChoose the correct letter, A, B or C.\n\nTraffic Changes in Granford",
        question: "Why are changes needed to traffic systems in Granford?",
        options: [
          "A The number of traffic accidents has risen.",
          "B The amount of traffic on the roads has increased.",
          "C The types of vehicles on the roads have changed."
        ],
        answers: ["B"]
      },
      {
        number: 12,
        type: "multiple_choice",
        question: "In a survey, local residents particularly complained about",
        options: [
          "A dangerous driving by parents.",
          "B pollution from trucks and lorries.",
          "C inconvenience from parked cars."
        ],
        answers: ["C"]
      },
      {
        number: 13,
        type: "multiple_choice",
        question: "According to the speaker, one problem with the new regulations will be",
        options: [
          "A raising money to pay for them.",
          "B finding a way to make people follow them.",
          "C getting the support of the police."
        ],
        answers: ["B"]
      },
      { number: 14, type: "map_labeling", question: "New traffic lights", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["E"] },
      { number: 15, type: "map_labeling", question: "Pedestrian crossing", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["D"] },
      { number: 16, type: "map_labeling", question: "Parking allowed", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["B"] },
      { number: 17, type: "map_labeling", question: "New 'No Parking' sign", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["G"] },
      { number: 18, type: "map_labeling", question: "New disabled parking spaces", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["C"] },
      { number: 19, type: "map_labeling", question: "Widened pavement", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["H"] },
      { number: 20, type: "map_labeling", question: "Lorry loading/unloading restrictions", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["I"] }
    ]
  }
];
