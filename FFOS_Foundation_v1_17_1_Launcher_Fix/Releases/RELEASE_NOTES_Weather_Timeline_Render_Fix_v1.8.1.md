# FFOS Weather Timeline Render Fix — Foundation v1.8.1

## Cause
The Weather Package correctly carried the timeline data and the receiving modules stored it, but the final IAP and Daily SITREP preview templates did not insert the rendered timeline HTML into their weather panels.

## Fixed
- IAP v5.2.1 now renders imported timelines beneath Weather Forecast.
- Daily SITREP v2.3.1 now renders imported timelines beneath State Wide Forecast and Risk.
- The same rendered panels are used for live preview and PDF output.
- Weather Dashboard updated to v3.3.1 for matching integration metadata.

## No data changes
The Weather Package schema and weather calculations are unchanged.
