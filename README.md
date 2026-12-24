# Portfolio

My portfolio site: https://rajesh-code-hub.github.io

Plain HTML, CSS and JavaScript, with no framework and no packages to install. Hosted on GitHub Pages.

## Change something

1. Edit the text in `src/data.mjs`. All apps, jobs, certificates and answers are there.
2. Run `node src/build.mjs`. It writes `index.html` and one page per app in `apps/`.
3. Commit and push.

Don't edit `index.html` or the files in `apps/` by hand, because the next build replaces them.

To add an image, save it as WebP in `assets/shots/` and add its width and height to `sizes.json`.

## Files

```
src/data.mjs      All the content
src/build.mjs     Page templates
assets/site.css   Design
assets/site.js    Animations, showcase, filter demo and the "Ask about my work" box
```

The typeface is [Geologica](https://github.com/googlefonts/geologica) (SIL Open Font License 1.1).
