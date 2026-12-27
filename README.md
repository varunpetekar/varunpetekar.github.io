# Varun Petekar, Data Engineer

My portfolio, built as a working dashboard. Live at **https://varunpetekar.github.io/**.

I build BigQuery data platforms, ETL pipelines and Power BI reporting for US clients. My resume is also available as a [PDF](https://varunpetekar.github.io/Varun_Petekar.pdf).

## What's on it

- **Overview:** an interactive map of the systems I've connected, key figures, what I can do for each role and measured before-and-after results
- **Projects:** filter by tool and see how data moves through each one
- **Career:** a timeline of work, study and certifications
- **Skills:** tools counted by the projects that use them
- **Cost lab:** a model of how partitioning changes a BigQuery bill
- **SQL console:** SQLite running in the browser, with my resume as the database

Press Ctrl + K to search projects and tools. Every tab has its own link, such as `#projects/migration`, and there is a light and a dark theme.

## How it works

Plain HTML, CSS and JavaScript, with no framework and no build step. The charts are hand-written SVG and HTML. Hosted on GitHub Pages from `master`.

| File | Purpose |
| --- | --- |
| `data.js` | Projects, roles, skills and certifications. Edit this to update the charts and SQL tables |
| `logos.js` | Brand logos for the system map, from Simple Icons (CC0) |
| `index.html` | Page structure, intro text, headline figures and contact details |
| `app.js` | Charts, tabs, cost model and SQL console |
| `styles.css` | Both themes and the mobile layout |
| `icon.png` | The VP logo for phone home screens (the tab icon is inside `index.html`) |
| `vendor/sql-asm.js` | [sql.js](https://github.com/sql-js/sql.js) 1.13.0 (MIT), loaded only when the console opens |
| `vendor/geist*.woff2` | [Geist](https://github.com/vercel/geist-font) fonts (OFL 1.1), hosted here so the page never waits for another server |

To run it locally, open `index.html` in a browser.

## Contact

[LinkedIn](https://www.linkedin.com/in/varun-petekar/) · [Email](mailto:varunpetekar28@gmail.com) · [GitHub](https://github.com/varunpetekar)

After changing `styles.css`, a script or the resume PDF, change its `?v=` number in `index.html`, so phones do not keep using the old file.
