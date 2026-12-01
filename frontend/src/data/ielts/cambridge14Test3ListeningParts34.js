// Cambridge IELTS 14 Test 3 - Listening Parts 3 & 4 (Pages 56–58)
export const listeningParts34 = [
  {
    partNumber: 3,
    title: "Part 3: Background on school marching band",
    instructions: "Questions 21–26: Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.\nQuestions 27–30: Choose FOUR answers from the box and write the correct letter, A–F.",
    questionsRange: [21, 30],
    noteBlock: {
      groupTitle: "Questions 21–26",
      title: "Background on school marching band",
      noBullets: true,
      sections: [
        {
          lines: [
            { prefix: "It consists of around ", number: 21, suffix: " students." },
            { prefix: "It is due to play in a ", number: 22, suffix: " band competition." },
            { prefix: "It has been invited to play in the town's ", number: 23, suffix: "." },
            { prefix: "They have listened to a talk by a ", number: 24, suffix: "." },
            { prefix: "Joe will discuss a ", number: 25, suffix: " with the band." },
            { prefix: "Joe hopes the band will attend a ", number: 26, suffix: " next month." }
          ]
        }
      ]
    },
    boxTitle: "Problems",
    boxOptions: [
      "A makes a lot of mistakes in rehearsals",
      "B keeps making unhelpful suggestions",
      "C has difficulty with rhythm",
      "D misses too many rehearsals",
      "E has a health problem",
      "F doesn't mix with other students"
    ],
    items: [
      { number: 21, type: "fill_notes", answers: ["50", "fifty"] },
      { number: 22, type: "fill_notes", answers: ["regional"] },
      { number: 23, type: "fill_notes", answers: ["carnival"] },
      { number: 24, type: "fill_notes", answers: ["drummer"] },
      { number: 25, type: "fill_notes", answers: ["film"] },
      { number: 26, type: "fill_notes", answers: ["parade"] },
      {
        number: 27,
        type: "matching",
        groupHeader: "Questions 27–30\nWhat problem does Joe mention in connection with each of the following band members?\nChoose FOUR answers from the box and write the correct letter, A–F, next to Questions 27–30.\nBand members",
        question: "flautist",
        options: ["A", "B", "C", "D", "E", "F"],
        answers: ["D"]
      },
      { number: 28, type: "matching", question: "trumpeter", options: ["A", "B", "C", "D", "E", "F"], answers: ["B"] },
      { number: 29, type: "matching", question: "trombonist", options: ["A", "B", "C", "D", "E", "F"], answers: ["E"] },
      { number: 30, type: "matching", question: "percussionist", options: ["A", "B", "C", "D", "E", "F"], answers: ["F"] }
    ]
  },
  {
    partNumber: 4,
    title: "Part 4: Concerts in university arts festival",
    instructions: "Complete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.",
    questionsRange: [31, 40],
    noteBlock: {
      title: "Concerts in university arts festival",
      sections: [
        {
          heading: "Concert 1",
          lines: [
            { text: "• Australian composer: Liza Lim" },
            { prefix: "• studied piano and ", number: 31, suffix: " before turning to composition" },
            { text: "• performers and festivals around the world have given her a lot of commissions" },
            { prefix: "• compositions show a great deal of ", number: 32, suffix: " and are drawn from various cultural sources" },
            { prefix: "• her music is very expressive and also ", number: 33, suffix: "" },
            { prefix: "• festival will include her ", number: 34, suffix: " called The Oresteia" },
            { prefix: "• Lim described the sounds in The Oresteia as ", number: 35, suffix: "" },
            { text: "• British composers: Ralph Vaughan Williams, Frederick Delius" }
          ]
        },
        {
          heading: "Concert 2",
          lines: [
            { text: "• British composers: Benjamin Britten, Judith Weir" },
            { text: "• Australian composer: Ross Edwards" },
            { text: "• festival will include The Tower of Remoteness, inspired by nature" },
            { prefix: "• The Tower of Remoteness is performed by piano and ", number: 36, suffix: "" },
            { text: "• compositions include music for children" },
            { prefix: "• celebrates Australia's cultural ", number: 37, suffix: "" }
          ]
        },
        {
          heading: "Concert 3",
          lines: [
            { text: "• Australian composer: Carl Vine" },
            { text: "• played cornet then piano" },
            { prefix: "• studied ", number: 38, suffix: " before studying music" },
            { text: "• worked in Sydney as a pianist and composer" },
            { prefix: "• became well known as composer of music for ", number: 39, suffix: "" },
            { prefix: "• festival will include his music for the 1996 ", number: 40, suffix: "" },
            { text: "• British composers: Edward Elgar, Thomas Adès" }
          ]
        }
      ]
    },
    items: [
      { number: 31, type: "fill_notes", answers: ["violin"] },
      { number: 32, type: "fill_notes", answers: ["energy"] },
      { number: 33, type: "fill_notes", answers: ["complex"] },
      { number: 34, type: "fill_notes", answers: ["opera"] },
      { number: 35, type: "fill_notes", answers: ["disturbing"] },
      { number: 36, type: "fill_notes", answers: ["clarinet"] },
      { number: 37, type: "fill_notes", answers: ["diversity"] },
      { number: 38, type: "fill_notes", answers: ["physics"] },
      { number: 39, type: "fill_notes", answers: ["dance"] },
      { number: 40, type: "fill_notes", answers: ["Olympics"] }
    ]
  }
];
