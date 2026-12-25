# my-site

A bare-bones personal site built with [11ty](https://www.11ty.dev/).

## Run it

```bash
npm install
npm start        # dev server at http://localhost:8080
npm run build    # outputs static files to _site/
```

## Edit it

Edit files in `src`, never in `_site`: `_site` is the built site, and every rebuild (including the one `npm start` runs whenever you save) erases changes made there. VS Code opens `_site` read-only to help with this (`.vscode/settings.json`).

- `src/_data/site.json`: your name, tagline, links, the description search results and link previews show, and `url` (fill in once the site has a domain, e.g. `"https://sweiss.dev"`, no trailing slash)
- `src/index.md`: the about-me page
- `src/_data/projects.json`: the project list
- `src/_data/education.json`, `experience.json`, `skills.json`: the three sections of the Experience page
- `src/_data/classes.json`: the Classes page (concurrent enrollment classes with `"relevant": true` show there; all of them are on `/classes/concurrent-enrollment/`)
- `src/css/style.css`: styles
- `src/_includes/base.njk`: shared layout (header, nav, footer)
- `src/teaching.md`: the Teaching page
- `src/writing/*.md`: posts for the Writing page
- `src/projects/*.md`: the individual project pages (linked through each project's `page` in `projects.json`)

## Project pages

- `{% todo "..." %}` marks text still to write. It shows as a yellow TODO while `npm start` is
  running; the published site leaves out the whole bullet or paragraph it's in.
- `{% unfinished %}half a sentence{% endunfinished %}` does the same for just those words.
- Missing photos are also left out of the published site, and so are headings with nothing under them.
- `{% photo "camera-pcb/board-front", "What it shows", "Optional caption" %}` shows a dashed
  placeholder until you add `src/images/camera-pcb/board-front.jpg` (or `.png`, `.webp`, ...),
  then shows the picture. The placeholder prints the exact file name it is looking for.
- On the Projects list, a project with a `page` gets a card showing the first one or two of
  its `images` (in `projects.json`) that exist. Projects without a page go under "More
  projects", where their `points` are shown, or in the folded list if they have `"archive": true`. The first two cards also appear on the About page.
- Wrap photos in `<div class="photo-grid">` (or `photo-grid three`) to put them side by side.

## Writing

- Each post is a Markdown file in `src/writing/`. The file name becomes its URL:
  `math-education.md` -> `/writing/math-education/`.
- Front matter: `title`, `date` (YYYY-MM-DD, the day you publish), `summary` (one
  sentence for the list), and `draft: true` while you're working on it.
- Drafts show up (with a Draft label) while `npm start` is running, but `npm run build`
  leaves them out, so they never reach the published site. Delete `draft: true` to publish.
- The Writing page isn't in the menu yet. When you have a couple of posts, add
  `<a href="/writing/">Writing</a>` to the nav in `src/_includes/base.njk`.

## Link previews, favicon, 404

- Each page's preview text is its `description` (or `summary`) front matter; project pages use their summary from `projects.json`; anything else uses `description` in `site.json`.
- The preview picture is a project's first photo, or `src/images/headshot.jpg` for every other page. Pictures and full links only appear once `url` in `site.json` is set.
- The homepage headshot goes in `src/images/headshot.jpg` (any shape; it's cropped to a circle).
- The tab icon is `src/favicon.svg`. The "Page not found" page is `src/404.md`; GitHub Pages, Netlify and Cloudflare Pages all use it automatically.

## Publishing

The site is live at https://5weiss.github.io, from the GitHub repo `5weiss/5weiss.github.io`. Every push to `main` rebuilds and republishes it (`.github/workflows/deploy.yml`, about a minute). To publish your changes:

    git add -A
    git commit -m "What you changed"
    git push

(or use the Source Control panel in VS Code). Drafts (`draft: true`) are never published. Check a deploy at https://github.com/5weiss/5weiss.github.io/actions. When you get a domain, put it in `url` in `src/_data/site.json` and add it under the repo's Settings → Pages.
