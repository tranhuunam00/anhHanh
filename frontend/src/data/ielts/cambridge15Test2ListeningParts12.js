// Cambridge IELTS 15 Test 2 - Listening Parts 1 & 2 (Pages 31–33)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Festival Information",
    instructions: "Questions 1–4: Complete the table below. Write ONE WORD ONLY for each answer.\nQuestions 5–10: Complete the notes below. Write ONE WORD ONLY for each answer.",
    questionsRange: [1, 10],
    tableBlock: {
      groupTitle: "Questions 1–4",
      instructions: "Complete the table below.\nWrite ONE WORD ONLY for each answer.",
      title: "Festival information",
      headers: ["Date", "Type of event", "Details"],
      rows: [
        ["17th", "a concert", "performers from Canada"],
        ["18th", "a ballet", { prefix: "company called ", number: 1, suffix: "" }],
        [
          "19th–20th\n(afternoon)",
          "a play",
          { prefix: "type of play: a comedy called Jemima\nhas had a good ", number: 2, suffix: "" }
        ],
        [
          "20th (evening)",
          { prefix: "a ", number: 3, suffix: " show" },
          { prefix: "show is called ", number: 4, suffix: "" }
        ]
      ]
    },
    noteBlock: {
      groupTitle: "Questions 5–10",
      instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
      sections: [
        {
          heading: "Workshops",
          lines: [
            { prefix: "Making ", number: 5, suffix: " food" },
            { prefix: "(children only) Making ", number: 6, suffix: "" },
            { prefix: "(adults only) Making toys from ", number: 7, suffix: " using various tools" }
          ]
        },
        {
          heading: "Outdoor activities",
          lines: [
            { prefix: "Swimming in the ", number: 8, suffix: "" },
            { prefix: "Walking in the woods, led by an expert on ", number: 9, suffix: "" },
            { prefix: "See the festival organiser's ", number: 10, suffix: " for more information", noBullet: true }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_table", prefix: "company called ", suffix: "", answer: "Eustatis", answers: ["Eustatis"] },
      { number: 2, type: "fill_table", prefix: "has had a good ", suffix: "", answer: "review", answers: ["review"] },
      { number: 3, type: "fill_table", prefix: "a ", suffix: " show", answer: "dance", answers: ["dance"] },
      { number: 4, type: "fill_table", prefix: "show is called ", suffix: "", answer: "Chat", answers: ["Chat"] },
      { number: 5, type: "fill_notes", prefix: "Making ", suffix: " food", answer: "healthy", answers: ["healthy"] },
      { number: 6, type: "fill_notes", prefix: "(children only) Making ", suffix: "", answer: "posters", answers: ["posters"] },
      { number: 7, type: "fill_notes", prefix: "(adults only) Making toys from ", suffix: " using various tools", answer: "wood", answers: ["wood"] },
      { number: 8, type: "fill_notes", prefix: "Swimming in the ", suffix: "", answer: "lake", answers: ["lake"] },
      { number: 9, type: "fill_notes", prefix: "Walking in the woods, led by an expert on ", suffix: "", answer: "insects", answers: ["insects"] },
      { number: 10, type: "fill_notes", prefix: "See the festival organiser's ", suffix: " for more information", answer: "blog", answers: ["blog"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Minster Park",
    instructions: "Questions 11–14: Choose the correct letter, A, B or C.\nQuestions 15–20: Label the map below. Write the correct letter, A–I, next to Questions 15–20.",
    questionsRange: [11, 20],
    mapImage: "/images/ielts/cam15_test2_listening_map.png",
    mapLetters: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    mapInstructions: "Label the map below.\nWrite the correct letter, A–I, next to Questions 15–20.",
    items: [
      {
        number: 11,
        groupHeader: "Questions 11–14\nChoose the correct letter, A, B or C.\nMinster Park",
        type: "multiple_choice",
        sectionTitle: "Minster Park",
        question: "The park was originally established",
        options: [
          "A as an amenity provided by the city council.",
          "B as land belonging to a private house.",
          "C as a shared area set up by the local community."
        ],
        answer: "C",
        answers: ["C"]
      },
      {
        number: 12,
        type: "multiple_choice",
        question: "Why is there a statue of Diane Gosforth in the park?",
        options: [
          "A She was a resident who helped to lead a campaign.",
          "B She was a council member responsible for giving the public access.",
          "C She was a senior worker at the park for many years."
        ],
        answer: "A",
        answers: ["A"]
      },
      {
        number: 13,
        type: "multiple_choice",
        question: "During the First World War, the park was mainly used for",
        options: [
          "A exercises by troops.",
          "B growing vegetables.",
          "C public meetings."
        ],
        answer: "B",
        answers: ["B"]
      },
      {
        number: 14,
        type: "multiple_choice",
        question: "When did the physical transformation of the park begin?",
        options: [
          "A 2013",
          "B 2015",
          "C 2016"
        ],
        answer: "C",
        answers: ["C"]
      },
      { number: 15, type: "map_labeling", question: "statue of Diane Gosforth", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: "E", answers: ["E"] },
      { number: 16, type: "map_labeling", question: "wooden sculptures", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: "C", answers: ["C"] },
      { number: 17, type: "map_labeling", question: "playground", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: "B", answers: ["B"] },
      { number: 18, type: "map_labeling", question: "maze", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: "A", answers: ["A"] },
      { number: 19, type: "map_labeling", question: "tennis courts", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: "G", answers: ["G"] },
      { number: 20, type: "map_labeling", question: "fitness area", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: "D", answers: ["D"] }
    ]
  }
];
