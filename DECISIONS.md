# Decisions

## From Adam (2026-12-21)

- Replace the paid Weebly site with a static site on a new Cloudflare account. Goal: pay only for the domain.
- Two jobs: bring in paid gigs most of the year, and guide Stanford students to the audition form for about a week at the start of fall quarter.
- Keep the member archive back to 1985, the active songs with artist and arranger, and current members with headshot, name, year and voice part.
- The code goes in a public GitHub repo that future marketing managers update.
- Adam will show the site as a project in his portfolio.
- Wireframe first. Old content and hosting come after access is recovered.

- The official logo is `mc_logo`, the handwritten wordmark.
- The booking form opens a pre-filled email.
- Current members are fine with their names and headshots in the public repo.
- The wireframe's information is approved. The visual design will be reworked substantially.

## Working choices (made by Claude; change freely)

| Choice | Why |
| --- | --- |
| Plain Node build, no framework or packages | Nothing breaks or needs updating when a new manager opens it in three years. |
| Content in `content/*.json`, separate from the layout | Yearly updates never touch code, and mistakes give a plain-English error. |
| One `status` setting for audition week | Turns on the bar, home page message, dates and sign-up button together. |
| "Book us" is the red button on every page | Gigs fund the group. |
| Auditions page stays up all year | Students look early, and links from past years keep working. |
| Booking form writes an email | Free, no server. |
| Alumni linked from Group and the footer, not the main menu | It serves alumni, not clients. |
| FAQ split between Auditions and About | Four of its five questions are from people thinking of joining. |
| Old Weebly addresses redirect | Keeps search results and old links working. |
| No tracking or outside fonts | Same rule as Adam's personal site. |
