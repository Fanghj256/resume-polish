**中文** | [English](README.en.md)

# ![Resume Polish · 单页中文简历](docs/readme/masthead-zh.svg)

<table>
<tr>
<td width="36%" align="center">
<a href="examples/preview.png"><img src="examples/preview.png" width="310" alt="虚构的产品经理简历，黑白单页 A4，右上角为照片占位图"></a>
</td>
<td width="64%" valign="middle">

### 经历整理一次，每个岗位写一页

把旧简历、项目笔记交给 Agent，也可以直接口述。Resume Polish 会把这些经历整理成「简历衣柜」。换岗位时，对照新的职位描述（JD），从衣柜里挑出最有说服力的经历。

**想试试一页能写多少？** 用 Chrome 或 Edge 打开本地的 [examples/demo.html](examples/demo.html)，点「开启编辑」，给某段实习多写一行。右上角会显示还剩多少毫米，超出一页时会提醒你。

点「导出 PDF」打开打印窗口，工具栏会自动隐藏。

[放大查看 A4 样例](examples/preview.png) · 示例内容全部虚构，仅供看版式。

</td>
</tr>
</table>

## 从简历衣柜到投递

![建一次简历衣柜 → 拆解 JD → 匹配打分（可选）→ 生成可编辑 HTML 和 PDF → 投递前质检。核实后更新衣柜，下个岗位从拆解 JD 开始。](docs/readme/workflow-zh.svg)

Agent 每做完一步都会停下来等你回应。**选哪几段、怎么排，由你决定。** 除非你明确授权 Agent 代选，否则它会等你确认选材再生成简历。只想拆 JD 或检查现有简历，也可以单独做那一步。

## 快速安装

推荐用 Git 克隆整个仓库。下面以 ZCode 为例，第一行换成你的 Agent 的个人技能目录。完整安装需要 Git、Node.js 20+ 和 Python 3.10+。

```bash
cd ~/.zcode/skills
git clone https://github.com/Fanghj256/resume-polish.git resume-polish
cd resume-polish
npm ci
npx playwright install chromium
python -m pip install pymupdf python-docx openpyxl
```

如果 Agent 没有技能目录，可在自己的工作目录里克隆，让它读取整个文件夹，从 [SKILL.md](SKILL.md) 开始。模板和脚本也要保留。

<details>
<summary>让 Agent 安装、下载 ZIP、更新与国内镜像</summary>

**交给 Agent 安装**

```text
请用 git clone 把 https://github.com/Fanghj256/resume-polish.git 装到你的个人技能目录。
进入 resume-polish，依次运行 npm ci、npx playwright install chromium
和 python -m pip install pymupdf python-docx openpyxl。
```

