# mahin00r.github.io — Personal Portfolio

My portfolio website, live at **https://mahin00r.github.io**.

A fast, no-build static site: plain HTML, CSS and JavaScript. All live data
(projects, stats, language chart, contribution graph) comes straight from the
GitHub API, so the site keeps itself up to date.

## Features

- Animated particle-network hero with typing effect
- Dark / light theme toggle (remembered per visitor)
- Scroll-reveal animations and animated stat counters
- Projects grid auto-fetched from GitHub (featured repos pinned first)
- Language distribution doughnut chart (Chart.js)
- Contribution graph + contribution snake visualizations
- Fully responsive, mobile menu included

## How to customize

**Edit `js/config.js` — that's it.** Everything content-related lives there:

| What | Where in `config.js` |
|------|----------------------|
| Name and typing lines | `name`, `typingLines` |
| About paragraphs | `aboutParagraphs` (HTML allowed) |
| Social links (add LinkedIn/email) | `socials` — uncomment the ready-made lines |
| Skill icons | `skills` — icon names from [skillicons.dev](https://skillicons.dev) |
| Featured projects | `featuredRepos` — repo names, shown first with a badge |
| Number of project cards | `maxProjects` |
| Hide forked repos | `hideForks` |
| Contact text | `contactLead` |

Design tweaks (colors, fonts, spacing) live at the top of `css/style.css` —
change `--accent-1` / `--accent-2` to re-theme the whole site.

## Local preview

Just open `index.html` in a browser, or run a tiny server:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Publishing changes

```bash
git add .
git commit -m "update site"
git push
```

GitHub Pages redeploys automatically within a minute.

## Structure

```
index.html        page structure (sections)
css/style.css     design, themes, animations
js/config.js      YOUR CONTENT — edit this
js/main.js        engine: particles, typing, charts, GitHub API
```
