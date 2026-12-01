// Cambridge IELTS 14 Test 2 - Listening Parts 3 & 4 (Pages 35–37)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Woolly mammoths on St Paul's Island",
    instructions: "Questions 21–24: Choose the correct letter, A, B or C.\nQuestions 25–30: Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.",
    questionsRange: [21, 30],
    boxTitle: "Actions",
    boxOptions: [
      "A make it more interactive",
      "B reduce visual input",
      "C add personal opinions",
      "D contact one of the researchers",
      "E make detailed notes",
      "F find information online",
      "G check timing",
      "H organise the content more clearly"
    ],
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–24\nChoose the correct letter, A, B or C.\nWoolly mammoths on St Paul's Island",
        question: "How will Rosie and Martin introduce their presentation?",
        options: [
          "A with a drawing of woolly mammoths in their natural habitat",
          "B with a timeline showing when woolly mammoths lived",
          "C with a video clip about woolly mammoths"
        ],
        answers: ["B"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "What was surprising about the mammoth tooth found by Russell Graham?",
        options: [
          "A It was still embedded in the mammoth's jawbone.",
          "B It was from an unknown species of mammoth.",
          "C It was not as old as mammoth remains from elsewhere."
        ],
        answers: ["C"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "The students will use an animated diagram to demonstrate how the mammoths",
        options: [
          "A became isolated on the island.",
          "B spread from the island to other areas.",
          "C coexisted with other animals on the island."
        ],
        answers: ["A"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "According to Martin, what is unusual about the date of the mammoths' extinction on the island?",
        options: [
          "A how exact it is",
          "B how early it is",
          "C how it was established"
        ],
        answers: ["A"]
      },
      {
        number: 25,
        type: "matching",
        groupHeader: "Questions 25–30\nWhat action will the students take for each of the following sections of their presentation?\nChoose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.\nSections of presentation",
        question: "Introduction",
        options: ["A", "B", "C", "D", "E", "F", "G", "H"],
        answers: ["E"]
      },
      { number: 26, type: "matching", question: "Discovery of the mammoth tooth", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["D"] },
      { number: 27, type: "matching", question: "Initial questions asked by the researchers", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["A"] },
      { number: 28, type: "matching", question: "Further research carried out on the island", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["H"] },
      { number: 29, type: "matching", question: "Findings and possible explanations", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["G"] },
      { number: 30, type: "matching", question: "Relevance to the present day", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["C"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: The history of weather forecasting",
    instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "The history of weather forecasting",
      sections: [
        {
          heading: "Ancient cultures",
          lines: [
            { text: "• many cultures believed that floods and other disasters were involved in the creation of the world" },
            { prefix: "• many cultures invented ", number: 31, suffix: " and other ceremonies to make the weather gods friendly" },
            { prefix: "• people needed to observe and interpret the sky to ensure their ", number: 32, suffix: "" },
            { prefix: "• around 650 BC, Babylonians started forecasting, using weather phenomena such as ", number: 33, suffix: "" },
            { prefix: "• by 300 BC, the Chinese had a calendar made up of a number of ", number: 34, suffix: " connected with the weather" }
          ]
        },
        {
          heading: "Ancient Greeks",
          lines: [
            { text: "• a more scientific approach" },
            { text: "• Aristotle tried to explain the formation of various weather phenomena" },
            { prefix: "• Aristotle also described haloes and ", number: 35, suffix: "" }
          ]
        },
        {
          heading: "Middle Ages",
          lines: [
            { text: "• Aristotle's work considered accurate" },
            { prefix: "• many proverbs, e.g. about the significance of the colour of the ", number: 36, suffix: ", passed on accurate information." }
          ]
        },
        {
          heading: "15th–19th centuries",
          lines: [
            { prefix: "• 15th century: scientists recognised value of ", number: 37, suffix: " for the first time" },
            { prefix: "• Galileo invented the ", number: 38, suffix: "" },
            { text: "• Pascal showed relationship between atmospheric pressure and altitude" },
            { text: "• from the 17th century, scientists could measure atmospheric pressure and temperature" },
            { prefix: "• 18th century: Franklin identified the movement of ", number: 39, suffix: "" },
            { prefix: "• 19th century: data from different locations could be sent to the same place by ", number: 40, suffix: "" }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["dances"] },
      { number: 32, type: "fill_notes", answers: ["survival"] },
      { number: 33, type: "fill_notes", answers: ["clouds"] },
      { number: 34, type: "fill_notes", answers: ["festivals"] },
      { number: 35, type: "fill_notes", answers: ["comets"] },
      { number: 36, type: "fill_notes", answers: ["sky"] },
      { number: 37, type: "fill_notes", answers: ["instruments"] },
      { number: 38, type: "fill_notes", answers: ["thermometer"] },
      { number: 39, type: "fill_notes", answers: ["storms"] },
      { number: 40, type: "fill_notes", answers: ["telegraph"] }
    ]
  }
];
