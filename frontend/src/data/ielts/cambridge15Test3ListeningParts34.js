// Cambridge IELTS 15 Test 3 - Listening Parts 3 & 4 (Pages 56–57)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Analysing Newspaper Articles",
    instructions: "Questions 21–26: Complete the notes below. Write ONE WORD ONLY for each answer.\nQuestions 27–30: What does Hazel decide to do about each of the following types of articles? Write the correct letter, A, B or C, next to Questions 27–30.",
    questionsRange: [21, 30],
    noteBlock: {
      groupTitle: "Questions 21–26",
      instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
      sections: [
        {
          lines: [
            { text: "What Hazel should analyse about items in newspapers:", noBullet: true },
            { prefix: "what ", number: 21, suffix: " the item is on" },
            { prefix: "the ", number: 22, suffix: " of the item, including the headline" },
            { prefix: "any ", number: 23, suffix: " accompanying the item" },
            { prefix: "the ", number: 24, suffix: " of the item, e.g. what's made prominent" },
            { prefix: "the writer's main ", number: 25, suffix: "" },
            { prefix: "the ", number: 26, suffix: " the writer may make about the reader" }
          ]
        }
      ]
    },
    boxTitle: "What Hazel decides to do",
    boxOptions: [
      "A She will definitely look for a suitable article.",
      "B She may look for a suitable article.",
      "C She definitely won't look for an article."
    ],
    items: [
      { number: 21, type: "fill_notes", prefix: "what ", suffix: " the item is on", answer: "page", answers: ["page"] },
      { number: 22, type: "fill_notes", prefix: "the ", suffix: " of the item, including the headline", answer: "size", answers: ["size"] },
      { number: 23, type: "fill_notes", prefix: "any ", suffix: " accompanying the item", answer: "graphic", answers: ["graphic", "graphics"] },
      { number: 24, type: "fill_notes", prefix: "the ", suffix: " of the item, e.g. what's made prominent", answer: "structure", answers: ["structure"] },
      { number: 25, type: "fill_notes", prefix: "the writer's main ", suffix: "", answer: "purpose", answers: ["purpose"] },
      { number: 26, type: "fill_notes", prefix: "the ", suffix: " the writer may make about the reader", answer: "assumption", answers: ["assumption", "assumptions"] },
      { number: 27, groupHeader: "Questions 27–30\nWhat does Hazel decide to do about each of the following types of articles?\nWrite the correct letter, A, B or C, next to Questions 27–30.\nTypes of articles", type: "matching", sectionTitle: "Types of articles", question: "national news item", options: ["A", "B", "C"], answer: "A", answers: ["A"] },
      { number: 28, type: "matching", question: "editorial", options: ["A", "B", "C"], answer: "C", answers: ["C"] },
      { number: 29, type: "matching", question: "human interest", options: ["A", "B", "C"], answer: "C", answers: ["C"] },
      { number: 30, type: "matching", question: "arts", options: ["A", "B", "C"], answer: "B", answers: ["B"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Early history of keeping clean",
    instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Early history of keeping clean",
      sections: [
        {
          heading: "Prehistoric times:",
          lines: [
            { prefix: "water was used to wash off ", number: 31, suffix: "" }
          ]
        },
        {
          heading: "Ancient Babylon:",
          lines: [
            { prefix: "soap-like material found in ", number: 32, suffix: " cylinders" }
          ]
        },
        {
          heading: "Ancient Greece:",
          lines: [
            { text: "people cleaned themselves with sand and other substances" },
            { prefix: "used a strigil – scraper made of ", number: 33, suffix: "" },
            { text: "washed clothes in streams" }
          ]
        },
        {
          heading: "Ancient Germany and Gaul:",
          lines: [
            { prefix: "used soap to colour their ", number: 34, suffix: "" }
          ]
        },
        {
          heading: "Ancient Rome:",
          lines: [
            { text: "animal fat, ashes and clay mixed through action of rain, used for washing clothes" },
            { prefix: "from about 312 BC, water carried to Roman ", number: 35, suffix: " by aqueducts" }
          ]
        },
        {
          heading: "Europe in Middle Ages:",
          lines: [
            { prefix: "decline in bathing contributed to occurrence of ", number: 36, suffix: "" },
            { prefix: "", number: 37, suffix: " began to be added to soap" }
          ]
        },
        {
          heading: "Europe from 17th century:",
          lines: [
            { text: "1600s: cleanliness and bathing started becoming usual" },
            { prefix: "1791: Leblanc invented a way of making soda ash from ", number: 38, suffix: "" },
            { prefix: "early 1800s: Chevreul turned soapmaking into a ", number: 39, suffix: "" },
            { prefix: "from 1800s, there was no longer a ", number: 40, suffix: " on soap" }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", prefix: "water was used to wash off ", suffix: "", answer: "mud", answers: ["mud"] },
      { number: 32, type: "fill_notes", prefix: "soap-like material found in ", suffix: " cylinders", answer: "clay", answers: ["clay"] },
      { number: 33, type: "fill_notes", prefix: "used a strigil – scraper made of ", suffix: "", answer: "metal", answers: ["metal"] },
      { number: 34, type: "fill_notes", prefix: "used soap to colour their ", suffix: "", answer: "hair", answers: ["hair"] },
      { number: 35, type: "fill_notes", prefix: "from about 312 BC, water carried to Roman ", suffix: " by aqueducts", answer: "bath", answers: ["bath", "baths"] },
      { number: 36, type: "fill_notes", prefix: "decline in bathing contributed to occurrence of ", suffix: "", answer: "disease", answers: ["disease", "diseases"] },
      { number: 37, type: "fill_notes", prefix: "", suffix: " began to be added to soap", answer: "perfume", answers: ["perfume"] },
      { number: 38, type: "fill_notes", prefix: "Leblanc invented a way of making soda ash from ", suffix: "", answer: "salt", answers: ["salt"] },
      { number: 39, type: "fill_notes", prefix: "Chevreul turned soapmaking into a ", suffix: "", answer: "science", answers: ["science"] },
      { number: 40, type: "fill_notes", prefix: "from 1800s, there was no longer a ", suffix: " on soap", answer: "tax", answers: ["tax"] }
    ]
  }
];
