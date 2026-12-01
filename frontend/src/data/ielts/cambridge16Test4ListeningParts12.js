// Cambridge IELTS 16 Test 4 - Listening Parts 1 & 2
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Holiday rental",
    instructions: "Complete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "Holiday rental",
      sections: [
        {
          heading: "Owners' names: Jack Fitzgerald and Shirley Fitzgerald",
          lines: []
        },
        {
          heading: "Granary Cottage",
          lines: [
            { prefix: "• available for week beginning ", number: 1, suffix: " May" },
            { prefix: "• cost for the week: £", number: 2, suffix: "" }
          ]
        },
        {
          heading: "",
          lines: [
            { prefix: "", number: 3, suffix: " Cottage", isSubheading: true },
            { text: "• cost for the week: £480" },
            { prefix: "• building was originally a ", number: 4, suffix: "" },
            { prefix: "• walk through doors from living room into a ", number: 5, suffix: "" },
            { prefix: "• several ", number: 6, suffix: " spaces at the front" },
            { text: "• bathroom has a shower" },
            { prefix: "• central heating and stove that burns ", number: 7, suffix: "" },
            { prefix: "• views of old ", number: 8, suffix: " from living room" },
            { prefix: "• view of hilltop ", number: 9, suffix: " from the bedroom" }
          ]
        },
        {
          heading: "Payment",
          lines: [
            { text: "• deposit: £144" },
            { prefix: "• deadline for final payment: end of ", number: 10, suffix: "" }
          ]
        }
      ]
    },
    items: [
      { number: 1, answers: ["28th", "28th May", "28"] },
      { number: 2, answers: ["550", "£550"] },
      { number: 3, answers: ["Chervil"] },
      { number: 4, answers: ["garage"] },
      { number: 5, answers: ["garden"] },
      { number: 6, answers: ["parking"] },
      { number: 7, answers: ["wood"] },
      { number: 8, answers: ["bridge"] },
      { number: 9, answers: ["monument"] },
      { number: 10, answers: ["March"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: Local council report on traffic and highways",
    questionsRange: [11, 20],
    groups: [
      {
        groupType: "multiple_choice",
        instructions: "Choose the correct letter, A, B or C.",
        numbers: [11, 12, 13, 14],
        items: [
          {
            number: 11,
            question: "A survey found people's main concern about traffic in the area was",
            options: [
              "A cuts to public transport.",
              "B poor maintenance of roads.",
              "C changes in the type of traffic."
            ],
            answers: ["C"]
          },
          {
            number: 12,
            question: "Which change will shortly be made to the cycle path next to the river?",
            options: [
              "A It will be widened.",
              "B It will be extended.",
              "C It will be resurfaced."
            ],
            answers: ["A"]
          },
          {
            number: 13,
            question: "Plans for a pedestrian crossing have been postponed because",
            options: [
              "A the Post Office has moved.",
              "B the proposed location is unsafe.",
              "C funding is not available at present."
            ],
            answers: ["B"]
          },
          {
            number: 14,
            question: "On Station Road, notices have been erected",
            options: [
              "A telling cyclists not to leave their bikes outside the station ticket office.",
              "B asking motorists to switch off engines when waiting at the level crossing.",
              "C warning pedestrians to leave enough time when crossing the railway line."
            ],
            answers: ["B"]
          }
        ]
      },
      {
        groupType: "matching_map",
        instructions: "Label the map below.\nWrite the correct letter, A–I, next to Questions 15–20.",
        title: "Recreation ground after proposed changes",
        imageUrl: "/images/ielts/cam16_test4_listening_map.png",
        numbers: [15, 16, 17, 18, 19, 20],
        items: [
          { number: 15, statement: "New car park", answers: ["C"] },
          { number: 16, statement: "New cricket pitch", answers: ["F"] },
          { number: 17, statement: "Children's playground", answers: ["A"] },
          { number: 18, statement: "Skateboard ramp", answers: ["I"] },
          { number: 19, statement: "Pavilion", answers: ["E"] },
          { number: 20, statement: "Notice board", answers: ["H"] }
        ]
      }
    ]
  }
];
