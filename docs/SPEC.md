# 小组宝 HistioPal · 组织细胞肿瘤工作台规格说明书（SPEC v0.1）

- **项目标识**：`@xyb-community/histiocytic-neoplasms-workbench`
- **品牌名称**：小组宝 HistioPal（组织细胞肿瘤工作台）
- **病种范围**：组织细胞肿瘤（Histiocytic Neoplasms：朗格汉斯细胞组织细胞增生症 Langerhans Cell Histiocytosis LCH / Erdheim-Chester 病 ECD / Rosai-Dorfman 病 RDD / 幼年黄色肉芽肿 JXG / 组织细胞肉瘤 HS；NCCN #33）
- **版本与日期**：v0.1.0 · `2026-11-25`
- **研究与临床核实声明**：**0 患者访谈 / 0 临床审核**。本文档中的所有临床字段、受累器官分型口径、指标分组与治疗事件结构均基于公开指南（NCCN Histiocytic Neoplasms、Histiocyte Society LCH/ECD/RDD 共识、WHO 第 5 版造血与淋巴组织肿瘤分类）与文献整理，尚未经过真实患者访谈与血液科/内分泌科/骨科临床医师审校，所有结论须标注「待核实/以主治医生为准」。

---

## 1. 问题、目标用户与最小闭环

### 1.1 目标用户
- **核心用户**：组织细胞肿瘤（LCH / ECD / RDD）患者本人（含成人及青少年/儿童患者的授权家庭成员）。
- **次要用户**：获患者授权的家属或照护者（协助记录全身 PET-CT 病灶 SUVmax、血浆游离 DNA BRAF VAF%、中枢性尿崩症相关的晨尿渗透压与血钠、肾功能 eGFR、去氨加压素 DDAVP 用药日志及跨科复诊清单）。

### 1.2 核心痛点与最小闭环
组织细胞肿瘤是一组起源于单核-巨噬细胞或树突状细胞谱系的克隆性髓系肿瘤，常携带 MAPK 通路（`BRAF V600E`、`MAP2K1` 等）激活突变，可累及骨骼、垂体/下丘脑、肺、心血管、肾周、肝、脾与骨髓等多个系统。患者常在血液科、内分泌科（中枢性尿崩症/垂体柄增粗）、骨科、肾内科与核医学科多学科随访，面临：
1. **代谢影像与分子微小残留分散**：全身 `18F-FDG PET-CT` 最活跃病灶的 `SUVmax` 与外周血 `cfDNA BRAF VAF%` 分散在不同时期的报告单中，难以与靶向药（维莫非尼/达拉非尼/考比替尼/曲美替尼/芦沃美替尼）或化疗（克拉屈滨/阿糖胞苷）周期直观对照；
2. **内分泌与肾脏多器官管理繁琐**：约 20%–50% 的 LCH/ECD 患者可伴垂体受累与中枢性尿崩症（需长期服用去氨加压素 DDAVP 并监测晨尿渗透压 `URINE_OSM`、血钠 `SERUM_NA` 与 24 小时出入量），而 ECD 双肾周受累或靶向/化疗期间又需密切随访 `eGFR`、炎症指标 `CRP` 与血红蛋白 `HB`；
3. **骨痛、多饮多尿与靶向药不良反应混杂**：骨痛/疲乏自评、皮疹光敏与关节痛缺乏与客观化验分离但时间轴对齐的本机记录工具。

**最小闭环**：
`选择本地资料目录 → 录入/核对医生确认的亚型（LCH/ECD/RDD）、免疫组化（CD1a/Langerin/CD68/CD163/S100/Cyclin D1）、MAPK 分子分型与受累器官原话 → 登记 4 组 8 项核心指标并生成多指标归一化一图秀 → 记录 BRAF/MEK 靶向、克拉屈滨/阿糖胞苷化疗与 DDAVP 替代治疗及垂体尿崩肾保护专护 → 基于已确认档案字段检索 44 条活动临床试验（三态+粗筛符合度） → 导出多学科复诊问题清单（严格隔离私密感受）`

---

## 2. 明确不做（边界清单）

