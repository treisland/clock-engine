# Loregonize Engine

Shared UI engine (`engine.css` + `engine.js`) powering `lore-clock`, `avengers-doomsday-countdown`, and `briefing-clock` via `ClockHub.init(config)`.

## CDN Usage

Loregonize Engine is distributed from the existing `treisland/clock-engine` address. Use a release tag or commit in embed URLs. Published embeds and offline builds can keep their existing pinned URLs and `ClockHub.init(config)` integration.
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/treisland/clock-engine@v1.15.0/engine.css" />
<div id="clock-hub-root"></div>
<script src="https://cdn.jsdelivr.net/gh/treisland/clock-engine@v1.15.0/engine.js"></script>
```

## Core `ClockHub.init(config)` Capabilities
- **Hub Home & Directory**: `catalog` (`tv`, `film`, `universe`), `mediumFilters`, curated `folders` (alphabetically sorted + collapsible `FOLDER SHELVES`), custom `localStorage` watchlists, `A → Z` / `Z → A` sorting, and floating `#ch-back-to-top`.
- **Views**: 3D Focus Carousel (portrait cards with a summary, a button row and a width slider), Chronological Timeline, Conspiracy Board (`NETWORK`, `TIMELINE`, `COLUMNS`, `RING` layouts, drag persistence, `branches` continuity highlighting), and Episodes / Watch Guide (`seasons` or mixed-media `installments` with `linkedItemId` & `parentSeriesId` two-way linking).
- **Dossier Modal**: In-Universe `lens` (`COMPACT | LIST | GRID`, `600ms` FLIP card glide + reveal/hide), 600ms 3D Card Flip (`R` reveal hotkey) for linked `credits.cast` entries, field notes, `★ PIN`, and shareable `?show=&card=` links.
- **People & Media**: `people` registry with `#ch-person-modal` (bio, `★ FOLLOWING` in `localStorage`, cross-show/dossier jumps), `#ch-credits-modal` (`CAST & CREW`), `⌘K` / `Ctrl+K` 2-column Command Palette, and YouTube Trailer Theater.

## Loading archives on demand

Pass `dataSource.fetchShow(id)` to load a complete archive object when someone opens it. The function can return the archive or a promise for it. The engine stores successful results in `items` and retries failed loads on request. Existing configurations with a complete `items` map can continue to use it by itself.

Supply `itemIndex` keyed by archive ID for information that the catalog needs before opening an archive. Include display metadata, credits, searchable dossier fields, and the relevant Spoiler Guard fields. An opened archive takes precedence over its index entry.

The value returned by `ClockHub.init` exposes `openArchive(id, { season, replaceHistory })`. Await it for a success flag when opening an archive from custom navigation. `replaceHistory` replaces the current history entry, which is useful when moving from a catalog overview to its archive.

## Watch Order Board and Credits Lens

The Watch Guide opens the board in the selected continuity. Watch Order uses the dossier board camera, fullscreen controls, and desktop drawer. Drag the canvas to pan, wheel to zoom at the pointer, and drag cards to reposition them. Left/Right and Home/End navigate, **F** toggles focus and fit, and Enter or double-click opens details. Color-coded paths and a legend show continuity. Individual and through-title progress share storage with the guide, scoped by continuity, with Undo for bulk changes.

Dossier boards offer **Connections only** with expandable neighbors. The episode view accepts a `?season=` route and supports whole-season and selected-episode watched actions. Bulk progress updates preserve the current Spoiler Guard setting.

People records may include `bioSource` and a `creditsLens` array. A Lens card can supply `title`, `summary`, `source`, `showId`, and optional `dossierId`, `variantId`, `season`, `episode`, or `minSeason`. Cast flips and profiles render the same sourced content and apply Spoiler Guard before revealing protected credits.

### Optional creator footer

Set `creator` in `ClockHub.init` with a `name`, HTTPS `url`, optional `avatar` image path and optional `handle`. The signature uses `hubLogo` and `footerNote`. Set `releaseTag` alongside the GitHub repository URL in `repoUrl` to link to release notes. Omitting the creator retains the compact footer.
