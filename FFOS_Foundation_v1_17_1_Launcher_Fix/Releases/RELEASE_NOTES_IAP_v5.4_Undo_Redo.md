# FFOS Incident Action Plan v5.4

## Added
- Undo button
- Redo button
- Ctrl+Z / Cmd+Z keyboard shortcut
- Ctrl+Y and Ctrl+Shift+Z / Cmd+Shift+Z redo shortcuts
- Document-wide history covering text, sectors, resources, weather synchronisation, panel layout, font adjustments and other state changes
- Rapid typing is grouped into sensible undo steps
- History is capped to protect browser memory

## Behaviour
- Loading another saved draft or JSON file starts a fresh history for that document.
- Undo and Redo do not alter the saved source file; they update the open working draft.
