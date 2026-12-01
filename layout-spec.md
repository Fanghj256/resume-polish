# 版式规格手册

`resume-polish` 的视觉锁定标准。任何编辑必须**沿用 templates/resume.html 内的 CSS 块**，下面的规格是给 agent 校对、给未来重构时还原版式用的，不是手动重新实现版式的指南。

基准样张是一份 GR 方向单页简历：SimSun 正文与标题、Times New Roman 数字、16mm 左右边距、区块标题「中文 | ENGLISH」带整行下划线、空心方形项目符号。

---

## 一、纸张与边距

| 项 | 值 |
| --- | --- |
| 纸张 | A4 (210mm × 297mm) |
| `@page` margin | 0（边距由 `.page` 内 padding 控制） |
| `.page` padding | 顶 12.25mm / 右 16mm / 底 10mm / 左 16mm |
| 内容宽度 | 178mm（210 − 16 × 2） |
| 内容高度 | 274.75mm（297 − 12.25 − 10） |
| 渲染目标 | 严格单页 |

模板在 `.page` 外套一层 `.stage`、内部再包一层 `.doc`：前者只在屏幕上给固定工具栏让位（打印时 `padding:0; zoom:1`），后者是编辑层的可编辑容器。两层都是普通块级 div，不改变版式，编辑层与导出件的关系见 [浏览器内改稿](references/html-editor-layer.md)。

---

## 二、字体与字号

| 元素 | 字号 | 字重 | 行高 |
| --- | --- | --- | --- |
| 正文（body） | 10pt | 400 | 1.42 |
| 姓名（.name） | 19pt | 700 | 1.1 |
| 联系方式（.contact） | 9.5pt | 400 | — |
| Section 标题（.section-title） | 12pt | 700 | 1.25，letter-spacing 0.8pt |
| Section 英文副标题（.section-title .en） | 12pt | 700 | letter-spacing 0 |
| 教育学校（.edu-school） | 11.5pt | 700 | 1.4，letter-spacing 0.5pt |
| 教育专业/学历（.edu-major / .edu-level） | 10pt | 400 | 1.4 |
| 主修课程（.edu-note） | 9.5pt | 400 | 1.5 |
| 项目/工作标题（.item-title） | 11.5pt | 700 | letter-spacing 0.5pt |
| 项目时间（.item-meta / .date） | 9pt | 400 | nowrap |
| 项目角色（.item-meta .role） | 9pt | 700 | nowrap |
| Bullet 正文 | 10pt | 400 | 1.35 |
| Bullet 能力标签（li b） | 10.5pt | 700 | — |

字体栈：`"Times New Roman", "Times", "SimSun", "宋体", "Songti SC", "STSong", "Noto Serif CJK SC", serif`

- 中文落到 SimSun；数字与拉丁字母优先 Times New Roman。
- **标题也是 SimSun 加粗**，不用黑体；浏览器合成的粗体就是基准样张的效果。
- 不用 PingFang、微软雅黑等无衬线字体，也不额外引入网络字体。

---

## 三、配色

| 用途 | 色值 |
| --- | --- |
| 姓名、区块标题、项目标题、能力标签 | `#000` |
| 正文（bullet、教育行） | `#333` |
| 角色（.role） | `#222` |
| 日期（.date） | `#555` |
| 页面背景 | `#fff` |

**排版元素只用黑/白/灰**，不增加彩色文字、边框或装饰。本人照片可保留原色，不必为了配色统一擅自转成黑白。

---

## 四、Section 结构

```
┌─ section ─────────────────────────────┐
│ 教育经历 | EDUCATION                  │
│ ───────────────────────────────────── │ ← 0.75pt 整行下划线
│                                       │
│  内容区（edu-row / item / 技能 bullets）│
└───────────────────────────────────────┘
```

- 区块标题＝中文（12pt 粗）＋ `| ENGLISH`（Times 12pt 粗），间隔 2.5pt。
- 标题下边框 `0.75pt solid #000`，随内容宽度通栏；**不是黑底白字色块**。
- Section 之间间距：`margin-top: 3.5pt`（首个 section 为 0，紧跟页首）。
- 标题与内容间距：`margin-bottom: 2.3pt`。

默认 Section 顺序（固定，不存在的经历可删去，不填虚构内容）：

