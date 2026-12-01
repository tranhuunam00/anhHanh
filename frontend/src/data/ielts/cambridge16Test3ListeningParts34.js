// Cambridge IELTS 16 Test 3 - Listening Parts 3 & 4
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Artificial sweeteners & Calorie research",
    questionsRange: [21, 30],
    groups: [
      {
        groupType: "pick_multiple",
        instructions: "Choose TWO letters, A–E.\nWhich TWO points does Adam make about his experiment on artificial sweeteners?",
        numbers: [21, 22],
        options: [
          "A The results were what he had predicted.",
          "B The experiment was simple to set up.",
          "C A large sample of people was tested.",
          "D The subjects were unaware of what they were drinking.",
          "E The test was repeated several times for each person."
        ],
        items: [
          { number: 21, question: "Points Adam makes about experiment on artificial sweeteners (1 of 2)", answers: ["C", "D"] },
          { number: 22, question: "Points Adam makes about experiment on artificial sweeteners (2 of 2)", answers: ["C", "D"] }
        ]
      },
      {
        groupType: "pick_multiple",
        instructions: "Choose TWO letters, A–E.\nWhich TWO problems did Rosie have when measuring the fat content of nuts?",
        numbers: [23, 24],
        options: [
          "A She used the wrong sort of nuts.",
          "B She used an unsuitable chemical.",
          "C She did not grind the nuts finely enough.",
          "D The information on the nut package was incorrect.",
          "E The weighing scales may have been unsuitable."
        ],
        items: [
          { number: 23, question: "TWO problems Rosie had when measuring the fat content of nuts (1 of 2)", answers: ["C", "E"] },
          { number: 24, question: "TWO problems Rosie had when measuring the fat content of nuts (2 of 2)", answers: ["C", "E"] }
        ]
      },
      {
        groupType: "multiple_choice",
        instructions: "Choose the correct letter, A, B or C.",
        numbers: [25, 26, 27, 28, 29, 30],
        items: [
          {
            number: 25,
            question: "Adam suggests that restaurants could reduce obesity if their menus",
            options: [
              "A offered fewer options.",
              "B had more low-calorie foods.",
              "C were organised in a particular way."
            ],
            answers: ["C"]
          },
          {
            number: 26,
            question: "The students agree that food manufacturers deliberately",
            options: [
              "A make calorie counts hard to understand.",
              "B fail to provide accurate calorie counts.",
              "C use ineffective methods to reduce calories."
            ],
            answers: ["A"]
          },
          {
            number: 27,
            question: "What does Rosie say about levels of exercise in England?",
            options: [
              "A The amount recommended is much too low.",
              "B Most people overestimate how much they do.",
              "C Women now exercise more than they used to."
            ],
            answers: ["B"]
          },
          {
            number: 28,
            question: "Adam refers to the location and width of stairs in a train station to illustrate",
            options: [
              "A practical changes that can influence people's behaviour.",
              "B methods of helping people who have mobility problems.",
              "C ways of preventing accidents by controlling crowd movement."
            ],
            answers: ["A"]
          },
          {
            number: 29,
            question: "What do the students agree about including reference to exercise in their presentation?",
            options: [
              "A They should probably leave it out.",
              "B They need to do more research on it.",
              "C They should discuss this with their tutor."
            ],
            answers: ["A"]
          },
          {
            number: 30,
            question: "What are the students going to do next for their presentation?",
            options: [
              "A prepare some slides for it",
              "B find out how long they have for it",
              "C decide on its content and organisation"
            ],
            answers: ["C"]
          }
        ]
      }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Hand knitting",
    instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Hand knitting",
      sections: [
        {
          heading: "Interest in knitting",
          lines: [
            { text: "• Knitting has a long history around the world." },
            { prefix: "• We imagine someone like a ", number: 31, suffix: " knitting." },
            { prefix: "• A ", number: 32, suffix: " ago, knitting was expected to disappear." },
            { text: "• The number of knitting classes is now increasing." },
            { prefix: "• People are buying more ", number: 33, suffix: " for knitting nowadays." }
          ]
        },
        {
          heading: "Benefits of knitting",
          lines: [
            { prefix: "• gives support in times of ", number: 34, suffix: " difficulty" },
            { prefix: "• requires only ", number: 35, suffix: " skills and little money to start" },
            { text: "• reduces stress in a busy life" }
          ]
        },
        {
          heading: "Early knitting",
          lines: [
            { text: "• The origins are not known." },
            { prefix: "• Findings show early knitted items to be ", number: 36, suffix: " in shape." },
            { prefix: "• The first needles were made of natural materials such as wood and ", number: 37, suffix: "." },
            { prefix: "• Early yarns felt ", number: 38, suffix: " to touch." },
            { text: "• Wool became the most popular yarn for spinning." },
            { prefix: "• Geographical areas had their own ", number: 39, suffix: " of knitting." },
            { prefix: "• Everyday tasks like looking after ", number: 40, suffix: " were done while knitting." }
          ]
        }
      ]
    },
    items: [
      { number: 31, answers: ["grandmother"] },
      { number: 32, answers: ["decade"] },
      { number: 33, answers: ["equipment"] },
      { number: 34, answers: ["economic"] },
      { number: 35, answers: ["basic"] },
      { number: 36, answers: ["round"] },
      { number: 37, answers: ["bone"] },
      { number: 38, answers: ["rough"] },
      { number: 39, answers: ["style"] },
      { number: 40, answers: ["sheep"] }
    ]
  }
];
