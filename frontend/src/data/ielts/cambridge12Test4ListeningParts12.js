// Cambridge IELTS 12 Test 4 (Book Test 8) - Listening Parts 1 & 2 (Pages 74–76)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Cycle tour leader: Applicant enquiry",
    instructions: "Questions 1–10\nComplete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "Cycle tour leader: Applicant enquiry",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Example\nName: Margaret Smith", noBullet: true }
          ]
        },
        {
          heading: "About the applicant:",
          lines: [
            { prefix: "wants a ", number: 1, suffix: " job", noMarker: true, indent: true },
            { prefix: "will soon start work as a ", number: 2, suffix: "" },
            { prefix: "has led cycle trips in ", number: 3, suffix: "" },
            { text: "interested in being a leader of a cycling trip for families" },
            { prefix: "is currently doing voluntary work with members of a ", number: 4, suffix: " club" },
            { prefix: "available for five months from the 1st of ", number: 5, suffix: "" },
            { prefix: "can't eat ", number: 6, suffix: "" }
          ]
        },
        {
          heading: "Contact details:",
          lines: [
            { prefix: "address: 27 ", number: 7, suffix: " Place, Dumfries" },
            { prefix: "postcode: ", number: 8, suffix: "" }
          ]
        },
        {
          heading: "Interview:",
          lines: [
            { prefix: "interview at 2.30 pm on ", number: 9, suffix: "", noMarker: true, indent: true },
            { prefix: "will plan a short ", number: 10, suffix: " about being a tour guide", noMarker: true, indent: true }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["temporary"] },
      { number: 2, type: "fill_notes", answers: ["doctor"] },
      { number: 3, type: "fill_notes", answers: ["Africa"] },
      { number: 4, type: "fill_notes", answers: ["youth"] },
      { number: 5, type: "fill_notes", answers: ["May"] },
      { number: 6, type: "fill_notes", answers: ["cheese"] },
      { number: 7, type: "fill_notes", answers: ["Arbuthnot"] },
      { number: 8, type: "fill_notes", answers: ["DG7 4PH"] },
      { number: 9, type: "fill_notes", answers: ["Tuesday"] },
      { number: 10, type: "fill_notes", answers: ["talk", "presentation"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Visiting the Sheepmarket area",
    instructions: "Questions 11–14: Choose the correct letter, A, B or C.\nQuestions 15–20: Label the map below. Write the correct letter, A–I, next to Questions 15–20.",
    questionsRange: [11, 20],
    mapImage: "/images/ielts/cam12_test4_listening_map.png",
    mapTitle: "Art and History in the Sheepmarket",
    mapInstructions: "Label the map below.\nWrite the correct letter, A–I, next to Questions 15–20.",
    mapLetters: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    items: [
      {
        number: 11,
        type: "multiple_choice",
        groupHeader: "Questions 11–14\nChoose the correct letter, A, B or C.\n\nVisiting the Sheepmarket area",
        question: "Which is the most rapidly-growing group of residents in the Sheepmarket area?",
        options: [
          "A young professional people",
          "B students from the university",
          "C employees in the local market"
        ],
        answers: ["A"]
      },
      {
        number: 12,
        type: "multiple_choice",
        question: "The speaker recommends the side streets in the Sheepmarket for their",
        options: [
          "A international restaurants.",
          "B historical buildings.",
          "C arts and crafts."
        ],
        answers: ["C"]
      },
      {
        number: 13,
        type: "multiple_choice",
        question: "Clothes designed by entrants for the Young Fashion competition must",
        options: [
          "A be modelled by the designers themselves.",
          "B be inspired by aspects of contemporary culture.",
          "C be made from locally produced materials."
        ],
        answers: ["B"]
      },
      {
        number: 14,
        type: "multiple_choice",
        question: "Car parking is free in some car parks if you",
        options: [
          "A stay for less than an hour.",
          "B buy something in the shops.",
          "C park in the evenings or at weekends."
        ],
        answers: ["B"]
      },
      { number: 15, type: "map_labeling", question: "The Reynolds House", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["H"] },
      { number: 16, type: "map_labeling", question: "The Thumb", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["C"] },
      { number: 17, type: "map_labeling", question: "The Museum", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["F"] },
      { number: 18, type: "map_labeling", question: "The Contemporary Art Gallery", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["G"] },
      { number: 19, type: "map_labeling", question: "The Warner Gallery", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["I"] },
      { number: 20, type: "map_labeling", question: "Nucleus", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["B"] }
    ]
  }
];
