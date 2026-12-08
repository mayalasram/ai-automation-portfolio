# Learning roadmap

Internal study plan for the automation portfolio. This file is public because the repository is public. It is not linked from the website navigation. It does not list private client data, addresses, or credentials.

Statuses match the website:

- Professional Experience
- Project Experience
- Currently Learning
- Planned Learning

A checked box means that item is done. An empty box means it is still ahead.

Make Academy badges are not listed on the website until each badge has an exact name and a verification link.

## Future portfolio projects

Add a public page only when a prototype or real documentation exists. See `PROJECT_TEMPLATE.md`.

- [ ] 03 — AI Customer Support Ticket Automation
- [ ] 04 — Business Knowledge Assistant / RAG
- [ ] 05 — CRM & Marketing Automation
- [ ] 06 — Business Reporting & Data Automation
- [ ] 07 — Professional Website with Automated Lead Intake

## Priority 1 — Freelance foundations

### Make

- Status: Project Experience. Invoice prototype tested with PROCESSED, DUPLICATE, and REVIEW_REQUIRED.
- Objective: Build scenarios a client team can run and document without overstating what was tested.
- Exercise: Export the invoice scenario blueprint and add one new tested behavior, such as a reviewed file move.
- Portfolio: Invoice Automation.
- Validation: Blueprint file in the project folder, and a test note that matches the new behavior.
- [x] Completed invoice prototype with disclosed simulated fields
- [ ] Exported Make blueprint
- [ ] Tested file move or review notification

### n8n

- Status: Currently Learning. Lead qualification is a proposed design, not a finished workflow.
- Objective: Ship one small, tested n8n workflow with an exportable JSON file.
- Exercise: Build the lead intake path through a sheet draft and one alert, using fictional data.
- Portfolio: AI Lead Qualification & CRM.
- Validation: Workflow JSON committed, one successful run, and the case study updated from “proposed” to tested where evidence exists.
- [ ] Working n8n workflow
- [ ] Export committed in place of `workflow.placeholder.json`
- [ ] Case study no longer describes the architecture as only proposed

### REST APIs

- Status: Planned Learning. HTTP and JSON fundamentals are in use; full REST client work is not.
- Objective: Call a documented REST API, read JSON, and handle an error response.
- Exercise: A small script or n8n HTTP node that reads a public API and writes selected fields to a sheet.
- Portfolio: Lead qualification, or a later integration note.
- Validation: A saved request, a sample response, and a note on what happens when the API fails.
- [ ] One successful read request
- [ ] One handled error

### HTTP

- Status: Project Experience for fundamentals. Deeper client behavior is still to study.
- Objective: Explain methods, status codes, and headers well enough to debug a failed automation step.
- Exercise: Compare a 200, a 401, and a 429 from a test request and write what each implies.
- Portfolio: Any API-backed workflow.
- Validation: Short note in the project README.
- [x] Fundamentals used while reading automation modules
- [ ] Status-code debugging note

### JSON

- Status: Project Experience for fundamentals.
- Objective: Read and write nested JSON without breaking types.
- Exercise: Map a fictional lead payload to a flat sheet row.
- Portfolio: Lead qualification example payload.
- Validation: Input JSON and output row documented.
- [x] Example payload on the lead case study
- [ ] Mapping implemented in a workflow

### Webhooks

- Status: Currently Learning.
- Objective: Receive a test webhook and continue the workflow only when required fields exist.
- Exercise: Send a fictional form payload to an n8n webhook and reject an empty message.
- Portfolio: Lead qualification.
- Validation: One accepted payload and one rejected payload recorded.
- [ ] Webhook receives a test payload
- [ ] Empty payload is rejected

### Python

- Status: Planned Learning.
- Objective: Write a small script that reads a file, checks a condition, and prints a clear result.
- Exercise: A script that flags duplicate invoice numbers in a sample CSV.
- Portfolio: A later note attached to invoice automation, only after it runs.
- Validation: Script in the repo and a sample run.
- [ ] Script runs on sample data

### LLM API integration

- Status: Planned Learning. Assistant chats are not API integrations.
- Objective: Call one model API with a structured output and a human review step.
- Exercise: Send a fictional inquiry and require JSON fields for summary, intent, and open questions.
- Portfolio: Lead qualification, once the call is real.
- Validation: Saved request without the API key, sample output, and a statement of what is still reviewed by a person.
- [ ] One structured API response on fictional data
- [ ] Key kept out of the repository

### Git and GitHub

- Status: Project Experience for publishing this portfolio. Deeper Git is Currently Learning.
- Objective: Branch, commit, and open a pull request without committing secrets.
- Exercise: Add a project update on a branch and review the diff before merging.
- Portfolio: This repository.
- Validation: A branch with a clear commit and no credentials in the diff.
- [x] Portfolio published from GitHub
- [ ] Comfortable branch and pull-request workflow without assistance

