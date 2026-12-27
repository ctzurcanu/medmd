# Development

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), from a trimmed copy of [referenced](https://github.com/ctzurcanu/referenced).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/, stops at any mistake in the content
```

| What | Where |
| --- | --- |
| Diagrams, one `.md` file each | `src/content/surfaces/` |
| Organisations followed | `src/data/authorities.json` |
| Documents found and taken in | `src/data/documents.json` |
| Licences, one file each | `licenses/` |
| Checks, and the medical index | `src/lib/library.ts` |
| How to add a diagram | `src/content/docs/guide.md` |

Pushing to `main` on GitHub publishes the site, once Settings → Pages → Source is set to "GitHub Actions".

The code is under GPL-3.0 (`LICENSE`). Each page of content names its own licence.
