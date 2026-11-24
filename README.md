# Time Tracker

![Time Tracker](docs/screenshot.png)

_Screenshot of the tool with sample data entered through the page (fictional names and numbers)._

Track hours per project with a timer or manual entries, see totals per project and date range, export a timesheet CSV.

## What it does
- Start/stop timer based on the start time, so it survives closing the tab
- Manual entries (0 to 24 hours), delete entries
- Totals per project and a From/To date filter
- Timesheet CSV export
- Data saved in the browser

## Run it
Open `index.html` in a browser. No install, no build, no server, no account.

## Tests and limits
- Browser-tested in headless Chrome: 12 checks passed on the current code (they include a mobile layout check, which only proves nothing overflows).
- Data stays in this browser. Clearing site data deletes it. No sync between devices.
- Plain HTML, CSS and JavaScript, no frameworks.

Built by Mahamed Yasser.
