# Napló 1899–1919 – Az FTC első évtizedei

Kétnyelvű (magyar/angol) böngészős történelmi játék a Ferencvárosi Torna Club első évtizedeiről, évről évre, a Fradi Múzeum *Új FTC Napló* sorozata alapján.

A bilingual (Hungarian/English) browser history game about the early decades of Ferencvárosi Torna Club, one act per year, based on the Fradi Museum's *New FTC Diary* series.

**▶ Játék / Play:** https://peter-datatalks.github.io/ftc-naplo-1899-1900/

## Felvonások / Acts

- **I. felvonás – 1899: Az alapítók / The Founders** – From a rag ball to the founding and the first ground.
- **II. felvonás – 1900: Az első szezon / The First Season** – A ball, the first match, green-white colours – and the first derby.
- **III. felvonás – 1901: Az első bajnokság / The First Championship** – The federation is founded, the first league matches, the first badge – and a play-off in the snow.
- **IV. felvonás – 1902: Tanulópénz és ezüst / Lessons and Silver** – Sixteen goals from Oxford, a cup final against the champions, a national walking record – and second place at dusk.
- **V. felvonás – 1903: Az első bajnoki cím / The First Title** – The FTC break BTC's grip on the title – on the pitch and at the green table – and win the Silver Ball.
- **VI. felvonás – 1904: A zöld asztal éve / The Year of the Green Table** – A first win over BTC, the Silver Ball again, a sprinting sensation and an autumn football war – the title comes down to a single point.
- **VII. felvonás – 1905: Bajnokság a zöld asztalnál / A Title Won in the Boardroom** – An unbeaten spring, a win over Sparta, the death of the captain – and Hungary's first match-fixing scandal.
- **VIII. felvonás – 1906: Az ifjú Schlosser éve / The Year of Young Schlosser** – A 16-year-old makes his debut, Manglitz becomes champion, a third Silver Ball – and even BTC are brought to their knees.
- **IX. felvonás – 1907: Bajnokok a pályán / Champions on the Pitch** – Snow, an 8–0 drubbing, a draw for the title, medals six years late – and a 14-year-old swimming prodigy.
- **X. felvonás – 1908: Serlegek és viszályok / Cups and Quarrels** – The Easter Cup, the Corinthian Trophy and the Silver Ball, Manchester United in Budapest – and a derby against MTK in the shadow of the Toldi affair.
- **XI. felvonás – 1909: A hazai futball trónján / On the Throne of Hungarian Football** – A league title, the Silver Ball won for keeps, the first international cup – and a poaching affair that haunts the club all autumn.
- **XII. felvonás – 1910: Épül az Üllői út / Building Üllői út** – A fifth league title, victory over professional Barnsley, water polo success in Europe – and a new ground built on supporters' shares.
- **XVI. felvonás – 1914: Az utolsó békés tavasz / The Last Peacetime Spring** – Triumphant tours of Spain and England and a win over Burnley – then war breaks out, and football carries on as a charity cup series.
- **XVII. felvonás – 1915: A Hadi kupa éve / The War Cup Year** – Hungarian football makes peace, the FTC win the spring War Cup – and at the end of the year Imre Schlosser moves to MTK.
- **XVIII. felvonás – 1916: Schlosser nélkül / Without Schlosser** – In the shadow of the Schlosser affair: waiting at the green table, second place in the War Cup, walkers in marching kit – and a football match in Siberia.
- **XIX. felvonás – 1917: A nagy pör éve / The Year of the Great Dispute** – The Schlosser affair and the MTK boycott, the War Cup, Weisz's return – and a record year in athletics.
- **XX. felvonás – 1918: Kizárás és béke / Expulsion and Peace** – Expulsion from the league, peace with MTK, second place, Wenk's double title – and the end of the war.
- **XXI. felvonás – 1919: A kettévágott bajnokság / A Championship Cut in Two** – A spring without conceding, a scandalous decider against MTK, the Payer affair in Vienna – and fifty national titles.

The diary volumes for 1911–1913 and 1920–1926 are not in the game yet.

Every page is a dated diary entry with a choice, a football match or a newspaper puzzle, followed by a "Mi történt valójában? / What really happened?" panel with links to the newspaper sources. From 1901 on, scenes show photos and newspaper cuttings reproduced in the diaries.

The title page opens with a slideshow of ten of the diaries' best-known photos. Once a player has collected all the cards, a **Záróvizsga / Final exam** unlocks: 21 multiple-choice questions drawn from a pool of 54 (one from every act, plus three extra), ending in a rank from *Szurkoló / Supporter* to *A Napló őrzője / Keeper of the Diary*. Every question restates a fact from its act. To try the exam without playing every act, add `?unlock` to the address.

## Futtatás / Running it

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Check a year's content with `node tools/validate.js 1905`.
Quiz questions live in `quiz-parts/<year>.json`; after editing them, rebuild and check the pool with `node tools/build-quiz.js`, which writes `quiz.js`.

## Fájlok / Files

| File | Contents |
|---|---|
| `index.html` | Page shell; loads one content file per year |
| `style.css` | Diary look and minigame styles |
| `art.js` | Inline SVG illustrations and portraits, drawn in code |
| `content.js` | Act I (1899) scenes, sources and UI strings |
| `content-1900.js` | Act II (1900) and the act list |
| `content-19xx.js` | One act per later year |
| `photos/19xx/` | Photos and newspaper cuttings from that year's diary |
| `game.js` | Game engine, minigames, slideshow and final exam |
| `quiz.js` | Final-exam question pool (built from `quiz-parts/`) |
| `quiz-parts/19xx.json` | Three exam questions per act |
| `tools/validate.js` | Content checker |
| `tools/build-quiz.js` | Builds and checks `quiz.js` |

## Megjegyzés / Note

The dialogue and choices are fiction made for the game. The "What really happened?" panels follow the museum's diaries and the period newspapers they cite. Photos and newspaper cuttings are reproduced from the *Új FTC Napló* volumes (Fradi Múzeum) and credited as such. The drawn illustrations are made for the game. The round "F·T·C" seal is a period-style stamp drawn for the game, not the club's official crest; the 1901 cutting in the Act III reveal shows the badge as it was first printed.
