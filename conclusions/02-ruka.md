# 02 — Ruka HS142 (`2026-11-27` – `2026-11-29`) — Prediction Conclusions

- **Venue**: Ruka (FIN), HS142 (notoriously windy, high single-jump variance)
- **Sessions**: `training_1` (`2026-11-27`), `training_2` (`2026-11-27`), `qualifying_1` (`2026-11-27`), `competition_1` (`2026-11-28`), `qualifying_2` (`2026-11-29`), `competition_2` (`2026-11-29`)
- **Duel Slates Backtested**: `2026-11-27-ponuda-duel.html` (`33` → `Q1`), `2026-11-28-ponuda-duel.html` (`47` → `C1`), `2026-11-29-ponuda-duel.html` (`44` → `Q2`) — **124 duels total**
- **Winners**: C1 `Stephan Embacher` (`1st`), C2 `Stephan Embacher` (`1st`) — `345` WC pts after 4 competitions

---

## 1. Saved Tickets Scorecard (`predictions/2026-11-27` – `2026-11-29`)

| File | Session | Ticket | Odds | Hits | Status |
|---|---|---|---:|---:|---|
| [2026-11-27-ruka-q1.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-11-27-ruka-q1.json) | `Q1` (1 jump) | `listic_1_safe_qualifying_triple` | `5.32` | `1/3` | `lost` |
| [2026-11-27-ruka-q1.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-11-27-ruka-q1.json) | `Q1` (1 jump) | `listic_2_balanced_main` | `18.13` | `2/5` | `lost` |
| [2026-11-27-ruka-q1.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-11-27-ruka-q1.json) | `Q1` (1 jump) | `listic_3_value_ruka_specialists` | `43.41` | `3/5` | `lost` |
| [2026-11-28-ruka-c1.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-11-28-ruka-c1.json) | `C1` (2 rounds) | **`listic_a1_pure_ruka_main`** | `15.49` | **`4/5`** | `lost` (missed only `Vassilyev #29 vs Wasek #25`) |
| [2026-11-28-ruka-c1.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-11-28-ruka-c1.json) | `C1` (2 rounds) | `listic_a2_pure_ruka_value` | `32.08` | `2/5` | `lost` |
| [2026-11-28-ruka-c1.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-11-28-ruka-c1.json) | `C1` (2 rounds) | **`listic_b1_combined_convergence`** | `14.04` | **`4/5`** | `lost` (missed only `Vassilyev #29 vs Wasek #25`) |
| [2026-11-28-ruka-c1.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-11-28-ruka-c1.json) | `C1` (2 rounds) | `listic_b2_combined_raceday_value` | `20.87` | `1/5` | `lost` |
| [2026-11-29-ruka-q2.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-11-29-ruka-q2.json) | `Q2` (1 jump) | `listic_1_ruka_main_5` | `15.19` | `1/5` | `lost` |
| [2026-11-29-ruka-q2.json](file:///home/vedran/Local%20Sites/skokovi/predictions/2026-11-29-ruka-q2.json) | `Q2` (1 jump) | `listic_2_ruka_max_nw_diff_7` | `41.46` | `3/7` | `lost` |

---

## 2. Empirical Backtest by Session

### A. Qualifying 1 (`2026-11-27` — `33` duels, 1 jump)
| Strategy | W/N | Accuracy | Flat ROI |
|---|---:|---:|---:|
| Bookmaker favorite | `11/22` | `50.0%` | `-17.3%` |
| Ruka `T1+T2` avg (not available before T1/T2!) | `16/30` | `53.3%` | `+1.5%` |
| **3-year Ruka history (`23/24–25/26`)** | **`13/21`** | **`61.9%`** | **`+24.5%`** |
| Last year Ruka (`2025/26` — single race) | `7/16` | `43.8%` | `-16.5%` |
| Lillehammer `C1+C2` carryover | `11/32` | `34.4%` | `-37.4%` |
| Blend `75%` Ruka T1+T2 + `25%` Lil C | `15/32` | `46.9%` | `-10.4%` |

- **Why Q1 predictions missed**: We placed Q1 picks **before `T1+T2`** using `Lillehammer C1+C2` (`34.4%`) + 1-year `Ruka 25/26` (`43.8%`) — the two weakest signals on the board. Meanwhile, **3-year Ruka history** hit `61.9%` (`+24.5%` ROI), and once `T1+T2` happened they beat bookmakers (`53.3%`, `+1.5%` ROI; `gap 3–6`: `4/5 = 80.0%`, `+58.0%` ROI).

### B. Competition 1 (`2026-11-28` — `47` duels, 2 rounds)
| Strategy | W/N | Accuracy | Flat ROI |
|---|---:|---:|---:|
| Bookmaker favorite | `23/43` | `53.5%` | `-14.3%` |
| **Pure Ruka Q1-weighted (`0.25·T1 + 0.25·T2 + 0.50·Q1`)** | **`31/45`** | **`68.9%`** | *(top model)* |
| Pure Ruka unweighted avg (`T1+T2+Q1`) | `26/46` | `56.5%` | `-3.8%` |
| Combined `75%` Ruka (Q1-w) + `25%` Lil C | `25/45` | `55.6%` | `-11.9%` |
| Lillehammer `C1+C2` carryover | `19/42` | `45.2%` | `-19.8%` |
| Last year Ruka (`2025/26`) | `12/29` | `41.4%` | `-23.2%` |
| 3-year Ruka history | `13/31` | `41.9%` | `-19.7%` |

- **Massive signal in Competition 1**:
  - Weighting the **judged `Q1` jump at `50%`** (`0.25·T1 + 0.25·T2 + 0.50·Q1`) jumped accuracy from `56.5%` (unweighted) to **`68.9%`**!
  - **`gap >= 6`** hit **`12/14` (`85.7%`, flat ROI `+34.9%`)** vs `gap < 3` at `8/21` (`38.1%`, `-31.9%`).
  - **Mid odds (`1.75–1.99`)** hit **`10/13` (`76.9%`, flat ROI `+40.8%`)** vs short favorites `< 1.75` (`51.9%`, `-20.3%`).
  - Every major "Combined flip" backfired (`Tomasiak #15 > Kobayashi #17`, `Nikaido #6 > Granerud #9`, `Wasek #25 > Kytosaho #28`).

### C. Qualifying 2 (`2026-11-29` — `44` duels, 1 jump)
| Strategy | W/N | Accuracy | Flat ROI |
|---|---:|---:|---:|
| Bookmaker favorite | `17/31` | `54.8%` | `-9.1%` |
| Ruka `plain avg` (`T1–C1`) | `22/42` | `52.4%` | `-8.6%` |
| Ruka `avg calc (no worst)` (`T1–C1`) | `20/43` | `46.5%` | `-18.8%` |
| Ruka `avg calc all` (`35/65`, `T1–C1`) | `17/43` | `39.5%` | `-31.5%` |
| **Season baseline (`Lillehammer C1+C2`)** | **`28/43`** | **`65.1%`** | **`+17.1%`** |
| **Blend `75%` Ruka + `25%` Lil C** | **`25/43`** | **`58.1%`** | **`+3.2%`** |

- **Why Q2 collapsed**: Single-jump Ruka wind + mean reversion hit hard (`Deschwanden #7 vs Prevc #6` by `0.2 pts`, `Zimmermann #8` in C1 → `#56 DNQ` in Q2, `Lanisek #19` → `147.0m #9`, `Kraft #16` → `#8`). Over-weighting `C1` at `65%` for a **1-jump qualifier** hurt (`39.5%`), whereas `no-worst` softened the blow (`46.5%`), and `gap >= 6` (`2/3`, `+19.7%`) + `dogs >= 2.00` (`2/3`, `+41.3%`) stayed positive.

### D. Competition 2 (`2026-11-29` — Spearman correlation with full field `n = 50`)
| Predictor (using `T1 + T2 + Q1 + C1 + Q2`) | Spearman `rho` |
|---|---:|
| **Ruka `avg calc (no worst)`** | **`0.732`** |
| Ruka `plain avg` | `0.727` |
| Ruka `avg calc all` (`35/65`) | `0.714` |
| Lillehammer `C1+C2` only | `0.696` (`n = 46`) |
| Ruka `C1` only | `0.638` (`n = 43`) |
| Ruka `Q2` only | `0.605` |

---

## 3. Combined Playbook for Future Hills (`03+`)

Proven across **212 real duels** and **4 World Cup competitions** (Lillehammer + Ruka):

1. **Focus capital on 2-round Competitions (`C1` and especially `C2`), NOT 1-jump Qualifiers (`Q1`, `Q2`)**:
   - **Day-2 `C2`**: #1 edge of the weekend (`Lillehammer C2`: **`78.4% / +41.4% ROI`**; `avg calc (no worst)` `rho = 0.818` in Lillehammer and **`0.732`** in Ruka — #1 predictor on BOTH hills!).
   - **Day-1 `C1`**: strong edge once you weight the judged `Q1` jump heavily (`0.25·T1 + 0.25·T2 + 0.50·Q1` hit **`68.9%`** in Ruka C1, with `gap >= 6` at **`85.7% / +34.9% ROI`**).
   - **Qualifiers (`Q1`, `Q2`)**: skip or keep strictly to small stakes / `2–3` picks max. Never run 5–7 leg parlays on single-jump qualifiers.
2. **Use `avg calc (no worst)` as primary ranking metric — never chase raw `4–0` streaks blindly**:
   - `avg calc (no worst)` beat `avg calc all` on **both** Lillehammer C2 (`0.818` vs `0.787`), Ruka C2 (`0.732` vs `0.714`), and Ruka Q2 (`46.5%` vs `39.5%`).
   - Filter out small gaps (`gap < 3` was negative ROI on C1 & Q1 & Q2); prioritize **`gap >= 4–6`** where bookmakers underprice current-hill separation.
3. **Never give meaningful weight to 1-year hill history (`2025/26` alone)**:
   - Across all 5 slates, 1-year hill history went `40.9%`, `37.1%`, `43.8%`, `41.4%`, `56.2%` — strongly negative ROI overall.
   - If forced to bet **before** seeing current-hill jumps (pre-training Q1), use **3-year hill history** (`60.9%` in Lillehammer C1, `61.9%` in Ruka Q1), NOT last year alone and NOT previous-hill carryover (`34.4%` in Ruka Q1).
4. **Target `1.75–2.20` odds over heavy favorites (`< 1.65`) and shorten ticket length**:
   - Heavy favorites (`< 1.75`) lost money on 4 of 5 slates (`-13.4%`, `-8.0%`, `-20.3%`, `-32.7%` — only profitable on Lillehammer C2 `+29.9%`).
   - Value sits in **`1.75–1.99` mid-range** (`+49.1%` Lil C2, `+40.8%` Ruka C1) and **live underdogs `>= 2.00`** (`+34.3%` Lil C1, `+51.8%` Lil C2, `+33.3%` Ruka Q1, `+41.3%` Ruka Q2).
   - Keep main competition tickets to **3–4 highest-gap pairs** (`gap >= 5`) instead of 5–7 legs: both Ruka C1 main tickets went `4/5`, missing a `15x` payout by a single thin 5th leg (`Vassilyev vs Wasek`).

