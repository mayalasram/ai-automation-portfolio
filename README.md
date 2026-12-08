# Maja Lasram — AI Automation Portfolio

Bilingual static site for an AI Automation & Workflow Specialist. English is the default. French is in `fr/`.

Live site (production, `main` branch): https://mayalasram.github.io/ai-automation-portfolio/

This repository is separate from the artistic site at https://mayalasram.github.io/.

## Stack

HTML, CSS, and one small script. No build step, no framework, and no backend.

## Structure

- `index.html` — English homepage
- `fr/index.html` — French homepage
- `projects/invoice-automation/` — completed Make prototype, README, and screenshots
- `fr/projects/invoice-automation/` — French case study (screenshots stay in the English folder)
- `projects/lead-qualification/` — n8n demo in development
- `fr/projects/lead-qualification/` — French case study
- `projects/invoice-tracking/` — redirect to the completed invoice prototype
- `demos/` — notes and placeholders, not offered as working downloads
- `styles.css`, `script.js`, `waveform.png` — shared by both languages
- `sitemap.xml`, `robots.txt`
- `MAINTENANCE.md` — what to edit for common updates
- `PROJECT_TEMPLATE.md` — case study outline
- `LEARNING_ROADMAP.md` — study plan, not linked in the site navigation

## Preview

From the repository root:

```bash
python3 -m http.server 8080
```

English: http://localhost:8080/

French: http://localhost:8080/fr/

GitHub Pages serves the `main` branch. A development branch is not the live site until it is merged.

## Honesty

The invoice workflow is a completed prototype. Structured sheet fields in that prototype are simulated with Make Tools (`SIMULATED_EXTRACTION`). iLovePDF extracts text; the prototype does not demonstrate AI extraction of invoice fields. Automatic file moves and client savings are not claimed.

The lead qualification page is a demo in development. Its diagram is a proposal. The placeholder JSON is not a downloadable workflow.

No invented clients, certifications, or metrics. Make Academy badges are added only when the name and a verification link exist.