**手动安装**　[下载发布版 ZIP](https://github.com/Fanghj256/resume-polish/releases/latest/download/resume-polish.zip)。发布版可能滞后于当前分支。解压后把 `resume-polish` 文件夹放进技能目录。在该文件夹里运行上面从 `npm ci` 开始的三条命令。更新时重新下载并替换技能文件夹。

**更新 Git 安装**　在仓库根目录运行 `python scripts/update_self.py`。脚本会检查已跟踪文件有无未提交的改动，再执行 `git pull --ff-only`。只有 `package.json` 变动时才重跑 `npm ci`。

克隆或更新遇到连接问题，参见[国内网络与镜像](references/mirror-and-network.md)。

</details>

## 开始第一份简历

**个人资料放在 `~/我的简历/`，与技能目录分开。** Windows 上通常是 `C:\Users\<用户名>\我的简历`。首次使用时，Agent 会创建资料目录并告诉你完整路径。已有资料目录就直接告诉它位置，避免更新或公开技能时覆盖、泄露个人文件。

```text
用 resume-polish 帮我做一份中文简历。材料在【路径】，目标岗位是【公司和岗位】。
这是 JD 全文：【粘贴】。先看看我有哪些经历能用，缺的信息再问我。
```

支持斜杠命令的 Agent 也可以用 `/resume-polish`。自动调用取决于宿主和模型，没触发时直接点名技能。

<details>
<summary>逐步提问示例与每一步的交付文件</summary>

### 1　建立简历衣柜

> 这是我的旧简历。我还做过【项目】，主要负责【具体动作】。请一起建档，把需要我核实的地方标出来。

没有旧简历也可以口述。Agent 每轮优先问 1–3 个[关键问题](references/intake-and-follow-up.md)。记不清数字就说明，可以写实际交付物或后续反馈。经历以 `简历衣柜/简历衣柜.md` 为准，`简历衣柜.docx` 供阅读。说「记衣柜：…」可补充或更正，说「衣柜体检」可查缺漏和矛盾。

### 2　拆解职位描述

> 帮我拆解这份 JD【全文、链接或截图】。哪些是硬门槛，哪些是加分项？对照衣柜，告诉我哪些要求还缺证据。

`01_JD拆解.md` 列出五项核心能力、筛选关键词、门槛、加分项和表述含糊的地方。

### 3　匹配打分（可跳过）

> 按 1–5 分评估每段经历和岗位的匹配度。哪些值得展开，哪些可以压缩或删掉？等我选完再写。

结果保存在 `02_经历打分.md` 和 `02_经历打分.xlsx`。只改 Excel 的「采用」和「简历顺序」两列，再发回给 Agent。跳过打分时，直接说明选哪些经历、怎么排。

### 4　生成并修改简历

> 按我确认的选材生成单页简历。把每条经历对应的衣柜编号单独列给我核对。

在 `制作源文件/简历.html` 里改字后，点「写回源文件」。如果浏览器下载了新副本，用它替换原 HTML。**保存 HTML 不会更新 PDF。** 对 Agent 说「同步投递件」，让它重新导出并核对页数。

### 5　投递前质检

> 投递前质检。请对照【公司、岗位和 JD】检查成稿，重点看数字来源、缺少依据的关键词和敏感信息。

`03_投递前质检.md` 按「必须改／建议改／可不改」列出问题。改过数字或日期后再查一次，把核实过的更正记回衣柜。

[完整工作流](references/workflow.md) · [提示词库](references/prompts.md)

</details>

<details>
<summary>资料目录示例 · 每个岗位单独存档</summary>

```text
我的简历/
├── 简历衣柜/               简历衣柜.md、简历衣柜.docx
├── 素材/                   旧简历、照片、证书
└── 简历投递/
    ├── 投递台账.xlsx        可选
    └── 公司名称_岗位名称/
        ├── 00_进度与说明.md
        ├── 01_JD拆解.md
        ├── 02_经历打分.md   另有同名 .xlsx，跳过打分时省略
        ├── 03_投递前质检.md
        ├── 制作源文件/      简历.html、assets/
        └── 投递文件/        PDF、preview.png、layout-check.json
```

没有目标岗位时用 `通用简历/`。每个岗位的[进度卡](templates/progress-card.md)记录待确认事项，也可以用[投递台账](templates/application-ledger.md)汇总多个岗位。

</details>

## 功能与运行环境

| 要做的事 | 需要什么 |
| --- | --- |
| 整理经历、拆解 JD、选材和写条目 | 可先参考[写作规范](style-guide.md)处理内容。保存文件和运行脚本需要有相应权限的 Agent，纯聊天窗口只能协助写作。 |
| [在浏览器里改稿](references/html-editor-layer.md) | 本地 HTML 自带编辑工具。可直接改字、查看单页余量、遮挡电话和邮箱、模糊照片。 |
| 脚本导出与检查 | Node.js 20+、Playwright 和 Chromium。可用本机 Chrome 或 Edge 备用。脚本检查图片、溢出和 PDF 页数。系统字体会影响排版，仍需查看最终 PDF，确认中文无缺字。 |
| 读取或检查 PDF、导出 Word 和 Excel | Python 3.10+。用 `pymupdf` 提取 PDF 文字和页面图，`python-docx` 导出衣柜，`openpyxl` 导出打分表和台账。 |
| 加入本人照片 | 可用现有照片，或配合图像编辑工具按[商务照流程](references/american-business-headshot/workflow.md)处理生活照。你不想放照片或岗位要求匿名时就省略。 |

[脚本与故障排查](scripts/README.md) · [版式规格](layout-spec.md) · [英文技能说明](SKILL.en.md)

## 隐私

脚本在本地读取和渲染文件，不上传简历。使用云端 Agent 或图像服务时，你交给它的材料由该服务处理。仓库不提供模型、图像服务、账号或 API 密钥。

「隐藏隐私」只改变显示效果，源文件仍含个人信息。请勿把简历、照片、联系方式、投递记录或凭据放进示例目录、Issue 或 Pull Request。生成投递文件不代表授权发送或公开上传。

## 来源与许可

本项目基于 [xupengli406-del/resume-builder](https://github.com/xupengli406-del/resume-builder) 二次开发，经原作者同意沿用 A4 模板与视觉规范、示例、PDF 导出流程、信息引导与追问、商务照流程。

[MIT 许可](LICENSE)仅覆盖本仓库原创部分，包括五步工作流、简历衣柜、提示词库、浏览器编辑层、单页量尺、编辑层自检、Word 和 Excel 导出、目录约定与进度卡。沿用部分版权归原作者，再分发须另获许可。内置的 `american-business-headshot` 有[独立的 MIT 许可](references/american-business-headshot/LICENSE)。

[逐项来源说明](ATTRIBUTION.md) · [许可范围](NOTICE.md)
