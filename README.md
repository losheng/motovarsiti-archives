# MotoVarsiti

A restored copy of **motovarsiti.org**, the website of MotoVarsiti, a Singapore motorcycle club (c. 1998–2003).
The pages were rebuilt from Internet Archive (Wayback Machine) captures of motovarsiti.org and of its
mirror, mv.dhs.org, and turned into a plain static site that GitHub Pages can host.

## What's here

| Section | Path |
|---|---|
| Home page | `index.html` |
| About us | `aboutUs.htm` |
| Trip reports | `tripReports.htm`, `reports/` |
| Bike reviews | `reviews/` |
| Photo gallery | `photos/` |
| Links | `links.htm` |
| Mailing list archive (2000–2003) | `pipermail/motovarsiti/` |

## How it was restored

* Every capture of every URL on both hosts was downloaded. When a URL had several versions, the most
  recent one was used.
* The original pages depended on Netscape-4-era JavaScript: DynLayer, List and MenuList widgets, browser
  sniffing, framesets, query-string redirect pages, and pop-up windows. All of it was removed. The few
  interactive touches that mattered were rewritten in `assets/mv.js` and `assets/mv.css`: the home-page
  hover captions, the slide-out signpost menu, the link-category tabs, and the bike-review menu.
  The page layouts and images are otherwise unchanged.
* Links that pointed at the old domains or at the query-string wrapper pages now point straight at the
  pages, using relative paths.
* Most mailing-list messages were never crawled. They were regenerated, Mailman-style, from the list's
  raw mbox archive, which the crawler did capture. These pages are marked "Regenerated from the list's mbox
  archive". Image attachments found in the mbox are linked from their messages.
* Email addresses in the mailing-list archive are written as `user at domain`, and their `mailto:` links
  were removed, to keep them away from address harvesters.

## Known gaps

Some images and a few pages were never captured by the Wayback Machine, so they can't be restored.
Missing images show a grey box labelled "image not archived". Links to pages that were never captured
go to `404.html`.

## Hosting on GitHub Pages

1. Create a repository and push the contents of this folder to it.
2. In the repository, open **Settings → Pages** and set **Source** to *Deploy from a branch*, using
   branch `main`, folder `/ (root)`.

`.nojekyll` is included, so Jekyll leaves the files alone.
