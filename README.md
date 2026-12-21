# Napló 1899–1900 – Az alapítás évei

Kétnyelvű (magyar/angol) böngészős történelmi játék a Ferencvárosi Torna Club első két évéről, a Fradi Múzeum *Új FTC Napló* sorozata alapján.

A bilingual (Hungarian/English) browser history game about the first two years of Ferencvárosi Torna Club, based on the Fradi Museum's *New FTC Diary* series.

**▶ Játék / Play:** https://peter-datatalks.github.io/ftc-naplo-1899-1900/

## Felvonások / Acts

- **I. felvonás – 1899: Az alapítók / The Founders** – from a rag ball on a vacant lot to the founding meeting, the first members and the first ground on Soroksári út.
- **II. felvonás – 1900: Az első szezon / The First Season** – the first ball, the first match, the 1913 line-up puzzle, the green-white colours, the football section and the first derby.

Every page is a dated diary entry with a choice or a minigame, followed by a "Mi történt valójában? / What really happened?" panel with links to the newspaper sources.

## Futtatás / Running it

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Fájlok / Files

| File | Contents |
|---|---|
| `index.html` | Page shell |
| `style.css` | Diary look and minigame styles |
| `art.js` | Inline SVG illustrations and portraits, drawn in code |
| `content.js` | Act I (1899) scenes, sources and UI strings |
| `content-1900.js` | Act II (1900) scenes, sources and act definitions |
| `game.js` | Game engine and minigames |

## Megjegyzés / Note

The dialogue and choices are fiction made for the game. The "What really happened?" panels follow the museum's diaries and the period newspapers they cite. The illustrations are drawn for the game and are not archive images. The round "F·T·C" seal is a period-style stamp drawn for the game, not the club's official crest.