1. **不做诊断与危险器官分型判定**：工作台只原样保存医生给出的病理亚型（LCH / ECD / RDD）、免疫组化（CD1a / Langerin[CD207] / S100 / CD68 / CD163 / OCT2 / Cyclin D1）、分子突变（`BRAF V600E`、`BRAF` 缺失插入、`MAP2K1`、`ALK`、`NTRK`、`CSF1R`）以及单系统/多系统受累器官原话，不根据指标自动推导分型或提示「复发/进展」。
2. **不做预后预测与疗效推荐**：不出现「预后好/差」「恶性程度高」「推荐方案」「首选药物」「治愈率/生存期」等判读或推荐文案。
3. **不做临床试验入组资格判定**：试验匹配仅输出三态对照（`匹配` / `不匹配` / `待确认（需核）`）与展示层粗筛符合度（`pct`，可对照项 `< 2` 时为 `null`；健康人群专收或预防性疫苗硬性排除 `pct: 0`），并固定声明「不是入组资格，以官方登记页与研究医生确认为准」；严禁落库 `eligible` 列或 `match_score` 综合分。
4. **不做 DDAVP 或靶向药调量指导**：中枢性尿崩症的去氨加压素剂量调整及低钠/高钠血症处理高度依赖内分泌科医生评估，工作台仅记录客观尿渗透压、血钠与出入量，不给出加减量建议。
5. **不上传私密记录**：私密感受与情绪日记严格隔离在本地私密空间，不参与 AI 对话上下文默认注入，也不进入复诊导出清单。

---

## 3. 架构方案与布局 ADR

- **宿主模式**：DSH Desktop `business-first` 布局，业务区默认占宽 `65%`（`businessWidth: 0.65`），右侧为 DSH 原生 AI 对话面板（默认 `35%`，可调范围 `25%–45%`）。
- **本机优先（Local-First）**：所有患者档案、指标时序、治疗事件、垂体尿崩与肾保护专护日志、收藏试验与复诊清单均存储于用户选定的本机资料目录（SQLite / JSON），离线可用。
- **随包界面与静态路由**：构建产物随包发布于 `public/`，`lib/client.js` 通过 `UI_ENTRY` 以 iframe 挂载完整工作台界面，`dsh/index.js` 注册 API 路由与 UI 静态前缀路由。
- **DSH 原生 AI 对话入口与面板**：全局顶栏提供「AI 对话 / 打开 AI 对话」入口；`src/client.js` 直接挂载原生 `conversation` 节点并支持独立隐藏/重开且不丢失当前表单、筛选或滚动状态；CustomFrame 形态下使用宿主分隔器调宽，不自制假聊天窗冒充原生 Agent。

---

## 4. 功能范围（9 大一级菜单 · 26 条叶子路由）

| 一级菜单 | 叶子路由（共 26 条） | 核心职责 |
|---|---|---|
| 1. 总览 | 首页总览、疾病概要（整页四段） | 关键指标卡片、近期事件、复诊倒计时、四段合规疾病概要 |
| 2. 档案与分型 | 基本档案、病理与 MAPK 分子分型、受累器官与医生原话 | 亚型（LCH/ECD/RDD）、CD1a/Langerin/S100/CD68、BRAF V600E/MAP2K1、单系统/多系统受累器官原话 |
| 3. 指标与一图秀 | 4 组 8 项指标录入、一图秀趋势、影像与化验单归档 | `PET_SUVMAX` / `CFDNA_VAF` / `CRP` / `URINE_OSM` / `SERUM_NA` / `EGFR` / `HB` / `HISTIO_BONE_PAIN` 归一化联动 |
| 4. 治疗历程 | MAPK 靶向治疗、化疗与免疫调节、局部与内分泌替代治疗 | 维莫非尼/达拉非尼/考比替尼/曲美替尼/芦沃美替尼、克拉屈滨/阿糖胞苷/来那度胺、局部骨放疗/刮除及 DDAVP |
| 5. 垂体与多器官专护 | 尿崩症出入量与血钠日志、骨痛与靶向不良反应自评、肾周与心肺随访提醒 | DDAVP 服药记录、24h 饮水尿量平衡、光敏皮疹/关节痛护理、肾积水/支架复查记录 |
| 6. 临床试验 | 试验建档核对、活动试验检索与三态匹配、已收藏试验 | 对接 `research/histiocytic/` 44 条真实活动快照（2026-11-25），三态对照 + 评分方块 + 收藏 |
| 7. 复诊准备 | 复诊问题清单、病历摘要导出、私密感受（隔离区） | 按血液科/内分泌科/骨科多学科复诊整理问题；私密感受默认隔离不导出 |
| 8. 资料与中心 | 本地资料目录、检查报告导入、医院与多学科通讯录 | 本地目录切换与健康状态、PET-CT/NGS/内分泌化验单结构化核对 |
| 9. 设置 | 工作台设置、临床参考包状态、数据备份与清理 | 数据目录路径、快照版本/日期展示、导出备份与 Demo 清理 |

