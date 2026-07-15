# FFOS Daily SITREP v2.5.2 — A4 Publishing Fix

## Cause
The publisher was checking an undefined `pageMode` variable when choosing the body class for printing. This caused the A3 publishing class to be used even when A4 was selected.

## Fixed
- The publisher now uses `effectiveLayout()` to resolve Auto, A4 or A3.
- A4 landscape is passed explicitly to FFOS Publisher.
- The dynamic `@page` rule is refreshed immediately before printing.
- The selected geometry is re-applied during print preparation.
- The interface now displays `Publishing: A4` or `Publishing: A3`.
- The layout option is labelled `A4 Landscape`.

## Preserved
- Three-column A4 layout
- Shared publisher isolation
- Synced weather removal
- Existing drafts
