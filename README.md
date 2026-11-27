# Kedi Hickman — Portfolio (`kedihickman.com`)

Self-contained plain **HTML / CSS / JS** recreation of `kedihickman.com`, completely independent of Readymag. All images, GIFs, and Readymag-hosted videos have been exported and bundled locally under `assets/` so nothing breaks once your Readymag subscription is canceled.

## Folder Structure

```text
kedihickman-portfolio/
├── index.html                  # Home (/)
├── about/index.html            # About (/about/)
├── miracle/index.html          # Run Back The Miracle (/miracle/)
├── dear-world/index.html       # Dear World (/dear-world/)
├── knicks/index.html           # Knicks Championship (/knicks/)
├── potato/index.html           # Hasbro (spec) (/potato/)
├── cookie/index.html           # Subway (spec) (/cookie/)
├── timex/index.html            # Timex (spec) (/timex/)
├── 11/index.html               # Legacy redirect (/11 -> /dear-world/)
├── 12/index.html               # Legacy redirect (/12 -> /knicks/)
├── _redirects                  # Native 301 redirects for Cloudflare Pages / Netlify
├── vercel.json                 # Native 301 redirects for Vercel
├── css/style.css               # Proportional 1024px desktop / 320px mobile stylesheet
├── js/site.js                  # Single-source sidebar navigation & video player controls
└── assets/                     # Local cropped Retina images, GIFs, and MP4 videos
```

## How to Add or Reorder a Project Later

1. Duplicate one of the project folders (e.g., copy `knicks/` to `new-campaign/`) and drop your images/videos into `assets/images/new-campaign/`.
2. Edit the title, blurb, and `<main>` media inside `new-campaign/index.html`.
3. Add `{ title: "New Campaign", slug: "new-campaign" }` to the `PROJECTS` array at the top of `js/site.js` — every page's sidebar navigation updates automatically from that single list.

## Free Hosting & Pointing `kedihickman.com` Off Readymag

Because there is no build step, you can host this folder for **$0/month** on any static host:

- **Cloudflare Pages** or **Netlify**: Drag-and-drop this folder (or connect a GitHub repo) with **Build command: *(empty)*** and **Publish directory: `.`**.
- **GitHub Pages**: Push to a repository -> *Settings -> Pages -> Deploy from branch (`main` / root)*.
- **Vercel**: Import repository with Framework Preset set to **Other**.

Once deployed, add `kedihickman.com` as a custom domain in your new host's dashboard and update your domain registrar's `A` / `CNAME` DNS records from Readymag's IPs to your new host. Only cancel/unpublish Readymag after DNS finishes propagating (~15–60 minutes).
