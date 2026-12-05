// Cambridge IELTS 13 Test 2 - Listening Parts 3 & 4 (Pages 35–37)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Planning a presentation on nanotechnology",
    instructions: "Questions 21–25: Choose the correct letter, A, B or C.\nQuestions 26–30: What comments do the speakers make about each of the following aspects of Russ's previous presentation?",
    questionsRange: [21, 30],
    boxTitle: "Comments",
    boxOptions: [
      "A lacked a conclusion",
      "B useful in the future",
      "C not enough",
      "D sometimes distracting",
      "E showed originality",
      "F covered a wide range",
      "G not too technical"
    ],
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–25\nChoose the correct letter, A, B or C.\n\nPlanning a presentation on nanotechnology",
        question: "Russ says that his difficulty in planning the presentation is due to",
        options: [
          "A his lack of knowledge about the topic.",
          "B his uncertainty about what he should try to achieve.",
          "C the short time that he has for preparation."
        ],
        answers: ["B"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "Russ and his tutor agree that his approach in the presentation will be",
        options: [
          "A to concentrate on how nanotechnology is used in one field.",
          "B to follow the chronological development of nanotechnology.",
          "C to show the range of applications of nanotechnology."
        ],
        answers: ["A"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "In connection with slides, the tutor advises Russ to",
        options: [
          "A talk about things that he can find slides to illustrate.",
          "B look for slides to illustrate the points he makes.",
          "C consider omitting slides altogether."
        ],
        answers: ["C"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "They both agree that the best way for Russ to start his presentation is",
        options: [
          "A to encourage the audience to talk.",
          "B to explain what Russ intends to do.",
          "C to provide an example."
        ],
        answers: ["C"]
      },
      {
        number: 25,
        type: "multiple_choice",
        question: "What does the tutor advise Russ to do next while preparing his presentation?",
        options: [
          "A summarise the main point he wants to make",
          "B read the notes he has already made",
          "C list the topics he wants to cover"
        ],
        answers: ["A"]
      },
      {
        number: 26,
        type: "matching",
        groupHeader: "Questions 26–30\nWhat comments do the speakers make about each of the following aspects of Russ's previous presentation?\nChoose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.\n\nAspects of Russ's previous presentation",
        question: "structure",
        answers: ["A"]
      },
      { number: 27, type: "matching", question: "eye contact", answers: ["C"] },
      { number: 28, type: "matching", question: "body language", answers: ["D"] },
      { number: 29, type: "matching", question: "choice of words", answers: ["G"] },
      { number: 30, type: "matching", question: "handouts", answers: ["B"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Episodic memory",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Episodic memory",
      sections: [
        {
          heading: "",
          lines: [
            { prefix: "the ability to recall details, e.g. the time and ", number: 31, suffix: " of past events" },
            { prefix: "different to semantic memory – the ability to remember general information about the ", number: 32, suffix: ", which does not involve recalling" },
            { prefix: "", number: 33, suffix: " information", noMarker: true, indent: true }
          ]
        },
        {
          heading: "Forming episodic memories involves three steps:",
          lines: [
            { text: "Encoding", isSubheading: true },
            { text: "involves receiving and processing information" },
            { prefix: "the more ", number: 34, suffix: " given to an event, the more successfully it can be encoded" },
            { prefix: "to remember a ", number: 35, suffix: ", it is useful to have a strategy for encoding such information" },
            { text: "Consolidation", isSubheading: true },
            { text: "how memories are strengthened and stored" },
            { prefix: "most effective when memories can be added to a ", number: 36, suffix: " of related information" },
            { prefix: "the ", number: 37, suffix: " of retrieval affects the strength of memories" },
            { text: "Retrieval", isSubheading: true },
            { prefix: "memory retrieval often depends on using a prompt, e.g. the ", number: 38, suffix: " of an object near to the place where you left your car" }
          ]
        },
        {
          heading: "Episodic memory impairments",
          lines: [
            { text: "these affect people with a wide range of medical conditions" },
            { prefix: "games which stimulate the ", number: 39, suffix: " have been found to help people with schizophrenia" },
            { prefix: "children with autism may have difficulty forming episodic memories – possibly because their concept of the ", number: 40, suffix: " may be absent" },
            { text: "memory training may help autistic children develop social skills" }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["location"] },
      { number: 32, type: "fill_notes", answers: ["world"] },
      { number: 33, type: "fill_notes", answers: ["personal"] },
      { number: 34, type: "fill_notes", answers: ["attention"] },
      { number: 35, type: "fill_notes", answers: ["name"] },
      { number: 36, type: "fill_notes", answers: ["network"] },
      { number: 37, type: "fill_notes", answers: ["frequency"] },
      { number: 38, type: "fill_notes", answers: ["colour", "color"] },
      { number: 39, type: "fill_notes", answers: ["brain"] },
      { number: 40, type: "fill_notes", answers: ["self"] }
    ]
  }
];
