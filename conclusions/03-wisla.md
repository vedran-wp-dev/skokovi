# 03 — Wisla HS134 (`2026-12-04` – `2026-12-06`) — Prediction Conclusions

- **Venue**: Wisla (POL), HS134 (`K=120m`, `1.8 pts/m`)
- **Sessions**: `training_1` (`2026-12-04`), `training_2` (`2026-12-04`), `qualifying_1` (`2026-12-04`), `competition_1` (`2026-12-05`), `qualifying_2` (`2026-12-06`), `competition_2` (`2026-12-06`)
- **Duel Slates Backtested**: `2026-12-05-ponuda-duel.html` (`45` → `C1`) & `2026-12-06-ponuda-duel.html` (`41` → `C2`) — **86 duels total** (`298` cumulative duels across 3 venues)
- **Winners**: C1 `Anze Lanisek` (`1st`), C2 `Stephan Embacher` (`1st` — `490` WC pts after 6 competitions)

---

## 1. Saved Tickets Scorecard (`predictions/2026-12-05` – `2026-12-06`)

| File | Session | Ticket | Odds | Hits | Status |
|---|---|---|---:|---:|---|
| [2026-12-05-wisla-c1.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-12-05-wisla-c1.json) | `C1` (2 rounds) | **`listic_1_wisla_c1_main_5`** | `13.54` | **`4/5`** | `lost` (missed only `Sundal #22 vs Hoerl #3`; `Lanisek #1` won C1) |
| [2026-12-06-wisla-c2.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-12-06-wisla-c2.json) | `C2` (2 rounds) | `listic_1_wisla_c2_main_5` | `12.86` | `1/4` (`+1 void`) | `lost` (`Koudelka #13 > Colby #33` won; `Prevc` Q2 DSQ/void) |
| [2026-12-06-wisla-c2.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-12-06-wisla-c2.json) | `C2` (2 rounds) | `listic_2_wisla_c2_value_dogs_5` | `36.36` | `2/5` | `lost` (`Lanisek #3 > Lindvik #11 @2.01` & `Frantz #22 > Colby #33 @2.08` won) |

---

## 2. Empirical Backtest by Session

### A. Competition 1 (`2026-12-05` — `45` duels, prior data: `T1 + T2 + Q1`)
| Strategy | All Duels (W/N) | Accuracy |
|---|---:|---:|
| Bookmaker favorite | `22/41` | `53.7%` |
| Season WC points (`After 4`) | `23/43` | `53.5%` |
| Wisla `best 2 of 3` (`T1, T2, Q1`) | `21/43` | `48.8%` |
| Wisla `Q1-weighted` (`0.25·T1 + 0.25·T2 + 0.50·Q1`) | `21/44` | `47.7%` |
| Wisla `plain avg` (`T1 + T2 + Q1`) | `21/45` | `46.7%` |

- **Why our curated C1 ticket hit `4/5` (`80%`) on a `47.7%` raw slate**: Jump-by-jump wind/outlier filtering successfully excluded all three single-jump traps (`Domen Prevc` `2, 2, 28` → finished **`#9`**; `Ryoyu Kobayashi` `28, 21, 4` → finished **`#8`**; `Remo Imhof` `49, 18, 16` → finished **`#15`**).

### B. Competition 2 (`2026-12-06` — `41` duels / `38` active starters, prior data: `T1 + T2 + Q1 + C1`)
*(3 duels involved `Domen Prevc`, who was `DSQ` in `Q2` and did not start `C2`; both active-starter and full-slate numbers are shown below.)*

| Strategy | Active C2 (W/N) | Accuracy | Flat ROI | Odds `>= 1.40` (W/N) | `>= 1.40` ROI |
|---|---:|---:|---:|---:|---:|
| **`Wisla avg calc all (35% T/Q + 65% C1)`** | **`26/38`** | **`68.4%`** | **`+16.2%`** | **`25/35` (`71.4%`)** | **`+22.5%`** |
| `Wisla nw_keep_c` *(drop worst T/Q only, keep C1)* | `24/38` | `63.2%` | `+8.5%` | `23/35` (`65.7%`) | `+13.3%` |
| Bookmaker favorite | `23/37` | `62.2%` | `-3.0%` | `21/33` (`63.6%`) | `+0.8%` |
| `Wisla plain avg` (`T1–C1`) | `20/37` | `54.1%` | `-10.0%` | `18/34` (`52.9%`) | `-9.8%` |
| `Wisla C1` only | `20/38` | `52.6%` | `-7.3%` | `20/36` (`55.6%`) | `-2.1%` |
| 3-year Wisla history (`23/24–25/26`) | `13/31` | `41.9%` | `-19.7%` | `13/30` (`43.3%`) | `-17.0%` |
| Season WC points (`After 5`) | `16/38` | `42.1%` | `-26.6%` | `14/35` (`40.0%`) | `-27.7%` |
| Last year Wisla (`2025/26`) | `10/25` | `40.0%` | `-24.3%` | `10/24` (`41.7%`) | `-21.1%` |
| **`Wisla avg calc (no worst)` *(dropped C1!)* ** | **`16/38`** | **`42.1%`** | **`-32.7%`** | **`14/34` (`41.2%`)** | **`-32.5%`** |