1. **教育经历 | EDUCATION**：1 行 edu-row（学校 / 专业·学位 / 学历 / 时间）＋ 1 行主修课程。
2. **实习经历 | INTERNSHIP EXPERIENCE**：2–4 个 item，按时间倒序；**篇幅重心在这里**。每段默认 2 条，证据特别充分时最多 3 条。
3. **实践经历 | PROJECTS & PRACTICE**：项目、个人作品、社会实践；按岗位相关性优先，同等相关性按时间倒序。每个项目 1–2 条。
4. **校园经历 | CAMPUS EXPERIENCE**：学生工作、社团、志愿服务；每条 1–2 条 bullet。
5. **技能与补充信息 | SKILLS & ADDITIONAL INFORMATION**：固定四行 bullets（专业技能 / 语言能力 / 荣誉奖项 / 兴趣爱好）。

> **不设「核心优势」区块。** 岗位匹配度靠经历正文自己证明：把篇幅给实习经历，不要用一段概括性的自我评价占掉 3–4 行正文。**也不设「科研经历」**——科研类内容并进「实践经历」，或只在网申附件里提交。
>
> **不写「个人特质/个人优势」行。** 抗压、责任心强、学习能力强这类自评没有证据，不占版面；确实要证明的软素质放进经历正文。

---

## 五、关键栅格

### Header

```
display: flex
justify-content: space-between
align-items: flex-start
margin-bottom: 3.8pt
无下边框（第一条横线是教育区块标题的下划线）
```

左侧：姓名（19pt 粗） + 联系方式（手机 | 邮箱，9.5pt，竖线两侧各 4.5pt）。

> **页首不放「意向岗位」行**：岗位名只用于文档 `<title>`，正文里不写求职意向。

> 页首带（姓名/联系方式/照片）从紧：它是入口不是内容，省下的高度留给正文；不要为“看起来饱满”拉大页首。

### 有照片时的页首

- 有合适本人照片时默认放入简历；用户明确不要照片，或岗位要求匿名/无照片时优先服从。
- 照片**绝对定位在右上角**：距页顶 5mm、距右页边 16mm，尺寸 **21 × 28mm（3:4）**。照片底边正好落在教育区块标题的下划线上方，这是基准样张的版式特征。
- 用 `object-fit: cover; object-position: center top` 等比例裁切，完整保留头顶、面部和适当肩部；禁止拉伸。
- 照片不占正文宽度：页首左侧 `max-width: calc(100% - 25mm)`，正文从左边距起排。
- 原图完整保留；把所选图作为简历项目内相对路径依赖（如 `assets/portrait.jpg`），不要依赖临时剪贴板路径或易失效的远程图片链接。已有合适成片时直接复用；缺少成片时按内置证件照流程制作，严格保持本人面部特征。照片不写入 Skill 或公开仓库。
- 导出后同时检查整页可读性和实际 PDF 内的照片：图片已嵌入，不破图、不变形、不遮挡姓名/联系方式，仍为单页 A4。

### 教育经历 edu-row

```
display: flex
justify-content: space-between
align-items: baseline
gap: 12px
教育字段：display: flex; flex-wrap: wrap; column-gap: 12px
```

学校（11.5pt 粗） / 专业·学位（10pt） / 学历依次排列，字段间 12px；时间靠右（9pt `#555`）。**不要写死列宽**——学校名长短差异大，固定 57pt 会让长校名压到专业上。
下一行 `主修课程：…`（9.5pt `#333`，左对齐，无项目符号）。

### 项目/工作 item-head

```
display: flex
justify-content: space-between
align-items: baseline
margin-bottom: 2.25pt
```

左：item-title（11.5pt 粗 `#000`）
右：item-meta = `<span class="role">角色</span><span class="date">时间</span>`（角色 9pt 粗 `#222`，与时间间距 6.5pt，时间 9pt `#555`）

### Bullets

```
list-style: none
li { padding-left: 9.75pt; line-height: 1.35; text-align: justify; }
li::before {
  left: 2.9pt; top: 0.6em;
  width: 0; height: 0;
  border: 0.75pt solid #000;
  transform: translateY(-50%);
}
```

**空心方形项目符号**，不是实心方块、不是圆点。标签 `<b>标签：</b>` 用 10.5pt 粗体 `#000`，后接 10pt 正文。

