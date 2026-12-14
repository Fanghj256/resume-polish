[中文](README.md) | **English**

![Resume Polish · Five-step one-page Chinese resume](assets/readme/hero-en.webp)

<table>
<tr>
<td width="36%" align="center">
<a href="examples/preview.png"><img src="examples/preview.png" width="310" alt="Fictional Chinese product manager resume on one A4 page with a photo placeholder"></a>
</td>
<td width="64%" valign="middle">

### One work history, many applications

Give your agent a resume, share project notes or talk through your work. Resume Polish builds a **resume wardrobe** you can draw from for each new job description (JD).

**Will another line fit?** Open [examples/demo.html](examples/demo.html) locally in Chrome or Edge. Click **开启编辑** (edit) and add a line. The counter shows how many millimeters are left or how far you’ve gone over.

Click **导出 PDF** to print without the toolbar.

[Full-size sample](examples/preview.png) · All details are fictional.

</td>
</tr>
</table>

The prompts and templates target **Chinese-language resumes**. The agent loads [SKILL.md](SKILL.md). See [SKILL.en.md](SKILL.en.md) for the English reference.

## From work history to final review

![Build the wardrobe once → analyze the JD → score matches (optional) → generate editable HTML and a PDF → review before applying. Save corrections to the wardrobe and start the next role at step 2.](docs/readme/workflow-en.svg)

The agent pauses after each step. **You choose what to include and in what order.** It waits for your selection before drafting unless you explicitly delegate that choice. You can also ask for just the JD analysis or a review of an existing resume.

## Quick install

Clone the entire repository with Git. Replace ZCode’s directory on the first line with your agent’s personal skills directory. The full setup uses Git, Node.js 20+ and Python 3.10+.

```bash
cd ~/.zcode/skills
git clone https://github.com/Fanghj256/resume-polish.git resume-polish
cd resume-polish
npm ci
npx playwright install chromium
python -m pip install pymupdf python-docx openpyxl
```

If your agent has no skills directory, clone into a working directory and ask it to read the folder, starting with [SKILL.md](SKILL.md). Keep the templates and scripts alongside it.

<details>
<summary>Agent-assisted setup, ZIP downloads, updates and mirrors</summary>

**Ask your agent to install it**

```text
Use git clone to install https://github.com/Fanghj256/resume-polish.git in your personal skills directory.
In resume-polish, run npm ci, then npx playwright install chromium,
then python -m pip install pymupdf python-docx openpyxl.
```

