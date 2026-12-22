# mixedco.com

The website of [Stanford Mixed Company](https://www.instagram.com/stanfordmixedco/), Stanford's oldest all-gender, all-genre a cappella group. It is a static site with no website builder and no installed packages, so there is nothing to pay for or keep updated except the domain name.

**Status: wireframe.** The structure and text are in place. Photos and visual design come next.

## Updating the site

Almost everything lives in the [`content/`](content/) folder, and you can edit it on github.com without installing anything. [docs/EDITING.md](docs/EDITING.md) explains each yearly task: new members, new songs, officers and audition week.

## Running it on your computer

You need [Node.js](https://nodejs.org) 20 or later.

```sh
npm run dev     # preview at http://localhost:4180
npm test        # check the links and content
npm run build   # write the finished site to dist/
```

The preview has a blue bar at the bottom that switches between the normal site and audition week, and hides the design notes. Neither the bar nor the notes are in the finished site.

## How it is put together

| Folder | What it holds |
| --- | --- |
| `content/` | Names, songs, albums, officers, audition details |
| `src/pages/` | The layout of each page |
| `src/styles.css` | How it looks |
| `src/assets/` | Images the site uses |
| `Branding/` | Original logo files |
| `docs/` | Guides for whoever runs the site next |

## Credits

Rebuilt in 2026 by Adam Liao, marketing manager. The names, logos, photos and recordings belong to Stanford Mixed Company.
