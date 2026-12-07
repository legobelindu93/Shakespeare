const rules = [
  [
    "Présent simple",
    "Avec he, she ou it, le verbe prend généralement un -s au présent simple.",
    [
      "My sister walk to school every day.",
      "walk",
      "walks"
    ],
    [
      "The bakery opens at seven.",
      "",
      ""
    ],
    [
      "Our guide speak three languages.",
      "speak",
      "speaks"
    ]
  ],
  [
    "Depuis quand ?",
    "Since introduit un point de départ. For introduit une durée.",
    [
      "I have lived here since ten years.",
      "since",
      "for"
    ],
    [
      "We have worked together since April.",
      "",
      ""
    ],
    [
      "She has been here for Monday.",
      "for",
      "since"
    ]
  ],
  [
    "Articles",
    "Devant un nom singulier, a précède un son consonne et an un son voyelle.",
    [
      "He waited for a hour.",
      "a",
      "an"
    ],
    [
      "She bought a used bicycle.",
      "",
      ""
    ],
    [
      "We saw an unicorn in the painting.",
      "an",
      "a"
    ]
  ],
  [
    "Après un modal",
    "Après can, should ou must, le verbe reste à la base verbale.",
    [
      "My brother can swims very well.",
      "swims",
      "swim"
    ],
    [
      "You should bring a coat.",
      "",
      ""
    ],
    [
      "The guests must arrives before noon.",
      "arrives",
      "arrive"
    ]
  ],
  [
    "Indénombrables",
    "En anglais courant, advice et information sont indénombrables. Pour compter les conseils, on peut employer pieces of advice.",
    [
      "Thank you for the advices.",
      "advices.",
      "advice."
    ],
    [
      "This information is helpful.",
      "",
      ""
    ],
    [
      "We received two pieces of advices.",
      "advices.",
      "advice."
    ]
  ],
  [
    "Prétérit",
    "Avec un moment passé et terminé, comme yesterday, on emploie le prétérit pour raconter un événement.",
    [
      "Yesterday we go to the theatre.",
      "go",
      "went"
    ],
    [
      "I met the director last night.",
      "",
      ""
    ],
    [
      "Last Friday she buys a ticket.",
      "buys",
      "bought"
    ]
  ]
];
rules.push(
  ["Possessifs", "Its indique la possession. It's est la contraction de it is ou it has.", ["The bird spread it's wings.","it's","its"], ["It's cold outside.","",""], ["Its time for lunch.","Its","It's"]],
  ["Comparatifs", "Un comparatif de supériorité est suivi de than pour introduire le terme de comparaison.", ["The train is faster then the bus.","then","than"], ["This route is shorter than ours.","",""], ["Steel is heavier then cork.","then","than"]],
  ["Prépositions de temps", "On introduit une heure précise par at, un jour par on et un mois par in.", ["The performance starts on noon.","on","at"], ["The gallery opens in June.","",""], ["The group meets in Fridays.","in","on"]],
  ["Questions indirectes", "Dans une question indirecte, le sujet précède le verbe, comme dans une phrase déclarative.", ["Do you know where is Tom?","is","Tom is"], ["I wonder when the show begins.","",""], ["Can you tell me where are they?","are","they are"]],
  ["Condition irréelle", "Pour imaginer une situation différente au présent, on associe if + prétérit à would + base verbale.", ["If I knew the answer, I will tell you.","will","would"], ["If we had more time, we would stay.","",""], ["If she lived nearby, she will visit more often.","will","would"]],
  ["Passif", "Au passif, be est suivi du participe passé. Les formes écrites de write et steal sont written et stolen.", ["The letter was wrote yesterday.","wrote","written"], ["The windows were cleaned on Friday.","",""], ["The painting was stole last night.","stole","stolen"]]
);
// Un seul mot sélectionnable par erreur.
rules[9][2] = ["Do you know where he live?","live?","lives?"];
rules[9][4] = ["Can you tell me when she arrive?","arrive?","arrives?"];
rules[9][1] = "Dans une question indirecte, on conserve l’ordre sujet-verbe et l’accord du verbe. On écrit where he lives et when she arrives.";
const extra = [
 [["Her uncle cook on Sundays.","cook","cooks"],["The sun rises in the east.","",""]],
 [["We have known her for 2019.","for","since"],["I have waited for an hour.","",""]],
 [["He is an university lecturer.","an","a"],["We booked an evening flight.","",""]],
 [["You might needs a key.","needs","need"],["She could hear the orchestra.","",""]],
 [["The equipment are expensive.","are","is"],["His advice was practical.","",""]],
 [["Last winter they fly to Rome.","fly","flew"],["We left before sunrise yesterday.","",""]],
 [["The boat lost it's anchor.","it's","its"],["The fox hid its food.","",""]],
 [["This bridge is older then ours.","then","than"],["My room is warmer than yours.","",""]],
 [["The class begins in nine o’clock.","in","at"],["We arrived on Tuesday.","",""]],
 [["I wonder where she work.","work.","works."],["Do you know where Nina lives?","",""]],
 [["If I owned a boat, I will sail every day.","will","would"],["If I spoke Italian, I would call her.","",""]],
 [["The speech was give in English.","give","given"],["The parcel was sent by train.","",""]]
];
extra.forEach((items,i) => rules[i].push(...items));
const chapters = [
 {name:"Les fondamentaux", ids:[0,2,6,7], description:"Accords, articles, possessifs et comparaisons."},
 {name:"Le verbe en contexte", ids:[3,5,8,1], description:"Temps, durée, modaux et repères temporels."},
 {name:"La phrase précise", ids:[4,9,10,11], description:"Indénombrables, questions indirectes, hypothèses et passif."}
];