**Manual setup** [Download the release ZIP](https://github.com/Fanghj256/resume-polish/releases/latest/download/resume-polish.zip). Releases may lag behind this branch. Extract the `resume-polish` folder into your skills directory and run the last three commands there, starting with `npm ci`. To update, download the ZIP again and replace the skill folder.

**Updating a Git clone** Run `python scripts/update_self.py` from the repository root. It checks tracked files for uncommitted changes before running `git pull --ff-only`. It reruns `npm ci` only if `package.json` changes.

For connection problems in mainland China, see the [network and mirror guide](references/mirror-and-network.md).

</details>

## Start your first resume

**Keep personal files in `~/我的简历/`, separate from the skill.** On Windows this is usually `C:\Users\<username>\我的简历`. The agent creates the folder on first use and tells you the full path. If you already have a private folder, give it that path. That way, replacing or publishing the skill folder won’t overwrite or expose your files.

```text
Use resume-polish to make a Chinese resume. My files are in [path].
I’m applying for [role] at [company]. Here’s the full JD [paste].
Show me which parts of my experience fit and ask about any gaps.
```

You can also use `/resume-polish` if your agent supports slash commands. Automatic activation depends on the host and model. Mention the skill by name if needed.

<details>
<summary>Prompts and files for each step</summary>

### 1 Build your resume wardrobe

> Here’s my old resume. I also worked on [project], where I [specific actions]. Add both to my wardrobe and flag anything I need to verify.

You can start by talking through your experience. The agent asks [one to three focused questions](references/intake-and-follow-up.md) at a time. If you can’t recall a number, describe what you delivered or the feedback you received. Edit the master record in `简历衣柜/简历衣柜.md`. The Word file `简历衣柜.docx` is a reading copy. Use **记衣柜：…** for updates and **衣柜体检** to check for gaps or inconsistencies.

### 2 Analyze the job description

> Review this JD [full text, link or screenshot]. Which requirements are essential, which are preferred, and where does my wardrobe lack evidence?

`01_JD拆解.md` lists five core skills, screening keywords, requirements, preferences and ambiguities.

### 3 Score the fit (optional)

> Score each entry from 1 to 5 for this role. Which ones should I expand, shorten or leave out? Wait for my choices before drafting.

The agent produces `02_经历打分.md` and `02_经历打分.xlsx`. Edit only **采用** (include) and **简历顺序** (order) in Excel and return the sheet. To skip scoring, give the agent your selection and order directly.

### 4 Generate and edit the resume

> Make a one-page resume from my selections. Separately, list the wardrobe entry behind each bullet so I can check it.

Edit `制作源文件/简历.html` and click **写回源文件** (save to source). If the browser downloads a copy, replace the original HTML with it. **Saving HTML leaves the PDF unchanged.** Tell the agent **同步投递件** to regenerate the PDF and check the page count.

### 5 Review before applying

> 投递前质检 — Check my draft against [company, role and JD]. Trace each number to its source and flag unsupported keywords and sensitive information.

`03_投递前质检.md` groups fixes by priority (required, recommended or optional). Check again after changing numbers or dates and record verified corrections in the wardrobe.

[Full workflow](references/workflow.md) · [Prompt library](references/prompts.md)

</details>

<details>
<summary>Example data directory with one folder per role</summary>

```text
我的简历/
├── 简历衣柜/               简历衣柜.md and 简历衣柜.docx
├── 素材/                   Original resumes, photos and certificates
└── 简历投递/
    ├── 投递台账.xlsx        Optional application tracker
    └── 公司名称_岗位名称/    Company and role
        ├── 00_进度与说明.md
        ├── 01_JD拆解.md
        ├── 02_经历打分.md   Optional scores, also saved as .xlsx
        ├── 03_投递前质检.md
        ├── 制作源文件/      简历.html and assets/
        └── 投递文件/        PDF, preview.png and layout-check.json
```

Use `通用简历/` until you have a target role. Each [progress card](templates/progress-card.md) records open questions. The [application tracker](templates/application-ledger.md) covers multiple roles.

</details>

## Features and requirements

| Task | What you need |
| --- | --- |
| Organize experience, analyze a JD and draft bullets | Start with the [writing guide](style-guide.md). A chat-only assistant can help with wording. Saving files and running scripts require an agent with those permissions. |
| [Edit in the browser](references/html-editor-layer.md) | The local HTML includes inline editing, a live page-height counter and a privacy toggle that masks phone and email and blurs the photo. |
| Export and check the PDF by script | Node.js 20+, Playwright and Chromium. Local Chrome or Edge can serve as a fallback. The scripts check images, overflow and page count. Fonts vary by system, so inspect the final PDF for missing Chinese characters. |
| Read or inspect PDFs and export Office files | Python 3.10+ with `pymupdf` for PDF text and page images, `python-docx` for the wardrobe and `openpyxl` for score sheets and the tracker. |
| Include a headshot | Use an existing photo or follow the [headshot workflow](references/american-business-headshot/workflow.md) with an image editor and a clear photo of yourself. Omit it by preference or for anonymous applications. |

[Scripts and troubleshooting](scripts/README.md) · [Layout specifications](layout-spec.md)

## Privacy

The scripts read and render files locally without uploading your resume. Cloud agents and image services process whatever you share with them. This repository includes no model, image service, account or API key.

The privacy toggle only masks the display. Personal details remain in the source. Keep resumes, photos, contact details, application records and credentials out of examples, issues and pull requests. Preparing an application does not authorize sending it or posting it publicly.

## Attribution and licensing

Resume Polish builds on [xupengli406-del/resume-builder](https://github.com/xupengli406-del/resume-builder). The original author granted permission to reuse the A4 template and visual guidelines, examples, PDF export tools, intake questions and headshot workflow.

The [MIT license](LICENSE) covers this project’s original contributions only. These include the five-step workflow, wardrobe, prompt library, browser editor, page measurement and editor checks, Word and Excel exports, folder conventions and progress cards. The upstream author retains copyright in reused material. Obtain separate permission before redistributing it. The bundled `american-business-headshot` has [its own MIT license](references/american-business-headshot/LICENSE).

[Itemized attribution](ATTRIBUTION.md) · [License scope](NOTICE.md)
