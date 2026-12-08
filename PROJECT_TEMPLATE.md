# Project case study template

Copy this structure for a new portfolio project. Do not publish a page until there is a working prototype or meaningful documentation. Do not invent metrics, client names, or screenshots.

Create both language versions and point them at each other:

- English: `projects/<slug>/index.html`
- French: `fr/projects/<slug>/index.html`
- Shared screenshots stay in `projects/<slug>/screenshots/`
- Shared styles and script: `styles.css`, `script.js`

From `projects/<slug>/index.html`, assets are `../../styles.css` and `../../script.js`.
From `fr/projects/<slug>/index.html`, assets are `../../../styles.css` and `../../../script.js`, and screenshots are `../../../projects/<slug>/screenshots/`.

## Page outline

1. Project overview
2. Project status — completed prototype, or demo in development
3. Business problem
4. Proposed solution
5. Workflow architecture
6. Technologies
7. Implementation
8. Test scenarios
9. Results — measured, expected, or withheld. Never invented.
10. Screenshots — original language is fine; translate the captions
11. Limitations — keep technical disclosures
12. Future improvements
13. GitHub repository or documentation
14. Contact CTA

Keep workflow status values exactly as tested, for example `PROCESSED`, `DUPLICATE`, `REVIEW_REQUIRED`, and `SIMULATED_EXTRACTION`.

## HTML skeleton

Use the existing classes. Replace the comments.

```html
<section class="case-hero case-wrap" id="overview">
  <p class="eyebrow">Case study</p>
  <p id="status"><span class="demo-status">Completed prototype</span></p>
  <h1>Project title</h1>
  <p class="lede">One paragraph on what was built and what was tested.</p>
  <ul class="tech-labels">
    <li>Tool</li>
  </ul>
</section>

<section class="case-wrap case-part" id="problem">
  <h2>Business problem</h2>
  <p><!-- the operational problem --></p>
</section>

<section class="case-wrap case-part" id="solution">
  <h2>Proposed solution</h2>
  <p><!-- what the workflow does, without claiming untested behavior --></p>
</section>

<section class="case-wrap case-part" id="architecture">
  <h2>Workflow architecture</h2>
  <p><!-- steps or a diagram. Mark a design as proposed if it is not built. --></p>
</section>

<section class="case-wrap case-part" id="technologies">
  <h2>Technologies</h2>
  <ul><li>Tool — role</li></ul>
</section>

<section class="case-wrap case-part" id="implementation">
  <h2>Implementation</h2>
  <p><!-- what was actually configured --></p>
</section>

<section class="case-wrap case-part" id="tests">
  <h2>Test scenarios</h2>
  <p><!-- inputs, expected status, result --></p>
</section>

<section class="case-wrap case-part" id="results">
  <h2>Results</h2>
  <p><!-- measured evidence only --></p>
</section>

<section class="case-wrap case-part" id="screenshots">
  <h2>Screenshots</h2>
  <figure class="shot-card">
    <img src="screenshots/01-example.png" alt="Describe the screen">
    <figcaption>01 — Caption</figcaption>
  </figure>
</section>

<section class="case-wrap case-part" id="limitations">
  <h2>Limitations</h2>
  <p class="note-callout"><!-- required disclosures --></p>
</section>

<section class="case-wrap case-part" id="improvements">
  <h2>Future improvements</h2>
  <ul><li><!-- next step that is not yet done --></li></ul>
</section>

<section class="case-wrap case-part" id="repository">
  <h2>GitHub repository</h2>
  <p><a href="README.md">README</a></p>
</section>

<section class="case-wrap case-part" id="contact">
  <h2>Discuss a similar workflow</h2>
  <a class="btn btn-primary" href="mailto:lasram.maja@gmail.com">Discuss a Project</a>
</section>
```

After adding a page, add both URLs to `sitemap.xml` with reciprocal `hreflang` links, and add a project card on `index.html` and `fr/index.html`.

## Future projects

Do not create public pages for these until a prototype or real documentation exists:

- 03 — AI Customer Support Ticket Automation
- 04 — Business Knowledge Assistant / RAG
- 05 — CRM & Marketing Automation
- 06 — Business Reporting & Data Automation
- 07 — Professional Website with Automated Lead Intake

Suggested categories for new work: Business Automation, Customer Operations, AI Integration, CRM & Marketing Automation, Data & Reporting, Web Development.
