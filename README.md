# mahin00r.github.io

Personal website of Mahinoor Rahman, live at **https://mahin00r.github.io**.

A single static page: plain HTML and CSS plus one small script, with no build step.

## Editing

- `index.html` holds all the content. Each section (About, Volunteering, Projects, Research, Education, Skills, Contact) starts with a comment such as `<!-- Projects -->`.
- `js/main.js` adds the optional polish: scroll animations, metric counters, the research "Read more" toggles, the active nav link, and the copy-email buttons with their "Email copied" notification. To change the address, edit the `data-copy-email` attributes in `index.html`.
- `css/style.css` holds the design. Colors and sizes are variables at the top; change `--accent` to re-theme the site.
- The photo is `images/mahinoor-rahman.jpg`, a 480×480 square crop shown in a circle. Replace that file with another square photo to change it; it is also used as the browser-tab icon and the link-preview image.

## Local preview

Open `index.html` in a browser, or run a small server:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Publishing

```bash
git add .
git commit -m "Update site"
git push
```

GitHub Pages redeploys from `main` within a minute or two.
