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

## From Adam (2026-12-25)

- Look: a full-screen stage photo, then calm cream pages, with red used sparingly.
- Finish the home page first, then the other pages.
- The home page is an immersive scroll, in the spirit of treehacks.com: a giant diamond fades and reveals the group, and the end asks people to book.
- The diamond clef is the signature logo. (It joins the handwritten wordmark, confirmed on 2026-12-21.)
- The diamond is the official logo and stays solid: no bevels, facets or gradients inside it. It glows from behind instead of casting a shadow.
- Filmic look: grain, red glow, deep reds, and cream paper instead of white. Reference: the Stills 2026 Design Trend Report (Adam's copy in `Branding/`, not committed).
- Headlines are in the wide cut of Mona Sans.
- The staff of singers belongs on the Group page and draws in as you scroll, with the headshots standing on the lines. On the home page, a short bio follows the stage photo. The founding story is on the About page.
- The videos section stays dark. The songs list lives on the Music page, not the home page.
- Buttons have square corners, not pill shapes.
- Videos fade up and play on the page. The home page has a Spotify player and links to every listening platform.
- The site always features the latest release. `npm run release` updates it from Apple Music.
- Between pages, the red diamond grows to cover the screen and opens onto the next page.
- Past Groups has no page of its own: it opens on click at the end of the Group page. Each name has one small red diamond per year in the group.
- The Book us button in the header glows every few seconds.
- On Book us, the photo diamond spins every few seconds and reveals a new photo.
- A Gallery page shows all past posters, in the main menu, newest at the top.
- Clicking an album opens a pop-up with its track list, release date and players.
- The Music page plays the latest release in Spotify and Apple Music players, not buttons.
- The home page is approved (2026-12-26). Music and Group come next.
- Everyone pictured has agreed to the photos in `Photos/` and the project folder being used (Adam, 2026-12-26).
- Each show on the home page gets a photo. In order: Fall Alumni Show (usually November), Love Sucks, Spring Tour, Spring Show. Only the name and month show there; the descriptions stay on the About page.
- The opening background is photo paper with the red glow. The paper is cream, `#efe2c9`, chosen over ivory, sand, blush and a cool grey.
- The home page bio uses the old site's own text, as a blurb, not a table.
- Scenes change with a soft, blurred fade, not a hard triangle edge.
- Buttons look plain and natural, with no gloss.
- The opening shows a large signature that shrinks into the header, and opens by itself if the visitor does not scroll.
- Modern typeface.
- This is also a rebrand. Redesigned elements go in `Branding/` as a proper brand set.

## Working choices (made by Claude; change freely)

| Choice | Why |
| --- | --- |
| Plain Node build, no framework or packages | Nothing breaks or needs updating when a new manager opens it in three years. |
| Content in `content/*.json`, separate from the layout | Yearly updates never touch code, and mistakes give a plain-English error. |
| One `status` setting for audition week | Turns on the bar, home page message, dates and sign-up button together. |
| "Book us" is the red button on every page | Gigs fund the group. |
| Auditions page stays up all year | Students look early, and links from past years keep working. |
| Booking form writes an email | Free, no server. |
| Past Groups on the Group page and in the footer, not the main menu | It serves alumni, not clients. |
| FAQ split between Auditions and About | Four of its five questions are from people thinking of joining. |
| Old Weebly addresses redirect | Keeps search results and old links working. |
| Home page motion is plain CSS and one small script | No animation library to maintain. Visitors who ask for reduced motion get a normal page. |
| Mona Sans typeface, stored in the repo | Free, with wide headlines. Adam turned down Faculty Glyphic, and Instrument Sans for looking like the old site. |
| No tracking or outside fonts of our own | Same rule as Adam's personal site. The Spotify player Adam asked for is the exception: Spotify, and Apple Music on the Music page, can set their own cookies once a visitor is near them. YouTube loads only after a click. |
