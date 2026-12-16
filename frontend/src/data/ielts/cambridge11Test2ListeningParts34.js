// Cambridge IELTS 11 Test 2 - Listening Parts 3 & 4 (Pages 37–40)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Rocky Bay field trip",
    instructions: "Questions 21–26: Choose the correct letter, A, B or C.\nQuestions 27 and 28: Choose TWO letters, A–E.\nQuestions 29 and 30: Choose TWO letters, A–E.",
    questionsRange: [21, 30],
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–26\nChoose the correct letter, A, B or C.\n\nRocky Bay field trip",
        question: "What do the students agree should be included in their aims?",
        options: [
          "A factors affecting where organisms live",
          "B the need to preserve endangered species",
          "C techniques for classifying different organisms"
        ],
        answers: ["A"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "What equipment did they forget to take on the Field Trip?",
        options: [
          "A string",
          "B a compass",
          "C a ruler"
        ],
        answers: ["A"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "In Helen's procedure section, Colin suggests a change in",
        options: [
          "A the order in which information is given.",
          "B the way the information is divided up.",
          "C the amount of information provided."
        ],
        answers: ["C"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "What do they say about the method they used to measure wave speed?",
        options: [
          "A It provided accurate results.",
          "B It was simple to carry out.",
          "C It required special equipment."
        ],
        answers: ["B"]
      },
      {
        number: 25,
        type: "multiple_choice",
        question: "What mistake did Helen make when first drawing the map?",
        options: [
          "A She chose the wrong scale.",
          "B She stood in the wrong place.",
          "C She did it at the wrong time."
        ],
        answers: ["B"]
      },
      {
        number: 26,
        type: "multiple_choice",
        question: "What do they decide to do next with their map?",
        options: [
          "A scan it onto a computer",
          "B check it using photographs",
          "C add information from the internet"
        ],
        answers: ["B"]
      },
      {
        number: 27,
        type: "choose_two",
        pairNumber: 28,
        groupHeader: "Questions 27 and 28\nChoose TWO letters, A–E.",
        question: "Which TWO problems affecting organisms in the splash zone are mentioned?",
        options: [
          "A lack of water",
          "B strong winds",
          "C lack of food",
          "D high temperatures",
          "E large waves"
        ],
        answers: ["A", "D"]
      },
      { number: 28, type: "choose_two", pairNumber: 27, answers: ["A", "D"] },
      {
        number: 29,
        type: "choose_two",
        pairNumber: 30,
        groupHeader: "Questions 29 and 30\nChoose TWO letters, A–E.",
        question: "Which TWO reasons for possible error will they include in their report?",
        options: [
          "A inaccurate records of the habitat of organisms",
          "B influence on behaviour of organisms by observer",
          "C incorrect identification of some organisms",
          "D making generalisations from a small sample",
          "E missing some organisms when counting"
        ],
        answers: ["C", "E"]
      },
      { number: 30, type: "choose_two", pairNumber: 29, answers: ["C", "E"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Designing a Public Building: The Taylor Concert Hall",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "DESIGNING A PUBLIC BUILDING:\nTHE TAYLOR CONCERT HALL",
      sections: [
        {
          heading: "Introduction",
          lines: [
            { text: "The designer of a public building may need to consider the building's", noBullet: true },
            { text: "function" },
            { prefix: "physical and ", number: 31, suffix: " context" },
            { text: "symbolic meaning" }
          ]
        },
        {
          heading: "Location and concept of the Concert Hall",
          lines: [
            { prefix: "On the site of a disused ", number: 32, suffix: "", noBullet: true },
            { prefix: "Beside a ", number: 33, suffix: "", noBullet: true },
            { text: "The design is based on the concept of a mystery", noBullet: true }
          ]
        },
        {
          heading: "Building design",
          lines: [
            { prefix: "It's approached by a ", number: 34, suffix: " for pedestrians", noBullet: true },
            { prefix: "The building is the shape of a ", number: 35, suffix: "", noBullet: true },
            { prefix: "One exterior wall acts as a large ", number: 36, suffix: "", noBullet: true },
            { text: "In the auditorium:", noBullet: true },
            { prefix: "the floor is built on huge pads made of ", number: 37, suffix: "" },
            { prefix: "the walls are made of local wood and are ", number: 38, suffix: " in shape" },
            { prefix: "ceiling panels and ", number: 39, suffix: " on walls allow adjustment of acoustics" }
          ]
        },
        {
          heading: "Evaluation",
          lines: [
            { prefix: "Some critics say the ", number: 40, suffix: " style of the building is inappropriate", noBullet: true }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["social"] },
      { number: 32, type: "fill_notes", answers: ["factory"] },
      { number: 33, type: "fill_notes", answers: ["canal"] },
      { number: 34, type: "fill_notes", answers: ["bridge"] },
      { number: 35, type: "fill_notes", answers: ["box"] },
      { number: 36, type: "fill_notes", answers: ["screen"] },
      { number: 37, type: "fill_notes", answers: ["rubber"] },
      { number: 38, type: "fill_notes", answers: ["curved"] },
      { number: 39, type: "fill_notes", answers: ["curtains"] },
      { number: 40, type: "fill_notes", answers: ["international"] }
    ]
  }
];
