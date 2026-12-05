// Cambridge IELTS 13 Test 3 - Listening Parts 3 & 4 (Pages 57–59)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Project on using natural dyes to colour fabrics",
    instructions: "Questions 21–24: Choose the correct letter, A, B or C.\nQuestions 25–30: What problem is identified with each of the following natural dyes?",
    questionsRange: [21, 30],
    boxTitle: "Problems",
    boxOptions: [
      "A It is expensive.",
      "B The colour is too strong.",
      "C The colour is not long-lasting.",
      "D It is very poisonous.",
      "E It can damage the fabric.",
      "F The colour may be unexpected.",
      "G It is unsuitable for some fabrics.",
      "H It is not generally available."
    ],
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–24\nChoose the correct letter, A, B or C.\n\nProject on using natural dyes to colour fabrics",
        question: "What first inspired Jim to choose this project?",
        options: [
          "A textiles displayed in an exhibition",
          "B a book about a botanic garden",
          "C carpets he saw on holiday"
        ],
        answers: ["C"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "Jim eventually decided to do a practical investigation which involved",
        options: [
          "A using a range of dyes with different fibres.",
          "B applying different dyes to one type of fibre.",
          "C testing one dye and a range of fibres."
        ],
        answers: ["A"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "When doing his experiments, Jim was surprised by",
        options: [
          "A how much natural material was needed to make the dye.",
          "B the fact that dyes were widely available on the internet.",
          "C the time that he had to leave the fabric in the dye."
        ],
        answers: ["A"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "What problem did Jim have with using tartrazine as a fabric dye?",
        options: [
          "A It caused a slight allergic reaction.",
          "B It was not a permanent dye on cotton.",
          "C It was ineffective when used on nylon."
        ],
        answers: ["B"]
      },
      {
        number: 25,
        type: "matching",
        groupHeader: "Questions 25–30\nWhat problem is identified with each of the following natural dyes?\nChoose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.\n\nNatural dyes",
        question: "turmeric",
        answers: ["C"]
      },
      { number: 26, type: "matching", question: "beetroot", answers: ["F"] },
      { number: 27, type: "matching", question: "Tyrian purple", answers: ["H"] },
      { number: 28, type: "matching", question: "logwood", answers: ["D"] },
      { number: 29, type: "matching", question: "cochineal", answers: ["A"] },
      { number: 30, type: "matching", question: "metal oxide", answers: ["E"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: The sleepy lizard (tiliqua rugosa)",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "The sleepy lizard (tiliqua rugosa)",
      sections: [
        {
          heading: "Description",
          lines: [
            { text: "They are common in Western and South Australia" },
            { prefix: "They are brown, but recognisable by their blue ", number: 31, suffix: "" },
            { text: "They are relatively large" },
            { prefix: "Their diet consists mainly of ", number: 32, suffix: "" },
            { prefix: "Their main predators are large birds and ", number: 33, suffix: "" }
          ]
        },
        {
          heading: "Navigation study",
          lines: [
            { prefix: "One study found that lizards can use the ", number: 34, suffix: " to help them navigate" }
          ]
        },
        {
          heading: "Observations in the wild",
          lines: [
            { prefix: "Observations show that these lizards keep the same ", number: 35, suffix: " for several years" }
          ]
        },
        {
          heading: "What people want",
          lines: [
            { text: "Possible reasons:" },
            { text: "– to improve the survival of their young", isSubItem: true },
            { prefix: "(but little ", number: 36, suffix: " has been noted between parents and children)", noMarker: true, indent: true },
            { prefix: "– to provide ", number: 37, suffix: " for female lizards", isSubItem: true }
          ]
        },
        {
          heading: "Tracking study",
          lines: [
            { prefix: "– A study was carried out using GPS systems attached to the ", number: 38, suffix: " of the lizards", isSubItem: true },
            { prefix: "– This provided information on the lizards' location and even the number of ", number: 39, suffix: " taken", isSubItem: true },
            { text: "– It appeared that the lizards were trying to avoid one another", isSubItem: true },
            { prefix: "– This may be in order to reduce chances of ", number: 40, suffix: "", isSubItem: true }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["tongue", "tongues"] },
      { number: 32, type: "fill_notes", answers: ["plants"] },
      { number: 33, type: "fill_notes", answers: ["snakes"] },
      { number: 34, type: "fill_notes", answers: ["sky"] },
      { number: 35, type: "fill_notes", answers: ["partner", "partners"] },
      { number: 36, type: "fill_notes", answers: ["contact"] },
      { number: 37, type: "fill_notes", answers: ["protection"] },
      { number: 38, type: "fill_notes", answers: ["tail", "tails"] },
      { number: 39, type: "fill_notes", answers: ["steps"] },
      { number: 40, type: "fill_notes", answers: ["injury", "injuries"] }
    ]
  }
];
