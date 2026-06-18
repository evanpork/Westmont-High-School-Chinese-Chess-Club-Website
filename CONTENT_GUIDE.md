# Content Guide

Most routine updates should happen in `src/data`.

## Change Meeting Information

Edit `src/data/site.ts`. Update `meeting.schedule`, `meeting.shortSchedule`, `meeting.room`, `meeting.advisor`, or `announcement`.

## Add an Event

Edit `src/data/events.ts` and add a new object to `events`. Use `status: "verified"` only when the date, time, location, and description are confirmed.

## Add a Recap

Edit `src/data/recaps.ts`. Future recap entries can include date, title, summary, lesson topic, highlights, announcements, links, and optional images.

## Replace Placeholder Images

For gallery placeholders, edit `src/data/gallery.ts`. Replace the placeholder fields with an image path, alt text, caption, and object-position field when real approved photos are added.

For hero, event, and page placeholders, follow the same pattern: add the real image path and alt text to the relevant data file, then update the component to render the image when that path exists.

## Change Image Cropping

Add or update an `objectPosition` value such as `"center 35%"` in the relevant data item when real images are introduced.

## Update Officers

Edit `src/data/officers.ts`. Keep entries to verified names and roles unless biographies or portraits are approved.

## Update Social Links

Edit `src/data/site.ts` under `social`.

## Add a Joining Form

Add the official URL to `formUrl` in `src/data/site.ts`. The Join page is already prepared to switch from the placeholder message to a real form link.

## Add a Puzzle

Create a puzzle data file or extend `src/data/resources.ts` when the club has an approved puzzle format. The Learn page already has a Puzzle of the Week placeholder section.

## Publish School-Year Archives

Add an archive data file when real school-year content exists. The Club Life page already includes an archive framework and empty state.
