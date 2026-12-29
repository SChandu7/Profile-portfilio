# Portfolio of S Chandra Sekhar

Live site: https://profile.chandus7.in

Built with [Astro](https://astro.build). The result is one small HTML page, so it opens quickly.

## Change the text, projects, certificates or achievements

1. Open `src/data/content.js`. All the text of the site is in this one file.
2. Copy a line, paste it below and change the words. The order in the file is the order on the site.
3. Put pictures in `public/img` and write their name as `/img/name.webp`.
4. To change the CV, replace `public/resume.pdf`.

## See it on your computer

Run these in this `source` folder. You need Node.js 22.12 or newer.

```
npm install
npm run dev
```

## Put it online

```
npm run deploy
git add -A
git commit -m "Update portfolio"
git push
```

`npm run deploy` builds the site and copies it to the main folder of this repository, which GitHub Pages shows.
Do not edit `index.html` in the main folder, because the next deploy replaces it.

The old Flutter version is kept in the branch `flutter-version`.
