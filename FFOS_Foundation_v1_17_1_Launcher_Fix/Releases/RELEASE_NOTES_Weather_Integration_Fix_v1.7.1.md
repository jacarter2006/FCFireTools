# FFOS Weather Integration Fix — Foundation v1.7.1

## Cause
Local HTML files do not reliably share browser localStorage. The original direct handoff could therefore save a Weather Package that the destination module could not see.

## Fixed
- Weather Dashboard now opens the destination module with a compact Weather Package attached to the URL fragment.
- IAP and Daily SITREP automatically read and import that attached package.
- The URL fragment is removed immediately after import.
- If the browser blocks the new window, the full Weather Package JSON downloads automatically as a fallback.

## Versions
- Weather Dashboard v3.2.1
- Incident Action Plan v5.1.1
- Daily SITREP v2.2.1
