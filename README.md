# Polish quizzes

Polish Language kanalı için boşluk doldurmalı quiz sayfası. Kurulum yok, sadece HTML.

## Yeni fiil eklemek

1. `quizzes/poprosze.js` dosyasını kopyala, adını değiştir (ör. `quizzes/chciec.js`).
2. İçindeki `id`, `title`, `before` (ör. "Chcę") ve soruları değiştir. Değişen ekleri köşeli parantezle işaretle: `mał[ą] kaw[ę]` (ilk mavi = sıfat, ikinci turuncu = isim).
3. `quizzes/list.js` içine bir satır ekle: `{ id: "chciec", title: "Chcieć + Biernik", tag: "Biernik" },`

Bir quizin doğrudan linki: `.../#poprosze`

## Yerelde açmak

```bash
python3 -m http.server 8765 --directory /Users/arerdemk/Desktop/Claude/quiz-site
```

Sonra tarayıcıda http://127.0.0.1:8765

Görsel format: Beyin/projects/Polish Language/Gorsel Format.md
