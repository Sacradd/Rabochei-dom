# AI Change Log

This file stores chronological records of all changes made by AI assistants.

## 2026-04-08 13:51
- Agent: Cursor AI assistant
- Files: `.cursor/rules/ai-change-log.mdc`, `logs/ai-change-log.md`
- Changes: Added an always-on project rule that requires logging every AI change and created this log file.
- Reason: Enforce mandatory AI change tracking in the project.

## 2026-04-08 13:54
- Agent: Cursor AI assistant
- Files: `index.html`, `elektrostal.html`, `pavlovskiy-posad.html`, `orekhovo-zuevo.html`, `sitemap.xml`, `robots.txt`, `js/structured-data.json`, `logs/ai-change-log.md`
- Changes: Improved local SEO metadata and content for Noginsk area, added three city landing pages, updated sitemap/robots, and expanded structured data for nearby cities.
- Reason: Increase visibility for queries related to Noginsk and neighboring cities.

## 2026-04-08 14:18
- Agent: Cursor AI assistant
- Files: `index.html`, `js/structured-data.json`, `logs/ai-change-log.md`
- Changes: Added MAX contact link in footer and set structured data `sameAs` to only MAX profile URL.
- Reason: Keep only MAX as the project's social platform.

## 2026-04-08 14:26
- Agent: Cursor AI assistant
- Files: `index.html`, `js/structured-data.json`, `logs/ai-change-log.md`
- Changes: Removed wording about commission/employer and removed charitable organization wording from site texts and structured data.
- Reason: Align wording with actual service model and requested positioning.

## 2026-04-08 14:48
- Agent: Cursor AI assistant
- Files: `js/metrika.js`, `index.html`, `css/style.css`, `logs/ai-change-log.md`
- Changes: Fixed Yandex Metrika script syntax for external file loading and corrected MAX icon sizing/visibility in header and footer.
- Reason: Resolve production console error and icon display issues after deployment.

## 2026-04-29 13:52
- Agent: Cursor AI assistant
- Files: `robots.txt`, `.htaccess`, `logs/ai-change-log.md`
- Changes: Fixed sitemap domain in robots.txt and corrected anti-hotlink referer domain rule in .htaccess to the active domain.
- Reason: Remove technical indexing blockers for Yandex and align configuration with current site domain.

## 2026-04-29 14:26
- Agent: Cursor AI assistant
- Files: `.htaccess`, `logs/ai-change-log.md`
- Changes: Added 301 redirects to force a single canonical host and protocol (`https://rabochei-dom.ru`) from `http` and `www`.
- Reason: Ensure Yandex treats all URL variants as one site and speeds up mirror consolidation.

## 2026-04-29 14:34
- Agent: Cursor AI assistant
- Files: `.htaccess`, `logs/ai-change-log.md`
- Changes: Removed HTTPS-based redirect condition that caused self-redirect loops on HTTPS URLs behind nginx; kept canonical redirect from `www` to root domain.
- Reason: Fix redirect loop that blocks normal crawling and indexing.

## 2026-05-03 12:00
- Agent: Cursor AI assistant
- Files: `.gitignore`, `logs/ai-change-log.md`
- Changes: Added root `.gitignore` (IDE `.idea/`, typical OS junk) to keep the repo clean once Git is initialized.
- Reason: Prepare rabochei-dom.ru for Git-based version control and rollbacks.
