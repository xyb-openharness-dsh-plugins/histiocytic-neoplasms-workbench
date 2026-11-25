/* 组织细胞肿瘤（Histiocytic Neoplasms: LCH / ECD / RDD · 小组宝 HistioPal · NCCN #33）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患者/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * 组织细胞肿瘤数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分期类、评分分级类、线序类、疗效类或入选资格类列名；
 *   B. 病理活检、免疫组化（CD1a/Langerin/CD207/S100/CD68/CD163/Factor XIIIa）、BRAF V600E/MAP2K1/MAPK 分子检测与受累器官清单仅在 histio_pathology 原文照录，严禁系统推算；
 *   C. PET_SUVMAX、CFDNA_VAF、CRP、URINE_OSM、SERUM_NA、EGFR、HB 与骨痛多饮自评仅存客观数值与检验单自带参考区间，不作自动判定；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 单系统骨/垂体 LCH · 尿崩随访 / 多系统 ECD BRAF V600E+ · 维莫非尼+考比替尼）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 活检确诊或靶向/化疗启治锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「右股骨活检确诊 LCH 与 DDAVP 启治」「ECD BRAF V600E 维莫非尼+考比替尼起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- tumor_molecular / inflammation_blood / pituitary_water / renal_symptom
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（数值平滑曲线） / discrete_node（分类自评只画节点不连线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct（检验类百分比） / abs（电解质与症状绝对差值）
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE v5.0 条目（如 骨痛 / 低钠血症 / 光敏性皮疹 / QTc 延长），无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

/* 化验与影像代谢监测时序：可比组 = care_phase + method + org + unit，不做跨组合并 */
CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 初诊基线 / DDAVP与化疗期 / 维莫非尼+考比替尼期 / 减量维持随访期
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本，与 value 可并存或二选一
  unit          TEXT,
  ref_low       REAL,            -- 本张检验单自带参考下限
  ref_high      REAL,            -- 本张检验单自带参考上限
  method        TEXT,            -- 18F-FDG PET-CT / ddPCR液体活检 / 免疫比浊法 / 冰点渗透压法 / 离子选择电极 / CKD-EPI / 自评记录
  org           TEXT,            -- 检验机构或「本人自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、组织细胞肿瘤专属临床实体（7） ---------- */

/* 1. 病理活检、免疫组化（CD1a/Langerin/S100/CD68/FXIIIa）、MAPK 分子检测与受累器官原话 */
CREATE TABLE IF NOT EXISTS histio_pathology (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key            TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date          TEXT,            -- 活检/分子病理报告日期
  biopsy_site            TEXT NOT NULL,   -- 如 右侧股骨近端溶骨病灶活检 / 腹膜后肾周纤维脂肪组织穿刺活检
  histology_text         TEXT NOT NULL,   -- 组织学描述原话
  subtype_text           TEXT,            -- 病历原话亚型（如 朗格汉斯细胞组织细胞增生症 LCH / Erdheim-Chester 病 ECD / Rosai-Dorfman 病 RDD）
  ihc_panel_text         TEXT,            -- 免疫组化原话（如 CD1a+、Langerin/CD207+、S100+；或 CD68+、CD163+、Factor XIIIa+、CD1a-）
  mapk_mutation_text     TEXT,            -- 分子检测原话（如 BRAF V600E 突变阳性 / MAP2K1 框内缺失 / ARAF / KRAS / NRAS）
  braf_v600e_status      TEXT,            -- positive / negative / not_tested
  organ_involvement_text TEXT,            -- 病历原话照录受累器官分布（骨/垂体柄/肾周/主动脉/心脏/CNS 等，工作台绝不推算）
  pathology_org          TEXT,
  report_ref             TEXT,
  is_private             INTEGER NOT NULL DEFAULT 0,
  ver                    INTEGER NOT NULL DEFAULT 1,
  superseded_by          INTEGER,
  created_on             TEXT
);

/* 2. FDG PET-CT 代谢负荷、血浆 cfDNA 与多器官随访评估记录 */
CREATE TABLE IF NOT EXISTS organ_pet_assessments (
  id                          INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key                 TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on                 TEXT NOT NULL,
  timepoint_label             TEXT NOT NULL,   -- baseline / month_3 / month_6 / month_12 / followup
  pet_suvmax                  REAL,            -- 靶病灶最大 SUVmax
  cfdna_vaf_pct               REAL,            -- 同期血浆 cfDNA BRAF V600E VAF（%）
  bone_lesion_text            TEXT,            -- 骨骼溶骨或长骨对称性硬化影像原话
  pituitary_cns_text          TEXT,            -- 垂体柄/鞍区/小脑 MRI 原话
  perirenal_cardiac_text      TEXT,            -- 肾周包绕/主动脉/右房假瘤影像原话
  doctor_note_verbatim        TEXT,            -- 血液科/肿瘤科病历原话照录（不自动判定深度）
  scan_org                    TEXT,
  note                        TEXT,
  is_private                  INTEGER NOT NULL DEFAULT 0,
  ver                         INTEGER NOT NULL DEFAULT 1,
  superseded_by               INTEGER,
  created_on                  TEXT
);

