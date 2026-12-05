# Font sources

Self-hosted, hinted font files. They are loaded through Astro's local font
provider (see `astro.config.mjs`), so the site makes no request to Google or
IBM at page load. All three families are under the SIL Open Font License 1.1
(`OFL-IBM-Plex.txt`, `OFL-Newsreader.txt`). The files are unmodified; only the
file names were changed.

Downloaded 2026-12-04.

## IBM Plex Sans (variable, roman, Latin-1 subset)

- File: `ibm-plex-sans-var-roman-latin1.woff2` (68,044 bytes)
- Source: npm package `@ibm/plex-sans-variable` 1.0.0, IBM's official Plex
  release, file `fonts/split/woff2/IBM Plex Sans Var-Roman-Latin1.woff2`
- Font version: 3.000. Axes: wght 100 to 700, wdth 85 to 100. TrueType hinted.
- SHA-256: `c9b893129ff599a5ac0e396344631ba5814bec464b5616b985bdc294c82b44e9`

## IBM Plex Mono (Regular and Medium, Latin-1 subset)

- Files: `ibm-plex-mono-regular-latin1.woff2` (17,544 bytes),
  `ibm-plex-mono-medium-latin1.woff2` (17,868 bytes)
- Source: npm package `@ibm/plex-mono` 2.5.0, IBM's official Plex release,
  files `fonts/split/woff2/IBMPlexMono-Regular-Latin1.woff2` and
  `IBMPlexMono-Medium-Latin1.woff2`
- Font version: 2.005. TrueType hinted.
- SHA-256 Regular: `e8993d946649b9d01abb1ed06d574b19d8ea3e66b5c3948602db335c44c18e56`
- SHA-256 Medium: `41201b658a328b9d00368215c2f1102770f80b15952ab82631e4006255e6365d`

The IBM files were taken from the package tarballs with `npm pack`, which runs
no install scripts. Do not add the `@ibm/plex-*` packages as dependencies:
their `postinstall` runs IBM's telemetry script, which sends data to
`www-api.ibm.com` on every install, Vercel builds included.

## Newsreader (variable, Latin subset)

- File: `newsreader-opsz-wght-latin.woff2` (98,528 bytes)
- Source: the file Google Fonts serves to Chrome on Windows (API version v26),
  requested by the css2 URL in `design-reference/Main.html`:
  `https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap`
- Font version: 1.003. Axes: wght 400 to 500, opsz 6 to 72. Has the `prep`
  table Google adds for Windows rendering, which the build Astro's Google
  provider downloads does not.
- SHA-256: `d6d25f001c39a9d8aaa372512498703b16f24bc452a44bddae20b577d8935025`
- License text: `ofl/newsreader/OFL.txt` in the google/fonts GitHub repository.

## Arrows

The Latin-1 subsets have no arrow glyphs (U+2190 to U+2193), so a typed arrow
would render in the fallback font. Arrows are drawn by
`src/components/Arrow.astro` instead, as inline SVG. Its right, left and down
outlines are copied from IBM Plex Sans Regular (`IBMPlexSans-Regular-Pi.woff2`
in npm package `@ibm/plex-sans` 2.0.0, font version 3.006, same OFL license),
so they match the text. `npm run check:arrows`, which runs before every build,
fails if a typed arrow appears anywhere in `src/` outside Arrow.astro.
