// Cambridge IELTS 13 Test 4 - Listening Parts 1 & 2 (Pages 76–78)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Alex's Training",
    instructions: "Questions 1–10\nComplete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "Alex's Training",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Example\nAlex completed his training in 2014", noBullet: true }
          ]
        },
        {
          heading: "About the applicant:",
          lines: [
            { prefix: "At first, Alex did his training in the ", number: 1, suffix: " department." },
            { prefix: "Alex didn't have a qualification from school in ", number: 2, suffix: "." },
            { prefix: "Alex thinks he should have done the diploma in ", number: 3, suffix: " skills." },
            { prefix: "Age of other trainees: the youngest was ", number: 4, suffix: "." }
          ]
        },
        {
          heading: "Benefits of doing training at JPNW:",
          lines: [
            { text: "Lots of opportunities because of the size of the organisation." },
            { prefix: "Trainees receive the same amount of ", number: 5, suffix: " as permanent staff." },
            { text: "The training experience increases people's confidence a lot." },
            { prefix: "Trainees go to ", number: 6, suffix: " one day per month." },
            { prefix: "The company is in a convenient ", number: 7, suffix: "." }
          ]
        },
        {
          heading: "Advice for interview:",
          lines: [
            { prefix: "Don't wear ", number: 8, suffix: "." },
            { prefix: "Don't be ", number: 9, suffix: "." },
            { prefix: "Make sure you ", number: 10, suffix: "." }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["Finance"] },
      { number: 2, type: "fill_notes", answers: ["Maths", "Math", "Mathematics"] },
      { number: 3, type: "fill_notes", answers: ["business"] },
      { number: 4, type: "fill_notes", answers: ["17", "seventeen"] },
      { number: 5, type: "fill_notes", answers: ["holiday", "holidays", "vacation", "vacations"] },
      { number: 6, type: "fill_notes", answers: ["college"] },
      { number: 7, type: "fill_notes", answers: ["location"] },
      { number: 8, type: "fill_notes", answers: ["jeans"] },
      { number: 9, type: "fill_notes", answers: ["late"] },
      { number: 10, type: "fill_notes", answers: ["smile"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: The Snow Centre",
    instructions: "Questions 11–16: Choose the correct letter, A, B or C.\nQuestions 17–20: What information does Annie give about skiing on each of the following mountain trails?",
    questionsRange: [11, 20],
    boxTitle: "Information",
    boxOptions: [
      "A It has a good place to stop and rest.",
      "B It is suitable for all abilities.",
      "C It involves crossing a river.",
      "D It demands a lot of skill.",
      "E It may be closed in bad weather.",
      "F It has some very narrow sections."
    ],
    items: [
      {
        number: 11,
        type: "multiple_choice",
        groupHeader: "Questions 11–16\nChoose the correct letter, A, B or C.\n\nThe Snow Centre",
        question: "Annie recommends that when cross-country skiing, the visitors should",
        options: [
          "A get away from the regular trails.",
          "B stop to enjoy views of the scenery.",
          "C go at a slow speed at the beginning."
        ],
        answers: ["A"]
      },
      {
        number: 12,
        type: "multiple_choice",
        question: "What does Annie tell the group about this afternoon's dog-sled trip?",
        options: [
          "A Those who want to can take part in a race.",
          "B Anyone has the chance to drive a team of dogs.",
          "C One group member will be chosen to lead the trail."
        ],
        answers: ["B"]
      },
      {
        number: 13,
        type: "multiple_choice",
        question: "What does Annie say about the team relay event?",
        options: [
          "A All participants receive a medal.",
          "B The course is 4 km long.",
          "C Each team is led by a teacher."
        ],
        answers: ["A"]
      },
      {
        number: 14,
        type: "multiple_choice",
        question: "On the snow-shoe trip, the visitors will",
        options: [
          "A visit an old gold mine.",
          "B learn about unusual flowers.",
          "C climb to the top of a mountain."
        ],
        answers: ["C"]
      },
      {
        number: 15,
        type: "multiple_choice",
        question: "The cost of accommodation in the mountain hut includes",
        options: [
          "A a supply of drinking water.",
          "B transport of visitors' luggage.",
          "C cooked meals."
        ],
        answers: ["A"]
      },
      {
        number: 16,
        type: "multiple_choice",
        question: "If there is a storm while the visitors are in the hut, they should",
        options: [
          "A contact the bus driver.",
          "B wait until the weather improves.",
          "C use the emergency locator beacon."
        ],
        answers: ["B"]
      },
      {
        number: 17,
        type: "matching",
        groupHeader: "Questions 17–20\nWhat information does Annie give about skiing on each of the following mountain trails?\nChoose FOUR answers from the box and write the correct letter, A–F, next to Questions 17–20.\n\nMountain trails",
        question: "Highland Trail",
        answers: ["B"]
      },
      { number: 18, type: "matching", question: "Pine Trail", answers: ["D"] },
      { number: 19, type: "matching", question: "Stony Trail", answers: ["A"] },
      { number: 20, type: "matching", question: "Loser's Trail", answers: ["E"] }
    ]
  }
];
