// Cambridge IELTS 14 Test 1 - Listening Parts 1 & 2 (Pages 10–12)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Crime Report Form",
    instructions: "Complete the form below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "CRIME REPORT FORM",
      noBullets: true,
      sections: [
        {
          heading: "Type of crime: theft",
          lines: [
            { text: "Personal information", isSubheading: true },
            { text: "Example: Name — Louise Taylor" },
            { prefix: "Nationality: ", number: 1, suffix: "" },
            { text: "Date of birth: 14 December 1977" },
            { text: "Occupation: interior designer" },
            { prefix: "Reason for visit: business (to buy antique ", number: 2, suffix: ")" },
            { text: "Length of stay: two months" },
            { prefix: "Current address: ", number: 3, suffix: " Apartments (No 15)" }
          ]
        },
        {
          heading: "Details of theft",
          lines: [
            { text: "Items stolen", isSubheading: true },
            { prefix: "– a wallet containing approximately £", number: 4, suffix: "", isSubItem: true },
            { prefix: "– a ", number: 5, suffix: "", isSubItem: true },
            { prefix: "Date of theft: ", number: 6, suffix: "" }
          ]
        },
        {
          heading: "Possible time and place of theft",
          lines: [
            { prefix: "Location: outside the ", number: 7, suffix: " at about 4 pm" },
            { text: "Details of suspect", isSubheading: true },
            { prefix: "– some boys asked for the ", number: 8, suffix: " then ran off", isSubItem: true },
            { text: "– one had a T-shirt with a picture of a tiger", isSubItem: true },
            { prefix: "– he was about 12, slim build with ", number: 9, suffix: " hair", isSubItem: true }
          ]
        },
        {
          heading: "Crime reference number allocated",
          lines: [
            { prefix: "", number: 10, suffix: "" }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["Canadian"] },
      { number: 2, type: "fill_notes", answers: ["furniture"] },
      { number: 3, type: "fill_notes", answers: ["Park"] },
      { number: 4, type: "fill_notes", answers: ["250", "250 sterling", "£250", "£250 sterling"] },
      { number: 5, type: "fill_notes", answers: ["phone"] },
      { number: 6, type: "fill_notes", answers: ["10th September", "10 September", "September 10", "September 10th"] },
      { number: 7, type: "fill_notes", answers: ["museum"] },
      { number: 8, type: "fill_notes", answers: ["time"] },
      { number: 9, type: "fill_notes", answers: ["blond", "blonde"] },
      { number: 10, type: "fill_notes", answers: ["87954 82361", "8795482361"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Induction talk for new apprentices",
    instructions: "Questions 11–14: Choose TWO letters, A–E.\nQuestions 15–20: What does the manager say about each of the following aspects of the company policy for apprentices?",
    questionsRange: [11, 20],
    boxOptions: [
      "A It is encouraged.",
      "B There are some restrictions.",
      "C It is against the rules."
    ],
    items: [
      {
        number: 11,
        type: "choose_two",
        pairNumber: 12,
        groupHeader: "Questions 11 and 12\nChoose TWO letters, A–E.",
        question: "Which TWO pieces of advice for the first week of an apprenticeship does the manager give?",
        options: [
          "A get to know colleagues",
          "B learn from any mistakes",
          "C ask lots of questions",
          "D react positively to feedback",
          "E enjoy new challenges"
        ],
        answers: ["A", "C"]
      },
      {
        number: 12,
        type: "choose_two",
        pairNumber: 11,
        answers: ["A", "C"]
      },
      {
        number: 13,
        type: "choose_two",
        pairNumber: 14,
        groupHeader: "Questions 13 and 14\nChoose TWO letters, A–E.",
        question: "Which TWO things does the manager say mentors can help with?",
        options: [
          "A confidence-building",
          "B making career plans",
          "C completing difficult tasks",
          "D making a weekly timetable",
          "E reviewing progress"
        ],
        answers: ["B", "E"]
      },
      {
        number: 14,
        type: "choose_two",
        pairNumber: 13,
        answers: ["B", "E"]
      },
      {
        number: 15,
        type: "matching",
        groupHeader: "Questions 15–20\nWhat does the manager say about each of the following aspects of the company policy for apprentices?\nWrite the correct letter, A, B or C, next to Questions 15–20.\nCompany policy for apprentices",
        question: "Using the internet",
        options: ["A", "B", "C"],
        answers: ["B"]
      },
      { number: 16, type: "matching", question: "Flexible working", options: ["A", "B", "C"], answers: ["B"] },
      { number: 17, type: "matching", question: "Booking holidays", options: ["A", "B", "C"], answers: ["C"] },
      { number: 18, type: "matching", question: "Working overtime", options: ["A", "B", "C"], answers: ["A"] },
      { number: 19, type: "matching", question: "Wearing trainers", options: ["A", "B", "C"], answers: ["A"] },
      { number: 20, type: "matching", question: "Bringing food to work", options: ["A", "B", "C"], answers: ["C"] }
    ]
  }
];
