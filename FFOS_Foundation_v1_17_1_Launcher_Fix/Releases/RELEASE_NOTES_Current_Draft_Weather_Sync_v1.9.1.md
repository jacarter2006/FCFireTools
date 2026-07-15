# FFOS Foundation v1.9.1 — Current-Draft Weather Synchronisation

## Problem fixed
The previous dashboard handoff opened a new IAP or Daily SITREP. This could not reliably target a document already open in another local HTML tab.

## New workflow
1. Keep the drafted IAP or Daily SITREP open.
2. In Weather Dashboard, select Synchronise IAP or Synchronise Daily SITREP.
3. The Weather Package is copied to the clipboard.
4. Return to the open document and select Synchronise Weather.
5. The current draft is updated in place.

If clipboard access is blocked, the dashboard downloads a Weather Package JSON and the open document prompts for that file.

## Preserved
- All existing incident content
- Local weather/risk notes
- Layout and panel sizing
- Imported narrative and timeline choices

## Versions
- Weather Dashboard v3.4.1
- Incident Action Plan v5.3.1
- Daily SITREP v2.4.1
