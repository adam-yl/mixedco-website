# Mixed Company website: instructions for Claude

Start each session with `STATUS.md`, then `DECISIONS.md`.

- Stay inside this folder. Ask before reading or changing anything outside it, and before deleting anything.
- This repo is meant to be public. Never commit passwords, account details, private contact details, `Backup 09-2026/` or `Photos/`. Account and domain notes go in `Private/`, which stays local.
- Audience for the code: a new student marketing manager each year, often with no coding background. Keep `content/` easy to edit and add no dependencies without asking.
- Adam does all Cloudflare, registrar and Weebly account actions. Give guided steps.
- Before any DNS change, read `docs/MIGRATION.md`: group email depends on the domain's MX records.
- Design notes go in `note('...')`, which only the local preview shows.
- After a change: `npm test`, then look at the page at desktop and phone width.
- Do not invent facts about the group. Unknowns go in `STATUS.md`.
- Update `STATUS.md` when the state changes, and `DECISIONS.md` when Adam decides something.
