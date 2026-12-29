---
name: resume-polish
description: Build high-conversion, ATS-friendly single-page A4 Chinese resumes from real experiences through a 6-second recruiter lens. Maintains a private Resume Wardrobe (backend source of truth), runs JD breakdown with competitiveness red-flag checks, scores and translates experiences into role-specific business value, renders browser-editable HTML & single-page PDFs, and runs Dual-Track QA (Compliance Officer + Tough Hiring Manager). Supports Track Masters and 10-minute Fast-Tailor.
when_to_use: Use when the user wants to write or refine a resume, build/update a Resume Wardrobe, analyze a JD, score/select experiences, create a Track Master or fast-tailor for a specific role, render/export editable HTML or PDF resumes, sync deliverables after browser edits, or run a recruiter-perspective pre-submission audit.
metadata:
  version: "2.0.0"
  license: "MIT (original additions; upstream attribution in NOTICE.md)"
  repository: "https://github.com/Fanghj256/resume-polish"
---

# Resume Polish v2.0

[中文](SKILL.md) | **English**

Craft truthful, single-page A4 Chinese resumes that pass a **6-second recruiter screen** and hold up under **3 rounds of deep interview questioning**.

Core principle: **Auditor mindset in the backend (Resume Wardrobe), Recruiter mindset on the front page (Delivered Resume).**
- **Resume Wardrobe (Backend)**: Strict anti-fabrication boundaries, verified metric definitions, team-vs-individual scope, and unfinished-work flags.
- **Delivered Resume (Front-End)**: Select only the highest-value evidence for the target role; translate internal actions into business pain points, judgment/trade-offs, and tangible impact. Never print defensive disclaimers (`(draft)`, repeated `(Team Result)`), fake artifact counts (row/table counts), or AI-style mid-sentence bolding on the resume.

Default visual template: [templates/resume.html](templates/resume.html) (modern line-header, ATS-safe). Classic high-contrast black-block backup: [templates/resume-classic.html](templates/resume-classic.html).

## Two-Speed Workflow & Pause Gates

See [workflow.md](references/workflow.md) and [prompts.md](references/prompts.md) (Chinese reference docs). Check for `简历衣柜/简历衣柜.md` in the user's personal data directory first—reuse verified facts instead of re-asking.

1. **Track Master Mode (1–3 core tracks)**: Run all 5 steps deeply—**① Wardrobe → ② JD Breakdown & Competitiveness Check → ③ Scoring, Persona & Keep/Compress/Translate/Cut Plan → ④ Value Translation & Render → ⑤ Dual-Track QA**.
2. **Fast-Tailor Mode (10 min/role)**: Start from a matching Track Master, adjust the critical 20% (header target/persona, item order, JD keyword alignment, noise removal), and run Dual-Track QA + export.

**Respect pause gates**: After Step 3 (scoring + persona & Keep/Cut plan), **stop and wait for user approval** before generating `简历.html` or exporting PDF, unless explicitly authorized to decide. Never overwrite existing deliverables without creating a dated backup first.

## Writing & Value Translation Rules

Read [version-strategy.md](version-strategy.md), [style-guide.md](style-guide.md), and [intake-and-follow-up.md](references/intake-and-follow-up.md):
- **Translate angle per role**: Rewrite the same factual experience using the target role's business language (GR vs PR vs AI Product vs Ops) instead of pasting generic admin wording.
- **3-Part Value Structure**: `<b>Leading Capability Label：</b>` + pain point/context → action & trade-off → concrete business impact / efficiency gain / adoption. **Keep body text and `.summary` strictly regular weight—bold ONLY the leading capability label** (no mid-sentence AI-style bolding).
- **Zero Fake Quantification & Zero Defensive Caveats**: Cut meaningless row/table counts (`393 rows`, `4 tables`) and self-sabotaging tags (`(draft)`, `(Team Result)`). Express truthful role boundaries via accurate verbs (`作为核心成员负责…助力团队落地…`).
- **Ruthless Subtraction**: Internships are the centerpiece; drop or compress off-track items that dilute the candidate's persona. Never pad with irrelevant roles or hobbies just to fill vertical space.
- **Truthfulness Baseline**: Never invent numbers, titles, timelines, or completed approvals. Ask 1–3 high-leverage value-mining questions (pain point, trade-off, beneficiary/before-after) per turn.

## Layout, Export & Dual-Track Verification

Follow [layout-spec.md](layout-spec.md) and [scripts/README.md](scripts/README.md). Keep all personal data in `~/我的简历/` (never inside the Skill repo). Preserve the built-in browser editor layer (`#editor-layer`, `.toolbar`, `.stage`/`.doc`, trailing `<script>`) and wrap only phone & email in `<span class="pii">`.

Run verification before delivery:
```bash
node scripts/measure_layout.mjs --html="/path/to/简历.html"
node scripts/render_pdf.mjs --html="/path/to/简历.html" --out="/path/to/投递文件" --name="..." --role="..." --suffix="..."
node scripts/smoke_editor.mjs --html="/path/to/简历.html"
```
Visually inspect `preview.png` and the rendered PDF, and complete Step 5 **Dual-Track QA** (`Compliance Officer` + `Tough Hiring Manager 6-Second Screen` with an explicit verdict and Top 3 highest-ROI fixes).
