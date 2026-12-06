# Reya by Saloni Agarwal

The Reya store site: the "Opening Doors" intro film, the collection, Jaipur crafts, films from the studio and the Jayanagar store. A static site with no build step, served by GitHub Pages.

## Changing the site

Everything is set in `catalogue.js`:

- `products`: each piece's name, category, colour, price (`null` shows "Price on request"), status and photos.
- `hero`: the homepage slideshow.
- `edit`: The Reya Edit, the magazine spreads on the home page. Each entry is a product `id` and a `word` (up to 7 letters) set in giant red letters round its photo. Add `swatches` to a product to show its colour dots there.
- `reels` and `intro`: the studio films and the opening film.
- `store`: contact details. Add a WhatsApp number to `whatsapp` and enquiries open WhatsApp. Until then they open Instagram DMs.

Photos go in `images/reya/`, films in `images/reels/`. Pieces marked `sample: true` use placeholder photos in `images/samples/`; replace them with Reya's own.

To publish a change, commit and push to `main`. GitHub Pages updates the site within a minute or two.

## Agent skills

Claude Code skills for this repo live in `.claude/skills/`:

- `design-taste-frontend` (Taste Skill, from Leonxlnx/taste-skill): design rules and checks for building or polishing pages.
- `web-design-guidelines` (from vercel-labs/agent-skills): reviews a page against Vercel's Web Interface Guidelines.
- `playwright-cli` (from microsoft/playwright-cli): drives a browser to check pages. Needs `npm install -g @playwright/cli`.
