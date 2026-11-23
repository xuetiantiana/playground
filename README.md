# playground

Static build of the event-kit application.

Website: https://xuetiantiana.github.io/playground/

## GitHub Pages

In Settings > Pages, select "Deploy from a branch", branch `main`, and
folder `/ (root)`, then save. The `.nojekyll` file disables Jekyll processing.

## Updating the site

In the source repository's `event-kit` directory, run:

```powershell
npm run build -- --base=/playground/
```

Copy the contents of `dist` into this repository's root, removing obsolete
generated files from `assets` and `vision` while preserving `.git`,
`.nojekyll`, and this README. Commit and push to `main`.

The application uses hash routes, so direct links such as
`https://xuetiantiana.github.io/playground/#/games` need no server rewrites.
AI features still require a separately configured backend.