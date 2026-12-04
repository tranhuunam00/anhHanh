// Cambridge IELTS 15 Test 1 - Listening Parts 3 & 4 (Pages 13–15)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Birth Order & Personality Traits",
    instructions: "Questions 21–26: What did findings of previous research claim about the personality traits a child is likely to have because of their position in the family? Choose SIX answers from the box and write the correct letter, A–H, next to Questions 21–26.\nQuestions 27 and 28: Choose the correct letter, A, B or C.\nQuestions 29 and 30: Choose TWO letters, A–E.",
    questionsRange: [21, 30],
    boxTitle: "Personality Traits",
    boxOptions: [
      "A outgoing",
      "B selfish",
      "C independent",
      "D attention-seeking",
      "E introverted",
      "F co-operative",
      "G caring",
      "H competitive"
    ],
    items: [
      {
        number: 21,
        groupHeader: "Questions 21–26\nWhat did findings of previous research claim about the personality traits a child is likely to have because of their position in the family?\nChoose SIX answers from the box and write the correct letter, A–H, next to Questions 21–26.\nPosition in family",
        type: "matching",
        sectionTitle: "Position in family",
        question: "the eldest child",
        options: ["A", "B", "C", "D", "E", "F", "G", "H"],
        answer: "G",
        answers: ["G"]
      },
      {
        number: 22,
        type: "matching",
        question: "a middle child",
        options: ["A", "B", "C", "D", "E", "F", "G", "H"],
        answer: "F",
        answers: ["F"]
      },
      {
        number: 23,
        type: "matching",
        question: "the youngest child",
        options: ["A", "B", "C", "D", "E", "F", "G", "H"],
        answer: "A",
        answers: ["A"]
      },
      {
        number: 24,
        type: "matching",
        question: "a twin",
        options: ["A", "B", "C", "D", "E", "F", "G", "H"],
        answer: "E",
        answers: ["E"]
      },
      {
        number: 25,
        type: "matching",
        question: "an only child",
        options: ["A", "B", "C", "D", "E", "F", "G", "H"],
        answer: "B",
        answers: ["B"]
      },
      {
        number: 26,
        type: "matching",
        question: "a child with much older siblings",
        options: ["A", "B", "C", "D", "E", "F", "G", "H"],
        answer: "C",
        answers: ["C"]
      },
      {
        number: 27,
        groupHeader: "Questions 27 and 28\nChoose the correct letter, A, B or C.",
        type: "multiple_choice",
        question: "What do the speakers say about the evidence relating to birth order and academic success?",
        options: [
          "A There is conflicting evidence about whether oldest children perform best in intelligence tests.",
          "B There is little doubt that birth order has less influence on academic achievement than socio-economic status.",
          "C Some studies have neglected to include important factors such as family size."
        ],
        answer: "C",
        answers: ["C"]
      },
      {
        number: 28,
        type: "multiple_choice",
        question: "What does Ruth think is surprising about the difference in oldest children's academic performance?",
        options: [
          "A It is mainly thanks to their roles as teachers for their younger siblings.",
          "B The advantages they have only lead to a slightly higher level of achievement.",
          "C The extra parental attention they receive at a young age makes little difference."
        ],
        answer: "A",
        answers: ["A"]
      },
      {
        number: 29,
        groupHeader: "Questions 29 and 30\nChoose TWO letters, A–E.",
        type: "choose_two",
        pairNumber: 30,
        question: "Which TWO experiences of sibling rivalry do the speakers agree has been valuable for them?",
        options: [
          "A learning to share",
          "B learning to stand up for oneself",
          "C learning to be a good loser",
          "D learning to be tolerant",
          "E learning to say sorry"
        ],
        answer: "B",
        acceptedAnswers: ["B", "D"],
        answers: ["B", "D"]
      },
      {
        number: 30,
        type: "choose_two",
        pairNumber: 29,
        question: "Which TWO experiences of sibling rivalry do the speakers agree has been valuable for them? (Second choice)",
        options: [
          "A learning to share",
          "B learning to stand up for oneself",
          "C learning to be a good loser",
          "D learning to be tolerant",
          "E learning to say sorry"
        ],
        answer: "D",
        acceptedAnswers: ["B", "D"],
        answers: ["B", "D"]
      }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: The Eucalyptus Tree in Australia",
    instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "The Eucalyptus Tree in Australia",
      sections: [
        {
          heading: "Importance",
          lines: [
            { prefix: "it provides ", number: 31, suffix: " and food for a wide range of species" },
            { prefix: "its leaves provide ", number: 32, suffix: " which is used to make a disinfectant" }
          ]
        },
        {
          heading: "Reasons for present decline in number",
          lines: [
            { text: "A) Diseases", isSubheading: true },
            { text: "(i) 'Mundulla Yellows'", isSubheading: true },
            { prefix: "Cause – lime used for making ", number: 33, suffix: " was absorbed" },
            { text: "– trees were unable to take in necessary iron through their roots", isSubItem: true },
            { text: "(ii) 'Bell-miner Associated Die-back'", isSubheading: true },
            { prefix: "Cause – ", number: 34, suffix: " feed on eucalyptus leaves" },
            { text: "– they secrete a substance containing sugar", isSubItem: true },
            { text: "– bell-miner birds are attracted by this and keep away other species", isSubItem: true },
            { text: "B) Bushfires", isSubheading: true },
            { text: "William Jackson's theory:", isSubheading: true },
            { prefix: "high-frequency bushfires have impact on vegetation, resulting in the growth of ", number: 35, suffix: "" },
            { text: "mid-frequency bushfires result in the growth of eucalyptus forests, because they:" },
            { prefix: "– make more ", number: 36, suffix: " available to the trees", isSubItem: true },
            { prefix: "– maintain the quality of the ", number: 37, suffix: "", isSubItem: true },
            { prefix: "low-frequency bushfires result in the growth of ‘", number: 38, suffix: " rainforest’, which is:" },
            { prefix: "– a ", number: 39, suffix: " ecosystem", isSubItem: true },
            { prefix: "– an ideal environment for the ", number: 40, suffix: " of the bell-miner", isSubItem: true }
          ]
        }
      ]
    },
    items: [
      {
        number: 31,
        type: "fill_notes",
        prefix: "it provides ",
        suffix: " and food for a wide range of species",
        answer: "shelter",
        answers: ["shelter"]
      },
      {
        number: 32,
        type: "fill_notes",
        prefix: "its leaves provide ",
        suffix: " which is used to make a disinfectant",
        answer: "oil",
        answers: ["oil"]
      },
      {
        number: 33,
        type: "fill_notes",
        prefix: "Cause – lime used for making ",
        suffix: " was absorbed",
        answer: "roads",
        answers: ["roads"]
      },
      {
        number: 34,
        type: "fill_notes",
        prefix: "Cause – ",
        suffix: " feed on eucalyptus leaves",
        answer: "insects",
        answers: ["insects"]
      },
      {
        number: 35,
        type: "fill_notes",
        prefix: "high-frequency bushfires have impact on vegetation, resulting in the growth of ",
        suffix: "",
        answer: "grass",
        answers: ["grass", "grasses"]
      },
      {
        number: 36,
        type: "fill_notes",
        prefix: "make more ",
        suffix: " available to the trees",
        answer: "water",
        answers: ["water"]
      },
      {
        number: 37,
        type: "fill_notes",
        prefix: "maintain the quality of the ",
        suffix: "",
        answer: "soil",
        answers: ["soil"]
      },
      {
        number: 38,
        type: "fill_notes",
        prefix: "low-frequency bushfires result in the growth of ‘",
        suffix: " rainforest’, which is:",
        answer: "dry",
        answers: ["dry"]
      },
      {
        number: 39,
        type: "fill_notes",
        prefix: "a ",
        suffix: " ecosystem",
        answer: "simple",
        answers: ["simple"]
      },
      {
        number: 40,
        type: "fill_notes",
        prefix: "an ideal environment for the ",
        suffix: " of the bell-miner",
        answer: "nest",
        answers: ["nest", "nests"]
      }
    ]
  }
];
