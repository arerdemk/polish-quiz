// Narzędnik (tekil). z + (with), transport (Jadę autobusem), być + meslek.
// {sıfat eki} mavi, [isim eki] turuncu.
addQuiz({
  id: "narzednik",
  title: "Narzędnik: with, by",
  tag: "Narzędnik",
  intro: "With what? By what? Type the words in Narzędnik.",
  prompt: "Words:",
  before: "",
  after: ".",
  cheat: {
    title: "Narzędnik (singular) · Kim? Czym?",
    rows: [
      ["Masculine", "-ym / -im", "-em / -iem", "żółt{ym} ser[em]"],
      ["Feminine", "-ą", "-ą", "śwież{ą} cytryn[ą]"],
      ["Neuter", "-ym / -im", "-em / -iem", "zimn{ym} mlek[iem]"]
    ],
    note: "After z / ze (with), for transport (Jadę autobus[em]) and after być (Jestem student[em]). After k / g: -iem."
  },
  levels: [
    {
      name: "Level 1",
      sub: "z + one word",
      items: [
        { before: "Herbata z",  base: "cytryna",  answer: "cytryn[ą]",  g: "f",  where: "At the café",       en: "Tea with lemon." },
        { before: "Kanapka z",  base: "ser",      answer: "ser[em]",    g: "m",  where: "At the bakery",     en: "A sandwich with cheese." },
        { before: "Kawa z",     base: "mleko",    answer: "mlek[iem]",  g: "n",  where: "At the café",       en: "Coffee with milk." },
        { before: "Spacer z",   base: "brat",     answer: "brat[em]",   g: "ma", where: "On Sunday",         en: "A walk with my brother." },
        { before: "Pierogi z",  base: "kapusta",  answer: "kapust[ą]",  g: "f",  where: "At the restaurant", en: "Pierogi with cabbage." },
        { before: "Bułka z",    base: "masło",    answer: "masł[em]",   g: "n",  where: "At breakfast",      en: "A roll with butter." },
        { before: "Zupa z",     base: "makaron",  answer: "makaron[em]", g: "m", where: "At the restaurant", en: "Soup with noodles." }
      ]
    },
    {
      name: "Level 2",
      sub: "Jadę… (transport)",
      items: [
        { before: "Jadę", base: "autobus",   answer: "autobus[em]",  g: "m", where: "To work",          en: "I'm going by bus." },
        { before: "Jadę", base: "taksówka",  answer: "taksówk[ą]",   g: "f", where: "To the airport",   en: "I'm going by taxi." },
        { before: "Jadę", base: "metro",     answer: "metr[em]",     g: "n", where: "To the centre",    en: "I'm going by metro." },
        { before: "Jadę", base: "pociąg",    answer: "pociąg[iem]",  g: "m", where: "To Kraków",        en: "I'm going by train." },
        { before: "Jadę", base: "hulajnoga", answer: "hulajnog[ą]",  g: "f", where: "To the park",      en: "I'm going by scooter." },
        { before: "Jadę", base: "auto",      answer: "aut[em]",      g: "n", where: "To the shop",      en: "I'm going by car." },
        { before: "Jadę", base: "tramwaj",   answer: "tramwaj[em]",  g: "m", where: "To the old town",  en: "I'm going by tram." }
      ]
    },
    {
      name: "Level 3",
      sub: "Adjective + noun",
      items: [
        { before: "Kawa z",             base: "zimne mleko",      answer: "zimn{ym} mlek[iem]",       g: "n",  where: "At the café",       en: "Coffee with cold milk." },
        { before: "Herbata ze",         base: "świeża cytryna",   answer: "śwież{ą} cytryn[ą]",       g: "f",  where: "At the café",       en: "Tea with fresh lemon." },
        { before: "Kanapka z",          base: "żółty ser",        answer: "żółt{ym} ser[em]",         g: "m",  where: "At the bakery",     en: "A sandwich with yellow cheese." },
        { before: "Idę do kina z",      base: "dobry przyjaciel", answer: "dobr{ym} przyjaciel[em]",  g: "ma", where: "On Friday",         en: "I'm going to the cinema with a good friend." },
        { before: "Jestem",             base: "dobra studentka",  answer: "dobr{ą} studentk[ą]",      g: "f",  where: "At school",         en: "I'm a good student." },
        { before: "Sałatka z",          base: "gotowane jajko",   answer: "gotowan{ym} jajk[iem]",    g: "n",  where: "At lunch",          en: "A salad with a boiled egg." },
        { before: "Jadę",               base: "nowy tramwaj",     answer: "now{ym} tramwaj[em]",      g: "m",  where: "To work",           en: "I'm going by the new tram." }
      ]
    },
    {
      name: "Level 4",
      sub: "Your own words",
      builder: { case: "ins", before: "Idę tam z", zze: true, after: ".", intro: "Find any word in English, see it in Polish, then say what you go there with." }
    }
  ]
});
