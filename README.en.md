# Resume Polish v2.0 · Recruiter-First Single-Page Resume Skill

[中文](README.md) | **English**

Turn old resumes, scattered experiences, or rough notes into **truthful, high-conversion, ATS-friendly** single-page A4 Chinese resumes built for a **6-second recruiter screen**.

> **v2.0 Core Philosophy: Auditor mindset in the backend (Resume Wardrobe), Recruiter mindset on the front page (Delivered Resume).**
>
> - **Resume Wardrobe (Backend Source of Truth)**: Strict anti-fabrication rules, verified metric definitions, team-vs-individual boundaries, and unfinished-work flags.
> - **Delivered Resume (Front-End Persuasion)**: Zero student-report fluff, zero artifact counting (row counts / table counts), zero self-sabotaging disclaimers like `(draft)` or repeated `(Team Result)` tags, and zero AI-style mid-sentence bolding. Every bullet translates actions into **business pain point → key judgment/trade-off → concrete business impact**.

---

## What's New in v2.0

- **Value-First Writing Paradigm**: Upgraded to a 3-part value structure (pain point/context → action & trade-off → business outcome) with restrained typography (bold leading capability label only; regular body weight to eliminate "AI-generated bolding").
- **Dual-Track Pre-Submission QA (Compliance Officer + Tough Hiring Manager)**: Simulates a real 6-second recruiter screen, explicitly flags fake quantification / defensive caveats / persona dilution, and outputs a hard verdict (`Pass / Borderline / Likely Reject`) plus Top 3 highest-ROI fixes.
- **JD Competitiveness Red-Flag Check & Angle Translation**: Adds a 1-sentence core persona and explicit Keep / Compress / Translate / Cut decisions before writing a single word.
- **Two-Speed Workflow**: Polish 1–3 **Track Masters** deeply through all 5 steps, then run 10-minute **Fast-Tailor** (20% targeted adaptation) for each new company in the same track.
- **Modern Line-Header Default Template (ATS-Safe)**: Upgraded [templates/resume.html](templates/resume.html) to a breathable modern line-header style with left-aligned text, ATS-safe SVG micro-squares, adaptive header metadata, optional 1–2 line profile summary, and full built-in browser editor layer. Classic black-block variant preserved at [templates/resume-classic.html](templates/resume-classic.html).

---

## Install & Update

**1. Clone into your Agent's skills directory (Recommended — enables one-command updates)**

```bash
cd ~/.zcode/skills                                  # Replace with your Agent's skills directory
git clone https://github.com/Fanghj256/resume-polish.git resume-polish
cd resume-polish
npm ci && npx playwright install chromium           # Required for PDF export
python -m pip install pymupdf python-docx openpyxl  # For PDF extraction and Word/Excel export
```

**2. Or download the ZIP release**: [Download latest resume-polish.zip](https://github.com/Fanghj256/resume-polish/releases/latest/download/resume-polish.zip).

**Update**:

```bash
cd ~/.zcode/skills/resume-polish && python scripts/update_self.py
```

---

## Five-Step Workflow + Fast-Tailor

Personal data is strictly separated from the Skill directory (default personal folder: `~/我的简历/`).

| Step | What You Do | Output |
| --- | --- | --- |
| **1. Build Resume Wardrobe** | Share old resumes, notes, or folders | `简历衣柜.md` + `.docx` (single source of truth; append anytime with `记衣柜：...`) |
| **2. JD Breakdown & Competitiveness Check** | Paste full target JD | `01_JD拆解.md` (top 5 core skills, hard gates, red-flag competitiveness check) |
| **3. Scoring, Persona & Angle Translation** | Confirm selections & cuts in Excel/MD | `02_经历打分.md` + `.xlsx` (1-sentence persona + Keep/Compress/Cut/Translate plan; pauses for confirmation) |
| **4. Value Translation & Generation** | Approve plan → auto-render & verify | `简历.html` (editable in browser) + single-page A4 PDF |
| **5. Dual-Track QA** | Run Compliance + Recruiter 6s screen | `03_投递前质检.md` (verdict + Top 3 ROI fixes) |

For additional companies in the same track, use **Fast-Tailor (`快适配：`)** on your Track Master instead of repeating the full 5-step ceremony.

---

## Preview (v2.0 Modern Line-Header Default)

All content below is completely fictional and demonstrates layout, restrained typography, and value-first bullet writing. Open [examples/demo.html](examples/demo.html) in Chrome/Edge to test inline editing, millimeter remaining-space gauge, privacy mask, and PDF export.

![Fictional Demo: Resume Polish v2.0 Single-Page Resume](examples/preview.png)

Prefer the classic high-contrast black-block section headers? Use [templates/resume-classic.html](templates/resume-classic.html).

---

## Privacy & Attribution

- **Strict Data Separation**: Never store personal resumes, photos, contact info, or your Resume Wardrobe inside this Skill directory or public repo.
- **Origin**: Built on [xupengli406-del/resume-builder](https://github.com/xupengli406-del/resume-builder); see [ATTRIBUTION.md](ATTRIBUTION.md) and [NOTICE.md](NOTICE.md).
