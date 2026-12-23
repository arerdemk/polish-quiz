# Polish Language Quiz · Plan

Quiz site linked from the Instagram bio: https://arerdemk.github.io/polish-quiz/
After each case video, that case's quiz is added. Companion video repo: https://github.com/arerdemk/Polish-Video-Language

## Structure
- Each quiz: 3 levels × 7 questions + Level 4 "Your own words".
- Static HTML on GitHub Pages. Every push to `main` goes live, so each publish needs the owner's OK.
- How to add a quiz: README.md.

## Quizzes (order on the site)
| # | File | Content | Status |
|---|---|---|---|
| 1 | `quizzes/mianownik.js` | adjective agreement, *X jest Y* | Live |
| 2 | `quizzes/narzednik.js` | *z/ze* + noun, *Jadę* + transport, adjective + noun | Live |
| 3 | `quizzes/poprosze.js` | Biernik, *Poproszę* + order | Live (with Level 4) |
| 4 | `quizzes/biernik.js` | Biernik in general: verb + noun, adjective + noun, *na / o / za / przez* | Ready, waiting for the owner's OK (with Level 4) |
| 5 | `quizzes/dopelniacz.js` | *Nie ma*, amounts, *nie* + verb + adjective + noun | Live |

## Level 4 · Your own words
- The learner searches a word in English, sees the Polish word and its gender, then writes it in the case.
- Uses the built-in dictionary `quizzes/dictionary.js` (91 nouns, 39 adjectives). No AI, no server.
- Live in Poproszę, Mianownik (*To jest*), Narzędnik (*Idę tam z/ze*) and Dopełniacz (*Nie ma*).

## Rules
- No "case tower" / floor numbers anywhere.
- All Polish (quizzes and dictionary) needs a native-speaker check.