### Testing and error handling

- Status: Project Experience for the three invoice scenarios. Broader error handling is Planned Learning.
- Objective: Record expected versus actual results, including one failure path.
- Exercise: Add a failing case to a workflow and show the alert or review status.
- Portfolio: Invoice automation and, later, lead qualification.
- Validation: A results table with pass or fail, and no invented percentages.
- [x] Three invoice scenarios documented
- [ ] Failure path with an alert

## Priority 2 — Commercial specializations

### CRM automation

- Status: Planned Learning. Professional CRM use (including Zendesk and SAP) is separate from building CRM automations.
- Objective: Update one CRM or sheet record from an inbound event.
- Exercise: Write a fictional lead into a sheet that stands in for the CRM.
- Portfolio: Project 05, or the lead demo.
- Validation: Before and after record shown with fictional data.
- [ ] One record created from a workflow

### HubSpot

- Status: Planned Learning.
- Objective: Know which HubSpot objects a small automation would touch.
- Exercise: Map a fictional contact and note to HubSpot properties on paper, then in a test portal if one exists.
- Portfolio: Project 05.
- Validation: Property list and a test record, or an explicit note that no portal was available.
- [ ] Property map
- [ ] Test record or a written limit

### Customer support automation

- Status: Planned Learning. Customer support itself is Professional Experience.
- Objective: Classify a fictional ticket and route it to a queue.
- Exercise: Three sample tickets: billing, technical, and incomplete.
- Portfolio: Project 03.
- Validation: Each ticket ends with a documented queue and a review flag when the class is uncertain.
- [ ] Three sample routes

### SQL

- Status: Academic foundation (computer science baccalaureate). Not professional data-engineering experience. Advanced SQL is Planned Learning.
- Objective: Write a SELECT with a filter and a join on sample tables.
- Exercise: Query a tiny invoices table for duplicates.
- Portfolio: Project 06.
- Validation: Query and result saved.
- [ ] Filter query
- [ ] Join query

### PostgreSQL

- Status: Planned Learning.
- Objective: Create a table and insert rows from a workflow or script.
- Exercise: Invoice status table with the three known statuses.
- Portfolio: Project 06.
- Validation: Schema and a screenshot or SQL file.
- [ ] Table created
- [ ] Rows inserted

### Supabase

- Status: Planned Learning.
- Objective: Use a hosted Postgres table with a key kept outside the website.
- Exercise: Insert one fictional row and read it back.
- Portfolio: Project 06 or 07.
- Validation: Steps documented without the secret.
- [ ] Read and insert on fictional data

### JavaScript

- Status: Project Experience for small website scripts. Application development is Planned Learning.
- Objective: Write a small function with a testable input and output.
- Exercise: Validate a fictional email and required message before a lead is accepted.
- Portfolio: Project 07, or a note next to the portfolio script.
- Validation: Function plus two example inputs.
- [x] Menu and language behavior in `script.js`
- [ ] Separate validation function

### RAG

- Status: Planned Learning.
- Objective: Answer a question from a small set of notes, and show the source note.
- Exercise: Five fictional policy snippets and three questions.
- Portfolio: Project 04.
- Validation: Each answer cites a snippet. Questions outside the notes are refused or marked unknown.
- [ ] Source-cited answers on fictional notes

### AI chatbots

- Status: Planned Learning. Using ChatGPT, Claude, Grok, or Ollama as an assistant is not a deployed chatbot.
- Objective: A narrow assistant with a defined job and a handoff to a person.
- Exercise: A support draft bot that never sends the reply itself.
- Portfolio: Project 03 or 04.
- Validation: Transcript showing a draft and a human decision.
- [ ] Draft-only prototype

### WordPress

- Status: Planned Learning.
- Objective: Publish a simple page and explain how a form could notify an automation.
- Exercise: Local or hosted test page with a form that sends a test payload.
- Portfolio: A later web project, not this static portfolio.
- Validation: Page URL or local notes, plus the form payload.
- [ ] Test page
- [ ] Form payload documented

## Priority 3 — Advanced development

### FastAPI

- Status: Planned Learning.
- Objective: One endpoint that accepts JSON and returns a validation result.
- Exercise: POST a fictional invoice summary and return PROCESSED or REVIEW_REQUIRED.
- Portfolio: A small companion note, only after it runs.
- Validation: Request and response saved. No key in the repo.
- [ ] Endpoint runs locally

### Docker

- Status: Planned Learning.
- Objective: Run one tool in a container and stop it.
- Exercise: Start a local n8n or database container and record the command.
- Portfolio: Notes only, unless a demo depends on it.
- Validation: Command and a screenshot or log line.
- [ ] Container starts and stops

