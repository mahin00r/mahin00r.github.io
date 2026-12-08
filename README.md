# mahin00r.github.io

Personal website of Mahinoor Rahman, live at **https://mahin00r.github.io**.

A single static page: plain HTML and CSS, no JavaScript and no build step.

## Editing

- `index.html` holds all the content. Each section (About, Experience, Projects, Research, Education, Skills, Contact) starts with a comment such as `<!-- Projects -->`.
- `css/style.css` holds the design. Colors and sizes are variables at the top; change `--accent` to re-theme the site.
- The photo is your GitHub avatar, so changing your GitHub profile picture updates the site too. To use a different photo, add the image to the repo and point the `avatar` image's `src` at it.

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
