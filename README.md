# Harshani — React + Vite portfolio

## Run locally (Windows / VS Code)
1. Extract this ZIP to a new folder; keep your original as backup.
2. Open the extracted folder in VS Code (File > Open Folder).
3. Open Terminal > New Terminal. Run `npm install`, then `npm run dev`.
4. Open the local URL printed by Vite. Stop the server with Ctrl+C.
5. Before deploying, run `npm run build`; output is `dist/`.

## Update content (no layout edits needed)
Open `src/data/portfolio.js`. Edit values inside quotes, save. Vite refreshes automatically.
- Status: edit `profile.status`.
- Photo: replace `public/images/profile.png` with a high-resolution square PNG exported from Figma, or change `profile.photo` to another filename.
- Project cover: put PNG/JPG in `public/images/`; set `cover: 'images/your-cover.png'`.
- Case study: fill `sections: [{ heading: 'The challenge', text: 'Your text here', image: 'images/research.png' }]`. Add more objects separated by commas. Image optional.
- Prototype: set `prototypeUrl` to a public Figma prototype/share URL (check access in a private browser). For an independently built static prototype, put its complete production files in `public/prototypes/project-name/` and use `prototypeUrl: 'prototypes/project-name/index.html'` (ensure that prototype's asset paths work under this folder). Opens in a new tab.
- Business Analysis PDF: copy into `public/documents/`; set `pdf: 'documents/inventory-srs.pdf'`.
- Creative gallery: copy images into `public/images/`, then add objects to `gallery`, e.g. `{ id: 'poster-1', title: 'Poster design', image: 'images/poster.jpg', description: 'Visual exploration' }`.
- Add a project: duplicate an object in `projects`, use a unique id and category `ux` or `business`. Optional metric and metricLabel can be added once validated.

This is a static portfolio, not an online CMS or upload dashboard. Changes are made locally, then rebuilt/redeployed. No backend is required. Tabs update the query string and preserve the current scroll position; browser Back/Forward restores the tab. Project details open in a native accessible dialog; links launch PDFs/prototypes in separate tabs. No external UI library required.

## Design notes
The gradient is CSS in `src/App.css` (`.top-wash`). The photo is temporarily cropped from the supplied screenshot; replace with the original. Project mockups are original CSS placeholders, not the watermarked stock image. No unverified metric is published. About and Experience use the supplied CV; confirm links and ongoing employment before publishing. The CV itself is not published, to avoid exposing referee contact details. Contact uses email rather than an unconnected contact form.
