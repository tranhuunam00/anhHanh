// Cambridge IELTS 12 Test 1 (Book Test 5) - Listening Parts 1 & 2 (Pages 10–13)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Family Excursions",
    instructions: "Questions 1–10\nComplete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "FAMILY EXCURSIONS",
      sections: [
        {
          heading: "Cruise on a lake",
          lines: [
            { text: "Example\n• Travel on an old steamship", noBullet: true },
            { prefix: "Can take photos of the ", number: 1, suffix: " that surround the lake" }
          ]
        },
        {
          heading: "Farm visit",
          lines: [
            { text: "Children can help feed the sheep" },
            { prefix: "Visit can include a 40-minute ride on a ", number: 2, suffix: "", noMarker: true, indent: true },
            { prefix: "Visitors can walk in the farm's ", number: 3, suffix: " by the lake" },
            { prefix: "", number: 4, suffix: " is available at extra cost", noMarker: true, indent: true }
          ]
        },
        {
          heading: "Cycling trips",
          lines: [
            { text: "Cyclists explore the Back Road", noMarker: true, indent: true },
            { prefix: "A ", number: 5, suffix: " is provided", noMarker: true, indent: true },
            { prefix: "Only suitable for cyclists who have some ", number: 6, suffix: "" },
            { prefix: "Bikes can be hired from ", number: 7, suffix: " (near the Cruise Ship Terminal)", noMarker: true, indent: true },
            { text: "Cyclists need:" },
            { text: "– a repair kit", isSubItem: true },
            { text: "food and drink", noMarker: true, indent: true },
            { prefix: "– a ", number: 8, suffix: " (can be hired)", isSubItem: true },
            { prefix: "There are no ", number: 9, suffix: " or accommodation in the area" }
          ]
        },
        {
          heading: "Cost",
          lines: [
            { prefix: "Total cost for whole family of cruise and farm visit: $", number: 10, suffix: "", noBullet: true }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["mountains"] },
      { number: 2, type: "fill_notes", answers: ["horse"] },
      { number: 3, type: "fill_notes", answers: ["garden", "gardens"] },
      { number: 4, type: "fill_notes", answers: ["lunch"] },
      { number: 5, type: "fill_notes", answers: ["map"] },
      { number: 6, type: "fill_notes", answers: ["experience"] },
      { number: 7, type: "fill_notes", answers: ["Ratchesons"] },
      { number: 8, type: "fill_notes", answers: ["helmet"] },
      { number: 9, type: "fill_notes", answers: ["shops"] },
      { number: 10, type: "fill_notes", answers: ["267", "$267"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Talk to new kitchen assistants",
    instructions: "Questions 11–14: Choose the correct letter, A, B or C.\nQuestions 15 and 16: Choose TWO letters, A–E.\nQuestions 17–20: What is the responsibility of each of the following restaurant staff? Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 17–20.",
    questionsRange: [11, 20],
    boxTitle: "Responsibilities",
    boxOptions: [
      "A training courses",
      "B food stocks",
      "C first aid",
      "D breakages",
      "E staff discounts",
      "F timetables"
    ],
    items: [
      {
        number: 11,
        type: "multiple_choice",
        groupHeader: "Questions 11–14\nChoose the correct letter, A, B or C.\n\nTalk to new kitchen assistants",
        question: "According to the manager, what do most people like about the job of kitchen assistant?",
        options: [
          "A the variety of work",
          "B the friendly atmosphere",
          "C the opportunities for promotion"
        ],
        answers: ["A"]
      },
      {
        number: 12,
        type: "multiple_choice",
        question: "The manager is concerned about some of the new staff's",
        options: [
          "A jewellery.",
          "B hair styles.",
          "C shoes."
        ],
        answers: ["A"]
      },
      {
        number: 13,
        type: "multiple_choice",
        question: "The manager says that the day is likely to be busy for kitchen staff because",
        options: [
          "A it is a public holiday.",
          "B the head chef is absent.",
          "C the restaurant is almost fully booked."
        ],
        answers: ["C"]
      },
      {
        number: 14,
        type: "multiple_choice",
        question: "Only kitchen staff who are 18 or older are allowed to use",
        options: [
          "A the waste disposal unit.",
          "B the electric mixer.",
          "C the meat slicer."
        ],
        answers: ["C"]
      },
      {
        number: 15,
        type: "choose_two",
        pairNumber: 16,
        groupHeader: "Questions 15 and 16\nChoose TWO letters, A–E.",
        question: "According to the manager, which TWO things can make the job of kitchen assistant stressful?",
        options: [
          "A They have to follow orders immediately.",
          "B The kitchen gets very hot.",
          "C They may not be able to take a break.",
          "D They have to do overtime.",
          "E The work is physically demanding."
        ],
        answers: ["A", "E"]
      },
      {
        number: 16,
        type: "choose_two",
        pairNumber: 15,
        answers: ["A", "E"]
      },
      {
        number: 17,
        type: "matching",
        groupHeader: "Questions 17–20\nWhat is the responsibility of each of the following restaurant staff?\nChoose FOUR answers from the box and write the correct letter, A–F, next to Questions 17–20.\n\nRestaurant staff",
        question: "Joy Parkins",
        answers: ["F"]
      },
      { number: 18, type: "matching", question: "David Field", answers: ["C"] },
      { number: 19, type: "matching", question: "Dexter Wills", answers: ["D"] },
      { number: 20, type: "matching", question: "Mike Smith", answers: ["B"] }
    ]
  }
];
