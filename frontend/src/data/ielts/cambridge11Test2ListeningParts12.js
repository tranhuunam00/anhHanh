// Cambridge IELTS 11 Test 2 - Listening Parts 1 & 2 (Pages 33–36)
export const listeningParts12 = [
  {
    partNumber: 1,
    title: "Part 1: Enquiry about joining Youth Council",
    instructions: "Questions 1–10\nComplete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [1, 10],
    noteBlock: {
      title: "Enquiry about joining Youth Council",
      sections: [
        {
          heading: "",
          lines: [
            { text: "Example\nName: Roger Brown", noBullet: true }
          ]
        },
        {
          heading: "",
          lines: [
            { text: "Age: 18", noBullet: true },
            { prefix: "Currently staying in a ", number: 1, suffix: " during the week", noBullet: true },
            { prefix: "Postal address: 17, ", number: 2, suffix: " Street, Stamford, Lincs", noBullet: true },
            { prefix: "Postcode: ", number: 3, suffix: "", noBullet: true },
            { prefix: "Occupation: student and part-time job as a ", number: 4, suffix: "", noBullet: true },
            { prefix: "Studying ", number: 5, suffix: " (major subject) and history (minor subject)", noBullet: true },
            {
              noBullet: true,
              segments: [
                { prefix: "Hobbies: does a lot of ", number: 6, suffix: ", and is interested in the " },
                { prefix: "", number: 7, suffix: "" }
              ]
            },
            { prefix: "On Youth Council, wants to work with young people who are ", number: 8, suffix: "", noBullet: true },
            { prefix: "Will come to talk to the Elections Officer next Monday at ", number: 9, suffix: " pm", noBullet: true },
            { prefix: "Mobile number: ", number: 10, suffix: "", noBullet: true }
          ]
        }
      ]
    },
    items: [
      { number: 1, type: "fill_notes", answers: ["hostel"] },
      { number: 2, type: "fill_notes", answers: ["Buckleigh"] },
      { number: 3, type: "fill_notes", answers: ["PE9 7QT", "PE97QT"] },
      { number: 4, type: "fill_notes", answers: ["waiter"] },
      { number: 5, type: "fill_notes", answers: ["politics"] },
      { number: 6, type: "fill_notes", answers: ["cycling"] },
      { number: 7, type: "fill_notes", answers: ["cinema"] },
      { number: 8, type: "fill_notes", answers: ["disabled"] },
      { number: 9, type: "fill_notes", answers: ["4.30", "4:30", "4.30 pm", "4:30 pm", "half past four"] },
      { number: 10, type: "fill_notes", answers: ["07788 136711", "07788136711"] }
    ]
  },
  {
    partNumber: 2,
    title: "Part 2: New staff at theatre",
    instructions: "Questions 11 and 12: Choose TWO letters, A–E.\nQuestions 13 and 14: Choose TWO letters, A–E.\nQuestions 15 and 16: Choose TWO letters, A–E.\nQuestions 17–20: Label the plan below. Write the correct letter, A–G, next to Questions 17–20.",
    questionsRange: [11, 20],
    mapImage: "/images/ielts/cam11_test2_listening_map.png",
    mapTitle: "Ground floor plan of theatre",
    mapInstructions: "Label the plan below.\nWrite the correct letter, A–G, next to Questions 17–20.",
    mapLetters: ["A", "B", "C", "D", "E", "F", "G"],
    items: [
      {
        number: 11,
        type: "choose_two",
        pairNumber: 12,
        groupHeader: "Questions 11 and 12\nChoose TWO letters, A–E.\n\nNew staff at theatre",
        question: "Which TWO changes have been made so far during the refurbishment of the theatre?",
        options: [
          "A Some rooms now have a different use.",
          "B A different type of seating has been installed.",
          "C An elevator has been installed.",
          "D The outside of the building has been repaired.",
          "E Extra seats have been added."
        ],
        answers: ["A", "B"]
      },
      { number: 12, type: "choose_two", pairNumber: 11, answers: ["A", "B"] },
      {
        number: 13,
        type: "choose_two",
        pairNumber: 14,
        groupHeader: "Questions 13 and 14\nChoose TWO letters, A–E.",
        question: "Which TWO facilities does the theatre currently offer to the public?",
        options: [
          "A rooms for hire",
          "B backstage tours",
          "C hire of costumes",
          "D a bookshop",
          "E a café"
        ],
        answers: ["B", "D"]
      },
      { number: 14, type: "choose_two", pairNumber: 13, answers: ["B", "D"] },
      {
        number: 15,
        type: "choose_two",
        pairNumber: 16,
        groupHeader: "Questions 15 and 16\nChoose TWO letters, A–E.",
        question: "Which TWO workshops does the theatre currently offer?",
        options: [
          "A sound",
          "B acting",
          "C making puppets",
          "D make-up",
          "E lighting"
        ],
        answers: ["C", "E"]
      },
      { number: 16, type: "choose_two", pairNumber: 15, answers: ["C", "E"] },
      { number: 17, type: "map_labeling", question: "box office", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["G"] },
      { number: 18, type: "map_labeling", question: "theatre manager's office", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["D"] },
      { number: 19, type: "map_labeling", question: "lighting box", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["B"] },
      { number: 20, type: "map_labeling", question: "artistic director's office", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["F"] }
    ]
  }
];
