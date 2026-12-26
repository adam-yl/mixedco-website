# Updating the site

Everything here can be done on github.com: open the file, click the pencil, make the change, then **Commit changes**. Once Cloudflare is connected to the repo, the live site updates by itself.

The files are lists in JSON. Keep the quotes, and put a comma after every entry except the last one in a list. If something is mistyped, the build stops with a message saying which file to fix, and the live site stays as it was.

## Start of fall: audition week

In `content/auditions.json`:

1. Set `season`, `dates`, `location` and `signupUrl` (the Google Form link).
2. Change `"status": "closed"` to `"status": "open"`.
3. When auditions end, change it back to `"closed"`.

## After auditions: the new group

1. In `content/alumni.json`, copy the previous year's block to the top and fill in last year's names, written as `"Name, Voice part"`.
2. In `content/members.json`, change `years` and `mc` (add one to each), then update the members. `voice` starts with Soprano, Alto, Tenor, Baritone or Bass; add extras after a comma, as in `"Bass, Percussion"`.
3. In `content/site.json`, update `officers`.

The staff of headshots on the Group page fills itself in from `members.json`. For a headshot, save a 480 × 600 photo in `src/assets/` and put its file name in `photo`; without one, a singer gets a red tile with the clef. An optional `note`, such as “Vocal percussion”, shows under the name.

## Any time

| To change | Edit |
| --- | --- |
| Songs | `content/repertoire.json` (shown on the Music page) |
| Albums | `content/albums.json`. Put a square cover in `src/assets/` and write its file name in `cover` |
| Emails, social links, videos, shows | `content/site.json`. Each video needs a picture in `src/assets/`, named in `still` |
| Questions and answers | `content/faq.json` (the first one shows on the About page) |
| Latest release (home and Music pages) | Run `npm run release` after new music comes out. It finds the newest release on Apple Music and fills in `release` in `content/site.json` |
| Show photos | Save the photo in `src/assets/`, then put its file name in `photo` and a short description in `photoAlt` under `shows` in `content/site.json` |
| People whose name is written differently between years, so their diamonds add up | `content/same-person.json`: `"other spelling": "name to count under"` |
| Photos in the turning diamond on Book us | `bookPhotos` in `content/site.json`. Use square photos, about 1000 × 1000, with faces near the middle |
| Posters on the Gallery page | Add or remove pictures in `src/posters/`, named like `2026-02 Love Sucks.jpg` (year, month, show) |
| Albums and their pop-ups | `content/albums.json`. Leave `released` empty if only the year is known, and a link empty if the album is not on that service |
| Home page bio (`intro`) and founding story on the About page (`history`) | `content/bio.json` (put *stars* around a title to make it stand out) |
| Timeline | `content/history.json` |

## Handing over

Give the next marketing manager access to the GitHub repo, the Cloudflare account and the domain registrar. Use a group email address for those accounts, not a student's own.
