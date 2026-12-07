# Invoice Automation — PDF Intake & Duplicate Detection

A Make.com prototype that watches a Google Drive intake folder for invoice PDFs, extracts text with iLovePDF, applies structured field values for tracking, checks Google Sheets for duplicates, and routes each file into one of three outcomes: **PROCESSED**, **DUPLICATE**, or **REVIEW_REQUIRED**.

**Status:** Completed prototype — tested with three scenarios (new invoice, duplicate, missing invoice number).

**Case study:** [Portfolio project page](https://mayalasram.github.io/ai-automation-portfolio/projects/invoice-automation/)

---

## 1. Project title and short introduction

**Invoice Automation — PDF Intake & Duplicate Detection** is a completed Make prototype for small-business invoice intake. New PDFs land in a Drive folder; the scenario downloads the file, pulls text via iLovePDF, prepares tracking fields, searches a Google Sheet by duplicate key, and writes or updates a row with a clear status. This README documents what was built and tested — including honest limits of the current prototype.

---

## 2. Project overview

The automation lives under a Google Drive project folder `AI_Invoice_Automation` with staged subfolders:

| Folder | Role |
| --- | --- |
| `01_Incoming` | Watched intake folder for new invoice PDFs |
| `02_Processed` | Prepared destination for successfully handled files |
| `03_Review_Required` | Prepared destination for invoices needing human attention |
| `04_Test_Data` | Sample files used during scenario testing |

Make scenario: **01 - Invoice Automation - PDF Intake & Duplicate Detection**. Tracking sheet: **Invoice_Tracking_Database**. Field values written to Sheets in this prototype are **predefined sample values set with Make Tools** (labeled `SIMULATED_EXTRACTION` in the sheet) — not AI-parsed invoice fields. iLovePDF is used for PDF text extraction only.

---

## 3. Business problem

Invoice PDFs often arrive as Drive uploads or email attachments. Someone opens each file, retypes vendor, invoice number, dates, and amounts into a spreadsheet, and hopes duplicates or missing fields are noticed. That work is slow, easy to mistype, and hard to audit when a document is incomplete or already logged.

---

## 4. Project objectives

- Capture new invoice PDFs from a defined Drive intake folder without manual spreadsheet entry for the happy path.
- Log structured tracking rows in Google Sheets with a clear processing status.
- Detect duplicate invoice keys and mark them instead of creating silent double entries.
- Flag incomplete cases (for example, missing invoice number) for manual review.
- Keep ownership in Google Workspace (Drive + Sheets) with a readable Make scenario.

---

## 5. Tools and technologies

| Tool | Role in this prototype |
| --- | --- |
| **Make** | Scenario orchestration, Tools modules, Router, filters |
| **Google Drive** | Watch folder, download file, project folder structure |
| **iLovePDF** | Extract text from the PDF |
| **Make Tools** | Set variables / encoding helpers — including **simulated field values** for Sheets |
| **Google Sheets** | Search by duplicate key; add or update tracking rows |

No live AI extraction model is claimed in this prototype. The `ai_model` column records `SIMULATED_EXTRACTION` to make that explicit.

---

## 6. Workflow architecture

```
Google Drive (Watch Files in a Folder)
        ↓
Google Drive (Download a File)
        ↓
iLovePDF (Extract PDF Text)
        ↓
Make Tools (Set variables → Convert encoding → Set variables)
        ↓
Google Sheets (Search Rows by duplicate key)
        ↓
Router
   ├── Duplicate Found → Sheets Update a Row → status DUPLICATE
   ├── New Invoice (fallback) → Sheets Add a Row → status PROCESSED
   └── Review Required → Sheets Add a Row → status REVIEW_REQUIRED
```

Representative screenshot: [`screenshots/01-full-workflow.png`](screenshots/01-full-workflow.png)

---

## 7. Detailed workflow explanation

1. **Drive watch** — Make watches `01_Incoming` for new files.
2. **Download** — The new file is downloaded so downstream modules can process it.
3. **iLovePDF extract** — PDF text is extracted (text availability for the scenario; not used here as an AI field parser).
4. **Make Tools simulated values** — Tools modules set the structured fields that will be written to Sheets (sample vendor, numbers, amounts, status helpers). Values are predefined for the prototype, not inferred by an LLM from the PDF.
5. **Sheets search** — Google Sheets searches existing rows using the duplicate key (tied to the invoice number when present).
6. **Router** — Filters send the bundle to update-an-existing-row (duplicate), add-a-row as processed (new), or add-a-row as review required (incomplete / needs attention).

---

## 8. Duplicate detection logic

After Tools prepare the bundle, **Google Sheets → Search Rows** looks up the duplicate key (aligned with invoice number for complete samples, e.g. `ABC-2026-1042`).

- If a matching row exists, the **Duplicate Found** route runs **Update a Row** and sets status to **DUPLICATE**.
- If no match and the invoice is otherwise acceptable for the prototype’s new-invoice path, the fallback **New Invoice** route **Add a Row** with status **PROCESSED**.
- Incomplete cases (for example missing invoice number) take the **Review Required** route instead of being treated as a clean new invoice.

Test evidence: workflow [`screenshots/04-duplicate-detection-workflow.png`](screenshots/04-duplicate-detection-workflow.png), sheet result [`screenshots/05-duplicate-result.png`](screenshots/05-duplicate-result.png).

---

## 9. Manual review handling

When required data is missing — demonstrated with `Invoice_C_Missing_Number.pdf` — the Router’s **Review Required** branch adds a Sheets row with:

- `status`: **REVIEW_REQUIRED**
- `review_reason`: e.g. **Missing invoice number**
- Placeholder-style identifiers suitable for a queue (e.g. `INV-REVIEW-00` in the tested sample)

A person can then open the linked source file, correct or complete the record, and decide next steps. Drive also includes an `03_Review_Required` folder in the project structure for organizing review work; **this prototype’s tested runs log review cases to Sheets — automatic file moves into Processed / Review Required folders are not claimed here.**

Evidence: [`screenshots/06-review-required-workflow.png`](screenshots/06-review-required-workflow.png), [`screenshots/07-review-required-result.png`](screenshots/07-review-required-result.png).

---

## 10. Google Sheets tracking structure

Sheet name: **Invoice_Tracking_Database**

| Column | Purpose |
| --- | --- |
| `invoice_id` | Internal tracking id |
| `supplier_name` | Vendor / supplier |
| `invoice_number` | Invoice number from the document (when present) |
| `invoice_date` | Invoice date |
| `due_date` | Due date |
| `project_name` | Project label |
| `description` | Short description |
| `subtotal` | Subtotal amount |
| `tax_amount` | Tax amount |
| `total_amount` | Total amount |
| `currency` | Currency code |
| `source_file` | Original filename |
| `drive_file_id` | Google Drive file id |
| `status` | `PROCESSED` / `DUPLICATE` / `REVIEW_REQUIRED` |
| `duplicate_key` | Key used for duplicate search |
| `review_reason` | Why review was required (when applicable) |
| `ai_model` | `SIMULATED_EXTRACTION` in this prototype |
| `processed_at` | Processing timestamp |

---

## 11. Test scenarios and results

Test PDFs in `01_Incoming` / `04_Test_Data`:

| Scenario | Sample file | Expected status | Result |
| --- | --- | --- | --- |
| New invoice | `Invoice_A_New.pdf` | **PROCESSED** | Pass — new row added |
| Duplicate | `Invoice_B_DUPLICATE.pdf` | **DUPLICATE** | Pass — existing row updated |
| Missing invoice number | `Invoice_C_Missing_Number.pdf` | **REVIEW_REQUIRED** | Pass — row added with review reason |

No client metrics, time-saved percentages, or production SLAs are claimed. Results above refer only to these three prototype test runs.

---

## 12. Screenshots

![Full Make workflow with Router branches](screenshots/01-full-workflow.png)

![New invoice path through the Make scenario](screenshots/02-new-invoice-workflow.png)

![Google Sheets row with status PROCESSED](screenshots/03-new-invoice-result.png)

![Duplicate detection path highlighted in Make](screenshots/04-duplicate-detection-workflow.png)

![Google Sheets row with status DUPLICATE](screenshots/05-duplicate-result.png)

![Review Required branch in the Make scenario](screenshots/06-review-required-workflow.png)

![Google Sheets row with REVIEW_REQUIRED and Missing invoice number](screenshots/07-review-required-result.png)

![Drive folder structure under AI_Invoice_Automation](screenshots/08-drive-folder-structure.png)

---

## 13. Current prototype limitations

- **Simulated field values:** Structured Sheets fields come from Make Tools sample variables, not from an AI model parsing the PDF. iLovePDF extracts text; it is not presented here as AI field extraction.
- **No automatic file-move claims:** Folder structure includes `02_Processed` and `03_Review_Required`, but tested evidence documented here is Sheets status updates / new rows — not proven automated moves of PDFs into those folders.
- Scenario may be run on demand during testing; not presented as a production always-on client deployment.
- Line-item detail, accounting write-back, and live model extraction are out of scope for this version.
- Date cells may appear as Sheets serial numbers depending on cell formatting.

---

## 14. Possible future improvements

- Replace simulated Tools values with validated extraction (OCR + rules and/or a bounded AI schema) while keeping deterministic checks.
- Add and document automatic Drive file moves into `02_Processed` / `03_Review_Required` once reliably tested.
- Notify a human channel (email or chat) when status is `REVIEW_REQUIRED`.
- Harden duplicate keys (vendor + invoice number) and add richer validation rules.
- Export the live Make blueprint JSON into this folder for easier review and reuse.
- Format date columns for human-readable display in Sheets.

---

## 15. Key skills demonstrated

- Make scenario design (triggers, Tools, Router, filters)
- Google Drive intake patterns and clear folder staging
- PDF text extraction via iLovePDF inside an automation
- Google Sheets search / add / update for operational tracking
- Duplicate detection with an explicit duplicate key
- Human-review routing for incomplete invoices
- Honest prototype documentation (simulated values labeled, no overstated AI claims)
