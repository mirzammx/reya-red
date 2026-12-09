# Reya by Saloni Agarwal

The Reya website: Reya red and ivory, photographs matted like prints with words set around them. The "Opening Doors" intro film, feature spreads (SHAADI, RANG, ZARI), the collection, close-ups of the handwork, films from the studio and the Jayanagar store. A static site with no build step, served by GitHub Pages.

## Changing the site

Everything is set in `catalogue.js`:

- `pieces`: the collection. Each piece has a name, category, colour, craft, description and photos (the first photo is the one on the card). `made: "measure"` adds a "Made to measure" tag. Filters build themselves from the categories.
- `features`: the three spreads with giant letters. Keep each word to 7 letters or fewer.
- `hero`, `details`, `store_photos`, `reels`, `intro`: the hero photos and lines, the close-ups, the store photos and the films.
- `store`: contact details. Add a WhatsApp number to `whatsapp` and every "Enquire" opens WhatsApp. Until then they open Instagram DMs.

Photos from the shoot are in `images/shoot/` (WebP, 1200 px wide for portraits, 2000 px for interiors). Films are in `images/reels/`.

The piece names and descriptions were written from the photographs; replace them with the store's own.

To publish a change, commit and push to `main`. GitHub Pages updates the site within a minute or two.

## Agent skills

Claude Code skills for this repo live in `.claude/skills/`:

- `design-taste-frontend` (Taste Skill, from Leonxlnx/taste-skill): design rules and checks for building or polishing pages.
- `web-design-guidelines` (from vercel-labs/agent-skills): reviews a page against Vercel's Web Interface Guidelines.
- `playwright-cli` (from microsoft/playwright-cli): drives a browser to check pages. Needs `npm install -g @playwright/cli`.
