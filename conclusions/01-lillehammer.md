# 01 — Lillehammer HS140 (`2026-11-20` – `2026-11-22`) — Prediction Conclusions

- **Venue**: Lillehammer (NOR), HS140
- **Sessions**: `training_1` (`2026-11-20`), `qualifying_1` (`2026-11-20`), `competition_1` (`2026-11-21`), `qualifying_2` (`2026-11-22`), `competition_2` (`2026-11-22`)
- **Duel Slates Backtested**: `2026-11-21-ponuda-duel.html` (`37` duels → `C1`) & `2026-11-22-ponuda-duel.html` (`51` duels → `C2`) — **88 duels total**
- **Winners**: C1 `Stephan Embacher` (`1st`), C2 `Kristoffer Eriksen Sundal` (`1st`)

---

## 1. Competition 1 (`2026-11-21` — `37` duels, prior data: `T1 + Q1`)

| Strategy | All Duels (W/N) | Accuracy | Flat ROI | Odds `>= 1.40` (W/N) | `>= 1.40` ROI |
|---|---:|---:|---:|---:|---:|
| Bookmaker favorite | `17/30` | `56.7%` | `-12.8%` | `15/27` (`55.6%`) | `-12.7%` |
| Current-hill `plain avg` / `avg calc all` / `no worst` (`T1+Q1`) | `19/35` | `54.3%` | `-2.5%` | `17/33` (`51.5%`) | `-4.5%` |
| Current-hill H2H majority | `14/30` | `46.7%` | `-15.8%` | `12/28` (`42.9%`) | `-19.1%` |
| Last year Lillehammer (`2025/26`) | `9/22` | `40.9%` | `-18.5%` | `9/22` (`40.9%`) | `-18.5%` |
| **3-year Lillehammer history (`23/24–25/26`)** | **`14/23`** | **`60.9%`** | **`+11.3%`** | **`13/22` (`59.1%`)** | **`+10.5%`** |

### Breakdown by Odds & Gap (`T1 + Q1`)
- **Odds buckets**: Favorites `< 1.75`: `10/17` (`58.8%`, ROI `-13.4%`) · Mid `1.75–1.99`: `4/9` (`44.4%`, ROI `-18.7%`) · **Underdogs `>= 2.00`: `5/9` (`55.6%`, ROI `+34.3%`)**.
- **Rank gap**: `gap < 3`: `5/12` (`41.7%`, ROI `-10.8%`) · **`gap 3–6`: `7/10` (`70.0%`, ROI `+15.7%`)** · `gap >= 6`: `7/13` (`53.8%`, ROI `-8.8%`).
- **In-venue correlation (`T1 + Q1` → `C1`)**: Spearman `rho = 0.470` (`n = 50`) — noisy because `T1` + `Q1` are only two single jumps on season opening day (plus wind disruptions in C1 Round 1, e.g. `Domen Prevc #50`, `Ren Nikaido #37`).

---

## 2. Competition 2 (`2026-11-22` — `51` duels, prior data: `T1 + Q1 + C1`)

Once a full 2-round competition (`C1`) existed on the same hill, our weighted model **crushed the market across every single odds and gap bucket**:

| Strategy | All Duels (W/N) | Accuracy | Flat ROI | Odds `>= 1.40` (W/N) | `>= 1.40` ROI |
|---|---:|---:|---:|---:|---:|
| Bookmaker favorite | `28/46` | `60.9%` | `-2.4%` | `26/44` (`59.1%`) | `-4.2%` |
| Current-hill `plain avg` (`T1+Q1+C1`) | `34/49` | `69.4%` | `+23.2%` | `32/47` (`68.1%`) | `+22.6%` |
| **Current-hill `avg calc all` (`35% T/Q + 65% C1`)** | **`40/51`** | **`78.4%`** | **`+41.4%`** | **`38/49` (`77.6%`)** | **`+41.6%`** |
| **Current-hill `avg calc (no worst)`** | **`40/51`** | **`78.4%`** | **`+41.4%`** | **`38/49` (`77.6%`)** | **`+41.6%`** |
| Current-hill H2H majority | `19/35` | `54.3%` | `-4.3%` | `18/34` (`52.9%`) | `-5.5%` |
| Last year Lillehammer (`2025/26`) | `13/35` | `37.1%` | `-30.1%` | `13/35` (`37.1%`) | `-30.1%` |
| 3-year Lillehammer history (`23/24–25/26`) | `19/37` | `51.4%` | `-7.8%` | `19/37` (`51.4%`) | `-7.8%` |

### Breakdown by Odds & Gap (`avg calc all` / `no worst`)
- **Favorites `< 1.75`**: `19/23` (**`82.6%`**, ROI **`+29.9%`**)
- **Mid `1.75–1.99`**: `9/11` (**`81.8%`**, ROI **`+49.1%`**)
- **Underdogs `>= 2.00`**: `12/17` (**`70.6%`**, ROI **`+51.8%`**)
- **Gap buckets**: `gap < 3`: `14/17` (`82.4%`, `+47.1%`) · `gap 3–6`: `10/13` (`76.9%`, `+43.0%`) · `gap >= 6`: `16/21` (`76.2%`, `+35.7%`).

### Full-Field Spearman Correlation with Lillehammer C2 (`n = 50`, after `Q2`)
| Predictor | Spearman `rho` |
|---|---:|
| **Lillehammer `avg calc (no worst)` (`T1+Q1+C1+Q2`)** | **`0.818`** |
| Lillehammer `plain avg` (`T1+Q1+C1+Q2`) | `0.793` |
| Lillehammer `avg calc all` (`35%/65%`) | `0.787` |
| Lillehammer `Q2` only | `0.701` |
| Lillehammer `C1` only | `0.693` (`n = 43`) |

---

## 3. Key Takeaways from Lillehammer
1. **Day 2 (`C2`) is the prime betting spot on any weekend**: once `C1` (2 judged rounds) is in the book, weighting `35%` training/qualifying + `65%` competition jumped duel accuracy from `69.4%` (plain avg) to **`78.4%` (`+41.4%` ROI)**, and adding `Q2` pushed `avg calc (no worst)` correlation with `C2` to **`0.818`**.
2. **Never trust 1-year hill history (`2025/26`)**: it hit `40.9%` (`-18.5%` ROI) in C1 and `37.1%` (`-30.1%` ROI) in C2. When current-hill data is thin on Day 1 (`T1+Q1` only), **3-year hill history** (`60.9%`, `+11.3%` ROI) is far more reliable than last year alone.
3. **Protect against single wind-ruined Round 1 jumps**: `Domen Prevc` (`C1 #50` → `Q2 #3`, `C2 #8`) and `Anze Lanisek` (`T1 #50, Q1 #45` → `Q2 #6`, `C2 #7`) proved why `avg calc (no worst)` outperforms raw `avg calc all` (`rho 0.818` vs `0.787`) and why you should not blindly fade elite jumpers off one bad wind jump.
4. **Watch race-day closers vs 1-jump qualifying flyers**: `Halvor Egner Granerud` (`Q: 11, 20` vs `C: 2, 4`), `Raffael Zimmermann` (`Q: 12, 16` vs `C: 3, 2`), and `Naoki Nakamura` (`Q: 34, 38` vs `C: 11, 15`) consistently jumped above their qualifying rank in 2-round races, whereas `Kacper Tomasiak` (`Q1 #4` vs `C: 46, 27`) and `Ren Nikaido` (`Q: 5, 4` vs `C: 37, 19`) regressed in 2-round competitions.

