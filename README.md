# John Nwaiwu — Professional Portfolio

A responsive, accessible, no-build static portfolio for GitHub Pages. It uses plain HTML, CSS and JavaScript, with no runtime framework or third-party component dependencies.

## Publish on GitHub Pages

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The workflow at `.github/workflows/pages.yml` publishes the site on pushes to `main`. Check the **Actions** tab for deployment status.
4. The project-site URL will be `https://jayexploits.github.io/john-nwaiwu-portfolio/` after the first successful deployment.

## Update the portfolio

Edit `assets/content.js` using GitHub's web editor (open the file and choose the pencil icon), then commit the change to `main`. The site automatically rebuilds and publishes. The file has templates and examples in comments; project cards, category filters, initiative cards, milestones and insight cards are generated from its arrays. The skills list is already populated from the supplied brief.

This is a static site: GitHub Pages does not provide a built-in private admin panel, upload form, or SharePoint Lists integration. Images and documents need to be added to the repository and linked from the content data. For genuinely form-based no-code editing or private/internal content, use an approved organization CMS or SharePoint site instead.

## Before publishing details

This repository and its Pages site are public. Add only information approved for public release. Do not publish customer or colleague data, internal Lloyds Banking Group material, restricted dashboards, confidential screenshots, or unverified achievements and metrics. The site intentionally uses placeholders where personal details or evidence have not been supplied.

## Local preview

Open `index.html` in a browser. The site has no build or install step. For editing content, use the GitHub web editor or any local text editor.
