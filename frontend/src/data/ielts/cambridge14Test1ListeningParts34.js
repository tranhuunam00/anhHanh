// Cambridge IELTS 14 Test 1 - Listening Parts 3 & 4 (Pages 13–15)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Cities built by the sea",
    instructions: "Questions 21–25: Choose the correct letter, A, B or C.\nQuestions 26–30: Choose FIVE answers from the box and write the correct letter, A–G.",
    questionsRange: [21, 30],
    boxTitle: "Decisions",
    boxOptions: [
      "A use visuals",
      "B keep it short",
      "C involve other students",
      "D check the information is accurate",
      "E provide a handout",
      "F focus on one example",
      "G do online research"
    ],
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–25\nChoose the correct letter, A, B or C.\nCities built by the sea",
        question: "Carla and Rob were surprised to learn that coastal cities",
        options: [
          "A contain nearly half the world's population.",
          "B include most of the world's largest cities.",
          "C are growing twice as fast as other cities."
        ],
        answers: ["B"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "According to Rob, building coastal cities near to rivers",
        options: [
          "A may bring pollution to the cities.",
          "B may reduce the land available for agriculture.",
          "C may mean the countryside is spoiled by industry."
        ],
        answers: ["A"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "What mistake was made when building water drainage channels in Miami in the 1950s?",
        options: [
          "A There were not enough of them.",
          "B They were made of unsuitable materials.",
          "C They did not allow for the effects of climate change."
        ],
        answers: ["C"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "What do Rob and Carla think that the authorities in Miami should do immediately?",
        options: [
          "A take measures to restore ecosystems",
          "B pay for a new flood prevention system",
          "C stop disposing of waste materials into the ocean"
        ],
        answers: ["B"]
      },
      {
        number: 25,
        type: "multiple_choice",
        question: "What do they agree should be the priority for international action?",
        options: [
          "A greater coordination of activities",
          "B more sharing of information",
          "C agreement on shared policies"
        ],
        answers: ["A"]
      },
      {
        number: 26,
        type: "matching",
        groupHeader: "Questions 26–30\nWhat decision do the students make about each of the following parts of their presentation?\nChoose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.\nParts of the presentation",
        question: "Historical background",
        options: ["A", "B", "C", "D", "E", "F", "G"],
        answers: ["B"]
      },
      { number: 27, type: "matching", question: "Geographical factors", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["A"] },
      { number: 28, type: "matching", question: "Past mistakes", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["F"] },
      { number: 29, type: "matching", question: "Future risks", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["G"] },
      { number: 30, type: "matching", question: "International implications", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["C"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Marine renewable energy (ocean energy)",
    instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Marine renewable energy (ocean energy)",
      sections: [
        {
          heading: "Introduction",
          noBullets: true,
          lines: [
            { prefix: "More energy required because of growth in population and ", number: 31, suffix: "" },
            { text: "What's needed: renewable energy sources" },
            { text: "• methods that won't create pollution", noBullet: false }
          ]
        },
        {
          heading: "Wave energy",
          noBullets: true,
          lines: [
            { prefix: "Advantage: waves provide a ", number: 32, suffix: " source of renewable energy" },
            { text: "Electricity can be generated using offshore or onshore systems" },
            { text: "Onshore systems may use a reservoir" },
            { text: "Problems:", noBullet: true },
            { prefix: "• waves can move in any ", number: 33, suffix: "", noBullet: false },
            { prefix: "• movement of sand, etc. on the ", number: 34, suffix: " of the ocean may be affected", noBullet: false }
          ]
        },
        {
          heading: "Tidal energy",
          lines: [
            { prefix: "Tides are more ", number: 35, suffix: " than waves", noBullet: true },
            { text: "Planned tidal lagoon in Wales:", noBullet: true },
            { prefix: "• will be created in a ", number: 36, suffix: " at Swansea" },
            { text: "• breakwater (dam) containing 16 turbines" },
            { text: "• rising tide forces water through turbines, generating electricity" },
            { prefix: "• stored water is released through ", number: 37, suffix: ", driving the turbines in the reverse direction" },
            { text: "Advantages:", noBullet: true },
            { text: "• not dependent on weather" },
            { prefix: "• no ", number: 38, suffix: " is required to make it work" },
            { prefix: "• likely to create a number of ", number: 39, suffix: "" },
            { text: "Problem:", noBullet: true },
            { prefix: "• may harm fish and birds, e.g. by affecting ", number: 40, suffix: " and building up silt" }
          ]
        },
        {
          heading: "Ocean thermal energy conversion",
          noBullets: true,
          lines: [
            { text: "Uses a difference in temperature between the surface and lower levels" },
            { text: "Water brought to the surface in a pipe" }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["industry"] },
      { number: 32, type: "fill_notes", answers: ["constant"] },
      { number: 33, type: "fill_notes", answers: ["direction"] },
      { number: 34, type: "fill_notes", answers: ["floor"] },
      { number: 35, type: "fill_notes", answers: ["predictable"] },
      { number: 36, type: "fill_notes", answers: ["bay"] },
      { number: 37, type: "fill_notes", answers: ["gates"] },
      { number: 38, type: "fill_notes", answers: ["fuel"] },
      { number: 39, type: "fill_notes", answers: ["jobs"] },
      { number: 40, type: "fill_notes", answers: ["migration"] }
    ]
  }
];
