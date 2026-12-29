# Resume Polish v2.0 · 招聘官视角单页简历 Skill

**中文** | [English](README.en.md)

站在**招聘官 6 秒初筛**的视角，把旧简历、零散经历或口述素材，转化为**真实、高说服力、ATS 友好**的单页 A4 中文简历。

> **v2.0 核心理念：后台用「审计员思维」管事实，前台用「招聘官思维」讲价值。**
>
> - **简历衣柜（后台）**：严格防造假、锁口径、标团队归属与未完成边界。
> - **简历成稿（前台）**：拒绝学生汇报体、伪量化（数表格/数行数）和自降身价的免责括号；把经历转译成目标岗位真正买单的**痛点、判断取舍与业务结果**。

---

## v2.0 升级亮点

- **写作范式升级**：从“按字段罗列工作量”升级为**价值三段式（痛点/场景 → 关键动作与取舍 → 业务结果）**；明令禁止伪量化、`(draft)`/`（团队成果）` 等正面免责体，以及正文大段加粗的“AI 味”。
- **双轨质检（合规官 + 毒舌招聘官）**：不再只查错别字和敏感词，强制模拟招聘官 6 秒初筛，输出「稳过初筛 / 边缘待定 / 大概率简历挂」判定与最高 ROI 3 条改法。
- **双模式投递节奏**：支持**赛道母版精磨**（1–3 个主方向走完五步打磨到 90 分）＋**单岗快适配**（基于母版 10 分钟精准调优 20%），告别每投一家重跑重仪式。
- **现代线条默认模板（ATS 友好）**：默认升级为清爽现代的线条型双语标题版式（[templates/resume.html](templates/resume.html)），解决文字墙与两端对齐裂缝，保留原黑块风格作备选（[templates/resume-classic.html](templates/resume-classic.html)）。

---

## 怎么安装与更新

**① 克隆到你的 Agent 技能目录（推荐，支持一键更新）**

> 下面以 ZCode（`~/.zcode/skills`）举例；不同 Agent 的技能目录不同，把第一行路径换成你所用 Agent 的技能目录即可（不确定可直接问它）。没有“技能目录”概念时克隆到任意文件夹也能用——Skill 本质就是含 `SKILL.md` 的文件夹。

```bash
cd ~/.zcode/skills                                  # 换成你所用 Agent 的技能目录
git clone https://github.com/Fanghj256/resume-polish.git resume-polish
cd resume-polish
npm ci && npx playwright install chromium           # 导出 PDF 必需
python -m pip install pymupdf python-docx openpyxl  # 解析旧 PDF、导出 Word／Excel 时用
```

**② 让 Agent 替你装**：

```text
帮我安装这个 Skill：https://github.com/Fanghj256/resume-polish
用 git clone 装到你的个人技能目录，并装好依赖：npm ci、npx playwright install chromium、pip install pymupdf python-docx openpyxl
```

**③ 下载 ZIP（兜底）**：[下载最新 Skill ZIP](https://github.com/Fanghj256/resume-polish/releases/latest/download/resume-polish.zip) 解压放进技能目录（无法自动更新）。

**一键更新**：

```bash
cd ~/.zcode/skills/resume-polish && python scripts/update_self.py
```

国内访问 GitHub 不稳请看 [国内网络与镜像](references/mirror-and-network.md)。

---

## 怎么用：五步精磨母版 + 10 分钟快适配

**个人资料目录与 Skill 目录严格分离**：所有个人经历、照片与投递件默认存放在 `~/我的简历/`（Windows 为 `C:\Users\<你>\我的简历`），绝不写入本 Skill 目录。

| 步骤 | 你要做的 | 你会得到 |
| --- | --- | --- |
| **1 建立简历衣柜** | 丢入旧简历、口述或文件夹 | `简历衣柜/简历衣柜.md` + `.docx`（后台事实真相源，说「**记衣柜：**…」随时更新） |
| **2 拆解 JD + 竞争力预警** | 发目标岗位 **JD 全文** | `01_JD拆解.md`：5 项核心能力、硬门槛与**竞争力红灯预判** |
| **3 打分 + 人设与增删改译** | 在打分表确认采用项与删减建议 | `02_经历打分.md` + `.xlsx`：**一句话核心人设**、主角/配角/删噪音清单与视角转译指令 |
| **4 价值转译与生成简历** | 确认后自动排版与校验 | `制作源文件/简历.html`（双击可改字看余量）+ `投递文件/*.pdf` |
| **5 双轨质检** | 投前把成稿与原始 JD 过一遍 | `03_投递前质检.md`：合规官核查 ＋ **毒舌招聘官 6 秒初筛判决与 3 条最高 ROI 改法** |

同赛道投新公司时，直接说「**快适配：**基于我的某赛道母版，适配这个新 JD」，10 分钟完成 20% 精准调优与质检导出。

```mermaid
flowchart TD
    A["旧简历 / 口述 / 素材"] --> B["1 简历衣柜（后台真相源）"]
    B --> C["2 拆解 JD + 竞争力红灯预判"]
    C --> D["3 匹配打分 + 人设与增删改译"]
    D --> E["4 价值转译 → 简历.html + PDF"]
    E --> F["5 双轨质检（合规官 + 毒舌招聘官）"]
    F -.->|"未达稳过标准，按 Top3 ROI 返修"| E
    F -.->|"新挖出的业务价值回写"| B
    E -.->|"沉淀为赛道母版，新岗 10 分钟快适配"| C
```

### 常用固定句式

| 句式 | 作用 |
| --- | --- |
| `/resume-polish` 或「用 resume-polish …」 | 显式唤起本技能（最稳） |
| **记衣柜：**<内容> | 追加或修正真实经历、业务结果与口径 |
| **快适配：**<母版 + 新 JD> | 基于赛道母版 10 分钟微调新岗位 |
| **同步投递件** | 浏览器里改完 HTML 后，重跑脚本导出 PDF 并校验单页 |
| **投递前质检** | 触发合规官 + 毒舌招聘官双轨质检 |
| **衣柜体检** | 扫待补充项、数字冲突与缺业务价值的流水账条目 |

---

## 样式预览（v2.0 现代线条默认版）

以下为**完全虚构的演示材料**，展示现代线条版式、克制去 AI 味的排版与“痛点 → 取舍 → 业务结果”的写法。可查看 [examples/demo.html](examples/demo.html)（双击即可体验浏览器内直接改字、单页毫米余量提示、隐藏隐私与导出 PDF）。

![虚构示例：Resume Polish v2.0 单页简历](examples/preview.png)

> 如更偏爱强对比黑底白字标题风格，可在生成时指定使用备选模板 [templates/resume-classic.html](templates/resume-classic.html)。

---

## 隐私与来源说明

- **严格隐私隔离**：本公开仓库只含通用规范、模板、脚本与虚构示例；个人简历、照片、联系方式、衣柜与投递记录一律保存在用户自己的资料目录。
- **来源与原创**：基于 [xupengli406-del/resume-builder](https://github.com/xupengli406-del/resume-builder) 二次开发，逐项对照见 [ATTRIBUTION.md](ATTRIBUTION.md)，许可边界见 [NOTICE.md](NOTICE.md)（MIT 覆盖本仓库原创部分）。内置商务照流程沿用 `american-business-headshot`（许可见 [references/american-business-headshot/LICENSE](references/american-business-headshot/LICENSE)）。
