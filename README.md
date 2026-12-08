# Zack Wilson’s portfolio

A static HTML, CSS, and JavaScript website. Originally used for art practice,
project ideas, and lightweight prototyping; the homepage now presents product
design work.

## Structure

- `index.html`, `about.html`, `resume.html`: current portfolio pages.
- `projects-all.html`: published index of older projects.
- `projects.html`: existing redirect to `projects-all.html`, with its older
  content retained.
- `isitchristmas.html`: retained redirect to `experiments/christmas/index.html`.
- `assets/css/`, `assets/js/`, `assets/fonts/`: current site styles, scripts,
  and fonts.
- `assets/images/profile/`: profile photography.
- `assets/images/projects/<project>/`: current project thumbnails and images.
- `assets/downloads/`: downloads linked from the site.
- `projects/`: older published galleries, media, and their shared dependencies.
  Existing gallery URLs remain in place.
- `experiments/`: standalone demos, art experiments, and their media.
- `archive/alternate-portfolio/`: the previous portfolio/blog formerly in
  `about/`, including its own styles, scripts, source files, and media.
- `archive/reference-media/`: media with no local references at the time of
  reorganization, retained for review or future use.

Only `projects.html` and `isitchristmas.html` retain redirects. Other moved
pages are accessed directly at their new locations; their old URLs are no
longer maintained. The Christmas redirect preserves query strings and fragment
links. Moved media and stylesheets are linked directly at their new paths.

There is no build step or CMS configuration. To preview locally, serve this
folder with a static web server, for example `python3 -m http.server 8000`.

Original content and assets are retained at their reorganized locations;
unneeded compatibility redirects have been removed. Existing missing references
in older galleries and archived templates remain separate cleanup work. The
latest local reference check found no new broken references from the moves or
redirect removals.
