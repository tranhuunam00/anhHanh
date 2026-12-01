// Cambridge IELTS 14 Test 4 - Listening Parts 3 & 4 (Pages 79–81)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Children's Literature Module",
    instructions: "Questions 21–25: Choose the correct letter, A, B or C.\nQuestions 26–30: Choose FIVE answers from the box and write the correct letter, A–G.",
    questionsRange: [21, 30],
    boxTitle: "Comments",
    boxOptions: [
      "A translated into many other languages",
      "B hard to read",
      "C inspired a work in a different area of art",
      "D more popular than the author's other works",
      "E original title refers to another book",
      "F started a new genre",
      "G unlikely topic"
    ],
    items: [
      {
        number: 21,
        type: "multiple_choice",
        groupHeader: "Questions 21–25\nChoose the correct letter, A, B or C.",
        question: "What does Trevor find interesting about the purpose of children's literature?",
        options: [
          "A the fact that authors may not realise what values they're teaching",
          "B the fact that literature can be entertaining and educational at the same time",
          "C the fact that adults expect children to imitate characters in literature"
        ],
        answers: ["A"]
      },
      {
        number: 22,
        type: "multiple_choice",
        question: "Trevor says the module about the purpose of children's literature made him",
        options: [
          "A analyse some of the stories that his niece reads.",
          "B wonder how far popularity reflects good quality.",
          "C decide to start writing some children's stories."
        ],
        answers: ["C"]
      },
      {
        number: 23,
        type: "multiple_choice",
        question: "Stephanie is interested in the Pictures module because",
        options: [
          "A she intends to become an illustrator.",
          "B she can remember beautiful illustrations from her childhood.",
          "C she believes illustrations are more important than words."
        ],
        answers: ["A"]
      },
      {
        number: 24,
        type: "multiple_choice",
        question: "Trevor and Stephanie agree that comics",
        options: [
          "A are inferior to books.",
          "B have the potential for being useful.",
          "C discourage children from using their imagination."
        ],
        answers: ["B"]
      },
      {
        number: 25,
        type: "multiple_choice",
        question: "With regard to books aimed at only boys or only girls, Trevor was surprised",
        options: [
          "A how long the distinction had gone unquestioned.",
          "B how few books were aimed at both girls and boys.",
          "C how many children enjoyed books intended for the opposite sex."
        ],
        answers: ["B"]
      },
      {
        number: 26,
        type: "matching",
        groupHeader: "Questions 26–30\nWhat comment is made about each of these stories?\nChoose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.\nStories",
        question: "Perrault's fairy tales",
        options: ["A", "B", "C", "D", "E", "F", "G"],
        answers: ["F"]
      },
      { number: 27, type: "matching", question: "The Swiss Family Robinson", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["E"] },
      { number: 28, type: "matching", question: "The Nutcracker and The Mouse King", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["C"] },
      { number: 29, type: "matching", question: "The Lord of the Rings", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["B"] },
      { number: 30, type: "matching", question: "War Horse", options: ["A", "B", "C", "D", "E", "F", "G"], answers: ["G"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: The hunt for sunken settlements and ancient shipwrecks",
    instructions: "Complete the notes below.\nWrite ONE WORD ONLY for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "The hunt for sunken settlements and ancient shipwrecks",
      sections: [
        {
          heading: "ATLIT-YAM",
          lines: [
            { text: "• was a village on coast of eastern Mediterranean" },
            { text: "• thrived until about 7,000 BC" },
            { text: "• stone homes had a courtyard" },
            { prefix: "• had a semicircle of large stones round a ", number: 31, suffix: "" },
            { text: "• cause of destruction unknown – now under the sea" },
            { text: "• biggest settlement from the prehistoric period found on the seabed" },
            { prefix: "• research carried out into structures, ", number: 32, suffix: " and human remains" }
          ]
        },
        {
          heading: "TRADITIONAL AUTONOMOUS UNDERWATER VEHICLES (AUVs)",
          lines: [
            { prefix: "• used in the oil industry, e.g. to make ", number: 33, suffix: "" },
            { prefix: "• problems: they were expensive and ", number: 34, suffix: "" }
          ]
        },
        {
          heading: "LATEST AUVs",
          lines: [
            { text: "• much easier to use, relatively cheap, sophisticated" },
            { text: "Tests:", isSubheading: true },
            { prefix: "• Marzamemi, Sicily: found ancient Roman ships carrying architectural elements made of ", number: 35, suffix: "" },
            { text: "Underwater internet:", isSubheading: true },
            { prefix: "• ", number: 36, suffix: " is used for short distance communication, acoustic waves for long distance" },
            { text: "• plans for communication with researchers by satellite" },
            { prefix: "• AUV can send data to another AUV that has better ", number: 37, suffix: ", for example" },
            { text: "Planned research in Gulf of Baratti:", isSubheading: true },
            { text: "• to find out more about wrecks of ancient Roman ships, including" },
            { prefix: "one carrying ", number: 38, suffix: " supplies; tablets may have been used", isSubItem: true },
            { prefix: "for cleaning the ", number: 39, suffix: "", noMarker: true, indent: true },
            { prefix: "others carrying containers of olive oil or ", number: 40, suffix: "", isSubItem: true }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["spring"] },
      { number: 32, type: "fill_notes", answers: ["tools"] },
      { number: 33, type: "fill_notes", answers: ["maps"] },
      { number: 34, type: "fill_notes", answers: ["heavy"] },
      { number: 35, type: "fill_notes", answers: ["marble"] },
      { number: 36, type: "fill_notes", answers: ["light"] },
      { number: 37, type: "fill_notes", answers: ["camera", "cameras"] },
      { number: 38, type: "fill_notes", answers: ["medical"] },
      { number: 39, type: "fill_notes", answers: ["eyes"] },
      { number: 40, type: "fill_notes", answers: ["wine"] }
    ]
  }
];
