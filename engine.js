(() => {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildFooter(cfg) {
    const { creator, repoUrl, footerNote, releaseTag } = cfg;
    const external = 'target="_blank" rel="noopener noreferrer"';
    const github = repoUrl && /^https?:\/\//i.test(repoUrl)
      ? `<a class="hub-footer-link" href="${esc(repoUrl)}" ${external}><svg class="repo-gh-icon" viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg> View on GitHub &#8599;</a>`
      : "";
    const note = footerNote ? `<span class="hub-footer-note">${esc(footerNote)}</span>` : "";
    if (!creator?.name || !/^https:\/\//i.test(creator.url || "")) {
      return note || github ? `<footer class="hub-footer" id="ch-site-footer">${note}${github}</footer>` : "";
    }
    const version = github && releaseTag
      ? `<a class="hub-release" href="${esc(repoUrl.replace(/\/$/, ""))}/releases/tag/${encodeURIComponent(releaseTag)}"
            aria-label="Release notes for ${esc(releaseTag)}" ${external}>${esc(releaseTag)}</a>`
      : "";
    return `<footer class="hub-footer hub-signature" id="ch-site-footer">
      <div class="hub-signature-brand">
        <strong>${esc(cfg.hubLogo || "CLOCK-HUB")}</strong> ${version}
        ${note}
      </div>
      <a class="hub-creator" href="${esc(creator.url)}" ${external}>
        ${creator.avatar ? `<img alt="" width="40" height="40" loading="lazy" decoding="async" src="${esc(creator.avatar)}">` : ""}
        <span>Created by <strong>${esc(creator.name)} &#8599;</strong>
          ${creator.handle ? `<span class="hub-handle">${esc(creator.handle)}</span>` : ""}
        </span>
      </a>
      <div class="hub-signature-links">${github}
        <span>&copy; ${new Date().getFullYear()} ${esc(creator.name)}</span>
      </div>
    </footer>`;
  }

  function boardIcon(paths) {
    return `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  }

  const boardJumpIcon = boardIcon('<path d="M12 6v4m-2 4-5 4m9-4 5 4"/><circle cx="12" cy="4" r="2.3"/><circle cx="12" cy="12" r="2.8" fill="currentColor"/><circle cx="4" cy="19" r="2.3"/><circle cx="20" cy="19" r="2.3"/>');
  const boardIcons = {
    fork: boardIcon('<circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="12" cy="19" r="2.5"/><path d="M5 8v1q0 3 3 3h8q3 0 3-3V8m-7 4v4"/>'),
    hide: boardIcon('<path d="M3 3l18 18M9 5.5A10 10 0 0 1 12 5q6 0 10 7a19 19 0 0 1-3 4M6 6.5Q4 8 2 12q4 7 10 7a11 11 0 0 0 5-1.2M10 10a3 3 0 0 0 4 4"/>'),
    show: boardIcon('<path d="M2 12Q12 -2 22 12Q12 26 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
    fit: boardIcon('<path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3M8 21H5q-2 0-2-2v-3"/><rect x="8" y="8" width="8" height="8" rx="1"/>'),
    maximize: boardIcon('<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>'),
    minimize: boardIcon('<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>'),
    keyboard: boardIcon('<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.1M8.5 9h.1M12 9h.1M15.5 9h.1M19 9h.1M5 12h.1M8.5 12h.1M12 12h.1M15.5 12h.1M19 12h.1M8 15.5h8"/>'),
  };

  const boardJumpTitle = "Show connections (B) · Fullscreen connections (Shift+B or Shift+Click)";

  function buildShortcutMap() {
    const mod = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl";
    const groups = [
      ["Catalog & search", [
        ["Command palette", mod + "+K"],
        ["Focus search", "/"],
        ["Move between posters", "←", "↑", "↓", "→"],
        ["Keyboard shortcuts", "?"],
        ["Close a dialog", "Esc"],
      ]],
      ["Board navigation", [
        ["Previous / next visible card", "←", "→"],
        ["Last visible card", "End"],
        ["Open dossier", "Enter", "V", "O"],
        ["Focus or unfocus", "F"],
        ["Zoom in / out", "+", "−"],
        ["Fit all cards", "0"],
        ["Toggle fullscreen", "M"],
      ]],
      ["Carousel & dossiers", [
        ["Previous / next card", "←", "→"],
        ["First / last in carousel", "Home", "End"],
        ["Open active card", "Enter", "V", "O"],
        ["Toggle LENS", "L", "Enter"],
        ["Flip to cast and back", "R"],
        ["Pin or unpin dossier", "P"],
      ]],
      ["Board selection", [
        ["Select or deselect a card", "Shift+Click"],
        ["Select a group", "Shift+Drag"],
        ["Hide others / restore", "H"],
        ["Toggle connections only", "C"],
        ["Expand selected connections", "E"],
        ["Pin or unpin focused card", "P"],
        ["Toggle pinned filter", "Shift+P"],
      ]],
      ["Show on board", [
        ["Direct connections", "B"],
        ["Fullscreen connections", "Shift+B"],
        ["Fullscreen via board icon", "Shift+Click"],
      ], "From a carousel card, timeline entry or open dossier."],
      ["Board history", [
        ["Previous / next view", "↑", "↓"],
        ["Step back or exit fullscreen", "Esc"],
        ["Return to full board", "Home"],
        ["Undo action", mod + "+Z"],
        ["Redo action", mod + "+Shift+Z", mod + "+Y"],
      ]],
    ];
    if (document.querySelector("#lore-studio-shortcut:not([hidden])")) {
      groups.push(["Editing", [
        ["Quick edit", "E"],
        ["Open full editor", "Shift+E"],
      ], "From an open dossier or cast profile."]);
    }
    return groups.map(([title, rows, note]) => `
      <section class="shortcut-group">
        <h3>${title}</h3>
        ${note ? `<p>${note}</p>` : ""}
        ${rows.map(([label, ...keys]) => `
          <div class="shortcut-row"><span>${label}</span>
            <span class="shortcut-keys">${keys.map(key => `<kbd>${key}</kbd>`).join("")}</span>
          </div>`).join("")}
      </section>`).join("");
  }

  function buildShell(root, cfg) {
    const showHubBar = cfg.showHubBar !== false;
    const gateHtml =
      cfg.gateMode && cfg.gateMode !== "none"
        ? `<select id="ch-gate-select" class="hud-select compact" aria-label="Filter level"></select>`
        : "";

    const mediumHtml =
      cfg.mediumFilters && cfg.mediumFilters.length
        ? `<div class="view-toggle" id="ch-medium-group" role="group" aria-label="Filter by medium">
            ${cfg.mediumFilters
              .map(
                (m, i) =>
                  `<button class="util-btn${i === 0 ? " active" : ""}" data-medium="${m.id}">${m.label}</button>`
              )
              .join("")}
          </div>`
        : "";

    root.innerHTML = `
      <canvas id="cosmos-canvas" aria-hidden="true"></canvas>
      <div class="halftone-overlay" aria-hidden="true"></div>
      <div class="vignette-overlay" aria-hidden="true"></div>

      <div class="app-shell">
        ${
          showHubBar
            ? `<nav class="hub-bar" aria-label="Hub Switcher">
                <button type="button" class="hub-brand" id="ch-hub-home-btn" title="Return to Hub Home">
                  <span class="hub-logo">${cfg.hubLogo || "CLOCK-HUB"}</span>
                  <span class="hub-tag">${cfg.hubTag || ""}</span>
                </button>
                <div class="hub-controls">
                  <button class="util-btn" id="ch-open-cmd" title="Command Palette (Cmd/Ctrl+K)">&#8984;K</button>
                  <button class="util-btn hidden" id="ch-hub-back-btn" title="Back to Hub Home">&#8592; HUB</button>
                  <button class="util-btn hidden" id="ch-open-trailer" title="Watch Trailer">&#9654; TRAILER</button>
                  <button class="util-btn hidden" id="ch-btn-credits" title="View Cast &amp; Crew">CAST &amp; CREW</button>
                  <button class="util-btn hidden" id="ch-btn-watchlist" title="Manage Watchlists">+ WATCHLIST</button>
                  <button class="util-btn hidden" id="ch-share-show" title="Copy shareable link to this show/film">SHARE LINK</button>
                  ${cfg.about ? `<button class="util-btn" id="ch-open-about" title="About this archive">${cfg.about.navLabel || "ABOUT"}</button>` : ""}
                  ${
                    cfg.repoUrl
                      ? `<a class="util-btn repo-link-btn" id="ch-repo-header" href="${esc(cfg.repoUrl)}" target="_blank" rel="noopener noreferrer" title="View source repository on GitHub"><svg class="repo-gh-icon" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg><span>${esc(cfg.repoLabel || "GITHUB")}</span></a>`
                      : ""
                  }
                  <button class="util-btn hub-browse-btn" id="ch-open-picker">${cfg.browseButtonLabel || "BROWSE &#9662;"}</button>
                </div>
              </nav>

              <section class="hub-home hidden" id="ch-hub-home" aria-label="Show and Film Directory">
                <section class="hub-about hidden" id="ch-hub-about" aria-label="About"></section>
                <div class="hub-home-toolbar">
                  <div class="picker-title-group">
                    <span class="card-type-pill">${cfg.directoryPill || "DIRECTORY"}</span>
                  </div>
                  <div class="picker-filters">
                    <input type="search" id="ch-home-search" class="search-input" placeholder="Search shows, films, genres..." />
                    ${
                      cfg.mediumFilters && cfg.mediumFilters.length
                        ? `<div class="view-toggle" id="ch-home-medium-group" role="group" aria-label="Filter by medium">
                            ${cfg.mediumFilters
                              .map(
                                (m, i) =>
                                  `<button class="util-btn${i === 0 ? " active" : ""}" data-medium="${m.id}">${m.label}</button>`
                              )
                              .join("")}
                          </div>`
                        : ""
                    }
                    <div class="view-toggle" id="ch-home-status-group" role="group" aria-label="Filter by status">
                      <button class="util-btn active" data-status="all">ALL</button>
                      <button class="util-btn" data-status="countdown">COUNTDOWNS</button>
                      <button class="util-btn" data-status="archive">ARCHIVES</button>
                    </div>
                    <div class="view-toggle" id="ch-home-sort-group" role="group" aria-label="Sort order">
                      <button class="util-btn active" data-sort="asc">A &#8594; Z</button>
                      <button class="util-btn" data-sort="desc">Z &#8594; A</button>
                    </div>
                  </div>
                </div>
                <div class="picker-spotlight hidden" id="ch-home-spotlight"></div>
                <div class="picker-body" id="ch-home-body"></div>
              </section>`
            : ""
        }

        <header class="masthead">
          <div class="masthead-top">
            <div class="marvel-stamp">
              <span class="marvel-box" id="ch-badge"></span>
              <span class="studios-text" id="ch-archive-label"></span>
            </div>
            <div class="hud-utility-bar">
              <div class="theme-switcher" id="ch-theme-switcher" role="group" aria-label="Theme"></div>
              <button class="util-btn sfx-btn" id="ch-btn-sfx" aria-pressed="false">SFX: OFF</button>
              <div class="tva-status">
                <span class="pulse-dot" aria-hidden="true"></span>
                <span class="mono-label" id="ch-status-pill"></span>
              </div>
            </div>
          </div>
          <div class="title-lockup">
            <p class="eyebrow" id="ch-eyebrow"></p>
            <h1 class="main-title" id="ch-title" tabindex="-1"></h1>
            <p class="subtitle" id="ch-subtitle"></p>
            <div class="parent-series-wrap hidden" id="ch-parent-series-wrap" aria-label="Parent series or universe"></div>
          </div>
          <div class="show-synopsis hidden" id="ch-synopsis-wrap" aria-label="Synopsis">
            <span class="show-synopsis-label mono-label" id="ch-synopsis-label">SYNOPSIS</span>
            <p class="show-synopsis-text" id="ch-synopsis-text"></p>
          </div>
        </header>

        <section class="countdown-section" aria-label="Countdown">
          <div class="countdown-hud" id="ch-countdown-hud">
            <div class="hud-corner tl" aria-hidden="true"></div>
            <div class="hud-corner tr" aria-hidden="true"></div>
            <div class="hud-corner bl" aria-hidden="true"></div>
            <div class="hud-corner br" aria-hidden="true"></div>
            <div class="countdown-meta">
              <div class="premiere-controls">
                <select id="ch-preset-select" class="hud-select" aria-label="Target Date"></select>
                <input type="datetime-local" id="ch-custom-dt" class="hud-datetime hidden" aria-label="Custom date and time" />
                <select id="ch-tz-select" class="hud-select" aria-label="Display Timezone">
                  <option value="local">TZ: LOCAL</option>
                  <option value="America/New_York">TZ: ET</option>
                  <option value="America/Los_Angeles">TZ: PT</option>
                  <option value="UTC">TZ: UTC</option>
                </select>
                <button class="util-btn cal-btn" id="ch-btn-cal" title="Download .ics calendar reminder">+ CALENDAR</button>
              </div>
              <div class="countdown-meta-right">
                <button class="util-btn" id="ch-btn-compact" aria-pressed="false" title="Toggle Compact Countdown Mode">COMPACT HUD</button>
                <span class="meta-tag emerald" id="ch-phase-tag"></span>
              </div>
            </div>
            <div class="tz-readout" id="ch-tz-readout"></div>
            <div class="archive-banner hidden" id="ch-archive-banner">
              <div class="archive-banner-left">
                <span class="archive-status-badge" id="ch-arch-status">SERIES COMPLETE</span>
                <span class="archive-span" id="ch-arch-span"></span>
              </div>
              <div class="archive-stats-row" id="ch-arch-stats"></div>
            </div>
            <div class="clock-grid" id="ch-clock-grid" role="timer" aria-live="off">
              <div class="time-unit"><div class="digit-card"><div class="digit-ring" aria-hidden="true"></div><span class="digit-value" id="cd-days">00</span></div><span class="unit-label">DAYS</span></div>
              <div class="time-sep" aria-hidden="true">:</div>
              <div class="time-unit"><div class="digit-card"><div class="digit-ring" aria-hidden="true"></div><span class="digit-value" id="cd-hours">00</span></div><span class="unit-label">HOURS</span></div>
              <div class="time-sep" aria-hidden="true">:</div>
              <div class="time-unit"><div class="digit-card"><div class="digit-ring" aria-hidden="true"></div><span class="digit-value" id="cd-minutes">00</span></div><span class="unit-label">MINUTES</span></div>
              <div class="time-sep" aria-hidden="true">:</div>
              <div class="time-unit"><div class="digit-card"><div class="digit-ring" aria-hidden="true"></div><span class="digit-value" id="cd-seconds">00</span></div><span class="unit-label">SECONDS</span></div>
            </div>
            <div class="incursion-meter">
              <div class="meter-header"><span id="ch-meter-label">PROGRESSION</span><span class="mono-label" id="ch-meter-pct">0.00%</span></div>
              <div class="meter-track"><div class="meter-fill" id="ch-meter-fill"></div></div>
            </div>
            <div class="secondary-clocks" id="ch-secondary-clocks"></div>
          </div>
        </section>

        <section class="carousel-section" aria-label="Dossiers">
          <div class="carousel-toolbar">
            <div class="filter-pills" id="ch-filter-pills" role="group" aria-label="Dossier categories"></div>
            <div class="toolbar-right">
              <input type="search" id="ch-search" class="search-input" placeholder="${cfg.searchPlaceholder || "Search... ( / )"}" aria-label="Search" />
              <select id="ch-sector-select" class="hud-select compact" aria-label="Filter by zone"></select>
              ${gateHtml}
              <div class="view-toggle" role="group" aria-label="View mode">
                <button class="util-btn" id="ch-view-timeline">TIMELINE</button>
                <button class="util-btn" id="ch-view-board">BOARD</button>
                <button class="util-btn hidden" id="ch-view-episodes">EPISODES</button>
              </div>
              <button class="util-btn" id="ch-btn-pinned" aria-pressed="false" title="Toggle pinned entries (Board: Shift+P)">&#9733; PINNED <span class="count-badge" id="ch-pinned-count">0</span></button>
              <button class="util-btn" id="ch-btn-autoplay" aria-pressed="false">AUTO-PLAY</button>
            </div>
          </div>
          <div id="ch-record-layout"></div>
          <div class="sub-toolbar">
            <div class="nav-hints">
              <span class="hint-chip"><kbd>&larr;</kbd> <kbd>&rarr;</kbd> Navigate</span>
              <span class="hint-chip"><kbd>Enter</kbd> or click active card for details</span>
              <span class="hint-chip"><kbd>/</kbd> Search</span>
              <button class="util-btn shortcut-btn" id="ch-btn-shortcuts" aria-haspopup="dialog" aria-keyshortcuts="?" title="Keyboard shortcuts (?)">? SHORTCUTS</button>
              <button class="util-btn shortcut-btn" id="ch-btn-quiz" title="Spoiler-Safe Lore Quiz">QUIZ</button>
            </div>
            <div class="active-counter mono-label" id="ch-counter">01 / 01</div>
          </div>
          <div class="empty-state hidden" id="ch-empty"><p>${cfg.emptyMessage || "NO MATCHING ENTRIES"}</p><button class="util-btn" id="ch-reset">RESET FILTERS</button></div>
          <div class="carousel-stage" id="ch-stage" tabindex="0">
            <button class="nav-arrow prev" id="ch-prev" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg></button>
            <div class="carousel-viewport" id="ch-viewport"><div class="carousel-track" id="ch-track"></div></div>
            <button class="nav-arrow next" id="ch-next" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg></button>
          </div>
          <div class="carousel-footer" id="ch-footer"><div class="dots-container" id="ch-dots" role="tablist"></div></div>
          <div class="timeline-view hidden" id="ch-timeline"><div class="timeline-spine" aria-hidden="true"></div><div class="timeline-list" id="ch-timeline-list"></div></div>
          <div class="board-view hidden" id="ch-board" aria-label="Conspiracy Board">
            <div class="board-toolbar">
              <div class="board-toolbar-hint"><span id="ch-board-heading" class="mono-label">Conspiracy Board</span><span class="board-gesture-hint">Drag to pan · Scroll to zoom · Double-click to open</span></div>
              <div class="board-toolbar-actions">
                <div class="board-zoom-controls" role="group" aria-label="Board zoom controls">
                  <button class="util-btn board-zoom-btn" id="ch-board-zoom-out" title="Zoom Out (-)" aria-label="Zoom Out">&minus;</button>
                  <span class="board-zoom-readout mono-label" id="ch-board-zoom-pct">100%</span>
                  <button class="util-btn board-zoom-btn" id="ch-board-zoom-in" title="Zoom In (+)" aria-label="Zoom In">+</button>
                  <button class="util-btn board-zoom-reset" id="ch-board-zoom-reset" title="Fit visible cards (0)" aria-keyshortcuts="0">${boardIcons.fit} Fit all</button>
                </div>
                <button class="util-btn hidden" type="button" id="ch-board-watch-mode" aria-pressed="false">Watch Order</button>
                <button class="util-btn" type="button" id="ch-board-neighbors" aria-keyshortcuts="C" aria-pressed="false"><span class="board-action-icon">${boardJumpIcon}</span><span id="ch-board-connections-label">Connections</span><kbd aria-hidden="true">C</kbd></button>
                <button class="util-btn" type="button" id="ch-board-expand" aria-keyshortcuts="E" disabled>${boardIcons.fork}<span id="ch-board-expand-label">Expand</span><kbd aria-hidden="true">E</kbd></button>
                <button class="util-btn" type="button" id="ch-board-isolate" aria-keyshortcuts="H" aria-pressed="false"><span class="board-action-icon">${boardIcons.hide}</span><span id="ch-board-hide-label">Isolate</span><kbd aria-hidden="true">H</kbd></button>
                <button class="util-btn board-fs-btn" id="ch-board-fs" aria-pressed="false" aria-keyshortcuts="M" title="Enter fullscreen (M)">${boardIcons.maximize} Fullscreen</button>
                <button type="button" class="util-btn" id="ch-board-help" aria-label="Keyboard shortcuts" title="Keyboard shortcuts (?)" aria-keyshortcuts="?" aria-haspopup="dialog">${boardIcons.keyboard}</button>
              </div>
            </div>
            <div class="board-layout-bar" id="ch-board-layout-bar" role="group" aria-label="Board layout">
              <span class="mono-label board-layout-label">LAYOUT:</span>
              <button type="button" class="util-btn board-layout-pill active" data-layout="network">NETWORK</button>
              <button type="button" class="util-btn board-layout-pill" data-layout="timeline">TIMELINE</button>
              <button type="button" class="util-btn board-layout-pill" data-layout="columns">COLUMNS</button>
              <button type="button" class="util-btn board-layout-pill" data-layout="ring">RING</button>
              <button type="button" class="util-btn board-reset-pos-btn hidden" id="ch-board-reset-pos" title="Reset custom dragged node positions for this layout">RESET LAYOUT</button>
            </div>
            <div class="board-filters" role="group" aria-label="Dossier filters">
              <div class="board-filter-row">
                <div class="filter-pills" id="ch-board-filter-pills" role="group" aria-label="Dossier categories"></div>
                <button class="util-btn" type="button" id="ch-board-pinned" aria-keyshortcuts="Shift+P" aria-pressed="false" title="Toggle pinned entries (Board: Shift+P)">&#9733; PINNED <span class="count-badge" id="ch-board-pinned-count">0</span></button>
                <span class="mono-label board-filter-count" id="ch-board-filter-count" role="status"></span>
              </div>
              <div class="board-filter-context hidden" id="ch-board-filter-context">
                <button class="util-btn hidden" type="button" id="ch-board-clear-search"></button>
                <button class="util-btn hidden" type="button" id="ch-board-clear-sector"></button>
                <button class="util-btn hidden" type="button" id="ch-board-clear-signal"></button>
              </div>
            </div>
            <div class="board-branch-bar hidden" id="ch-board-branch-bar" role="group" aria-label="Continuity branches"></div>
            <div class="board-watch-panel hidden" id="ch-board-watch-panel" aria-label="Watch Order Board"></div>
            <nav class="board-history" id="ch-board-history" aria-label="Board history">
              <button type="button" class="util-btn" id="ch-board-undo" aria-label="Undo" aria-keyshortcuts="Control+Z Meta+Z" disabled>↶</button>
              <button type="button" class="util-btn" id="ch-board-redo" aria-label="Redo" aria-keyshortcuts="Control+Shift+Z Control+Y Meta+Shift+Z" disabled>↷</button>
              <span class="board-history-divider" aria-hidden="true"></span>
              <button type="button" class="util-btn" id="ch-board-back" title="Previous board view (↑)" aria-label="Previous board view" aria-keyshortcuts="ArrowUp">←</button>
              <button type="button" class="util-btn" id="ch-board-forward" title="Next board view (↓)" aria-label="Next board view" aria-keyshortcuts="ArrowDown">→</button>
              <button type="button" class="util-btn hidden" id="ch-board-origin"></button>
              <div class="board-trail" id="ch-board-trail" aria-live="polite"></div>
              <button type="button" class="util-btn" id="ch-board-home" title="Return to the full board (Home)" aria-keyshortcuts="Home">Reset view</button>
            </nav>
            <div class="board-canvas" id="ch-board-canvas">
              <div class="board-empty hidden" id="ch-board-empty">
                <p id="ch-board-empty-message"></p>
                <button class="util-btn hidden" type="button" id="ch-board-show-pins">SHOW ALL PINS</button>
              </div>
              <div class="board-surface" id="ch-board-surface">
                <svg class="board-strings" id="ch-board-strings" aria-hidden="true"></svg>
                <div class="board-nodes" id="ch-board-nodes"></div>
              </div>
            </div>
          </div>
          <div class="episodes-view hidden" id="ch-episodes" aria-label="Seasons and Episodes Guide"></div>
        </section>
        ${buildFooter(cfg)}
      </div>

      ${
        showHubBar
          ? `<div class="modal-backdrop hidden" id="ch-picker-modal" role="dialog" aria-modal="true" aria-label="Browse and search shows and films">
              <div class="modal-card picker-modal-card streaming-picker-card">
                <button class="modal-close" id="ch-picker-close" aria-label="Close">&times;</button>
                <div class="picker-header">
                  <div class="picker-title-group">
                    <span class="card-type-pill">${cfg.directoryPill || "DIRECTORY"}</span>
                    <h2 class="modal-title">${cfg.directoryTitle || "SELECT ARCHIVE"}</h2>
                  </div>
                  <div class="picker-filters">
                    <input type="search" id="ch-picker-search" class="search-input" placeholder="Search shows, films, genres..." />
                    ${mediumHtml}
                    <div class="view-toggle" id="ch-status-group" role="group" aria-label="Filter by status">
                      <button class="util-btn active" data-status="all">ALL</button>
                      <button class="util-btn" data-status="countdown">COUNTDOWNS</button>
                      <button class="util-btn" data-status="archive">ARCHIVES</button>
                    </div>
                    <div class="view-toggle" id="ch-picker-sort-group" role="group" aria-label="Sort order">
                      <button class="util-btn active" data-sort="asc">A &#8594; Z</button>
                      <button class="util-btn" data-sort="desc">Z &#8594; A</button>
                    </div>
                  </div>
                </div>
                <div class="picker-spotlight hidden" id="ch-picker-spotlight"></div>
                <div class="picker-body" id="ch-picker-body"></div>
              </div>
            </div>`
          : ""
      }

      <div class="modal-backdrop hidden theater-backdrop" id="ch-theater-modal" role="dialog" aria-modal="true" aria-label="Trailer Theater">
        <div class="modal-card theater-modal-card">
          <button class="modal-close" id="ch-theater-close" aria-label="Close trailer">&times;</button>
          <div class="theater-header">
            <span class="card-type-pill">TRAILER // YOUTUBE</span>
            <h2 class="modal-title" id="ch-theater-title"></h2>
          </div>
          <div class="theater-frame-wrap">
            <iframe id="ch-theater-iframe" title="YouTube Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </div>
          <div class="theater-footer">
            <span class="mono-label theater-hint">Playback blocked or unavailable in embed?</span>
            <a class="util-btn theater-fallback-btn" id="ch-theater-fallback" href="#" target="_blank" rel="noopener noreferrer">OPEN ON YOUTUBE &#8599;</a>
          </div>
        </div>
      </div>

      <div class="modal-backdrop hidden" id="ch-about-modal" role="dialog" aria-modal="true" aria-label="About this archive">
        <div class="modal-card about-modal-card">
          <button class="modal-close" id="ch-about-close" aria-label="Close">&times;</button>
          <div class="about-modal-body" id="ch-about-modal-body"></div>
        </div>
      </div>

      <div class="modal-backdrop hidden credits-backdrop" id="ch-credits-modal" role="dialog" aria-modal="true" aria-label="Cast and Crew">
        <div class="modal-card credits-modal-card">
          <button class="modal-close" id="ch-credits-close" aria-label="Close">&times;</button>
          <div class="credits-header">
            <span class="card-type-pill" id="ch-credits-pill">CAST &amp; CREW</span>
            <h2 class="modal-title" id="ch-credits-title"></h2>
          </div>
          <div class="credits-tools">
            <input type="search" id="ch-credit-search" placeholder="Find a person or character" aria-label="Find a person or character">
            <select id="ch-credit-section" aria-label="Filter by credit"></select>
          </div>
          <div class="credits-body" id="ch-credits-body"></div>
        </div>
      </div>

      <div class="modal-backdrop hidden person-backdrop" id="ch-person-modal" role="dialog" aria-modal="true" aria-label="Person Profile">
        <div class="modal-card person-modal-card">
          <button class="modal-close" id="ch-person-close" aria-label="Close">&times;</button>
          <div class="person-modal-body" id="ch-person-body"></div>
        </div>
      </div>

      <div class="modal-backdrop hidden watchlist-backdrop" id="ch-watchlist-modal" role="dialog" aria-modal="true" aria-label="Manage Watchlists">
        <div class="modal-card watchlist-modal-card">
          <button class="modal-close" id="ch-watchlist-close" aria-label="Close">&times;</button>
          <div class="watchlist-modal-head">
            <span class="card-type-pill">CUSTOM WATCHLISTS</span>
            <h2 class="modal-title" id="ch-watchlist-modal-title">MANAGE WATCHLISTS</h2>
          </div>
          <div class="watchlist-modal-list" id="ch-watchlist-modal-list"></div>
          <div class="watchlist-modal-create">
            <input type="text" id="ch-wl-modal-input" class="search-input" placeholder="New watchlist name..." maxlength="48" />
            <button type="button" class="util-btn" id="ch-wl-modal-create">+ CREATE</button>
          </div>
        </div>
      </div>

      <div class="modal-backdrop hidden" id="ch-modal" role="dialog" aria-modal="true" aria-labelledby="ch-m-title">
        <div class="modal-stage-wrap" id="ch-modal-stage">
          <div class="modal-flip-scene" id="ch-modal-flip-scene">
            <div class="modal-flip-inner" id="ch-modal-flip-inner">
              <div class="modal-card modal-card-front">
                <button class="modal-close" id="ch-modal-close" aria-label="Close">&times;</button>
                <div class="modal-hero">
                  <div class="card-fallback-art" aria-hidden="true"><div class="fallback-emblem" id="ch-m-emblem"></div></div>
                  <img class="modal-img" id="ch-m-img" alt="" />
                  <div class="card-media-scrim" aria-hidden="true"></div>
                  <div class="modal-hero-meta"><span class="card-type-pill" id="ch-m-cat"></span><span class="meta-badge" id="ch-m-date"></span></div>
                  <button type="button" class="modal-flip-corner-btn hidden" id="ch-m-flip-btn" title="Reveal Cast / Flip Card (R)" aria-label="Reveal Cast">&#8635;</button>
                </div>
                <div class="modal-content">
                  <div class="modal-title-row">
                    <div><h2 class="modal-title" id="ch-m-title"></h2><p class="modal-subtitle" id="ch-m-sub"></p></div>
                    <div class="variant-toggle hidden" id="ch-m-variants" role="group" aria-label="Era variant"></div>
                    <div class="card-badges"><span class="meta-badge inst-medium-badge hidden" id="ch-m-medium"></span><span class="meta-badge" id="ch-m-sector"></span><span class="meta-badge" id="ch-m-status"></span></div>
                  </div>
                  <p class="modal-briefing" id="ch-m-brief"></p>
                  <div class="modal-grid">
                    <div class="modal-panel"><span class="intel-label" id="ch-m-ilabel"></span><span class="intel-value" id="ch-m-ival"></span></div>
                    <div class="modal-panel"><span class="intel-label">${cfg.modalAppearancesLabel || "KEY REFERENCES"}</span><div class="chip-row" id="ch-m-chips"></div></div>
                  </div>
                  <div class="modal-connections-wrap"><span class="intel-label">${cfg.modalConnectionsLabel || "CONNECTED ENTRIES"}</span><div class="chip-row" id="ch-m-conns"></div></div>
                  <details class="field-notes-wrap" id="ch-m-notes-wrap">
                    <summary class="field-notes-toggle"><span>FIELD NOTES</span><span class="mono-label" id="ch-m-notes-status"></span></summary>
                    <div class="field-notes-body">
                      <textarea id="ch-m-notes" class="field-notes-input" rows="3" placeholder="Record local field observations for this dossier..."></textarea>
                      <div class="field-notes-actions">
                        <button type="button" class="util-btn" id="ch-m-notes-export">EXPORT NOTES</button>
                      </div>
                    </div>
                  </details>
                  <div class="modal-actions-bar">
                    <div class="modal-nav-group">
                      <button class="util-btn" id="ch-m-prev">&larr; PREV</button>
                      <button class="util-btn" id="ch-m-next">NEXT &rarr;</button>
                    </div>
                    <div class="modal-nav-group">
                      <button type="button" class="util-btn inst-modal-open-archive hidden" id="ch-m-open-archive">OPEN ARCHIVE &rarr;</button>
                      <button class="util-btn hidden" id="ch-m-lens" aria-pressed="false">&#9678; LENS (0)</button>
                      <button class="util-btn" id="ch-m-compare">COMPARE</button>
                      <button class="util-btn" id="ch-m-pin" aria-keyshortcuts="P" aria-pressed="false">&#9733; PIN</button>
                      <button type="button" class="util-btn board-jump hidden" id="ch-m-board" aria-label="Show on Board" aria-keyshortcuts="B Shift+B" title="${boardJumpTitle}">${boardJumpIcon}</button>
                      <button class="util-btn" id="ch-m-share">COPY SHARE LINK</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="modal-card modal-card-back is-portrait-modal" id="ch-modal-back" aria-hidden="true" inert>
                <div class="modal-hero modal-cast-hero">
                  <div id="ch-m-cast-portrait" class="modal-cast-portrait"></div>
                  <div class="card-media-scrim" aria-hidden="true"></div>
                  <div class="modal-hero-meta"><span class="card-type-pill">CAST</span></div>
                  <button type="button" class="modal-close modal-back-close" id="ch-modal-back-close" aria-label="Close">&times;</button>
                  <button type="button" class="modal-flip-corner-btn" id="ch-m-unflip-btn" title="Back to Character (R)" aria-label="Back to Character" aria-keyshortcuts="R">&#8635;</button>
                </div>
                <div class="modal-content">
                  <div class="variant-toggle hidden" id="ch-m-cast-variants" role="group" aria-label="Era variant"></div>
                  <div class="modal-flip-actor-tabs hidden" id="ch-m-flip-tabs" role="group" aria-label="Cast portrayals"></div>
                  <div class="modal-back-body" id="ch-m-back-body"></div>
                </div>
              </div>
            </div>
          </div>
          <aside class="lens-panel hidden" id="ch-lens-panel" aria-label="In-Universe Lens"></aside>
        </div>
      </div>

      <div class="modal-backdrop hidden" id="ch-cmd-modal" role="dialog" aria-modal="true" aria-label="Command Palette">
        <div class="modal-card cmd-modal-card">
          <div class="cmd-input-row">
            <span class="mono-label cmd-prompt">&gt;_</span>
            <input type="search" id="ch-cmd-input" class="cmd-input" placeholder="Search shows, dossiers, themes, trailers..." autocomplete="off" />
            <button class="util-btn" id="ch-cmd-close" aria-label="Close">ESC</button>
          </div>
          <div class="cmd-results" id="ch-cmd-results" role="listbox"></div>
        </div>
      </div>

      <div class="modal-backdrop hidden" id="ch-compare-modal" role="dialog" aria-modal="true" aria-label="Side-by-Side Dossier Comparison">
        <div class="modal-card compare-modal-card">
          <button class="modal-close" id="ch-compare-close" aria-label="Close">&times;</button>
          <div class="compare-header">
            <div>
              <span class="card-type-pill">SIDE-BY-SIDE ANALYSIS</span>
              <h2 class="modal-title">DOSSIER COMPARE</h2>
            </div>
            <div class="compare-select-wrap">
              <label class="mono-label" for="ch-compare-select">COMPARE WITH:</label>
              <select id="ch-compare-select" class="hud-select"></select>
            </div>
          </div>
          <div class="compare-grid" id="ch-compare-grid"></div>
        </div>
      </div>

      <div class="modal-backdrop hidden" id="ch-quiz-modal" role="dialog" aria-modal="true" aria-label="Spoiler-Safe Lore Quiz">
        <div class="modal-card quiz-modal-card">
          <button class="modal-close" id="ch-quiz-close" aria-label="Close">&times;</button>
          <div class="quiz-header">
            <span class="card-type-pill">SPOILER-SAFE ASSESSMENT</span>
            <h2 class="modal-title">LORE QUIZ</h2>
          </div>
          <div class="quiz-body" id="ch-quiz-body"></div>
        </div>
      </div>

      <dialog id="ch-shortcuts-modal" aria-labelledby="ch-shortcuts-title">
        <header class="shortcut-header">
          <h2 id="ch-shortcuts-title">Keyboard shortcuts</h2>
          <input type="search" id="ch-shortcuts-filter" placeholder="Find an action or key" aria-label="Filter keyboard shortcuts" autocomplete="off" />
          <button type="button" class="modal-close" id="ch-shortcuts-close" aria-label="Close shortcuts" autofocus>&times;</button>
        </header>
        <div class="shortcuts-list" id="ch-shortcuts-list" tabindex="0" aria-label="Shortcut groups" role="region"></div>
        <p class="shortcut-empty" role="status" hidden>No matching shortcuts. Try another key or action.</p>
      </dialog>
      <dialog class="spoiler-ask" id="ch-spoiler-ask" aria-labelledby="ch-spoiler-ask-title" aria-describedby="ch-spoiler-ask-text">
        <form method="dialog">
          <h2 id="ch-spoiler-ask-title"></h2>
          <p id="ch-spoiler-ask-text"></p>
          <select class="util-btn" id="ch-spoiler-ask-level" aria-labelledby="ch-spoiler-ask-title"></select>
          <div class="spoiler-ask-actions">
            <button class="util-btn" value="apply">CONTINUE</button>
            <button class="util-btn" value="">KEEP IT HIDDEN</button>
          </div>
        </form>
      </dialog>
      <div class="hud-toast" id="ch-toast" role="status" aria-live="polite"></div>
      ${typeof cfg.dataSource?.fetchShow === "function" ? `
        <div id="ch-archive-announcement" class="sr-only" role="status"></div>
        <div id="ch-archive-status" class="archive-status" hidden>
          <span id="ch-archive-status-text" aria-hidden="true"></span>
          <button id="ch-archive-retry" class="util-btn" type="button" hidden>Try again</button>
        </div>` : ""}
      <button type="button" class="back-to-top-btn" id="ch-back-to-top" aria-label="Back to top">&#8593; TOP</button>
    `;
  }

  // The default date while it is ahead, then the next one still to come, then the latest one that passed.
  function currentPreset(item, now = Date.now()) {
    const presets = item?.presets || {};
    const time = key => new Date(presets[key].iso).getTime();
    const keys = Object.keys(presets).sort((a, b) => time(a) - time(b));
    if (presets[item?.defaultPreset] && time(item.defaultPreset) > now) return item.defaultPreset;
    return keys.find(key => time(key) > now) || keys.at(-1);
  }

  function resolveLayout(item, raw, variant, view) {
    const defaults = item?.appearance;
    const local = raw?.presentation;
    return { ...defaults?.[view], ...defaults?.types?.[raw?.type]?.[view],
      ...local?.[view], ...local?.variants?.[variant]?.[view] };
  }

  function frameImage(image, layout, fallback) {
    if (!image) return;
    image.style.objectPosition = layout.x != null || layout.y != null
      ? (layout.x ?? 50) + "% " + (layout.y ?? 50) + "%" : fallback || "";
    image.style.objectFit = layout.fit || "";
    image.style.scale = layout.zoom ? String(layout.zoom / 100) : "";
    image.style.transformOrigin = layout.zoom ? image.style.objectPosition : "";
  }

  function init(cfg) {
    const localStorage = cfg.preview ? { getItem: () => null, setItem() {}, removeItem() {} } : window.localStorage;
    const root = document.getElementById(cfg.rootId || "clock-hub-root");
    if (!root) return;
    if (cfg.cardOpenHint) {
      document.documentElement.style.setProperty("--card-open-hint", `"${cfg.cardOpenHint}"`);
    }
    buildShell(root, cfg);

    let sfxEnabled = false;
    let audioCtx = null;
    function playTone(freq = 480, duration = 0.045, type = "sine", gainVal = 0.03) {
      if (!sfxEnabled) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(); osc.stop(audioCtx.currentTime + duration);
      } catch {}
    }

    const prefix = cfg.storagePrefix || "clockhub";
    const library = cfg.libraryStorage || {
      getItem: key => localStorage.getItem(key),
      setItem: (key, value) => localStorage.setItem(key, value),
    };
    const $ = (id) => document.getElementById(id);
    const canFetchShow = typeof cfg.dataSource?.fetchShow === "function";
    const loadedItems = cfg.items || {};
    const indexedItems = cfg.itemIndex || {};
    const pendingItems = new Map();
    let archiveRequest = 0;
    let archivePending = false;
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // One preference per collection, with independent sizes for each presentation.
    const layouts = ["grid", "list", "carousel"];
    const preferences = new Map();
    function preference(section) {
      if (!preferences.has(section)) {
        let data;
        try {
          data = JSON.parse(localStorage.getItem(prefix + ":layout:" + section));
          if (!data && section === "seasons") {
            data = { mode: localStorage.getItem(prefix + "_season_layout")?.toLowerCase() };
          }
        } catch {}
        const state = { mode: layouts.includes(data?.mode) ? data.mode : "grid" };
        for (const mode of layouts) {
          const size = data?.[mode];
          state[mode] = Number.isInteger(size) && size >= 0 && size <= 100 ? size : 45;
        }
        preferences.set(section, state);
      }
      return preferences.get(section);
    }

    function sizeCollection(root, state) {
      const size = state[state.mode];
      root.dataset.layout = state.mode;
      root.style.setProperty("--tile-width", (136 + size * 2.4) + "px");
      root.style.setProperty("--row-height", (56 + size * .92) + "px");
      root.style.setProperty("--slide-width", (48 + size * .43) + "%");
      root.style.setProperty("--card-width", (272 + size * 2.4) + "px");
    }

    function layoutBar(section, root, onChange) {
      const state = preference(section);
      const bar = document.createElement("div");
      bar.className = "layout-bar";
      bar.dataset.section = section;
      const icons = [
        "M2 2h8v8H2z M14 2h8v8h-8z M2 14h8v8H2z M14 14h8v8h-8z",
        "M2 5h2m3 0h15M2 12h2m3 0h15M2 19h2m3 0h15",
        "M6 4h12v16H6z M3 6H1v12h2 M21 6h2v12h-2"
      ];
      bar.innerHTML = `<div role="group" aria-label="${section} layout">${layouts.map((mode,i) =>
        `<button type="button" data-mode="${mode}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[i]}"/></svg>${mode}</button>`).join("")}</div>
        <div class="layout-size"><button type="button" aria-label="Decrease size">−</button>
        <input type="range" min="0" max="100" title="Double-click to reset size">
        <button type="button" aria-label="Increase size">+</button></div>`;
      const range = bar.querySelector("input");
      const modes = bar.querySelectorAll("[data-mode]");
      function sync() {
        const changed = root.dataset.layout && root.dataset.layout !== state.mode;
        sizeCollection(root, state);
        if (changed) {
          root.querySelectorAll(".layout-lane").forEach(lane => lane.dispatchEvent(new Event("layout-changed")));
          if (!reducedMotion) root.animate([{ opacity: .7 }, { opacity: 1 }], { duration: 160 });
        }
        modes.forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.mode === state.mode)));
        range.value = state[state.mode];
        range.setAttribute("aria-label", section + " " + state.mode + " size");
      }
      bar.addEventListener("layout-sync", sync);
      function change(mode, size) {
        state.mode = mode;
        if (size != null) state[mode] = Math.max(0, Math.min(100, size));
        try { localStorage.setItem(prefix + ":layout:" + section, JSON.stringify(state)); } catch {}
        document.querySelectorAll(`.layout-bar[data-section="${section}"]`).forEach(el => el.dispatchEvent(new Event("layout-sync")));
        onChange?.(mode);
      }
      modes.forEach(btn => btn.onclick = () => change(btn.dataset.mode));
      range.oninput = () => change(state.mode, range.valueAsNumber);
      range.ondblclick = () => change(state.mode, 45);
      range.previousElementSibling.onclick = () => change(state.mode, range.valueAsNumber - 10);
      range.nextElementSibling.onclick = () => change(state.mode, range.valueAsNumber + 10);
      sync();
      return bar;
    }

    function bindGridZoom(target, root, bar) {
      target.addEventListener("wheel", event => {
        if (root.dataset.layout !== "grid" || !event.ctrlKey || !event.deltaY) return;
        event.preventDefault();
        const range = bar.querySelector("input");
        range.value = range.valueAsNumber - Math.sign(event.deltaY) * 5;
        range.dispatchEvent(new Event("input"));
      }, { passive: false });
    }

    // Native scroll snap keeps touch, keyboard and lazy image loading in the browser.
    function mountCollections(root, section, selector) {
      const lanes = root.querySelectorAll(selector);
      if (!lanes.length) return;
      const bar = layoutBar(section, root);
      root.prepend(bar);
      lanes.forEach(lane => {
        if (!lane.children.length) return;
        const frame = document.createElement("div");
        frame.className = "layout-frame";
        lane.before(frame);
        frame.append(lane);
        lane.classList.add("layout-lane");
        bindGridZoom(lane, root, bar);
        if (lane.children.length < 2) return;
        const nav = document.createElement("div");
        nav.className = "layout-nav";
        nav.innerHTML = '<button type="button" aria-label="Previous slide">‹</button><span></span><button type="button" aria-label="Next slide">›</button>';
        frame.append(nav);
        let slides = Array.from(lane.children);
        let count = slides.length;
        let index = 0;
        function update(next) {
          if (!count) return;
          index = (next + count) % count;
          nav.children[1].textContent = (index + 1) + " / " + count;
        }
        function move(step) {
          if (count < 2) return;
          update(index + step);
          const stride = slides[1].offsetLeft - slides[0].offsetLeft;
          lane.scrollTo({ left: index * stride, behavior: reducedMotion ? "instant" : "smooth" });
        }
        update(0);
        lane.addEventListener("focusin", event => {
          if (root.dataset.layout === "carousel") return;
          const focused = slides.findIndex(slide => slide.contains(event.target));
          if (focused >= 0) update(focused);
        });
        lane.addEventListener("layout-changed", () => {
          if (root.dataset.layout === "carousel" && count > 1) {
            lane.scrollLeft = index * (slides[1].offsetLeft - slides[0].offsetLeft);
          }
        });
        lane.addEventListener("slides-filtered", () => {
          slides = Array.from(lane.children).filter(el => !el.classList.contains("hidden"));
          count = slides.length;
          nav.classList.toggle("hidden", count < 2);
          lane.scrollLeft = 0;
          update(0);
        });
        nav.firstElementChild.onclick = () => move(-1);
        nav.lastElementChild.onclick = () => move(1);
        lane.addEventListener("scroll", () => {
          if (count < 2 || root.dataset.layout !== "carousel") return;
          const stride = slides[1].offsetLeft - slides[0].offsetLeft;
          if (stride > 0) update(Math.round(lane.scrollLeft / stride));
        });
        frame.addEventListener("keydown", e => {
          if (root.dataset.layout !== "carousel" || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
          e.preventDefault();
          e.stopPropagation();
          move(e.key === "ArrowLeft" ? -1 : 1);
          if (lane.contains(e.target)) {
            const slide = slides[index];
            const target = slide.matches("button,[tabindex]") ? slide : slide.querySelector("[tabindex],button");
            target?.focus({ preventScroll: true });
          }
        });
      });
    }

    let toastTimer = null;

    function showToast(msg) {
      const el = $("ch-toast");
      if (!el) return;
      el.textContent = msg;
      el.classList.add("visible");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove("visible"), 2400);
    }

    $("ch-btn-sfx").addEventListener("click", (e) => {
      sfxEnabled = !sfxEnabled;
      e.currentTarget.setAttribute("aria-pressed", String(sfxEnabled));
      e.currentTarget.textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF";
      if (sfxEnabled) playTone(620, 0.06, "triangle", 0.04);
    });

    let activeItem = null;
    let targetTime = Date.now();
    let epochTime = Date.now();
    let currentCategory = "all";
    let currentSector = "all";
    let gateValue = cfg.gateDefault || (cfg.gateMode === "signal" ? 1 : 99);
    let manualSpoilerValue = cfg.gateOptions?.length && cfg.gateOptions.every((option) => Number(option.value) <= gateValue)
      ? Infinity
      : gateValue;
    const spoilerKey = id => `${prefix}_spoiler${id ? "_" + id : ""}`;
    function savedSpoilerLevel(id) {
      try {
        const value = localStorage.getItem(spoilerKey(id));
        return value === "all" ? Infinity : Number(value) > 0 ? Number(value) : null;
      } catch { return null; }
    }
    // The choice made for this title, else the last one made anywhere, else the configured default.
    function manualSpoilerLevel(id) {
      return savedSpoilerLevel(id) ?? savedSpoilerLevel() ?? manualSpoilerValue;
    }
    function rememberSpoilerLevel(value) {
      manualSpoilerValue = value;
      try {
        const saved = value === Infinity ? "all" : String(value);
        if (activeItem) localStorage.setItem(spoilerKey(activeItem.id), saved);
        localStorage.setItem(spoilerKey(), saved);
      } catch {
        // The choice still applies for this visit when storage is unavailable.
      }
    }
    let searchQuery = "";
    let viewMode = cfg.preview ? "carousel" : preference("records").mode;
    let filteredEntries = [];
    let activeIndex = 0;
    let autoplayTimer = null;
    let stageHovered = false;
    let pinnedOnly = false;
    let modalEntry = null;
    let filmModalState = null;
    let modalCastMatches = [];
    let activeFlipCastIdx = 0;
    let boardFullscreen = false;
    let boardWatchMode = false;
    let boardNeighbors = null;
    const hiddenConnections = new Map();
    const boardUndo = [], boardRedo = [];
    let boardHistory = [{}];
    let boardStep = 0;
    let boardScope = "";
    let boardOrigin = null;
    let isolation = null;
    let markedCards = new Set();
    let boardWatchBranch = "";
    let boardWatchSelection = null;
    let boardWatchZoom = 1;
    let boardWatchPan = null;
    let boardWatchFocused = false;
    let hoveredBoardIdx = null;
    let drawerCloseTimer = null;
    const BOARD_MIN_SCALE = 0.35;
    const BOARD_MAX_SCALE = 2.4;
    let boardScale = 1;
    let boardPanX = 0;
    let boardPanY = 0;
    let boardPosMap = {};
    let focusedBoardNodeId = null;
    let activeBoardBranch = null;
    let boardLayout = "network";
    let lensLayout = (() => {
      try {
        const saved = localStorage.getItem(`${prefix}:lensLayout`);
        return ["compact", "list", "grid"].includes(saved) ? saved : "list";
      } catch {
        return "list";
      }
    })();
    const selectedVariants = {};
    const prevValues = { days: "", hours: "", minutes: "", seconds: "" };

    function getBoardPosKey(showId, layout) {
      return `${prefix}:boardpos:${showId}:${layout}`;
    }

    function loadBoardCustomPositions(showId, layout) {
      if (!showId) return {};
      try {
        const raw = localStorage.getItem(getBoardPosKey(showId, layout));
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === "object" ? parsed : {};
      } catch {
        return {};
      }
    }

    function saveBoardCustomPositions(showId, layout, map) {
      if (!showId) return;
      try {
        if (!map || !Object.keys(map).length) {
          localStorage.removeItem(getBoardPosKey(showId, layout));
        } else {
          localStorage.setItem(getBoardPosKey(showId, layout), JSON.stringify(map));
        }
      } catch {}
    }

    function syncBoardResetPosButton() {
      const btn = $("ch-board-reset-pos");
      if (!btn) return;
      const saved = activeItem ? loadBoardCustomPositions(activeItem.id, boardLayout) : {};
      btn.classList.toggle("hidden", Object.keys(saved).length === 0);
    }

    function hasCardIntel(entry) {
      return [entry.intelLabel, entry.intelValue].every(value =>
        typeof value === "string" && value.trim() && !/^(undefined|null|n\/?a|tbd|unknown|—)$/i.test(value.trim())
      );
    }

    function setDrawerIntel(label, value, enabled = true) {
      const heading = $("ch-m-ilabel");
      heading.parentElement.classList.toggle("hidden", !enabled);
      heading.textContent = enabled ? label : "";
      $("ch-m-ival").textContent = enabled ? value : "";
    }

    function connectionDetails(from, to) {
      const outward = (from.relationships || []).find(relation => relation.dossierId === to.id);
      const inward = (to.relationships || []).find(relation => relation.dossierId === from.id);
      return {
        label: outward?.label || inward?.label,
        minSeason: Math.max(outward?.minSeason || 1, inward?.minSeason || 1)
      };
    }

    function resolveEntry(d, level = gateValue, variants = selectedVariants) {
      if (!d || !d.variants || !d.variants.length) return d;
      const selection = d.variants.find((variant) => variant.id === variants?.[d.id]);
      const v = selection
        || d.variants.find((variant) => !isLocked({ ...d, ...variant }, level))
        || d.variants[0];
      return { ...d, ...v, id: d.id, _variantId: v.id };
    }

    function getPinnedSet() {
      if (!activeItem) return new Set();
      try {
        const raw = library.getItem(`${prefix}_pins_${activeItem.id}`);
        return new Set(raw ? JSON.parse(raw) : []);
      } catch { return new Set(); }
    }

    function savePinnedSet(set) {
      if (!activeItem) return;
      try { library.setItem(`${prefix}_pins_${activeItem.id}`, JSON.stringify(Array.from(set))); } catch {}
    }

    function updatePinnedCount() {
      const count = String(getPinnedSet().size);
      $("ch-pinned-count").textContent = count;
      $("ch-board-pinned-count").textContent = count;
    }

    function togglePin(entry) {
      const { id, title } = resolveEntry(entry);
      const focusedId = document.activeElement?.closest(".board-node")?.dataset.id;
      const focusedIndex = filteredEntries.findIndex((d) => d.id === focusedId);
      const set = getPinnedSet();
      const isPinned = !set.has(id);
      if (isPinned) set.add(id); else set.delete(id);
      savePinnedSet(set);
      updatePinnedCount();
      if (modalEntry && modalEntry.id === id) {
        const mp = $("ch-m-pin");
        mp.setAttribute("aria-pressed", String(isPinned));
        mp.textContent = isPinned ? "★ PINNED" : "★ PIN";
      }
      if (pinnedOnly) applyFilters(); else renderCurrentView();
      if (focusedIndex >= 0) restoreBoardPinFocus(focusedId, focusedIndex);
      showToast(`${isPinned ? "Pinned" : "Unpinned"} ${title}`);
      playTone(640, 0.04);
    }

    function applyCompactMode(on) {
      document.body.classList.toggle("is-compact-hud", on);
      const btn = $("ch-btn-compact");
      if (btn) btn.setAttribute("aria-pressed", String(on));
      try { localStorage.setItem(`${prefix}_compact`, on ? "1" : "0"); } catch {}
      if (viewMode === "carousel") setTimeout(() => centerActive(false), 60);
    }

    applyCompactMode(localStorage.getItem(`${prefix}_compact`) === "1");
    $("ch-btn-compact").addEventListener("click", () => {
      applyCompactMode(!document.body.classList.contains("is-compact-hud"));
      playTone(580, 0.04);
    });

    function togglePinnedFilter() {
      const focusedId = document.activeElement?.closest(".board-node")?.dataset.id;
      const focusedIndex = filteredEntries.findIndex((d) => d.id === focusedId);
      pinnedOnly = !pinnedOnly;
      applyFilters();
      if (focusedIndex >= 0) restoreBoardPinFocus(focusedId, focusedIndex);
      playTone(540, 0.04);
    }

    ["ch-btn-pinned", "ch-board-pinned"].forEach((id) => {
      $(id).addEventListener("click", togglePinnedFilter);
    });

    function pad2(n) { return String(n).padStart(2, "0"); }
    function esc(s) {
      return String(s == null ? "" : s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }
    function getEntries(item) { return (item && (item.dossiers || item.briefings)) || []; }
    function getSector(entry) { return entry.era || entry.universe || entry.sector || ""; }

    function getFilterSectors(entry) {
      const groups = Object.entries(activeItem?.dossierFilterGroups || {})
        .filter(([, ids]) => ids.includes(entry.id)).map(([label]) => label);
      return groups.length ? groups : [getSector(entry)].filter(Boolean);
    }
    function entryHasBranch(d, branchId) {
      if (!d || !branchId) return false;
      if (Array.isArray(d.branches)) return d.branches.includes(branchId);
      if (typeof d.branches === "string") return d.branches === branchId;
      if (Array.isArray(d.branch)) return d.branch.includes(branchId);
      if (typeof d.branch === "string") return d.branch === branchId;
      return false;
    }
    function getIcon(key) {
      const icons = (activeItem && activeItem.icons) || {};
      return icons[key] || icons[Object.keys(icons)[0]] || "";
    }
    function isLocked(entry, level = gateValue) {
      if (cfg.gateMode === "spoiler") return ((entry && entry.minSeason) || 1) > level;
      return false;
    }

    function getIndexedItem(id) {
      if (Object.hasOwn(loadedItems, id)) return loadedItems[id];
      if (Object.hasOwn(indexedItems, id)) return indexedItems[id];
      return null;
    }

    function getSearchEntries(item) {
      if (!canFetchShow || item.id === activeItem?.id) {
        return getEntries(item).map(entry => resolveEntry(entry)).filter(entry => !isLocked(entry));
      }
      const level = getCatalogSpoilerLevel(item.id);
      return getEntries(item).map(entry => resolveEntry(entry, level, null)).filter(entry => !isLocked(entry, level));
    }

    function formatLiveCountdown(iso) {
      const t = new Date(iso).getTime();
      if (!Number.isFinite(t)) return "UPCOMING";
      const diff = t - Date.now();
      if (diff <= 0) return "PREMIERED";
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff / 3600000) % 24);
      const m = Math.floor((diff / 60000) % 60);
      const s = Math.floor((diff / 1000) % 60);
      return `T-MINUS ${d}d ${pad2(h)}:${pad2(m)}:${pad2(s)}`;
    }

    // Watchlist helpers
    function getWatchlistSet() {
      try {
        const raw = library.getItem(`${prefix}_watchlist`);
        return new Set(raw ? JSON.parse(raw) : []);
      } catch { return new Set(); }
    }
    function saveWatchlistSet(set) {
      try { library.setItem(`${prefix}_watchlist`, JSON.stringify(Array.from(set))); } catch {}
    }
    function toggleWatchlist(showId) {
      const set = getWatchlistSet();
      if (set.has(showId)) set.delete(showId);
      else set.add(showId);
      saveWatchlistSet(set);
      renderDirectory();
      playTone(set.has(showId) ? 660 : 480, 0.045, "triangle", 0.03);
    }

    // Phase 7: Custom User Watchlists
    let activeCustomWatchlistId = null;
    let watchlistCreateOpen = false;
    let watchlistModalShowId = null;

    function getCustomWatchlists() {
      try {
        const raw = library.getItem(`${prefix}:watchlists`);
        const arr = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(arr)) return [];
        return arr
          .filter((w) => w && typeof w === "object" && w.id && w.name)
          .map((w) => ({
            id: String(w.id),
            name: String(w.name),
            items: Array.isArray(w.items) ? Array.from(new Set(w.items.map(String))) : [],
          }));
      } catch {
        return [];
      }
    }

    function saveCustomWatchlists(lists) {
      try {
        library.setItem(`${prefix}:watchlists`, JSON.stringify(lists));
      } catch {}
    }

    function isShowInAnyCustomWatchlist(showId) {
      if (!showId) return false;
      return getCustomWatchlists().some((w) => w.items.includes(showId));
    }

    function updateHeaderWatchlistBtn(showId) {
      const btn = $("ch-btn-watchlist");
      if (!btn) return;
      const inList = isShowInAnyCustomWatchlist(showId);
      btn.classList.toggle("is-in-list", inList);
      btn.textContent = inList ? "★ IN LIST" : "+ WATCHLIST";
    }

    function createCustomWatchlist(name, initialShowId = null) {
      const trimmed = String(name || "").trim();
      if (!trimmed) return null;
      const lists = getCustomWatchlists();
      const id = `wl_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const entry = {
        id,
        name: trimmed,
        items: initialShowId ? [initialShowId] : [],
      };
      lists.push(entry);
      saveCustomWatchlists(lists);
      return entry;
    }

    function deleteCustomWatchlist(watchlistId) {
      const lists = getCustomWatchlists().filter((w) => w.id !== watchlistId);
      saveCustomWatchlists(lists);
      if (activeCustomWatchlistId === watchlistId) activeCustomWatchlistId = null;
      if (activeItem) updateHeaderWatchlistBtn(activeItem.id);
      renderDirectory();
      playTone(460, 0.045, "triangle", 0.03);
    }

    function toggleShowInCustomWatchlist(watchlistId, showId) {
      const lists = getCustomWatchlists();
      const target = lists.find((w) => w.id === watchlistId);
      if (!target) return false;
      const idx = target.items.indexOf(showId);
      let added = false;
      if (idx === -1) {
        target.items.push(showId);
        added = true;
      } else {
        target.items.splice(idx, 1);
      }
      saveCustomWatchlists(lists);
      if (activeItem && activeItem.id === showId) updateHeaderWatchlistBtn(showId);
      renderDirectory();
      playTone(added ? 660 : 480, 0.045, "triangle", 0.03);
      return added;
    }

    function renderWatchlistModalList() {
      const listEl = $("ch-watchlist-modal-list");
      if (!listEl || !watchlistModalShowId) return;
      const lists = getCustomWatchlists();
      listEl.innerHTML = "";
      if (!lists.length) {
        const empty = document.createElement("p");
        empty.className = "mono-label watchlist-modal-empty";
        empty.textContent = "No custom watchlists yet. Create one below.";
        listEl.appendChild(empty);
        return;
      }
      lists.forEach((wl) => {
        const checked = wl.items.includes(watchlistModalShowId);
        const row = document.createElement("label");
        row.className = `watchlist-check-row${checked ? " is-checked" : ""}`;
        row.innerHTML = `
          <input type="checkbox" class="watchlist-check-input"${checked ? " checked" : ""} />
          <span class="watchlist-check-name">${esc(wl.name)}</span>
          <span class="mono-label watchlist-check-count">${wl.items.length}</span>
        `;
        const cb = row.querySelector("input");
        cb.addEventListener("change", () => {
          toggleShowInCustomWatchlist(wl.id, watchlistModalShowId);
          renderWatchlistModalList();
        });
        listEl.appendChild(row);
      });
    }

    function openWatchlistModal(showId) {
      const modal = $("ch-watchlist-modal");
      if (!modal || !showId) return;
      watchlistModalShowId = showId;
      const showsMap = getAllShowsMap();
      const catEntry = (cfg.catalog || []).find((c) => c.id === showId);
      const title = (showsMap[showId] && showsMap[showId].title) || (catEntry && catEntry.title) || showId;
      if ($("ch-watchlist-modal-title")) $("ch-watchlist-modal-title").textContent = title;
      if ($("ch-wl-modal-input")) $("ch-wl-modal-input").value = "";
      renderWatchlistModalList();
      modal.classList.remove("hidden");
      playTone(580, 0.05, "triangle", 0.03);
    }

    function closeWatchlistModal() {
      const modal = $("ch-watchlist-modal");
      if (modal) modal.classList.add("hidden");
      watchlistModalShowId = null;
    }

    // Recent dossiers (Continue Briefing)
    function getRecentDossiers() {
      try {
        const raw = localStorage.getItem(`${prefix}_recent_dossiers`);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch { return []; }
    }
    function recordRecentDossier(item, entry) {
      if (!item || !entry) return;
      const list = getRecentDossiers().filter((x) => !(x.showId === item.id && x.cardId === entry.id));
      list.unshift({
        showId: item.id,
        showTitle: item.title,
        cardId: entry.id,
        title: entry.title,
        subtitle: entry.subtitle || "",
        categoryLabel: entry.categoryLabel || "",
        image: entry.image || "",
        imagePos: entry.imagePos || "",
        minSeason: entry.minSeason || 1,
      });
      try { localStorage.setItem(`${prefix}_recent_dossiers`, JSON.stringify(list.slice(0, 4))); } catch {}
    }

    // Local Field Notes
    function getNotesMap() {
      try {
        const raw = localStorage.getItem(`${prefix}_notes`);
        const obj = raw ? JSON.parse(raw) : {};
        return obj && typeof obj === "object" ? obj : {};
      } catch { return {}; }
    }
    function saveNotesMap(map) {
      try { localStorage.setItem(`${prefix}_notes`, JSON.stringify(map)); } catch {}
    }
    function getNote(showId, cardId) {
      if (!showId || !cardId) return "";
      return getNotesMap()[`${showId}:${cardId}`] || "";
    }
    function setNote(showId, cardId, text) {
      if (!showId || !cardId) return;
      const map = getNotesMap();
      if (text.trim()) map[`${showId}:${cardId}`] = text;
      else delete map[`${showId}:${cardId}`];
      saveNotesMap(map);
    }
    function exportNotes() {
      const map = getNotesMap();
      const keys = Object.keys(map);
      if (!keys.length) {
        showToast("NO FIELD NOTES SAVED YET");
        return;
      }
      const blob = new Blob([JSON.stringify(map, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${prefix}-field-notes.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`EXPORTED ${keys.length} FIELD NOTE${keys.length === 1 ? "" : "S"}`);
      playTone(680, 0.05, "triangle", 0.04);
    }

    // Episodes Watch Tracking & Spoiler Sync
    let activeSeasonNum = null;
    let activeInstallmentBranch = null;
    let woPriorityFilter = "all";
    let woMediumFilter = "all";
    function getWatchedOrderSet(showId) {
      if (!showId) return new Set();
      try {
        const raw = library.getItem(`${prefix}_wo_watched_${showId}`);
        return new Set(raw ? JSON.parse(raw) : []);
      } catch { return new Set(); }
    }
    function saveWatchedOrderSet(showId, set) {
      if (!showId) return;
      try { library.setItem(`${prefix}_wo_watched_${showId}`, JSON.stringify(Array.from(set))); } catch {}
    }
    function getWatchedEpisodesSet(showId) {
      if (!showId) return new Set();
      try {
        const raw = library.getItem(`${prefix}_watched_${showId}`);
        return new Set(raw ? JSON.parse(raw) : []);
      } catch { return new Set(); }
    }
    function saveWatchedEpisodesSet(showId, set) {
      if (!showId) return;
      try { library.setItem(`${prefix}_watched_${showId}`, JSON.stringify(Array.from(set))); } catch {}
    }
    function getSyncSpoiler() {
      try { return localStorage.getItem(`${prefix}_sync_spoiler`) === "1"; } catch { return false; }
    }
    function setSyncSpoiler(on) {
      try { localStorage.setItem(`${prefix}_sync_spoiler`, on ? "1" : "0"); } catch {}
    }
    function usesSeasonSpoilers(item) {
      return item?.medium !== "film" && item?.medium !== "universe";
    }

    function spoilerRequirement(level) {
      return activeItem?.spoilerLabels?.[level] || `${usesSeasonSpoilers(activeItem) ? "Season" : "Level"} ${level}+`;
    }

    function getSpoilerOptions(item) {
      const seasonal = usesSeasonSpoilers(item);
      const levels = new Set([1]);
      const addLevel = (value) => {
        if (Number.isInteger(value) && value > 0) levels.add(value);
      };
      if (seasonal) {
        (item.seasons || []).forEach((season) => {
          addLevel(season.season || season.number || 1);
          [season.overview?.minSeason, season.overview?.coverMinSeason, season.overview?.trailerMinSeason].forEach(addLevel);
          (season.episodes || []).forEach((episode) => addLevel(episode.minSeason));
        });
      }
      getEntries(item).forEach((entry) => {
        [entry, ...(entry.variants || [])].forEach((version) => {
          addLevel(version.minSeason);
          (version.lens || []).forEach((card) => addLevel(card.minSeason));
          (version.relationships || []).forEach((relation) => addLevel(relation.minSeason));
        });
      });

      (cfg.catalog || []).find(entry => entry.id === item.id)?.overviewLens?.forEach(note => addLevel(note.minSeason));
      (item.watchOrder || []).forEach((entry) => addLevel(entry.minSeason));
      (item.installments || []).forEach((branch) => {
        (branch.films || []).forEach((film) => addLevel(film.minSeason));
      });

      return Array.from(levels).sort((a, b) => b - a).map((value, index) => ({
        value,
        label: item.spoilerLabels?.[value] ? `SPOILER GUARD: ${item.spoilerLabels[value]}` : index === 0
          ? `SPOILERS: ALL ${seasonal ? "SEASONS" : "LEVELS"}`
          : `SPOILER GUARD: THRU ${seasonal ? "S" : "LEVEL "}${value}`,
      }));
    }

    function populateGateOptions(select, options) {
      select.replaceChildren(...options.map(({ value, label }) => new Option(label, String(value))));
    }

    function setSpoilerLevel(value) {
      const select = $("ch-gate-select");
      const levels = Array.from(select?.options || [], (option) => Number(option.value));
      const allowedLevels = levels.filter((level) => level <= value);
      gateValue = allowedLevels.length ? Math.max(...allowedLevels) : levels.length ? Math.min(...levels) : value;
      if (select) select.value = String(gateValue);
    }

    function refreshSpoilerGuard(item) {
      const select = $("ch-gate-select");
      if (cfg.gateMode !== "spoiler" || !select) return;
      const options = ["tv", "film", "universe"].includes(item.medium)
        ? getSpoilerOptions(item)
        : cfg.gateOptions || [];
      populateGateOptions(select, options);
      select.classList.toggle("hidden", options.length === 1);
      setSpoilerLevel(manualSpoilerLevel(item.id));
    }

    function getWatchedSpoilerLevel(item) {
      const watched = getWatchedEpisodesSet(item.id);
      let maxSeason = 1;
      (item.seasons || []).forEach((sObj) => {
        const sNum = sObj.season || sObj.number || 1;
        (sObj.episodes || []).forEach((ep, i) => {
          const epNum = ep.episode || ep.number || (i + 1);
          const code = ep.code || `S${pad2(sNum)}E${pad2(epNum)}`;
          if (watched.has(code)) maxSeason = Math.max(maxSeason, sNum, ep.minSeason || 1);
        });
      });
      return maxSeason;
    }

    function syncSpoilerFromWatched() {
      if (!activeItem || cfg.gateMode !== "spoiler" || !getSyncSpoiler()) return;
      setSpoilerLevel(getWatchedSpoilerLevel(activeItem));
    }

    function getCatalogSpoilerLevel(id) {
      if (cfg.gateMode !== "spoiler") return Infinity;
      const item = getIndexedItem(id);
      if (!item) return 1;
      const limit = item.seasons?.length && getSyncSpoiler() ? getWatchedSpoilerLevel(item) : manualSpoilerLevel(item.id);
      return getSpoilerOptions(item).find(option => option.value <= limit)?.value || 1;
    }

    if (cfg.gateMode && cfg.gateMode !== "none" && $("ch-gate-select")) {
      const gs = $("ch-gate-select");
      populateGateOptions(gs, cfg.gateOptions || []);
      gs.value = String(gateValue);
      gs.addEventListener("change", () => {
        gateValue = Number(gs.value);
        if (cfg.gateMode === "spoiler") {
          const allAllowed = Array.from(gs.options).every((option) => Number(option.value) <= gateValue);
          rememberSpoilerLevel(allAllowed ? Infinity : gateValue);
        }
        if (hubHomeActive) renderDirectory();
        if (cfg.gateMode === "signal") applyFilters();
        else {
          renderCurrentView();
          const modal = $("ch-modal");
          if (modal.matches(".hidden, .is-closing")) return;
          const entry = modalEntry && getEntries(activeItem).find(dossier => dossier.id === modalEntry.id);
          if (entry && !isLocked(resolveEntry(entry))) {
            openModal(entry, true, modal.classList.contains("is-flipped"));
          } else if (modalEntry || filmModalState) {
            closeModal(true);
          }
        }
      });
    }

    // Shareable Links & YouTube Theater Modal
    function buildShareUrl(itemId, cardId) {
      try {
        const u = new URL(window.location.href);
        if (cfg.queryParam && itemId) u.searchParams.set(cfg.queryParam, itemId);
        if (cardId) u.searchParams.set("card", cardId);
        else u.searchParams.delete("card");
        return u.toString();
      } catch {
        return window.location.href;
      }
    }

    async function copyShareUrl(url, msg = "SHARE LINK COPIED TO CLIPBOARD") {
      try {
        await navigator.clipboard.writeText(url);
        showToast(msg);
      } catch {
        showToast("COPY THE URL FROM YOUR ADDRESS BAR");
      }
    }

    function extractYoutubeId(urlOrId) {
      if (!urlOrId) return null;
      const raw = String(urlOrId).trim();
      if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
      try {
        const u = new URL(raw);
        if (u.hostname.includes("youtu.be")) {
          const id = u.pathname.replace(/^\//, "").split("/")[0];
          return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
        }
        const v = u.searchParams.get("v");
        if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
        const m = u.pathname.match(/\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
        if (m) return m[1];
      } catch {}
      return null;
    }

    function openTheater(title, urlOrId) {
      const modal = $("ch-theater-modal");
      const iframe = $("ch-theater-iframe");
      const fallback = $("ch-theater-fallback");
      const titleEl = $("ch-theater-title");
      const videoId = extractYoutubeId(urlOrId);
      if (!modal || !iframe || !fallback || !videoId) {
        if (urlOrId) window.open(urlOrId, "_blank", "noopener,noreferrer");
        return;
      }
      if (titleEl) titleEl.textContent = title ? `${title} // OFFICIAL TRAILER` : "OFFICIAL TRAILER";
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      fallback.href = `https://www.youtube.com/watch?v=${videoId}`;
      modal.classList.remove("hidden");
      playTone(620, 0.06, "triangle", 0.04);
    }

    function closeTheater() {
      const modal = $("ch-theater-modal");
      const iframe = $("ch-theater-iframe");
      if (iframe) iframe.src = "";
      if (modal) modal.classList.add("hidden");
    }

    if ($("ch-theater-close")) $("ch-theater-close").addEventListener("click", closeTheater);
    if ($("ch-theater-modal")) {
      $("ch-theater-modal").addEventListener("click", (e) => {
        if (e.target === $("ch-theater-modal")) closeTheater();
      });
    }

    // People, Credits & Following (Phase 3)
    const peopleMap = {};
    const peopleList = [];
    if (Array.isArray(cfg.people)) {
      cfg.people.forEach((p) => {
        if (!p || !p.id) return;
        peopleMap[p.id] = p;
        peopleList.push(p);
      });
    } else if (cfg.people && typeof cfg.people === "object") {
      Object.entries(cfg.people).forEach(([k, p]) => {
        if (!p) return;
        const norm = p.id ? p : { ...p, id: k };
        peopleMap[norm.id] = norm;
        peopleList.push(norm);
      });
    }

    const CREDIT_SECTIONS = [
      { key: "creators", label: "CREATORS" },
      { key: "directors", label: "DIRECTORS" },
      { key: "writers", label: "WRITERS" },
      { key: "crew", label: "ADDITIONAL CREW" },
      { key: "cast", label: "CAST" },
    ];
    const FOLLOW_STORAGE_KEY = "lore-clock:following";

    function getAllShowsMap() {
      const map = Object.create(null);
      for (const source of [indexedItems, loadedItems]) {
        Object.entries(source).forEach(([k, v]) => {
          if (v) map[v.id || k] = v;
        });
      }
      if (Array.isArray(cfg.shows)) {
        cfg.shows.forEach((s) => {
          if (s && s.id && !map[s.id]) map[s.id] = s;
        });
      } else if (cfg.shows && typeof cfg.shows === "object") {
        Object.entries(cfg.shows).forEach(([k, v]) => {
          if (v && !map[v.id || k]) map[v.id || k] = v;
        });
      }
      return map;
    }

    function getPersonRoles(person) {
      if (!person || !person.roles) return [];
      return Array.isArray(person.roles) ? person.roles.filter(Boolean) : [String(person.roles)];
    }

    function getMonogram(name) {
      const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
      if (!parts.length) return "?";
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }

    function renderPersonAvatarHtml(person, extraClass = "") {
      const name = (person && person.name) || "Unknown";
      const mono = esc(getMonogram(name));
      const cls = `person-avatar${extraClass ? ` ${extraClass}` : ""}`;
      if (person && person.image) {
        return `<div class="${cls}"><img src="${esc(person.image)}" alt="${esc(name)}" loading="lazy" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='grid';" /><span class="person-monogram" style="display:none" aria-hidden="true">${mono}</span></div>`;
      }
      return `<div class="${cls}"><span class="person-monogram" aria-hidden="true">${mono}</span></div>`;
    }

    function getFollowingSet() {
      try {
        const raw = library.getItem(FOLLOW_STORAGE_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return new Set(Array.isArray(arr) ? arr : []);
      } catch {
        return new Set();
      }
    }

    function saveFollowingSet(set) {
      try {
        library.setItem(FOLLOW_STORAGE_KEY, JSON.stringify(Array.from(set)));
      } catch {}
    }

    function hasCredits(item) {
      if (!item || !item.credits) return false;
      return CREDIT_SECTIONS.some((sec) => Array.isArray(item.credits[sec.key]) && item.credits[sec.key].length > 0);
    }

    function creditIsVisible(item, credit) {
      const dossier = credit.dossierId && getEntries(item).find(entry => entry.id === credit.dossierId);
      const variant = dossier?.variants?.find(entry => entry.id === credit.variantId);
      const season = item.seasons?.find(entry => (entry.season || entry.number) === credit.season);
      const episode = season?.episodes?.find((entry, index) => (entry.episode || entry.number || index + 1) === credit.episode);
      const level = item.id === activeItem?.id ? gateValue : getCatalogSpoilerLevel(item.id);
      return cfg.gateMode !== "spoiler" || Math.max(
        credit.minSeason || 1, dossier?.minSeason || 1, variant?.minSeason || 1,
        episode?.minSeason || credit.season || 1
      ) <= level;
    }

    function sourceLink(url, label) {
      if (typeof url !== "string" || !/^https:\/\//i.test(url)) return "";
      return `<a class="credit-source" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} &nearr;</a>`;
    }

    function renderCreditsLens(person) {
      const items = getAllShowsMap();
      const cards = (person.creditsLens || []).filter(card =>
        items[card.showId] && creditIsVisible(items[card.showId], card) && sourceLink(card.source, "Credit source")
      );
      if (!cards.length) return "";
      return `<details class="credits-lens">
        <summary>Credits Lens</summary>
        ${cards.map(card => `<article class="credits-lens-card">
          <h3>${esc(card.title)}</h3>
          <p>${esc(card.summary)}</p>
          <div class="credits-lens-actions">
            ${sourceLink(card.source, "Credit source")}
            ${card.dossierId ? `<button class="connection-chip" type="button" data-lens-show="${esc(card.showId)}"
              data-lens-dossier="${esc(card.dossierId)}" data-lens-variant="${esc(card.variantId || "")}">Open dossier</button>` : ""}
            ${card.season ? `<button class="connection-chip" type="button" data-lens-show="${esc(card.showId)}"
              data-lens-season="${esc(card.season)}" data-lens-episode="${esc(card.episode || "")}">${card.episode ? "View episode" : "View episodes"}</button>` : ""}
          </div>
        </article>`).join("")}
      </details>`;
    }

    function bindCreditsLens(container) {
      container.querySelectorAll("[data-lens-show]").forEach(button => {
        button.onclick = () => {
          const { lensShow, lensDossier, lensVariant, lensSeason, lensEpisode } = button.dataset;
          closePersonModal();
          closeCreditsModal();
          if (lensDossier) {
            openShowAndDossier(lensShow, lensDossier, lensVariant);
          } else if (lensSeason) {
            loadItem(lensShow, false, lensShow !== activeItem?.id, () => {
              if (selectEpisodeSeason(Number(lensSeason)) && lensEpisode) {
                const episode = $("ch-episodes").querySelector(`[data-episode-number="${CSS.escape(lensEpisode)}"]`);
                episode?.scrollIntoView({ block: "nearest" });
                episode?.focus({ preventScroll: true });
              }
            });
          }
        };
      });
    }

    function getPersonCredits(personId) {
      if (!personId) return [];
      const out = [];
      Object.entries(getAllShowsMap()).forEach(([showId, item]) => {
        if (!item || !item.credits) return;
        CREDIT_SECTIONS.forEach((sec) => {
          const list = Array.isArray(item.credits[sec.key]) ? item.credits[sec.key] : [];
          list.forEach((entry) => {
            if (entry && entry.personId === personId) {
              if (!creditIsVisible(item, entry)) return;
              out.push({
                showId: item.id || showId,
                showTitle: item.title || showId,
                section: sec.key,
                sectionLabel: sec.label,
                role: entry.role || "",
                character: entry.character || "",
                dossierId: entry.dossierId || "",
                variantId: entry.variantId || "",
              });
            }
          });
        });
      });
      return out;
    }

    function closePersonModal() {
      const modal = $("ch-person-modal");
      if (modal) modal.classList.add("hidden");
    }

    function closeCreditsModal() {
      const modal = $("ch-credits-modal");
      if (modal) modal.classList.add("hidden");
    }

    function toggleFollowPerson(personId) {
      if (!personId) return false;
      const set = getFollowingSet();
      const willFollow = !set.has(personId);
      if (willFollow) set.add(personId);
      else set.delete(personId);
      saveFollowingSet(set);
      renderDirectory();
      if ($("ch-credits-modal") && !$("ch-credits-modal").classList.contains("hidden")) {
        renderCreditsModalContent();
      }
      const flipFollowBtn = $("ch-m-flip-follow");
      if (flipFollowBtn && flipFollowBtn.dataset.personId === personId) {
        flipFollowBtn.classList.toggle("is-following", willFollow);
        flipFollowBtn.setAttribute("aria-pressed", String(willFollow));
        flipFollowBtn.innerHTML = willFollow ? "&#9733; FOLLOWING" : "&#9734; FOLLOW";
      }
      playTone(willFollow ? 680 : 480, 0.05, "triangle", 0.03);
      return willFollow;
    }

    function openPersonModal(personId) {
      const person = peopleMap[personId];
      const modal = $("ch-person-modal");
      const body = $("ch-person-body");
      if (!person || !modal || !body) return;
      body.dataset.personId = personId;

      const isFollowing = getFollowingSet().has(personId);
      const roles = getPersonRoles(person);
      const credits = getPersonCredits(personId);

      const rolesHtml = roles.length
        ? `<div class="person-roles">${roles.map((r) => `<span class="meta-badge person-role-badge">${esc(r)}</span>`).join("")}</div>`
        : "";

      const creditsHtml = credits.length
        ? `<div class="person-credits-list">${credits
            .map((c) => {
              const roleText = [c.character && `as ${c.character}`, c.role].filter(Boolean).join(" · ") || c.sectionLabel;
              return `
                <div class="person-credit-row">
                  <div class="person-credit-info">
                    <span class="person-credit-show">${esc(c.showTitle)}</span>
                    <span class="person-credit-role">${esc(roleText)}</span>
                  </div>
                  <div class="person-credit-actions">
                    <button type="button" class="util-btn person-jump-show" data-show-id="${esc(c.showId)}">OPEN SHOW &rarr;</button>
                    ${c.dossierId ? `<button type="button" class="connection-chip person-jump-dossier" data-show-id="${esc(c.showId)}" data-dossier-id="${esc(c.dossierId)}" data-variant-id="${esc(c.variantId)}">DOSSIER &rarr;</button>` : ""}
                  </div>
                </div>
              `;
            })
            .join("")}</div>`
        : `<p class="mono-label person-empty-credits">NO CREDITS LINKED IN THIS ARCHIVE</p>`;

      body.innerHTML = `
        <div class="person-profile-head">
          ${renderPersonAvatarHtml(person, "person-avatar-lg")}
          <div class="person-profile-meta">
            <span class="card-type-pill">PERSONNEL // PROFILE</span>
            <h2 class="modal-title person-name">${esc(person.name)}</h2>
            ${rolesHtml}
            <div class="person-follow-wrap">
              <button type="button" class="util-btn person-follow-btn${isFollowing ? " is-following" : ""}" id="ch-person-follow-btn" aria-pressed="${isFollowing}">${isFollowing ? "&#9733; FOLLOWING" : "&#9734; FOLLOW"}</button>
            </div>
          </div>
        </div>
        ${person.bio ? `<p class="person-bio">${esc(person.bio)}</p>${sourceLink(person.bioSource, "Bio source")}` : ""}
        <div class="person-credits-section">
          <span class="intel-label">CREDITED ARCHIVES (${credits.length})</span>
          ${creditsHtml}
        </div>
        ${renderCreditsLens(person)}
      `;
      bindCreditsLens(body);

      const followBtn = body.querySelector("#ch-person-follow-btn");
      if (followBtn) {
        followBtn.addEventListener("click", () => {
          const next = toggleFollowPerson(personId);
          followBtn.classList.toggle("is-following", next);
          followBtn.setAttribute("aria-pressed", String(next));
          followBtn.innerHTML = next ? "&#9733; FOLLOWING" : "&#9734; FOLLOW";
        });
      }

      body.querySelectorAll(".person-jump-show").forEach((btn) => {
        btn.addEventListener("click", () => {
          const showId = btn.dataset.showId;
          closePersonModal();
          closeCreditsModal();
          if ($("ch-picker-modal")) $("ch-picker-modal").classList.add("hidden");
          loadItem(showId, false, hubHomeActive);
          playTone(660, 0.05, "triangle", 0.04);
        });
      });

      body.querySelectorAll(".person-jump-dossier").forEach((btn) => {
        btn.addEventListener("click", () => {
          const showId = btn.dataset.showId;
          const dossierId = btn.dataset.dossierId;
          closePersonModal();
          closeCreditsModal();
          if ($("ch-picker-modal")) $("ch-picker-modal").classList.add("hidden");
          openShowAndDossier(showId, dossierId, btn.dataset.variantId);
        });
      });

      modal.classList.remove("hidden");
      playTone(620, 0.05, "triangle", 0.035);
    }

    let creditsItem;
    function catalogCredits(id) {
      const item = getIndexedItem(id);
      if (!item) return [];
      const following = getFollowingSet();
      return CREDIT_SECTIONS.flatMap(({key}) => (item.credits?.[key] || [])
        .filter(row => peopleMap[row.personId] && creditIsVisible(item, row))
        .map(row => ({ ...row, section: key, person: peopleMap[row.personId], followed: following.has(row.personId) })));
    }

    function filterCredits() {
      const query = $("ch-credit-search").value.trim().toLowerCase();
      const role = $("ch-credit-section").value;
      let total = 0;
      for (const group of $("ch-credits-body").querySelectorAll(".credits-section")) {
        let count = 0;
        for (const card of group.querySelectorAll(".credit-card")) {
          card.hidden = (role && role !== group.dataset.section) || !card.textContent.toLowerCase().includes(query);
          if (!card.hidden) count++;
        }
        group.hidden = !count;
        group.querySelector(".picker-lane-count").textContent = count;
        total += count;
      }
      $("ch-credit-empty").hidden = !!total;
    }
    $("ch-credit-search")?.addEventListener("input", filterCredits);
    $("ch-credit-section")?.addEventListener("change", filterCredits);

    function renderCreditsModalContent() {
      const item = creditsItem;
      const titleEl = $("ch-credits-title");
      const bodyEl = $("ch-credits-body");
      if (!item || !bodyEl) return;
      if (titleEl) titleEl.textContent = `${item.title} — CAST & CREW`;
      const credits = item.credits || {};
      const followingSet = getFollowingSet();
      const entries = getEntries(item);

      const sectionsHtml = CREDIT_SECTIONS.map((sec) => {
        const list = Array.isArray(credits[sec.key]) ? credits[sec.key].filter(entry => creditIsVisible(item, entry)) : [];
        if (!list.length) return "";
        const itemsHtml = list
          .map((entry) => {
            const person = peopleMap[entry.personId] || { id: entry.personId, name: entry.personId };
            const isFollowed = followingSet.has(person.id);
            const subText = [entry.character && `as ${entry.character}`, entry.role].filter(Boolean).join(" · ");
            const hasDossier = Boolean(entry.dossierId && entries.some((x) => x.id === entry.dossierId));
            return `
              <div class="credit-card" role="button" tabindex="0" data-person-id="${esc(person.id)}">
                ${renderPersonAvatarHtml(person, "credit-avatar")}
                <div class="credit-card-info">
                  <div class="credit-card-top">
                    <span class="credit-card-name">${esc(person.name)}</span>
                    <span class="credit-follow-badge${isFollowed ? " is-following" : ""}" title="${isFollowed ? "Following" : "Not following"}">${isFollowed ? "&#9733;" : "&#9734;"}</span>
                  </div>
                  ${subText ? `<span class="credit-card-role">${esc(subText)}</span>` : ""}
                  ${hasDossier ? `<div class="credit-card-actions"><button type="button" class="connection-chip credit-dossier-btn" data-dossier-id="${esc(entry.dossierId)}" data-variant-id="${esc(entry.variantId || "")}">DOSSIER &rarr;</button></div>` : ""}
                </div>
              </div>
            `;
          })
          .join("");
        return `
          <section class="credits-section" data-section="${sec.key}">
            <div class="credits-section-head">
              <h3 class="credits-section-title">${sec.label}</h3>
              <span class="mono-label picker-lane-count">${list.length}</span>
            </div>
            <div class="credits-grid">${itemsHtml}</div>
          </section>
        `;
      })
        .filter(Boolean)
        .join("");

      bodyEl.innerHTML = sectionsHtml + '<p id="ch-credit-empty" role="status">No matching credits</p>';
      filterCredits();

      mountCollections(bodyEl, "credits", ".credits-grid");
      bodyEl.querySelectorAll(".credit-card").forEach((card) => {
        const pid = card.dataset.personId;
        const activate = () => openPersonModal(pid);
        card.addEventListener("click", activate);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activate();
          }
        });
      });

      bodyEl.querySelectorAll(".credit-dossier-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const dossierId = btn.dataset.dossierId;
          closeCreditsModal();
          openShowAndDossier(item.id, dossierId, btn.dataset.variantId);
        });
      });
    }

    function openCreditsModal(item = activeItem) {
      if (!hasCredits(item)) return;
      creditsItem = item;
      $("ch-credit-search").value = "";
      const select = $("ch-credit-section");
      select.replaceChildren(new Option("All roles", ""));
      for (const { key, label } of CREDIT_SECTIONS) {
        if (item.credits[key]?.some(row => creditIsVisible(item, row))) select.add(new Option(label, key));
      }
      renderCreditsModalContent();
      const modal = $("ch-credits-modal");
      if (modal) {
        modal.classList.remove("hidden");
        playTone(620, 0.05, "triangle", 0.035);
      }
    }

    if ($("ch-btn-credits")) $("ch-btn-credits").addEventListener("click", () => openCreditsModal());
    if ($("ch-credits-close")) $("ch-credits-close").addEventListener("click", closeCreditsModal);
    if ($("ch-credits-modal")) {
      $("ch-credits-modal").addEventListener("click", (e) => {
        if (e.target === $("ch-credits-modal")) closeCreditsModal();
      });
    }
    if ($("ch-person-close")) $("ch-person-close").addEventListener("click", closePersonModal);
    if ($("ch-person-modal")) {
      $("ch-person-modal").addEventListener("click", (e) => {
        if (e.target === $("ch-person-modal")) closePersonModal();
      });
    }

    // Hub Switcher & Streaming Browse Directory
    let pickerMedium = "all";
    let pickerStatus = "all";
    let pickerSort = "asc";
    const compareCatalogTitles = new Intl.Collator(undefined, { sensitivity: "base", numeric: true }).compare;
    let pickerQuery = "";
    let activeDirFolder = "all";
    let folderShelfView = false;
    const collapsedFolderShelves = new Set();

    function itemMatchesFolder(c, folder) {
      if (!c || !folder) return false;
      if (Array.isArray(c.folders) && c.folders.includes(folder.id)) return true;
      if (Array.isArray(folder.tags) && Array.isArray(c.tags) && c.tags.some((t) => folder.tags.includes(t))) return true;
      return false;
    }

    function getCatalogStatusInfo(c) {
      const item = getIndexedItem(c.id);
      const now = Date.now();
      if (item && item.mode !== "archive") {
        const preset = (item.presets || {})[currentPreset(item, now)];
        if (preset && new Date(preset.iso).getTime() <= now) {
          return { kind: "archive", badge: "PREMIERED", label: preset.label || "PREMIERED", iso: null, diff: Infinity };
        }
        if (preset) {
          const target = new Date(preset.iso).getTime();
          const diff = Math.max(0, target - now);
          const d = Math.floor(diff / 86400000);
          const h = Math.floor((diff / 3600000) % 24);
          return {
            kind: "countdown",
            badge: diff > 0 ? `T-MINUS ${d}D ${pad2(h)}H` : "PREMIERED",
            label: preset.label || "COUNTDOWN",
            iso: preset.iso,
            diff,
          };
        }
      }
      const archiveBadge = (item && (item.archiveBadge || (item.archiveStats && item.archiveStats.seasons))) || "COMPLETE ARCHIVE";
      return {
        kind: "archive",
        badge: archiveBadge,
        label: "ARCHIVE",
        iso: null,
        diff: Infinity,
      };
    }

    function getCatalogTrailer(c) {
      const item = getIndexedItem(c.id);
      return c.trailerUrl || c.trailerId || (item && (item.trailerUrl || item.trailerId)) || null;
    }

    function openShowAndDossier(showId, cardId, variantId) {
      return loadItem(showId, false, hubHomeActive, () => showDossierAfterLoad(cardId, variantId));
    }

    function showDossierAfterLoad(cardId, variantId) {
      if ($("ch-picker-modal")) $("ch-picker-modal").classList.add("hidden");
      const target = getEntries(activeItem).find((x) => x.id === cardId);
      if (!target) return;
      if (variantId && target.variants?.some(variant => variant.id === variantId) &&
          creditIsVisible(activeItem, { dossierId: cardId, variantId })) {
        selectedVariants[cardId] = variantId;
      }
      if (isLocked(resolveEntry(target))) {
        showToast("DOSSIER REDACTED BY SPOILER GUARD");
        return;
      }
      let idx = filteredEntries.findIndex((x) => x.id === cardId);
      if (idx === -1) {
        resetFilters();
        idx = filteredEntries.findIndex((x) => x.id === cardId);
      }
      if (idx !== -1) setActiveIndex(idx, false);
      openModal(target);
    }

    let catalogItemAction;

    function buildShowTile(c) {
      const statusInfo = getCatalogStatusInfo(c);
      const trailer = getCatalogTrailer(c);
      const isWatched = getWatchlistSet().has(c.id);
      const inCustomList = isShowInAnyCustomWatchlist(c.id);
      const tile = document.createElement("article");
      const isCurrent = !hubHomeActive && activeItem?.id === c.id;
      tile.className = `show-tile${isCurrent ? " is-current" : ""}`;
      const medLabel = c.isExternal ? "FILM // STANDALONE" : c.medium === "film" ? "FILM" : c.medium === "tv" ? "TV SERIES" : c.medium === "universe" ? "UNIVERSE" : "NEWS DESK";
      const cover = c.coverImage
        ? `<img src="${c.coverImage}" alt="${esc(c.title)}" loading="lazy" style="object-position:${c.coverPos || "center 18%"}" />`
        : `<div class="card-fallback-art"><span class="mono-label">${esc(c.badge || c.title)}</span></div>`;
      const tagsHtml = (c.tags || []).slice(0, 3).map((t) => `<span class="show-tile-tag">#${esc(t)}</span>`).join("");
      const openLabel = c.isExternal ? "OPEN &#8599;" : isCurrent ? "ACTIVE" : "OPEN DOSSIER";

      tile.innerHTML = `
        <div class="show-tile-cover" role="button" tabindex="0" aria-label="Open ${esc(c.title)}">
          ${cover}
          <div class="show-tile-scrim" aria-hidden="true"></div>
          <span class="show-tile-medium">${medLabel}</span>
          <span class="show-tile-status ${statusInfo.kind === "countdown" ? "is-live" : ""}">${esc(statusInfo.badge)}</span>
        </div>
        <div class="show-tile-body">
          <h3 class="show-tile-title">${esc(c.title)}</h3>
          <p class="show-tile-desc">${esc(c.subtitle)}</p>
          ${tagsHtml ? `<div class="show-tile-tags">${tagsHtml}</div>` : ""}
          <div class="show-tile-actions">
            <button type="button" class="util-btn show-tile-open">${openLabel}</button>
            ${trailer ? `<button type="button" class="util-btn show-tile-trailer" title="Watch Trailer">&#9654; TRAILER</button>` : ""}
            <button type="button" class="util-btn show-tile-share" title="Copy shareable link">SHARE</button>
            <button type="button" class="util-btn show-tile-watchlist-btn${inCustomList ? " is-in-list" : ""}" title="Manage Custom Watchlists">${inCustomList ? "&#9733; IN LIST" : "+ WATCHLIST"}</button>
            <button type="button" class="util-btn show-tile-watch${isWatched ? " is-watched" : ""}" aria-pressed="${isWatched}" title="${isWatched ? "Remove from Watchlist" : "Add to Watchlist"}">${isWatched ? "&#9733;" : "&#9734;"}</button>
          </div>
        </div>
      `;

      const activate = (pushHistory = hubHomeActive) => {
        if (c.isExternal && c.externalUrl) window.open(c.externalUrl, "_blank", "noopener,noreferrer");
        else {
          loadItem(c.id, false, pushHistory);
          if ($("ch-picker-modal")) $("ch-picker-modal").classList.add("hidden");
          playTone(680, 0.06, "triangle", 0.04);
        }
      };

      tile.querySelectorAll(".show-tile-actions button").forEach(button => {
        button.setAttribute("aria-label", button.title || ("Open " + c.title));
      });
      const extraAction = catalogItemAction?.(c);
      if (extraAction) tile.querySelector(".show-tile-actions").append(extraAction);

      const coverEl = tile.querySelector(".show-tile-cover");
      tile.querySelector(".show-tile-title").onclick = () => coverEl.click();
      coverEl.addEventListener("click", () => activate());
      coverEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); }
      });
      tile.querySelector(".show-tile-open").addEventListener("click", () => activate());

      tile.addEventListener("clockhub:open-archive", () => activate(false));

      const trailerBtn = tile.querySelector(".show-tile-trailer");
      if (trailerBtn && trailer) {
        trailerBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openTheater(c.title, trailer);
        });
      }

      tile.querySelector(".show-tile-share").addEventListener("click", (e) => {
        e.stopPropagation();
        const url = c.isExternal && c.externalUrl ? c.externalUrl : buildShareUrl(c.id);
        copyShareUrl(url, `${c.title} LINK COPIED`);
        playTone(580, 0.04, "sine", 0.03);
      });

      tile.querySelector(".show-tile-watchlist-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        openWatchlistModal(c.id);
      });

      tile.querySelector(".show-tile-watch").addEventListener("click", (e) => {
        e.stopPropagation();
        toggleWatchlist(c.id);
      });

      return tile;
    }

    function renderSpotlightInto(spot, catalogList) {
      if (!spot) return;
      const showSpotlight = !pickerQuery.trim() && pickerStatus === "all" && catalogList.length > 0;
      if (!showSpotlight) {
        spot.classList.add("hidden");
        spot.innerHTML = "";
        return;
      }

      // Pick nearest upcoming countdown in filtered list, or first item
      const withStatus = catalogList.map((c) => ({ c, info: getCatalogStatusInfo(c) }));
      const countdowns = withStatus.filter((x) => x.info.kind === "countdown").sort((a, b) => a.info.diff - b.info.diff);
      const featured = (countdowns[0] || withStatus[0]).c;
      const info = getCatalogStatusInfo(featured);
      const trailer = getCatalogTrailer(featured);
      const medLabel = featured.medium === "film" ? "FEATURED FILM" : "FEATURED SERIES";
      const countdownBadgeText = info.kind === "countdown" && info.iso ? formatLiveCountdown(info.iso) : info.badge;
      const dataIsoAttr = info.kind === "countdown" && info.iso ? ` data-iso="${esc(info.iso)}"` : "";

      spot.classList.remove("hidden");
      spot.innerHTML = `
        <div class="spotlight-media">
          ${featured.coverImage ? `<img src="${featured.coverImage}" alt="${esc(featured.title)}" style="object-position:${featured.coverPos || "center 18%"}" />` : `<div class="card-fallback-art"></div>`}
          <div class="spotlight-scrim" aria-hidden="true"></div>
        </div>
        <div class="spotlight-content">
          <div class="spotlight-badges">
            <span class="card-type-pill">${medLabel}</span>
            <span class="meta-badge spotlight-countdown"${dataIsoAttr}>${esc(countdownBadgeText)}</span>
          </div>
          <h3 class="spotlight-title">${esc(featured.title)}</h3>
          <p class="spotlight-desc">${esc(featured.subtitle)}</p>
          <div class="spotlight-actions">
            <button type="button" class="util-btn show-tile-open spotlight-open">OPEN DOSSIER</button>
            ${trailer ? `<button type="button" class="util-btn spotlight-trailer">&#9654; WATCH TRAILER</button>` : ""}
            <button type="button" class="util-btn spotlight-share">SHARE LINK</button>
          </div>
        </div>
      `;

      spot.querySelector(".spotlight-open").addEventListener("click", () => {
        if (featured.isExternal && featured.externalUrl) window.open(featured.externalUrl, "_blank", "noopener,noreferrer");
        else {
          loadItem(featured.id, false, hubHomeActive);
          if ($("ch-picker-modal")) $("ch-picker-modal").classList.add("hidden");
          playTone(680, 0.06, "triangle", 0.04);
        }
      });
      const stBtn = spot.querySelector(".spotlight-trailer");
      if (stBtn && trailer) {
        stBtn.addEventListener("click", () => openTheater(featured.title, trailer));
      }
      spot.querySelector(".spotlight-share").addEventListener("click", () => {
        const url = featured.isExternal && featured.externalUrl ? featured.externalUrl : buildShareUrl(featured.id);
        copyShareUrl(url, `${featured.title} LINK COPIED`);
      });
    }

    function renderDirectoryInto(spot, body) {
      if (!body) return;
      body.innerHTML = "";
      const q = pickerQuery.trim().toLowerCase();
      const isHubHomeBody = body === $("ch-home-body");
      const folders = Array.isArray(cfg.folders)
        ? [...cfg.folders].sort((a, b) => String(a.label || a.id).localeCompare(String(b.label || b.id)))
        : [];
      const customWatchlists = [...getCustomWatchlists()].sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
      const activeWl = activeCustomWatchlistId
        ? customWatchlists.find((w) => w.id === activeCustomWatchlistId) || null
        : null;
      if (activeCustomWatchlistId && !activeWl) activeCustomWatchlistId = null;

      const baseMatches = (cfg.catalog || []).filter((c) => {
        const mMed = pickerMedium === "all" || c.medium === pickerMedium;
        const statusInfo = getCatalogStatusInfo(c);
        const mStat = pickerStatus === "all" || statusInfo.kind === pickerStatus;
        const mQ = !q || c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q) || (c.tags || []).some((t) => t.toLowerCase().includes(q));
        return mMed && mStat && mQ;
      });

      let matches = baseMatches;
      if (activeWl) {
        const wlSet = new Set(activeWl.items);
        matches = matches.filter((c) => wlSet.has(c.id));
      }
      if (folders.length && activeDirFolder !== "all") {
        const folderObj = folders.find((f) => f.id === activeDirFolder);
        if (folderObj) {
          matches = matches.filter((c) => itemMatchesFolder(c, folderObj));
        }
      }

      const direction = pickerSort === "desc" ? -1 : 1;
      matches.sort((a, b) => direction * (compareCatalogTitles(a.title, b.title) || compareCatalogTitles(a.id, b.id)));

      renderSpotlightInto(spot, matches);

      let dossierMatches = [];
      let peopleMatches = [];
      if (q) {
        Object.entries(canFetchShow ? getAllShowsMap() : loadedItems).forEach(([showId, item]) => {
          const catEntry = (cfg.catalog || []).find((c) => c.id === showId);
          if (pickerMedium !== "all" && catEntry && catEntry.medium !== pickerMedium) return;
          getSearchEntries(item).forEach((d) => {
            const hay = [d.title, d.subtitle, d.summary, getSector(d), d.categoryLabel]
              .filter(Boolean)
              .join(" ")
              .toLowerCase();
            if (hay.includes(q)) {
              dossierMatches.push({ showId, showTitle: item.title, entry: d });
            }
          });
        });

        peopleList.forEach((p) => {
          const credits = getPersonCredits(p.id);
          const roles = getPersonRoles(p);
          const hay = [
            p.name,
            ...roles,
            p.bio,
            ...credits.map((c) => `${c.showTitle} ${c.character} ${c.role}`),
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          if (hay.includes(q)) {
            peopleMatches.push({ person: p, credits });
          }
        });
      }

      // Custom User Watchlists Strip (Hub Home when search is empty)
      if (isHubHomeBody && !q) {
        const wlStrip = document.createElement("section");
        wlStrip.className = "picker-lane watchlist-strip";
        wlStrip.innerHTML = `
          <div class="watchlist-strip-head">
            <div class="picker-lane-head">
              <h3 class="picker-lane-title">MY WATCHLISTS</h3>
              <span class="mono-label picker-lane-count">${customWatchlists.length}</span>
            </div>
            <button type="button" class="util-btn" id="ch-watchlist-new-btn">+ NEW WATCHLIST</button>
          </div>
          <div class="watchlist-create-row${watchlistCreateOpen ? "" : " hidden"}" id="ch-watchlist-create-row">
            <input type="text" id="ch-watchlist-name-input" class="search-input" placeholder="Watchlist name..." maxlength="48" />
            <button type="button" class="util-btn" id="ch-watchlist-save-btn">SAVE</button>
          </div>
          <div class="watchlist-pills-row"></div>
        `;
        const pillsRow = wlStrip.querySelector(".watchlist-pills-row");
        if (!customWatchlists.length) {
          const hint = document.createElement("span");
          hint.className = "mono-label watchlist-empty-hint";
          hint.textContent = "Create a custom watchlist to group shows & films.";
          pillsRow.appendChild(hint);
        } else {
          customWatchlists.forEach((wl) => {
            const isActive = activeCustomWatchlistId === wl.id;
            const pill = document.createElement("div");
            pill.className = `watchlist-pill${isActive ? " active" : ""}`;
            pill.dataset.watchlist = wl.id;
            pill.setAttribute("role", "button");
            pill.setAttribute("tabindex", "0");
            pill.setAttribute("aria-pressed", String(isActive));
            pill.innerHTML = `
              <span class="watchlist-pill-name">${esc(wl.name)}</span>
              <span class="mono-label watchlist-pill-count">${wl.items.length}</span>
              <button type="button" class="watchlist-del-btn" aria-label="Delete ${esc(wl.name)}" title="Delete watchlist">&times;</button>
            `;
            const toggleFilter = () => {
              activeCustomWatchlistId = activeCustomWatchlistId === wl.id ? null : wl.id;
              renderDirectory();
              playTone(540, 0.04, "triangle", 0.03);
            };
            pill.addEventListener("click", toggleFilter);
            pill.addEventListener("keydown", (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleFilter();
              }
            });
            pill.querySelector(".watchlist-del-btn").addEventListener("click", (e) => {
              e.stopPropagation();
              deleteCustomWatchlist(wl.id);
            });
            pillsRow.appendChild(pill);
          });
        }

        const newBtn = wlStrip.querySelector("#ch-watchlist-new-btn");
        const createRow = wlStrip.querySelector("#ch-watchlist-create-row");
        const nameInput = wlStrip.querySelector("#ch-watchlist-name-input");
        const saveBtn = wlStrip.querySelector("#ch-watchlist-save-btn");

        const submitNewWatchlist = () => {
          const created = createCustomWatchlist(nameInput.value);
          if (!created) return;
          watchlistCreateOpen = false;
          renderDirectory();
          playTone(660, 0.05, "triangle", 0.035);
        };

        newBtn.addEventListener("click", () => {
          watchlistCreateOpen = !watchlistCreateOpen;
          createRow.classList.toggle("hidden", !watchlistCreateOpen);
          if (watchlistCreateOpen) nameInput.focus();
        });
        saveBtn.addEventListener("click", submitNewWatchlist);
        nameInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            submitNewWatchlist();
          } else if (e.key === "Escape") {
            e.stopPropagation();
            watchlistCreateOpen = false;
            createRow.classList.add("hidden");
          }
        });

        body.appendChild(wlStrip);
      }

      // Curated Genre Folders Bar
      if (folders.length) {
        const folderBar = document.createElement("div");
        folderBar.className = "dir-folder-bar";
        if (isHubHomeBody) folderBar.id = "ch-dir-folder-bar";

        const allBtn = document.createElement("button");
        allBtn.type = "button";
        allBtn.className = `util-btn dir-folder-pill${activeDirFolder === "all" ? " active" : ""}`;
        allBtn.dataset.folder = "all";
        allBtn.innerHTML = `<span>ALL FOLDERS</span><span class="dir-folder-count">${baseMatches.length}</span>`;
        allBtn.addEventListener("click", () => {
          activeDirFolder = "all";
          renderDirectory();
          playTone(540, 0.04, "triangle", 0.03);
        });
        folderBar.appendChild(allBtn);

        folders.forEach((f) => {
          const count = baseMatches.filter((c) => itemMatchesFolder(c, f)).length;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `util-btn dir-folder-pill${activeDirFolder === f.id ? " active" : ""}`;
          btn.dataset.folder = f.id;
          btn.innerHTML = `<span>${esc(f.label)}</span><span class="dir-folder-count">${count}</span>`;
          btn.addEventListener("click", () => {
            activeDirFolder = f.id;
            renderDirectory();
            playTone(560, 0.04, "triangle", 0.03);
          });
          folderBar.appendChild(btn);
        });

        if (activeDirFolder === "all") {
          const shelfBtn = document.createElement("button");
          shelfBtn.type = "button";
          shelfBtn.className = `util-btn dir-folder-view-btn${folderShelfView ? " active" : ""}`;
          shelfBtn.setAttribute("aria-pressed", String(folderShelfView));
          shelfBtn.textContent = "FOLDER SHELVES";
          shelfBtn.addEventListener("click", () => {
            folderShelfView = !folderShelfView;
            renderDirectory();
            playTone(600, 0.04, "triangle", 0.03);
          });
          folderBar.appendChild(shelfBtn);
        }

        body.appendChild(folderBar);
      }

      if (!matches.length && !dossierMatches.length && !peopleMatches.length) {
        const emptyEl = document.createElement("p");
        emptyEl.className = "mono-label picker-empty";
        emptyEl.textContent = "No matching shows, films, people, or dossiers found.";
        body.appendChild(emptyEl);
        return;
      }

      if (isHubHomeBody && !q) {
        const followingIds = Array.from(getFollowingSet());
        const followedPeople = followingIds.map((id) => peopleMap[id]).filter(Boolean);
        if (followedPeople.length) {
          const followSec = document.createElement("section");
          followSec.className = "picker-lane following-strip";
          followSec.innerHTML = `
            <div class="picker-lane-head">
              <h3 class="picker-lane-title">FOLLOWING</h3>
              <span class="mono-label picker-lane-count">${followedPeople.length}</span>
            </div>
            <div class="following-grid"></div>
          `;
          const fGrid = followSec.querySelector(".following-grid");
          followedPeople.forEach((p) => {
            const roles = getPersonRoles(p);
            const card = document.createElement("button");
            card.type = "button";
            card.className = "person-card following-card";
            card.innerHTML = `
              ${renderPersonAvatarHtml(p, "person-card-avatar")}
              <div class="person-card-info">
                <span class="person-card-name">${esc(p.name)}</span>
                ${roles.length ? `<span class="person-card-roles">${esc(roles.slice(0, 2).join(" · "))}</span>` : ""}
              </div>
              <span class="person-card-star" aria-hidden="true">&#9733;</span>
            `;
            card.addEventListener("click", () => openPersonModal(p.id));
            fGrid.appendChild(card);
          });
          body.appendChild(followSec);
        }
      }

      if (isHubHomeBody && !q) {
        const inProgress = matches.filter(entry => !entry.isExternal)
          .map(entry => getIndexedItem(entry.id)).filter(Boolean)
          .map(item => [item, nextUnwatchedEpisode(item)]).filter(([, next]) => next).slice(0, 6);
        if (inProgress.length) {
          const lane = document.createElement("section");
          lane.className = "picker-lane";
          lane.innerHTML = '<div class="picker-lane-head"><h3 class="picker-lane-title">Continue watching</h3></div><div class="board-filters"></div>';
          const actions = lane.lastElementChild;
          for (const [item, next] of inProgress) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "util-btn";
            button.textContent = item.title + " · " + next.code;
            button.onclick = () => continueWatching(item, next);
            actions.append(button);
          }
          body.append(lane);
        }
      }

      const showFolderShelves = activeDirFolder === "all" && folderShelfView && folders.length > 0 && !q;

      if (isHubHomeBody && !q && pickerStatus === "all" && activeDirFolder === "all" && !activeWl && !showFolderShelves) {
        const recents = getRecentDossiers().filter((r) => {
          const item = getIndexedItem(r.showId);
          if (!item) return false;
          return getSearchEntries(item).some((entry) => entry.id === r.cardId);
        }).slice(0, 4);

        if (recents.length) {
          const recentSec = document.createElement("section");
          recentSec.className = "picker-lane continue-briefing-lane";
          recentSec.innerHTML = `
            <div class="picker-lane-head">
              <h3 class="picker-lane-title">CONTINUE BRIEFING</h3>
              <span class="mono-label picker-lane-count">${recents.length}</span>
            </div>
            <div class="continue-briefing-grid"></div>
          `;
          const cGrid = recentSec.querySelector(".continue-briefing-grid");
          recents.forEach((r) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "recent-dossier-card";
            const thumb = r.image
              ? `<img src="${esc(r.image)}" alt="${esc(r.title)}" style="object-position:${esc(r.imagePos || "center 18%")}" loading="lazy" />`
              : `<div class="recent-dossier-fallback mono-label">${esc(r.categoryLabel || r.showTitle)}</div>`;
            card.innerHTML = `
              <div class="recent-dossier-thumb">${thumb}</div>
              <div class="recent-dossier-info">
                <span class="recent-dossier-show">${esc(r.showTitle)} // ${esc(r.categoryLabel)}</span>
                <span class="recent-dossier-title">${esc(r.title)}</span>
                <span class="recent-dossier-sub">${esc(r.subtitle)}</span>
              </div>
            `;
            card.addEventListener("click", () => openShowAndDossier(r.showId, r.cardId));
            cGrid.appendChild(card);
          });
          body.appendChild(recentSec);
        }
      }

      if (showFolderShelves) {
        const assignedIds = new Set();
        folders.forEach((f) => {
          const shelfItems = matches.filter((c) => itemMatchesFolder(c, f));
          if (!shelfItems.length) return;
          shelfItems.forEach((c) => assignedIds.add(c.id));
          const isCollapsed = collapsedFolderShelves.has(f.id);
          const shelf = document.createElement("section");
          shelf.className = `picker-lane folder-shelf${isCollapsed ? " is-collapsed" : ""}`;
          shelf.dataset.folder = f.id;
          shelf.innerHTML = `
            <button type="button" class="folder-shelf-head" aria-expanded="${!isCollapsed}">
              <span class="folder-shelf-chevron" aria-hidden="true">${isCollapsed ? "&#9656;" : "&#9662;"}</span>
              <span class="picker-lane-title">${esc(f.label)}</span>
              <span class="mono-label picker-lane-count">${shelfItems.length}</span>
            </button>
            <div class="folder-shelf-collapse"${isCollapsed ? " inert" : ""}><div class="show-grid folder-shelf-grid"></div></div>
          `;
          const headBtn = shelf.querySelector(".folder-shelf-head");
          const grid = shelf.querySelector(".folder-shelf-grid");
          shelfItems.forEach((c) => grid.appendChild(buildShowTile(c)));
          headBtn.addEventListener("click", () => {
            if (collapsedFolderShelves.has(f.id)) collapsedFolderShelves.delete(f.id);
            else collapsedFolderShelves.add(f.id);
            const nowCollapsed = collapsedFolderShelves.has(f.id);
            shelf.classList.toggle("is-collapsed", nowCollapsed);
            grid.parentElement.inert = nowCollapsed;
            headBtn.setAttribute("aria-expanded", String(!nowCollapsed));
            headBtn.querySelector(".folder-shelf-chevron").innerHTML = nowCollapsed ? "&#9656;" : "&#9662;";
            playTone(500, 0.035, "triangle", 0.025);
          });
          body.appendChild(shelf);
        });

        const unfoldered = matches.filter((c) => !assignedIds.has(c.id));
        if (unfoldered.length) {
          const isCollapsed = collapsedFolderShelves.has("__other__");
          const shelf = document.createElement("section");
          shelf.className = `picker-lane folder-shelf${isCollapsed ? " is-collapsed" : ""}`;
          shelf.dataset.folder = "__other__";
          shelf.innerHTML = `
            <button type="button" class="folder-shelf-head" aria-expanded="${!isCollapsed}">
              <span class="folder-shelf-chevron" aria-hidden="true">${isCollapsed ? "&#9656;" : "&#9662;"}</span>
              <span class="picker-lane-title">OTHER ARCHIVES</span>
              <span class="mono-label picker-lane-count">${unfoldered.length}</span>
            </button>
            <div class="folder-shelf-collapse"${isCollapsed ? " inert" : ""}><div class="show-grid folder-shelf-grid"></div></div>
          `;
          const headBtn = shelf.querySelector(".folder-shelf-head");
          const grid = shelf.querySelector(".folder-shelf-grid");
          unfoldered.forEach((c) => grid.appendChild(buildShowTile(c)));
          headBtn.addEventListener("click", () => {
            if (collapsedFolderShelves.has("__other__")) collapsedFolderShelves.delete("__other__");
            else collapsedFolderShelves.add("__other__");
            const nowCollapsed = collapsedFolderShelves.has("__other__");
            shelf.classList.toggle("is-collapsed", nowCollapsed);
            grid.parentElement.inert = nowCollapsed;
            headBtn.setAttribute("aria-expanded", String(!nowCollapsed));
            headBtn.querySelector(".folder-shelf-chevron").innerHTML = nowCollapsed ? "&#9656;" : "&#9662;";
          });
          body.appendChild(shelf);
        }
      } else if (matches.length) {
        const grid = document.createElement("div");
        grid.className = "show-grid";
        matches.forEach((c) => grid.appendChild(buildShowTile(c)));
        body.appendChild(grid);
      }

      if (q && peopleMatches.length) {
        const followingSet = getFollowingSet();
        const pSec = document.createElement("section");
        pSec.className = "picker-lane people-search-lane";
        pSec.innerHTML = `
          <div class="picker-lane-head">
            <h3 class="picker-lane-title">PEOPLE &amp; CREATORS</h3>
            <span class="mono-label picker-lane-count">${peopleMatches.length}</span>
          </div>
          <div class="people-grid"></div>
        `;
        const pGrid = pSec.querySelector(".people-grid");
        peopleMatches.slice(0, 24).forEach(({ person, credits }) => {
          const roles = getPersonRoles(person);
          const isFollowed = followingSet.has(person.id);
          const creditSummary = credits
            .slice(0, 2)
            .map((c) => (c.character ? `${c.showTitle} (${c.character})` : c.showTitle))
            .join(" · ");
          const card = document.createElement("button");
          card.type = "button";
          card.className = "person-card";
          card.innerHTML = `
            ${renderPersonAvatarHtml(person, "person-card-avatar")}
            <div class="person-card-info">
              <span class="person-card-name">${esc(person.name)}</span>
              ${roles.length ? `<span class="person-card-roles">${esc(roles.slice(0, 3).join(" · "))}</span>` : ""}
              ${creditSummary ? `<span class="person-card-credits">${esc(creditSummary)}</span>` : ""}
            </div>
            <span class="person-card-star${isFollowed ? " is-following" : ""}" aria-hidden="true">${isFollowed ? "&#9733;" : "&#9734;"}</span>
          `;
          card.addEventListener("click", () => openPersonModal(person.id));
          pGrid.appendChild(card);
        });
        body.appendChild(pSec);
      }

      if (q && dossierMatches.length) {
        const dSec = document.createElement("section");
        dSec.className = "picker-lane";
        dSec.innerHTML = `
          <div class="picker-lane-head">
            <h3 class="picker-lane-title">MATCHING DOSSIERS</h3>
            <span class="mono-label picker-lane-count">${dossierMatches.length}</span>
          </div>
          <div class="dossier-search-grid"></div>
        `;
        const dGrid = dSec.querySelector(".dossier-search-grid");
        dossierMatches.slice(0, 24).forEach(({ showId, showTitle, entry }) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "dossier-match-card";
          btn.innerHTML = `
            <div class="dossier-match-meta">
              <span class="card-type-pill">${esc(showTitle)}</span>
              <span class="mono-label">${esc(entry.categoryLabel || "")}</span>
            </div>
            <div class="dossier-match-title">${esc(entry.title)}</div>
            <div class="dossier-match-sub">${esc(entry.subtitle || "")}</div>
          `;
          btn.addEventListener("click", () => openShowAndDossier(showId, entry.id));
          dGrid.appendChild(btn);
        });
        body.appendChild(dSec);
      }
      mountCollections(body, "catalog", ".show-grid, .people-grid, .dossier-search-grid, .continue-briefing-grid, .following-grid");
    }

    function focusCatalogPoster(poster) {
      poster.focus({ preventScroll: true });
      poster.closest(".show-tile").scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    function handleCatalogPosterKeys(event) {
      if (event.shiftKey) return;
      const direction = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[event.key];
      const catalog = $("ch-home-body");
      if (!direction || !catalog) return;

      const cover = event.target.closest?.(".show-tile-cover");
      const fromPoster = cover && catalog.contains(cover);
      const fromLanding = [document.body, document.documentElement, $("ch-hub-home-btn")].includes(event.target);
      if (!fromPoster && !fromLanding) return;

      const posters = Array.from(catalog.querySelectorAll(".show-tile-cover"))
        .filter((poster) => !poster.closest("[inert]") && poster.getClientRects().length);
      if (!posters.length) return;

      event.preventDefault();
      if (!fromPoster) {
        focusCatalogPoster(posters[0]);
        return;
      }

      const horizontal = event.key === "ArrowLeft" || event.key === "ArrowRight";
      const current = cover.getBoundingClientRect();
      const rowTolerance = 4; // Hover raises a tile by 2px.
      let closest = null;
      let nearestRow = Infinity;
      let nearestColumn = Infinity;

      for (const poster of posters) {
        if (poster === cover) continue;

        const rect = poster.getBoundingClientRect();
        const rowDelta = rect.top - current.top;
        const columnDelta = (rect.left + rect.width / 2) - (current.left + current.width / 2);
        const rowDistance = horizontal ? 0 : rowDelta * direction;
        const columnDistance = horizontal ? columnDelta * direction : Math.abs(columnDelta);
        const inDirection = horizontal
          ? Math.abs(rowDelta) <= rowTolerance && columnDistance > 0
          : rowDistance > rowTolerance;
        if (!inDirection) continue;

        if (rowDistance < nearestRow - rowTolerance ||
            (Math.abs(rowDistance - nearestRow) <= rowTolerance && columnDistance < nearestColumn)) {
          closest = poster;
          nearestRow = rowDistance;
          nearestColumn = columnDistance;
        }
      }

      if (closest) focusCatalogPoster(closest);
    }

    function renderDirectory() {
      syncDirectoryControls();
      renderDirectoryInto($("ch-picker-spotlight"), $("ch-picker-body"));
      renderDirectoryInto($("ch-home-spotlight"), $("ch-home-body"));
    }

    function syncDirectoryControls() {
      if ($("ch-picker-search") && $("ch-picker-search").value !== pickerQuery) $("ch-picker-search").value = pickerQuery;
      if ($("ch-home-search") && $("ch-home-search").value !== pickerQuery) $("ch-home-search").value = pickerQuery;
      ["ch-medium-group", "ch-home-medium-group"].forEach((gid) => {
        const g = $(gid);
        if (g) Array.from(g.children).forEach((x) => x.classList.toggle("active", x.dataset.medium === pickerMedium));
      });
      ["ch-status-group", "ch-home-status-group"].forEach((gid) => {
        const g = $(gid);
        if (g) Array.from(g.children).forEach((x) => x.classList.toggle("active", x.dataset.status === pickerStatus));
      });
      ["ch-picker-sort-group", "ch-home-sort-group"].forEach((gid) => {
        const g = $(gid);
        if (g) Array.from(g.children).forEach((x) => x.classList.toggle("active", x.dataset.sort === pickerSort));
      });
    }

    let hubHomeActive = false;
    function enterHubHome(pushHistory = true, preserveRoute = false) {
      if (cfg.showHubBar === false) return;
      cancelArchiveRequest();
      closeModal(true);
      if (boardFullscreen) setBoardFullscreen(false);
      hubHomeActive = true;
      const shell = root.querySelector(".app-shell");
      if (shell) shell.classList.add("is-hub-home");
      if ($("ch-hub-home")) $("ch-hub-home").classList.remove("hidden");
      if ($("ch-picker-modal")) $("ch-picker-modal").classList.add("hidden");
      if ($("ch-hub-back-btn")) $("ch-hub-back-btn").classList.add("hidden");
      if ($("ch-open-trailer")) $("ch-open-trailer").classList.add("hidden");
      if ($("ch-btn-credits")) $("ch-btn-credits").classList.add("hidden");
      if ($("ch-btn-watchlist")) $("ch-btn-watchlist").classList.add("hidden");
      if ($("ch-share-show")) $("ch-share-show").classList.add("hidden");
      if ($("ch-parent-series-wrap")) $("ch-parent-series-wrap").classList.add("hidden");
      if ($("ch-open-about")) $("ch-open-about").classList.remove("hidden");
      document.title = cfg.hubTitle || `${cfg.hubLogo || "CLOCK-HUB"} // ${cfg.hubTag || "DIRECTORY"}`;
      if (cfg.queryParam && !preserveRoute) {
        try {
          const u = new URL(window.location.href);
          u.searchParams.delete(cfg.queryParam);
          u.searchParams.delete("card");
          u.searchParams.delete("view");
          u.searchParams.delete("season");
          if (pushHistory) window.history.pushState({ hubHome: true }, "", u.toString());
          else window.history.replaceState({ hubHome: true }, "", u.toString());
        } catch {}
      }
      renderDirectory();
      renderAbout();
      window.scrollTo(0, 0);
    }

    function renderAbout() {
      const about = cfg.about;
      const box = $("ch-hub-about");
      const modalBody = $("ch-about-modal-body");
      if (!about) {
        if (box) box.classList.add("hidden");
        return;
      }

      if (box) {
        const highlights = (about.highlights || [])
          .map((h) => `<div class="hub-about-chip"><span class="hub-about-chip-title">${h.title}</span><span class="hub-about-chip-desc">${h.text}</span></div>`)
          .join("");
        box.classList.remove("hidden");
        box.innerHTML = `
          <div class="hub-about-head">
            <div>
              <span class="card-type-pill">${about.pill || "ABOUT"}</span>
              <h2 class="hub-about-title">${about.title || "ABOUT THIS HUB"}</h2>
            </div>
            ${about.sections && about.sections.length ? `<button type="button" class="util-btn hub-about-more" id="ch-about-more">${about.moreLabel || "READ FULL BRIEFING &#8594;"}</button>` : ""}
          </div>
          <p class="hub-about-desc">${about.description || ""}</p>
          ${highlights ? `<div class="hub-about-grid">${highlights}</div>` : ""}
        `;
        const moreBtn = $("ch-about-more");
        if (moreBtn) moreBtn.addEventListener("click", openAbout);
      }

      if (modalBody) {
        const sectionsHtml = (about.sections || [])
          .map(
            (s) => `<div class="about-section">
              <h3 class="about-section-title">${s.title}</h3>
              <p class="about-section-body">${s.body}</p>
            </div>`
          )
          .join("");
        modalBody.innerHTML = `
          <div class="about-modal-head">
            <span class="card-type-pill">${about.pill || "ABOUT"}</span>
            <h2 class="modal-title">${about.modalTitle || about.title || "ABOUT THIS HUB"}</h2>
            <p class="about-modal-lead">${about.description || ""}</p>
          </div>
          <div class="about-sections-grid">${sectionsHtml}</div>
        `;
      }
    }

    function openAbout() {
      renderAbout();
      const modal = $("ch-about-modal");
      if (modal) {
        modal.classList.remove("hidden");
        playTone(560, 0.05, "triangle", 0.03);
      }
    }

    function exitHubHome() {
      hubHomeActive = false;
      const shell = root.querySelector(".app-shell");
      if (shell) shell.classList.remove("is-hub-home");
      if ($("ch-hub-home")) $("ch-hub-home").classList.add("hidden");
      if ($("ch-hub-back-btn") && cfg.hubHome !== false) $("ch-hub-back-btn").classList.remove("hidden");
      if ($("ch-share-show")) $("ch-share-show").classList.remove("hidden");
      if ($("ch-open-about")) $("ch-open-about").classList.add("hidden");
    }

    if ($("ch-about-close")) $("ch-about-close").addEventListener("click", () => $("ch-about-modal").classList.add("hidden"));
    if ($("ch-about-modal")) {
      $("ch-about-modal").addEventListener("click", (e) => {
        if (e.target === $("ch-about-modal")) $("ch-about-modal").classList.add("hidden");
      });
    }

    if ($("ch-btn-watchlist")) {
      $("ch-btn-watchlist").addEventListener("click", () => {
        if (activeItem) openWatchlistModal(activeItem.id);
      });
    }
    if ($("ch-watchlist-close")) $("ch-watchlist-close").addEventListener("click", closeWatchlistModal);
    if ($("ch-watchlist-modal")) {
      $("ch-watchlist-modal").addEventListener("click", (e) => {
        if (e.target === $("ch-watchlist-modal")) closeWatchlistModal();
      });
    }
    if ($("ch-wl-modal-create") && $("ch-wl-modal-input")) {
      const submitModalWatchlist = () => {
        if (!watchlistModalShowId) return;
        const created = createCustomWatchlist($("ch-wl-modal-input").value, watchlistModalShowId);
        if (!created) return;
        $("ch-wl-modal-input").value = "";
        renderWatchlistModalList();
        if (activeItem && activeItem.id === watchlistModalShowId) updateHeaderWatchlistBtn(watchlistModalShowId);
        renderDirectory();
        playTone(660, 0.05, "triangle", 0.035);
      };
      $("ch-wl-modal-create").addEventListener("click", submitModalWatchlist);
      $("ch-wl-modal-input").addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submitModalWatchlist();
        }
      });
    }

    if (cfg.showHubBar !== false) {
      if ($("ch-open-about")) $("ch-open-about").addEventListener("click", openAbout);
      if ($("ch-hub-home-btn")) {
        $("ch-hub-home-btn").addEventListener("click", () => {
          if (!hubHomeActive || (canFetchShow && !$("ch-archive-status").hidden)) {
            enterHubHome(true);
            playTone(520, 0.05, "triangle", 0.04);
          }
        });
      }
      if ($("ch-hub-back-btn")) {
        $("ch-hub-back-btn").addEventListener("click", () => {
          enterHubHome(true);
          playTone(520, 0.05, "triangle", 0.04);
        });
      }
      $("ch-open-picker").addEventListener("click", () => { renderDirectory(); $("ch-picker-modal").classList.remove("hidden"); $("ch-picker-search").focus(); });
      $("ch-picker-close").addEventListener("click", () => $("ch-picker-modal").classList.add("hidden"));
      $("ch-picker-modal").addEventListener("click", (e) => { if (e.target === $("ch-picker-modal")) $("ch-picker-modal").classList.add("hidden"); });
      ["ch-picker-search", "ch-home-search"].forEach((sid) => {
        if ($(sid)) $(sid).addEventListener("input", (e) => { pickerQuery = e.target.value; renderDirectory(); });
      });
      if ($("ch-share-show")) {
        $("ch-share-show").addEventListener("click", () => {
          if (!activeItem) return;
          copyShareUrl(buildShareUrl(activeItem.id), `${activeItem.title} LINK COPIED`);
          playTone(580, 0.04, "sine", 0.03);
        });
      }
      if ($("ch-open-trailer")) {
        $("ch-open-trailer").addEventListener("click", () => {
          if (!activeItem) return;
          const catEntry = (cfg.catalog || []).find((c) => c.id === activeItem.id);
          const trailer = activeItem.trailerUrl || activeItem.trailerId || (catEntry && (catEntry.trailerUrl || catEntry.trailerId));
          if (trailer) openTheater(activeItem.title, trailer);
        });
      }
      ["ch-medium-group", "ch-home-medium-group"].forEach((gid) => {
        if ($(gid)) {
          Array.from($(gid).children).forEach((b) => b.addEventListener("click", () => {
            pickerMedium = b.dataset.medium;
            renderDirectory();
          }));
        }
      });
      ["ch-status-group", "ch-home-status-group"].forEach((gid) => {
        if ($(gid)) {
          Array.from($(gid).children).forEach((b) => b.addEventListener("click", () => {
            pickerStatus = b.dataset.status;
            renderDirectory();
          }));
        }
      });
      ["ch-picker-sort-group", "ch-home-sort-group"].forEach((gid) => {
        if ($(gid)) {
          Array.from($(gid).children).forEach((b) => b.addEventListener("click", () => {
            pickerSort = b.dataset.sort;
            renderDirectory();
          }));
        }
      });
    }

    function applyTheme(themeId) {
      document.documentElement.setAttribute("data-theme", themeId);
      if (activeItem) localStorage.setItem(`${prefix}_theme_${activeItem.id}`, themeId);
      Array.from($("ch-theme-switcher").children).forEach((b) => b.classList.toggle("active", b.dataset.themeChoice === themeId));
    }

    function updateTzReadout() {
      const tz = $("ch-tz-select").value;
      const dt = new Date(targetTime);
      try {
        const opts = {
          weekday: "short", month: "short", day: "numeric", year: "numeric",
          hour: "2-digit", minute: "2-digit", timeZoneName: "short",
        };
        if (tz !== "local") opts.timeZone = tz;
        $("ch-tz-readout").textContent = `TARGET TIME: ${new Intl.DateTimeFormat(undefined, opts).format(dt)}`;
      } catch {
        $("ch-tz-readout").textContent = `TARGET TIME: ${dt.toLocaleString()}`;
      }
    }

    function renderSecondaryClocks() {
      const wrap = $("ch-secondary-clocks");
      if (!wrap || !activeItem) return;
      wrap.innerHTML = "";
      const currentKey = $("ch-preset-select").value;
      const now = Date.now();
      Object.entries(activeItem.presets || {}).forEach(([k, v]) => {
        if (k === currentKey) return;
        const diff = new Date(v.iso).getTime() - now;
        if (diff <= 0) return;
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff / 3600000) % 24);
        const shortLabel = v.label.split("//")[0].trim();
        const btn = document.createElement("button");
        btn.className = "secondary-pill";
        btn.textContent = `${shortLabel}: ${d}D ${pad2(h)}H`;
        btn.title = `Switch main clock to ${v.label}`;
        btn.addEventListener("click", () => {
          $("ch-preset-select").value = k;
          localStorage.setItem(`${prefix}_preset_${activeItem.id}`, k);
          loadTargetTime(k); updateCountdown();
          playTone(580, 0.05);
        });
        wrap.appendChild(btn);
      });
    }

    const savedTz = localStorage.getItem(`${prefix}_tz`) || "local";
    if ($("ch-tz-select").querySelector(`option[value="${savedTz}"]`)) $("ch-tz-select").value = savedTz;
    $("ch-tz-select").addEventListener("change", (e) => {
      localStorage.setItem(`${prefix}_tz`, e.target.value);
      updateTzReadout();
    });

    // A date picked just now is shown even if it has passed. A saved one gives way to the next date.
    let datePicked = false;
    function loadTargetTime(chosen) {
      datePicked = Boolean(chosen);
      const fallback = activeItem.mode === "archive" ? "archive" : currentPreset(activeItem);
      let mode = chosen || localStorage.getItem(`${prefix}_preset_${activeItem.id}`) || fallback;
      const saved = activeItem.presets?.[mode];
      if (!chosen && saved && new Date(saved.iso).getTime() <= Date.now()) mode = fallback;
      const savedCustom = localStorage.getItem(`${prefix}_custom_${activeItem.id}`) || "2026-12-31T20:00";
      const ps = $("ch-preset-select");
      ps.value = ps.querySelector(`option[value="${mode}"]`) ? mode : fallback;
      $("ch-custom-dt").value = savedCustom;

      const passed = activeItem.mode !== "archive" && ps.value !== "custom" &&
        new Date(activeItem.presets?.[ps.value]?.iso).getTime() <= Date.now();
      const isArchiveBanner = passed || (activeItem.mode === "archive" && ps.value !== "custom");
      $("ch-archive-banner").classList.toggle("hidden", !isArchiveBanner);
      $("ch-clock-grid").classList.toggle("hidden", isArchiveBanner);
      $("ch-countdown-hud").querySelector(".incursion-meter").classList.toggle("hidden", isArchiveBanner);
      $("ch-tz-readout").classList.toggle("hidden", isArchiveBanner);
      $("ch-tz-select").classList.toggle("hidden", isArchiveBanner);
      $("ch-btn-cal").classList.toggle("hidden", isArchiveBanner);

      if (isArchiveBanner) {
        $("ch-custom-dt").classList.add("hidden");
        const st = passed ? {
          status: activeItem.medium === "film" ? "RELEASED" : "PREMIERED",
          span: new Date(activeItem.presets[ps.value].iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }).toUpperCase(),
        } : activeItem.archiveStats || {};
        $("ch-arch-status").textContent = st.status || "SERIES COMPLETE";
        $("ch-arch-span").textContent = st.span || "";
        const statsEl = $("ch-arch-stats");
        statsEl.innerHTML = "";
        [st.seasons, st.episodes, st.network].filter(Boolean).forEach((val) => {
          const sp = document.createElement("span");
          sp.className = "archive-stat-chip";
          sp.textContent = val;
          statsEl.appendChild(sp);
        });
        $("ch-phase-tag").textContent = activeItem.phaseLabels?.[passed ? "arrived" : "archive"] || (passed ? "ARRIVED" : "ARCHIVE MODE");
        $("ch-countdown-hud").classList.remove("arrived");
        $("ch-secondary-clocks").innerHTML = "";
        if (passed) renderSecondaryClocks();
        return;
      }

      if (ps.value === "custom") {
        $("ch-custom-dt").classList.remove("hidden");
        targetTime = new Date(savedCustom).getTime() || Date.now();
      } else {
        $("ch-custom-dt").classList.add("hidden");
        const p = activeItem.presets[ps.value];
        targetTime = p ? new Date(p.iso).getTime() : Date.now();
      }
      updateTzReadout();
      renderSecondaryClocks();
    }

    function updateCountdown() {
      if (!activeItem) return;
      if (!$("ch-archive-banner").classList.contains("hidden")) return;
      // Move on when the date passes while the page is open.
      if (!datePicked && targetTime <= Date.now() && $("ch-preset-select").value !== "custom") {
        loadTargetTime();
        if (!$("ch-archive-banner").classList.contains("hidden")) return;
      }
      const now = Date.now();
      const diff = Math.max(0, targetTime - now);
      const vals = {
        days: pad2(Math.floor(diff / 86400000)),
        hours: pad2(Math.floor((diff / 3600000) % 24)),
        minutes: pad2(Math.floor((diff / 60000) % 60)),
        seconds: pad2(Math.floor((diff / 1000) % 60)),
      };
      ["days", "hours", "minutes", "seconds"].forEach((k) => {
        if (prevValues[k] !== vals[k]) {
          prevValues[k] = vals[k];
          const el = $(`cd-${k}`);
          el.textContent = vals[k];
          const card = el.closest(".digit-card");
          if (card) { card.classList.remove("tick"); void card.offsetWidth; card.classList.add("tick"); setTimeout(() => card.classList.remove("tick"), 240); }
        }
      });
      const days = Number(vals.days);
      const pl = activeItem.phaseLabels || {};
      if (diff === 0) { $("ch-phase-tag").textContent = pl.arrived || "ARRIVED"; $("ch-countdown-hud").classList.add("arrived"); }
      else if (days <= 3) { $("ch-phase-tag").textContent = pl.imminent || "IMMINENT"; $("ch-countdown-hud").classList.remove("arrived"); }
      else { $("ch-phase-tag").textContent = pl.default || "APPROACHING"; $("ch-countdown-hud").classList.remove("arrived"); }

      const span = Math.max(1, targetTime - epochTime);
      const pct = (Math.min(span, Math.max(0, now - epochTime)) / span) * 100;
      $("ch-meter-fill").style.width = `${pct.toFixed(2)}%`;
      $("ch-meter-pct").textContent = `${pct.toFixed(2)}%`;
    }

    $("ch-preset-select").addEventListener("change", (e) => {
      localStorage.setItem(`${prefix}_preset_${activeItem.id}`, e.target.value);
      loadTargetTime(e.target.value); updateCountdown();
    });
    $("ch-custom-dt").addEventListener("change", (e) => {
      if (e.target.value) { localStorage.setItem(`${prefix}_custom_${activeItem.id}`, e.target.value); loadTargetTime(); updateCountdown(); }
    });
    $("ch-btn-cal").addEventListener("click", () => {
      if (!activeItem) return;
      const dt = new Date(targetTime);
      const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const end = new Date(dt.getTime() + 3600000);
      const presetOpt = $("ch-preset-select").selectedOptions[0];
      const summary = `${activeItem.title} — ${presetOpt ? presetOpt.textContent : "Milestone"}`;
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//ClockHub//EN",
        "BEGIN:VEVENT",
        `UID:${activeItem.id}-${targetTime}@clockhub`,
        `DTSTAMP:${fmt(new Date())}`,
        `DTSTART:${fmt(dt)}`,
        `DTEND:${fmt(end)}`,
        `SUMMARY:${summary}`,
        `DESCRIPTION:${activeItem.subtitle || ""}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${activeItem.id}-countdown.ics`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("CALENDAR EVENT (.ICS) DOWNLOADED");
      playTone(680, 0.06, "triangle", 0.04);
    });
    function tickLiveBadges() {
      document.querySelectorAll(".spotlight-countdown[data-iso], .ep-countdown[data-iso]").forEach((el) => {
        const iso = el.getAttribute("data-iso");
        if (iso) el.textContent = formatLiveCountdown(iso);
      });
    }
    if (!cfg.preview) setInterval(() => {
      updateCountdown();
      tickLiveBadges();
    }, 1000);

    function initFilters() {
      const entries = getEntries(activeItem);
      ["ch-filter-pills", "ch-board-filter-pills"].forEach((id) => {
        const group = $(id);
        group.replaceChildren();
        activeItem.categories.forEach((cat) => {
          const count = cat.id === "all" ? entries.length : entries.filter((d) => d.type === cat.id).length;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "filter-btn";
          btn.dataset.filter = cat.id;
          btn.innerHTML = `${esc(cat.label)} <span class="count-badge">${count}</span>`;
          btn.addEventListener("click", () => {
            currentCategory = cat.id;
            applyFilters();
            playTone(540, 0.04);
          });
          group.appendChild(btn);
        });
      });
      const sf = $("ch-sector-select");
      sf.innerHTML = `<option value="all">${cfg.sectorLabel || "ALL ZONES"}</option>`;
      const sectorSet = new Set();
      entries.forEach((d) => {
        getFilterSectors(d).forEach(sector => sectorSet.add(sector));
        (d.variants || []).forEach((v) => { if (v.eraMatch) sectorSet.add(v.eraMatch); });
      });
      Array.from(sectorSet).forEach((s) => {
        const opt = document.createElement("option"); opt.value = s; opt.textContent = s; sf.appendChild(opt);
      });
    }

    const boardContextFilters = [
      { id: "ch-board-clear-search", label: () => searchQuery.trim(), name: "Search", clear: () => { searchQuery = ""; $("ch-search").value = ""; } },
      { id: "ch-board-clear-sector", label: () => currentSector === "all" ? "" : currentSector, name: "Zone", clear: () => { currentSector = "all"; $("ch-sector-select").value = "all"; } },
      { id: "ch-board-clear-signal", label: () => cfg.gateMode === "signal" && gateValue > 1 ? String(gateValue) : "", name: "Signal", clear: () => { gateValue = 1; $("ch-gate-select").value = "1"; } },
    ];

    function syncFilterControls() {
      ["ch-filter-pills", "ch-board-filter-pills"].forEach((id) => {
        $(id).querySelectorAll("button").forEach((btn) => {
          const selected = btn.dataset.filter === currentCategory;
          btn.classList.toggle("active", selected);
          btn.setAttribute("aria-pressed", String(selected));
        });
      });
      $("ch-btn-pinned").setAttribute("aria-pressed", String(pinnedOnly));
      $("ch-board-pinned").setAttribute("aria-pressed", String(pinnedOnly));

      let hasContext = false;
      boardContextFilters.forEach(({ id, label, name }) => {
        const value = label();
        const button = $(id);
        button.classList.toggle("hidden", !value);
        button.textContent = value ? `${name}: ${value} ×` : "";
        button.setAttribute("aria-label", `Clear ${name.toLowerCase()} filter`);
        hasContext ||= Boolean(value);
      });
      $("ch-board-filter-context").classList.toggle("hidden", !hasContext);
    }

    function applyFilters(preferredId) {
      syncFilterControls();
      const q = searchQuery.trim().toLowerCase();
      const pins = getPinnedSet();
      filteredEntries = getEntries(activeItem).filter((d) => {
        const mCat = currentCategory === "all" || d.type === currentCategory;
        const matchVariantEra = (d.variants || []).find((v) => v.eraMatch === currentSector);
        if (currentSector !== "all" && matchVariantEra) {
          selectedVariants[d.id] = matchVariantEra.id;
        }
        const mSec = currentSector === "all" || getFilterSectors(d).includes(currentSector) || Boolean(matchVariantEra);
        const mSig = cfg.gateMode === "signal" ? (d.signalLevel || 1) >= gateValue : true;
        const mPin = !pinnedOnly || pins.has(d.id);
        const mQ = !q || d.title.toLowerCase().includes(q) || (d.subtitle || "").toLowerCase().includes(q) || (d.summary || "").toLowerCase().includes(q) || getSector(d).toLowerCase().includes(q);
        return mCat && mSec && mSig && mPin && mQ;
      });
      activeIndex = preferredId ? Math.max(0, filteredEntries.findIndex(entry => entry.id === preferredId)) : 0;
      renderCurrentView();
    }

    function resetFilters() {
      currentCategory = "all"; currentSector = "all"; searchQuery = ""; pinnedOnly = false;
      $("ch-sector-select").value = "all"; $("ch-search").value = "";
      if (cfg.gateMode === "signal" && $("ch-gate-select")) { gateValue = 1; $("ch-gate-select").value = "1"; }
      applyFilters();
    }

    boardContextFilters.forEach(({ id, clear }) => {
      $(id).addEventListener("click", () => {
        clear();
        applyFilters();
        $("ch-board-filter-pills").querySelector(".active")?.focus();
      });
    });
    $("ch-board-show-pins").addEventListener("click", () => {
      currentCategory = "all";
      boardContextFilters.forEach(({ label, clear }) => { if (label()) clear(); });
      applyFilters();
      $("ch-board-pinned").focus();
    });

    $("ch-sector-select").addEventListener("change", (e) => { currentSector = e.target.value; applyFilters(); });
    $("ch-search").addEventListener("input", (e) => { searchQuery = e.target.value; applyFilters(); });
    $("ch-reset").addEventListener("click", resetFilters);

    let undoProgress = null;
    let episodeSelection = null;
    let orderSelection = null;

    function appendOrderSelection(toolbar, render, entries, readProgress = getWatchedOrderSet) {
      const add = (label, action, disabled = false) => {
        const button = document.createElement("button");
        button.className = "util-btn";
        button.textContent = label;
        button.disabled = disabled;
        button.onclick = action;
        toolbar.append(button);
      };
      add(orderSelection ? "Cancel selection" : "Select titles", () => {
        orderSelection = orderSelection ? null : new Set();
        render();
      });
      if (!orderSelection) return;
      const keys = [...new Set(entries)].filter(key => orderSelection.has(key));
      for (const watched of [true, false]) {
        add(watched ? "Mark selected watched" : "Mark selected unwatched", () => {
          bulkProgress(readProgress, saveWatchedOrderSet, keys, watched, render);
        }, !keys.length);
      }
    }

    function appendOrderCheckbox(card, key, render) {
      if (!orderSelection) return;
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.dataset.orderSelection = key;
      input.checked = orderSelection.has(key);
      label.append(input, " Select title");
      input.onchange = () => {
        if (input.checked) orderSelection.add(key);
        else orderSelection.delete(key);
        render();
        const replacement = [...document.querySelectorAll("[data-order-selection]")]
          .find(option => option.getClientRects().length && option.dataset.orderSelection === key);
        replacement?.focus({ preventScroll: true });
      };
      card.append(label);
    }

    function bulkProgress(read, write, keys, watched, render) {
      const id = activeItem.id;
      const before = read(id);
      const after = new Set(before);
      keys.forEach(key => watched ? after.add(key) : after.delete(key));
      write(id, after);
      undoProgress = () => {
        const current = read(id);
        keys.forEach(key => {
          if (before.has(key) === after.has(key)) return;
          if (before.has(key)) current.add(key);
          else current.delete(key);
        });
        write(id, current);
      };
      render();
    }

    function undoProgressButton(container, render) {
      if (!undoProgress) return;
      const button = document.createElement("button");
      button.className = "util-btn";
      button.textContent = "Undo progress change";
      button.onclick = () => {
        undoProgress();
        undoProgress = null;
        render();
      };
      container.append(button);
    }

    function nextUnwatchedEpisode(item) {
      const watched = getWatchedEpisodesSet(item.id);
      if (!watched.size) return null;
      const sequence = [...(item.seasons || [])].sort((a, b) => (a.season || a.number || 1) - (b.season || b.number || 1))
        .flatMap(season => (season.episodes || []).map((episode, index) => {
          const number = season.season || season.number || 1;
          return { episode, season: number, code: episode.code || `S${pad2(number)}E${pad2(episode.episode || episode.number || index + 1)}` };
        }));
      const lastWatched = sequence.findLastIndex(entry => watched.has(entry.code));
      if (lastWatched === -1) return null;
      const next = sequence[lastWatched + 1];
      return next && (!next.episode.airdate || Date.parse(next.episode.airdate) <= Date.now()) ? next : null;
    }

    function continueWatching(item, next) {
      const open = () => {
        selectEpisodeSeason(next.season);
        const row = $("ch-ep-list")?.querySelector(`[data-episode-code="${CSS.escape(next.code)}"]`);
        row?.querySelector(".ep-watch-btn")?.focus({ preventScroll: true });
        row?.scrollIntoView({ block: "nearest" });
      };
      if (activeItem?.id === item.id && !hubHomeActive) open();
      else loadItem(item.id, false, hubHomeActive, open);
    }

    function renderEpisodes() {
      const container = $("ch-episodes");
      if (!container || !activeItem) return;
      const seasons = Array.isArray(activeItem.seasons) ? activeItem.seasons : [];
      if (!seasons.length) {
        container.innerHTML = `<p class="mono-label picker-empty">NO EPISODE GUIDE AVAILABLE</p>`;
        return;
      }
      const getSNum = (s) => s.season || s.number || 1;
      if (activeSeasonNum === null || !seasons.some((s) => getSNum(s) === activeSeasonNum)) {
        activeSeasonNum = getSNum(seasons[0]);
      }
      const currentSeasonObj = seasons.find((s) => getSNum(s) === activeSeasonNum) || seasons[0];
      const sNum = getSNum(currentSeasonObj);
      const episodes = Array.isArray(currentSeasonObj.episodes) ? currentSeasonObj.episodes : [];
      const watchedSet = getWatchedEpisodesSet(activeItem.id);
      const syncOn = getSyncSpoiler();
      const next = nextUnwatchedEpisode(activeItem);

      const watchedInSeason = episodes.filter((ep, i) => {
        const epNum = ep.episode || ep.number || (i + 1);
        const code = ep.code || `S${pad2(sNum)}E${pad2(epNum)}`;
        return watchedSet.has(code);
      }).length;
      const pct = episodes.length ? Math.round((watchedInSeason / episodes.length) * 100) : 0;

      $("ch-counter").textContent = `${pad2(episodes.length)} EPISODES`;

      const tabsHtml = seasons.map((s) => {
        const num = getSNum(s);
        return `<button type="button" class="util-btn ep-season-tab${num === sNum ? " active" : ""}" data-season="${num}">S${num}</button>`;
      }).join("");

      const viewingGuide = (activeItem.viewingGuide || []).filter(note => !isLocked(note));
      container.innerHTML = `
        ${viewingGuide.length ? `<details class="ep-card"><summary>WATCH ORDER &amp; EDITION NOTES</summary><ol>${viewingGuide.map(({ title, note }) => `<li><strong>${esc(title)}</strong> — ${esc(note)}</li>`).join("")}</ol></details>` : ""}
        <div class="ep-toolbar">
          <div class="view-toggle ep-season-tabs" role="tablist" aria-label="Seasons">${tabsHtml}</div>
          <div class="ep-progress-wrap">
            <span class="mono-label ep-progress-label">${watchedInSeason} / ${episodes.length} WATCHED</span>
            <div class="ep-progress-track"><div class="ep-progress-fill" style="width:${pct}%"></div></div>
          </div>
          <button type="button" class="util-btn ep-sync-btn${syncOn ? " active" : ""}" id="ch-ep-sync" aria-pressed="${syncOn}" title="Automatically adjust Spoiler Guard to your highest watched season">SYNC SPOILER GUARD</button>
        </div>
        ${next ? `<button type="button" class="util-btn" id="ch-continue-watching">Continue watching · ${esc(next.code)}</button>` : ""}
        <div class="ep-list" id="ch-ep-list"></div>
        <div class="ep-footer mono-label">Episode schedule metadata via TVMaze (CC BY-SA 4.0)</div>
      `;

      container.querySelector("#ch-continue-watching")?.addEventListener("click", () => continueWatching(activeItem, next));
      container.querySelectorAll(".ep-season-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSeasonNum = Number(btn.dataset.season);
          episodeSelection = null;
          renderEpisodes();
          playTone(540, 0.04);
        });
      });

      const syncBtn = container.querySelector("#ch-ep-sync");
      if (syncBtn) {
        syncBtn.addEventListener("click", () => {
          const next = !getSyncSpoiler();
          setSyncSpoiler(next);
          if (next) syncSpoilerFromWatched();
          renderEpisodes();
          playTone(next ? 640 : 480, 0.045, "triangle", 0.03);
        });
      }

      const eligible = episodes.flatMap((ep, idx) => {
        const date = Date.parse(ep.airDate || ep.airdate || "");
        return date > Date.now() ? [] : [ep.code || `S${pad2(sNum)}E${pad2(ep.episode || ep.number || idx + 1)}`];
      });
      const toolbar = container.querySelector(".ep-toolbar");
      const remaining = eligible.filter(code => !watchedSet.has(code));
      const update = (keys, watched) => bulkProgress(
        getWatchedEpisodesSet, saveWatchedEpisodesSet, keys, watched, renderEpisodes
      );
      const addAction = (label, action, disabled = false) => {
        const button = document.createElement("button");
        button.className = "util-btn";
        button.textContent = label;
        button.disabled = disabled;
        button.onclick = action;
        toolbar.append(button);
        return button;
      };
      addAction(`Mark remaining ${remaining.length} watched`, () => update(remaining, true), !remaining.length);
      addAction(episodeSelection ? "Cancel selection" : "Select episodes", () => {
        episodeSelection = episodeSelection ? null : new Set();
        renderEpisodes();
      });
      if (episodeSelection) {
        const selected = eligible.filter(code => episodeSelection.has(code));
        addAction("Mark selected watched", () => update(selected, true), !selected.length);
        addAction("Mark selected unwatched", () => update(selected, false), !selected.length);
      }
      undoProgressButton(toolbar, renderEpisodes);

      const listEl = container.querySelector("#ch-ep-list");
      const allEntries = getEntries(activeItem);
      const now = Date.now();

      episodes.forEach((ep, i) => {
        const epNum = ep.episode || ep.number || (i + 1);
        const code = ep.code || `S${pad2(sNum)}E${pad2(epNum)}`;
        const isWatched = watchedSet.has(code);
        const airDate = ep.airDate || ep.airdate || "";
        const airTs = airDate ? new Date(airDate).getTime() : NaN;
        const isFuture = Number.isFinite(airTs) && airTs > now;
        const summaryText = ep.summary || ep.synopsis || "";
        const isEpisodeSpoiled = isLocked({ minSeason: Math.max(sNum, ep.minSeason || 1) });
        const dossierIds = Array.isArray(ep.dossiers) ? ep.dossiers : [];

        const card = document.createElement("article");
        card.dataset.episodeNumber = String(epNum);
        card.tabIndex = -1;
        card.className = `ep-card${isWatched ? " is-watched" : ""}${isEpisodeSpoiled ? " is-spoiled" : ""}`;

        const chipsHtml = !isEpisodeSpoiled && dossierIds.length
          ? `<div class="ep-dossiers">${dossierIds.map((did) => {
              const target = allEntries.find((x) => x.id === did);
              if (!target || isLocked(resolveEntry(target))) return "";
              return `<button type="button" class="connection-chip ep-dossier-chip" data-dossier="${esc(did)}">${esc(target.title)} &rarr;</button>`;
            }).join("")}</div>`
          : "";

        card.innerHTML = `
          <div class="ep-card-head">
            <div class="ep-card-meta">
              <span class="card-type-pill">${esc(code)}</span>
              ${airDate ? `<span class="meta-badge">${esc(airDate)}</span>` : ""}
              ${isFuture ? `<span class="meta-badge ep-countdown" data-iso="${esc(airDate)}">${esc(formatLiveCountdown(airDate))}</span>` : ""}
            </div>
            <button type="button" class="util-btn ep-watch-btn${isWatched ? " active" : ""}" aria-pressed="${isWatched}">${isWatched ? "&#10003; WATCHED" : "MARK WATCHED"}</button>
          </div>
          <h3 class="ep-card-title">${isEpisodeSpoiled ? "[REDACTED — SPOILER GUARD]" : esc(ep.title || `Episode ${epNum}`)}</h3>
          <p class="ep-card-summary">${isEpisodeSpoiled ? "[REDACTED — SPOILER GUARD]" : esc(summaryText)}</p>
          ${chipsHtml}
        `;

        if (episodeSelection && eligible.includes(code)) {
          const label = document.createElement("label");
          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.checked = episodeSelection.has(code);
          checkbox.dataset.episodeSelection = code;
          label.append(checkbox, ` Select ${code}`);
          checkbox.onchange = () => {
            if (checkbox.checked) episodeSelection.add(code);
            else episodeSelection.delete(code);
            renderEpisodes();
            [...container.querySelectorAll("[data-episode-selection]")]
              .find(input => input.dataset.episodeSelection === code)?.focus({ preventScroll: true });
          };
          card.querySelector(".ep-card-head").append(label);
        }

        card.dataset.episodeCode = code;
        card.querySelector(".ep-watch-btn").addEventListener("click", () => {
          const set = getWatchedEpisodesSet(activeItem.id);
          if (set.has(code)) set.delete(code);
          else set.add(code);
          saveWatchedEpisodesSet(activeItem.id, set);
          if (getSyncSpoiler()) syncSpoilerFromWatched();
          renderEpisodes();
          playTone(set.has(code) ? 660 : 460, 0.045, "triangle", 0.03);
        });

        card.querySelectorAll(".ep-dossier-chip").forEach((chip) => {
          chip.addEventListener("click", () => {
            const did = chip.dataset.dossier;
            const target = allEntries.find((x) => x.id === did);
            if (target && !isLocked(resolveEntry(target))) {
              openModal(target);
            }
          });
        });

        listEl.appendChild(card);
      });
      mountCollections(container, "episodes", "#ch-ep-list");
    }

    function normalizeWoPriority(p) {
      return String(p || "").trim().toLowerCase().replace(/[\s_]+/g, "-");
    }

    function normalizeWoMedium(m) {
      const s = String(m || "").trim().toLowerCase();
      if (s.includes("series") || s.includes("tv") || s.includes("show")) return "series";
      return "film";
    }

    function appendWatchBoardShortcut(toolbar, branch = "") {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "util-btn";
      button.textContent = "Open Watch Order Board";
      button.onclick = () => {
        boardWatchMode = true;
        if (boardWatchBranch !== branch) {
          boardWatchBranch = branch;
          boardWatchPan = null;
        }
        setViewMode("board");
        const canvas = $("ch-board-watch-panel").querySelector(".board-watch-canvas");
        canvas?.focus({ preventScroll: true });
        canvas?.scrollIntoView({ block: "nearest" });
      };
      toolbar.append(button);
    }

    function renderWatchOrder() {
      const container = $("ch-episodes");
      if (!container || !activeItem) return;
      container.setAttribute("aria-label", activeItem.watchOrderLabel || "Watch Order");
      const orderList = Array.isArray(activeItem.watchOrder) ? activeItem.watchOrder : [];
      if (!orderList.length) {
        container.innerHTML = `<p class="mono-label picker-empty">NO WATCH ORDER AVAILABLE</p>`;
        return;
      }

      const watchedSet = getWatchedOrderSet(activeItem.id);
      const getEntryKey = (entry, idx) => String(entry.id || entry.order || idx + 1);

      const essentialItems = orderList.filter((e) => normalizeWoPriority(e.priority) === "essential");
      const essentialWatched = essentialItems.filter((e) => {
        const origIdx = orderList.indexOf(e);
        return watchedSet.has(getEntryKey(e, origIdx));
      }).length;
      const totalWatched = orderList.filter((e, i) => watchedSet.has(getEntryKey(e, i))).length;
      const pct = essentialItems.length
        ? Math.round((essentialWatched / essentialItems.length) * 100)
        : Math.round((totalWatched / orderList.length) * 100);

      const filtered = orderList
        .map((entry, idx) => ({ entry, idx }))
        .filter(({ entry }) => {
          if (woPriorityFilter !== "all" && normalizeWoPriority(entry.priority) !== woPriorityFilter) return false;
          if (woMediumFilter !== "all" && normalizeWoMedium(entry.medium) !== woMediumFilter) return false;
          return true;
        });

      $("ch-counter").textContent = `${pad2(filtered.length)} ENTRIES`;

      const priorityPills = [
        { id: "all", label: "ALL" },
        { id: "essential", label: "ESSENTIAL" },
        { id: "recommended", label: "RECOMMENDED" },
        { id: "deep-lore", label: "DEEP LORE" },
      ]
        .map((p) => `<button type="button" class="util-btn wo-pri-btn${woPriorityFilter === p.id ? " active" : ""}" data-priority="${p.id}">${p.label}</button>`)
        .join("");

      const mediumPills = [
        { id: "all", label: "ALL" },
        { id: "film", label: "FILMS" },
        { id: "series", label: "SERIES" },
      ]
        .map((m) => `<button type="button" class="util-btn wo-med-btn${woMediumFilter === m.id ? " active" : ""}" data-medium="${m.id}">${m.label}</button>`)
        .join("");

      const progressText = essentialItems.length
        ? `${essentialWatched} / ${essentialItems.length} ESSENTIAL WATCHED &middot; ${totalWatched} / ${orderList.length} TOTAL`
        : `${totalWatched} / ${orderList.length} WATCHED`;

      container.innerHTML = `
        <div class="ep-toolbar wo-toolbar">
          <div class="wo-filter-groups">
            <div class="view-toggle wo-filter-group" role="group" aria-label="Filter by priority">${priorityPills}</div>
            <div class="view-toggle wo-filter-group" role="group" aria-label="Filter by medium">${mediumPills}</div>
          </div>
          <div class="ep-progress-wrap wo-progress-wrap">
            <span class="mono-label ep-progress-label">${progressText}</span>
            <div class="ep-progress-track"><div class="ep-progress-fill" style="width:${pct}%"></div></div>
          </div>
        </div>
        <div class="wo-list" id="ch-wo-list"></div>
      `;

      container.querySelectorAll(".wo-pri-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          woPriorityFilter = btn.dataset.priority;
          renderWatchOrder();
          playTone(540, 0.04);
        });
      });

      container.querySelectorAll(".wo-med-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          woMediumFilter = btn.dataset.medium;
          renderWatchOrder();
          playTone(540, 0.04);
        });
      });

      const listEl = container.querySelector("#ch-wo-list");
      const orderToolbar = container.querySelector(".wo-toolbar");
      appendWatchBoardShortcut(orderToolbar);
      undoProgressButton(orderToolbar, renderWatchOrder);
      appendOrderSelection(orderToolbar, renderWatchOrder,
        filtered.flatMap(({ entry, idx }) => isLocked(entry) ? [] : [getEntryKey(entry, idx)]));
      if (!filtered.length) {
        listEl.innerHTML = `<div class="empty-state"><p>NO WATCH ORDER ENTRIES MATCH CURRENT FILTERS</p><button type="button" class="util-btn" id="ch-wo-reset">RESET FILTERS</button></div>`;
        const resetBtn = listEl.querySelector("#ch-wo-reset");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            woPriorityFilter = "all";
            woMediumFilter = "all";
            renderWatchOrder();
            playTone(500, 0.04);
          });
        }
        return;
      }

      const allEntries = getEntries(activeItem);

      filtered.forEach(({ entry, idx }) => {
        const key = getEntryKey(entry, idx);
        const isWatched = watchedSet.has(key);
        const orderNum = entry.order != null ? entry.order : idx + 1;
        const normMed = normalizeWoMedium(entry.medium);
        const medLabel = normMed === "series" ? "TV SERIES" : "FILM";
        const normPri = normalizeWoPriority(entry.priority);
        const notesLocked = isLocked(entry);
        const priLabel =
          normPri === "essential"
            ? "ESSENTIAL"
            : normPri === "recommended"
            ? "RECOMMENDED"
            : normPri === "deep-lore"
            ? "DEEP LORE"
            : String(entry.priority || "").toUpperCase();

        const dossierIds = Array.isArray(entry.dossiers) ? entry.dossiers : [];
        const validChips = dossierIds
          .map((did) => allEntries.find((x) => x.id === did))
          .filter((target) => target && !isLocked(resolveEntry(target)));

        const chipsHtml = validChips.length
          ? `<div class="ep-dossiers wo-dossiers">${validChips
              .map((target) => `<button type="button" class="connection-chip ep-dossier-chip" data-dossier="${esc(target.id)}">${esc(target.title)} &rarr;</button>`)
              .join("")}</div>`
          : "";

        const card = document.createElement("article");
        card.className = `ep-card wo-card${isWatched ? " is-watched" : ""}${normPri ? ` pri-${normPri}` : ""}`;

        card.innerHTML = `
          <div class="ep-card-head wo-card-head">
            <div class="ep-card-meta wo-card-meta">
              <span class="wo-order-badge">#${pad2(orderNum)}</span>
              <span class="meta-badge wo-medium-badge">${esc(medLabel)}</span>
              ${priLabel ? `<span class="meta-badge wo-priority-badge pri-${esc(normPri)}">${esc(priLabel)}</span>` : ""}
              ${entry.phase ? `<span class="meta-badge wo-phase-tag">${esc(entry.phase)}</span>` : ""}
            </div>
            <div class="wo-card-actions">
              ${entry.trailerUrl ? `<button type="button" class="util-btn wo-trailer-btn" title="Watch Trailer">&#9654; TRAILER</button>` : ""}
              <button type="button" class="util-btn ep-watch-btn wo-watch-btn${isWatched ? " active" : ""}" aria-pressed="${isWatched}">${isWatched ? "&#10003; WATCHED" : "MARK WATCHED"}</button>
            </div>
          </div>
          <div class="wo-title-row">
            <h3 class="ep-card-title wo-card-title">${esc(entry.title || "Untitled")}</h3>
            ${
              entry.year || entry.runtimeOrEps
                ? `<span class="mono-label wo-meta-sub">${[entry.year, entry.runtimeOrEps].filter(Boolean).map(esc).join(" &middot; ")}</span>`
                : ""
            }
          </div>
          ${
            notesLocked && (entry.whyWatch || entry.connectsTo)
              ? `<p class="ep-card-summary">Plot notes require ${spoilerRequirement(entry.minSeason)}.</p>`
              : entry.whyWatch
              ? `<div class="wo-detail-block"><span class="wo-detail-label">WHY WATCH</span><p class="wo-detail-text">${esc(entry.whyWatch)}</p></div>`
              : ""
          }
          ${
            !notesLocked && entry.connectsTo
              ? `<div class="wo-detail-block"><span class="wo-detail-label">HOW IT CONNECTS</span><p class="wo-detail-text">${esc(entry.connectsTo)}</p></div>`
              : ""
          }
          ${chipsHtml}
        `;

        if (!isLocked(entry)) {
          appendOrderCheckbox(card, key, renderWatchOrder);
          const through = document.createElement("button");
          through.type = "button";
          through.className = "util-btn";
          through.textContent = "Mark through here";
          through.onclick = () => {
            const keys = orderList.slice(0, idx + 1).flatMap((item, i) => isLocked(item) ? [] : [getEntryKey(item, i)]);
            bulkProgress(getWatchedOrderSet, saveWatchedOrderSet, keys, true, renderWatchOrder);
          };
          card.querySelector(".ep-card-head").append(through);
        }
        const watchBtn = card.querySelector(".wo-watch-btn");
        if (watchBtn) {
          watchBtn.addEventListener("click", () => {
            const set = getWatchedOrderSet(activeItem.id);
            if (set.has(key)) set.delete(key);
            else set.add(key);
            saveWatchedOrderSet(activeItem.id, set);
            renderWatchOrder();
            playTone(set.has(key) ? 660 : 460, 0.045, "triangle", 0.03);
          });
        }

        const trailerBtn = card.querySelector(".wo-trailer-btn");
        if (trailerBtn && entry.trailerUrl) {
          trailerBtn.addEventListener("click", () => {
            openTheater(entry.title || activeItem.title, entry.trailerUrl);
          });
        }

        card.querySelectorAll(".ep-dossier-chip").forEach((chip) => {
          chip.addEventListener("click", () => {
            const did = chip.dataset.dossier;
            const target = allEntries.find((x) => x.id === did);
            if (target && !isLocked(resolveEntry(target))) {
              openModal(target);
            }
          });
        });

        listEl.appendChild(card);
      });
      mountCollections(container, "watch-order", "#ch-wo-list");
    }

    function getInstallmentMediumLabel(medium) {
      if (!medium) return "";
      const m = String(medium).toLowerCase();
      if (m === "film") return "FILM";
      if (m === "tv") return "TV SERIES";
      if (m === "special") return "SPECIAL";
      return String(medium).toUpperCase();
    }

    function getInstallmentCover(film, dossiers) {
      const linkedCover = film.linkedItemId && getAllShowsMap()[film.linkedItemId]?.coverImage;
      const dossierCover = activeItem?.installmentDossierCovers === false ? "" : dossiers[0]?.image;
      return film.image || film.coverImage || linkedCover || dossierCover || "";
    }

    function getInstallmentSummary(film) {
      if (!film.summary) return "";
      return isLocked(film) ? `Plot notes require ${spoilerRequirement(film.minSeason)}.` : film.summary;
    }

    function renderInstallments() {
      const container = $("ch-episodes");
      if (!container || !activeItem) return;
      const branches = Array.isArray(activeItem.installments) ? activeItem.installments : [];
      if (!branches.length) {
        container.innerHTML = `<p class="mono-label picker-empty">NO FILM TIMELINE GUIDE AVAILABLE</p>`;
        return;
      }
      const getBranchId = installmentBranchId;
      if (activeInstallmentBranch === null || !branches.some((b, i) => getBranchId(b, i) === activeInstallmentBranch)) {
        activeInstallmentBranch = getBranchId(branches[0], 0);
      }
      const currentBranch = branches.find((b, i) => getBranchId(b, i) === activeInstallmentBranch) || branches[0];
      const films = Array.isArray(currentBranch.films) ? currentBranch.films : [];

      $("ch-counter").textContent = `${pad2(films.length)} ${activeItem.medium === "universe" ? "ENTRIES" : "FILMS"}`;

      const tabsHtml = branches.map((b, i) => {
        const bid = getBranchId(b, i);
        const isActive = bid === activeInstallmentBranch;
        return `<button type="button" class="util-btn ep-season-tab inst-branch-tab${isActive ? " active" : ""}" data-branch="${esc(bid)}">${esc(b.label || b.title || bid)}</button>`;
      }).join("");

      const searchable = activeItem.searchableInstallments && films.length > 0;
      const kinds = [...new Set(films.map((film) => film.medium).filter(Boolean))];
      const summaryHtml = currentBranch.summary
        ? `<div class="inst-branch-summary"><span class="mono-label inst-summary-label">CONTINUITY OVERVIEW</span><p class="inst-summary-text">${esc(currentBranch.summary)}</p></div>`
        : "";

      container.innerHTML = `
        <div class="ep-toolbar inst-toolbar">
          <div class="view-toggle ep-season-tabs inst-branch-tabs" role="tablist" aria-label="Continuity Timelines">${tabsHtml}</div>
          <span class="mono-label inst-count-label">${films.length} INSTALLMENT${films.length === 1 ? "" : "S"}</span>
        </div>
        ${summaryHtml}
        ${searchable ? `<div class="ep-toolbar inst-search-toolbar">
          <input type="search" class="search-input" aria-label="Search watch guide" placeholder="Search titles or years" id="ch-inst-search">
          <select class="hud-select" aria-label="Watch guide media" id="ch-inst-kind">
            <option value="">ALL MEDIA</option>
            ${kinds.map((kind) => `<option value="${esc(kind)}">${esc(getInstallmentMediumLabel(kind))}</option>`).join("")}
          </select>
        </div>` : ""}
        <div class="ep-list inst-film-list" id="ch-inst-list"></div>
        ${searchable ? '<p class="mono-label hidden" id="ch-inst-empty">NO MATCHING TITLES</p>' : ""}
      `;

      container.querySelectorAll(".inst-branch-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeInstallmentBranch = btn.dataset.branch;
          renderInstallments();
          playTone(540, 0.04);
        });
      });

      const listEl = container.querySelector("#ch-inst-list");
      const allEntries = getEntries(activeItem);
      const showsMap = getAllShowsMap();
      const keyForFilm = film => installmentProgressKey(activeInstallmentBranch, film);
      const readProgress = () => getInstallmentProgress(activeItem);
      const watched = readProgress();
      const installmentToolbar = container.querySelector(".inst-toolbar");
      appendWatchBoardShortcut(installmentToolbar, activeInstallmentBranch);
      undoProgressButton(installmentToolbar, renderInstallments);
      appendOrderSelection(installmentToolbar, renderInstallments,
        films.filter(film => !isLocked(film)).map(keyForFilm), readProgress);

      films.forEach((film, i) => {
        const position = film.position ?? film.number;
        const numLabel = position != null
          ? (typeof position === "number" ? `#${pad2(position)}` : String(position))
          : `#${pad2(i + 1)}`;
        const mediumLabel = getInstallmentMediumLabel(film.medium);
        const linkedShow = film.linkedItemId ? showsMap[film.linkedItemId] : null;
        const dossierIds = Array.isArray(film.dossiers) ? film.dossiers : [];
        const validChips = dossierIds
          .map((did) => allEntries.find((x) => x.id === did))
          .filter((target) => target && !isLocked(resolveEntry(target)));

        const chipsHtml = validChips.length
          ? `<div class="ep-dossiers">${validChips
              .map((target) => `<button type="button" class="connection-chip ep-dossier-chip episode-dossier-chip" data-dossier="${esc(target.id)}">${esc(target.title)} &rarr;</button>`)
              .join("")}</div>`
          : "";

        const archiveActionHtml = linkedShow
          ? `<div class="inst-film-actions"><button type="button" class="util-btn inst-open-archive-btn" data-linked-item="${esc(film.linkedItemId)}">OPEN ARCHIVE &rarr;</button></div>`
          : "";

        const coverSrc = getInstallmentCover(film, validChips);
        const card = document.createElement("article");
        card.className = `ep-card inst-film-card${coverSrc ? " has-cover" : ""}`;
        card.innerHTML = `
          ${coverSrc ? `<div class="inst-film-cover-wrap"><img class="inst-film-cover" src="${esc(coverSrc)}" alt="${esc(film.title || "Film poster")}" loading="lazy" /></div>` : ""}
          <div class="inst-film-body">
            ${!isLocked(film) ? '<div class="watch-progress-actions"></div>' : ""}
            <div class="ep-card-head">
              <div class="ep-card-meta">
                <span class="card-type-pill">${esc(numLabel)}</span>
                ${mediumLabel ? `<span class="meta-badge inst-medium-badge" data-medium="${esc(String(film.medium).toLowerCase())}">${esc(mediumLabel)}</span>` : ""}
                ${film.continuity ? `<span class="meta-badge">${esc(film.continuity)}</span>` : ""}
                ${film.releaseDate || film.year ? `<span class="meta-badge">${esc(film.releaseDate || film.year)}</span>` : ""}
                ${film.runtime ? `<span class="meta-badge">${esc(film.runtime)}</span>` : ""}
              </div>
            </div>
            <h3 class="ep-card-title">${esc(film.title || `Film ${i + 1}`)}</h3>
            ${film.summary ? `<p class="ep-card-summary">${esc(getInstallmentSummary(film))}</p>` : ""}
            ${chipsHtml}
            ${archiveActionHtml}
          </div>
        `;

        card.addEventListener("click", (e) => {
          if (e.target.closest("button")) return;
          openFilmModal(films, i, currentBranch.label || currentBranch.title || "FILM TIMELINE");
        });

        card.querySelectorAll(".ep-dossier-chip").forEach((chip) => {
          chip.addEventListener("click", () => {
            const did = chip.dataset.dossier;
            const target = allEntries.find((x) => x.id === did);
            if (target && !isLocked(resolveEntry(target))) {
              openModal(target);
            }
          });
        });

        if (!isLocked(film)) {
          const key = keyForFilm(film);
          appendOrderCheckbox(card, key, renderInstallments);
          appendWatchProgressActions(card.querySelector(".watch-progress-actions"), film.title, key,
            films.slice(0, i + 1).filter(entry => !isLocked(entry)).map(keyForFilm), watched, readProgress, renderInstallments);
        }
        const openArchiveBtn = card.querySelector(".inst-open-archive-btn");
        if (openArchiveBtn && linkedShow) {
          openArchiveBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            loadItem(film.linkedItemId, false, true);
            playTone(660, 0.05, "triangle", 0.04);
          });
        }

        listEl.appendChild(card);
      });
      mountCollections(container, "installments", "#ch-inst-list");

      if (searchable) {
        const search = container.querySelector("#ch-inst-search");
        const kind = container.querySelector("#ch-inst-kind");
        const count = container.querySelector(".inst-count-label");
        const empty = container.querySelector("#ch-inst-empty");
        const cards = Array.from(listEl.children);
        const filterTitles = () => {
          const query = search.value.trim().toLowerCase();
          let matches = 0;
          films.forEach((film, index) => {
            const text = [film.title, film.year].filter(Boolean).join(" ").toLowerCase();
            const match = (!kind.value || kind.value === film.medium) && text.includes(query);
            cards[index].classList.toggle("hidden", !match);
            if (match) matches++;
          });
          listEl.dispatchEvent(new Event("slides-filtered"));
          count.textContent = `${matches} OF ${films.length} INSTALLMENTS`;
          empty.classList.toggle("hidden", matches > 0);
          $("ch-counter").textContent = `${pad2(matches)} ENTRIES`;
        };
        search.addEventListener("input", filterTitles);
        kind.addEventListener("change", filterTitles);
      }
    }

    function renderCurrentView() {
      if (viewMode !== "board") clearBoardModes();
      const epEl = $("ch-episodes");
      if (viewMode === "episodes") {
        $("ch-empty").classList.add("hidden");
        $("ch-stage").classList.add("hidden");
        $("ch-footer").classList.add("hidden");
        $("ch-timeline").classList.add("hidden");
        $("ch-board").classList.add("hidden");
        if (epEl) epEl.classList.remove("hidden");
        const hasSeasons = activeItem && Array.isArray(activeItem.seasons) && activeItem.seasons.length > 0;
        const hasInstallments = !hasSeasons && activeItem && Array.isArray(activeItem.installments) && activeItem.installments.length > 0;
        if (hasSeasons) {
          if (epEl) epEl.setAttribute("aria-label", "Seasons and Episodes Guide");
          renderEpisodes();
        } else if (hasInstallments) {
          if (epEl) epEl.setAttribute("aria-label", activeItem.installmentsLabel || (activeItem.medium === "universe" ? "Watch Guide" : "Films and Timelines Guide"));
          renderInstallments();
        } else {
          renderWatchOrder();
        }
        return;
      }
      if (epEl) epEl.classList.add("hidden");
      const empty = filteredEntries.length === 0 && !(viewMode === "board" && (boardFullscreen || boardWatchMode || activeItem?.installments?.length || activeItem?.watchOrder?.length));
      $("ch-empty").classList.toggle("hidden", !empty);
      if (empty && viewMode === "board") clearBoardModes();
      if (empty) { $("ch-stage").classList.add("hidden"); $("ch-footer").classList.add("hidden"); $("ch-timeline").classList.add("hidden"); $("ch-board").classList.add("hidden"); $("ch-counter").textContent = "00 / 00"; return; }
      if (layouts.includes(viewMode)) {
        $("ch-stage").classList.remove("hidden"); $("ch-footer").classList.toggle("hidden", viewMode !== "carousel"); $("ch-timeline").classList.add("hidden"); $("ch-board").classList.add("hidden");
        renderRecordCards();
      } else if (viewMode === "timeline") {
        $("ch-stage").classList.add("hidden"); $("ch-footer").classList.add("hidden"); $("ch-timeline").classList.remove("hidden"); $("ch-board").classList.add("hidden");
        renderTimeline();
      } else {
        $("ch-stage").classList.add("hidden"); $("ch-footer").classList.add("hidden"); $("ch-timeline").classList.add("hidden"); $("ch-board").classList.remove("hidden");
        renderBoard();
      }
    }

    function addBoardJump(card, raw, title) {
      if (cfg.preview) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "board-jump";
      button.title = boardJumpTitle;
      button.setAttribute("aria-label", "Show " + title + " on Board");
      button.setAttribute("aria-keyshortcuts", "B Shift+B");
      button.innerHTML = boardJumpIcon;
      button.onclick = event => {
        event.stopPropagation();
        if (!event.detail || viewMode !== "carousel" || !didDragMove) showCardOnBoard(raw, event.shiftKey);
      };
      card.append(button);
    }

    function renderRecordCards() {
      const track = $("ch-track"); const dots = $("ch-dots");
      track.innerHTML = ""; dots.innerHTML = "";
      const pins = getPinnedSet();
      filteredEntries.forEach((raw, idx) => {
        const d = resolveEntry(raw);
        const svg = getIcon(d.iconKey);
        const locked = isLocked(d);
        const isPinned = pins.has(d.id);
        const card = document.createElement("article");
        card.className = `dossier-card${locked ? " is-spoiled" : ""}`;
        if (!locked) card.dataset.dossierId = raw.id;
        card.dataset.accent = d.accent;
        card.setAttribute("tabindex", "0");
        const lockHtml = locked ? `<div class="spoiler-lock"><span>[REDACTED // ${spoilerRequirement(d.minSeason).toUpperCase()} SPOILER]</span><small>Raise Spoiler Guard to unlock</small></div>` : "";
        const imgPosStyle = d.imagePos ? ` style="object-position:${d.imagePos}"` : "";
        const imgHtml = d.image ? `<img class="card-promo-img" src="${esc(d.image)}" alt="${esc(d.title)}" loading="lazy"${imgPosStyle} onerror="this.style.display='none'" />` : "";
        const variantHtml = raw.variants && raw.variants.length
          ? `<div class="variant-toggle" role="group" aria-label="Era toggle">${raw.variants
              .map((v) => `<button class="variant-btn${v.id === d._variantId ? " active" : ""}" data-variant="${esc(v.id)}">${esc(v.label)}</button>`)
              .join("")}</div>`
          : "";
        const pinHtml = !locked ? `<button class="card-pin-btn${isPinned ? " pinned" : ""}" aria-pressed="${isPinned}" title="Pin dossier">${isPinned ? "★" : "☆"}</button>` : "";
        card.innerHTML = locked ? lockHtml : `
          <div class="card-media">
            <div class="card-fallback-art" aria-hidden="true"><div class="fallback-emblem">${svg}</div></div>
            ${imgHtml}
            <div class="card-media-scrim" aria-hidden="true"></div>
            <span class="card-type-pill">${d.categoryLabel}</span>
            <div class="card-emblem" aria-hidden="true">${svg}</div>
            ${variantHtml}
          </div>
          <div class="card-body">
            <div><h2 class="card-title">${esc(d.title)}</h2><p class="card-subtitle">${esc(d.subtitle)}</p></div>
            <div class="card-badges">${[getSector(d), d.status].filter(Boolean).map(value => `<span class="meta-badge">${esc(value)}</span>`).join("")}</div>
            <p class="card-summary">${esc(d.summary)}</p>
            ${!locked && hasCardIntel(d) ? `<div class="card-intel"><span class="intel-label">${esc(d.intelLabel)}</span><span class="intel-value">${esc(d.intelValue)}</span></div>` : ""}
          </div>
          <div class="card-actions">${pinHtml}</div>`;
        if (locked) card.setAttribute("aria-disabled", "true");
        card.setAttribute("role", "group");
        card.setAttribute("aria-label", locked ? "Redacted dossier" : d.title);
        card.addEventListener("focus", () => {
          if (viewMode !== "carousel" && activeIndex !== idx) setActiveIndex(idx, false);
        });
        card.addEventListener("keydown", event => {
          if (event.target !== card || !["Enter", " "].includes(event.key)) return;
          event.preventDefault();
          event.stopPropagation();
          if (!locked) {
            setActiveIndex(idx, false);
            openModal(raw);
          }
        });
        const layout = resolveLayout(activeItem, raw, d._variantId, "card");
        card.classList.toggle("has-left-art", viewMode === "carousel" && layout.placement === "left");
        frameImage(card.querySelector(".card-promo-img"), layout, d.imagePos);
        card.querySelectorAll(".variant-btn").forEach((vb) => {
          vb.addEventListener("click", (e) => {
            e.stopPropagation();
            selectedVariants[raw.id] = vb.dataset.variant;
            cfg.onPreview?.({ view: "card", id: raw.id, variant: vb.dataset.variant });
            renderRecordCards();
            playTone(600, 0.04);
          });
        });
        if (!locked) addBoardJump(card.querySelector(".card-actions"), raw, d.title);
        const pinBtn = card.querySelector(".card-pin-btn");
        if (pinBtn) {
          pinBtn.addEventListener("click", (e) => { e.stopPropagation(); togglePin(d); });
        }
        card.addEventListener("click", () => {
          if (viewMode === "carousel" && didDragMove) return;
          const open = viewMode !== "carousel" || idx === activeIndex;
          setActiveIndex(idx, !open);
          if (open && !locked) openModal(raw);
        });
        track.appendChild(card);
        if (viewMode !== "carousel") return;
        const dot = document.createElement("button"); dot.className = "dot-btn";
        dot.setAttribute("aria-label", locked ? "Redacted dossier" : `Focus ${d.title}`);
        if (!locked) dot.setAttribute("data-tooltip", [d.title, d.status].filter(Boolean).join(" // "));
        dot.addEventListener("click", () => setActiveIndex(idx));
        dots.appendChild(dot);
      });
      setActiveIndex(Math.min(activeIndex, Math.max(0, filteredEntries.length - 1)), false);
    }

    function renderTimeline() {
      const list = $("ch-timeline-list");
      list.innerHTML = "";
      const sorted = [...filteredEntries].sort((a, b) => a.chronologyOrder - b.chronologyOrder);
      $("ch-counter").textContent = `${pad2(sorted.length)} ENTRIES`;
      sorted.forEach((raw) => {
        const d = resolveEntry(raw);
        const svg = getIcon(d.iconKey);
        const locked = isLocked(d);
        const row = document.createElement("div"); row.className = "timeline-item"; row.dataset.accent = d.accent;
        if (!locked) row.dataset.dossierId = raw.id;
        const imgPosStyle = d.imagePos ? ` style="object-position:${d.imagePos}"` : ` style="object-position:center top"`;
        const imgHtml = d.image && !locked ? `<img src="${d.image}" alt="${d.title}" loading="lazy"${imgPosStyle} onerror="this.style.display='none'" />` : "";
        row.innerHTML = `
          <div class="timeline-node" aria-hidden="true"></div>
          <article class="timeline-card" tabindex="0">
            <div class="timeline-thumb"><div class="card-fallback-art" aria-hidden="true"><div class="fallback-emblem">${svg}</div></div>${imgHtml}</div>
            <div class="timeline-info">
              <span class="timeline-date-tag">${locked ? "SPOILER LOCKED" : [d.timelineDate || getSector(d), d.categoryLabel].filter(Boolean).map(esc).join(" // ")}</span>
              <h3 class="card-title">${locked ? "[REDACTED SPOILER]" : d.title}</h3>
              <p class="card-subtitle">${locked ? `Requires ${spoilerRequirement(d.minSeason)}` : d.subtitle}</p>
              <p class="card-summary">${locked ? "Adjust Spoiler Guard above to view." : d.summary}</p>
            </div>
          </article>`;
        if (!locked) addBoardJump(row.querySelector(".timeline-info"), raw, d.title);
        row.querySelector(".timeline-card").addEventListener("click", () => { if (!locked) openModal(raw); });
        list.appendChild(row);
      });
    }

    function setBoardFullscreen(on, { redraw = true } = {}) {
      const next = Boolean(on) && viewMode === "board" && window.innerWidth >= 900;
      if (boardFullscreen !== next && boardWatchMode) boardWatchPan = null;
      boardFullscreen = next;
      const boardEl = $("ch-board");
      const btn = $("ch-board-fs");
      if (boardEl) boardEl.classList.toggle("is-fullscreen", boardFullscreen);
      document.body.classList.toggle("board-fullscreen-open", boardFullscreen);
      if (btn) {
        btn.setAttribute("aria-pressed", String(boardFullscreen));
        btn.innerHTML = boardFullscreen ? boardIcons.minimize + " Exit fullscreen" : boardIcons.maximize + " Fullscreen";
        btn.title = boardFullscreen ? "Exit fullscreen (M)" : "Enter fullscreen (M)";
      }
      if (redraw && viewMode === "board") {
        requestAnimationFrame(() => renderCurrentView());
      }
    }

    function pendingBoardExpansion() {
      const selected = markedCards.size ? [...markedCards] : [filteredEntries[activeIndex]?.id];
      const roots = selected.filter(id => hiddenConnections.has(id));
      const additions = new Set();
      for (const id of roots) {
        for (const target of hiddenConnections.get(id)) additions.add(target);
      }
      return { roots, count: additions.size };
    }

    function syncSelectedBoardNode() {
      const nodesEl = $("ch-board-nodes");
      if (!nodesEl) return;
      const modalEl = $("ch-modal");
      const modalOpen = modalEl && !modalEl.classList.contains("hidden") && !modalEl.classList.contains("is-closing");
      const activeId = modalOpen && modalEntry ? modalEntry.id : null;
      const count = markedCards.size;
      const action = isolation ? "Restore previous view" : count ? "Hide others, keep " + count + " selected" : "Hide others";
      $("ch-board-hide-label").textContent = isolation ? "Restore" : count ? "Isolate (" + count + ")" : "Isolate";
      $("ch-board-isolate").querySelector(".board-action-icon").innerHTML = isolation ? boardIcons.show : boardIcons.hide;
      $("ch-board-isolate").title = action + " (H)";
      $("ch-board-isolate").setAttribute("aria-label", action);
      const connections = $("ch-board-neighbors");
      $("ch-board-connections-label").textContent = boardNeighbors ? "Full board" : "Connections";
      connections.title = boardNeighbors ? "Show full board (C)" : "Show direct connections only (C)";
      const pending = pendingBoardExpansion();
      const expandButton = $("ch-board-expand");
      expandButton.disabled = !pending.count;
      $("ch-board-expand-label").textContent = pending.count ? "Expand (+" + pending.count + ")" : "Expand";
      expandButton.title = pending.count ? "Add " + pending.count + " connected " + (pending.count === 1 ? "card" : "cards") + " (E)" :
        boardNeighbors || isolation ? "No additional connections for this selection" : "Use Connections (C) or Isolate (H) first";
      nodesEl.querySelectorAll(".board-node").forEach((n) => {
        const marked = markedCards.has(n.dataset.id);
        n.classList.toggle("is-marked", marked);
        const expand = n.querySelector(".board-expand-connections");
        if (expand && hiddenConnections.has(n.dataset.id)) {
          const group = marked && pending.roots.length > 1;
          const total = group ? pending.count : hiddenConnections.get(n.dataset.id).length;
          expand.textContent = (group ? "Expand selected" : "Expand") + " (+" + total + ")";
        }
        n.classList.toggle("is-selected", Boolean(activeId && n.dataset.id === activeId));
        n.classList.toggle("is-focused", Boolean(focusedBoardNodeId && n.dataset.id === focusedBoardNodeId));
      });
    }

    function applyBoardTransform(animate = false, durationMs = 220) {
      const canvasEl = $("ch-board-canvas");
      const surfaceEl = $("ch-board-surface");
      const pctEl = $("ch-board-zoom-pct");
      if (!canvasEl || !surfaceEl) return;
      applyBoardCamera(canvasEl, surfaceEl, pctEl, boardPanX, boardPanY, boardScale, animate, durationMs);
    }

    function applyBoardCamera(canvasEl, surfaceEl, pctEl, panX, panY, scale, animate, durationMs = 220) {
      if (animate && !reducedMotion) {
        const ease = `${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        surfaceEl.style.transition = `transform ${ease}`;
        canvasEl.style.transition = `background-position ${ease}, background-size ${ease}`;
      } else {
        surfaceEl.style.transition = "none";
        canvasEl.style.transition = "none";
      }
      surfaceEl.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
      const gridStep = Math.max(8, 22 * scale);
      canvasEl.style.backgroundSize = `${gridStep}px ${gridStep}px, 100% 100%`;
      canvasEl.style.backgroundPosition = `${panX}px ${panY}px, 0 0`;
      if (pctEl) pctEl.textContent = `${Math.round(scale * 100)}%`;
    }

    function zoomBoardAt(factor, clientX, clientY, animate = false) {
      const canvasEl = $("ch-board-canvas");
      if (!canvasEl) return;
      const rect = canvasEl.getBoundingClientRect();
      const mx = typeof clientX === "number" ? clientX - rect.left : rect.width / 2;
      const my = typeof clientY === "number" ? clientY - rect.top : rect.height / 2;
      const wx = (mx - boardPanX) / boardScale;
      const wy = (my - boardPanY) / boardScale;
      const nextScale = Math.max(BOARD_MIN_SCALE, Math.min(BOARD_MAX_SCALE, boardScale * factor));
      if (Math.abs(nextScale - boardScale) < 0.0005) return;
      const finish = beginBoardAction("Zoom board", { wheel: !animate });
      focusedBoardNodeId = null;
      boardPanX = mx - wx * nextScale;
      boardPanY = my - wy * nextScale;
      boardScale = nextScale;
      applyBoardTransform(animate);
      syncSelectedBoardNode();
      finish();
    }

    function fitBoardAction() {
      const finish = beginBoardAction("Fit board");
      resetBoardView(true);
      finish();
    }

    function resetBoardView(animate = true, durationMs = 260) {
      const canvasEl = $("ch-board-canvas");
      if (!canvasEl) return;
      focusedBoardNodeId = null;
      if (isolation && !isolation.group) return focusBoardNode(isolation.id, animate);
      const coords = Object.values(boardPosMap);
      const viewW = canvasEl.clientWidth || 960;
      const viewH = canvasEl.clientHeight || 520;
      if (!coords.length) {
        boardScale = 1;
        boardPanX = 0;
        boardPanY = 0;
        applyBoardTransform(animate, durationMs);
        syncSelectedBoardNode();
        return;
      }
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const p of coords) {
        if (p.x - 110 < minX) minX = p.x - 110;
        if (p.x + 110 > maxX) maxX = p.x + 110;
        if (p.y - 105 < minY) minY = p.y - 105;
        if (p.y + 105 > maxY) maxY = p.y + 105;
      }
      // Keep the anchor centered even when a ring is only partly populated.
      if (boardNeighbors) {
        const center = boardPosMap[boardNeighbors.values().next().value];
        const dx = Math.max(center.x - minX, maxX - center.x);
        const dy = Math.max(center.y - minY, maxY - center.y);
        minX = center.x - dx; maxX = center.x + dx;
        minY = center.y - dy; maxY = center.y + dy;
      }
      const contentW = Math.max(240, maxX - minX);
      const contentH = Math.max(220, maxY - minY);
      const pad = 24;
      const fitScale = Math.max(
        boardNeighbors || isolation ? 0.05 : BOARD_MIN_SCALE,
        Math.min(1, (viewW - pad * 2) / contentW, (viewH - pad * 2) / contentH)
      );
      boardScale = fitScale;
      boardPanX = (viewW - contentW * fitScale) / 2 - minX * fitScale;
      boardPanY = (viewH - contentH * fitScale) / 2 - minY * fitScale;
      applyBoardTransform(animate, durationMs);
      syncSelectedBoardNode();
    }

    function focusBoardNode(nodeId, animate = true) {
      const canvasEl = $("ch-board-canvas");
      const pos = boardPosMap[nodeId];
      if (!canvasEl || !pos) return;
      const viewW = canvasEl.clientWidth || 960;
      const viewH = canvasEl.clientHeight || 520;
      const targetScale = Math.min(BOARD_MAX_SCALE, 1.8);
      boardScale = targetScale;
      boardPanX = viewW / 2 - pos.x * targetScale;
      boardPanY = viewH / 2 - pos.y * targetScale;
      focusedBoardNodeId = nodeId;
      applyBoardTransform(animate, 340);
      syncSelectedBoardNode();
    }

    function toggleFocusBoardNode(nodeId) {
      if (!nodeId || !boardPosMap[nodeId]) return;
      if (focusedBoardNodeId === nodeId && boardScale >= 1.25) {
        resetBoardView(true, 340);
        playTone(460, 0.045, "sine", 0.025);
      } else {
        focusBoardNode(nodeId, true);
        playTone(620, 0.045, "sine", 0.025);
      }
    }

    const installmentKey = film => String(film.id || film.linkedItemId || film.title + ":" + (film.year || film.releaseDate || ""));
    const installmentProgressKey = (branchId, film) => JSON.stringify([branchId, installmentKey(film)]);
    function getInstallmentProgress(item) {
      const progress = getWatchedOrderSet(item.id);
      const legacy = new Set(progress);
      (item.installments || []).forEach((branch, index) => {
        const id = installmentBranchId(branch, index);
        (branch.films || []).forEach(film => {
          const key = installmentKey(film);
          if (legacy.has(key)) {
            progress.delete(key);
            progress.add(installmentProgressKey(id, film));
          }
        });
      });
      return progress;
    }
    const installmentBranchId = (branch, index) => String(branch.branchId || branch.branch || branch.id || branch.label || branch.title || index);

    function appendWatchProgressActions(container, title, key, throughKeys, progress, read, render) {
      const addToggle = (keys, on, action, svg) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "util-btn board-watch-through";
        button.setAttribute("aria-label", `${action} · ${title || "Title"}`);
        button.setAttribute("aria-pressed", String(on));
        button.title = action;
        button.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg}</svg>`;
        button.onclick = () => bulkProgress(read, saveWatchedOrderSet, keys, !on, render);
        container.append(button);
      };
      const watched = progress.has(key);
      const through = throughKeys.every(id => progress.has(id));
      addToggle([key], watched, watched ? "Unmark this title" : "Mark this title watched",
        watched ? '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>' : '<rect x="4" y="4" width="16" height="16" rx="3"/>');
      addToggle(throughKeys, through, through ? "Unmark through this title" : "Mark watched through this title",
        '<path d="m3 12 4 4 8-9m-3 8 2 2 7-9"/><path d="M4 21h16"/>');
    }

    function renderBoardWatch() {
      const panel = $("ch-board-watch-panel");
      const branches = activeItem.installments || [];
      const order = activeItem.watchOrder || [];
      const item = activeItem;
      const readProgress = branches.length ? () => getInstallmentProgress(item) : getWatchedOrderSet;
      const watched = readProgress(item.id);
      const nativeKey = (entry, index) => String(entry.id || entry.order || index + 1);
      const lanes = branches.length
        ? branches.map((branch, index) => ({ id: installmentBranchId(branch, index), label: branch.label || branch.title, films: branch.films || [] }))
        : [{ id: "order", label: activeItem.watchOrderLabel || "Watch Order", films: order }];
      const visible = boardWatchBranch ? lanes.filter(lane => lane.id === boardWatchBranch) : lanes;
      panel.innerHTML = `<div class="board-watch-controls"><label>Continuity <select class="hud-select" aria-label="Continuity">
        <option value="">All continuities</option>${lanes.map(lane => `<option value="${esc(lane.id)}">${esc(lane.label)}</option>`).join("")}
        </select></label></div><div class="board-canvas board-watch-canvas" tabindex="0" aria-label="Watch order canvas"><div class="board-watch-lanes"></div></div>`;
      const select = panel.querySelector("select");
      select.value = boardWatchBranch;
      select.onchange = () => {
        boardWatchBranch = select.value;
        boardWatchPan = null;
        if (branches.length && boardWatchBranch) activeInstallmentBranch = boardWatchBranch;
        renderBoardWatch();
        panel.querySelector("select").focus({ preventScroll: true });
      };
      const toolbar = panel.querySelector(".board-watch-controls");
      undoProgressButton(toolbar, renderBoardWatch);
      appendOrderSelection(toolbar, renderBoardWatch, visible.flatMap(lane => lane.films
        .flatMap((entry, index) => isLocked(entry) ? [] : [branches.length ? installmentProgressKey(lane.id, entry) : nativeKey(entry, index)])), readProgress);
      const output = panel.querySelector(".board-watch-lanes");
      const canvas = panel.querySelector(".board-watch-canvas");
      const addViewAction = (label, action) => {
        const button = document.createElement("button");
        button.className = "util-btn";
        button.type = "button";
        button.textContent = label;
        button.onclick = action;
        toolbar.append(button);
        return button;
      };
      const zoomStatus = document.createElement("output");
      const applyCamera = (animate = false) => applyBoardCamera(
        canvas, output, zoomStatus, boardWatchPan.x, boardWatchPan.y, boardWatchZoom, animate
      );
      const zoomAt = (factor, clientX, clientY, animate = false) => {
        boardWatchFocused = false;
        const rect = canvas.getBoundingClientRect();
        const x = clientX == null ? rect.width / 2 : clientX - rect.left;
        const y = clientY == null ? rect.height / 2 : clientY - rect.top;
        const next = Math.max(BOARD_MIN_SCALE, Math.min(BOARD_MAX_SCALE, boardWatchZoom * factor));
        const ratio = next / boardWatchZoom;
        boardWatchPan = { x: x - (x - boardWatchPan.x) * ratio, y: y - (y - boardWatchPan.y) * ratio };
        boardWatchZoom = next;
        applyCamera(animate);
      };
      const centerAt = (x, y, scale) => {
        boardWatchZoom = scale;
        boardWatchPan = { x: canvas.clientWidth / 2 - x * scale, y: canvas.clientHeight / 2 - y * scale };
        applyCamera(true);
      };
      const boardBounds = () => {
        const origin = output.getBoundingClientRect();
        const scale = origin.width / (output.offsetWidth || 1) || 1;
        const rects = [...output.querySelectorAll(".board-watch-card, section > h3")].map(node => node.getBoundingClientRect());
        return rects.length ? {
          left: Math.min(...rects.map(rect => (rect.left - origin.left) / scale)),
          right: Math.max(...rects.map(rect => (rect.right - origin.left) / scale)),
          top: Math.min(...rects.map(rect => (rect.top - origin.top) / scale)),
          bottom: Math.max(...rects.map(rect => (rect.bottom - origin.top) / scale))
        } : { left: 0, right: 1, top: 0, bottom: 1 };
      };
      const centerBoard = (fit = false) => {
        boardWatchFocused = false;
        const { left, right, top, bottom } = boardBounds();
        const scale = fit ? Math.max(BOARD_MIN_SCALE, Math.min(1,
          (canvas.clientWidth - 48) / Math.max(1, right - left),
          (canvas.clientHeight - 48) / Math.max(1, bottom - top)
        )) : boardWatchZoom;
        centerAt((left + right) / 2, (top + bottom) / 2, scale);
      };
      const zoomIn = () => zoomAt(1.2, null, null, true);
      const zoomOut = () => zoomAt(1 / 1.2, null, null, true);
      addViewAction("Zoom out", zoomOut);
      toolbar.append(zoomStatus);
      addViewAction("Zoom in", zoomIn);
      addViewAction("Reset zoom", () => zoomAt(1 / boardWatchZoom, null, null, true));
      addViewAction("Center board", () => centerBoard());
      addViewAction("Fit all", () => centerBoard(true));
      canvas.addEventListener("wheel", event => {
        event.preventDefault();
        zoomAt(Math.exp(Math.max(-.25, Math.min(.25, -event.deltaY * .0018))), event.clientX, event.clientY);
      }, { passive: false });
      canvas.onpointerdown = event => {
        if (event.button !== 0 || event.target.closest(".board-watch-card")) return;
        event.preventDefault();
        boardWatchFocused = false;
        const start = { ...boardWatchPan };
        const { clientX, clientY } = event;
        canvas.setPointerCapture(event.pointerId);
        canvas.classList.add("is-panning");
        canvas.onpointermove = next => {
          boardWatchPan = { x: start.x + next.clientX - clientX, y: start.y + next.clientY - clientY };
          applyCamera();
        };
        canvas.onlostpointercapture = () => {
          canvas.onpointermove = null;
          canvas.classList.remove("is-panning");
        };
      };
      let lastActiveCard;
      const focusCard = () => {
        if (boardWatchFocused) {
          centerBoard(true);
          return;
        }
        const target = output.querySelector(".board-watch-card:hover:not([data-locked])") || lastActiveCard || selectedCard ||
          output.querySelector(".board-watch-card:not([data-locked])");
        if (!target) return;
        boardWatchFocused = true;
        const rect = target.getBoundingClientRect();
        const origin = output.getBoundingClientRect();
        const scale = origin.width / (output.offsetWidth || 1) || 1;
        centerAt((rect.left + rect.width / 2 - origin.left) / scale,
          (rect.top + rect.height / 2 - origin.top) / scale, Math.min(BOARD_MAX_SCALE, 1.8));
        target.querySelector(".board-watch-open").focus({ preventScroll: true });
        highlight(target);
      };
      addViewAction("Focus / unfocus card", focusCard);
      panel.onkeydown = event => {
        if (event.target.matches("input, select, textarea") || event.ctrlKey || event.metaKey || event.altKey) return;
        if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
          const cards = [...output.querySelectorAll(".board-watch-open:not(:disabled)")];
          if (!cards.length) return;
          event.preventDefault();
          event.stopPropagation();
          const current = cards.indexOf(event.target.closest(".board-watch-card")?.querySelector(".board-watch-open") ||
            (lastActiveCard || selectedCard)?.querySelector(".board-watch-open"));
          const delta = event.key === "ArrowLeft" ? -1 : 1;
          const index = event.key === "Home" ? 0 : event.key === "End" || (current < 0 && delta < 0)
            ? cards.length - 1 : (current + delta + cards.length) % cards.length;
          const target = cards[index];
          target.focus({ preventScroll: true });
          const rect = target.closest(".board-watch-card").getBoundingClientRect();
          const frame = canvas.getBoundingClientRect();
          if (rect.left < frame.left || rect.right > frame.right || rect.top < frame.top || rect.bottom > frame.bottom) {
            const origin = output.getBoundingClientRect();
            const scale = origin.width / (output.offsetWidth || 1) || boardWatchZoom;
            centerAt((rect.left + rect.width / 2 - origin.left) / scale,
              (rect.top + rect.height / 2 - origin.top) / scale, boardWatchZoom);
          }
          return;
        }
        const action = { "+": zoomIn, "=": zoomIn, "-": zoomOut, "0": () => centerBoard(true), "f": focusCard }[event.key.toLowerCase()];
        if (!action) return;
        event.preventDefault();
        event.stopPropagation();
        action();
      };
      const palette = ["#f06167", "#54c9d4", "#ffbe58", "#ba9bfa", "#66d29b", "#f198cf"];
      const laneColor = lane => palette[lanes.indexOf(lane) % palette.length];
      const legend = document.createElement("div");
      legend.className = "watch-string-legend";
      legend.setAttribute("aria-label", "Viewing paths");
      toolbar.after(legend);
      const positions = loadBoardCustomPositions(activeItem.id, "watch-order");
      const edges = [];
      const strings = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      strings.classList.add("watch-strings");
      strings.setAttribute("aria-hidden", "true");
      output.append(strings);
      const redraw = () => {
        const origin = output.getBoundingClientRect();
        const scale = origin.width / (output.offsetWidth || 1) || 1;
        edges.forEach(({ a, b, line }) => {
          const from = a.getBoundingClientRect();
          const to = b.getBoundingClientRect();
          const x1 = (from.right - origin.left) / scale;
          const y1 = (from.top + from.height / 2 - origin.top) / scale;
          const x2 = (to.left - origin.left) / scale;
          const y2 = (to.top + to.height / 2 - origin.top) / scale;
          const bend = Math.max(24, Math.abs(x2 - x1) / 2);
          line.setAttribute("d", `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`);
        });
      };
      let selectedCard;
      const cardsByLane = new Map();
      function highlight(card = selectedCard, lane) {
        const paths = lane ? [lane] : card ? visible.filter(path => cardsByLane.get(path)?.has(card)) : [];
        const matching = edges.filter(edge => paths.includes(edge.lane));
        const connected = new Set(paths.flatMap(path => [...cardsByLane.get(path)]).filter(node => !node.dataset.locked));
        if (card) connected.add(card);
        output.querySelectorAll(".board-watch-card").forEach(node => {
          node.classList.toggle("is-connected", connected.has(node));
          node.classList.toggle("is-muted", connected.size > 0 && !connected.has(node));
        });
        const active = Boolean(card || lane);
        edges.forEach(edge => {
          edge.line.classList.toggle("is-muted", active && !matching.includes(edge));
          edge.line.classList.toggle("is-connected", matching.includes(edge));
        });
      }
      function connect(a, b, lane) {
        if (!a || !b || a.dataset.locked || b.dataset.locked) return;
        const line = document.createElementNS(strings.namespaceURI, "path");
        line.style.stroke = laneColor(lane);
        strings.append(line);
        edges.push({ a, b, line, lane });
      }
      visible.forEach(lane => {
        const item = document.createElement("button");
        item.className = "util-btn watch-legend-key";
        item.textContent = lane.label;
        item.style.setProperty("--path-color", laneColor(lane));
        item.onmouseenter = item.onfocus = () => highlight(null, lane);
        item.onmouseleave = item.onblur = () => highlight();
        legend.append(item);
      });
      const reset = document.createElement("button");
      reset.type = "button";
      reset.className = "util-btn board-reset-pos-btn";
      reset.textContent = "RESET LAYOUT";
      reset.title = "Reset custom dragged card positions";
      const syncReset = () => reset.classList.toggle("hidden", !Object.values(positions).some(({ x, y }) => Math.abs(x) >= 1 || Math.abs(y) >= 1));
      syncReset();
      reset.onclick = () => {
        saveBoardCustomPositions(activeItem.id, "watch-order", {});
        renderBoardWatch();
      };
      legend.append(reset);

      const startingKeys = new Map();
      visible.forEach(lane => {
        const film = lane.films[0];
        if (!film || !branches.length) return;
        const key = installmentKey(film);
        startingKeys.set(key, (startingKeys.get(key) || 0) + 1);
      });
      const shared = visible.find(lane => lane.films.length && (startingKeys.get(installmentKey(lane.films[0])) || 0) > 1);
      if (shared) output.classList.add("has-shared-start");
      const makeCard = (lane, index, sharedStart = false) => {
        const item = lane.films[index];
        const keyFor = branches.length ? film => installmentProgressKey(lane.id, film) : nativeKey;
        const key = keyFor(item, index);
        const cardKey = sharedStart ? installmentKey(item) : key;
        const locked = isLocked(item);
        const card = document.createElement("article");
        let dragged = false;
        card.className = "board-watch-card";
        if (locked) card.dataset.locked = "true";
        else {
          const positionKey = `${lane.id}:${branches.length ? installmentKey(item) : key}`;
          const saved = positions[positionKey] || { x: 0, y: 0 };
          const move = (x, y) => {
            positions[positionKey] = { x, y };
            card.style.translate = `${x}px ${y}px`;
            redraw();
          };
          card.style.translate = `${saved.x}px ${saved.y}px`;
          card.onmouseenter = card.onfocusin = () => {
            lastActiveCard = card;
            highlight(card);
          };
          card.onmouseleave = () => { if (!card.contains(document.activeElement)) highlight(); };
          card.onfocusout = event => { if (!card.contains(event.relatedTarget)) highlight(); };
          card.onpointerdown = event => {
            if (event.button !== 0 || event.target.closest("input, label, a, button:not(.board-watch-open)")) return;
            dragged = false;
            const start = positions[positionKey] || saved;
            const { clientX, clientY, pointerId } = event;
            const drag = next => {
              if (next.pointerId !== pointerId) return;
              const dx = next.clientX - clientX;
              const dy = next.clientY - clientY;
              if (!dragged && Math.hypot(dx, dy) < 5) return;
              if (!dragged) {
                dragged = true;
                card.setPointerCapture(pointerId);
                card.classList.add("is-dragging");
              }
              next.preventDefault();
              move(start.x + dx / boardWatchZoom, start.y + dy / boardWatchZoom);
            };
            const end = next => {
              if (next.pointerId !== pointerId) return;
              window.removeEventListener("pointermove", drag);
              window.removeEventListener("pointerup", end);
              window.removeEventListener("pointercancel", end);
              card.classList.remove("is-dragging");
              if (dragged) {
                saveBoardCustomPositions(activeItem.id, "watch-order", positions);
                syncReset();
              }
            };
            window.addEventListener("pointermove", drag, { passive: false });
            window.addEventListener("pointerup", end);
            window.addEventListener("pointercancel", end);
          };
        }
        const label = locked ? "Spoiler Guard locked" : item.title || "Untitled";
        const cover = locked ? "" : item.image || item.coverImage;
        const watchedLabel = !sharedStart && watched.has(key) ? " · Watched" : "";
        card.innerHTML = `${cover ? `<img src="${esc(cover)}" alt="" loading="lazy">` : ""}
          <button class="util-btn board-watch-open" ${locked ? "disabled" : ""} aria-pressed="${boardWatchSelection === cardKey}">
            ${pad2(index + 1)} · ${esc(label)}${watchedLabel}</button>
          ${locked ? "" : sharedStart ? '<small class="watch-shared-progress">Choose a continuity to log progress</small>' : '<div class="watch-progress-actions"></div>'}`;
        const open = card.querySelector(".board-watch-open");
        if (!locked) card.onclick = event => {
          if (!event.target.closest("button, input, label, a")) activateCard(event);
        };
        open.onclick = activateCard;
        function activateCard(event) {
          if (dragged && event.detail > 0) return;
          boardWatchSelection = cardKey;
          selectedCard = card;
          highlight(card);
          card.querySelector(".board-watch-open").setAttribute("aria-pressed", "true");
          panel.querySelectorAll(".board-watch-open").forEach(button => {
            if (button !== card.querySelector(".board-watch-open")) button.setAttribute("aria-pressed", "false");
          });
          const drawerOpen = $("ch-modal").matches(".is-side-drawer:not(.hidden):not(.is-closing)");
          if (event.detail === 1 && !drawerOpen) return;
          const safe = lane.films.filter(film => !isLocked(film));
          openFilmModal(safe, safe.indexOf(item), lane.label);
        }
        if (!locked && boardWatchSelection === cardKey && !selectedCard) selectedCard = card;
        if (!locked && !sharedStart) appendOrderCheckbox(card, key, renderBoardWatch);
        const keys = lane.films.slice(0, index + 1).flatMap((entry, i) => isLocked(entry) ? [] : [keyFor(entry, i)]);
        const actions = card.querySelector(".watch-progress-actions");
        if (actions) appendWatchProgressActions(actions, item.title, key, keys, watched, readProgress, renderBoardWatch);
        return card;
      };
      let sharedCard;
      if (shared) {
        const start = sharedCard = makeCard(shared, 0, true);
        start.classList.add("board-watch-shared");
        output.append(start);
      }
      visible.forEach(lane => {
        const section = document.createElement("section");
        const heading = document.createElement("h3");
        heading.textContent = lane.label;
        const flow = document.createElement("div");
        flow.className = "board-watch-flow";
        const start = lane.films[0];
        const fromShared = shared && start && installmentKey(start) === installmentKey(shared.films[0]);
        if (fromShared) flow.classList.add("from-shared");
        const pathCards = new Set(fromShared ? [sharedCard] : []);
        cardsByLane.set(lane, pathCards);
        let previous = fromShared ? sharedCard : null;
        lane.films.forEach((film, index) => {
          if (fromShared && index === 0) return;
          const card = makeCard(lane, index);
          flow.append(card);
          pathCards.add(card);
          connect(previous, card, lane);
          previous = card;
        });
        section.append(heading, flow);
        output.append(section);
      });
      highlight();
      if (!boardWatchPan) centerBoard(true);
      else applyCamera();
      requestAnimationFrame(redraw);
      const observer = new ResizeObserver(() => {
        if (!output.isConnected) { observer.disconnect(); return; }
        redraw();
      });
      observer.observe(output);
      output.querySelectorAll(".board-watch-card").forEach(card => observer.observe(card));
    }

    function clearBoardModes() {
      markedCards.clear();
      hiddenConnections.clear();
      boardNeighbors = null;
      boardUndo.length = boardRedo.length = 0;
      syncBoardActions();
      boardHistory = [{}];
      boardStep = 0;
      boardScope = "";
      boardOrigin = null;
      $("ch-board-origin").classList.add("hidden");
      isolation = null;
    }

    // Place successive groups on a square perimeter. Opposite slots fill first,
    // so small groups stay balanced without overlapping rectangular cards.
    function compactBoardPositions(ids, anchor, positions, width, height) {
      const cx = width / 2, cy = height / 2;
      positions[anchor] = { x: cx, y: cy };
      const others = ids.filter(id => id !== anchor);
      for (let radius = 1, start = 0; start < others.length; radius++) {
        const slots = [
          [radius, 0], [-radius, 0], [0, -radius], [0, radius],
        ];
        for (let i = 1; i <= radius; i++) {
          slots.push([radius, i], [-radius, -i], [radius, -i], [-radius, i]);
          if (i < radius) slots.push([i, radius], [-i, -radius], [i, -radius], [-i, radius]);
        }
        for (const [x, y] of slots) {
          if (start === others.length) break;
          positions[others[start++]] = { x: cx + x * 232, y: cy + y * 230 };
        }
      }
    }

    function renderBoard(savedPositions) {
      const supportsWatch = Boolean(activeItem?.installments?.length || activeItem?.watchOrder?.length);
      boardWatchMode = boardWatchMode && supportsWatch;
      const mode = $("ch-board-watch-mode");
      mode.classList.toggle("hidden", !supportsWatch);
      mode.textContent = boardWatchMode ? "Dossiers" : "Watch Order";
      mode.setAttribute("aria-pressed", String(boardWatchMode));
      $("ch-board").setAttribute("aria-label", boardWatchMode ? "Watch Order Board" : "Conspiracy Board");
      $("ch-board-heading").textContent = boardWatchMode ? "Watch Order" : "Conspiracy Board";
      $("ch-board-watch-panel").classList.toggle("hidden", !boardWatchMode);
      $("ch-board").classList.toggle("is-watch-mode", boardWatchMode);
      if (boardWatchMode) {
        clearBoardModes();
        $("ch-board-branch-bar").classList.add("hidden");
        renderBoardWatch();
        return;
      }
      const canvasEl = $("ch-board-canvas");
      const surfaceEl = $("ch-board-surface");
      const svgEl = $("ch-board-strings");
      const nodesEl = $("ch-board-nodes");
      const branchBarEl = $("ch-board-branch-bar");
      if (!canvasEl || !surfaceEl || !svgEl || !nodesEl) return;
      nodesEl.innerHTML = "";
      svgEl.innerHTML = "";
      hoveredBoardIdx = null;

      const entries = filteredEntries.map(entry => resolveEntry(entry));
      const scope = JSON.stringify([activeItem?.id, gateValue, entries.map(entry => entry.id)]);
      if (boardScope !== scope) {
        clearBoardModes();
        boardScope = scope;
      }
      const byId = new Map(entries.map(entry => [entry.id, entry]));
      const unlocked = id => byId.has(id) && !isLocked(byId.get(id));
      if ((isolation && !unlocked(isolation.id)) || (boardNeighbors && !unlocked(boardNeighbors.values().next().value))) {
        clearBoardModes();
      }
      // The count and the expansion use the same filtered, spoiler-safe graph.
      const links = new Map();
      if (boardNeighbors || isolation) {
        for (const entry of entries) if (!isLocked(entry)) links.set(entry.id, new Set());
        for (const entry of entries) {
          if (!links.has(entry.id)) continue;
          for (const id of entry.connections || []) {
            if (!links.has(id) || isLocked(connectionDetails(entry, byId.get(id)))) continue;
            links.get(entry.id).add(id);
            links.get(id).add(entry.id);
          }
        }
      }
      const neighbors = new Set(boardHistory[boardStep].retained);
      for (const id of boardNeighbors || []) {
        neighbors.add(id);
        for (const target of links.get(id) || []) neighbors.add(target);
      }
      const visibleNode = entry => isolation ? (isolation.group ? isolation.ids.has(entry.id) && !isLocked(entry) : entry.id === isolation.id) :
        !boardNeighbors || (!isLocked(entry) && neighbors.has(entry.id));
      const visible = entries.filter(visibleNode);
      hiddenConnections.clear();
      if (boardNeighbors || isolation) {
        const shown = new Set(visible.map(entry => entry.id));
        for (const id of shown) {
          const missing = [...links.get(id)].filter(target => !shown.has(target));
          if (missing.length) hiddenConnections.set(id, missing);
        }
      }
      $("ch-board-expand").disabled = !hiddenConnections.size;
      for (const id of markedCards) {
        if (!unlocked(id) || !visibleNode(byId.get(id))) markedCards.delete(id);
      }
      if ((boardNeighbors || isolation) && !visible.includes(entries[activeIndex])) {
        activeIndex = entries.indexOf(visible[0]);
      }
      const isolateButton = $("ch-board-isolate");
      isolateButton.disabled = !entries.some(entry => !isLocked(entry));
      isolateButton.setAttribute("aria-pressed", String(Boolean(isolation)));
      $("ch-board").classList.toggle("is-compact", Boolean(isolation || boardNeighbors));
      const neighborsButton = $("ch-board-neighbors");
      neighborsButton.disabled = !boardNeighbors && !entries.some(entry => !isLocked(entry));
      neighborsButton.setAttribute("aria-pressed", String(Boolean(boardNeighbors)));
      renderBoardTrail(visible, byId);
      const nodeCount = `${pad2(visible.length)} ${visible.length === 1 ? "NODE" : "NODES"}`;
      $("ch-counter").textContent = nodeCount;
      const boardCount = $("ch-board-filter-count");
      if (boardCount.textContent !== nodeCount) boardCount.textContent = nodeCount;
      const empty = entries.length === 0;
      $("ch-board-empty").classList.toggle("hidden", !empty);
      const hasPins = pinnedOnly && getPinnedSet().size > 0;
      $("ch-board-show-pins").classList.toggle("hidden", !empty || !hasPins);
      if (empty) {
        $("ch-board-empty-message").textContent = pinnedOnly
          ? hasPins
            ? "No pinned dossiers match these filters."
            : "No pinned dossiers yet. Open a dossier and select Pin to save it here."
          : "No dossiers match these filters.";
        boardPosMap = {};
        return;
      }

      const branches = activeItem && Array.isArray(activeItem.branches) ? activeItem.branches : [];
      if (activeBoardBranch && !branches.some((b) => b.id === activeBoardBranch)) {
        activeBoardBranch = null;
      }
      if (branchBarEl) {
        if (!branches.length) {
          branchBarEl.classList.add("hidden");
          branchBarEl.innerHTML = "";
        } else {
          branchBarEl.classList.remove("hidden");
          branchBarEl.innerHTML = `
            <span class="mono-label board-branch-label">TIMELINE:</span>
            <button type="button" class="util-btn board-branch-pill${!activeBoardBranch ? " active" : ""}" data-branch="all">ALL TIMELINES</button>
            ${branches
              .map(
                (b) =>
                  `<button type="button" class="util-btn board-branch-pill${activeBoardBranch === b.id ? " active" : ""}" data-branch="${esc(b.id)}"${b.accent ? ` data-accent="${esc(b.accent)}"` : ""}>${esc(b.label || b.id)}</button>`
              )
              .join("")}
          `;
        }
      }

      const layoutBarEl = $("ch-board-layout-bar");
      if (layoutBarEl) {
        layoutBarEl.querySelectorAll(".board-layout-pill").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.layout === boardLayout);
        });
      }
      syncBoardResetPosButton();

      const baseWidth = Math.max(760, canvasEl.clientWidth || 960);
      const minH = boardFullscreen ? Math.max(520, canvasEl.clientHeight || 640) : 520;
      let width = baseWidth;
      let totalH = minH;

      const posMap = {};
      boardPosMap = posMap;
      const nodeEls = {};

      if (boardNeighbors || isolation) {
        const anchor = isolation?.id || boardNeighbors.values().next().value;
        const rings = Math.ceil((Math.sqrt(visible.length) - 1) / 2);
        width = Math.max(width, (rings * 2 + 1) * 232);
        totalH = Math.max(totalH, (rings * 2 + 1) * 230);
        const ids = visible.map(entry => entry.id);
        // Keep selected roots together on the inner rings.
        if (boardNeighbors) ids.sort((a, b) => Number(boardNeighbors.has(b)) - Number(boardNeighbors.has(a)));
        compactBoardPositions(ids, anchor, posMap, width, totalH);
      } else if (boardLayout === "timeline") {
        const sortedPairs = entries
          .map((d, idx) => ({
            d,
            idx,
            order: Number.isFinite(d.chronologyOrder) ? d.chronologyOrder : (d.minSeason || 1) * 1000 + idx,
          }))
          .sort((a, b) => a.order - b.order || a.idx - b.idx);

        const rowKeyFor = (d) => {
          if (branches.length) {
            const match = branches.find((b) => entryHasBranch(d, b.id));
            return match ? match.id : "_other";
          }
          const sec = getSector(d);
          if (sec) return sec;
          return d.type || "other";
        };

        const rowKeys = [];
        if (branches.length) {
          branches.forEach((b) => {
            if (entries.some((d) => entryHasBranch(d, b.id))) rowKeys.push(b.id);
          });
          if (entries.some((d) => !branches.some((b) => entryHasBranch(d, b.id)))) rowKeys.push("_other");
        } else {
          sortedPairs.forEach(({ d }) => {
            const k = rowKeyFor(d);
            if (!rowKeys.includes(k)) rowKeys.push(k);
          });
        }
        if (!rowKeys.length) rowKeys.push("_default");

        const padX = 140;
        const padY = 125;
        const colStep = 225;
        const rowStep = 232;
        width = Math.max(baseWidth, padX * 2 + Math.max(0, sortedPairs.length - 1) * colStep);
        totalH = Math.max(minH, padY + Math.max(0, rowKeys.length - 1) * rowStep + 125);

        sortedPairs.forEach(({ d }, sIdx) => {
          const rIdx = Math.max(0, rowKeys.indexOf(rowKeyFor(d)));
          posMap[d.id] = {
            x: padX + sIdx * colStep,
            y: padY + rIdx * rowStep,
          };
        });
      } else if (boardLayout === "columns") {
        const groups = {};
        entries.forEach((d) => {
          const k = d.type || "other";
          if (!groups[k]) groups[k] = [];
          groups[k].push(d);
        });
        const catOrder = (activeItem && Array.isArray(activeItem.categories) ? activeItem.categories : [])
          .filter((c) => c.id !== "all")
          .map((c) => c.id);
        const colKeys = [];
        catOrder.forEach((id) => {
          if (groups[id] && groups[id].length) colKeys.push(id);
        });
        Object.keys(groups).forEach((k) => {
          if (!colKeys.includes(k)) colKeys.push(k);
        });

        const padX = 135;
        const padY = 120;
        const colW = 240;
        const rowH = 224;
        const maxColLen = colKeys.reduce((m, k) => Math.max(m, groups[k].length), 0);
        width = Math.max(baseWidth, padX * 2 + Math.max(0, colKeys.length - 1) * colW);
        totalH = Math.max(minH, padY + Math.max(0, maxColLen - 1) * rowH + 120);

        colKeys.forEach((k, cIdx) => {
          groups[k].forEach((d, rIdx) => {
            posMap[d.id] = {
              x: padX + cIdx * colW,
              y: padY + rIdx * rowH,
            };
          });
        });
      } else if (boardLayout === "ring") {
        const n = entries.length;
        if (n <= 1) {
          totalH = minH;
          if (n === 1) posMap[entries[0].id] = { x: width / 2, y: totalH / 2 };
        } else {
          const minCirc = n * 225;
          const rx = Math.max(280, baseWidth * 0.36, (minCirc / (Math.PI * 2)) * 1.18);
          const ry = Math.max(205, minH * 0.36, (minCirc / (Math.PI * 2)) * 0.85);
          width = Math.max(baseWidth, Math.ceil(rx * 2 + 260));
          totalH = Math.max(minH, Math.ceil(ry * 2 + 250));
          const cx = width / 2;
          const cy = totalH / 2;
          entries.forEach((d, idx) => {
            const angle = (idx / n) * Math.PI * 2 - Math.PI / 2;
            posMap[d.id] = {
              x: cx + Math.cos(angle) * rx,
              y: cy + Math.sin(angle) * ry,
            };
          });
        }
      } else {
        const maxCols = boardFullscreen ? 6 : 4;
        const cols = Math.max(3, Math.min(maxCols, Math.floor(width / 235)));
        const cellW = width / cols;
        const cellH = 224;
        const rows = Math.ceil(entries.length / cols);
        totalH = Math.max(minH, rows * cellH + 80);
        entries.forEach((d, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const staggerY = col % 2 === 1 ? 26 : 0;
          posMap[d.id] = {
            x: col * cellW + cellW / 2,
            y: row * cellH + 115 + staggerY,
          };
        });
      }

      const customPositions = activeItem && !boardNeighbors && !isolation ? loadBoardCustomPositions(activeItem.id, boardLayout) : {};
      entries.forEach((d) => {
        const saved = savedPositions?.[d.id] || customPositions[d.id];
        if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
          posMap[d.id] = { x: saved.x, y: saved.y };
        }
      });

      if (boardFullscreen) {
        canvasEl.style.height = "";
      } else {
        canvasEl.style.height = `${Math.min(760, totalH)}px`;
      }
      surfaceEl.style.width = `${width}px`;
      surfaceEl.style.height = `${totalH}px`;
      svgEl.setAttribute("viewBox", `0 0 ${width} ${totalH}`);

      const pins = getPinnedSet();
      entries.forEach((d, idx) => {
        if (!visibleNode(d)) return;
        const { x, y } = posMap[d.id];

        const locked = isLocked(d);
        const node = document.createElement("div");
        node.className = `board-node${locked ? " is-spoiled" : ""}`;
        node.dataset.id = d.id;
        node.dataset.accent = d.accent;
        node.style.left = `${x}px`;
        node.style.top = `${y}px`;
        node.setAttribute("tabindex", "0");

        const thumbHtml = d.image && !locked
          ? `<img src="${d.image}" alt="${d.title}" draggable="false" style="object-position:${d.imagePos || "center 20%"}" loading="lazy" onerror="this.style.display='none'" />`
          : `<div class="board-node-icon">${getIcon(d.iconKey)}</div>`;

        node.innerHTML = `
          <div class="board-pin" aria-hidden="true"></div>
          ${!locked && pins.has(d.id) ? '<span class="board-node-pinned" role="img" aria-label="Pinned"></span>' : ""}
          <div class="board-node-thumb">${thumbHtml}</div>
          <div class="board-node-meta">
            <span class="board-node-title">${locked ? "[REDACTED]" : d.title}</span>
            <span class="board-node-sub">${locked ? spoilerRequirement(d.minSeason) : d.categoryLabel}</span>
          </div>
        `;

        let nodeMoved = false;
        node.addEventListener("pointerdown", (e) => {
          if (e.button !== 0) return;
          e.stopPropagation();
          nodeMoved = false;
          const startX = e.clientX;
          const startY = e.clientY;
          let finishMove;
          const origX = posMap[d.id].x;
          const origY = posMap[d.id].y;
          node.classList.add("is-dragging");

          function onMove(ev) {
            const rawDx = ev.clientX - startX;
            const rawDy = ev.clientY - startY;
            if (!nodeMoved && Math.hypot(rawDx, rawDy) > 5) {
              nodeMoved = true;
              finishMove = beginBoardAction(locked ? "Move card" : "Move " + d.title,
                { persist: !boardNeighbors && !isolation });
            }
            if (!nodeMoved) return;
            posMap[d.id].x = Math.max(-1200, Math.min(width + 1200, origX + rawDx / boardScale));
            posMap[d.id].y = Math.max(-1200, Math.min(totalH + 1200, origY + rawDy / boardScale));
            node.style.left = `${posMap[d.id].x}px`;
            node.style.top = `${posMap[d.id].y}px`;
            drawStrings();
          }
          function onUp() {
            node.classList.remove("is-dragging");
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            window.removeEventListener("pointercancel", onUp);
            if (nodeMoved && activeItem && !boardNeighbors && !isolation && node.isConnected) {
              const saved = loadBoardCustomPositions(activeItem.id, boardLayout);
              saved[d.id] = {
                x: Math.round(posMap[d.id].x * 10) / 10,
                y: Math.round(posMap[d.id].y * 10) / 10,
              };
              saveBoardCustomPositions(activeItem.id, boardLayout, saved);
              syncBoardResetPosButton();
            }
            if (node.isConnected) finishMove?.();
          }
          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
          window.addEventListener("pointercancel", onUp);
        });

        node.addEventListener("click", (e) => {
          e.stopPropagation();
          if (nodeMoved) { nodeMoved = false; return; }
          const changesSelection = isolation?.group
            ? !locked && (!markedCards.has(d.id) || markedCards.size !== 1)
            : !isolation && markedCards.size > 0;
          const finishSelection = changesSelection ? beginBoardAction("Change selection") : null;
          if (isolation?.group && !locked) {
            markedCards = new Set([d.id]);
            syncSelectedBoardNode();
          } else if (!isolation && markedCards.size) {
            markedCards.clear();
            syncSelectedBoardNode();
          }
          activeIndex = idx;
          syncSelectedBoardNode();
          finishSelection?.();
          const modalEl = $("ch-modal");
          const drawerOpen = modalEl && !modalEl.classList.contains("hidden") && !modalEl.classList.contains("is-closing");
          if (drawerOpen && !locked) openModal(filteredEntries[idx]);
        });
        node.addEventListener("dblclick", (e) => {
          e.stopPropagation();
          if (!locked) { activeIndex = idx; openModal(filteredEntries[idx]); }
        });
        node.addEventListener("keydown", (e) => {
          if (e.target === node && e.key === "Enter" && !locked) {
            const modalEl = $("ch-modal");
            const modalOpen = modalEl && !modalEl.classList.contains("hidden") && !modalEl.classList.contains("is-closing");
            if (modalOpen || activeIndex !== idx) return;
            e.preventDefault();
            e.stopPropagation();
            openModal(filteredEntries[idx]);
          }
        });
        node.addEventListener("mouseenter", () => { hoveredBoardIdx = idx; highlightNode(d.id, true); });
        node.addEventListener("mouseleave", () => { if (hoveredBoardIdx === idx) hoveredBoardIdx = null; highlightNode(d.id, false); });

        if (hiddenConnections.has(d.id)) {
          const expand = document.createElement("button");
          expand.className = "util-btn board-expand-connections";
          expand.onclick = (event) => {
            event.stopPropagation();
            expandBoardConnections(markedCards.has(d.id) ? pendingBoardExpansion().roots : [d.id], true);
            focusBoardNodeDom(d.id);
          };
          node.append(expand);
        }
        nodeEls[d.id] = node;
        nodesEl.appendChild(node);
      });
      syncSelectedBoardNode();

      const edgeList = [];
      const seenPairs = new Set();
      entries.forEach((d) => {
        (d.connections || []).forEach((cid) => {
          const target = byId.get(cid);
          if (!posMap[d.id] || !target || !posMap[cid] || isLocked(d) || isLocked(target) || nodeEls[d.id]?.hidden || nodeEls[cid]?.hidden) return;
          const relation = connectionDetails(d, target);
          if (isLocked(relation)) return;
          const pairKey = [d.id, cid].sort().join("::");
          if (seenPairs.has(pairKey)) return;
          seenPairs.add(pairKey);
          const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
          line.setAttribute("class", "board-string-line");
          line.dataset.a = d.id;
          line.dataset.b = cid;
          svgEl.appendChild(line);
          let label;
          if (boardNeighbors && relation.label) {
            label = document.createElementNS(svgEl.namespaceURI, "text");
            label.setAttribute("class", "board-relationship-label");
            label.textContent = relation.label;
            svgEl.appendChild(label);
          }
          edgeList.push({ a: d.id, b: cid, line, label });
        });
      });

      function drawStrings() {
        edgeList.forEach(({ a, b, line, label }) => {
          if (label) {
            label.setAttribute("x", (posMap[a].x + posMap[b].x) / 2);
            label.setAttribute("y", (posMap[a].y + posMap[b].y) / 2 - 58);
          }
          line.setAttribute("x1", posMap[a].x);
          line.setAttribute("y1", posMap[a].y - 52);
          line.setAttribute("x2", posMap[b].x);
          line.setAttribute("y2", posMap[b].y - 52);
        });
      }

      function applyBranchHighlight() {
        if (!activeBoardBranch) {
          Object.values(nodeEls).forEach((el) => el.classList.remove("is-branch-match", "is-dimmed"));
          edgeList.forEach(({ line }) => line.classList.remove("is-branch-edge", "is-dimmed"));
          return;
        }
        const matchedIds = new Set();
        entries.forEach((d) => {
          if (entryHasBranch(d, activeBoardBranch)) matchedIds.add(d.id);
        });
        Object.entries(nodeEls).forEach(([nid, el]) => {
          const match = matchedIds.has(nid);
          el.classList.toggle("is-branch-match", match);
          el.classList.toggle("is-dimmed", !match);
        });
        edgeList.forEach(({ a, b, line }) => {
          const bothMatch = matchedIds.has(a) && matchedIds.has(b);
          line.classList.toggle("is-branch-edge", bothMatch);
          line.classList.toggle("is-dimmed", !bothMatch);
        });
      }

      if (branchBarEl && branches.length) {
        branchBarEl.querySelectorAll(".board-branch-pill").forEach((btn) => {
          btn.addEventListener("click", () => {
            const bid = btn.dataset.branch;
            activeBoardBranch = bid === "all" ? null : bid;
            branchBarEl.querySelectorAll(".board-branch-pill").forEach((b) => {
              const bId = b.dataset.branch;
              b.classList.toggle("active", activeBoardBranch ? bId === activeBoardBranch : bId === "all");
            });
            applyBranchHighlight();
            playTone(540, 0.04);
          });
        });
      }

      function highlightNode(id, active) {
        if (!active) {
          Object.values(nodeEls).forEach((el) => el.classList.remove("is-dimmed", "is-linked"));
          edgeList.forEach(({ line }) => line.classList.remove("is-active", "is-dimmed"));
          applyBranchHighlight();
          return;
        }
        Object.values(nodeEls).forEach((el) => el.classList.remove("is-dimmed", "is-linked"));
        edgeList.forEach(({ line }) => line.classList.remove("is-active", "is-dimmed"));
        const linked = new Set([id]);
        edgeList.forEach(({ a, b, line }) => {
          if (a === id || b === id) {
            linked.add(a); linked.add(b);
            line.classList.add("is-active");
          } else {
            line.classList.add("is-dimmed");
          }
        });
        Object.entries(nodeEls).forEach(([nid, el]) => {
          if (linked.has(nid)) el.classList.add("is-linked");
          else el.classList.add("is-dimmed");
        });
      }

      drawStrings();
      applyBranchHighlight();
      resetBoardView(false);
    }

    function centerActive(animate = true) {
      const track = $("ch-track"); const vp = $("ch-viewport");
      if (viewMode !== "carousel" || !track.children[activeIndex]) return;
      const card = track.children[activeIndex];
      const offset = vp.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
      if (!animate) { track.style.transition = "none"; track.style.transform = `translateX(${offset}px)`; void track.offsetWidth; track.style.transition = ""; }
      else track.style.transform = `translateX(${offset}px)`;
    }

    function setActiveIndex(idx, animate = true) {
      const total = filteredEntries.length; if (!total) return;
      activeIndex = ((idx % total) + total) % total;
      Array.from($("ch-track").children).forEach((c, i) => c.classList.toggle("is-active", i === activeIndex));
      Array.from($("ch-dots").children).forEach((d, i) => d.classList.toggle("active", i === activeIndex));
      $("ch-counter").textContent = `${pad2(activeIndex + 1)} / ${pad2(total)}`;
      centerActive(animate);
      if (animate) playTone(430, 0.035, "sine", 0.025);
    }

    function resetLensState() {
      const modalEl = $("ch-modal");
      const lensPanel = $("ch-lens-panel");
      const lensBtn = $("ch-m-lens");
      if (modalEl) modalEl.classList.remove("is-lens-open");
      if (lensPanel) {
        lensPanel.classList.add("hidden");
        lensPanel.classList.remove("is-lens-shown", "is-lens-closing");
        lensPanel.style.position = "";
        lensPanel.style.top = "";
        lensPanel.style.left = "";
        lensPanel.style.width = "";
        lensPanel.style.margin = "";
      }
      if (lensBtn) lensBtn.setAttribute("aria-pressed", "false");
    }

    function setModalFlipped(flipped) {
      const modalEl = $("ch-modal");
      if (!modalEl) return;
      const isFlipped = Boolean(flipped) && modalCastMatches.length > 0;
      modalEl.classList.toggle("is-flipped", isFlipped);
      if (cfg.preview && modalEntry) cfg.onPreview?.({ view: isFlipped ? "cast" : "modal", id: modalEntry.id, variant: selectedVariants[modalEntry.id] });
      const frontEl = modalEl.querySelector(".modal-card-front");
      const backEl = $("ch-modal-back");
      if (frontEl) {
        frontEl.inert = isFlipped;
        frontEl.setAttribute("aria-hidden", String(isFlipped));
      }
      if (backEl) {
        backEl.inert = !isFlipped;
        backEl.setAttribute("aria-hidden", String(!isFlipped));
      }
    }

    function toggleModalFlip() {
      const modalEl = $("ch-modal");
      if (!modalEl || !modalCastMatches.length) return;
      const next = !modalEl.classList.contains("is-flipped");
      setModalFlipped(next);
      $(next ? "ch-m-unflip-btn" : "ch-m-flip-btn").focus({ preventScroll: true });
      playTone(next ? 620 : 520, 0.05, "triangle", 0.035);
    }

    function renderModalVariants(id, raw, resolved, castFace = false) {
      const group = $(id);
      const variants = raw.variants || [];
      group.classList.toggle("hidden", !variants.length);
      group.replaceChildren();
      variants.forEach((variant) => {
        const button = document.createElement("button");
        const selected = variant.id === resolved._variantId;
        button.type = "button";
        button.className = `variant-btn${selected ? " active" : ""}`;
        const era = { ...raw, ...variant };
        button.disabled = isLocked(era);
        button.textContent = button.disabled
          ? `${variant.label} · ${spoilerRequirement(era.minSeason).toUpperCase()}`
          : variant.label;
        button.dataset.variant = variant.id;
        button.setAttribute("aria-pressed", String(selected));
        if (button.disabled) button.title = `Spoiler Guard: requires ${spoilerRequirement(era.minSeason)}`;
        button.addEventListener("click", () => {
          if (selected) return;
          selectedVariants[raw.id] = variant.id;
          renderCurrentView();
          openModal(raw, true, castFace);
          group.querySelector(".active")?.focus({ preventScroll: true });
        });
        group.appendChild(button);
      });
    }

    function renderModalBack(raw, resolved) {
      const tabsEl = $("ch-m-flip-tabs");
      const bodyEl = $("ch-m-back-body");
      const portraitEl = $("ch-m-cast-portrait");
      const byEra = Boolean(resolved._variantId) && modalCastMatches.some(({ credit }) => credit.variantId);
      const locked = isLocked(resolved);
      const matches = locked ? [] : modalCastMatches.filter(({ credit }) => !byEra || credit.variantId === resolved._variantId);

      renderModalVariants("ch-m-cast-variants", raw, resolved, true);
      tabsEl.classList.toggle("hidden", matches.length < 2);
      tabsEl.replaceChildren();
      matches.forEach(({ person, credit }, idx) => {
        if (matches.length < 2) return;
        const button = document.createElement("button");
        const selected = idx === activeFlipCastIdx;
        button.type = "button";
        button.className = `modal-flip-actor-tab${selected ? " active" : ""}`;
        button.textContent = credit.character ? `${person.name} · ${credit.character}` : person.name;
        button.setAttribute("aria-pressed", String(selected));
        button.addEventListener("click", () => {
          if (selected) return;
          activeFlipCastIdx = idx;
          renderModalBack(raw, resolved);
          tabsEl.querySelector(".active")?.focus({ preventScroll: true });
          playTone(540, 0.035, "sine", 0.025);
        });
        tabsEl.appendChild(button);
      });

      const match = matches[activeFlipCastIdx] || matches[0];
      if (!match) {
        portraitEl.replaceChildren();
        bodyEl.innerHTML = `<h2 class="modal-title">Cast unavailable</h2><p class="modal-briefing">${locked
          ? "This portrayal is locked by Spoiler Guard."
          : "No performer is linked to this era."}</p>`;
        return;
      }

      const { credit, person } = match;
      const isFollowing = getFollowingSet().has(person.id);
      const era = raw.variants?.find((variant) => variant.id === resolved._variantId);
      const subtitle = [credit.character || resolved.title, era?.label, credit.role].filter(Boolean).join(" · ");
      const otherCredits = [...new Set(getPersonCredits(person.id)
        .filter((item) => item.showId !== activeItem.id)
        .map((item) => item.showTitle))].slice(0, 4);

      const castLayout = resolveLayout(activeItem, raw, resolved._variantId, "cast");
      $("ch-modal-back").classList.toggle("is-portrait-modal", castLayout.placement !== "top");
      portraitEl.innerHTML = renderPersonAvatarHtml(person, "modal-cast-avatar");
      frameImage(portraitEl.querySelector("img"), castLayout);
      bodyEl.innerHTML = `
        <div class="modal-title-row">
          <div><h2 class="modal-title modal-back-name">${esc(person.name)}</h2><p class="modal-subtitle">${esc(subtitle)}</p></div>
        </div>
        ${person.bio ? `<p class="modal-briefing">${esc(person.bio)}</p>${sourceLink(person.bioSource, "Bio source")}` : ""}
        ${otherCredits.length ? `<div class="modal-panel">
          <span class="intel-label">ALSO CREDITED IN</span>
          <div class="chip-row">${otherCredits.map((title) => `<span class="chapter-chip">${esc(title)}</span>`).join("")}</div>
        </div>` : ""}
        ${renderCreditsLens(person)}
        <div class="modal-actions-bar">
          <div class="modal-nav-group">
            <button type="button" class="util-btn person-follow-btn${isFollowing ? " is-following" : ""}" id="ch-m-flip-follow" data-person-id="${esc(person.id)}" aria-pressed="${isFollowing}">${isFollowing ? "&#9733; FOLLOWING" : "&#9734; FOLLOW"}</button>
            <button type="button" class="util-btn" id="ch-m-flip-profile">FULL PROFILE &amp; CREDITS &rarr;</button>
          </div>
        </div>
      `;

      bindCreditsLens(bodyEl);

      $("ch-m-flip-follow").addEventListener("click", () => toggleFollowPerson(person.id));
      $("ch-m-flip-profile").addEventListener("click", () => openPersonModal(person.id));
    }

    function openModal(raw, preserveLens = false, keepCastFace = false) {
      const keepLens = preserveLens && $("ch-modal") && $("ch-modal").classList.contains("is-lens-open");
      const d = resolveEntry(raw);
      filmModalState = null;
      modalEntry = raw;
      $("ch-m-board").classList.toggle("hidden", cfg.preview || ![...layouts, "timeline"].includes(viewMode) ||
        isLocked(d) || !filteredEntries.some(entry => entry.id === raw.id));
      if (!keepLens) resetLensState();
      recordRecentDossier(activeItem, d);

      const castList = Array.isArray(activeItem?.credits?.cast) ? activeItem.credits.cast : [];
      modalCastMatches = castList
        .filter((credit) => credit?.dossierId === raw.id && creditIsVisible(activeItem, credit))
        .map((credit) => ({ credit, person: peopleMap[credit.personId] }))
        .filter(({ person }) => person);
      activeFlipCastIdx = 0;

      setModalFlipped(keepCastFace);
      $("ch-m-flip-btn").classList.toggle("hidden", !modalCastMatches.length);
      if (modalCastMatches.length) renderModalBack(raw, d);

      const isPinned = getPinnedSet().has(d.id);
      const mp = $("ch-m-pin");
      if (mp) { mp.setAttribute("aria-pressed", String(isPinned)); mp.textContent = isPinned ? "★ PINNED" : "★ PIN"; }
      const mMed = $("ch-m-medium");
      if (mMed) { mMed.classList.add("hidden"); mMed.textContent = ""; mMed.removeAttribute("data-medium"); }
      const mOpenArch = $("ch-m-open-archive");
      if (mOpenArch) { mOpenArch.classList.add("hidden"); mOpenArch.onclick = null; }
      renderModalVariants("ch-m-variants", raw, d);
      $("ch-m-emblem").innerHTML = getIcon(d.iconKey);
      const modalCardEl = $("ch-modal").querySelector(".modal-card-front");
      const flipInnerEl = $("ch-modal-flip-inner");
      if (modalCardEl) modalCardEl.classList.toggle("has-cast-flip", modalCastMatches.length > 0);
      const mImg = $("ch-m-img");
      const layout = resolveLayout(activeItem, raw, d._variantId, "modal");
      function syncModalOrientation() {
        const auto = d.type === "character" || (mImg.naturalWidth > 0 && mImg.naturalHeight >= mImg.naturalWidth * 0.92);
        const isPortrait = layout.placement === "left" || (layout.placement !== "top" && auto);
        if (modalCardEl) modalCardEl.classList.toggle("is-portrait-modal", isPortrait);
        if (flipInnerEl) flipInnerEl.classList.toggle("is-portrait-modal", isPortrait);
      }
      if (d.image) {
        mImg.onload = syncModalOrientation;
        mImg.src = d.image;
        mImg.alt = d.title;
        frameImage(mImg, layout, d.imagePos || "center top");
        mImg.style.display = "block";
        mImg.onerror = () => { mImg.style.display = "none"; if (modalCardEl) modalCardEl.classList.remove("is-portrait-modal"); if (flipInnerEl) flipInnerEl.classList.remove("is-portrait-modal"); };
        syncModalOrientation();
      } else {
        mImg.style.display = "none";
        if (modalCardEl) modalCardEl.classList.remove("is-portrait-modal");
        if (flipInnerEl) flipInnerEl.classList.remove("is-portrait-modal");
      }
      $("ch-m-cat").textContent = d.categoryLabel; $("ch-m-date").textContent = d.timelineDate;
      $("ch-m-title").textContent = d.title; $("ch-m-sub").textContent = d.subtitle;
      $("ch-m-sector").textContent = getSector(d); $("ch-m-status").textContent = d.status || "";
      $("ch-m-brief").textContent = d.briefing || d.summary;
      setDrawerIntel(d.intelLabel, d.intelValue, !isLocked(d) && hasCardIntel(d));

      const chips = $("ch-m-chips"); chips.innerHTML = "";
      (d.appearances || []).forEach((ch) => { const s = document.createElement("span"); s.className = "chapter-chip"; s.textContent = ch; chips.appendChild(s); });
      (d.sources || []).forEach((src) => { const a = document.createElement("a"); a.className = "source-chip"; a.href = src.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = `${src.label} ↗`; chips.appendChild(a); });

      const conns = $("ch-m-conns"); conns.innerHTML = "";
      (d.connections || []).forEach((cid) => {
        const rawTarget = getEntries(activeItem).find(x => x.id === cid);
        if (!rawTarget) return;
        const target = resolveEntry(rawTarget);
        const relation = connectionDetails(d, target);
        if (isLocked(target) || isLocked(relation)) return;
        const btn = document.createElement("button"); btn.className = "connection-chip"; btn.textContent = `${target.title} →`;
        if (relation.label) btn.title = relation.label;
        btn.addEventListener("click", () => {
          if (cfg.preview) return openModal(rawTarget);
          let ti = filteredEntries.findIndex((x) => x.id === cid);
          if (ti === -1) { resetFilters(); ti = filteredEntries.findIndex((x) => x.id === cid); }
          if (ti !== -1) {
            if (viewMode === "board") {
              activeIndex = ti;
              openModal(filteredEntries[ti]);
              if (focusedBoardNodeId !== null || boardScale > 1.05) {
                focusBoardNode(filteredEntries[ti].id, true);
              }
            } else {
              closeModal();
              if (!layouts.includes(viewMode)) setViewMode(preference("records").mode);
              setActiveIndex(ti);
              if (viewMode !== "carousel") $("ch-track").children[ti]?.scrollIntoView({ block: "nearest" });
            }
          }
        });
        conns.appendChild(btn);
      });

      // Field Notes
      const notesInput = $("ch-m-notes");
      const notesStatus = $("ch-m-notes-status");
      const notesWrap = $("ch-m-notes-wrap");
      if (notesInput && activeItem) {
        const savedNote = getNote(activeItem.id, d.id);
        notesInput.value = savedNote;
        if (notesStatus) notesStatus.textContent = savedNote.trim() ? "SAVED" : "";
        if (notesWrap) notesWrap.open = Boolean(savedNote.trim());
      }

      // In-Universe LENS
      const rawLens = Array.isArray(d.lens) ? d.lens : [];
      const unlockedLens = rawLens.filter((card) => {
        if (cfg.gateMode === "spoiler") return (card.minSeason || 1) <= gateValue;
        return true;
      });
      const lensBtn = $("ch-m-lens");
      const lensPanel = $("ch-lens-panel");
      if (lensBtn && lensPanel) {
        if (unlockedLens.length >= 1) {
          lensBtn.classList.remove("hidden");
          lensBtn.innerHTML = keepLens ? "&#10005; CLOSE LENS" : `&#9678; LENS (${unlockedLens.length})`;
          lensBtn.setAttribute("aria-pressed", keepLens ? "true" : "false");
          if (keepLens) {
            lensPanel.classList.remove("hidden", "is-lens-closing");
            lensPanel.classList.add("is-lens-shown");
            if ($("ch-modal")) $("ch-modal").classList.add("is-lens-open");
          }
          lensPanel.dataset.lensLayout = lensLayout;
          lensPanel.innerHTML = `
            <div class="lens-panel-head">
              <div class="lens-panel-meta">
                <span class="card-type-pill">IN-UNIVERSE LENS</span>
                <span class="mono-label">${unlockedLens.length} INTEL NODE${unlockedLens.length === 1 ? "" : "S"}</span>
              </div>
              <div class="lens-layout-toggle" role="group" aria-label="Lens card layout">
                <button type="button" class="lens-layout-btn${lensLayout === "compact" ? " active" : ""}" data-lens-layout="compact" title="Compact list">COMPACT</button>
                <button type="button" class="lens-layout-btn${lensLayout === "list" ? " active" : ""}" data-lens-layout="list" title="Spacious single-row list">LIST</button>
                <button type="button" class="lens-layout-btn${lensLayout === "grid" ? " active" : ""}" data-lens-layout="grid" title="2-column grid">GRID</button>
              </div>
            </div>
            <div class="lens-cards-grid">
              ${unlockedLens.map((c, idx) => {
                const acc = ["emerald", "crimson", "gold"].includes(c.accent) ? c.accent : "emerald";
                const sBadge = c.minSeason ? `<span class="meta-badge">${usesSeasonSpoilers(activeItem) ? "S" : "LEVEL "}${c.minSeason}</span>` : "";
                return `
                  <div class="lens-card" data-accent="${acc}" style="--lens-idx:${idx}">
                    <div class="lens-card-top">
                      <span class="intel-label">${esc(c.label || "INTEL")}</span>
                      ${sBadge}
                    </div>
                    <div class="lens-card-title">${esc(c.title || "")}</div>
                    <div class="lens-card-val">${esc(c.value || "")}</div>
                  </div>
                `;
              }).join("")}
            </div>
          `;
          lensPanel.querySelectorAll(".lens-layout-btn").forEach((lbtn) => {
            lbtn.addEventListener("click", () => {
              const nextLayout = lbtn.dataset.lensLayout;
              if (!["compact", "list", "grid"].includes(nextLayout)) return;
              lensLayout = nextLayout;
              lensPanel.dataset.lensLayout = nextLayout;
              try { localStorage.setItem(`${prefix}:lensLayout`, nextLayout); } catch {}
              lensPanel.querySelectorAll(".lens-layout-btn").forEach((b) => {
                b.classList.toggle("active", b.dataset.lensLayout === nextLayout);
              });
              playTone(540, 0.035, "sine", 0.025);
            });
          });
        } else {
          resetLensState();
          lensBtn.classList.add("hidden");
          lensPanel.innerHTML = "";
        }
      }

      const useSideDrawer = viewMode === "board" && window.innerWidth >= 900;
      const modalEl = $("ch-modal");
      if (drawerCloseTimer) {
        clearTimeout(drawerCloseTimer);
        drawerCloseTimer = null;
      }
      modalEl.classList.remove("is-closing");
      modalEl.classList.toggle("is-side-drawer", useSideDrawer);
      modalEl.classList.remove("hidden");
      const boardEl = $("ch-board");
      if (boardEl) boardEl.classList.toggle("has-drawer", useSideDrawer);
      try { const u = new URL(window.location.href); u.searchParams.set("card", d.id); window.history.replaceState(null, "", u.toString()); } catch {}
      syncSelectedBoardNode();
      playTone(720, 0.06, "triangle", 0.04);
    }

    function openFilmModal(films, index, branchTitle) {
      if (!Array.isArray(films) || !films.length) return;
      const safeIdx = ((index % films.length) + films.length) % films.length;
      const film = films[safeIdx];
      $("ch-m-board").classList.add("hidden");
      filmModalState = { films, index: safeIdx, branchTitle: branchTitle || "FILM TIMELINE" };
      modalEntry = null;
      modalCastMatches = [];
      activeFlipCastIdx = 0;
      setModalFlipped(false);
      const flipBtn = $("ch-m-flip-btn");
      if (flipBtn) flipBtn.classList.add("hidden");
      resetLensState();

      const mp = $("ch-m-pin");
      if (mp) { mp.setAttribute("aria-pressed", "false"); mp.textContent = "★ PIN"; }
      const mv = $("ch-m-variants");
      if (mv) { mv.classList.add("hidden"); mv.innerHTML = ""; }

      const emblemEl = $("ch-m-emblem");
      if (emblemEl) emblemEl.innerHTML = getIcon(activeItem && activeItem.icons ? Object.keys(activeItem.icons)[0] : "");

      const modalCardEl = $("ch-modal").querySelector(".modal-card-front");
      const flipInnerEl = $("ch-modal-flip-inner");
      if (modalCardEl) modalCardEl.classList.remove("has-cast-flip");
      const mImg = $("ch-m-img");
      const allEntries = getEntries(activeItem);
      const dossierIds = Array.isArray(film.dossiers) ? film.dossiers : [];
      const validDossiers = dossierIds
        .map((did) => allEntries.find((x) => x.id === did))
        .filter((target) => target && !isLocked(resolveEntry(target)));

      frameImage(mImg, {});
      const coverSrc = getInstallmentCover(film, validDossiers);
      function syncModalOrientation() {
        const isPortrait = mImg.naturalWidth > 0 && mImg.naturalHeight >= mImg.naturalWidth * 0.92;
        if (modalCardEl) modalCardEl.classList.toggle("is-portrait-modal", isPortrait);
        if (flipInnerEl) flipInnerEl.classList.toggle("is-portrait-modal", isPortrait);
      }
      if (coverSrc) {
        mImg.onload = syncModalOrientation;
        mImg.src = coverSrc;
        mImg.alt = film.title || "Film poster";
        mImg.style.objectPosition = "center center";
        mImg.style.display = "block";
        mImg.onerror = () => { mImg.style.display = "none"; if (modalCardEl) modalCardEl.classList.remove("is-portrait-modal"); if (flipInnerEl) flipInnerEl.classList.remove("is-portrait-modal"); };
        if (mImg.complete && mImg.naturalWidth) syncModalOrientation();
      } else {
        mImg.style.display = "none";
        if (modalCardEl) modalCardEl.classList.remove("is-portrait-modal");
        if (flipInnerEl) flipInnerEl.classList.remove("is-portrait-modal");
      }

      const position = film.position ?? film.number;
      const numLabel = position != null
        ? (typeof position === "number" ? `#${pad2(position)}` : String(position))
        : `#${pad2(safeIdx + 1)}`;

      $("ch-m-cat").textContent = filmModalState.branchTitle;
      $("ch-m-date").textContent = film.year ? String(film.year) : "";
      $("ch-m-title").textContent = film.title || `Film ${safeIdx + 1}`;
      $("ch-m-sub").textContent = [numLabel, film.runtime].filter(Boolean).join(" • ");
      $("ch-m-sector").textContent = `${safeIdx + 1} OF ${films.length}`;
      $("ch-m-status").textContent = filmModalState.branchTitle;

      const mMed = $("ch-m-medium");
      const mediumLabel = getInstallmentMediumLabel(film.medium);
      if (mMed) {
        if (mediumLabel) {
          mMed.textContent = mediumLabel;
          mMed.dataset.medium = String(film.medium).toLowerCase();
          mMed.classList.remove("hidden");
        } else {
          mMed.classList.add("hidden");
          mMed.textContent = "";
          mMed.removeAttribute("data-medium");
        }
      }

      const showsMap = getAllShowsMap();
      const linkedShow = film.linkedItemId ? showsMap[film.linkedItemId] : null;
      const mOpenArch = $("ch-m-open-archive");
      if (mOpenArch) {
        if (linkedShow) {
          mOpenArch.classList.remove("hidden");
          mOpenArch.onclick = () => {
            closeModal(true);
            loadItem(film.linkedItemId, false, true);
            playTone(660, 0.05, "triangle", 0.04);
          };
        } else {
          mOpenArch.classList.add("hidden");
          mOpenArch.onclick = null;
        }
      }

      const brief = $("ch-m-brief");
      const summary = getInstallmentSummary(film);
      const notes = isLocked(film) ? [] : [["Why watch", film.whyWatch], ["Connects to", film.connectsTo]];
      brief.textContent = [summary, ...notes.filter(([, value]) => value).map(([label, value]) => `${label} · ${value}`)]
        .filter(Boolean).join("\n\n");
      setDrawerIntel("RELEASE & RUNTIME", [film.year || film.releaseDate, film.runtime].filter(Boolean).join(" • ") ||
        getInstallmentMediumLabel(film.medium) || "FEATURE FILM");

      const chips = $("ch-m-chips");
      if (chips) {
        chips.innerHTML = "";
        [filmModalState.branchTitle, film.year ? String(film.year) : null, film.runtime].filter(Boolean).forEach((lbl) => {
          const s = document.createElement("span");
          s.className = "chapter-chip";
          s.textContent = lbl;
          chips.appendChild(s);
        });
      }

      const conns = $("ch-m-conns");
      if (conns) {
        conns.innerHTML = "";
        validDossiers.forEach((target) => {
          const btn = document.createElement("button");
          btn.className = "connection-chip";
          btn.textContent = `${target.title} →`;
          btn.addEventListener("click", () => {
            openModal(target);
          });
          conns.appendChild(btn);
        });
      }

      const lensToggleBtn = $("ch-m-lens");
      if (lensToggleBtn) lensToggleBtn.classList.add("hidden");

      const modalEl = $("ch-modal");
      if (drawerCloseTimer) {
        clearTimeout(drawerCloseTimer);
        drawerCloseTimer = null;
      }
      modalEl.classList.remove("is-closing");
      const useSideDrawer = viewMode === "board" && window.innerWidth >= 900;
      modalEl.classList.toggle("is-side-drawer", useSideDrawer);
      modalEl.classList.remove("hidden");
      const boardEl = $("ch-board");
      if (boardEl) boardEl.classList.toggle("has-drawer", useSideDrawer);
      playTone(720, 0.06, "triangle", 0.04);
    }

    function closeModal(immediate = false) {
      if (cfg.preview) cfg.onPreview?.({ view: "card", id: filteredEntries[0]?.id, variant: selectedVariants[filteredEntries[0]?.id] });
      const modalEl = $("ch-modal");
      const boardEl = $("ch-board");
      modalEntry = null;
      filmModalState = null;
      modalCastMatches = [];
      activeFlipCastIdx = 0;
      const flipBtn = $("ch-m-flip-btn");
      if (flipBtn) flipBtn.classList.add("hidden");
      const frontCard = modalEl && modalEl.querySelector(".modal-card-front");
      if (frontCard) frontCard.classList.remove("has-cast-flip");
      resetLensState();
      if (drawerCloseTimer) {
        clearTimeout(drawerCloseTimer);
        drawerCloseTimer = null;
      }
      if (boardEl) boardEl.classList.remove("has-drawer");
      const shouldAnimateDrawer =
        immediate !== true &&
        modalEl &&
        !modalEl.classList.contains("hidden") &&
        modalEl.classList.contains("is-side-drawer") &&
        !reducedMotion;
      if (shouldAnimateDrawer) {
        modalEl.classList.add("is-closing");
        syncSelectedBoardNode();
        drawerCloseTimer = setTimeout(() => {
          modalEl.classList.add("hidden");
          modalEl.classList.remove("is-side-drawer", "is-closing");
          setModalFlipped(false);
          drawerCloseTimer = null;
          syncSelectedBoardNode();
        }, 300);
        return;
      }
      if (modalEl) {
        modalEl.classList.add("hidden");
        modalEl.classList.remove("is-side-drawer", "is-closing");
        setModalFlipped(false);
      }
      syncSelectedBoardNode();
    }

    function stepModal(delta) {
      if (filmModalState && Array.isArray(filmModalState.films) && filmModalState.films.length) {
        const len = filmModalState.films.length;
        const nextIdx = ((filmModalState.index + delta) % len + len) % len;
        openFilmModal(filmModalState.films, nextIdx, filmModalState.branchTitle);
        return;
      }
      if (!filteredEntries.length) return;
      let next = activeIndex + delta;
      for (let i = 0; i < filteredEntries.length; i++) {
        const candIdx = ((next % filteredEntries.length) + filteredEntries.length) % filteredEntries.length;
        const candidate = filteredEntries[candIdx];
        if (viewMode === "board" ? canSelectBoardEntry(candidate) : !isLocked(resolveEntry(candidate))) {
          if (viewMode === "board") activeIndex = candIdx;
          else setActiveIndex(candIdx);
          openModal(filteredEntries[candIdx], true);
          if (viewMode === "board") focusBoardNode(filteredEntries[candIdx].id, true);
          return;
        }
        next += delta;
      }
    }

    $("ch-m-prev").addEventListener("click", () => stepModal(-1));
    $("ch-m-next").addEventListener("click", () => stepModal(1));
    $("ch-m-pin").addEventListener("click", () => { if (modalEntry) togglePin(modalEntry); });
    $("ch-m-share").addEventListener("click", async () => {
      const url = buildShareUrl(activeItem && activeItem.id, modalEntry && modalEntry.id);
      copyShareUrl(url, "DOSSIER SHARE LINK COPIED");
    });

    let lensHideTimer = null;
    let cardFlipGlideTimer = null;
    function animateModalCardGlide(fn) {
      const scene = $("ch-modal-flip-scene");
      if (!scene || reducedMotion) {
        fn();
        return;
      }
      if (cardFlipGlideTimer) {
        clearTimeout(cardFlipGlideTimer);
        cardFlipGlideTimer = null;
      }
      scene.style.transition = "none";
      scene.style.transform = "";
      const first = scene.getBoundingClientRect();
      fn();
      const last = scene.getBoundingClientRect();
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = last.width > 0 ? first.width / last.width : 1;
      const sy = last.height > 0 ? first.height / last.height : 1;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 || Math.abs(sx - 1) > 0.01 || Math.abs(sy - 1) > 0.01) {
        scene.style.transformOrigin = "top left";
        scene.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
        void scene.offsetWidth;
        scene.style.transition = "transform 600ms cubic-bezier(0.4, 0, 0.2, 1)";
        scene.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
        cardFlipGlideTimer = setTimeout(() => {
          scene.style.transition = "";
          scene.style.transform = "";
          scene.style.transformOrigin = "";
          cardFlipGlideTimer = null;
        }, 610);
      }
    }

    if ($("ch-m-lens")) {
      $("ch-m-lens").addEventListener("click", () => {
        const modalEl = $("ch-modal");
        const lensPanel = $("ch-lens-panel");
        const btn = $("ch-m-lens");
        if (!modalEl || !lensPanel || !lensPanel.innerHTML) return;
        if (lensHideTimer) {
          clearTimeout(lensHideTimer);
          lensHideTimer = null;
          lensPanel.style.position = "";
          lensPanel.style.top = "";
          lensPanel.style.left = "";
          lensPanel.style.width = "";
          lensPanel.style.margin = "";
        }
        const opening = !modalEl.classList.contains("is-lens-open") || lensPanel.classList.contains("is-lens-closing");
        if (opening) {
          lensPanel.classList.remove("is-lens-shown", "is-lens-closing");
          animateModalCardGlide(() => {
            lensPanel.classList.remove("hidden");
            modalEl.classList.add("is-lens-open");
          });
          void lensPanel.offsetWidth;
          lensPanel.classList.add("is-lens-shown");
          btn.setAttribute("aria-pressed", "true");
          playTone(680, 0.045, "triangle", 0.03);
        } else {
          btn.setAttribute("aria-pressed", "false");
          playTone(480, 0.045, "triangle", 0.03);
          if (reducedMotion) {
            lensPanel.classList.add("hidden");
            lensPanel.classList.remove("is-lens-closing", "is-lens-shown");
            modalEl.classList.remove("is-lens-open");
          } else {
            lensPanel.classList.remove("is-lens-shown");
            lensPanel.classList.add("is-lens-closing");
            lensHideTimer = setTimeout(() => {
              animateModalCardGlide(() => {
                lensPanel.classList.add("hidden");
                lensPanel.classList.remove("is-lens-closing", "is-lens-shown");
                modalEl.classList.remove("is-lens-open");
              });
              lensHideTimer = null;
            }, 600);
          }
        }
      });
    }

    if ($("ch-m-notes")) {
      $("ch-m-notes").addEventListener("input", (e) => {
        if (!activeItem || !modalEntry) return;
        setNote(activeItem.id, modalEntry.id, e.target.value);
        const st = $("ch-m-notes-status");
        if (st) st.textContent = e.target.value.trim() ? "SAVED" : "";
      });
    }
    if ($("ch-m-notes-export")) {
      $("ch-m-notes-export").addEventListener("click", exportNotes);
    }

    // Side-by-Side Dossier Compare
    function renderCompareCardHtml(entry) {
      if (!entry) return `<p class="mono-label">SELECT A DOSSIER</p>`;
      const d = resolveEntry(entry);
      return `
        <div class="compare-col" data-accent="${esc(d.accent || "emerald")}">
          <div class="compare-col-head">
            <span class="card-type-pill">${esc(d.categoryLabel || "")}</span>
            <span class="meta-badge">${esc(d.timelineDate || "")}</span>
          </div>
          <h3 class="compare-col-title">${esc(d.title)}</h3>
          <p class="compare-col-sub">${esc(d.subtitle || "")}</p>
          <div class="card-badges">
            ${getSector(d) ? `<span class="meta-badge">${esc(getSector(d))}</span>` : ""}
            ${d.status ? `<span class="meta-badge">${esc(d.status)}</span>` : ""}
          </div>
          <div class="compare-intel-box">
            <span class="intel-label">${esc(d.intelLabel || "INTEL")}</span>
            <span class="intel-value">${esc(d.intelValue || "")}</span>
          </div>
          <p class="compare-col-brief">${esc(d.briefing || d.summary || "")}</p>
          ${(d.appearances || []).length ? `<div class="chip-row">${d.appearances.map((a) => `<span class="chapter-chip">${esc(a)}</span>`).join("")}</div>` : ""}
        </div>
      `;
    }

    function openCompareModal() {
      if (!activeItem || !modalEntry) return;
      const modal = $("ch-compare-modal");
      const sel = $("ch-compare-select");
      const grid = $("ch-compare-grid");
      if (!modal || !sel || !grid) return;
      const unlocked = getEntries(activeItem).filter((x) => x.id !== modalEntry.id && !isLocked(resolveEntry(x)));
      if (!unlocked.length) {
        showToast("NO OTHER UNLOCKED DOSSIERS TO COMPARE");
        return;
      }
      sel.innerHTML = unlocked.map((x) => `<option value="${esc(x.id)}">${esc(x.title)} (${esc(x.categoryLabel || "")})</option>`).join("");
      const firstConnId = (modalEntry.connections || []).find((cid) =>
        unlocked.some((entry) => entry.id === cid && !isLocked(connectionDetails(modalEntry, resolveEntry(entry)))));
      sel.value = firstConnId || unlocked[0].id;

      const updateCompare = () => {
        const rightEntry = unlocked.find((x) => x.id === sel.value) || unlocked[0];
        grid.innerHTML = renderCompareCardHtml(modalEntry) + renderCompareCardHtml(rightEntry);
      };
      sel.onchange = updateCompare;
      updateCompare();
      modal.classList.remove("hidden");
      playTone(620, 0.05, "triangle", 0.04);
    }

    if ($("ch-m-compare")) $("ch-m-compare").addEventListener("click", openCompareModal);
    if ($("ch-compare-close")) $("ch-compare-close").addEventListener("click", () => $("ch-compare-modal").classList.add("hidden"));
    if ($("ch-compare-modal")) {
      $("ch-compare-modal").addEventListener("click", (e) => {
        if (e.target === $("ch-compare-modal")) $("ch-compare-modal").classList.add("hidden");
      });
    }

    // Spoiler-Safe Lore Quiz
    function openQuizModal() {
      if (!activeItem) return;
      const modal = $("ch-quiz-modal");
      const body = $("ch-quiz-body");
      if (!modal || !body) return;
      const pool = getEntries(activeItem).map(entry => resolveEntry(entry)).filter((d) => !isLocked(d) && (d.summary || d.intelValue));
      if (pool.length < 2) {
        body.innerHTML = `<p class="mono-label">NEED AT LEAST 2 UNLOCKED DOSSIERS TO GENERATE QUIZ.</p>`;
        modal.classList.remove("hidden");
        return;
      }
      const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
      const targets = shuffle(pool).slice(0, Math.min(5, pool.length));
      const questions = targets.map((target) => {
        const useIntel = Boolean(target.intelValue) && (Math.random() > 0.5 || !target.summary);
        const prompt = useIntel
          ? `Which ${activeItem.title} dossier matches this intel (${target.intelLabel || "INTEL"})?\n"${target.intelValue}"`
          : `Which ${activeItem.title} dossier is described below?\n"${target.summary}"`;
        const distractors = shuffle(pool.filter((x) => x.id !== target.id)).slice(0, 3);
        const options = shuffle([target, ...distractors]);
        return { target, prompt, options };
      });

      let qIdx = 0;
      let score = 0;

      function renderQuizStep() {
        if (qIdx >= questions.length) {
          body.innerHTML = `
            <div class="quiz-result">
              <span class="card-type-pill">ASSESSMENT COMPLETE</span>
              <h3 class="quiz-score-big">${score} / ${questions.length}</h3>
              <p class="quiz-prompt">${score === questions.length ? "PERFECT CLEARANCE. ALL ARCHIVES VERIFIED." : "REVIEW THE DOSSIERS AND TRY AGAIN."}</p>
              <button type="button" class="btn-primary" id="ch-quiz-retry">PLAY AGAIN</button>
            </div>
          `;
          body.querySelector("#ch-quiz-retry").addEventListener("click", openQuizModal);
          return;
        }
        const q = questions[qIdx];
        body.innerHTML = `
          <div class="quiz-meta">
            <span class="mono-label">QUESTION ${qIdx + 1} / ${questions.length}</span>
            <span class="mono-label quiz-score-pill">SCORE: ${score}</span>
          </div>
          <p class="quiz-prompt">${esc(q.prompt).replace(/\n/g, "<br/>")}</p>
          <div class="quiz-options">
            ${q.options.map((opt) => `<button type="button" class="quiz-option-btn" data-id="${esc(opt.id)}">${esc(opt.title)} <small>${esc(opt.categoryLabel || "")}</small></button>`).join("")}
          </div>
        `;
        let answered = false;
        body.querySelectorAll(".quiz-option-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (answered) return;
            answered = true;
            const pickedId = btn.dataset.id;
            const correct = pickedId === q.target.id;
            if (correct) score++;
            body.querySelectorAll(".quiz-option-btn").forEach((b) => {
              if (b.dataset.id === q.target.id) b.classList.add("is-correct");
              else if (b.dataset.id === pickedId) b.classList.add("is-wrong");
              b.disabled = true;
            });
            playTone(correct ? 720 : 320, 0.07, "triangle", 0.04);
            setTimeout(() => { qIdx++; renderQuizStep(); }, 950);
          });
        });
      }

      renderQuizStep();
      modal.classList.remove("hidden");
      playTone(620, 0.05, "triangle", 0.04);
    }

    if ($("ch-btn-quiz")) $("ch-btn-quiz").addEventListener("click", openQuizModal);
    if ($("ch-quiz-close")) $("ch-quiz-close").addEventListener("click", () => $("ch-quiz-modal").classList.add("hidden"));
    if ($("ch-quiz-modal")) {
      $("ch-quiz-modal").addEventListener("click", (e) => {
        if (e.target === $("ch-quiz-modal")) $("ch-quiz-modal").classList.add("hidden");
      });
    }

    // Command Palette (Cmd+K / Ctrl+K)
    let cmdItems = [];
    let cmdSelectedIdx = 0;

    function buildCommandItems(query) {
      const q = (query || "").trim().toLowerCase();
      const out = [];
      (cfg.catalog || []).forEach((c) => {
        const hay = `${c.title} ${c.subtitle} ${(c.tags || []).join(" ")}`.toLowerCase();
        if (!q || hay.includes(q)) {
          out.push({
            kind: "SHOW",
            title: c.title,
            sub: c.subtitle || "",
            run: () => {
              if (c.isExternal && c.externalUrl) window.open(c.externalUrl, "_blank", "noopener,noreferrer");
              else loadItem(c.id, false, hubHomeActive);
            },
          });
        }
        const tr = getCatalogTrailer(c);
        if (tr && (!q || `${c.title} trailer`.toLowerCase().includes(q))) {
          out.push({
            kind: "TRAILER",
            title: `${c.title} — Trailer`,
            sub: "Open YouTube Theater",
            run: () => openTheater(c.title, tr),
          });
        }
      });

      if (activeItem && !hubHomeActive) {
        (activeItem.themes || []).forEach((t) => {
          if (!q || `${t.label} theme ${activeItem.title}`.toLowerCase().includes(q)) {
            out.push({
              kind: "THEME",
              title: `Theme: ${t.label}`,
              sub: activeItem.title,
              run: () => applyTheme(t.id),
            });
          }
        });
      }

      peopleList.forEach((p) => {
        const credits = getPersonCredits(p.id);
        const roles = getPersonRoles(p);
        const hay = [
          p.name,
          ...roles,
          p.bio,
          ...credits.map((c) => `${c.showTitle} ${c.character} ${c.role}`),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!q || hay.includes(q)) {
          out.push({
            kind: "PERSON",
            title: p.name,
            sub: roles.join(" · ") || (credits[0] ? credits[0].showTitle : "Cast & Crew"),
            run: () => openPersonModal(p.id),
          });
        }
      });

      Object.entries(canFetchShow ? getAllShowsMap() : loadedItems).forEach(([showId, item]) => {
        getSearchEntries(item).forEach((d) => {
          const hay = `${d.title} ${d.subtitle || ""} ${d.categoryLabel || ""} ${item.title}`.toLowerCase();
          if (!q || hay.includes(q)) {
            out.push({
              kind: "DOSSIER",
              title: d.title,
              sub: `${item.title} // ${d.categoryLabel || ""}`,
              run: () => openShowAndDossier(showId, d.id),
            });
          }
        });
      });

      return out.slice(0, 30);
    }

    function renderCommandResults() {
      const listEl = $("ch-cmd-results");
      const inputEl = $("ch-cmd-input");
      if (!listEl || !inputEl) return;
      cmdItems = buildCommandItems(inputEl.value);
      if (cmdSelectedIdx >= cmdItems.length) cmdSelectedIdx = Math.max(0, cmdItems.length - 1);
      if (!cmdItems.length) {
        listEl.innerHTML = `<div class="cmd-empty mono-label">NO MATCHING COMMANDS OR DOSSIERS</div>`;
        return;
      }
      listEl.innerHTML = cmdItems.map((it, i) => `
        <button type="button" class="cmd-item${i === cmdSelectedIdx ? " is-selected" : ""}" data-idx="${i}" role="option" aria-selected="${i === cmdSelectedIdx}">
          <span class="card-type-pill">${esc(it.kind)}</span>
          <span class="cmd-item-main">
            <span class="cmd-item-title">${esc(it.title)}</span>
            <span class="cmd-item-sub">${esc(it.sub)}</span>
          </span>
        </button>
      `).join("");
      listEl.querySelectorAll(".cmd-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = cmdItems[Number(btn.dataset.idx)];
          closeCommandPalette();
          if (item) item.run();
        });
      });
    }

    function openCommandPalette() {
      const modal = $("ch-cmd-modal");
      const input = $("ch-cmd-input");
      if (!modal || !input) return;
      cmdSelectedIdx = 0;
      input.value = "";
      renderCommandResults();
      modal.classList.remove("hidden");
      setTimeout(() => input.focus(), 10);
      playTone(620, 0.04, "triangle", 0.03);
    }

    function closeCommandPalette() {
      const modal = $("ch-cmd-modal");
      if (modal) modal.classList.add("hidden");
    }

    if ($("ch-open-cmd")) $("ch-open-cmd").addEventListener("click", openCommandPalette);
    if ($("ch-cmd-close")) $("ch-cmd-close").addEventListener("click", closeCommandPalette);
    if ($("ch-cmd-modal")) {
      $("ch-cmd-modal").addEventListener("click", (e) => {
        if (e.target === $("ch-cmd-modal")) closeCommandPalette();
      });
    }
    if ($("ch-cmd-input")) {
      $("ch-cmd-input").addEventListener("input", () => {
        cmdSelectedIdx = 0;
        renderCommandResults();
      });
      $("ch-cmd-input").addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (cmdItems.length) {
            cmdSelectedIdx = (cmdSelectedIdx + 1) % cmdItems.length;
            renderCommandResults();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (cmdItems.length) {
            cmdSelectedIdx = (cmdSelectedIdx - 1 + cmdItems.length) % cmdItems.length;
            renderCommandResults();
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          const chosen = cmdItems[cmdSelectedIdx];
          closeCommandPalette();
          if (chosen) chosen.run();
        } else if (e.key === "Escape") {
          e.preventDefault();
          closeCommandPalette();
        }
      });
    }

    $("ch-modal-close").addEventListener("click", () => closeModal(false));
    if ($("ch-modal-back-close")) $("ch-modal-back-close").addEventListener("click", () => closeModal(false));
    if ($("ch-m-flip-btn")) $("ch-m-flip-btn").addEventListener("click", () => toggleModalFlip());
    if ($("ch-m-unflip-btn")) $("ch-m-unflip-btn").addEventListener("click", () => toggleModalFlip());
    $("ch-modal").addEventListener("click", (e) => {
      if (e.target === $("ch-modal") || e.target === $("ch-modal-stage") || e.target === $("ch-modal-flip-scene")) closeModal(false);
    });
    $("ch-prev").addEventListener("click", () => setActiveIndex(activeIndex - 1));
    $("ch-next").addEventListener("click", () => setActiveIndex(activeIndex + 1));
    if ($("ch-board-fs")) {
      $("ch-board-fs").addEventListener("click", () => {
        setBoardFullscreen(!boardFullscreen);
        playTone(boardFullscreen ? 660 : 480, 0.05, "triangle", 0.04);
      });
    }
    if ($("ch-board-zoom-in")) {
      $("ch-board-zoom-in").addEventListener("click", () => {
        zoomBoardAt(1.22, undefined, undefined, true);
        playTone(580, 0.035, "sine", 0.025);
      });
    }
    if ($("ch-board-zoom-out")) {
      $("ch-board-zoom-out").addEventListener("click", () => {
        zoomBoardAt(1 / 1.22, undefined, undefined, true);
        playTone(460, 0.035, "sine", 0.025);
      });
    }
    if ($("ch-board-zoom-reset")) {
      $("ch-board-zoom-reset").addEventListener("click", () => {
        fitBoardAction();
        playTone(520, 0.045, "triangle", 0.03);
      });
    }
    $("ch-board-watch-mode").onclick = () => {
      boardWatchMode = !boardWatchMode;
      if (boardWatchMode && activeInstallmentBranch) boardWatchBranch = activeInstallmentBranch;
      renderBoard();
    };
    function boardCamera() {
      const canvas = $("ch-board-canvas");
      return { x: boardPanX, y: boardPanY, scale: boardScale, focus: focusedBoardNodeId,
        width: canvas.clientWidth, height: canvas.clientHeight,
        selected: filteredEntries[activeIndex]?.id };
    }

    function redrawBoardMode(restore) {
      const nodes = $("ch-board-nodes");
      const previous = new Map();
      const keyboardFocus = nodes.contains(document.activeElement);
      if (!reducedMotion) {
        for (const node of nodes.children) previous.set(node.dataset.id, node.getBoundingClientRect());
      }
      if (restore) {
        const index = filteredEntries.findIndex(entry => entry.id === restore.selected);
        if (index >= 0) activeIndex = index;
      }
      renderBoard(restore?.positions);
      if (restore) {
        const canvas = $("ch-board-canvas");
        boardPanX = restore.x + (canvas.clientWidth - restore.width) / 2;
        boardPanY = restore.y + (canvas.clientHeight - restore.height) / 2;
        boardScale = restore.scale;
        focusedBoardNodeId = restore.focus;
        applyBoardTransform(false);
        syncSelectedBoardNode();
      }
      if (keyboardFocus) focusBoardNodeDom(filteredEntries[activeIndex]?.id);
      if (!previous.size) return;
      const timing = { duration: 340, easing: "cubic-bezier(.22,1,.36,1)" };
      for (const node of nodes.children) {
        const old = previous.get(node.dataset.id);
        if (!old) {
          node.animate([{ opacity: 0 }, {}], timing);
          continue;
        }
        const box = node.getBoundingClientRect();
        const dx = (old.left + old.width / 2 - box.left - box.width / 2) / boardScale;
        const dy = (old.top + old.height / 2 - box.top - box.height / 2) / boardScale;
        node.animate([
          { transform: `translate(-50%, -50%) translate(${dx}px,${dy}px) scale(${old.width / box.width})` },
          { transform: "translate(-50%, -50%)" },
        ], timing);
      }
      $("ch-board-strings").animate([{ opacity: 0 }, { opacity: 1 }], timing);
    }

    function renderBoardTrail(visible, byId) {
      const current = { ...boardHistory[boardStep] };
      boardHistory[boardStep] = current;
      const ids = isolation ? (isolation.group ? [...isolation.ids] : [isolation.id]) : current.roots || [];
      const names = ids.map(id => byId.get(id)?.title).filter(Boolean);
      const title = isolation ? "Focused" : boardNeighbors ?
        (names.length === 1 ? names[0] : "Connections") : "All cards";
      current.label = title + " (" + visible.length + ")";
      current.hint = names.join(", ") || current.label;
      const trail = $("ch-board-trail");
      trail.replaceChildren();
      trail.classList.remove("is-short");
      for (let i = 0; i <= boardStep; i++) {
        const item = boardHistory[i];
        const crumb = document.createElement("button");
        crumb.type = "button";
        crumb.className = "util-btn";
        crumb.textContent = item.label;
        crumb.title = item.hint;
        if (i === boardStep) crumb.setAttribute("aria-current", "step");
        crumb.onclick = () => visitBoardStep(i);
        trail.append(crumb);
      }
      $("ch-board-back").disabled = !boardStep && !boardOrigin;
      $("ch-board-home").disabled = !boardStep;
      $("ch-board-forward").disabled = boardStep === boardHistory.length - 1;
      // Keep the first and current steps visible; older steps remain keyboard accessible.
      if (boardStep > 1 && trail.scrollWidth > trail.clientWidth) {
        const earlier = document.createElement("select");
        earlier.setAttribute("aria-label", "Earlier board views");
        earlier.title = "Earlier board views";
        earlier.add(new Option("…", ""));
        earlier.options[0].disabled = true;
        while (trail.children.length > 2) {
          const step = trail.children[1];
          earlier.add(new Option(step.textContent, String(earlier.options.length)));
          step.remove();
        }
        earlier.onchange = () => visitBoardStep(Number(earlier.value));
        trail.firstElementChild.after(earlier);
        trail.classList.add("is-short");
      }
    }

    function saveBoardStep() {
      boardHistory[boardStep] = {
        ...boardHistory[boardStep],
        ...boardCamera(), layout: boardLayout, branch: activeBoardBranch,
        positions: structuredClone(boardPosMap),
        selection: new Set(markedCards),
        neighbors: boardNeighbors && new Set(boardNeighbors),
        isolation: isolation && { ...isolation },
      };
    }

    // Steps are replaced on save, so action snapshots can share unchanged breadcrumbs.
    function captureBoardAction(persist) {
      saveBoardStep();
      return {
        steps: boardHistory.slice(), index: boardStep,
        custom: persist ? loadBoardCustomPositions(activeItem.id, boardLayout) : null,
      };
    }

    function syncBoardActions() {
      for (const [id, stack, verb, shortcut] of [
        ["ch-board-undo", boardUndo, "Undo", "Ctrl+Z"],
        ["ch-board-redo", boardRedo, "Redo", "Ctrl+Shift+Z or Ctrl+Y"],
      ]) {
        const button = $(id);
        if (!button) continue;
        const action = stack.at(-1);
        button.disabled = !action;
        button.title = (action ? verb + " — " + action.label : verb) + " (" + shortcut + ")";
        button.setAttribute("aria-label", action ? verb + " " + action.label : verb);
      }
    }

    function beginBoardAction(label, { persist = false, wheel = false } = {}) {
      const scope = boardScope;
      const last = boardUndo.at(-1);
      const merge = wheel && !boardRedo.length && last?.wheelUntil > performance.now() && last.after.index === boardStep;
      const before = merge ? last.before : captureBoardAction(persist);
      return () => {
        if (!scope || scope !== boardScope) return;
        const after = captureBoardAction(persist);
        if (merge) boardUndo.pop();
        boardUndo.push({ label, before, after, wheelUntil: wheel ? performance.now() + 350 : 0 });
        if (boardUndo.length > 50) boardUndo.shift();
        boardRedo.length = 0;
        syncBoardActions();
      };
    }

    function replayBoardAction(redo) {
      const source = redo ? boardRedo : boardUndo;
      const action = source.pop();
      if (!action) return;
      action.wheelUntil = 0;
      (redo ? boardUndo : boardRedo).push(action);
      const snapshot = redo ? action.after : action.before;
      boardHistory = snapshot.steps.slice();
      boardStep = snapshot.index;
      const saved = boardHistory[boardStep];
      if (snapshot.custom) saveBoardCustomPositions(activeItem.id, saved.layout, snapshot.custom);
      restoreBoardStep(saved);
      syncBoardActions();
    }

    $("ch-board-undo").onclick = () => replayBoardAction(false);
    $("ch-board-redo").onclick = () => replayBoardAction(true);

    function visitBoardStep(index) {
      if (index === -1 && boardOrigin) return returnFromBoard();
      if (index === boardStep || !boardHistory[index]) return;
      if (boardUndo.length) boardUndo.at(-1).wheelUntil = 0;
      const fromTrail = $("ch-board-trail").contains(document.activeElement);
      saveBoardStep();
      boardStep = index;
      restoreBoardStep(boardHistory[index]);
      if (fromTrail) $("ch-board-trail").lastElementChild?.focus({ preventScroll: true });
    }

    function restoreBoardStep(saved) {
      boardLayout = saved.layout;
      activeBoardBranch = saved.branch;
      markedCards = new Set(saved.selection);
      isolation = saved.isolation && { ...saved.isolation };
      boardNeighbors = saved.neighbors && new Set(saved.neighbors);
      redrawBoardMode(saved);
    }

    function startBoardStep(roots, retained) {
      saveBoardStep();
      boardStep++;
      boardHistory.length = boardStep;
      boardHistory.push({ roots, retained });
    }

    function expandBoardConnections(ids, additive = false) {
      if (!ids.length) return;
      const finish = beginBoardAction(ids.length === 1 ? "Expand connections" : "Expand " + ids.length + " cards");
      // Keep the isolated cards without also expanding every card in that group.
      const retained = additive && isolation?.group ? [...isolation.ids] : boardHistory[boardStep].retained;
      startBoardStep(ids, retained);
      if (isolation?.group && !additive) markedCards = new Set(ids);
      boardNeighbors ||= new Set();
      for (const id of ids) boardNeighbors.add(id);
      isolation = null;
      redrawBoardMode();
      finish();
    }

    function restoreViewAction(index) {
      const finish = beginBoardAction("Restore board view");
      visitBoardStep(index);
      finish();
    }

    function toggleBoardMode(key) {
      if (key === "h" && isolation) return restoreViewAction(boardStep - 1);
      if (key === "c" && boardNeighbors) return restoreViewAction(0);
      const selected = filteredEntries[activeIndex];
      const first = selected && canSelectBoardEntry(selected) ? selected : filteredEntries.find(canSelectBoardEntry);
      if (!first) return;
      if (key === "c") {
        expandBoardConnections(markedCards.size ? [...markedCards] : [first.id]);
        return;
      }
      const finish = beginBoardAction("Hide other cards");
      startBoardStep();
      activeIndex = filteredEntries.indexOf(first);
      const group = markedCards.size > 0;
      const id = group && !markedCards.has(first.id) ? markedCards.values().next().value : first.id;
      isolation = { id, group,
        ids: group ? new Set(markedCards) : new Set(filteredEntries.filter(canSelectBoardEntry).map(entry => entry.id)) };
      boardNeighbors = null;
      redrawBoardMode();
      finish();
    }
    $("ch-board-back").onclick = () => visitBoardStep(boardStep - 1);
    $("ch-board-forward").onclick = () => visitBoardStep(boardStep + 1);
    $("ch-board-home").onclick = () => visitBoardStep(0);
    $("ch-board-neighbors").onclick = () => toggleBoardMode("c");
    $("ch-board-isolate").onclick = () => toggleBoardMode("h");
    $("ch-board-expand").onclick = () => expandBoardConnections(pendingBoardExpansion().roots, true);

    if ($("ch-board-layout-bar")) {
      $("ch-board-layout-bar").querySelectorAll(".board-layout-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextLayout = btn.dataset.layout;
          if (!["network", "timeline", "columns", "ring"].includes(nextLayout) || nextLayout === boardLayout) return;
          const finish = beginBoardAction("Change board layout");
          boardLayout = nextLayout;
          renderBoard();
          finish();
          playTone(540, 0.04);
        });
      });
    }
    if ($("ch-board-reset-pos")) {
      $("ch-board-reset-pos").addEventListener("click", () => {
        if (!activeItem) return;
        const finish = beginBoardAction("Reset card positions", { persist: true });
        saveBoardCustomPositions(activeItem.id, boardLayout, {});
        syncBoardResetPosButton();
        renderBoard();
        finish();
        playTone(460, 0.05, "triangle", 0.03);
      });
    }

    function focusBoardNodeDom(id) {
      const nodesEl = $("ch-board-nodes");
      if (!nodesEl || !id) return;
      const el = nodesEl.querySelector(`.board-node[data-id="${CSS.escape(id)}"]`);
      if (el && typeof el.focus === "function") el.focus({ preventScroll: true });
    }

    function restoreBoardPinFocus(id, previousIndex) {
      const retainedIndex = filteredEntries.findIndex((entry) => entry.id === id);
      if (retainedIndex >= 0) {
        activeIndex = retainedIndex;
        focusBoardNodeDom(id);
        return;
      }

      const start = Math.min(previousIndex, filteredEntries.length);
      const next = [...filteredEntries.slice(start), ...filteredEntries.slice(0, start)]
        .find((entry) => !isLocked(resolveEntry(entry)));
      if (next) {
        activeIndex = filteredEntries.indexOf(next);
        focusBoardNode(next.id);
        focusBoardNodeDom(next.id);
      } else {
        $(boardFullscreen ? "ch-board-pinned" : "ch-btn-pinned").focus();
      }
    }

    function canSelectBoardEntry(entry) {
      if (isolation) return isolation.ids.has(entry.id) && !isLocked(resolveEntry(entry));
      return !isLocked(resolveEntry(entry)) &&
        Boolean($("ch-board-nodes").querySelector(`.board-node[data-id="${CSS.escape(entry.id)}"]:not([hidden])`));
    }

    function selectBoardIndex(index) {
      activeIndex = index;
      const id = filteredEntries[index].id;
      if (isolation && !isolation.group) {
        isolation.id = id;
        redrawBoardMode();
      } else focusBoardNode(id, true);
      focusBoardNodeDom(id);
      playTone(460, 0.035, "sine", 0.025);
    }

    function stepBoardSelection(delta) {
      if (!filteredEntries.length) return;
      let next = activeIndex + delta;
      for (let i = 0; i < filteredEntries.length; i++) {
        const candIdx = ((next % filteredEntries.length) + filteredEntries.length) % filteredEntries.length;
        if (canSelectBoardEntry(filteredEntries[candIdx])) {
          selectBoardIndex(candIdx);
          return;
        }
        next += delta;
      }
    }

    function jumpBoardSelection(toEnd = false) {
      if (!filteredEntries.length) return;
      const start = toEnd ? filteredEntries.length - 1 : 0;
      const step = toEnd ? -1 : 1;
      for (let i = 0; i < filteredEntries.length; i++) {
        const candIdx = start + i * step;
        if (canSelectBoardEntry(filteredEntries[candIdx])) {
          selectBoardIndex(candIdx);
          return;
        }
      }
    }
    if ($("ch-board-canvas")) {
      const boardCanvasEl = $("ch-board-canvas");
      boardCanvasEl.addEventListener("wheel", (e) => {
        if (viewMode !== "board") return;
        e.preventDefault();
        const delta = -e.deltaY;
        const factor = Math.exp(Math.max(-0.25, Math.min(0.25, delta * 0.0018)));
        zoomBoardAt(factor, e.clientX, e.clientY, false);
      }, { passive: false });

      // Capture before card dragging or canvas panning. Screen coordinates also
      // account for the current zoom, scroll position and fullscreen transform.
      boardCanvasEl.addEventListener("pointerdown", (e) => {
        if (!e.shiftKey || e.button !== 0 || viewMode !== "board" || boardWatchMode ||
            isolation || e.target.closest("button")) return;
        e.stopImmediatePropagation();
        e.preventDefault();
        const card = e.target.closest(".board-node:not(.is-spoiled)");
        const before = new Set(markedCards);
        const finishSelection = beginBoardAction("Change selection");
        const bounds = boardCanvasEl.getBoundingClientRect();
        const candidates = Array.from(boardCanvasEl.querySelectorAll(".board-node:not(.is-spoiled):not([hidden])"),
          node => ({ id: node.dataset.id, rect: node.getBoundingClientRect() }));
        const box = document.createElement("div");
        box.className = "board-selection-box";
        boardCanvasEl.setPointerCapture(e.pointerId);
        function move(ev) {
          if (ev.pointerId !== e.pointerId) return;
          if (!box.isConnected) {
            if (Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 5) return;
            boardCanvasEl.appendChild(box);
          }
          const x = Math.max(bounds.left, Math.min(bounds.right, ev.clientX));
          const y = Math.max(bounds.top, Math.min(bounds.bottom, ev.clientY));
          const left = Math.min(e.clientX, x), top = Math.min(e.clientY, y);
          const right = Math.max(e.clientX, x), bottom = Math.max(e.clientY, y);
          Object.assign(box.style, {
            left: (left - bounds.left - boardCanvasEl.clientLeft) + "px",
            top: (top - bounds.top - boardCanvasEl.clientTop) + "px",
            width: (right - left) + "px", height: (bottom - top) + "px",
          });
          const next = new Set(before);
          for (const { id, rect } of candidates) {
            if (rect.right >= left && rect.left <= right && rect.bottom >= top && rect.top <= bottom) next.add(id);
          }
          if (next.size !== markedCards.size || [...next].some(id => !markedCards.has(id))) {
            markedCards = next;
            syncSelectedBoardNode();
          }
        }
        function finish(ev) {
          if (ev.pointerId !== e.pointerId) return;
          if (ev.type !== "pointerup") markedCards = before;
          else if (!box.isConnected && card) {
            const id = card.dataset.id;
            if (markedCards.has(id)) markedCards.delete(id);
            else markedCards.add(id);
          }
          box.remove();
          boardCanvasEl.removeEventListener("pointermove", move);
          boardCanvasEl.removeEventListener("pointerup", finish);
          boardCanvasEl.removeEventListener("lostpointercapture", finish);
          if (markedCards.size && !markedCards.has(filteredEntries[activeIndex]?.id)) {
            activeIndex = filteredEntries.findIndex(entry => markedCards.has(entry.id));
          }
          syncSelectedBoardNode();
          if (before.size !== markedCards.size || [...before].some(id => !markedCards.has(id))) finishSelection();
        }
        boardCanvasEl.addEventListener("pointermove", move);
        boardCanvasEl.addEventListener("pointerup", finish);
        boardCanvasEl.addEventListener("lostpointercapture", finish);
      }, true);

      boardCanvasEl.addEventListener("pointerdown", (e) => {
        if (viewMode !== "board" || e.button !== 0) return;
        if (e.target && e.target.closest && e.target.closest(".board-node, .board-empty")) return;
        e.preventDefault();
        const startX = e.clientX;
        const startY = e.clientY;
        let finishPan;
        const origPanX = boardPanX;
        const origPanY = boardPanY;
        boardCanvasEl.classList.add("is-panning");

        function onPanMove(ev) {
          if (!finishPan && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 5) return;
          finishPan ||= beginBoardAction("Pan board");
          if (focusedBoardNodeId !== null) {
            focusedBoardNodeId = null;
            syncSelectedBoardNode();
          }
          boardPanX = origPanX + (ev.clientX - startX);
          boardPanY = origPanY + (ev.clientY - startY);
          applyBoardTransform(false);
        }
        function onPanUp(ev) {
          if (!finishPan && !isolation && markedCards.size && ev.type === "pointerup") {
            finishPan = beginBoardAction("Clear selection");
            markedCards.clear();
            syncSelectedBoardNode();
          }
          finishPan?.();
          boardCanvasEl.classList.remove("is-panning");
          window.removeEventListener("pointermove", onPanMove);
          window.removeEventListener("pointerup", onPanUp);
          window.removeEventListener("pointercancel", onPanUp);
        }
        window.addEventListener("pointermove", onPanMove);
        window.addEventListener("pointerup", onPanUp);
        window.addEventListener("pointercancel", onPanUp);
      });
    }
    function syncViewMode(mode) {
      viewMode = mode;
      recordBar.querySelectorAll("[data-mode]").forEach(button =>
        button.setAttribute("aria-pressed", String(button.dataset.mode === mode)));
      recordBar.querySelector(".layout-size").classList.toggle("hidden", !layouts.includes(mode));
      $("ch-view-timeline").classList.toggle("active", mode === "timeline");
      $("ch-view-board").classList.toggle("active", mode === "board");
      if ($("ch-view-episodes")) $("ch-view-episodes").classList.toggle("active", mode === "episodes");
      if (mode !== "carousel" && autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
        $("ch-btn-autoplay").setAttribute("aria-pressed", "false");
      }
    }

    function showCardOnBoard(raw, fullscreen) {
      if (!raw || cfg.preview || ![...layouts, "timeline"].includes(viewMode)) return;
      const index = filteredEntries.findIndex(entry => entry.id === raw.id);
      if (index < 0 || isLocked(resolveEntry(filteredEntries[index]))) return;
      const origin = { mode: viewMode, id: raw.id, scroll: window.scrollY };
      boardWatchMode = false;
      activeIndex = index;
      setViewMode("board", { fullscreen });
      boardOrigin = origin;
      const button = $("ch-board-origin");
      button.textContent = origin.mode[0].toUpperCase() + origin.mode.slice(1);
      button.title = "Return to " + button.textContent;
      button.classList.remove("hidden");
      $("ch-board-back").disabled = false;
      expandBoardConnections([raw.id]);
      focusBoardNodeDom(raw.id);
      const node = document.activeElement;
      if (node?.classList.contains("board-node")) {
        node.classList.add("board-arrival");
        node.addEventListener("blur", () => node.classList.remove("board-arrival"), { once: true });
      }
      if (!boardFullscreen) $("ch-board-history").scrollIntoView({ block: "start", behavior: "instant" });
    }

    function returnFromBoard() {
      if (!boardOrigin) return;
      const { mode, id, scroll } = boardOrigin;
      activeIndex = Math.max(0, filteredEntries.findIndex(entry => entry.id === id));
      setViewMode(mode);
      const card = layouts.includes(mode) ? $("ch-track").children[activeIndex] :
        $("ch-timeline-list").querySelector(`[data-dossier-id="${CSS.escape(id)}"] .timeline-card`);
      card?.focus({ preventScroll: true });
      window.scrollTo({ top: scroll, behavior: "instant" });
      const bounds = card?.getBoundingClientRect();
      if (bounds && (bounds.bottom < 0 || bounds.top > window.innerHeight)) card.scrollIntoView({ block: "center" });
    }

    $("ch-board-origin").onclick = returnFromBoard;
    $("ch-m-board").onclick = event => showCardOnBoard(modalEntry, event.shiftKey);

    function setViewMode(mode, { fullscreen = boardFullscreen } = {}) {
      closeModal(true);
      syncViewMode(mode);
      // Size the board before fitting cards. A second render would discard keyboard focus.
      if (fullscreen || boardFullscreen) setBoardFullscreen(mode === "board" && fullscreen, { redraw: false });
      renderCurrentView();
    }

    function selectEpisodeSeason(season) {
      if (!activeItem?.seasons?.some(entry => (entry.season || entry.number) === season)) return false;
      activeSeasonNum = season;
      episodeSelection = null;
      setViewMode("episodes");
      return true;
    }

    function openArchiveSeason(season) {
      if (!selectEpisodeSeason(season)) return;
      const url = new URL(location.href);
      url.searchParams.set("season", String(season));
      history.replaceState(history.state, "", url);
      $("ch-episodes").querySelector(".ep-season-tab.active")?.focus({ preventScroll: true });
    }
    document.addEventListener("clockhub:open-season", (event) => {
      if (!archivePending) openArchiveSeason(Number(event.detail?.season));
    });

    const recordBar = layoutBar("records", $("ch-stage"), mode => {
      if (viewMode !== mode) setViewMode(mode);
      else if (mode === "carousel") centerActive(false);
    });
    recordBar.querySelectorAll("[data-mode]").forEach(button => button.id = "ch-view-" + button.dataset.mode);
    $("ch-record-layout").append(recordBar);
    bindGridZoom($("ch-viewport"), $("ch-stage"), recordBar);
    syncViewMode(viewMode);
    $("ch-view-timeline").addEventListener("click", () => setViewMode("timeline"));
    $("ch-view-board").addEventListener("click", () => setViewMode("board"));
    if ($("ch-view-episodes")) $("ch-view-episodes").addEventListener("click", () => setViewMode("episodes"));

    $("ch-btn-autoplay").addEventListener("click", () => {
      const on = $("ch-btn-autoplay").getAttribute("aria-pressed") === "true";
      if (on) { clearInterval(autoplayTimer); autoplayTimer = null; $("ch-btn-autoplay").setAttribute("aria-pressed", "false"); }
      else { if (viewMode !== "carousel") $("ch-view-carousel").click(); $("ch-btn-autoplay").setAttribute("aria-pressed", "true"); autoplayTimer = setInterval(() => { if (!stageHovered && $("ch-modal").classList.contains("hidden") && viewMode === "carousel") setActiveIndex(activeIndex + 1); }, 4500); }
    });
    $("ch-stage").addEventListener("mouseenter", () => (stageHovered = true));
    $("ch-stage").addEventListener("mouseleave", () => (stageHovered = false));

    const shortcuts = $("ch-shortcuts-modal");
    const shortcutFilter = $("ch-shortcuts-filter");
    const shortcutList = $("ch-shortcuts-list");
    function closeShortcuts() {
      shortcuts.close();
      // When opened from the page body there may be no focusable trigger to restore.
      if (shortcuts.contains(document.activeElement)) document.activeElement.blur();
    }
    function openShortcuts() {
      shortcuts.style.height = "";
      shortcutList.innerHTML = buildShortcutMap();
      shortcutFilter.value = "";
      shortcuts.querySelector(".shortcut-empty").hidden = true;
      shortcuts.showModal();
      shortcuts.style.height = shortcuts.offsetHeight + "px";
      shortcutList.scrollTop = 0;
    }
    shortcutFilter.oninput = () => {
      const query = shortcutFilter.value.trim().toLowerCase().replaceAll("-", "−").replace(/\s*\+\s*/g, "+");
      let found = false;
      for (const group of shortcutList.children) {
        const heading = group.querySelector("h3").textContent.toLowerCase();
        let matches = false;
        for (const row of group.querySelectorAll(".shortcut-row")) {
          const keys = [...row.querySelectorAll("kbd")].map(key => key.textContent.toLowerCase());
          const action = heading + " " + row.firstElementChild.textContent.toLowerCase() + " " +
            (group.querySelector("p")?.textContent.toLowerCase() || "");
          const match = keys.includes(query) || (query.length !== 1 &&
            (action.includes(query) || keys.some(key => key.includes(query))));
          row.hidden = !match;
          matches ||= match;
        }
        group.hidden = !matches;
        found ||= matches;
      }
      shortcuts.querySelector(".shortcut-empty").hidden = found;
      shortcutList.scrollTop = 0;
    };
    $("ch-btn-shortcuts").onclick = openShortcuts;
    $("ch-board-help").onclick = openShortcuts;
    $("ch-shortcuts-close").onclick = closeShortcuts;
    shortcuts.onclick = event => {
      if (event.target !== shortcuts) return;
      const rect = shortcuts.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) closeShortcuts();
    };
    shortcuts.onkeydown = event => {
      if (event.key === "Escape" || (event.key === "?" && event.target !== shortcutFilter)) {
        event.preventDefault();
        closeShortcuts();
      } else if (event.key === "/" && event.target !== shortcutFilter) {
        event.preventDefault();
        shortcutFilter.focus();
      }
    };


    // Keep keyboard focus inside the top overlay, then hand it back to whatever opened it.
    // The board's side drawer is not modal: the board beside it stays usable.
    const overlays = [];
    const isOverlayOpen = el => !el.matches(".hidden, .is-closing, .is-side-drawer");
    const topOverlay = () => document.querySelector("dialog:modal") ? null : overlays.at(-1)?.el;
    let lastPageFocus = null;
    root.addEventListener("focusin", event => {
      if (!event.target.closest(".modal-backdrop")) lastPageFocus = event.target;
    });
    function syncOverlay(el) {
      if (el.id === "ch-modal") el.setAttribute("aria-modal", String(!el.classList.contains("is-side-drawer")));
      const index = overlays.findIndex(entry => entry.el === el);
      if (isOverlayOpen(el) === index >= 0) return;
      const active = document.activeElement;
      if (index < 0) {
        const opener = el.contains(active) || active === document.body ? lastPageFocus : active;
        overlays.push({ el, opener });
        if (topOverlay() === el && !el.contains(active)) el.focus({ preventScroll: true });
        return;
      }
      const wasTop = index === overlays.length - 1;
      const [{ opener }] = overlays.splice(index, 1);
      if (!wasTop || document.querySelector("dialog:modal") || (active !== document.body && !el.contains(active))) return;
      const usable = node => node?.isConnected && node !== document.body && node.getClientRects().length > 0;
      const target = [opener, topOverlay(), $("ch-track").children[activeIndex]].find(usable);
      target?.focus({ preventScroll: true });
    }
    if (!cfg.preview) {
      const observer = new MutationObserver(records => new Set(records.map(record => record.target)).forEach(syncOverlay));
      root.querySelectorAll(".modal-backdrop").forEach(el => {
        el.tabIndex = -1;
        observer.observe(el, { attributes: true, attributeFilter: ["class"] });
      });
      document.addEventListener("keydown", event => {
        if (event.key !== "Tab" || event.defaultPrevented) return;
        const el = topOverlay();
        const active = document.activeElement;
        // Leave focus alone in panels that a host app adds outside the hub.
        if (!el || (active !== document.body && !root.contains(active))) return;
        const stops = [...el.querySelectorAll("a[href], button, input, select, textarea, iframe, [tabindex]")]
          .filter(node => node.tabIndex >= 0 && !node.disabled && !node.closest("[inert]") &&
            node.getClientRects().length && getComputedStyle(node).visibility !== "hidden");
        if (!stops.length) { event.preventDefault(); el.focus({ preventScroll: true }); return; }
        const edge = event.shiftKey ? stops[0] : stops.at(-1);
        if (active !== edge && active !== el && el.contains(active)) return;
        if (active === el && !event.shiftKey) return;
        event.preventDefault();
        (event.shiftKey ? stops.at(-1) : stops[0]).focus();
      });
    }

    window.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.target?.closest?.("dialog[open]")) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const cmdEl = $("ch-cmd-modal");
        if (cmdEl && cmdEl.classList.contains("hidden")) openCommandPalette();
        else closeCommandPalette();
        return;
      }
      if (e.key === "Escape") {
        const cmdEl = $("ch-cmd-modal");
        if (cmdEl && !cmdEl.classList.contains("hidden")) {
          closeCommandPalette();
          return;
        }
        const theaterEl = $("ch-theater-modal");
        if (theaterEl && !theaterEl.classList.contains("hidden")) {
          closeTheater();
          return;
        }
        const personEl = $("ch-person-modal");
        if (personEl && !personEl.classList.contains("hidden")) {
          closePersonModal();
          return;
        }
        const creditsEl = $("ch-credits-modal");
        if (creditsEl && !creditsEl.classList.contains("hidden")) {
          closeCreditsModal();
          return;
        }
        const watchlistEl = $("ch-watchlist-modal");
        if (watchlistEl && !watchlistEl.classList.contains("hidden")) {
          closeWatchlistModal();
          return;
        }
        const compareEl = $("ch-compare-modal");
        if (compareEl && !compareEl.classList.contains("hidden")) {
          compareEl.classList.add("hidden");
          return;
        }
        const quizEl = $("ch-quiz-modal");
        if (quizEl && !quizEl.classList.contains("hidden")) {
          quizEl.classList.add("hidden");
          return;
        }
        const modalEl = $("ch-modal");
        const modalVisible = modalEl && !modalEl.classList.contains("hidden") && !modalEl.classList.contains("is-closing");
        const hadOverlay =
          modalVisible ||
          ($("ch-picker-modal") && !$("ch-picker-modal").classList.contains("hidden")) ||
          ($("ch-about-modal") && !$("ch-about-modal").classList.contains("hidden")) ||
          shortcuts.open;
        if (modalVisible) closeModal(false);
        if ($("ch-picker-modal")) $("ch-picker-modal").classList.add("hidden");
        if ($("ch-about-modal")) $("ch-about-modal").classList.add("hidden");
        if (!hadOverlay && !hubHomeActive && viewMode === "board" && (isolation || boardNeighbors)) {
          if (!e.repeat) visitBoardStep(boardStep - 1);
        } else if (!hadOverlay && markedCards.size) {
          const finish = beginBoardAction("Clear selection");
          markedCards.clear();
          syncSelectedBoardNode();
          finish();
        } else if (!hadOverlay && boardFullscreen) setBoardFullscreen(false);
        else if (!hadOverlay && boardOrigin && !e.repeat) returnFromBoard();
        return;
      }
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      const undoKey = (e.ctrlKey || e.metaKey) && !e.altKey &&
        (e.key.toLowerCase() === "z" || (!e.shiftKey && e.key.toLowerCase() === "y"));
      if ((e.ctrlKey || e.metaKey || e.altKey) && !undoKey) return;
      if (e.key === "?" && !e.target.isContentEditable) { e.preventDefault(); openShortcuts(); return; }
      if (e.key === "/") {
        e.preventDefault();
        $(hubHomeActive ? "ch-home-search" : "ch-search")?.focus();
        return;
      }
      const pickerOpen = $("ch-picker-modal") && !$("ch-picker-modal").classList.contains("hidden");
      const shortcutsOpen = shortcuts.open;
      const cmdOpen = $("ch-cmd-modal") && !$("ch-cmd-modal").classList.contains("hidden");
      const compareOpen = $("ch-compare-modal") && !$("ch-compare-modal").classList.contains("hidden");
      const quizOpen = $("ch-quiz-modal") && !$("ch-quiz-modal").classList.contains("hidden");
      const personOpen = $("ch-person-modal") && !$("ch-person-modal").classList.contains("hidden");
      const creditsOpen = $("ch-credits-modal") && !$("ch-credits-modal").classList.contains("hidden");
      const watchlistOpen = $("ch-watchlist-modal") && !$("ch-watchlist-modal").classList.contains("hidden");
      const aboutOpen = $("ch-about-modal") && !$("ch-about-modal").classList.contains("hidden");
      const theaterOpen = $("ch-theater-modal") && !$("ch-theater-modal").classList.contains("hidden");
      if (pickerOpen || shortcutsOpen || cmdOpen || compareOpen || quizOpen || personOpen || creditsOpen || watchlistOpen || aboutOpen || theaterOpen) return;

      if (undoKey) {
        if (hubHomeActive || viewMode !== "board" || boardWatchMode || e.target.isContentEditable ||
            e.target.closest?.("form, [role='textbox']") || e.isComposing ||
            document.querySelector("dialog[open]") || !$("ch-modal").classList.contains("hidden") ||
            !$("ch-board-history").getClientRects().length) return;
        const redo = e.shiftKey || e.key.toLowerCase() === "y";
        if (!(redo ? boardRedo : boardUndo).length) return;
        e.preventDefault();
        if (!e.repeat) replayBoardAction(redo);
        return;
      }
      if (hubHomeActive) {
        handleCatalogPosterKeys(e);
        return;
      }

      const modalEl = $("ch-modal");
      const modalVisible = Boolean(modalEl && !modalEl.classList.contains("hidden") && !modalEl.classList.contains("is-closing"));
      if (e.key.toLowerCase() === "b" && !cfg.preview && !e.repeat && !e.isComposing &&
          !e.target.isContentEditable && !e.target.closest?.("form, [role='textbox']") &&
          !document.querySelector("dialog[open]") && [...layouts, "timeline"].includes(viewMode)) {
        let raw = modalVisible ? modalEntry : filteredEntries[activeIndex];
        if (!modalVisible && viewMode === "timeline") {
          const row = e.target.closest?.(".timeline-item") || $("ch-timeline-list").querySelector(".timeline-item:hover");
          raw = filteredEntries.find(entry => entry.id === row?.dataset.dossierId);
        }
        if (raw && !isLocked(resolveEntry(raw))) {
          e.preventDefault();
          showCardOnBoard(raw, e.shiftKey);
        }
        return;
      }
      if (modalVisible) {
        if (e.key === "ArrowRight") { e.preventDefault(); stepModal(1); return; }
        if (e.key === "ArrowLeft") { e.preventDefault(); stepModal(-1); return; }
        if (e.key.toLowerCase() === "r" && modalCastMatches.length > 0) {
          e.preventDefault();
          toggleModalFlip();
          return;
        }
        const isLensKey = e.key.toLowerCase() === "l" || e.key === "Enter";
        const insideModalControl = e.key === "Enter" && e.target && modalEl.contains(e.target) && e.target.closest("button, a, input, select, textarea, [role='button']");
        if (isLensKey && !insideModalControl && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const lensBtn = $("ch-m-lens");
          if (lensBtn && !lensBtn.classList.contains("hidden")) {
            e.preventDefault();
            lensBtn.click();
            return;
          }
        }
      }

      const lowerKey = e.key.toLowerCase();
      if (viewMode === "board" && !boardWatchMode && ["c", "e", "h"].includes(lowerKey) && !modalVisible && !e.repeat && !e.shiftKey &&
          !e.defaultPrevented && !e.isComposing && !e.target.isContentEditable &&
          !e.target.closest?.("form, [role='textbox']") && !document.querySelector("dialog[open]")) {
        const actionButton = $({ c: "ch-board-neighbors", e: "ch-board-expand", h: "ch-board-isolate" }[lowerKey]);
        if (!actionButton.disabled && actionButton.getClientRects().length) {
          e.preventDefault();
          actionButton.click();
        }
        return;
      }
      if (lowerKey === "p" && !e.repeat && !e.defaultPrevented && !e.target.isContentEditable &&
          activeItem) {
        if (e.shiftKey && viewMode === "board") {
          e.preventDefault();
          togglePinnedFilter();
          return;
        }
        if (!e.shiftKey) {
          const focusedId = viewMode === "board" ? e.target.closest?.(".board-node")?.dataset.id : null;
          const entry = modalVisible ? modalEntry : filteredEntries.find((d) => d.id === focusedId);
          if (entry && !isLocked(resolveEntry(entry))) {
            e.preventDefault();
            togglePin(entry);
            return;
          }
        }
      }

      if (viewMode === "board" && lowerKey === "m" && window.innerWidth >= 900 && (boardFullscreen || filteredEntries.length)) {
        e.preventDefault();
        setBoardFullscreen(!boardFullscreen);
        playTone(boardFullscreen ? 660 : 480, 0.05, "triangle", 0.04);
        return;
      }
      if (viewMode === "board" && boardWatchMode && !modalVisible) {
        $("ch-board-watch-panel").onkeydown?.(e);
        return;
      }
      if (!filteredEntries.length) return;
      if (viewMode === "board") {
        if (e.target.closest?.(".board-filters, .board-empty") && ["Enter", " ", "ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
        if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomBoardAt(1.22, undefined, undefined, true); return; }
        if (e.key === "-") { e.preventDefault(); zoomBoardAt(1 / 1.22, undefined, undefined, true); return; }
        if (e.key === "0") { e.preventDefault(); fitBoardAction(); return; }
        if (lowerKey === "f") {
          e.preventDefault();
          let targetIdx = hoveredBoardIdx;
          if (targetIdx === null && modalVisible && modalEntry) {
            const mi = filteredEntries.findIndex((x) => x.id === modalEntry.id);
            if (mi !== -1) targetIdx = mi;
          }
          if (targetIdx === null) targetIdx = Math.min(activeIndex, filteredEntries.length - 1);
          const raw = filteredEntries[targetIdx];
          if (raw) {
            const finish = beginBoardAction("Focus card");
            activeIndex = targetIdx;
            toggleFocusBoardNode(raw.id);
            finish();
          }
          return;
        }
        if (!modalVisible) {
          if (e.key === "ArrowRight") { e.preventDefault(); stepBoardSelection(1); return; }
          if (e.key === "ArrowLeft") { e.preventDefault(); stepBoardSelection(-1); return; }
          if (["ArrowUp", "ArrowDown", "Home"].includes(e.key) && !e.defaultPrevented &&
              !e.target.isContentEditable && !document.querySelector("dialog[open]")) {
            e.preventDefault();
            if (!e.repeat) visitBoardStep(e.key === "Home" ? 0 : boardStep + (e.key === "ArrowUp" ? -1 : 1));
            return;
          }
          if (e.key === "Enter" && e.target.closest?.(".board-history, .board-expand-connections, .board-toolbar-actions")) return;
          if (e.key === "End") { e.preventDefault(); jumpBoardSelection(true); return; }
          if (e.key === "Enter" && !e.defaultPrevented) {
            const raw = filteredEntries[activeIndex];
            if (raw && !isLocked(resolveEntry(raw))) {
              e.preventDefault();
              openModal(raw);
            }
            return;
          }
        }
      }

      if (lowerKey === "v" || lowerKey === "o") {
        if (viewMode === "board") {
          const targetIdx = hoveredBoardIdx !== null ? hoveredBoardIdx : Math.min(activeIndex, filteredEntries.length - 1);
          const raw = filteredEntries[targetIdx];
          if (raw && !isLocked(resolveEntry(raw))) {
            e.preventDefault();
            activeIndex = targetIdx;
            openModal(raw);
          }
          return;
        }
        if (viewMode === "carousel" && !modalVisible) {
          const raw = filteredEntries[activeIndex];
          if (raw && !isLocked(resolveEntry(raw))) {
            e.preventDefault();
            openModal(raw);
          }
          return;
        }
      }

      if (modalVisible || !layouts.includes(viewMode) || !filteredEntries.length || e.target.closest?.("button")) return;
      if (viewMode !== "carousel") {
        const track = $("ch-track");
        const columns = getComputedStyle(track).gridTemplateColumns.split(" ").length;
        const delta = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }[e.key];
        if (!delta) return;
        e.preventDefault();
        const focused = Array.from(track.children).indexOf(e.target);
        setActiveIndex((focused < 0 ? activeIndex : focused) + delta);
        track.children[activeIndex]?.focus();
        return;
      }
      if (e.key === "ArrowRight") { e.preventDefault(); setActiveIndex(activeIndex + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); setActiveIndex(activeIndex - 1); }
      else if (e.key === "Home") { e.preventDefault(); setActiveIndex(0); }
      else if (e.key === "End") { e.preventDefault(); setActiveIndex(filteredEntries.length - 1); }
      else if (e.key === "Enter") { e.preventDefault(); const raw = filteredEntries[activeIndex]; if (!isLocked(resolveEntry(raw))) openModal(raw); }
      if (e.target.matches(".dossier-card") && e.defaultPrevented) {
        $("ch-track").children[activeIndex]?.focus({ preventScroll: true });
      }
    });

    let wheelLock = false;
    $("ch-viewport").addEventListener("wheel", (e) => {
      if (viewMode !== "carousel") return;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(d) < 12) return; e.preventDefault(); if (wheelLock) return;
      wheelLock = true; setActiveIndex(activeIndex + (d > 0 ? 1 : -1));
      setTimeout(() => { wheelLock = false; }, 220);
    }, { passive: false });

    let dragX = null;
    let dragBaseOffset = 0;
    let didDragMove = false;
    $("ch-viewport").addEventListener("pointerdown", (e) => {
      if (viewMode !== "carousel" || e.button !== 0 || !$("ch-track").children.length) return;
      dragX = e.clientX;
      didDragMove = false;
      const card = $("ch-track").children[activeIndex];
      dragBaseOffset = $("ch-viewport").clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
      $("ch-viewport").classList.add("is-dragging");
      $("ch-track").style.transition = "none";
    });
    window.addEventListener("pointermove", (e) => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      if (Math.abs(dx) > 6) didDragMove = true;
      if (didDragMove) $("ch-track").style.transform = `translateX(${dragBaseOffset + dx}px)`;
    });
    function finishDrag(e) {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      dragX = null;
      $("ch-viewport").classList.remove("is-dragging");
      $("ch-track").style.transition = "";
      if (Math.abs(dx) > 48) setActiveIndex(activeIndex + (dx < 0 ? 1 : -1));
      else centerActive(true);
    }
    window.addEventListener("pointerup", finishDrag);
    window.addEventListener("pointercancel", finishDrag);
    window.addEventListener("resize", () => {
      if (viewMode === "carousel") centerActive(false);
      if (viewMode === "board") {
        if (boardFullscreen && window.innerWidth < 900) setBoardFullscreen(false);
        const modalOpen = !$("ch-modal").classList.contains("hidden");
        if (modalOpen) {
          const useSideDrawer = window.innerWidth >= 900;
          $("ch-modal").classList.toggle("is-side-drawer", useSideDrawer);
          if ($("ch-board")) $("ch-board").classList.toggle("has-drawer", useSideDrawer);
        }
      }
    });

    const canvas = $("cosmos-canvas"); const ctx = canvas.getContext("2d"); let particles = [];
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    function initParticles() {
      const palette = (activeItem && activeItem.particleColors) || ["#00e676", "#ed1d24", "#f5c451"];
      const count = Math.min(85, Math.floor((window.innerWidth * window.innerHeight) / 18000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.8 + 0.5,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        alpha: Math.random() * 0.45 + 0.15, color: palette[Math.floor(Math.random() * palette.length)],
      }));
    }
    function animateCanvas() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color; ctx.globalAlpha = p.alpha; ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reducedMotion) requestAnimationFrame(animateCanvas);
    }
    if (cfg.preview) {
      // Run the reader in a dedicated frame, without routing, persistence or the background animation.
      const viewport = $("ch-viewport");
      document.body.append(viewport, $("ch-modal"));
      root.hidden = true;
      root.style.display = "none";
      document.body.classList.add("clock-preview");
      document.addEventListener("click", event => {
        if (event.target.closest("a, .card-pin-btn, .modal-actions-bar button:not(#ch-m-lens), #ch-m-flip-profile, [data-lens-show]")) {
          event.preventDefault();
          event.stopPropagation();
        }
      }, true);
      return function preview({ item, id, variant, view, level, people, theme }) {
        activeItem = loadedItems[item.id] = item;
        document.documentElement.dataset.theme = theme || item.defaultTheme || item.themes?.[0]?.id || "";
        for (const person of people) peopleMap[person.id] = person;
        gateValue = level;
        const raw = getEntries(item).find(entry => entry.id === id);
        if (!raw) return;
        selectedVariants[id] = variant;
        filteredEntries = [raw];
        activeIndex = 0;
        renderRecordCards();
        if (view === "card" || isLocked(resolveEntry(raw))) closeModal(true);
        else openModal(raw, true, view === "cast");
      };
    }
    resizeCanvas(); initParticles(); animateCanvas();
    window.addEventListener("resize", () => { resizeCanvas(); initParticles(); });

    function cancelArchiveRequest() {
      archiveRequest += 1;
      archivePending = false;
      if (canFetchShow) setArchiveStatus("");
    }

    function setArchiveStatus(message, retry) {
      const status = $("ch-archive-status");
      const button = $("ch-archive-retry");
      status.hidden = !message;
      $("ch-archive-status-text").textContent = message;
      $("ch-archive-announcement").textContent = message;
      button.hidden = !retry;
      button.onclick = retry || null;
    }

    function fetchArchive(itemId) {
      if (pendingItems.has(itemId)) return pendingItems.get(itemId);
      const request = Promise.resolve()
        .then(() => cfg.dataSource.fetchShow(itemId))
        .then(item => {
          if (item?.id !== itemId || !Array.isArray(item.categories)) return null;
          Object.defineProperty(loadedItems, itemId, { value: item, writable: true, enumerable: true, configurable: true });
          return item;
        })
        .catch(() => null)
        .finally(() => pendingItems.delete(itemId));
      pendingItems.set(itemId, request);
      return request;
    }

    function loadItem(itemId, preserveCardParam = false, pushHistory = false, afterLoad) {
      cancelArchiveRequest();
      const item = Object.hasOwn(loadedItems, itemId) ? loadedItems[itemId] : null;
      const activate = (loadedItem, focusTitle = false) => {
        if (!loadedItem) return false;
        activateItem(loadedItem, preserveCardParam, pushHistory);
        if (focusTitle) $("ch-title").focus({ preventScroll: true });
        afterLoad?.();
        return true;
      };
      if (item) return activate(item);
      if (!canFetchShow) return activate(loadedItems[cfg.defaultItem] || Object.values(loadedItems)[0]);

      const request = archiveRequest;
      const title = getIndexedItem(itemId)?.title || (cfg.catalog || []).find(entry => entry.id === itemId)?.title;
      archivePending = true;
      setArchiveStatus(title ? `Loading ${title}…` : "Loading archive…");
      return fetchArchive(itemId).then(loadedItem => {
        if (request !== archiveRequest) return false;
        archivePending = false;
        if (!loadedItem) {
          setArchiveStatus(title ? `Could not load ${title}.` : "Could not load this archive.",
            () => loadItem(itemId, preserveCardParam, pushHistory, afterLoad));
          return false;
        }
        setArchiveStatus("");
        return activate(loadedItem, true);
      });
    }

    function openArchive(itemId, { season, replaceHistory = false } = {}) {
      return loadItem(itemId, false, !replaceHistory, season ? () => openArchiveSeason(Number(season)) : undefined);
    }

    function activateItem(item, preserveCardParam, pushHistory) {
      if (hubHomeActive) syncViewMode(preference("records").mode);
      exitHubHome();
      closeModal(true);
      activeItem = item;
      localStorage.setItem(`${prefix}_active`, item.id);
      if (cfg.queryParam) {
        try {
          const u = new URL(window.location.href);
          if (u.searchParams.get(cfg.queryParam) !== item.id) {
            u.searchParams.delete("view");
            u.searchParams.delete("season");
          }
          u.searchParams.set(cfg.queryParam, item.id);
          if (!preserveCardParam) u.searchParams.delete("card");
          if (pushHistory) window.history.pushState({ show: item.id }, "", u.toString());
          else window.history.replaceState({ show: item.id }, "", u.toString());
        } catch {}
      }
      const trailerBtn = $("ch-open-trailer");
      if (trailerBtn) {
        const catEntry = (cfg.catalog || []).find((c) => c.id === item.id);
        const hasTrailer = Boolean(item.trailerUrl || item.trailerId || (catEntry && (catEntry.trailerUrl || catEntry.trailerId)));
        trailerBtn.classList.toggle("hidden", !hasTrailer);
      }
      const creditsBtn = $("ch-btn-credits");
      if (creditsBtn) {
        creditsBtn.classList.toggle("hidden", !hasCredits(item));
      }
      const watchlistBtn = $("ch-btn-watchlist");
      if (watchlistBtn) {
        watchlistBtn.classList.remove("hidden");
        updateHeaderWatchlistBtn(item.id);
      }
      document.title = cfg.titleTemplate ? cfg.titleTemplate.replace("{title}", item.title) : item.title;
      $("ch-badge").textContent = item.badge || "";
      $("ch-archive-label").textContent = item.archiveLabel || "";
      $("ch-status-pill").textContent = item.statusPill || "";
      $("ch-eyebrow").textContent = item.eyebrow || "";
      $("ch-title").innerHTML = `<span class="title-left">${item.titleLeft || item.title}</span><span class="title-right">${item.titleRight || ""}</span>`;
      $("ch-subtitle").textContent = item.subtitle || "";
      syncArchiveSynopsis(item);
      $("ch-meter-label").textContent = item.meterLabel || "PROGRESSION";

      const parentWrap = $("ch-parent-series-wrap");
      if (parentWrap) {
        parentWrap.innerHTML = "";
        const rawParents = [];
        if (item.parentSeriesId) rawParents.push(item.parentSeriesId);
        if (Array.isArray(item.parentSeriesIds)) rawParents.push(...item.parentSeriesIds);
        const seenParents = new Set();
        const showsMap = getAllShowsMap();
        const validParents = rawParents
          .filter((pid) => {
            if (!pid || seenParents.has(pid)) return false;
            seenParents.add(pid);
            return Boolean(showsMap[pid]);
          })
          .map((pid) => ({ id: pid, show: showsMap[pid] }));

        if (validParents.length) {
          parentWrap.classList.remove("hidden");
          validParents.forEach(({ id, show }) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "util-btn parent-series-pill";
            btn.dataset.parentId = id;
            btn.textContent = `PART OF: ${show.title || id} →`;
            btn.addEventListener("click", () => {
              loadItem(id, false, true);
              playTone(660, 0.05, "triangle", 0.04);
            });
            parentWrap.appendChild(btn);
          });
        } else {
          parentWrap.classList.add("hidden");
        }
      }

      const ts = $("ch-theme-switcher"); ts.innerHTML = "";
      (item.themes || []).forEach((t) => {
        const btn = document.createElement("button"); btn.className = "util-btn"; btn.dataset.themeChoice = t.id; btn.textContent = t.label;
        btn.addEventListener("click", () => { applyTheme(t.id); playTone(540, 0.05); });
        ts.appendChild(btn);
      });
      applyTheme(localStorage.getItem(`${prefix}_theme_${item.id}`) || item.defaultTheme || "");

      epochTime = new Date(item.epochIso || Date.now()).getTime();
      const ps = $("ch-preset-select"); ps.innerHTML = "";
      if (item.mode === "archive") {
        const ao = document.createElement("option"); ao.value = "archive"; ao.textContent = "SERIES ARCHIVE // COMPLETE RUN"; ps.appendChild(ao);
      }
      Object.entries(item.presets || {}).forEach(([k, v]) => { const o = document.createElement("option"); o.value = k; o.textContent = v.label; ps.appendChild(o); });
      const co = document.createElement("option"); co.value = "custom"; co.textContent = item.mode === "archive" ? "CUSTOM REWATCH PARTY" : (cfg.customLabel || "CUSTOM TARGET"); ps.appendChild(co);
      loadTargetTime(); updateCountdown();

      boardWatchMode = false;
      boardWatchBranch = "";
      boardWatchSelection = null;
      boardWatchZoom = 1;
      boardWatchPan = null;
      clearBoardModes();
      activeSeasonNum = null;
      episodeSelection = null;
      orderSelection = null;
      undoProgress = null;
      activeInstallmentBranch = null;
      activeBoardBranch = null;
      woPriorityFilter = "all";
      woMediumFilter = "all";
      const hasSeasons = Array.isArray(item.seasons) && item.seasons.length > 0;
      const hasInstallments = !hasSeasons && Array.isArray(item.installments) && item.installments.length > 0;
      const hasWatchOrder = !hasSeasons && !hasInstallments && Array.isArray(item.watchOrder) && item.watchOrder.length > 0;
      const epTab = $("ch-view-episodes");
      if (epTab) {
        epTab.classList.toggle("hidden", !hasSeasons && !hasInstallments && !hasWatchOrder);
        if (hasSeasons) epTab.textContent = "EPISODES";
        else if (hasInstallments) epTab.textContent = item.installmentsLabel || (item.medium === "universe" ? "WATCH GUIDE" : "FILMS & TIMELINES");
        else if (hasWatchOrder) epTab.textContent = item.watchOrderLabel || "WATCH ORDER";
      }
      if (!hasSeasons && !hasInstallments && !hasWatchOrder && viewMode === "episodes") syncViewMode(preference("records").mode);
      refreshSpoilerGuard(item);
      if (hasSeasons && getSyncSpoiler()) syncSpoilerFromWatched();

      currentCategory = "all"; currentSector = "all"; searchQuery = ""; pinnedOnly = false;
      $("ch-search").value = "";
      updatePinnedCount(); initFilters(); applyFilters(); initParticles();
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    function openCardFromUrl(cardId) {
      if (!cardId) return;
      const idx = filteredEntries.findIndex((x) => x.id === cardId);
      if (idx !== -1) {
        setActiveIndex(idx, false);
        const raw = filteredEntries[idx];
        if (isLocked(resolveEntry(raw))) showToast("DOSSIER REDACTED BY SPOILER GUARD");
        else if (needsSpoilerChoice(raw)) askSpoilerLevel(raw);
        else openModal(raw);
      }
    }

    // A shared link can reach someone who has never set the guard, so ask before showing later material.
    function needsSpoilerChoice(raw) {
      return cfg.gateMode === "spoiler" && !cfg.preview && !(activeItem.seasons?.length && getSyncSpoiler()) &&
        savedSpoilerLevel(activeItem.id) === null && savedSpoilerLevel() === null && isLocked(resolveEntry(raw), 1);
    }

    function askSpoilerLevel(raw) {
      const item = activeItem;
      const dialog = $("ch-spoiler-ask");
      const select = $("ch-spoiler-ask-level");
      const gate = $("ch-gate-select");
      const seasonal = usesSeasonSpoilers(item);
      $("ch-spoiler-ask-title").textContent = seasonal ? "How far have you watched?" : "How much do you want to see?";
      $("ch-spoiler-ask-text").textContent =
        `This link opens a ${item.title} dossier with later-story details. Your choice is saved, and you can change it with the Spoiler Guard.`;
      const options = getSpoilerOptions(item).reverse();
      populateGateOptions(select, options.map(({ value }, index) => ({
        value,
        label: index === options.length - 1 ? "Show everything"
          : item.spoilerLabels?.[value] || (seasonal ? `Through season ${value}` : `Through level ${value}`),
      })));
      select.value = String(options[0].value);
      dialog.returnValue = "";
      dialog.onclose = () => {
        if (activeItem !== item || hubHomeActive) return;
        // Closing without an answer keeps the safest level for this visit, so nothing is revealed.
        gate.value = dialog.returnValue === "apply" ? select.value : String(options[0].value);
        gateValue = Number(gate.value);
        if (dialog.returnValue === "apply") rememberSpoilerLevel(select.value === String(options.at(-1).value) ? Infinity : gateValue);
        else manualSpoilerValue = gateValue;
        renderCurrentView();
        if (!isLocked(resolveEntry(raw))) openModal(raw);
        else showToast("DOSSIER REDACTED BY SPOILER GUARD");
      };
      dialog.showModal();
    }

    function loadArchiveRoute(itemId, params) {
      const cardId = params.get("card");
      return loadItem(itemId, Boolean(cardId), false, () => {
        if (!cardId) openViewingRoute(params);
        openCardFromUrl(cardId);
      });
    }

    window.addEventListener("popstate", () => {
      if (cfg.showHubBar === false) return;
      const p = new URLSearchParams(window.location.search);
      const showParam = cfg.queryParam ? p.get(cfg.queryParam) : null;
      if (!showParam && cfg.hubHome !== false) {
        enterHubHome(false);
      } else if (showParam) {
        loadArchiveRoute(showParam, p);
      } else {
        cancelArchiveRequest();
      }
    });

    const backToTopBtn = $("ch-back-to-top");
    if (backToTopBtn) {
      const syncBackToTop = () => {
        backToTopBtn.classList.toggle("is-visible", window.scrollY > 360);
      };
      window.addEventListener("scroll", syncBackToTop, { passive: true });
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        playTone(620, 0.04, "sine", 0.025);
      });
      syncBackToTop();
    }

    function openViewingRoute(params) {
      if (selectEpisodeSeason(Number(params.get("season")))) return;
      if (params.get("view") === "episodes" && !$("ch-view-episodes").classList.contains("hidden")) {
        const branch = params.get("branch");
        if (branch && activeItem.installments?.some((entry, index) => installmentBranchId(entry, index) === branch)) {
          activeInstallmentBranch = branch;
        }
        setViewMode("episodes");
      }
    }

    const params = new URLSearchParams(window.location.search);
    const paramShow = cfg.queryParam ? params.get(cfg.queryParam) : null;
    if (cfg.showHubBar !== false && cfg.hubHome !== false && !paramShow) {
      enterHubHome(false);
    } else {
      const initial = paramShow || localStorage.getItem(`${prefix}_active`) || cfg.defaultItem;
      if (canFetchShow && cfg.hubHome !== false && !Object.hasOwn(loadedItems, initial)) {
        enterHubHome(false, true);
      }
      loadArchiveRoute(initial, params);
    }
    function syncArchiveSynopsis(item) {
      const synopsisWrap = $("ch-synopsis-wrap");
      const synopsisText = $("ch-synopsis-text");
      const synopsisLabel = $("ch-synopsis-label");
      if (synopsisWrap && synopsisText) {
        const syn = (item.synopsis || "").trim();
        if (syn) {
          if (synopsisLabel) {
            synopsisLabel.textContent =
              item.synopsisLabel ||
              (item.medium === "film"
                ? "FILM SYNOPSIS"
                : item.medium === "universe"
                  ? "UNIVERSE SYNOPSIS"
                  : "SERIES SYNOPSIS");
          }
          synopsisText.textContent = syn;
          synopsisWrap.classList.remove("hidden");
        } else {
          synopsisText.textContent = "";
          synopsisWrap.classList.add("hidden");
        }
      }
    }

    function refreshArchive(item, people = []) {
      loadedItems[item.id] = item;
      for (const person of people) {
        if (!person?.id) continue;
        if (peopleMap[person.id]) {
          Object.assign(peopleMap[person.id], person);
          continue;
        }
        peopleMap[person.id] = person;
        peopleList.push(person);
      }
      const tile = cfg.catalog?.find(entry => entry.id === item.id);
      if (tile) {
        tile.coverImage = item.coverImage || tile.coverImage;
        tile.overviewSynopsis = item.overviewSynopsis || tile.overviewSynopsis;
      }
      if (hubHomeActive) renderDirectory();
      if (creditsItem?.id === item.id && !$("ch-credits-modal").classList.contains("hidden")) {
        creditsItem = item;
        renderCreditsModalContent();
      }
      if ($("ch-person-modal") && !$("ch-person-modal").classList.contains("hidden")) {
        openPersonModal($("ch-person-body").dataset.personId);
      }
      if (activeItem?.id !== item.id || hubHomeActive) return;
      const focusedId = filteredEntries[activeIndex]?.id;
      const openId = modalEntry?.id;
      activeItem = item;
      syncArchiveSynopsis(item);
      $("ch-btn-credits")?.classList.toggle("hidden", !hasCredits(item));
      if (item.seasons?.length) $("ch-view-episodes")?.classList.remove("hidden");
      refreshSpoilerGuard(item);
      applyFilters(focusedId);
      if (!openId) return;
      const entry = getEntries(item).find(dossier => dossier.id === openId);
      if (entry && !isLocked(resolveEntry(entry))) openModal(entry, true);
      else closeModal(true);
    }

    function setCatalogItemAction(factory) {
      catalogItemAction = factory;
      renderDirectory();
    }

    function refreshLibrary() {
      if (!getCustomWatchlists().some(list => list.id === activeCustomWatchlistId)) activeCustomWatchlistId = null;
      if (hubHomeActive || !$("ch-picker-modal")?.classList.contains("hidden")) renderDirectory();
      if (!activeItem || hubHomeActive) return;
      const focused = filteredEntries[activeIndex]?.id;
      updatePinnedCount();
      updateHeaderWatchlistBtn(activeItem.id);
      if (modalEntry && !$("ch-modal").classList.contains("hidden")) {
        const pinned = getPinnedSet().has(modalEntry.id);
        $("ch-m-pin").setAttribute("aria-pressed", String(pinned));
        $("ch-m-pin").textContent = pinned ? "★ PINNED" : "★ PIN";
      }
      if (getSyncSpoiler() && activeItem.seasons?.length) syncSpoilerFromWatched();
      applyFilters(focused);
    }

    function openCatalogCredits(id, personId) {
      const rows = catalogCredits(id);
      if (!rows.length || (personId && !rows.some(row => row.personId === personId))) return false;
      if (personId) openPersonModal(personId);
      else openCreditsModal(getIndexedItem(id));
      return true;
    }
    return { getCatalogSpoilerLevel, layoutBar, openArchive, refreshArchive, setCatalogItemAction, refreshLibrary, catalogCredits, openCatalogCredits };
  }

  window.ClockHub = { init, resolveLayout, currentPreset };
})();
