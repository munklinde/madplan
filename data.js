/* Data: butikker med ugentlige tilbud + opskrifter med ingredienser og diæt-tags */

const DIETS = {
  vegetar: "Vegetar",
  vegansk: "Vegansk",
  glutenfri: "Glutenfri",
  laktosefri: "Laktosefri",
  fisk: "Fisk",
  kylling: "Kylling",
  oksekoed: "Oksekød",
  svinekoed: "Svinekød"
};

const STORES = [
  {
    id: "netto",
    name: "Netto",
    offers: [
      { product: "kyllingefilet", price: 39.95, normal: 54.95, unit: "kg" },
      { product: "havregryn", price: 9.95, normal: 14.95, unit: "pose" },
      { product: "æbler", price: 12.95, normal: 19.95, unit: "kg" },
      { product: "rugbrød", price: 14.95, normal: 19.95, unit: "stk" },
      { product: "æg", price: 19.95, normal: 26.95, unit: "bakke" }
    ]
  },
  {
    id: "lidl",
    name: "Lidl",
    offers: [
      { product: "hakket oksekød", price: 34.95, normal: 49.95, unit: "kg" },
      { product: "pasta", price: 5.95, normal: 9.95, unit: "pose" },
      { product: "tomatpassata", price: 4.95, normal: 7.95, unit: "flaske" },
      { product: "gulerødder", price: 7.95, normal: 11.95, unit: "kg" },
      { product: "ost", price: 24.95, normal: 34.95, unit: "stk" },
      { product: "mælk", price: 8.95, normal: 12.95, unit: "liter" }
    ]
  },
  {
    id: "aldi",
    name: "Aldi",
    offers: [
      { product: "laks", price: 59.95, normal: 79.95, unit: "kg" },
      { product: "bananer", price: 9.95, normal: 13.95, unit: "kg" },
      { product: "kartofler", price: 11.95, normal: 16.95, unit: "kg" },
      { product: "spinat", price: 12.95, normal: 17.95, unit: "pose" },
      { product: "yoghurt", price: 6.95, normal: 9.95, unit: "bæger" }
    ]
  },
  {
    id: "fotex",
    name: "Føtex",
    offers: [
      { product: "kyllingebryst", price: 49.95, normal: 64.95, unit: "kg" },
      { product: "laksefilet", price: 89.95, normal: 119.95, unit: "kg" },
      { product: "avocado", price: 9.95, normal: 14.95, unit: "stk" },
      { product: "hvidløg", price: 4.95, normal: 7.95, unit: "net" },
      { product: "fløde", price: 12.95, normal: 17.95, unit: "liter" }
    ]
  },
  {
    id: "rema1000",
    name: "Rema 1000",
    offers: [
      { product: "svinekoteletter", price: 29.95, normal: 42.95, unit: "kg" },
      { product: "ris", price: 12.95, normal: 17.95, unit: "pose" },
      { product: "tomatpure", price: 3.95, normal: 5.95, unit: "dåse" },
      { product: "løg", price: 6.95, normal: 9.95, unit: "kg" },
      { product: "squash", price: 8.95, normal: 12.95, unit: "stk" }
    ]
  },
  {
    id: "kvickly",
    name: "Kvickly",
    offers: [
      { product: "røde linser", price: 14.95, normal: 19.95, unit: "pose" },
      { product: "kikærter", price: 6.95, normal: 9.95, unit: "dåse" },
      { product: "fetaost", price: 16.95, normal: 22.95, unit: "stk" },
      { product: "græsk yoghurt", price: 11.95, normal: 15.95, unit: "bæger" },
      { product: "citroner", price: 7.95, normal: 10.95, unit: "net" }
    ]
  },
  {
    id: "irma",
    name: "Irma",
    offers: [
      { product: "tofu", price: 17.95, normal: 23.95, unit: "pakke" },
      { product: "quinoa", price: 22.95, normal: 29.95, unit: "pose" },
      { product: "mandler", price: 29.95, normal: 39.95, unit: "pose" },
      { product: "grønkål", price: 14.95, normal: 19.95, unit: "pose" },
      { product: "appelsiner", price: 14.95, normal: 19.95, unit: "kg" }
    ]
  },
  {
    id: "meny",
    name: "Meny",
    offers: [
      { product: "entrecote", price: 99.95, normal: 139.95, unit: "kg" },
      { product: "fersk pasta", price: 19.95, normal: 27.95, unit: "pakke" },
      { product: "parmesan", price: 34.95, normal: 44.95, unit: "stk" },
      { product: "champignon", price: 11.95, normal: 15.95, unit: "bakke" },
      { product: "kokosmælk", price: 9.95, normal: 13.95, unit: "dåse" }
    ]
  }
];

