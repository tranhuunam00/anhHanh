// Cambridge IELTS 11 Test 1 - Listening Parts 3 & 4 (Pages 14–17)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Study on Gender in Physics",
    instructions: "Questions 21–30\nChoose the correct letter, A, B or C.",
    questionsRange: [21, 30],
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–30\nChoose the correct letter, A, B or C.\n\nStudy on Gender in Physics",
        question: "The students in Akira Miyake's study were all majoring in",
        options: [
          "A physics.",
          "B psychology or physics.",
          "C science, technology, engineering or mathematics."
        ],
        answers: ["C"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "The aim of Miyake's study was to investigate",
        options: [
          "A what kind of women choose to study physics.",
          "B a way of improving women's performance in physics.",
          "C whether fewer women than men study physics at college."
        ],
        answers: ["B"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "The female physics students were wrong to believe that",
        options: [
          "A the teachers marked them in an unfair way.",
          "B the male students expected them to do badly.",
          "C their test results were lower than the male students'."
        ],
        answers: ["B"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "Miyake's team asked the students to write about",
        options: [
          "A what they enjoyed about studying physics.",
          "B the successful experiences of other people.",
          "C something that was important to them personally."
        ],
        answers: ["C"]
      },
      {
        number: 25,
        type: "multiple_choice",
        question: "What was the aim of the writing exercise done by the subjects?",
        options: [
          "A to reduce stress",
          "B to strengthen verbal ability",
          "C to encourage logical thinking"
        ],
        answers: ["A"]
      },
      {
        number: 26,
        type: "multiple_choice",
        question: "What surprised the researchers about the study?",
        options: [
          "A how few students managed to get A grades",
          "B the positive impact it had on physics results for women",
          "C the difference between male and female performance"
        ],
        answers: ["B"]
      },
      {
        number: 27,
        type: "multiple_choice",
        question: "Greg and Lisa think Miyake's results could have been affected by",
        options: [
          "A the length of the writing task.",
          "B the number of students who took part.",
          "C the information the students were given."
        ],
        answers: ["C"]
      },
      {
        number: 28,
        type: "multiple_choice",
        question: "Greg and Lisa decide that in their own project, they will compare the effects of",
        options: [
          "A two different writing tasks.",
          "B a writing task with an oral task.",
          "C two different oral tasks."
        ],
        answers: ["A"]
      },
      {
        number: 29,
        type: "multiple_choice",
        question: "The main finding of Smolinsky's research was that class teamwork activities",
        options: [
          "A were most effective when done by all-women groups.",
          "B had no effect on the performance of men or women.",
          "C improved the results of men more than of women."
        ],
        answers: ["B"]
      },
      {
        number: 30,
        type: "multiple_choice",
        question: "What will Lisa and Greg do next?",
        options: [
          "A talk to a professor",
          "B observe a science class",
          "C look at the science timetable"
        ],
        answers: ["A"]
      }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Ocean Biodiversity",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Ocean Biodiversity",
      sections: [
        {
          heading: "Biodiversity hotspots",
          lines: [
            { text: "areas containing many different species" },
            { prefix: "important for locating targets for ", number: 31, suffix: "" },
            { text: "at first only identified on land" }
          ]
        },
        {
          heading: "Boris Worm, 2005",
          lines: [
            { text: "identified hotspots for large ocean predators, e.g. sharks" },
            { text: "found that ocean hotspots:" },
            { prefix: "– were not always rich in ", number: 32, suffix: "", isSubItem: true },
            { prefix: "– had higher temperatures at the ", number: 33, suffix: "", isSubItem: true },
            { prefix: "– had sufficient ", number: 34, suffix: " in the water", isSubItem: true }
          ]
        },
        {
          heading: "Lisa Ballance, 2007",
          lines: [
            { prefix: "looked for hotspots for marine ", number: 35, suffix: "" },
            { text: "found these were all located where ocean currents meet" }
          ]
        },
        {
          heading: "Census of Marine Life",
          lines: [
            { text: "found new ocean species living:" },
            { prefix: "– under the ", number: 36, suffix: "", isSubItem: true },
            { text: "– near volcanoes on the ocean floor", isSubItem: true }
          ]
        },
        {
          heading: "Global Marine Species Assessment",
          lines: [
            { text: "want to list endangered ocean species, considering:" },
            { text: "– population size", isSubItem: true },
            { text: "– geographical distribution", isSubItem: true },
            { prefix: "– rate of ", number: 37, suffix: "", isSubItem: true },
            { prefix: "Aim: to assess 20,000 species and make a distribution ", number: 38, suffix: " for each one" }
          ]
        },
        {
          heading: "Recommendations to retain ocean biodiversity",
          lines: [
            { text: "increase the number of ocean reserves" },
            { prefix: "establish ", number: 39, suffix: " corridors (e.g. for turtles)" },
            { text: "reduce fishing quotas" },
            { prefix: "catch fish only for the purpose of ", number: 40, suffix: "" }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["conservation"] },
      { number: 32, type: "fill_notes", answers: ["food", "foods"] },
      { number: 33, type: "fill_notes", answers: ["surface"] },
      { number: 34, type: "fill_notes", answers: ["oxygen", "O2"] },
      { number: 35, type: "fill_notes", answers: ["mammals"] },
      { number: 36, type: "fill_notes", answers: ["ice"] },
      { number: 37, type: "fill_notes", answers: ["decline", "declining", "decrease"] },
      { number: 38, type: "fill_notes", answers: ["map"] },
      { number: 39, type: "fill_notes", answers: ["migration"] },
      { number: 40, type: "fill_notes", answers: ["consumption"] }
    ]
  }
];
