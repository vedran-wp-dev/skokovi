(function initPredictionsViewer() {
  "use strict";

  const REPORTS = Array.isArray(window.SKOKOVI_PREDICTIONS)
    ? window.SKOKOVI_PREDICTIONS
    : [];

  const SESSION_LABELS = {
    training_1: "Training 1",
    training_2: "Training 2",
    qualifying_1: "Kvalifikacije 1",
    qualifying_2: "Kvalifikacije 2",
    competition_1: "1. pojedinačno natjecanje",
    competition_2: "2. pojedinačno natjecanje",
  };

  const MODEL_META = {
    pure_ruka_2026: {
      title: "Analiza A — Čista Ruka 2026 (T1 + T2 + Q1)",
      desc: "Isključivo ovogodišnji skokovi u Ruki (ponderirano 25% T1 + 25% T2 + 50% Q1 + kontrola vjetra i bodova).",
    },
    combined_75_25: {
      title: "Analiza B — Kombinirani (75% Ruka 2026 + 25% Lillehammer C1+C2)",
      desc: "Uključuje 2-round natjecateljsku stabilnost iz Lillehammera; Ruka 2025/26 služi samo kao tie-breaker.",
    },
    default: {
      title: "Preporučeni listići",
      desc: "Svi parovi >= 1.40 bez ponavljanja skakača unutar istog listića.",
    },
  };

  const TICKET_VARIANT = {
    pure_ruka_main: "pure",
    pure_ruka_value: "value",
    combined_convergence: "agree",
    combined_raceday_value: "flip",
    safe_qualifying: "agree",
    balanced_main: "pure",
    value_ruka_specialists: "value",
  };

  const els = {
    select: document.getElementById("report-select"),
    copyBtn: document.getElementById("copy-link-btn"),
    root: document.getElementById("report-root"),
  };

  let copyTimer = null;

  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function titleCase(slug) {
    return String(slug || "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function formatReportLabel(r) {
    const venue = titleCase(r.event);
    const hs = String(r.hill_type || "").toUpperCase();
    const sess = SESSION_LABELS[r.session] || titleCase(r.session);
    return `${r.date} · ${venue} ${hs} — ${sess}`;
  }

  function formatDateHr(iso) {
    const parts = String(iso || "").split("-");
    if (parts.length !== 3) return iso;
    return `${parts[2]}.${parts[1]}.${parts[0]}.`;
  }

  function renderStatusBadge(status, hits, total) {
    if (status === "won") {
      return `<span class="pred-badge pred-badge--win">PROŠAO (${hits}/${total})</span>`;
    }
    if (status === "lost") {
      return `<span class="pred-badge pred-badge--loss">PAO (${hits}/${total})</span>`;
    }
    return `<span class="pred-badge pred-badge--pending">ČEKA REZULTAT</span>`;
  }

  function renderPickResultBadge(pick) {
    if (!pick.result) return "";
    const cls = pick.result === "win" ? "win" : pick.result === "loss" ? "loss" : "muted";
    const label = pick.result === "win" ? "WIN" : pick.result === "loss" ? "LOSS" : pick.result.toUpperCase();
    const ranks =
      pick.pick_rank !== null && pick.opponent_rank !== null
        ? `<span class="ticket-card__ranks">#${pick.pick_rank} vs #${pick.opponent_rank}</span>`
        : "";
    return `${ranks}<span class="pred-badge pred-badge--${cls}">${label}</span>`;
  }

  function renderHero(report) {
    const venue = titleCase(report.event);
    const hs = String(report.hill_type || "").toUpperCase();
    const sess = SESSION_LABELS[report.session] || titleCase(report.session);
    const ticketCount = (report.tickets || []).length;
    const duelCount = (report.duels || []).length;
    const minOdds = report.rules && report.rules.min_odds ? report.rules.min_odds.toFixed(2) : "1.40";

    const gradedTickets = (report.tickets || []).filter((t) => t.status === "won" || t.status === "lost");
    const totalHits = gradedTickets.reduce((acc, t) => acc + (t.hits || 0), 0);
    const totalPicks = gradedTickets.reduce((acc, t) => acc + (t.total_picks || 0), 0);

    const pills = [
      `<span class="pred-pill pred-pill--primary">Datum: ${esc(formatDateHr(report.date))}</span>`,
      `<span class="pred-pill">${ticketCount} listića · min. kvota ${minOdds}</span>`,
    ];
    if (duelCount > 0) {
      pills.push(`<span class="pred-pill">${duelCount} duela analizirano</span>`);
    }
    if (gradedTickets.length > 0) {
      pills.push(`<span class="pred-pill">Ocijenjeno: ${totalHits}/${totalPicks} parova</span>`);
    }

    return `
      <section class="pred-hero">
        <div class="pred-hero__top">
          <h2 class="pred-hero__title">${esc(venue)} ${esc(hs)} — ${esc(sess)}</h2>
        </div>
        <div class="pred-hero__pills">${pills.join("")}</div>
      </section>`;
  }

  function renderBacktestSection(report) {
    const bt = report.empirical_q1_backtest;
    const insights = report.insights || [];
    if (!bt && insights.length === 0) return "";

    const rowsSpec = [
      { key: "ruka_2026_t1_t2", label: "Ruka 2026 T1 + T2 (samo 2 treninga)", cls: "pred-table__row--highlight" },
      { key: "bookmaker_favorite", label: "Kladioničarski favorit (niža kvota)", cls: "" },
      { key: "lillehammer_2026_c1_c2", label: "Lillehammer 2026 C1 + C2", cls: "" },
      { key: "ruka_2025_2026_last_year", label: "Prošlogodišnja Ruka (2025/26)", cls: "pred-table__row--weak" },
      { key: "blend_70_ruka_30_lil_c", label: "Blend: 70% Ruka T1+T2 + 30% Lillehammer C1+C2", cls: "pred-table__row--highlight" },
    ];

    const tableRows = bt
      ? rowsSpec
          .filter((r) => bt[r.key])
          .map((r) => {
            const d = bt[r.key];
            const rho = d.spearman_rho !== undefined ? `${d.spearman_rho.toFixed(3)} (n=${d.n})` : "—";
            const h2h =
              d.duel_h2h_wins !== undefined
                ? `${d.duel_h2h_wins} / ${d.duel_h2h_total} (${d.duel_h2h_pct.toFixed(1)}%)`
                : "—";
            return `
              <tr class="${r.cls}">
                <td>${esc(r.label)}</td>
                <td class="pred-table__cell--mono">${esc(rho)}</td>
                <td class="pred-table__cell--mono">${esc(h2h)}</td>
              </tr>`;
          })
          .join("")
      : "";

    const insightsHtml =
      insights.length > 0
        ? `<div class="insights-grid">${insights
            .map(
              (ins) => `
            <article class="insight-card">
              <span class="insight-card__label insight-card__label--${esc(ins.tone || "positive")}">${esc(ins.label)}</span>
              <p class="insight-card__text">${esc(ins.text)}</p>
            </article>`
            )
            .join("")}</div>`
        : "";

    const secTitle = bt
      ? "Empirijska provjera signala (test na Ruka 2026 Q1)"
      : "Ključne smjernice & što preskočiti";
    const secDesc = bt
      ? "Koliko dobro je svaki izvor predvidio jučerašnje kvalifikacije (65 skakača i 33 duela)."
      : "Sažetak Day-2 modela i duela s rascjepom metrika koje preskačemo.";

    return `
      <section class="pred-section">
        <div class="pred-section__header">
          <h3 class="pred-section__title">${esc(secTitle)}</h3>
          <p class="pred-section__desc">${esc(secDesc)}</p>
        </div>
        ${
          tableRows
            ? `<div class="pred-table-wrap">
                <table class="pred-table">
                  <thead>
                    <tr>
                      <th>Prediktor</th>
                      <th>Spearman korelacija (rho)</th>
                      <th>H2H točnost na Q1 duelima</th>
                    </tr>
                  </thead>
                  <tbody>${tableRows}</tbody>
                </table>
              </div>`
            : ""
        }
        ${insightsHtml}
      </section>`;
  }

  function renderTicketCard(ticket) {
    const variant = TICKET_VARIANT[ticket.strategy] || "pure";
    const picksHtml = (ticket.picks || [])
      .map((p, idx) => {
        const resCls = p.result === "win" ? "ticket-card__pick--win" : p.result === "loss" ? "ticket-card__pick--loss" : "";
        return `
          <li class="ticket-card__pick ${resCls}">
            <div class="ticket-card__pick-top">
              <span class="ticket-card__pick-num">${idx + 1}.</span>
              <span class="ticket-card__match">
                <strong>${esc(p.pick.sportsbook_name)}</strong>
                <span class="ticket-card__vs">vs</span>
                <span class="ticket-card__opponent">${esc(p.opponent.sportsbook_name)}</span>
              </span>
              ${renderPickResultBadge(p)}
              <span class="pred-badge pred-badge--odds">${Number(p.pick.odds).toFixed(2)}</span>
            </div>
            <p class="ticket-card__reason">${esc(p.reasoning)}</p>
          </li>`;
      })
      .join("");

    return `
      <article class="ticket-card ticket-card--${variant}">
        <header class="ticket-card__header">
          <div class="ticket-card__meta">
            <h4 class="ticket-card__title">${esc(ticket.label)}</h4>
            <p class="ticket-card__subtitle">
              <span>${ticket.total_picks} parova · ${ticket.total_picks * 2} unikatnih skakača</span>
              ${renderStatusBadge(ticket.status, ticket.hits, ticket.total_picks)}
            </p>
          </div>
          <div class="ticket-card__total">
            <span class="ticket-card__total-label">Kvota</span>
            <span class="ticket-card__total-value">${Number(ticket.combined_odds).toFixed(2)}</span>
          </div>
        </header>
        <ol class="ticket-card__list">${picksHtml}</ol>
      </article>`;
  }

  function renderTicketSections(report) {
    const tickets = report.tickets || [];
    const groups = new Map();
    tickets.forEach((t) => {
      const key = t.model || "default";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(t);
    });

    const flips = report.key_flips || [];
    const sections = [];

    groups.forEach((list, modelKey) => {
      const meta = MODEL_META[modelKey] || {
        title: titleCase(modelKey),
        desc: "",
      };
      const showFlips = modelKey === "combined_75_25" && flips.length > 0;
      const flipsHtml = showFlips
        ? `<div class="flips-grid">${flips
            .map(
              (f) => `
            <article class="flip-card">
              <span class="flip-card__title">${esc(f.title)}</span>
              <p class="flip-card__body">${esc(f.body)}</p>
            </article>`
            )
            .join("")}</div>`
        : "";

      sections.push(`
        <section class="pred-section">
          <div class="pred-section__header">
            <h3 class="pred-section__title">${esc(meta.title)}</h3>
            ${meta.desc ? `<p class="pred-section__desc">${esc(meta.desc)}</p>` : ""}
          </div>
          ${flipsHtml}
          <div class="ticket-grid">${list.map(renderTicketCard).join("")}</div>
        </section>`);
    });

    return sections.join("");
  }

  function renderDuelsSection(report) {
    const duels = report.duels || [];
    if (duels.length === 0) return "";

    const rowsHtml = duels
      .map((d) => {
        const rowCls = d.tag === "flip" ? "pred-table__row--flip" : "";
        const badgeCls =
          d.tag === "flip" ? "pred-badge--flip" : d.tag === "agree" ? "pred-badge--agree" : "pred-badge--muted";
        return `
          <tr class="${rowCls}" data-tag="${esc(d.tag)}" data-value="${d.is_value ? "1" : "0"}" data-search="${esc((d.a_name + " " + d.b_name).toLowerCase())}">
            <td class="pred-table__cell--num">${d.index}</td>
            <td>
              <div class="pred-table__pair">
                <span><strong>${esc(d.a_name)}</strong> <span class="pred-table__odd">(${Number(d.a_odds).toFixed(2)})</span></span>
                <span><strong>${esc(d.b_name)}</strong> <span class="pred-table__odd">(${Number(d.b_odds).toFixed(2)})</span></span>
              </div>
            </td>
            <td class="pred-table__cell--mono">${esc(d.a_ruka)}<br><span class="pred-table__sub">${esc(d.b_ruka)}</span></td>
            <td class="pred-table__cell--mono">${esc(d.a_lil_c)}<br><span class="pred-table__sub">${esc(d.b_lil_c)}</span></td>
            <td class="pred-table__cell--mono">${Number(d.a_blend).toFixed(1)}<br><span class="pred-table__sub">${Number(d.b_blend).toFixed(1)}</span></td>
            <td><span class="pred-badge ${badgeCls}">${esc(d.verdict_pure)}</span></td>
            <td><span class="pred-badge ${badgeCls}">${esc(d.verdict_combined)}</span></td>
          </tr>`;
      })
      .join("");

    return `
      <section class="pred-section">
        <div class="pred-section__header">
          <h3 class="pred-section__title">Svih ${duels.length} duela — Čista Ruka vs Kombinirani</h3>
          <p class="pred-section__desc">Filtriraj po slaganju modela ili pretraži po prezimenu skakača.</p>
        </div>
        <div class="pred-controls">
          <div class="pred-controls__filters" id="duel-filters">
            <button type="button" class="pred-filter-btn pred-filter-btn--active" data-filter="all">Svi (${duels.length})</button>
            <button type="button" class="pred-filter-btn" data-filter="agree">Složni oba modela</button>
            <button type="button" class="pred-filter-btn" data-filter="flip">Flipovi</button>
            <button type="button" class="pred-filter-btn" data-filter="value">Value (&gt;= 1.90)</button>
          </div>
          <input type="search" id="duel-search" class="pred-controls__search" placeholder="Pretraži skakača...">
        </div>
        <div class="pred-table-wrap">
          <table class="pred-table" id="duel-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Duel (Kvote)</th>
                <th>Ruka T1/T2/Q1 (w)</th>
                <th>Lil C1/C2</th>
                <th>Blend</th>
                <th>Čista Ruka</th>
                <th>Kombinirani</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </section>`;
  }

  function wireDuelFilters() {
    const filterWrap = document.getElementById("duel-filters");
    const searchInput = document.getElementById("duel-search");
    const table = document.getElementById("duel-table");
    if (!filterWrap || !searchInput || !table) return;

    let activeFilter = "all";
    const buttons = filterWrap.querySelectorAll(".pred-filter-btn");
    const rows = table.querySelectorAll("tbody tr");

    function applyFilters() {
      const q = searchInput.value.trim().toLowerCase();
      rows.forEach((row) => {
        const tag = row.getAttribute("data-tag");
        const val = row.getAttribute("data-value");
        const txt = row.getAttribute("data-search") || "";
        const okFilter =
          activeFilter === "all" ||
          (activeFilter === "agree" && tag === "agree") ||
          (activeFilter === "flip" && tag === "flip") ||
          (activeFilter === "value" && val === "1");
        const okSearch = !q || txt.includes(q);
        row.classList.toggle("pred-table__row--hidden", !(okFilter && okSearch));
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("pred-filter-btn--active"));
        btn.classList.add("pred-filter-btn--active");
        activeFilter = btn.getAttribute("data-filter") || "all";
        applyFilters();
      });
    });
    searchInput.addEventListener("input", applyFilters);
  }

  function renderReportById(id) {
    const report = REPORTS.find((r) => r.id === id) || REPORTS[0];
    if (!report) {
      els.root.innerHTML = `<div class="pred-empty">Nema spremljenih predikcija u predictions/*.json.</div>`;
      return;
    }

    document.title = `Skokovi — ${formatReportLabel(report)}`;
    if (els.select) els.select.value = report.id;

    const url = new URL(window.location.href);
    url.searchParams.set("id", report.id);
    window.history.replaceState(null, "", url.toString());

    els.root.innerHTML = [
      renderHero(report),
      renderBacktestSection(report),
      renderTicketSections(report),
      renderDuelsSection(report),
    ].join("");

    wireDuelFilters();
  }

  function init() {
    if (!els.root) return;

    if (els.select) {
      els.select.innerHTML = REPORTS.map(
        (r) => `<option value="${esc(r.id)}">${esc(formatReportLabel(r))}</option>`
      ).join("");
      els.select.addEventListener("change", () => renderReportById(els.select.value));
    }

    if (els.copyBtn) {
      els.copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          els.copyBtn.textContent = "Copied!";
          els.copyBtn.classList.add("share-btn--copied");
          clearTimeout(copyTimer);
          copyTimer = setTimeout(() => {
            els.copyBtn.textContent = "Copy Link";
            els.copyBtn.classList.remove("share-btn--copied");
          }, 1600);
        } catch (_err) {
          window.prompt("Copy report link:", window.location.href);
        }
      });
    }

    const params = new URLSearchParams(window.location.search);
    const initialId = params.get("id") || (REPORTS[0] && REPORTS[0].id);
    renderReportById(initialId);
  }

  init();
})();
