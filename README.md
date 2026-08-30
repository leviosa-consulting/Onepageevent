# Onepageevent

A simple one-page event website — currently a static landing page for a sample
event ("Sunset Sessions 2026"), built with plain HTML, CSS and JavaScript.

## Vision

This starts as a single event page, with the goal of evolving into a full
event-creation platform where organizers can spin up pages, manage RSVPs and
sell tickets.

## Running locally

No build step needed. Open `index.html` directly in a browser, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
index.html      # The one-page event site (hero, about, schedule, venue, RSVP)
css/style.css   # All styling, mobile-responsive, dark theme
js/main.js      # Countdown timer, mobile nav, RSVP form handling
```

## Current behavior

- **Countdown** ticks down to the event date set in `js/main.js`.
- **RSVP form** validates input and stores entries in the browser's
  `localStorage` — there is no backend yet. This is the first thing to replace
  when the project grows (an API to collect RSVPs centrally).

## Roadmap ideas

- [ ] Backend for RSVPs (start simple: a serverless function + database)
- [ ] Event data driven by config/CMS instead of hard-coded HTML
- [ ] Multi-event support: one page per event, organizer dashboard
- [ ] Ticketing and payments
