// Cambridge IELTS 11 Test 3 - Listening Parts 3 & 4 (Pages 61–64)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Writing a children's story",
    instructions: "Questions 21–26: Complete the table below. Write ONE WORD ONLY for each answer.\nQuestions 27–30: Who is going to write each of the following parts of the report? Write the correct letter, A–D, next to Questions 27–30.",
    questionsRange: [21, 30],
    tableBlock: {
      groupTitle: "Questions 21–26",
      instructions: "Complete the table below.\nWrite ONE WORD ONLY for each answer.",
      title: "",
      headers: ["Subject of drawing", "Change to be made"],
      rows: [
        [
          { prefix: "A ", number: 21, suffix: " surrounded by trees" },
          { prefix: "Add Malcolm and a ", number: 22, suffix: " noticing him" }
        ],
        [
          { prefix: "People who are ", number: 23, suffix: " outside the forest" },
          { prefix: "Add Malcolm sitting on a tree trunk and ", number: 24, suffix: "" }
        ],
        [
          { prefix: "Ice-skaters on ", number: 25, suffix: " covered with ice" },
          { prefix: "Add a ", number: 26, suffix: " for each person" }
        ]
      ]
    },
    boxTitle: "Writers",
    boxOptions: [
      "A Helen only",
      "B Jeremy only",
      "C both Helen and Jeremy",
      "D neither Helen nor Jeremy"
    ],
    items: [
      { number: 21, type: "fill_table", answers: ["cave"] },
      { number: 22, type: "fill_table", answers: ["tiger"] },
      { number: 23, type: "fill_table", answers: ["dancing"] },
      { number: 24, type: "fill_table", answers: ["crying"] },
      { number: 25, type: "fill_table", answers: ["grass"] },
      { number: 26, type: "fill_table", answers: ["scarf"] },
      {
        number: 27,
        type: "matching",
        groupHeader: "Questions 27–30\nWho is going to write each of the following parts of the report?\nWrite the correct letter, A–D, next to Questions 27–30.\n\nParts of the report",
        question: "how they planned the project",
        answers: ["A"]
      },
      { number: 28, type: "matching", question: "how they had ideas for their stories", answers: ["C"] },
      { number: 29, type: "matching", question: "an interpretation of their stories", answers: ["D"] },
      { number: 30, type: "matching", question: "comments on the illustrations", answers: ["B"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Ethnography in Business",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "ETHNOGRAPHY IN BUSINESS",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Ethnography: research which explores human cultures", noBullet: true },
            { text: "It can be used in business:", noBullet: true },
            { prefix: "to investigate customer needs and ", number: 31, suffix: "" },
            { text: "to help companies develop new designs" }
          ]
        },
        {
          heading: "Examples of ethnographic research in business",
          lines: [
            { text: "Kitchen equipment", noBullet: true },
            { prefix: "Researchers found that cooks could not easily see the ", number: 32, suffix: " in measuring cups." },
            { text: "Cell phones", noBullet: true },
            { text: "In Uganda, customers paid to use the cell phones of entrepreneurs." },
            { prefix: "These customers wanted to check the ", number: 33, suffix: " used." },
            { text: "Computer companies", noBullet: true },
            { prefix: "There was a need to develop ", number: 34, suffix: " to improve communication between system administrators and colleagues." },
            { text: "Hospitals", noBullet: true },
            { prefix: "Nurses needed to access information about ", number: 35, suffix: " in different parts of the hospital." },
            { text: "Airlines", noBullet: true },
            { prefix: "Respondents recorded information about their ", number: 36, suffix: " while travelling." }
          ]
        },
        {
          heading: "Principles of ethnographic research in business",
          lines: [
            { text: "The researcher does not start off with a hypothesis." },
            { prefix: "Participants may be selected by criteria such as age, ", number: 37, suffix: " or product used." },
            { prefix: "The participants must feel ", number: 38, suffix: " about taking part in the research." },
            { prefix: "There is usually direct ", number: 39, suffix: " of the participants." },
            { text: "The interview is guided by the participant." },
            { prefix: "A lot of time is needed for the ", number: 40, suffix: " of the data." },
            { text: "Researchers look for a meaningful pattern in the data." }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["attitude", "attitudes"] },
      { number: 32, type: "fill_notes", answers: ["numbers"] },
      { number: 33, type: "fill_notes", answers: ["time", "minutes"] },
      { number: 34, type: "fill_notes", answers: ["software"] },
      { number: 35, type: "fill_notes", answers: ["patients"] },
      { number: 36, type: "fill_notes", answers: ["emotions", "feelings"] },
      { number: 37, type: "fill_notes", answers: ["income"] },
      { number: 38, type: "fill_notes", answers: ["comfortable"] },
      { number: 39, type: "fill_notes", answers: ["observation"] },
      { number: 40, type: "fill_notes", answers: ["analysis"] }
    ]
  }
];