### MCP

- Status: Planned Learning.
- Objective: Understand what an MCP server exposes before building one.
- Exercise: Read one public MCP example and list the tools it offers.
- Portfolio: Not a public service until something small is built.
- Validation: Written summary of one example.
- [ ] Example summarized

### AI agents

- Status: Planned Learning.
- Objective: Define a task an agent may take, and the actions it may not take.
- Exercise: A written boundary for a support agent: draft yes, send no, refund no.
- Portfolio: Project 03 or 04.
- Validation: Boundary list attached to the project.
- [ ] Boundaries written
- [ ] Prototype only after the boundary exists

### LangChain

- Status: Planned Learning.
- Objective: One chain that turns text into a structured object.
- Exercise: Fictional lead message to the same fields already shown on the lead case study.
- Portfolio: Lead qualification, if the chain is actually used.
- Validation: Code and sample output.
- [ ] One structured run

### LangGraph

- Status: Planned Learning.
- Objective: A graph with a human approval node.
- Exercise: Draft a CRM note, then a stop node for approval.
- Portfolio: Lead qualification or project 03.
- Validation: Graph diagram and a run that stops for review.
- [ ] Approval node demonstrated

### React

- Status: Planned Learning. This portfolio stays vanilla HTML.
- Objective: A small component with props and local state.
- Exercise: A form component for a fictional lead, not a rewrite of this site.
- Portfolio: A separate experiment, linked only if it is finished.
- Validation: Component renders and validates one field.
- [ ] Small component

### Next.js

- Status: Planned Learning. Not a dependency of this portfolio.
- Objective: Know when a static site is enough and when a Next.js app would earn its complexity.
- Exercise: Read the routing model and build one page in a separate folder or repository.
- Portfolio: None on this site until there is a reason to leave static hosting.
- Validation: Separate experiment, or a written decision to stay static.
- [ ] Routing model summarized

### GitHub Actions

- Status: Planned Learning.
- Objective: A workflow that checks HTML or links on push.
- Exercise: Run the repository link check in Actions.
- Portfolio: This repository.
- Validation: A green check on a pull request.
- [ ] Workflow file
- [ ] One successful run

### Cloud deployment

- Status: Planned Learning. GitHub Pages is Project Experience and is the hosting for this site.
- Objective: Deploy one small app outside GitHub Pages and document the cost.
- Exercise: A free-tier test of an API or n8n host, then shut it down if it is not needed.
- Portfolio: Project notes.
- Validation: URL or a note that the test was removed, plus the cost observed.
- [ ] One deployment or a documented trial

## Priority 4 — Complementary skills

### Power BI

- Status: Planned Learning.
- Objective: One report from a sheet of fictional invoice statuses.
- Exercise: Counts of PROCESSED, DUPLICATE, and REVIEW_REQUIRED.
- Portfolio: Project 06.
- Validation: Report screenshot with fictional data labeled as such.
- [ ] One report

### Pandas

- Status: Planned Learning.
- Objective: Load a CSV and count duplicate keys.
- Exercise: Sample invoice rows.
- Portfolio: Project 06.
- Validation: Script output.
- [ ] Duplicate count script

### Airtable

- Status: Planned Learning.
- Objective: Use a base as a tracking table for one workflow.
- Exercise: Recreate the invoice status columns in a test base.
- Portfolio: A later operations demo.
- Validation: Base schema described. No client data.
- [ ] Test base

### Zapier

- Status: Planned Learning.
- Objective: Rebuild one simple Make path in Zapier enough to compare the fit.
- Exercise: A two-step zap with fictional data.
- Portfolio: A short comparison note, not a claim of mastery.
- Validation: Zap described and then turned off.
- [ ] Comparison note

### Notion integrations

- Status: Planned Learning.
- Objective: Send a workflow result to a Notion page or database.
- Exercise: One fictional review item.
- Portfolio: Handover documentation experiment.
- Validation: Page created from the workflow.
- [ ] One test page

### Advanced reporting

- Status: Planned Learning.
- Objective: A weekly summary that a non-technical reader can check.
- Exercise: Status counts and a list of REVIEW_REQUIRED rows.
- Portfolio: Project 06.
- Validation: Sample report with fictional rows.
- [ ] Sample weekly summary

### Workflow monitoring

- Status: Planned Learning.
- Objective: Notice a failed run without opening every execution by hand.
- Exercise: An alert when a test scenario fails twice.
- Portfolio: Invoice or lead project, after the happy path is stable.
- Validation: Alert received for a forced failure.
- [ ] Failure alert

## Pending confirmation

- [ ] Make Academy badge names and verification links, before they appear under Certifications on the website
