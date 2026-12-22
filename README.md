# Polish quizzes

Polish Language kanalı için boşluk doldurmalı quiz sayfası. Kurulum yok, sadece HTML.

## Yeni fiil eklemek

1. `quizzes/poprosze.js` dosyasını kopyala, adını değiştir (ör. `quizzes/chciec.js`).
2. İçindeki `id`, `title`, `before` (ör. "Chcę"), CHEAT tablosu (`cheat`) ve soruları değiştir.
   - 3 seviye × 7 soru. Her seviyede cins dağılımı: 2 dişil (`f`), 2 eril cansız (`m`), 2 nötr (`n`), 1 eril canlı (`ma`).
   - Değişen ekleri işaretle: `mał{ą} kaw[ę]` → `{ }` mavi (sıfat), `[ ]` turuncu (isim).
   - `where`: gerçek hayat sahnesi (ör. "At the bakery").
3. `quizzes/list.js` içine bir satır ekle: `{ id: "chciec", title: "Chcieć + Biernik", tag: "Biernik" },`

İsteğe bağlı alanlar: `tag` (etiket), `prompt` (soru etiketi, varsayılan "Order:"), `genders` (cins adları), `sameNote` (cevap değişmezse not), soru başına `before`/`after`. Örnek: `quizzes/mianownik.js`.

Bir quizin doğrudan linki: `.../#poprosze`

## Yerelde açmak

```bash
python3 -m http.server 8765 --directory /Users/arerdemk/Desktop/Claude/quiz-site
```

Sonra tarayıcıda http://127.0.0.1:8765

Görsel format: Beyin/projects/Polish Language/Gorsel Format.md

## Your own order (sözlüklü seviye)

Bir quize `{ name, sub, builder: { case: "acc", before: "Poproszę", after: ".", intro } }` seviyesi eklenirse kullanıcı İngilizce kelime arar, Lehçesini ve cinsini görür, sonra kendisi çevirir. `case`: `nom`, `acc`, `gen`, `ins`. Kelimeler `quizzes/dictionary.js` içinde (isim: 4 hal biçimi elle; sıfat: kurallarla).
