# egekaya.dev

Personal academic homepage of Ege Kaya. Live at [egekaya.dev](https://egekaya.dev).

One static HTML page, no build step. Everything Vercel serves is in `public/`:

- `index.html`: the whole page, including its CSS and the light/dark toggle
- `resume.pdf`: the CV
- `photo.webp`, `og.jpg` (link preview, a screenshot of the page header), icons, `robots.txt`, `sitemap.xml`

To preview locally: `python3 -m http.server -d public`, then open http://localhost:8000.
