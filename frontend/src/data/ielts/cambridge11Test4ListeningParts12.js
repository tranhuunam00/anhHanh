// Cambridge IELTS 11 Test 4 - Listening Parts 1 & 2 (Pages 80–83)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Stretton Festival",
    instructions: "Questions 1–7: Complete the table below. Write ONE WORD AND/OR A NUMBER for each answer.\nQuestions 8–10: Who is each play suitable for? Write the correct letter, A, B or C, next to Questions 8–10.",
    questionsRange: [1, 10],
    tableBlock: {
      groupTitle: "Questions 1–7",
      instructions: "Complete the table below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
      title: "",
      headers: ["Event", "Cost", "Venue", "Notes"],
      rows: [
        [
          { text: "Jazz band" },
          { text: "Example\nTickets available for £15" },
          { prefix: "The ", number: 1, suffix: " school" },
          { prefix: "Also appearing: Carolyn Hart (plays the ", number: 2, suffix: ")" }
        ],
        [
          { text: "Duck races" },
          { text: "£1 per duck" },
          { prefix: "Start behind the ", number: 3, suffix: "" },
          [
            { prefix: "Prize: tickets for ", number: 4, suffix: " held at the end of the festival." },
            { prefix: "Ducks can be bought in the ", number: 5, suffix: "" }
          ]
        ],
        [
          { text: "Flower show" },
          { text: "Free" },
          { prefix: "", number: 6, suffix: " Hall" },
          { prefix: "Prizes presented at 5 pm by a well-known ", number: 7, suffix: "" }
        ]
      ]
    },
    boxTitle: "Suitability",
    boxOptions: [
      "A mainly for children",
      "B mainly for adults",
      "C suitable for people of all ages"
    ],
    items: [
      { number: 1, type: "fill_table", answers: ["secondary"] },
      { number: 2, type: "fill_table", answers: ["flute"] },
      { number: 3, type: "fill_table", answers: ["cinema"] },
      { number: 4, type: "fill_table", answers: ["concert"] },
      { number: 5, type: "fill_table", answers: ["market"] },
      { number: 6, type: "fill_table", answers: ["Bythwaite"] },
      { number: 7, type: "fill_table", answers: ["actor"] },
      {
        number: 8,
        type: "matching",
        groupHeader: "Questions 8–10\nWho is each play suitable for?\nWrite the correct letter, A, B or C, next to Questions 8–10.\n\nPlays",
        question: "The Mystery of Muldoon",
        answers: ["A"]
      },
      { number: 9, type: "matching", question: "Fire and Flood", answers: ["B"] },
      { number: 10, type: "matching", question: "Silly Sailor", answers: ["C"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Museum Tour",
    instructions: "Questions 11–16: What does the speaker say about each of the following collections? Choose SIX answers from the box and write the correct letter, A–G, next to Questions 11–16.\nQuestions 17–20: Label the plan below. Write the correct letter, A–H, next to Questions 17–20.",
    questionsRange: [11, 20],
    boxTitle: "Comments",
    boxOptions: [
      "A was given by one person",
      "B was recently publicised in the media",
      "C includes some items given by members of the public",
      "D includes some items given by the artists",
      "E includes the most popular exhibits in the museum",
      "F is the largest of its kind in the country",
      "G has had some of its contents relocated"
    ],
    mapImage: "/images/ielts/cam11_test4_listening_map.png",
    mapTitle: "Basement of museum",
    mapInstructions: "Label the plan below.\nWrite the correct letter, A–H, next to Questions 17–20.",
    mapLetters: ["A", "B", "C", "D", "E", "F", "G", "H"],
    items: [
      {
        number: 11,
        type: "matching",
        groupHeader: "Questions 11–16\nWhat does the speaker say about each of the following collections?\nChoose SIX answers from the box and write the correct letter, A–G, next to Questions 11–16.\n\nCollections",
        question: "20th- and 21st-century paintings",
        answers: ["E"]
      },
      { number: 12, type: "matching", question: "19th-century paintings", answers: ["D"] },
      { number: 13, type: "matching", question: "Sculptures", answers: ["G"] },
      { number: 14, type: "matching", question: "'Around the world' exhibition", answers: ["B"] },
      { number: 15, type: "matching", question: "Coins", answers: ["C"] },
      { number: 16, type: "matching", question: "Porcelain and glass", answers: ["A"] },
      { number: 17, type: "map_labeling", question: "restaurant", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["F"] },
      { number: 18, type: "map_labeling", question: "café", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["H"] },
      { number: 19, type: "map_labeling", question: "baby-changing facilities", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["C"] },
      { number: 20, type: "map_labeling", question: "cloakroom", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["B"] }
    ]
  }
];
