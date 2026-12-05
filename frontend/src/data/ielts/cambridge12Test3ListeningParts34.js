// Cambridge IELTS 12 Test 3 (Book Test 7) - Listening Parts 3 & 4 (Pages 56–58)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: The Horton Castle site",
    instructions: "Questions 21–26: Complete the flow-chart below. Choose SIX answers from the box and write the correct letter, A–H, next to Questions 21–26.\nQuestions 27–30: Choose the correct letter, A, B or C.",
    questionsRange: [21, 30],
    flowchartBlock: {
      groupTitle: "Questions 21–26",
      instructions: "Complete the flow-chart below.\nChoose SIX answers from the box and write the correct letter, A–H, next to Questions 21–26.",
      title: "STAGES IN DOING A TOURISM CASE STUDY",
      boxOptions: [
        "A patterns",
        "B names",
        "C sources",
        "D questions",
        "E employees",
        "F solutions",
        "G headings",
        "H officials"
      ],
      steps: [
        {
          heading: "RESEARCH",
          lines: [
            { prefix: "Locate and read relevant articles, noting key information and also ", number: 21, suffix: "" },
            { text: "Identify a problem or need" },
            {
              segments: [
                { prefix: "Select interviewees – these may be site ", number: 22, suffix: ", visitors or " },
                { prefix: "city ", number: 23, suffix: "" }
              ]
            },
            { text: "Prepare and carry out interviews. If possible, collect statistics." },
            { prefix: "Check whether ", number: 24, suffix: " of interviewees can be used" }
          ]
        },
        {
          heading: "ANALYSIS",
          lines: [
            { prefix: "Select relevant information and try to identify ", number: 25, suffix: "" },
            { text: "Decide on the best form of visuals" }
          ]
        },
        {
          heading: "WRITING THE CASE STUDY",
          lines: [
            { text: "Give some background before writing the main sections" },
            { prefix: "Do NOT end with ", number: 26, suffix: "" }
          ]
        }
      ]
    },
    items: [
      { number: 21, type: "matching", answers: ["C"] },
      { number: 22, type: "matching", answers: ["E"] },
      { number: 23, type: "matching", answers: ["H"] },
      { number: 24, type: "matching", answers: ["B"] },
      { number: 25, type: "matching", answers: ["A"] },
      { number: 26, type: "matching", answers: ["F"] },
      {
        number: 27,
        type: "multiple_choice",
        groupHeader: "Questions 27–30\nChoose the correct letter, A, B or C.\n\nThe Horton Castle site",
        question: "Natalie and Dave agree one reason why so few people visit Horton Castle is that",
        options: [
          "A the publicity is poor.",
          "B it is difficult to get to.",
          "C there is little there of interest."
        ],
        answers: ["A"]
      },
      {
        number: 28,
        type: "multiple_choice",
        question: "Natalie and Dave agree that the greatest problem with a visitor centre could be",
        options: [
          "A covering the investment costs.",
          "B finding a big enough space for it.",
          "C dealing with planning restrictions."
        ],
        answers: ["C"]
      },
      {
        number: 29,
        type: "multiple_choice",
        question: "What does Dave say about conditions in the town of Horton?",
        options: [
          "A There is a lot of unemployment.",
          "B There are few people of working age.",
          "C There are opportunities for skilled workers."
        ],
        answers: ["B"]
      },
      {
        number: 30,
        type: "multiple_choice",
        question: "According to Natalie, one way to prevent damage to the castle site would be to",
        options: [
          "A insist visitors have a guide.",
          "B make visitors keep to the paths.",
          "C limit visitor numbers."
        ],
        answers: ["B"]
      }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: The effects of environmental change on birds",
    instructions: "Questions 31–40\nComplete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "The effects of environmental change on birds",
      sections: [
        {
          heading: "Mercury (Hg)",
          lines: [
            { text: "Highly toxic", noMarker: true, indent: true },
            { text: "Released into the atmosphere from coal", noMarker: true, indent: true },
            { text: "In water it may be consumed by fish" },
            { prefix: "It has also recently been found to affect birds which feed on ", number: 31, suffix: "" }
          ]
        },
        {
          heading: "Research on effects of mercury on birds",
          lines: [
            { text: "Claire Varian-Ramos is investigating:" },
            { prefix: "– the effects on birds' ", number: 32, suffix: " or mental processes, e.g. memory", isSubItem: true },
            { prefix: "the effects on bird song (usually learned from a bird's ", number: 33, suffix: ")", noMarker: true, indent: true },
            { text: "Findings:" },
            { prefix: "songs learned by birds exposed to mercury are less ", number: 34, suffix: "", noMarker: true, indent: true },
            { prefix: "this may have a negative effect on birds' ", number: 35, suffix: "", noMarker: true, indent: true },
            { text: "Lab-based studies:", noMarker: true, indent: true },
            { prefix: "allow more ", number: 36, suffix: " for the experimenter", noMarker: true, indent: true }
          ]
        },
        {
          heading: "Implications for humans",
          lines: [
            { prefix: "Migrating birds such as ", number: 37, suffix: " containing mercury may be eaten by humans" },
            { prefix: "Mercury also causes problems in learning ", number: 38, suffix: "" },
            { prefix: "Mercury in a mother's body from ", number: 39, suffix: " may affect the unborn child" },
            { prefix: "New regulations for mercury emissions will affect everyone's energy ", number: 40, suffix: "", noBullet: true }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["insects"] },
      { number: 32, type: "fill_notes", answers: ["behaviour", "behavior"] },
      { number: 33, type: "fill_notes", answers: ["father"] },
      { number: 34, type: "fill_notes", answers: ["complex", "complicated"] },
      { number: 35, type: "fill_notes", answers: ["reproduction", "breeding"] },
      { number: 36, type: "fill_notes", answers: ["control"] },
      { number: 37, type: "fill_notes", answers: ["duck", "ducks"] },
      { number: 38, type: "fill_notes", answers: ["language"] },
      { number: 39, type: "fill_notes", answers: ["food"] },
      { number: 40, type: "fill_notes", answers: ["cost", "costs", "price", "prices", "bill", "bills"] }
    ]
  }
];
