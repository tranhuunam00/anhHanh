// Cambridge IELTS 11 Test 1 - Listening Parts 1 & 2 (Pages 10–13)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Hiring a Public Room",
    instructions: "Questions 1–10\nComplete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "HIRING A PUBLIC ROOM",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Example\n• the Main Hall – seats 200", noBullet: true }
          ]
        },
        {
          heading: "Room and cost",
          lines: [
            { prefix: "the ", number: 1, suffix: " Room – seats 100" },
            { prefix: "Cost of Main Hall for Saturday evening: £", number: 2, suffix: "" },
            { prefix: "+ £250 deposit (", number: 3, suffix: " payment is required)", noMarker: true, indent: true },
            { prefix: "Cost includes use of tables and chairs and also ", number: 4, suffix: "" },
            { text: "Additional charge for use of the kitchen: £25" }
          ]
        },
        {
          heading: "Before the event",
          lines: [
            { prefix: "Will need a ", number: 5, suffix: " licence" },
            { prefix: "Need to contact caretaker (Mr Evans) in advance to arrange ", number: 6, suffix: "" }
          ]
        },
        {
          heading: "During the event",
          lines: [
            { text: "The building is no smoking" },
            { prefix: "The band should use the ", number: 7, suffix: " door at the back" },
            { text: "Don't touch the system that controls the volume" },
            { text: "For microphones, contact the caretaker" }
          ]
        },
        {
          heading: "After the event",
          lines: [
            { prefix: "Need to know the ", number: 8, suffix: " for the cleaning cupboard" },
            { prefix: "The ", number: 9, suffix: " must be washed and rubbish placed in black bags" },
            { prefix: "All ", number: 10, suffix: " must be taken down" },
            { text: "Chairs and tables must be piled up" }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["Charlton"] },
      { number: 2, type: "fill_notes", answers: ["115", "£115", "a hundred and fifteen", "one hundred and fifteen", "a hundred fifteen", "one hundred fifteen"] },
      { number: 3, type: "fill_notes", answers: ["cash"] },
      { number: 4, type: "fill_notes", answers: ["parking"] },
      { number: 5, type: "fill_notes", answers: ["music"] },
      { number: 6, type: "fill_notes", answers: ["entry"] },
      { number: 7, type: "fill_notes", answers: ["stage"] },
      { number: 8, type: "fill_notes", answers: ["code"] },
      { number: 9, type: "fill_notes", answers: ["floor", "floors"] },
      { number: 10, type: "fill_notes", answers: ["decoration", "decorations"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Fiddy Working Heritage Farm",
    instructions: "Questions 11–14: Complete the notes below. Write ONE WORD for each answer.\nQuestions 15–20: Label the map below. Write the correct letter A–I, next to Questions 15–20.",
    questionsRange: [11, 20],
    noteBlock: {
      groupTitle: "Questions 11–14",
      instructions: "Complete the notes below.\nWrite ONE WORD for each answer.",
      title: "Fiddy Working Heritage Farm",
      sections: [
        {
          heading: "Advice about visiting the farm\nVisitors should",
          lines: [
            { prefix: "take care not to harm any ", number: 11, suffix: "" },
            { prefix: "not touch any ", number: 12, suffix: "" },
            { prefix: "wear ", number: 13, suffix: "" },
            { prefix: "not bring ", number: 14, suffix: " into the farm, with certain exceptions" }
          ]
        }
      ]
    },
    mapImage: "/images/ielts/cam11_test1_listening_map.png",
    mapTitle: "Fiddy Working Heritage Farm",
    mapInstructions: "Label the map below.\nWrite the correct letter A–I, next to Questions 15–20.",
    mapLetters: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    items: [
      { number: 11, type: "fill_notes", answers: ["animal", "animals"] },
      { number: 12, type: "fill_notes", answers: ["tool", "tools"] },
      { number: 13, type: "fill_notes", answers: ["shoes"] },
      { number: 14, type: "fill_notes", answers: ["dog", "dogs"] },
      { number: 15, type: "map_labeling", question: "Scarecrow", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["F"] },
      { number: 16, type: "map_labeling", question: "Maze", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["G"] },
      { number: 17, type: "map_labeling", question: "Café", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["D"] },
      { number: 18, type: "map_labeling", question: "Black Barn", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["H"] },
      { number: 19, type: "map_labeling", question: "Covered picnic area", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["C"] },
      { number: 20, type: "map_labeling", question: "Fiddy House", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answers: ["A"] }
    ]
  }
];