/* Ingredienser angives med normalpris; ved tilbud i valgte butikker bruges tilbudsprisen. */
const RECIPES = [
  {
    id: "havregrød",
    name: "Havregrød med æble",
    type: "morgenmad",
    tags: ["vegetar", "vegansk", "laktosefri"],
    ingredients: [
      { name: "havregryn", qty: 1, unit: "dl", price: 3.0 },
      { name: "mælk", qty: 2.5, unit: "dl", price: 3.25 },
      { name: "æbler", qty: 1, unit: "stk", price: 4.0 }
    ]
  },
  {
    id: "yoghurt-banan",
    name: "Yoghurt med banan og havregryn",
    type: "morgenmad",
    tags: ["vegetar"],
    ingredients: [
      { name: "yoghurt", qty: 1, unit: "bæger", price: 7.0 },
      { name: "bananer", qty: 1, unit: "stk", price: 3.0 },
      { name: "havregryn", qty: 0.5, unit: "dl", price: 1.5 }
    ]
  },
  {
    id: "rugbrød-æg",
    name: "Rugbrød med æg",
    type: "morgenmad",
    tags: ["vegetar"],
    ingredients: [
      { name: "rugbrød", qty: 2, unit: "skiver", price: 4.0 },
      { name: "æg", qty: 2, unit: "stk", price: 6.0 }
    ]
  },
  {
    id: "tofu-scramble",
    name: "Tofu-scramble med grønt",
    type: "morgenmad",
    tags: ["vegansk", "vegetar", "glutenfri", "laktosefri"],
    ingredients: [
      { name: "tofu", qty: 1, unit: "pakke", price: 20.0 },
      { name: "spinat", qty: 1, unit: "pose", price: 15.0 },
      { name: "løg", qty: 0.5, unit: "stk", price: 3.0 }
    ]
  },
  {
    id: "kylling-pasta",
    name: "Pasta med kylling og tomat",
    type: "aftensmad",
    tags: ["kylling"],
    ingredients: [
      { name: "kyllingefilet", qty: 0.4, unit: "kg", price: 22.0 },
      { name: "pasta", qty: 1, unit: "pose", price: 8.0 },
      { name: "tomatpassata", qty: 1, unit: "flaske", price: 6.5 },
      { name: "hvidløg", qty: 1, unit: "fed", price: 2.0 },
      { name: "løg", qty: 1, unit: "stk", price: 5.0 }
    ]
  },
  {
    id: "bolognese",
    name: "Spaghetti bolognese",
    type: "aftensmad",
    tags: ["oksekoed"],
    ingredients: [
      { name: "hakket oksekød", qty: 0.4, unit: "kg", price: 20.0 },
      { name: "pasta", qty: 1, unit: "pose", price: 8.0 },
      { name: "tomatpassata", qty: 1, unit: "flaske", price: 6.5 },
      { name: "gulerødder", qty: 2, unit: "stk", price: 4.0 },
      { name: "løg", qty: 1, unit: "stk", price: 5.0 }
    ]
  },
  {
    id: "laks-kartofler",
    name: "Laks med kartofler og spinat",
    type: "aftensmad",
    tags: ["fisk", "glutenfri"],
    ingredients: [
      { name: "laks", qty: 0.4, unit: "kg", price: 32.0 },
      { name: "kartofler", qty: 0.6, unit: "kg", price: 10.0 },
      { name: "spinat", qty: 1, unit: "pose", price: 15.0 },
      { name: "citroner", qty: 1, unit: "stk", price: 3.0 }
    ]
  },
  {
    id: "svinekotkotletter",
    name: "Svinekoteletter med kartofler",
    type: "aftensmad",
    tags: ["svinekoed", "glutenfri"],
    ingredients: [
      { name: "svinekoteletter", qty: 0.4, unit: "kg", price: 17.0 },
      { name: "kartofler", qty: 0.6, unit: "kg", price: 10.0 },
      { name: "gulerødder", qty: 3, unit: "stk", price: 6.0 }
    ]
  },
  {
    id: "linsegryde",
    name: "Linsegryde med grøntsager",
    type: "aftensmad",
    tags: ["vegansk", "vegetar", "glutenfri", "laktosefri"],
    ingredients: [
      { name: "røde linser", qty: 1, unit: "pose", price: 17.0 },
      { name: "kokosmælk", qty: 1, unit: "dåse", price: 11.0 },
      { name: "gulerødder", qty: 3, unit: "stk", price: 6.0 },
      { name: "løg", qty: 1, unit: "stk", price: 5.0 },
      { name: "tomatpure", qty: 1, unit: "dåse", price: 4.5 }
    ]
  },
  {
    id: "kikærterisotto",
    name: "Kikærter i kokosmælk med ris",
    type: "aftensmad",
    tags: ["vegansk", "vegetar", "glutenfri", "laktosefri"],
    ingredients: [
      { name: "kikærter", qty: 2, unit: "dåser", price: 14.0 },
      { name: "kokosmælk", qty: 1, unit: "dåse", price: 11.0 },
      { name: "ris", qty: 1, unit: "pose", price: 14.0 },
      { name: "spinat", qty: 1, unit: "pose", price: 15.0 }
    ]
  },
  {
    id: "tofu-wok",
    name: "Tofu-wok med grøntsager og ris",
    type: "aftensmad",
    tags: ["vegansk", "vegetar", "laktosefri"],
    ingredients: [
      { name: "tofu", qty: 1, unit: "pakke", price: 20.0 },
      { name: "ris", qty: 1, unit: "pose", price: 14.0 },
      { name: "squash", qty: 1, unit: "stk", price: 10.0 },
      { name: "gulerødder", qty: 2, unit: "stk", price: 4.0 },
      { name: "løg", qty: 1, unit: "stk", price: 5.0 }
    ]
  },
  {
    id: "frittata",
    name: "Grøntsagsfrittata",
    type: "aftensmad",
    tags: ["vegetar", "glutenfri"],
    ingredients: [
      { name: "æg", qty: 4, unit: "stk", price: 12.0 },
      { name: "spinat", qty: 1, unit: "pose", price: 15.0 },
      { name: "fetaost", qty: 1, unit: "stk", price: 20.0 },
      { name: "løg", qty: 1, unit: "stk", price: 5.0 }
    ]
  },
  {
    id: "kylling-ris",
    name: "Kylling i karry med ris",
    type: "aftensmad",
    tags: ["kylling"],
    ingredients: [
      { name: "kyllingebryst", qty: 0.4, unit: "kg", price: 26.0 },
      { name: "ris", qty: 1, unit: "pose", price: 14.0 },
      { name: "kokosmælk", qty: 1, unit: "dåse", price: 11.0 },
      { name: "æbler", qty: 1, unit: "stk", price: 4.0 },
      { name: "løg", qty: 1, unit: "stk", price: 5.0 }
    ]
  },
  {
    id: "laksepasta",
    name: "Pasta med laks og fløde",
    type: "aftensmad",
    tags: ["fisk"],
    ingredients: [
      { name: "laksefilet", qty: 0.3, unit: "kg", price: 36.0 },
      { name: "fersk pasta", qty: 1, unit: "pakke", price: 24.0 },
      { name: "fløde", qty: 2, unit: "dl", price: 4.0 },
      { name: "champignon", qty: 1, unit: "bakke", price: 13.0 },
      { name: "citroner", qty: 1, unit: "stk", price: 3.0 }
    ]
  },
  {
    id: "bøf-grønt",
    name: "Oksebøf med kartofler og grønt",
    type: "aftensmad",
    tags: ["oksekoed", "glutenfri"],
    ingredients: [
      { name: "entrecote", qty: 0.4, unit: "kg", price: 56.0 },
      { name: "kartofler", qty: 0.6, unit: "kg", price: 10.0 },
      { name: "champignon", qty: 1, unit: "bakke", price: 13.0 }
    ]
  },
  {
    id: "græsk-salat",
    name: "Græsk salat med feta og kikærter",
    type: "frokost",
    tags: ["vegetar", "glutenfri"],
    ingredients: [
      { name: "kikærter", qty: 1, unit: "dåse", price: 7.0 },
      { name: "fetaost", qty: 1, unit: "stk", price: 20.0 },
      { name: "græsk yoghurt", qty: 1, unit: "bæger", price: 13.0 },
      { name: "citroner", qty: 1, unit: "stk", price: 3.0 },
      { name: "løg", qty: 0.5, unit: "stk", price: 2.5 }
    ]
  },
  {
    id: "avocado-rugbrød",
    name: "Rugbrød med avocado og æg",
    type: "frokost",
    tags: ["vegetar"],
    ingredients: [
      { name: "rugbrød", qty: 2, unit: "skiver", price: 4.0 },
      { name: "avocado", qty: 1, unit: "stk", price: 12.0 },
      { name: "æg", qty: 1, unit: "stk", price: 3.0 }
    ]
  },
  {
    id: "quinoa-salat",
    name: "Quinoasalat med grønkål og æble",
    type: "frokost",
    tags: ["vegansk", "vegetar", "glutenfri", "laktosefri"],
    ingredients: [
      { name: "quinoa", qty: 1, unit: "pose", price: 26.0 },
      { name: "grønkål", qty: 1, unit: "pose", price: 17.0 },
      { name: "æbler", qty: 1, unit: "stk", price: 4.0 },
      { name: "mandler", qty: 0.5, unit: "håndfuld", price: 15.0 }
    ]
  },
  {
    id: "tomat-suppe",
    name: "Tomat-suppe med rugbrød",
    type: "frokost",
    tags: ["vegansk", "vegetar"],
    ingredients: [
      { name: "tomatpassata", qty: 1, unit: "flaske", price: 6.5 },
      { name: "løg", qty: 1, unit: "stk", price: 5.0 },
      { name: "hvidløg", qty: 1, unit: "fed", price: 2.0 },
      { name: "rugbrød", qty: 2, unit: "skiver", price: 4.0 }
    ]
  },
  {
    id: "kylling-salat",
    name: "Kyllingesalat med grøntsager",
    type: "frokost",
    tags: ["kylling", "glutenfri", "laktosefri"],
    ingredients: [
      { name: "kyllingefilet", qty: 0.3, unit: "kg", price: 16.5 },
      { name: "gulerødder", qty: 2, unit: "stk", price: 4.0 },
      { name: "avocado", qty: 1, unit: "stk", price: 12.0 },
      { name: "appelsiner", qty: 2, unit: "stk", price: 8.0 }
    ]
  }
];
