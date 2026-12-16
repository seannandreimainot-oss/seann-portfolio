# Seann Andrei Mainot — Portfolio

A responsive static portfolio for an AI Video Specialist, with light/dark mode, video categories, a Google Drive video player, creative process, tools, and contact links.

## Upload to GitHub

1. Extract the ZIP on your computer.
2. Create a public GitHub repository, or open your existing repository.
3. Choose **Add file → Upload files**. For an empty repository, use **uploading an existing file**.
4. Drag the extracted files and the `assets` folder into the upload area. Upload the contents, not the ZIP or its enclosing folder.
5. Commit the upload to your main branch.

Keep this structure at the repository root:

```text
index.html
404.html
robots.txt
sitemap.xml
styles.css
script.js
motion.css
motion.js
.nojekyll
README.md
assets/
  seann-camera-portrait.jpg
  tools-stack.webp
  google-flow-logo.webp
  previews/
  thumbs/
```

## Publish with GitHub Pages

Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select your main branch and **/(root)**, then **Save**. The Pages settings will show your website link after deployment completes.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

No installation or build command is required. All website asset paths are relative, so the portfolio also works under a repository URL path.

## Edit the portfolio

- `index.html`: name, introductory text, portrait reference, and contact details.
- `script.js`: videos in `projectEntries` (category, thumbnail slug, Google Drive file ID, title, length), categories, process content, and tools.
- `styles.css`: colors, layout, responsive sizing, and animation.
- `motion.css` / `motion.js`: click ripples and bursts, cursor follower, magnetic buttons, scroll reveals, tilt, theme wipe, and the sticky header. Delete both files (and their two tags in `index.html`) to turn the motion layer off.
- `assets/`: portrait and tool images; `assets/thumbs/` holds one WebP thumbnail per video and `assets/previews/` one silent 4-second MP4 of its opening hook (360×640), both named by its slug.

Each ad also has its own link, `#ad/<title-in-lowercase-with-dashes>` (for example `#ad/police-dog-secret`), which opens it straight away. The **Copy link** button in the video pop-up copies it.

Full videos play from Google Drive; only the short silent previews live in this repository. Each Drive file (or its folder) must be shared as **Anyone with the link can view**; the file ID is the part of its link between `/d/` and `/view`. The Drive player and Google Fonts require an internet connection.
