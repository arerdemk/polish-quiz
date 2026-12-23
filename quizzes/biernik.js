// Biernik genel (tekil). Fiil + isim, fiil + sıfat + isim, fiil + edat (na, o, za, przez).
// Her seviyede cins dağılımı: 2 dişil (f), 2 eril cansız (m), 2 nötr (n), 1 eril canlı (ma).
// {sıfat eki} mavi, [isim eki] turuncu. Değişmeyen cevapta işaret yok.
addQuiz({
  id: "biernik",
  title: "Biernik: I have, I see, I like",
  tag: "Biernik",
  intro: "What do you have, see, like? Type the words in Biernik.",
  prompt: "Words:",
  sameNote: "= Mianownik",
  before: "",
  after: ".",
  cheat: {
    title: "Biernik (singular) · Kogo? Co?",
    rows: [
      ["Feminine", "-a → -ą", "-a → -ę", "nowa książka → now{ą} książk[ę]"],
      ["Masculine (thing)", "= Mianownik", "= Mianownik", "nowy telefon → nowy telefon"],
      ["Masculine (living)", "-y / -i → -ego", "+ -a", "dobry lekarz → dobr{ego} lekarz[a]"],
      ["Neuter", "= Mianownik", "= Mianownik", "świeże mleko → świeże mleko"]
    ],
    note: "After mam, widzę, lubię, znam, kupuję… and after czekam na, proszę o, dziękuję za, jadę przez. With nie the verb takes Dopełniacz: Mam kaw[ę], but Nie mam kaw[y]."
  },
  levels: [
    {
      name: "Level 1",
      sub: "Verb + one word",
      items: [
        { before: "Czytam", base: "książka",    answer: "książk[ę]",  g: "f",  where: "In the evening",  en: "I'm reading a book." },
        { before: "Kupuję", base: "chleb",      answer: "chleb",      g: "m",  where: "At the shop",     en: "I'm buying bread." },
        { before: "Jem",    base: "jabłko",     answer: "jabłko",     g: "n",  where: "At work",         en: "I'm eating an apple." },
        { before: "Mam",    base: "brat",       answer: "brat[a]",    g: "ma", where: "About my family", en: "I have a brother." },
        { before: "Lubię",  base: "zupa",       answer: "zup[ę]",     g: "f",  where: "At lunch",        en: "I like soup." },
        { before: "Widzę",  base: "tramwaj",    answer: "tramwaj",    g: "m",  where: "At the stop",     en: "I can see a tram." },
        { before: "Mam",    base: "mieszkanie", answer: "mieszkanie", g: "n",  where: "About me",        en: "I have a flat." }
      ]
    },
    {
      name: "Level 2",
      sub: "Verb + adjective + noun",
      items: [
        { before: "Mam",     base: "młodsza siostra", answer: "młodsz{ą} siostr[ę]",   g: "f",  where: "About my family",     en: "I have a younger sister." },
        { before: "Mam",     base: "nowy telefon",    answer: "nowy telefon",          g: "m",  where: "With a friend",       en: "I have a new phone." },
        { before: "Kupuję",  base: "świeże mleko",    answer: "świeże mleko",          g: "n",  where: "At the shop",         en: "I'm buying fresh milk." },
        { before: "Znam",    base: "dobry lekarz",    answer: "dobr{ego} lekarz[a]",   g: "ma", where: "Helping a friend",    en: "I know a good doctor." },
        { before: "Kupuję",  base: "czarna kurtka",   answer: "czarn{ą} kurtk[ę]",     g: "f",  where: "At the clothes shop", en: "I'm buying a black jacket." },
        { before: "Oglądam", base: "polski film",     answer: "polski film",           g: "m",  where: "At home",             en: "I'm watching a Polish film." },
        { before: "Widzę",   base: "wolne miejsce",   answer: "wolne miejsce",         g: "n",  where: "On the train",        en: "I can see a free seat." }
      ]
    },
    {
      name: "Level 3",
      sub: "With na, o, za, przez",
      items: [
        { before: "Proszę o",     base: "czysta szklanka",  answer: "czyst{ą} szklank[ę]",      g: "f",  where: "At the restaurant", en: "A clean glass, please." },
        { before: "Czekam na",    base: "nocny autobus",    answer: "nocny autobus",            g: "m",  where: "At the stop",       en: "I'm waiting for the night bus." },
        { before: "Patrzę na",    base: "piękne morze",     answer: "piękne morze",             g: "n",  where: "On holiday",        en: "I'm looking at the beautiful sea." },
        { before: "Czekam na",    base: "stary przyjaciel", answer: "star{ego} przyjaciel[a]",  g: "ma", where: "At the station",    en: "I'm waiting for an old friend." },
        { before: "Dziękuję za",  base: "miła rozmowa",     answer: "mił{ą} rozmow[ę]",         g: "f",  where: "Saying goodbye",    en: "Thank you for the nice conversation." },
        { before: "Idę na",       base: "długi spacer",     answer: "długi spacer",             g: "m",  where: "On Sunday",         en: "I'm going for a long walk." },
        { before: "Jadę przez",   base: "duże miasto",      answer: "duże miasto",              g: "n",  where: "In the car",        en: "I'm driving through a big city." }
      ]
    },
    {
      name: "Level 4",
      sub: "Your own words",
      builder: { case: "acc", before: "Widzę", after: ".", intro: "Find any word in English, see it in Polish, then say that you see it." }
    }
  ]
});
