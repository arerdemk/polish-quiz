// Poproszę + Biernik
// Her seviye 7 soru. Cins dağılımı: 2 dişil (f), 2 eril cansız (m), 2 nötr (n), 1 eril canlı (ma).
// "base" = Mianownik, "answer" = doğru cevap.
// Ekleri işaretle: {sıfat eki} mavi, [isim eki] turuncu. Değişmeyen cevapta işaret yok.
// "where" = gerçek hayat sahnesi, "en" = İngilizce anlamı.
addQuiz({
  id: "poprosze",
  title: "Poproszę + Biernik",
  intro: "Real-life orders. Type what you'd say.",
  tag: "Biernik",
  sameNote: "= Mianownik",
  before: "Poproszę",
  after: ".",
  cheat: {
    title: "Poproszę + Biernik (singular)",
    rows: [
      ["Feminine", "-a → -ą", "-a → -ę", "duża kanapka → duż{ą} kanapk[ę]"],
      ["Masculine (thing)", "= Mianownik", "= Mianownik", "mały sernik → mały sernik"],
      ["Masculine (living)", "-y / -i → -ego", "+ -a", "miły kelner → mił{ego} kelner[a]"],
      ["Neuter", "= Mianownik", "= Mianownik", "małe jajko → małe jajko"]
    ],
    note: "Some foods count as living: śledź → śledzi[a]."
  },
  levels: [
    {
      name: "Level 1",
      sub: "One word",
      items: [
        { base: "kawa",      answer: "kaw[ę]",      g: "f",  where: "At the café",        en: "a coffee" },
        { base: "rachunek",  answer: "rachunek",    g: "m",  where: "At the restaurant",  en: "the bill" },
        { base: "piwo",      answer: "piwo",        g: "n",  where: "At the bar",         en: "a beer" },
        { base: "herbata",   answer: "herbat[ę]",   g: "f",  where: "At the café",        en: "a tea" },
        { base: "pączek",    answer: "pączk[a]",    g: "ma", where: "At the bakery",      en: "a doughnut" },
        { base: "sok",       answer: "sok",         g: "m",  where: "At the café",        en: "a juice" },
        { base: "ciastko",   answer: "ciastko",     g: "n",  where: "At the bakery",      en: "a cookie" }
      ]
    },
    {
      name: "Level 2",
      sub: "Adjective + noun",
      items: [
        { base: "mała kawa",       answer: "mał{ą} kaw[ę]",       g: "f",  where: "At the café",          en: "a small coffee" },
        { base: "duży sok",        answer: "duży sok",            g: "m",  where: "At the café",          en: "a big juice" },
        { base: "czerwone wino",   answer: "czerwone wino",       g: "n",  where: "At the restaurant",    en: "red wine" },
        { base: "duży pączek",     answer: "duż{ego} pączk[a]",   g: "ma", where: "At the bakery",        en: "a big doughnut" },
        { base: "zimna woda",      answer: "zimn{ą} wod[ę]",      g: "f",  where: "At the kiosk",         en: "cold water" },
        { base: "bilet normalny",  answer: "bilet normalny",      g: "m",  where: "At the ticket office", en: "a full-price ticket" },
        { base: "zimne piwo",      answer: "zimne piwo",          g: "n",  where: "At the bar",           en: "a cold beer" }
      ]
    },
    {
      name: "Level 3",
      sub: "Out in the city",
      items: [
        { base: "torebka",               answer: "torebk[ę]",               g: "f",  where: "At the checkout",      en: "a bag" },
        { base: "paragon",               answer: "paragon",                 g: "m",  where: "At the checkout",      en: "the receipt" },
        { base: "małe opakowanie",       answer: "małe opakowanie",         g: "n",  where: "At the pharmacy",      en: "a small pack" },
        { base: "pieczony kurczak",      answer: "pieczon{ego} kurczak[a]", g: "ma", where: "At the restaurant",    en: "a roast chicken" },
        { base: "pieczona kaczka",       answer: "pieczon{ą} kaczk[ę]",     g: "f",  where: "At the restaurant",    en: "a roast duck" },
        { base: "bilet ulgowy",          answer: "bilet ulgowy",            g: "m",  where: "At the ticket office", en: "a reduced ticket" },
        { base: "ciasto czekoladowe",    answer: "ciasto czekoladowe",      g: "n",  where: "At the café",          en: "a chocolate cake" }
      ]
    },
    {
      name: "Level 4",
      sub: "Your own order",
      builder: { case: "acc", before: "Poproszę", after: ".", intro: "Find any word in English, see it in Polish, then order it yourself." }
    }
  ]
});
