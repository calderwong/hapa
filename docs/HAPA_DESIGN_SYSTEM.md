# Hapa Neoblade Design System (Pointer)

The Hapa look/feel/utility standard — **Hapa Neoblade / NeonBlade Operator** — is owned by the dedicated design node:

**Canonical standard**: `$HAPA_DESKTOP_ROOT/hapa-design-system/docs/HAPA_DESIGN_SYSTEM.md`

It is the canonical target for all new Hapa UI work. Retired pointers such as `Hapa Astros`, `Astros operator`, `AstroUXDS-first`, and `$hapa-astros-design` must route here and to the Design Guild modules below. Legacy AstroUXDS adapters may remain only for compatibility; do not start new surfaces from them.

## Quick map

- Tokens: `hapa-design-system/tokens/hapa-neon.css` (+ `.tokens.json`)
- Hapa Card component (chip/mini/standard/detail/hero): `hapa-design-system/components/cards/`
- Library interface standard: `hapa-design-system/components/library/`
- Deck/Sideboard standard: `hapa-design-system/components/deck/`
- Motion/transition library: `hapa-design-system/transitions/`
- Hyperframes video card components: `hapa-design-system/hyperframes/`
- Design Guild app (browse components, audit standards, live board): `hapa-design-system/app/index.html`
- Audit checklist: `hapa-design-system/docs/DESIGN_AUDIT_CHECKLIST.md`
- Board: `hapa-app-hapa-design-system` in hapa-overwatch-kanban
- Second Brain article: `hapa-design-system-protocol`

## Rule for agents working in this repo or any Hapa app

Run a **design pass** (apply tokens/components) when building UI, and a **design audit** (checklist spot-check, file findings as Guild board cards) when touching existing UI. Never silently restyle; never hand-pick card accent colors — hue is identity, motion is activity, intensity is priority.
