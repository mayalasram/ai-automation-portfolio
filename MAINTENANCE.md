# Maintenance guide

The site is static HTML, one CSS file, and one JavaScript file. There is no build step. Edit the files below, commit, and preview with a local server from the repository root:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/` for English and `http://localhost:8080/fr/` for French.

GitHub Pages publishes the `main` branch at `https://mayalasram.github.io/ai-automation-portfolio/`. Merging into `main` is what updates the live site.

## Keep English and French together

Every public change needs the same fact in both languages. Section ids (`#services`, `#projects`, `#skills`, `#process`, `#about`, `#contact`) match, so the language switch can keep the reader on the same section.

| Change | English file | French file |
| --- | --- | --- |
| Homepage copy | `index.html` | `fr/index.html` |
| Invoice case study | `projects/invoice-automation/index.html` | `fr/projects/invoice-automation/index.html` |
| Lead case study | `projects/lead-qualification/index.html` | `fr/projects/lead-qualification/index.html` |
| Page title and description | `<title>` and `<meta name="description">` in that page | the same tags in the French page |
| New public URL | `sitemap.xml` | add the French URL and both `hreflang` links |

Do not publish a French sentence that claims something the English page does not, and the reverse.

## Common updates

**Add a project.** Follow `PROJECT_TEMPLATE.md`. Add a card in the `#projects` section of both homepages. Put screenshots in the English project folder and point the French page at those same files. Add both URLs to `sitemap.xml`.

**Add a certification.** Replace the “To be added: Make Academy badge name and verification link.” line in `#certifications` on both homepages with the official name and verification URL. Copy an `<li>` into `.cert-list` for each extra badge. Achievements and technical certifications stay in their own lists.

**Change a skill status.** In `#skills`, change the visible label and the class together:

- `status-prof` — Professional Experience / Expérience professionnelle
- `status-project` — Project Experience / Expérience pratique en projet
- `status-learning` — Currently Learning / En cours d'apprentissage
- `status-planned` — Planned Learning / Apprentissage prévu

Planned skills stay labeled as planned. Update `LEARNING_ROADMAP.md` when the status changes. That file is not linked from the site navigation.

**Add a technology.** Add an `<li>` in the right `<details>` block on both homepages, with a status class. If it should also appear in the tools strip, add it under `#tools` and say whether it is used in a published project or still in development.

**Update contact details.** The address is `lasram.maja@gmail.com` in both homepages, both case studies, and this guide. Do not add a phone number.

**Add a freelance profile.** Replace the “To be added: Upwork, LinkedIn, Malt, or ComeUp profile URL.” line in `#contact` on both homepages with a real link. One profile, one link.

**Add the n8n export.** Replace “To be added: tested n8n workflow export.” on both lead case studies with a link to the tested file. Until that file exists, do not add a download button.

**Add the Make blueprint.** Replace “To be added: Make blueprint file.” on both invoice case studies with a link to the exported blueprint in `projects/invoice-automation/`.

**Edit French or English wording.** Change that language’s HTML file. Then read the other language and update any fact that changed.

**Change the color palette.** Edit the variables at the top of `styles.css` (`--bg`, `--ink`, `--violet`, `--violet-deep`, and the related colors). Both languages use this file.

**Replace an image.** Keep the same filename when you can, or update every `src` that points at it, including the French pages and the Open Graph image tags. The waveform file is `waveform.png`.

## What not to add

No React, npm build, contact form without a backend, translation widget, or artistic services (Wwise, FMOD, Unreal, sound libraries). The audiovisual degree stays in Education only.

`script.js` only sets the footer year, runs the mobile menu, keeps the language hash, and reveals sections. The pages remain usable with JavaScript disabled.