---

## 5. 核心指标体系（4 组 8 项）

| 分组 | 指标键 / 名称 | 单位 / 范围 | 说明（仅记录客观值或自评，不做诊断） |
|---|---|---|---|
| 代谢影像与分子负荷组 | `PET_SUVMAX`（全身 PET-CT 病灶 SUVmax） | SUV（如 1.0–25.0） | 全身 18F-FDG PET-CT 报告中主病灶最大标准摄取值原话，评估代谢活性变化 |
| 代谢影像与分子负荷组 | `CFDNA_VAF`（血浆 cfDNA BRAF/MAPK VAF%） | %（如 0.00–15.00%） | 外周血游离 DNA 数字 PCR 或 NGS 检出的突变等位基因频率百分比 |
| 炎症与造血监测组 | `CRP`（C 反应蛋白） | mg/L | 全身炎症反应监测指标（ECD 与多系统 LCH/RDD 常见随访项） |
| 炎症与造血监测组 | `HB`（血红蛋白） | g/L | 血液常规造血功能与慢性病贫血监测项 |
| 垂体尿崩与水盐组 | `URINE_OSM`（晨尿渗透压） | mOsm/kg | 中枢性尿崩症与 DDAVP 替代期间尿液浓缩能力客观指标 |
| 垂体尿崩与水盐组 | `SERUM_NA`（血清钠） | mmol/L | 监测 DDAVP 用药期间低钠或高钠血症风险的核心电解质指标 |
| 肾脏器官功能组 | `EGFR`（估算肾小球滤过率 eGFR） | mL/min/1.73m² | 肾周纤维化（ECD「毛肾」征）或靶向/化疗期间肾功能保护监测项 |
| 症状与生活质量自评组 | `HISTIO_BONE_PAIN`（骨痛与多饮疲乏自评） | 0–10 分（NRS 离散节点） | 患者对长骨/颅骨疼痛及多饮夜尿影响睡眠程度的综合自评（一图秀离散节点呈现） |

---

## 6. 外部信息与临床试验数据合同

- **临床试验快照**：`research/histiocytic/` 四件套（`manifest.json`, `trials.jsonl`, `trials.sqlite`, `SUMMARY.md`）及 `research/trials-snapshot.json`。
- **抓取来源与时点**：ClinicalTrials.gov API v2，快照日期 `2026-11-25`，检索式 4 组（`Langerhans Cell Histiocytosis`、`Erdheim-Chester Disease`、`Rosai-Dorfman Disease`、`Histiocytic Neoplasm`），仅保留活动 4 态（`RECRUITING` / `NOT_YET_RECRUITING` / `ACTIVE_NOT_RECRUITING` / `ENROLLING_BY_INVITATION`），排除健康受试者专收、预防性疫苗及单纯噬血细胞综合征（HLH），有效入库 **44 条**（含中国/港澳台研究中心 **13 条**）。
- **核实边界**：静态快照固定标注「未核实（静态快照 2026-11-25）」，任何字段冲突、过期或状态变更均以 ClinicalTrials.gov 官方页面及主治医生核实为准。

---

## 7. 疾病概要唯一源与固定出口句登记

- 疾病概要内容唯一源为 `prototypes/v0.1/primer-data.js` 与 `public/primer-data.js`（四段固定 ID：`definition` / `evidence` / `landscape` / `trend`，四段均附可核查 `sources`）。
- 本病种属于肿瘤病种，治疗全景（`landscape`）末条固定出口句登记采用肿瘤标准句：
  > 以上是文献与指南里列出的手段，按病期与线序排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。

---

## 8. 验收与发布基线

- **自动化门禁**：`check-frontend-syntax.mjs`、`check-css-classes.mjs`（未定义类 ≤ 2）、`check-trial-snapshot.mjs`、`check-trial-chain.mjs`、`check-trial-matching.mjs`、`check-conformance.mjs`、`check-wording.mjs`、`check-derivative-leftovers.mjs`、`check-placeholder-free.mjs` 全绿。
- **浏览器探针**：`probe-histiocytic-m2.mjs`、`probe-disease-primer.mjs`、`probe-page-view.mjs` 全绿。
- **视觉截图与打包**：产出 10 张 `docs/shots/v0.1/` 截图并在 `README.md` 展示，`npm pack` 生成 `xyb-community-histiocytic-neoplasms-workbench-0.1.0.tgz`。