### 技能与补充信息

固定四行，仍用 `ul.bullets.skills`：

```
专业技能：…
语言能力：…
荣誉奖项：…
兴趣爱好：…
```

- 行距比经历 bullet 略松：`ul.bullets.skills { margin-top: 0.75pt }`、`li { line-height: 1.42 }`。
- 标签后直接跟内容，**没有固定标签列**，所以不会出现「冒号后空一大截」的问题。
- 没有的整行删掉；不把「个人特质/个人优势」加回来。

---

## 六、渲染参数（render_pdf.mjs 锁死）

```js
viewport: { width: 1240, height: 1754 }
deviceScaleFactor: 2
emulateMedia: 'print'
pdf: {
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' }
}
```

`preferCSSPageSize: true` 让 `@page { size: A4; margin: 0 }` 生效，避免 Playwright 自动加 margin。

---

## 七、单页容量：同时检查留白与溢出

“一页”只是页数要求。内容要清晰、充分地证明岗位匹配度；不能把半页材料直接当作完成，也不追求把每个空隙塞满。

### 余量口径

浏览器编辑层右上角的「只剩 Xmm」与 `scripts/measure_layout.mjs` 同一个算法：

```
余量 = 297 −（内容底 − 页面顶 + 10mm 底边距）
```

`render_pdf.mjs` 写进 `layout-check.json` 的 `bottomSpaceMm` 是「内容底到纸张底」，含那 10mm 底边距，比上面的余量多 10mm。判断“还能加多少”看编辑层或量尺脚本，不要把 `bottomSpaceMm` 当余量，否则会以为还剩 12mm 而实际只有 2mm。

### 明显留白时

- 结合整页预览与实际 PDF 检查最后一行的位置，不用 `.page` 高度判断内容是否充足，因为容器本身可能已设为 A4 高度。
- 正文终点距页面底部超过约 25mm，可作为复查提示（包括固定 10mm 底边距），不是必须填到的硬指标；更关键的是是否仍有目标岗位相关、已确认却未写入的经历。
- 优先扩充实习经历中的本人行动、判断、协同和已知结果/跟进；再考虑加入另一项能证明不同岗位能力的真实项目，遵循 `style-guide.md` 的“让核心项目写充分”部分。
- 不靠放大字号、行距、区块间距或照片填满；也不增加重复技能、泛化形容词和无依据的数据。
- 证据已经充分或没有更多可靠材料时允许留白，简要说明限制；不能把填页压力转成编造经历。

### 溢出时

按修改风险**从低到高**：

1. 缩短最长 bullet 一句话（最安全）。
2. 删掉某个项目的尾条 bullet（中等风险）。
3. 合并两段相邻的短实习（影响经历完整性）。
4. ⚠️ **绝不要** 改字号、行高、margin、padding —— 一改全盘版式都要重新校对。

---

## 八、视觉 QA checklist

```
- [ ] 实际 PDF 仍为单页 A4，未仅凭浏览器截图判断
- [ ] 页面无明显未利用空间，或已确认没有可补充的相关证据
- [ ] 实习经历充分呈现岗位相关行动，没有重复凑字或修改版式填页
- [ ] Header 左右两端对齐；有合适照片时已采用含照片页首，或有明确省略依据
- [ ] 页首没有「意向岗位」行（岗位名只出现在文档标题）
- [ ] 所选照片身份与版本正确，实际 PDF 已嵌入，裁切自然且无拉伸/遮挡
- [ ] 每个 section 标题都是「中文 | ENGLISH」＋ 0.75pt 整行下划线（不是黑底色块）
- [ ] 正文是 SimSun + Times New Roman，没有混入无衬线字体
- [ ] bullet 是空心方形，不是实心方块或圆点
- [ ] 所有 item 的"角色 + 时间"都对齐右侧
- [ ] 技能与补充信息是四行 bullets（专业技能／语言能力／荣誉奖项／兴趣爱好），没有「个人特质」行
- [ ] 文字与装饰保持黑/白/灰；照片允许保留原色
- [ ] 没有任何 {{占位符}} 漏渲染
- [ ] 交付的 HTML 编辑层可用：工具栏出现、余量有读数、打印预览里没有工具栏
```