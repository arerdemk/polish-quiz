// Poproszę + Biernik
// Her soru: "base" = sözlükteki hali (Mianownik), "answer" = doğru cevap.
// Köşeli parantez değişen eki işaretler: ilk [ ] mavi (sıfat), ikinci [ ] turuncu (isim).
// Değişmeyen cevaplarda parantez kullanma.
addQuiz({
  id: "poprosze",
  title: "Poproszę + Biernik",
  intro: "You're at a café. Order it in Polish!",
  before: "Poproszę",
  after: ".",
  items: [
    { base: "mała kawa",         answer: "mał[ą] kaw[ę]",          en: "a small coffee" },
    { base: "duża kanapka",      answer: "duż[ą] kanapk[ę]",       en: "a big sandwich" },
    { base: "duża herbata",      answer: "duż[ą] herbat[ę]",       en: "a big tea" },
    { base: "zimna woda",        answer: "zimn[ą] wod[ę]",         en: "cold water" },
    { base: "czarna kawa",       answer: "czarn[ą] kaw[ę]",        en: "a black coffee" },
    { base: "świeża bułka",      answer: "śwież[ą] bułk[ę]",       en: "a fresh bread roll" },
    { base: "gorąca czekolada",  answer: "gorąc[ą] czekolad[ę]",   en: "a hot chocolate" },
    { base: "mała pizza",        answer: "mał[ą] pizz[ę]",         en: "a small pizza" },
    { base: "duży sok",          answer: "duży sok",               en: "a big juice" },
    { base: "zimne piwo",        answer: "zimne piwo",             en: "a cold beer" }
  ]
});