### Breakdown of `Wisla avg calc all (35/65)` on `C2` (`>= 1.40`)
- **By Odds**:
  - Favorites `< 1.75`: **`16/20` (`80.0%`, ROI `+24.8%`)**
  - Mid `1.75–1.99`: **`4/5` (`80.0%`, ROI `+48.2%`)**
  - Underdogs `>= 2.00`: **`5/10` (`50.0%`, ROI `+5.1%`)**
- **By `avg_all` Separation (`allΔ`)**:
  - `allΔ < 2.5`: `10/17` (`58.8%`, ROI `+6.4%`)
  - **`allΔ 2.5 – 5.0`**: **`10/13` (`76.9%`, ROI `+17.7%`)**
  - **`allΔ >= 5.0`**: **`5/5` (`100.0%`, ROI `+90.0%`)** (`8/9 = 88.9%` across all `allΔ >= 4.0` duels!)

### Full-Field Spearman Correlation with Wisla C2 (`n = 50`)
| Predictor | Spearman `rho` |
|---|---:|
| **`Wisla avg calc all` (`T1+T2+Q1+C1`, pre-Q2)** | **`0.802`** |
| `Wisla nw_keep_c` (`T1+T2+Q1+C1`, pre-Q2) | `0.800` |
| `Wisla avg calc all` (`T1+T2+Q1+C1+Q2`, post-Q2) | `0.796` |
| `Wisla C1` only | `0.779` |
| `Wisla Q2` only | `0.689` |

---

## 3. Critical Post-Mortem & Rules Update for Future Hills (`04+`)

1. **Why `avg calc (no worst)` failed before `C2` (`41.2%`) while `avg calc all (35/65)` crushed (`71.4%`, `+22.5%` ROI)**:
   - In Lillehammer there was only one training (`T1 + Q1 + C1 = 3` results before `Q2`), so the `>= 4` drop threshold in `avg calc (no worst)` **did not activate before `C2`** — meaning Lillehammer's `78.4%` (`+41.4%` ROI) came `100%` from **`avg calc all (35% T/Q + 65% C1)`**!
   - When a hill has two trainings (`T1 + T2 + Q1 + C1 = 4` results, `COUNT(c) = 1`), dropping the worst score deletes a jumper's **only** 2-round competition (`C1`) whenever `C1` is their highest rank (`cn: 1 → 0`), reverting `Sundal (#22 → 4.00)`, `Zajc (#29 → 13.33)`, and `Wasek (#46 → 25.00)` back to Friday training averages.
   - Across the **14 duels** where `avg_all` and `avg_nw` disagreed, **`avg_all` won `12/14` (`85.7%`)** — and **`12/12` (`100%`)** on `>= 1.40` duels without a C2 DSQ!
   - **Hard Rule for Day-2 `C2`**: Never drop `C1` when `COUNT(c) == 1`. Always rank Day-2 `C2` duels by **`avg calc all (35% T/Q + 65% C1)`** (only dropping a single `T/Q` wind outlier if needed, never `C1`).
2. **Enforce `allΔ >= 3.0–4.0` on Day-2 `C2` tickets**:
   - Our C2 Listić 1 took three narrow `allΔ < 2.6` duels (`Prevc/Tschofenig 1.85`, `Granerud/Aigro 2.17`, `Hoerl/Nikaido 2.53` where Nikaido had `DNS/DNS` in training) while skipping `8` of the `9` highest-separation `allΔ >= 4.0` duels (`8/9 = 88.9%`) due to the false `avg_nw` conflict.
3. **Stop running 5-leg parlays as the primary stake — cap main tickets at `3–4` legs**:
   - Three times in two weekends (`Ruka C1 A1`, `Ruka C1 B1`, `Wisla C1`), our 5-leg main tickets hit **`4/5` (`12/15 = 80%` pick accuracy, `0` payouts)**. A `3–4` leg structure on the top `allΔ >= 4.0` (`C2`) / converged `Q1-w` (`C1`) pairs captures the edge without requiring five coin-flip survivals in a row.
