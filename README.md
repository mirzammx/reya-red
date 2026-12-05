# Reya by Saloni Agarwal

The Reya store site: the "Opening Doors" intro film, the collection, Jaipur crafts, films from the studio and the Jayanagar store. A static site with no build step, served by GitHub Pages.

## Changing the site

Everything is set in `catalogue.js`:

- `products`: each piece's name, category, colour, price (`null` shows "Price on request"), status and photos.
- `hero`: the homepage slideshow.
- `reels` and `intro`: the studio films and the opening film.
- `store`: contact details. Add a WhatsApp number to `whatsapp` and enquiries open WhatsApp. Until then they open Instagram DMs.

Photos go in `images/reya/`, films in `images/reels/`. Pieces marked `sample: true` use placeholder photos in `images/samples/`; replace them with Reya's own.

To publish a change, commit and push to `main`. GitHub Pages updates the site within a minute or two.
