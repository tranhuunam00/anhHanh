// Cambridge IELTS 11 Test 4 - Listening Parts 3 & 4 (Pages 84–86)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Joanna's Psychology Study on Concert Dress",
    instructions: "Questions 21 and 22: Choose TWO letters, A–E.\nQuestions 23 and 24: Choose TWO letters, A–E.\nQuestions 25 and 26: Choose TWO letters, A–E.\nQuestions 27–30: Choose the correct letter, A, B or C.",
    questionsRange: [21, 30],
    items: [
      {
        number: 21,
        type: "choose_two",
        pairNumber: 22,
        groupHeader: "Questions 21 and 22\nChoose TWO letters, A–E.",
        question: "Which TWO characteristics were shared by the subjects of Joanna's psychology study?",
        options: [
          "A They had all won prizes for their music.",
          "B They had all made music recordings.",
          "C They were all under 27 years old.",
          "D They had all toured internationally.",
          "E They all played a string instrument."
        ],
        answers: ["B", "D"]
      },
      { number: 22, type: "choose_two", pairNumber: 21, answers: ["B", "D"] },
      {
        number: 23,
        type: "choose_two",
        pairNumber: 24,
        groupHeader: "Questions 23 and 24\nChoose TWO letters, A–E.",
        question: "Which TWO points does Joanna make about her use of telephone interviews?",
        options: [
          "A It meant rich data could be collected.",
          "B It allowed the involvement of top performers.",
          "C It led to a stressful atmosphere at times.",
          "D It meant interview times had to be limited.",
          "E It caused some technical problems."
        ],
        answers: ["A", "B"]
      },
      { number: 24, type: "choose_two", pairNumber: 23, answers: ["A", "B"] },
      {
        number: 25,
        type: "choose_two",
        pairNumber: 26,
        groupHeader: "Questions 25 and 26\nChoose TWO letters, A–E.",
        question: "Which TWO topics did Joanna originally intend to investigate in her research?",
        options: [
          "A regulations concerning concert dress",
          "B audience reactions to the dress of performers",
          "C changes in performer attitudes to concert dress",
          "D how choice of dress relates to performer roles",
          "E links between musical instrument and dress choice"
        ],
        answers: ["B", "E"]
      },
      { number: 26, type: "choose_two", pairNumber: 25, answers: ["B", "E"] },
      {
        number: 27,
        type: "multiple_choice",
        groupHeader: "Questions 27–30\nChoose the correct letter, A, B or C.",
        question: "Joanna concentrated on women performers because",
        options: [
          "A women are more influenced by fashion.",
          "B women's dress has led to more controversy.",
          "C women's code of dress is less strict than men's."
        ],
        answers: ["C"]
      },
      {
        number: 28,
        type: "multiple_choice",
        question: "Mike Frost's article suggests that in popular music, women's dress is affected by",
        options: [
          "A their wish to be taken seriously.",
          "B their tendency to copy each other.",
          "C their reaction to the masculine nature of the music."
        ],
        answers: ["A"]
      },
      {
        number: 29,
        type: "multiple_choice",
        question: "What did Joanna's subjects say about the audience at a performance?",
        options: [
          "A The musicians' choice of clothing is linked to respect for the audience.",
          "B The clothing should not distract the audience from the music.",
          "C The audience should make the effort to dress appropriately."
        ],
        answers: ["A"]
      },
      {
        number: 30,
        type: "multiple_choice",
        question: "According to the speakers, musicians could learn from sports scientists about",
        options: [
          "A the importance of clothing for physical freedom.",
          "B the part played by clothing in improving performance.",
          "C the way clothing may protect against physical injury."
        ],
        answers: ["C"]
      }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: The use of soil to reduce carbon dioxide (CO2) in the atmosphere",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "The use of soil to reduce carbon dioxide (CO2) in the atmosphere",
      sections: [
        {
          heading: "Rattan Lal:",
          lines: [
            { text: "Claims that 13% of CO2 in the atmosphere could be absorbed by agricultural soils" },
            { prefix: "Erosion is more likely in soil that is ", number: 31, suffix: "" },
            { prefix: "Lal found soil in Africa that was very ", number: 32, suffix: "" },
            { text: "It was suggested that carbon from soil was entering the atmosphere" }
          ]
        },
        {
          heading: "Soil and carbon:",
          lines: [
            { prefix: "plants turn CO2 from the air into carbon-based substances such as ", number: 33, suffix: "" },
            { prefix: "some CO2 moves from the ", number: 34, suffix: " of plants to microbes in the soil" },
            { text: "carbon was lost from the soil when agriculture was invented" }
          ]
        },
        {
          heading: "Regenerative agriculture:",
          lines: [
            { prefix: "uses established practices to make sure soil remains fertile and ", number: 35, suffix: "" },
            { prefix: "e.g. through year-round planting and increasing the ", number: 36, suffix: " of plants that are grown" }
          ]
        },
        {
          heading: "California study:",
          lines: [
            { prefix: "taking place on a big ", number: 37, suffix: " farm" },
            { prefix: "uses compost made from waste from agriculture and ", number: 38, suffix: "" }
          ]
        },
        {
          heading: "Australia study:",
          lines: [
            { prefix: "aims to increase soil carbon by using ", number: 39, suffix: " that are always green" }
          ]
        },
        {
          heading: "Future developments may include:",
          lines: [
            { text: "reducing the amount of fertilizer used in farming" },
            { prefix: "giving farmers ", number: 40, suffix: " for carbon storage, as well as their produce" }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["dry"] },
      { number: 32, type: "fill_notes", answers: ["hard"] },
      { number: 33, type: "fill_notes", answers: ["sugar", "sugars"] },
      { number: 34, type: "fill_notes", answers: ["roots"] },
      { number: 35, type: "fill_notes", answers: ["moist", "damp", "wet"] },
      { number: 36, type: "fill_notes", answers: ["variety"] },
      { number: 37, type: "fill_notes", answers: ["cattle"] },
      { number: 38, type: "fill_notes", answers: ["gardens", "gardening"] },
      { number: 39, type: "fill_notes", answers: ["grasses"] },
      { number: 40, type: "fill_notes", answers: ["payment", "payments", "money"] }
    ]
  }
];