/* 3. BRAF/MEK 靶向（维莫非尼/考比替尼/曲美替尼/达拉非尼）、化疗（克拉屈滨/阿糖胞苷）与 DDAVP 替代治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- braf_inhibitor / mek_inhibitor / braf_mek_combo / cladribine / cytarabine / ddavp / steroid_local / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道，如 维莫非尼+考比替尼 / 克拉屈滨化疗 / DDAVP 去氨加压素）
  regimen_text     TEXT,              -- 完整方案原话（如 维莫非尼 480mg bid + 考比替尼 40mg qd d1-21/28d）
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  cycle_count      INTEGER,           -- 疗程/周期数
  cumulative_note  TEXT,              -- 减量/停药或给药要点备注（如 光敏皮疹减量至 480mg bid、定期查 QTc/眼底）
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 长期维持中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 垂体中枢性尿崩症（DI）与水电解质平衡随访日志 */
CREATE TABLE IF NOT EXISTS pituitary_di_logs (
  id                 INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key        TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on          TEXT NOT NULL,
  urine_vol_24h_ml   INTEGER,         -- 24 小时尿量（mL）
  urine_osm_val      REAL,            -- 晨尿渗透压（mOsm/kg）
  serum_na_val       REAL,            -- 血钠（mmol/L）
  nocturia_count     INTEGER,         -- 夜尿次数（次/夜）
  thirst_level       INTEGER,         -- 口渴多饮自评（0–4）
  ddavp_dose_text    TEXT,            -- 当日去氨加压素（DDAVP）口服/喷雾剂量原话
  hyponatremia_flag  INTEGER DEFAULT 0, -- 是否出现低钠提示（<135 mmol/L 或头晕恶心水中毒征兆，0 否 / 1 是）
  note               TEXT,
  is_private         INTEGER NOT NULL DEFAULT 0,
  ver                INTEGER NOT NULL DEFAULT 1,
  superseded_by      INTEGER
);

/* 5. BRAF/MEK 靶向药物安全随访（光敏皮疹/皮肤鳞癌筛查、QTc、LVEF、眼底视网膜） */
CREATE TABLE IF NOT EXISTS mapk_safety_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on          TEXT NOT NULL,
  regimen_drug_text    TEXT,            -- 维莫非尼 / 考比替尼 / 曲美替尼 / 达拉非尼
  qtc_ms               INTEGER,         -- 心电图 QTc 间期（ms）
  lvef_pct             REAL,            -- 超声心动图 LVEF（%）
  rash_photosens_flag  INTEGER DEFAULT 0, -- 光敏皮疹、角化棘皮瘤或皮肤结节（0 否 / 1 是）
  arthralgia_flag      INTEGER DEFAULT 0, -- 关节痛/肌痛/乏力（0 否 / 1 是）
  ocular_symptom_flag  INTEGER DEFAULT 0, -- 视物模糊/闪光感/中心性浆液性视网膜病变提示（0 否 / 1 是）
  dose_adjust_note     TEXT,            -- 防晒护理、皮肤科/眼科随访与剂量调整原话
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 6. 骨骼痛、肾周包绕（肾保护）与心血管随访日志 */
CREATE TABLE IF NOT EXISTS bone_renal_cardiac_logs (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on           TEXT NOT NULL,
  bone_pain_level     INTEGER,         -- 骨痛与多饮多尿困扰自评（0–4 离散节点）
  pain_site_text      TEXT,            -- 疼痛部位（如 双侧胫骨/股骨远端深部钝痛 / 颅骨/肋骨压痛）
  egfr_val            REAL,            -- 估算肾小球滤过率 eGFR（mL/min/1.73m²）
  bp_systolic         INTEGER,         -- 收缩压（mmHg，肾血管受压关注）
  bp_diastolic        INTEGER,         -- 舒张压（mmHg）
  edema_dyspnea_flag  INTEGER DEFAULT 0, -- 下肢水肿、气促或心包积液症状（0 否 / 1 是）
  imaging_note        TEXT,            -- 肾周包绕、输尿管支架或骨骼 X 线/CT 随访原话
  note                TEXT,
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 7. 去氨加压素（DDAVP）与垂体前叶激素替代随访日志 */
CREATE TABLE IF NOT EXISTS ddavp_endocrine_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on            TEXT NOT NULL,
  ddavp_schedule_text  TEXT,            -- 去氨加压素剂型与频次（如 弥凝 0.05mg 早 + 0.1mg 睡前）
  cortisol_acth_text   TEXT,            -- 晨 8 点皮质醇/ACTH 与应激加量提示原话
  thyroid_ft4_text     TEXT,            -- 游离 T4/TSH（中枢性甲减随访原话）
  sex_hormone_text     TEXT,            -- 性腺轴/泌乳素/IGF-1 随访原话
  missed_dose_flag     INTEGER DEFAULT 0, -- 近期是否漏服或出现夜间多尿反弹（0 否 / 1 是）
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

/* 私密与心理感受日志（缺省 is_private=1，强隔离） */
CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / fatigue_pain / di_anxiety / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 罕见病确诊焦虑 / 夜间起夜与控水压力 / 长期靶向药经济与副作用负担 / 照护沟通
  body          TEXT NOT NULL,
  author        TEXT,            -- 本人 / 家属
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* 复诊准备条目与问题清单 */
CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 PET SUVmax 变化 / 血钠与晨尿渗透压 / 维莫非尼 QTc 与眼底复查）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 临床试验匹配线索与本地收藏（pct 只在展示层计算） */
CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,          -- JSON 数组：逐条判据三态证据链
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

/* 患者/照护者看法（恒不为结论） */
CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（8） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 活检与免疫组化 / BRAF与MAPK分子病理 / PET-CT代谢影像 / 垂体MRI与尿渗透压 / 肾功心电与眼底随访
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0, -- 核对采用才置 1；未采用不进事实层
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_histio_pathology_profile ON histio_pathology(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_organ_pet_profile ON organ_pet_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_pituitary_di_profile ON pituitary_di_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_mapk_safety_profile ON mapk_safety_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_bone_renal_cardiac_profile ON bone_renal_cardiac_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_ddavp_endocrine_profile ON ddavp_endocrine_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
