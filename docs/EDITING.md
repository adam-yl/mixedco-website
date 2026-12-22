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

Headshots and album covers are placeholders until the design phase.

## Any time

| To change | Edit |
| --- | --- |
| Songs | `content/repertoire.json` (the first six show on the home page) |
| Albums | `content/albums.json` |
| Emails, social links, videos, shows | `content/site.json` |
| Questions and answers | `content/faq.json` (the first one shows on the About page) |
| Timeline | `content/history.json` |

## Handing over

Give the next marketing manager access to the GitHub repo, the Cloudflare account and the domain registrar. Use a group email address for those accounts, not a student's own.
