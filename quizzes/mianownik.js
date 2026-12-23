// Mianownik (konu 1/7). Her seviye 7 soru: 2 dişil (f), 2 eril cansız (m), 2 nötr (n), 1 eril canlı (ma).
// Sadece düzenli isimler (eril = ünsüz, dişil = -a, nötr = -o/-e). İstisna yok (mężczyzna, noc vb.).
// {sıfat eki} mavi, [isim eki] turuncu.
addQuiz({
  id: "mianownik",
  title: "Mianownik: he, she, it",
  tag: "Mianownik",
  intro: "Make the adjective match the noun: he, she or it?",
  prompt: "Words:",
  before: "To jest",
  after: ".",
  genders: { f: "feminine · she", m: "masculine · he", ma: "masculine · he (living)", n: "neuter · it" },
  cheat: {
    title: "Mianownik (singular) · Kto? Co?",
    rows: [
      ["Masculine · he", "-y / -i", "consonant", "duż{y} dom"],
      ["Feminine · she", "-a", "-a", "duż{a} kaw[a]"],
      ["Neuter · it", "-e / -ie", "-o / -e", "duż{e} okn[o]"]
    ],
    note: "After k / g: wysok{i}, wysok{a}, wysok{ie}."
  },
  levels: [
    {
      name: "Level 1",
      sub: "duży · duża · duże",
      items: [
        { base: "duży + kawa",   answer: "duż{a} kawa",  g: "f",  where: "At the café",       en: "This is a big coffee." },
        { base: "duży + dom",    answer: "duży dom",     g: "m",  where: "On the street",     en: "This is a big house." },
        { base: "duży + okno",   answer: "duż{e} okno",  g: "n",  where: "At home",           en: "This is a big window." },
        { base: "duży + pies",   answer: "duży pies",    g: "ma", where: "In the park",       en: "This is a big dog." },
        { base: "duży + torba",  answer: "duż{a} torba", g: "f",  where: "At the shop",       en: "This is a big bag." },
        { base: "duży + piwo",   answer: "duż{e} piwo",  g: "n",  where: "At the bar",        en: "This is a big beer." },
        { base: "duży + sok",    answer: "duży sok",     g: "m",  where: "At the café",       en: "This is a big juice." }
      ]
    },
    {
      name: "Level 2",
      sub: "New adjectives",
      items: [
        { base: "mały + kawiarnia",     answer: "mał{a} kawiarnia",     g: "f",  where: "In the old town",  en: "This is a small café." },
        { base: "nowy + mieszkanie",    answer: "now{e} mieszkanie",    g: "n",  where: "At the estate agent", en: "This is a new flat." },
        { base: "polski + chleb",       answer: "polski chleb",         g: "m",  where: "At the bakery",    en: "This is Polish bread." },
        { base: "czarny + kot",         answer: "czarny kot",           g: "ma", where: "At a friend's",    en: "This is a black cat." },
        { base: "gorący + herbata",     answer: "gorąc{a} herbata",     g: "f",  where: "At the café",      en: "This is a hot tea." },
        { base: "zimny + morze",        answer: "zimn{e} morze",        g: "n",  where: "On holiday",       en: "This is a cold sea." },
        { base: "nowy + samochód",      answer: "nowy samochód",        g: "m",  where: "In the car park",  en: "This is a new car." }
      ]
    },
    {
      name: "Level 3",
      sub: "Noun + jest + adjective",
      items: [
        { before: "Kawa jest",    base: "dobry",   answer: "dobr{a}",   g: "f",  where: "At the café",      en: "The coffee is good." },
        { before: "Pokój jest",   base: "duży",    answer: "duży",      g: "m",  where: "At the hotel",     en: "The room is big." },
        { before: "Ciasto jest",  base: "słodki",  answer: "słodk{ie}", g: "n",  where: "At the bakery",    en: "The cake is sweet." },
        { before: "Zupa jest",    base: "gorący",  answer: "gorąc{a}",  g: "f",  where: "At the restaurant", en: "The soup is hot." },
        { before: "Pies jest",    base: "mały",    answer: "mały",      g: "ma", where: "In the park",      en: "The dog is small." },
        { before: "Okno jest",    base: "otwarty", answer: "otwart{e}", g: "n",  where: "At home",          en: "The window is open." },
        { before: "Sok jest",     base: "zimny",   answer: "zimny",     g: "m",  where: "At the café",      en: "The juice is cold." }
      ]
    },
    {
      name: "Level 4",
      sub: "Your own words",
      builder: { case: "nom", before: "To jest", after: ".", intro: "Find any word in English, see it in Polish and its gender, then say: To jest…" }
    }
  ]
});
