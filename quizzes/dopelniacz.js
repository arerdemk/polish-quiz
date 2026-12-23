// Dopełniacz (tekil). nie ma / olumsuzluk, miktar.
// Eril isimlerde -a / -u kelimeye göre değişir; yalnız sık kelimeler kullanıldı.
// {sıfat eki} mavi, [isim eki] turuncu.
addQuiz({
  id: "dopelniacz",
  title: "Dopełniacz: no, not, a bottle of",
  tag: "Dopełniacz",
  intro: "There's none, I don't, a glass of… Type the words in Dopełniacz.",
  prompt: "Words:",
  before: "",
  after: ".",
  cheat: {
    title: "Dopełniacz (singular) · Kogo? Czego?",
    rows: [
      ["Masculine", "-ego", "-a / -u", "biał{ego} chleb[a] · duż{ego} dom[u]"],
      ["Feminine", "-ej", "-y / -i", "zimn{ej} wod[y]"],
      ["Neuter", "-ego", "-a", "czerwon{ego} win[a]"]
    ],
    note: "After nie ma, after a verb with nie, and after amounts (butelka wod[y]). Masculine -a or -u: learn it with the word (chleb[a], sok[u])."
  },
  levels: [
    {
      name: "Level 1",
      sub: "Nie ma…",
      items: [
        { before: "Nie ma", base: "kawa",    answer: "kaw[y]",    g: "f",  where: "At the office",  en: "There's no coffee." },
        { before: "Nie ma", base: "chleb",   answer: "chleb[a]",  g: "m",  where: "At the shop",    en: "There's no bread." },
        { before: "Nie ma", base: "mleko",   answer: "mlek[a]",   g: "n",  where: "In the fridge",  en: "There's no milk." },
        { before: "Nie ma", base: "kot",     answer: "kot[a]",    g: "ma", where: "At home",        en: "The cat isn't here." },
        { before: "Nie ma", base: "herbata", answer: "herbat[y]", g: "f",  where: "In the kitchen", en: "There's no tea." },
        { before: "Nie ma", base: "piwo",    answer: "piw[a]",    g: "n",  where: "At the party",   en: "There's no beer." },
        { before: "Nie ma", base: "sok",     answer: "sok[u]",    g: "m",  where: "At the café",    en: "There's no juice." }
      ]
    },
    {
      name: "Level 2",
      sub: "A bottle of…",
      items: [
        { before: "Butelka",    base: "woda",    answer: "wod[y]",    g: "f", where: "At the kiosk",      en: "A bottle of water." },
        { before: "Szklanka",   base: "mleko",   answer: "mlek[a]",   g: "n", where: "At breakfast",      en: "A glass of milk." },
        { before: "Kawałek",    base: "ser",     answer: "ser[a]",    g: "m", where: "At the market",     en: "A piece of cheese." },
        { before: "Filiżanka",  base: "herbata", answer: "herbat[y]", g: "f", where: "At the café",       en: "A cup of tea." },
        { before: "Kieliszek",  base: "wino",    answer: "win[a]",    g: "n", where: "At the restaurant", en: "A glass of wine." },
        { before: "Kromka",     base: "chleb",   answer: "chleb[a]",  g: "m", where: "At breakfast",      en: "A slice of bread." },
        { before: "Litr",       base: "sok",     answer: "sok[u]",    g: "m", where: "At the shop",       en: "A litre of juice." }
      ]
    },
    {
      name: "Level 3",
      sub: "Nie + verb + adjective + noun",
      items: [
        { before: "Nie mam",   base: "duży dom",      answer: "duż{ego} dom[u]",        g: "m",  where: "About me",          en: "I don't have a big house." },
        { before: "Nie piję",  base: "zimna woda",    answer: "zimn{ej} wod[y]",        g: "f",  where: "At the doctor's",   en: "I don't drink cold water." },
        { before: "Nie piję",  base: "czerwone wino", answer: "czerwon{ego} win[a]",    g: "n",  where: "At the restaurant", en: "I don't drink red wine." },
        { before: "Nie mam",   base: "starszy brat",  answer: "starsz{ego} brat[a]",    g: "ma", where: "About my family",   en: "I don't have an older brother." },
        { before: "Nie lubię", base: "czarna kawa",   answer: "czarn{ej} kaw[y]",       g: "f",  where: "At the café",       en: "I don't like black coffee." },
        { before: "Nie ma",    base: "wolne miejsce", answer: "woln{ego} miejsc[a]",    g: "n",  where: "On the train",      en: "There's no free seat." },
        { before: "Nie jem",   base: "biały chleb",   answer: "biał{ego} chleb[a]",     g: "m",  where: "At breakfast",      en: "I don't eat white bread." }
      ]
    },
    {
      name: "Level 4",
      sub: "Your own words",
      builder: { case: "gen", before: "Nie ma", after: ".", intro: "Find any word in English, see it in Polish, then say there's none: Nie ma…" }
    }
  ]
});
