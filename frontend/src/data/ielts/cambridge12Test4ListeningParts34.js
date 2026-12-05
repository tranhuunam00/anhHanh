// Cambridge IELTS 12 Test 4 (Book Test 8) - Listening Parts 3 & 4 (Pages 77–79)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Presentation on film adaptations of Shakespeare's plays",
    instructions: "Questions 21–24: Complete the table below. Write ONE WORD ONLY for each answer.\nQuestions 25–30: What do the speakers say about each of the following films? Choose SIX answers from the box and write the correct letter, A–G, next to questions 25–30.",
    questionsRange: [21, 30],
    tableBlock: {
      groupTitle: "Questions 21–24",
      instructions: "Complete the table below.\nWrite ONE WORD ONLY for each answer.",
      title: "Presentation on film adaptations of Shakespeare's plays",
      headers: ["Stages of presentation", "Work still to be done"],
      rows: [
        [
          { prefix: "Introduce Giannetti's book containing a ", number: 21, suffix: " of adaptations" },
          { text: "Organise notes" }
        ],
        [
          { prefix: "Ask class to suggest the ", number: 22, suffix: " adaptations" },
          { text: "No further work needed" }
        ],
        [
          { text: "Present Rachel Malchow's ideas" },
          { prefix: "Prepare some ", number: 23, suffix: "" }
        ],
        [
          { prefix: "Discuss relationship between adaptations and ", number: 24, suffix: " at the time of making the film" },
          { text: "No further work needed" }
        ]
      ]
    },
    boxTitle: "Comments",
    boxOptions: [
      "A clearly shows the historical period",
      "B contains only parts of the play",
      "C is too similar to another kind of film",
      "D turned out to be unpopular with audiences",
      "E presents the play in a different period from the original",
      "F sets the original in a different country",
      "G incorporates a variety of art forms"
    ],
    items: [
      { number: 21, type: "fill_table", answers: ["classification"] },
      { number: 22, type: "fill_table", answers: ["worst"] },
      { number: 23, type: "fill_table", answers: ["slides"] },
      { number: 24, type: "fill_table", answers: ["issues"] },
      {
        number: 25,
        type: "matching",
        groupHeader: "Questions 25–30\nWhat do the speakers say about each of the following films?\nChoose SIX answers from the box and write the correct letter, A–G, next to questions 25–30.\n\nFilms",
        question: "Ran",
        answers: ["F"]
      },
      { number: 26, type: "matching", question: "Much Ado About Nothing", answers: ["A"] },
      { number: 27, type: "matching", question: "Romeo & Juliet", answers: ["E"] },
      { number: 28, type: "matching", question: "Hamlet", answers: ["C"] },
      { number: 29, type: "matching", question: "Prospero's Books", answers: ["G"] },
      { number: 30, type: "matching", question: "Looking for Richard", answers: ["B"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Noise in Cities",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Noise in Cities",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Past research focused on noise level (measured in decibels) and people's responses.", noBullet: true }
          ]
        },
        {
          heading: "Noise 'maps'",
          lines: [
            { text: "show that the highest noise levels are usually found on roads" },
            { prefix: "do not show other sources of noise, e.g. when windows are open or people's neighbours are in their ", number: 31, suffix: "" },
            { text: "ignore variations in people's perceptions of noise" },
            { prefix: "have made people realize that the noise is a ", number: 32, suffix: " issue that must be dealt with" }
          ]
        },
        {
          heading: "Problems caused by noise",
          lines: [
            { text: "sleep disturbance" },
            { text: "increase in amount of stress" },
            { prefix: "effect on the ", number: 33, suffix: " of schoolchildren" }
          ]
        },
        {
          heading: "Different types of noise",
          lines: [
            { prefix: "Some noises can be considered pleasant e.g. the sound of a ", number: 34, suffix: " in a town", noBullet: true },
            { prefix: "To investigate this, researchers may use methods from ", number: 35, suffix: " sciences e.g. questionnaires", noBullet: true }
          ]
        },
        {
          heading: "What people want",
          lines: [
            { prefix: "Plenty of activity in urban environments which are ", number: 36, suffix: ", but also allow people to relax", noBullet: true },
            { text: "But architects and town planners", noBullet: true },
            { prefix: "do not get much ", number: 37, suffix: " in acoustics" },
            { text: "regard sound as the responsibility of engineers" }
          ]
        },
        {
          heading: "Understanding sound as an art form",
          lines: [
            { text: "We need to know", noBullet: true },
            { prefix: "how sound relates to ", number: 38, suffix: "" },
            { text: "what can be learnt from psychology about the effects of sound" },
            { prefix: "whether physics can help us understand the ", number: 39, suffix: " of sound" },
            { text: "Virtual reality programs", noBullet: true },
            { text: "advantage: predict the effect of buildings" },
            { prefix: "current disadvantage: they are ", number: 40, suffix: "" }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["garden", "gardens"] },
      { number: 32, type: "fill_notes", answers: ["political"] },
      { number: 33, type: "fill_notes", answers: ["work", "study"] },
      { number: 34, type: "fill_notes", answers: ["fountain"] },
      { number: 35, type: "fill_notes", answers: ["social"] },
      { number: 36, type: "fill_notes", answers: ["lively"] },
      { number: 37, type: "fill_notes", answers: ["training"] },
      { number: 38, type: "fill_notes", answers: ["culture"] },
      { number: 39, type: "fill_notes", answers: ["nature"] },
      { number: 40, type: "fill_notes", answers: ["silent"] }
    ]
  }
];
