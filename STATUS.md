# Status

Updated 2026-12-26. **The home page is approved. Music, Group, About, Auditions, Book us and Gallery are built, with Past Groups inside Group, in the same look, waiting for Adam’s feedback.** Contact is still a wireframe. The work is saved on the `redesign` branch on GitHub.

## Pick up here

Plan from Adam, 2026-12-26: final design touches first, then Cloudflare and hosting.

1. **Merge `redesign` into `main`** on GitHub once Adam is happy with it. Cloudflare should build from `main`.
2. **Final design touches:** ask Adam for the list. Contact is the only page still plain. The shared look is `src/look.css`; a page uses it with `pageClass: 'look'` and `LOOK` from `src/html.mjs`. The brand set is in `Branding/Brand Set/`; open `Brand guide.html`.
3. **Check in Safari and on a real phone.** So far the pages were only checked in Chrome. Also play a song in the Music players.
4. **Hosting:** follow `docs/MIGRATION.md`. Adam does the account steps with guidance. The Cloudflare account and a test address don't need the domain; only the last steps do.
5. **Domain:** handled privately by the officers. Claude: read `Private/domain-recovery.md` (local only) and ask Adam what was found.

To see the old site: `node "Backup 09-2026/view-old-site.mjs"`, then http://localhost:4181.

To see the site: `npm run dev`, then http://localhost:4180. Code: https://github.com/adam-yl/mixedco-website (public).

## Phases

1. Wireframe: agree on pages, order and wording. *(done)*
2. Content: this year's group, photos, missing rosters.
3. Visual design. *(nearly done: final touches and Contact)*
4. Hosting on Cloudflare, then the domain.
5. Handover guide and portfolio entry.

## Needs an answer from the group

- Once the site is on GitHub, `npm run release` could run by itself every week. Ask Adam.
- More past posters for the Gallery page (`src/posters/`). It has ten, from February 2023 to November 2026. The seven from Instagram are cropped screenshots (kept in `Photos/Gallery/From Instagram/`); replace them if the original files turn up.
- The Mixed Conspiracy poster (May 2023) has a faint “Stock” watermark in the bottom right corner, so its background may be an unlicensed preview. Adam will decide later whether it stays; settle this before the site goes live.
- QR codes on the 40th Anniversary and Alumni Show posters: check where they lead, since both shows are over.
- Are Zoey Hu (2021–23) and Indigo Hu (2023–24) one person? And is John Pettus (1989–90 and 1997–2000) one person or two? This changes their diamonds.
- Rachel to confirm the booking steps on Book us.
- Exact release dates are missing for ten albums: Yours Truly, Shades of Red, A Helluva Lot More Fun, One Light On, TheBus, mean say love, Dogs and Cats Living Together, Unanimous, Doing Strange Things in the Name of Art and The Loudest Voice Wins. Their pop-ups give only the year. Apple Music lists several as October 1, which looks like a placeholder, and dates Yours Truly 2009 where the old site says 2007.
- Check the bio in `content/bio.json`: it is the old site's text, with “almost 40 years” changed to “more than 40” and “16 albums” to “more than a dozen” (the old site listed 17). “More than 250 alumni” comes from the old site.
- The clef's two dots: round as in the original, or small diamonds? Both are in the brand guide.
- Headshots for Eleanor Iverson, Alia Saphier, Eliana Kim, Lisa Pan, Sidh Shroff and Aditya Shivakumar. Not shot yet; Adam will send them.
- Repertoire is last year's. Adam will update it once the site is up; leave it as is until then, including Nick Buckovich's solos.
- Who alumni should contact: no Reunion & Alumni Coordinator this year, so the site points them to contact@mixedco.com.
- Which audition form is right: the old home page linked to two.
- Booking details: set length, starting price, travel range, equipment, past clients to name.
- Album count: the old site says 16 but lists 17. The new site gives no number.

## Archive gaps and likely typos

Text came from public captures of the old site, mostly September 2026. The full copy is in `Backup 09-2026/` (local only).

- Stanford’s archive of the group (SC1261, details in `docs/BRAND.md`): ask for scans of the six posters and permission to show them. We have not seen the item list or the posters’ dates.
- Emme Roberts is on the February 2023 Love Sucks poster but not in our 2022–23 list, which has Emme Faith. Adam says they are two different people. Needed: Emme Roberts’s voice part and years, then add them to `content/alumni.json`.
- Kainoa Dang on that poster is Noah Dang (Adam, 2026-12-26). The site uses Noah.
- 2020–21 (MC36): not confirmed. Diamonds on Past Groups are one short for anyone who sang that year. In February 2021 the old site still showed the same 20 people as 2019–20, which may just mean nobody updated it. Ask an alum.
- 2019–20 (MC35): missing from the old archive; recovered from a March 2020 capture.
- 2007–08 (MC23): the old archive repeated 2008–09 almost exactly, so this uses the older site's list. An alum should confirm both.
- 1996–97 (MC12): Jess Green was listed twice; one removed.
- Check spelling: Angelina Sorenson/Sorensen, Matthew Troung/Truong, Jessia Hoffman, Eugena Song.
- Initials only: A. Guerrero, C. Mayo-Wilson, M. Sandoval, N. Nasser-Ghodsi, T. Catanzarite, C. Bourguignon, M. Suhendra. Later or earlier years give some full names.
