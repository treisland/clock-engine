# CLOCK-ENGINE

Shared UI engine (`engine.css` + `engine.js`) powering `lore-clock`, `avengers-doomsday-countdown`, and `briefing-clock` via `ClockHub.init(config)`.

## CDN Usage
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/treisland/clock-engine@v1.15.0/engine.css" />
<div id="clock-hub-root"></div>
<script src="https://cdn.jsdelivr.net/gh/treisland/clock-engine@v1.15.0/engine.js"></script>
```

## Core `ClockHub.init(config)` Capabilities
- **Hub Home & Directory**: `catalog` (`tv`, `film`, `universe`), `mediumFilters`, curated `folders` (alphabetically sorted + collapsible `FOLDER SHELVES`), custom `localStorage` watchlists, `A → Z` / `Z → A` sorting, and floating `#ch-back-to-top`.
- **Views**: 3D Focus Carousel, Chronological Timeline, Conspiracy Board (`NETWORK`, `TIMELINE`, `COLUMNS`, `RING` layouts, drag persistence, `branches` continuity highlighting), and Episodes / Watch Guide (`seasons` or mixed-media `installments` with `linkedItemId` & `parentSeriesId` two-way linking).
- **Dossier Modal**: In-Universe `lens` (`COMPACT | LIST | GRID`, `600ms` FLIP card glide + reveal/hide), 500ms 3D Card Flip (`R` reveal hotkey) for linked `credits.cast` entries, field notes, `★ PIN`, and shareable `?show=&card=` links.
- **People & Media**: `people` registry with `#ch-person-modal` (bio, `★ FOLLOWING` in `localStorage`, cross-show/dossier jumps), `#ch-credits-modal` (`CAST & CREW`), `⌘K` / `Ctrl+K` 2-column Command Palette, and YouTube Trailer Theater.
