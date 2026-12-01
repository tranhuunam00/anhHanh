// Cambridge IELTS 14 Test 2 - Listening Parts 1 & 2 (Pages 32–34)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: TOTAL HEALTH CLINIC",
    instructions: "Complete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "TOTAL HEALTH CLINIC",
      noBullets: true,
      sections: [
        {
          heading: "PATIENT DETAILS",
          lines: [
            { text: "Personal information", isSubheading: true },
            { text: "Example: Name — Julie Anne Garcia" },
            { prefix: "Contact phone: ", number: 1, suffix: "" },
            { prefix: "Date of birth: ", number: 2, suffix: ", 1992" },
            { prefix: "Occupation: works as a ", number: 3, suffix: "" },
            { prefix: "Insurance company: ", number: 4, suffix: " Life Insurance" }
          ]
        },
        {
          heading: "Details of the problem",
          lines: [
            { prefix: "Type of problem: pain in her left ", number: 5, suffix: "" },
            { prefix: "When it began: ", number: 6, suffix: " ago" },
            { text: "Action already taken: has taken painkillers and applied ice" }
          ]
        },
        {
          heading: "Other information",
          lines: [
            { text: "Sports played", isSubheading: true },
            { prefix: "belongs to a ", number: 7, suffix: " club" },
            { prefix: "goes ", number: 8, suffix: " regularly" },
            { text: "Medical history", isSubheading: true },
            { prefix: "injured her ", number: 9, suffix: " last year" },
            { text: "no allergies" },
            { prefix: "no regular medication apart from ", number: 10, suffix: "" }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["219 442 9785", "2194429785"] },
      { number: 2, type: "fill_notes", answers: ["10th October", "10 October", "October 10", "October 10th"] },
      { number: 3, type: "fill_notes", answers: ["manager"] },
      { number: 4, type: "fill_notes", answers: ["Cawley"] },
      { number: 5, type: "fill_notes", answers: ["knee"] },
      { number: 6, type: "fill_notes", answers: ["3 weeks", "three weeks"] },
      { number: 7, type: "fill_notes", answers: ["tennis"] },
      { number: 8, type: "fill_notes", answers: ["running"] },
      { number: 9, type: "fill_notes", answers: ["shoulder"] },
      { number: 10, type: "fill_notes", answers: ["vitamins"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Visit to Branley Castle",
    instructions: "Questions 11–15: Choose the correct letter, A, B or C.\nQuestions 16–20: Label the plan below. Write the correct letter, A–H, next to Questions 16–20.",
    questionsRange: [11, 20],
    mapImage: "/images/ielts/cam14_test2_listening_map.png",
    mapTitle: "Branley Castle",
    mapLetters: ["A", "B", "C", "D", "E", "F", "G", "H"],
    items: [
      {
        number: 11,
        type: "multiple_choice",
        groupHeader: "Questions 11–15\nChoose the correct letter, A, B or C.\nVisit to Branley Castle",
        question: "Before Queen Elizabeth I visited the castle in 1576,",
        options: [
          "A repairs were carried out to the guest rooms.",
          "B a new building was constructed for her.",
          "C a fire damaged part of the main hall."
        ],
        answers: ["B"]
      },
      {
        number: 12,
        type: "multiple_choice",
        question: "In 1982, the castle was sold to",
        options: [
          "A the government.",
          "B the Fenys family.",
          "C an entertainment company."
        ],
        answers: ["C"]
      },
      {
        number: 13,
        type: "multiple_choice",
        question: "In some of the rooms, visitors can",
        options: [
          "A speak to experts on the history of the castle.",
          "B interact with actors dressed as famous characters.",
          "C see models of historical figures moving and talking."
        ],
        answers: ["C"]
      },
      {
        number: 14,
        type: "multiple_choice",
        question: "In the castle park, visitors can",
        options: [
          "A see an 800-year-old tree.",
          "B go to an art exhibition.",
          "C visit a small zoo."
        ],
        answers: ["B"]
      },
      {
        number: 15,
        type: "multiple_choice",
        question: "At the end of the visit, the group will have",
        options: [
          "A afternoon tea in the conservatory.",
          "B the chance to meet the castle's owners.",
          "C a photograph together on the Great Staircase."
        ],
        answers: ["A"]
      },
      {
        number: 16,
        type: "map_labeling",
        question: "Starting point for walking the walls",
        options: ["A", "B", "C", "D", "E", "F", "G", "H"],
        answers: ["H"]
      },
      { number: 17, type: "map_labeling", question: "Bow and arrow display", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["D"] },
      { number: 18, type: "map_labeling", question: "Hunting birds display", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["F"] },
      { number: 19, type: "map_labeling", question: "Traditional dancing", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["A"] },
      { number: 20, type: "map_labeling", question: "Shop", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answers: ["E"] }
    ]
  }
];
