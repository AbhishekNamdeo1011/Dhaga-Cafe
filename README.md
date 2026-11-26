# Café website template

## Customize a café

The active profile lives in `src/cafes/dhaaga/`. Its `index.js` exports the details, images and menu together. Each section in `src/sections/` reads the selected profile.

| File | What to edit |
| --- | --- |
| `details.js` | Café name and city, hero headline, section copy, navigation, opening hours, phone, featured dishes and page metadata |
| `images.js` | Logo, hero, about and gallery images, captions, alternative text and printed menu scans |
| `menu.js` | Menu categories, groups, dish names and prices |

To keep several cafés in the same project, copy the profile folder for each café. Place its photos under `public/assets/<cafe-name>/` and use URLs such as `/assets/<cafe-name>/terrace.jpg` in its image file. Select the profile by changing the single export in `src/cafes/active.js`. The browser title, favicon and hero stamp also use the active profile.

A dish can have one numeric price or an array of prices in the order shown in its group heading. Featured dishes reference menu names so their prices update with the menu. A category can omit its printed scan. Set `guests` to `null` when a café has no published guest rating.

## Run

Use `npm ci` once, then `npm run dev` for local preview. Run `npm run build` to generate the active café's site in `dist/`.

Each build contains one café. When hosting a separate client website, deploy its build to that client's own hosting project. The existing `.openai/hosting.json` identifies the Dhaaga site.
# Dhaga-Cafe
