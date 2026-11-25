/* 组织细胞肿瘤（Histiocytic Neoplasms: LCH / ECD / RDD · 小组宝 HistioPal · NCCN #33）演示数据
 * 全部为虚构合成示例（0 患者访谈 · 0 临床审核），用于交互演示与单元测试；
 * 档案 A（林书禾）：单系统骨/垂体朗格汉斯细胞组织细胞增生症（LCH）刚确诊伴中枢性尿崩症，去氨加压素（DDAVP）替代与克拉屈滨随访；
 * 档案 B（顾远山）：多系统 Erdheim-Chester 病（ECD · BRAF V600E 阳性），维莫非尼 + 考比替尼长期随访。
 */
;(function (global) {
  'use strict'

  var METRIC_GROUPS = [
    { key: 'tumor_molecular', title: '代谢负荷与分子监测' },
    { key: 'inflammation_blood', title: '炎症活动与血象' },
    { key: 'pituitary_water', title: '垂体尿崩与水电解质' },
    { key: 'renal_symptom', title: '肾功监测与骨痛多饮自评' }
  ]

  var METRIC_DEFS = [
    {
      key: 'PET_SUVMAX', title: 'FDG PET-CT 最大标准摄取值（SUVmax）', shortTitle: 'PET SUVmax',
      category: 'tumor_molecular', catTitle: '代谢负荷与分子监测',
      unit: 'SUV', decimals: 1, chartMode: 'curve', changeMode: 'pct',
      color: '#8c3b4a', ctcaeTerm: null,
      refNote: '靶病灶 FDG 代谢活性指标；建议在同一核医学中心同设备条件下对照连续变化趋势'
    },
    {
      key: 'CFDNA_VAF', title: '血浆 cfDNA BRAF VAF%', shortTitle: 'cfDNA VAF%',
      category: 'tumor_molecular', catTitle: '代谢负荷与分子监测',
      unit: '%', decimals: 2, chartMode: 'curve', changeMode: 'pct',
      color: '#b35d6a', ctcaeTerm: null,
      refNote: '液体活检 ddPCR/NGS 检出 BRAF V600E 变异等位基因频率（0.00% 表示低于检测下限）；供医生对照分子负荷'
    },
    {
      key: 'CRP', title: 'C-反应蛋白（CRP）', shortTitle: 'C-反应蛋白 CRP',
      category: 'inflammation_blood', catTitle: '炎症活动与血象',
      unit: 'mg/L', decimals: 1, chartMode: 'curve', changeMode: 'pct',
      color: '#a6522e', ctcaeTerm: null,
      refNote: '参考区间 0.0–5.0 mg/L；反映全身炎症活动与病灶代谢波动，需结合感染排查综合理解'
    },
    {
      key: 'HB', title: '血红蛋白（Hb）', shortTitle: '血红蛋白 Hb',
      category: 'inflammation_blood', catTitle: '炎症活动与血象',
      unit: 'g/L', decimals: 0, chartMode: 'curve', changeMode: 'pct',
      color: '#6d4c7d', ctcaeTerm: '贫血',
      refNote: '成人参考 115–175 g/L（按性别区分）；追踪慢性病贫血或克拉屈滨化疗后骨髓恢复情况'
    },
    {
      key: 'URINE_OSM', title: '晨尿渗透压（Urine Osmolality）', shortTitle: '晨尿渗透压',
      category: 'pituitary_water', catTitle: '垂体尿崩与水电解质',
      unit: 'mOsm/kg', decimals: 0, chartMode: 'curve', changeMode: 'pct',
      color: '#3d6b7d', ctcaeTerm: null,
      refNote: '参考区间 300–900 mOsm/kg；中枢性尿崩症未控制时常 <300 mOsm/kg，用 DDAVP 替代后逐步回升'
    },
    {
      key: 'SERUM_NA', title: '血钠（Na+）', shortTitle: '血钠 Na+',
      category: 'pituitary_water', catTitle: '垂体尿崩与水电解质',
      unit: 'mmol/L', decimals: 1, chartMode: 'curve', changeMode: 'abs',
      color: '#4f6b82', ctcaeTerm: '低钠血症 / 高钠血症',
      refNote: '参考区间 137.0–147.0 mmol/L；使用 DDAVP 期间需防过量饮水致低钠（<135 mmol/L），漏服则防高钠脱水'
    },
    {
      key: 'EGFR', title: '估算肾小球滤过率（eGFR）', shortTitle: '肾小球滤过率 eGFR',
      category: 'renal_symptom', catTitle: '肾功监测与骨痛多饮自评',
      unit: 'mL/min', decimals: 0, chartMode: 'curve', changeMode: 'pct',
      color: '#2d7d6b', ctcaeTerm: '肾功能异常',
      refNote: '常规参考 ≥90 mL/min/1.73m²；ECD 腹膜后肾周包绕与靶向药随访中需持续监测肾功能保护'
    },
    {
      key: 'HISTIO_BONE_PAIN', title: '骨痛与多饮多尿困扰自评', shortTitle: '骨痛多饮自评',
      category: 'renal_symptom', catTitle: '肾功监测与骨痛多饮自评',
      unit: '级', decimals: 0, chartMode: 'discrete_node', changeMode: 'abs',
      color: '#b36b12', ctcaeTerm: '骨痛 / 多尿',
      refNote: '0 无不适 · 1 轻度隐痛或偶有口渴 · 2 中度骨痛/夜尿 2–3 次 · 3 影响睡眠需止痛或夜尿频繁 · 4 剧痛/明显头晕恶心需急诊评估（仅画离散节点）'
    }
  ]

  var TRIAL_SNAPSHOT_META = {
    snapshotDate: '2026-11-25',
    source: 'ClinicalTrials.gov API v2',
    total: 44,
    recruiting: 25,
    chinaCount: 13,
    honestyNote: '登记状态一律「未核实」；是否可入组需人工核对官方登记页与主诊医生核实；健康人群/预防性疫苗试验已做硬性排除。'
  }

  var TRIAL_SAMPLES = [
    {
      recordId: 'CTGOV:NCT07187193',
      nctId: 'NCT07187193',
      title: '低剂量阿糖胞苷联合沙利度胺治疗初治成人朗格汉斯细胞组织细胞增生症（LCH）的临床研究',
      fullTitle: 'Efficacy and Safety of Low-Dose Cytarabine Combined With Thalidomide in Adult Patients With Untreated LCH',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2'],
      conditions: ['Langerhans Cell Histiocytosis'],
      interventions: ['Cytarabine (Ara-C)', 'Thalidomide (100mg)'],
      countries: ['China'],
      hasChinaSite: true,
      isHistioSpecific: true,
      purposeSummary: '评估低剂量阿糖胞苷联合沙利度胺在初治成人 LCH 患者中的病灶控制与耐受性。',
      routeSummary: '皮下注射（阿糖胞苷）联合每日口服（沙利度胺）',
      regimenSummary: '成人初治 LCH 方案；重点核对年龄、既往未接受系统治疗、血常规与周围神经基线入排标准。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT07187193',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT05786924',
      nctId: 'NCT05786924',
      title: 'S241656 单药或联合曲美替尼治疗 RAS/MAPK 突变阳性肿瘤（含组织细胞肿瘤与 BRAF V600E）I/II 期研究',
      fullTitle: 'Phase 1/2 Trial of S241656 in Selected RAS/MAPK Mutation- Positive Malignancies',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1', 'PHASE2'],
      conditions: ['Histiocytic Neoplasm', 'Histiocytosis', 'BRAF V600E', 'Recurrent Histiocytic and Dendritic Cell Neoplasm'],
      interventions: ['S241656', 'Trametinib'],
      countries: ['China', 'Hong Kong', 'United States', 'United Kingdom', 'France', 'Japan'],
      hasChinaSite: true,
      isHistioSpecific: true,
      purposeSummary: '探索新型 MAPK 通路靶向药物单药或联合 MEK 抑制剂曲美替尼在 BRAF/RAS/MAPK 突变组织细胞肿瘤中的安全性与分子活性。',
      routeSummary: '口服片剂/胶囊（按周期给药）',
      regimenSummary: '需提供组织或液体活检确认的 BRAF/KRAS/NRAS/MAPK 通路突变报告，并核对心电图 QTc、LVEF 与眼科基线。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05786924',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT04079179',
      nctId: 'NCT04079179',
      title: 'MEK 抑制剂考比替尼（Cobimetinib）治疗难治性 LCH、ECD、RDD 及其他组织细胞疾病的 II 期研究',
      fullTitle: 'Cobimetinib in Refractory Langerhans Cell Histiocytosis (LCH), and Other Histiocytic Disorders',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2'],
      conditions: ['Langerhans Cell Histiocytosis', 'Erdheim-Chester Disease', 'Rosai Dorfman Disease', 'Histiocytic Sarcoma'],
      interventions: ['Cobimetinib'],
      countries: ['United States'],
      hasChinaSite: false,
      isHistioSpecific: true,
      purposeSummary: '评估口服 MEK 抑制剂考比替尼在跨亚型难治/复发组织细胞肿瘤（涵盖 LCH、ECD、RDD 与神经退行型）中的代谢缓解潜力。',
      routeSummary: '口服片剂（28 天周期，连服 21 天停 7 天）',
      regimenSummary: '无论 BRAF V600E 阳性或阴性均可关注分子队列；需重点核对超声心动图 LVEF、视网膜眼科检查与肌酸激酶基线。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT04079179',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT07187167',
      nctId: 'NCT07187167',
      title: '来那度胺联合地塞米松（RD 方案）治疗 Rosai-Dorfman 病（RDD）的中国前瞻性临床研究',
      fullTitle: 'Efficacy and Safety of the RD Regimen(Lenalidomide, Dexamethasone) for Rosai-Dorfman Disease',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2'],
      conditions: ['Rosai-Dorfman Disease'],
      interventions: ['Lenalidomide', 'Dexamethasone'],
      countries: ['China'],
      hasChinaSite: true,
      isHistioSpecific: true,
      purposeSummary: '在中国多中心评估免疫调节剂来那度胺联合地塞米松口服方案在症状性/多灶性 RDD 患者中的病灶缩小与安全性。',
      routeSummary: '全口服方案（按 28 天周期给药）',
      regimenSummary: '适合经病理确诊（S100+ 伴吞噬现象）的 RDD 患者了解，需核对血栓预防与血常规入排标准。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT07187167',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT05997602',
      nctId: 'NCT05997602',
      title: '高选择性 MEK1/2 抑制剂 FCN-159 治疗复发/难治性 LCH 的中国多中心临床研究',
      fullTitle: 'To Evaluate the Efficacy, Safety, and PK Characteristics of FCN-159 in Pediatric Patients With Refractory/Recurrent LCH',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1', 'PHASE2'],
      conditions: ['Langerhans Cell Histiocytosis', 'LCH'],
      interventions: ['FCN-159'],
      countries: ['China'],
      hasChinaSite: true,
      isHistioSpecific: true,
      purposeSummary: '评估国产高选择性口服 MEK1/2 抑制剂 FCN-159 在复发/难治性 LCH 患者中的药代动力学、安全性与病灶缓解情况。',
      routeSummary: '每日口服一次（连续给药）',
      regimenSummary: '注意该登记主要面向儿童/青少年复发难治 LCH，成人患者查阅时需重点核对官方登记页年龄上限。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05997602',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    },
    {
      recordId: 'CTGOV:NCT02285582',
      nctId: 'NCT02285582',
      title: '国际罕见组织细胞疾病前瞻性登记研究（IRHDR · 涵盖 ECD / RDD / 混合型组织细胞肿瘤）',
      fullTitle: 'International Rare Histiocytic Disorders Registry (IRHDR)',
      studyType: '观察性（OBSERVATIONAL）',
      rawStudyType: 'OBSERVATIONAL',
      overallStatus: 'RECRUITING',
      phases: [],
      conditions: ['Rare Histiocytic Disorders (RHDs)', 'Erdheim-Chester Disease (ECD)', 'Rosai-Dorfman Disease (RDD)', 'ALK-positive Histiocytosis'],
      interventions: ['Registry study'],
      countries: ['United States', 'Canada', 'Germany', 'Italy', 'Spain', 'Netherlands'],
      hasChinaSite: false,
      isHistioSpecific: true,
      purposeSummary: '国际多中心自然病史与真实世界随访数据库，系统追踪 ECD、RDD、ALK 阳性组织细胞增生症等罕见亚型的分子特征与长期结局。',
      routeSummary: '观察性随访登记（常规复诊影像与化验记录，无额外试验性干预）',
      regimenSummary: '不改变既有常规治疗，适合了解国际组织细胞疾病统一分子分型与长期随访口径。',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT02285582',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25'
    }
  ]

  var profiles = [
    {
      id: 'profile-a',
      name: '林书禾',
      ageYears: 32,
      tag: '单系统骨/垂体 LCH · 刚确诊伴尿崩症',
      headline: '右股骨溶骨活检确诊 LCH（CD1a+/Langerin+/MAP2K1 缺失），伴垂体柄增粗与中枢性尿崩症，正在 DDAVP 替代与克拉屈滨随访。',
      anchorDate: '2026-06-12',
      anchorLabel: '右股骨活检确诊 LCH 与 DDAVP 启治',
      actionPlan: '医生原话：口服去氨加压素（弥凝）维持夜间尿量平稳，每 2–4 周复查晨尿渗透压与血钠；按计划完成克拉屈滨疗程并复查 PET-CT 与垂体 MRI。',
      isDemo: true,
      pathology: {
        specimenDate: '2026-06-12',
        biopsySite: '右侧股骨近端溶骨病灶穿刺活检',
        histologyText: '纤维骨组织间见片状卵圆形组织细胞增生，核呈咖啡豆样沟裂，背景伴大量嗜酸性粒细胞浸润（病历原话）。',
        subtypeText: '朗格汉斯细胞组织细胞增生症（LCH）',
        subtypeLabel: 'LCH · 骨/垂体柄受累',
        ihcPanelText: 'CD1a（+）、Langerin/CD207（+）、S100（+）、CD68（部分+）、Ki-67（约 15%+）',
        mapkMutationText: 'NGS 检出 MAP2K1 第 2 外显子框内缺失（p.E102_I103del）；BRAF V600E 阴性',
        brafV600eStatus: 'negative',
        organInvolvementText: '病历原话：右股骨近端单一溶骨灶（SUVmax 8.4）+ 垂体柄增粗（4.6 mm）伴神经垂体高信号消失；肺、肝、脾、骨髓未见明确受累。',
        pathologyOrg: '示例医院病理科与分子诊断中心',
        reportRef: 'REP-A-01'
      },
      organPetAssessments: [
        {
          id: 'opa-a1', assessedOn: '2026-06-18', timepointLabel: 'baseline',
          petSuvmax: 8.4, cfdnaVafPct: 0.0,
          boneLesionText: '右股骨近端溶骨性骨质破坏伴高代谢（SUVmax 8.4），余全身骨骼未见异常摄取',
          pituitaryCnsText: '垂体柄增粗约 4.6 mm，T1WI 神经垂体亮斑消失，符合中枢性尿崩症影像表现',
          perirenalCardiacText: '双肾、腹膜后及心脏大血管未见异常软组织影',
          doctorNoteVerbatim: '确诊骨/垂体 LCH，先以去氨加压素稳定尿崩症，启动克拉屈滨单药静脉方案（病历原话）。',
          scanOrg: '示例医院核医学科', note: '基线全身 PET-CT 与垂体 MRI'
        },
        {
          id: 'opa-a2', assessedOn: '2026-10-28', timepointLabel: 'month_4',
          petSuvmax: 3.1, cfdnaVafPct: 0.0,
          boneLesionText: '右股骨近端病灶代谢明显减低（SUVmax 8.4 → 3.1），局部骨皮质边缘见硬化修复',
          pituitaryCnsText: '垂体柄厚度 3.2 mm（较前变细），仍需去氨加压素长期替代',
          perirenalCardiacText: '未见新发器官受累',
          doctorNoteVerbatim: '右股骨病灶代谢较前显著下降，血象恢复良好，继续随访垂体前叶激素与血钠（病历原话）。',
          scanOrg: '示例医院核医学科', note: '3 周期克拉屈滨后中期评估'
        }
      ],
      treatments: [
        {
          id: 'tr-a1', courseKind: 'ddavp', title: 'DDAVP 去氨加压素替代',
          regimenText: '醋酸去氨加压素片（弥凝）0.05 mg 早 + 0.1 mg 睡前口服，按口渴控水',
          startDate: '2026-06-15', endDate: null, cycleCount: null,
          cumulativeNote: '24 小时尿量由 6200 mL 降至 2100 mL；注意监测血钠防低钠血症',
          statusText: '长期维持中', org: '示例医院内分泌科', note: '中枢性尿崩症替代'
        },
        {
          id: 'tr-a2', courseKind: 'cladribine', title: '克拉屈滨化疗（C1–C3）',
          regimenText: '克拉屈滨 5 mg/m² d1–d5 静脉滴注，每 28 天 1 周期（已完成 3 周期）',
          startDate: '2026-07-02', endDate: '2026-10-15', cycleCount: 3,
          cumulativeNote: '期间预防性复方新诺明抗卡氏肺孢子菌，监测血常规与淋巴细胞计数',
          statusText: '已完成', org: '示例医院血液科', note: '中期 PET SUVmax 明显回落'
        }
      ],
      labs: [
        { id: 'la-1', metricKey: 'PET_SUVMAX', date: '2026-06-18', carePhase: '初诊基线', value: 8.4, unit: 'SUV', refLow: 0, refHigh: 2.5, method: '18F-FDG PET-CT', org: '示例医院核医学科', note: '右股骨基线' },
        { id: 'la-2', metricKey: 'PET_SUVMAX', date: '2026-08-26', carePhase: 'DDAVP与化疗期', value: 5.2, unit: 'SUV', refLow: 0, refHigh: 2.5, method: '18F-FDG PET-CT', org: '示例医院核医学科', note: 'C2 后复查' },
        { id: 'la-3', metricKey: 'PET_SUVMAX', date: '2026-10-28', carePhase: 'DDAVP与化疗期', value: 3.1, unit: 'SUV', refLow: 0, refHigh: 2.5, method: '18F-FDG PET-CT', org: '示例医院核医学科', note: 'C3 后代谢明显下降' },

        { id: 'la-4', metricKey: 'CFDNA_VAF', date: '2026-06-18', carePhase: '初诊基线', value: 0.00, unit: '%', refLow: 0, refHigh: 0.05, method: 'ddPCR液体活检', org: '示例医院分子诊断中心', note: 'BRAF V600E 阴性（MAP2K1 驱动）' },
        { id: 'la-5', metricKey: 'CFDNA_VAF', date: '2026-10-28', carePhase: 'DDAVP与化疗期', value: 0.00, unit: '%', refLow: 0, refHigh: 0.05, method: 'ddPCR液体活检', org: '示例医院分子诊断中心', note: '阴性' },

        { id: 'la-6', metricKey: 'CRP', date: '2026-06-18', carePhase: '初诊基线', value: 18.6, unit: 'mg/L', refLow: 0, refHigh: 5.0, method: '免疫比浊法', org: '示例医院检验科', note: '初诊轻度升高' },
        { id: 'la-7', metricKey: 'CRP', date: '2026-08-10', carePhase: 'DDAVP与化疗期', value: 8.4, unit: 'mg/L', refLow: 0, refHigh: 5.0, method: '免疫比浊法', org: '示例医院检验科', note: '' },
        { id: 'la-8', metricKey: 'CRP', date: '2026-10-28', carePhase: 'DDAVP与化疗期', value: 3.2, unit: 'mg/L', refLow: 0, refHigh: 5.0, method: '免疫比浊法', org: '示例医院检验科', note: '恢复正常' },
        { id: 'la-9', metricKey: 'CRP', date: '2026-11-20', carePhase: '减量维持随访期', value: 2.6, unit: 'mg/L', refLow: 0, refHigh: 5.0, method: '免疫比浊法', org: '示例医院检验科', note: '平稳' },

        { id: 'la-10', metricKey: 'HB', date: '2026-06-18', carePhase: '初诊基线', value: 124, unit: 'g/L', refLow: 115, refHigh: 150, method: '全自动血细胞分析', org: '示例医院检验科', note: '' },
        { id: 'la-11', metricKey: 'HB', date: '2026-08-10', carePhase: 'DDAVP与化疗期', value: 112, unit: 'g/L', refLow: 115, refHigh: 150, method: '全自动血细胞分析', org: '示例医院检验科', note: '化疗期轻度下降' },
        { id: 'la-12', metricKey: 'HB', date: '2026-10-28', carePhase: 'DDAVP与化疗期', value: 118, unit: 'g/L', refLow: 115, refHigh: 150, method: '全自动血细胞分析', org: '示例医院检验科', note: '回升' },
        { id: 'la-13', metricKey: 'HB', date: '2026-11-20', carePhase: '减量维持随访期', value: 126, unit: 'g/L', refLow: 115, refHigh: 150, method: '全自动血细胞分析', org: '示例医院检验科', note: '正常' },

        { id: 'la-14', metricKey: 'URINE_OSM', date: '2026-06-14', carePhase: '初诊基线', value: 148, unit: 'mOsm/kg', refLow: 300, refHigh: 900, method: '冰点渗透压法', org: '示例医院检验科', note: '典型尿崩低渗尿' },
        { id: 'la-15', metricKey: 'URINE_OSM', date: '2026-07-20', carePhase: 'DDAVP与化疗期', value: 385, unit: 'mOsm/kg', refLow: 300, refHigh: 900, method: '冰点渗透压法', org: '示例医院检验科', note: 'DDAVP 启治后浓缩改善' },
        { id: 'la-16', metricKey: 'URINE_OSM', date: '2026-09-18', carePhase: 'DDAVP与化疗期', value: 460, unit: 'mOsm/kg', refLow: 300, refHigh: 900, method: '冰点渗透压法', org: '示例医院检验科', note: '夜尿减至 1 次' },
        { id: 'la-17', metricKey: 'URINE_OSM', date: '2026-11-20', carePhase: '减量维持随访期', value: 512, unit: 'mOsm/kg', refLow: 300, refHigh: 900, method: '冰点渗透压法', org: '示例医院检验科', note: '稳定' },

        { id: 'la-18', metricKey: 'SERUM_NA', date: '2026-06-14', carePhase: '初诊基线', value: 147.8, unit: 'mmol/L', refLow: 137.0, refHigh: 147.0, method: '离子选择电极', org: '示例医院检验科', note: '尿崩期偏高' },
        { id: 'la-19', metricKey: 'SERUM_NA', date: '2026-07-20', carePhase: 'DDAVP与化疗期', value: 139.2, unit: 'mmol/L', refLow: 137.0, refHigh: 147.0, method: '离子选择电极', org: '示例医院检验科', note: '正常范围' },
        { id: 'la-20', metricKey: 'SERUM_NA', date: '2026-09-18', carePhase: 'DDAVP与化疗期', value: 138.4, unit: 'mmol/L', refLow: 137.0, refHigh: 147.0, method: '离子选择电极', org: '示例医院检验科', note: '平稳' },
        { id: 'la-21', metricKey: 'SERUM_NA', date: '2026-11-20', carePhase: '减量维持随访期', value: 140.1, unit: 'mmol/L', refLow: 137.0, refHigh: 147.0, method: '离子选择电极', org: '示例医院检验科', note: '理想' },

        { id: 'la-22', metricKey: 'EGFR', date: '2026-06-18', carePhase: '初诊基线', value: 108, unit: 'mL/min', refLow: 90, refHigh: 130, method: 'CKD-EPI', org: '示例医院检验科', note: '肾功正常' },
        { id: 'la-23', metricKey: 'EGFR', date: '2026-09-18', carePhase: 'DDAVP与化疗期', value: 105, unit: 'mL/min', refLow: 90, refHigh: 130, method: 'CKD-EPI', org: '示例医院检验科', note: '' },
        { id: 'la-24', metricKey: 'EGFR', date: '2026-11-20', carePhase: '减量维持随访期', value: 106, unit: 'mL/min', refLow: 90, refHigh: 130, method: 'CKD-EPI', org: '示例医院检验科', note: '稳定' },

        { id: 'la-25', metricKey: 'HISTIO_BONE_PAIN', date: '2026-06-18', carePhase: '初诊基线', value: 3, unit: '级', refLow: 0, refHigh: 1, method: '自评记录', org: '本人自录', note: '右大腿夜间隐痛，每晚起夜 5 次' },
        { id: 'la-26', metricKey: 'HISTIO_BONE_PAIN', date: '2026-08-10', carePhase: 'DDAVP与化疗期', value: 2, unit: '级', refLow: 0, refHigh: 1, method: '自评记录', org: '本人自录', note: '多饮明显改善，偶有骨酸' },
        { id: 'la-27', metricKey: 'HISTIO_BONE_PAIN', date: '2026-10-28', carePhase: 'DDAVP与化疗期', value: 1, unit: '级', refLow: 0, refHigh: 1, method: '自评记录', org: '本人自录', note: '基本不影响工作睡眠' },
        { id: 'la-28', metricKey: 'HISTIO_BONE_PAIN', date: '2026-11-20', carePhase: '减量维持随访期', value: 1, unit: '级', refLow: 0, refHigh: 1, method: '自评记录', org: '本人自录', note: '偶有轻度口渴' }
      ],
      pituitaryDiLogs: [
        { id: 'di-a1', loggedOn: '2026-06-14', urineVol24hMl: 6200, urineOsmVal: 148, serumNaVal: 147.8, nocturiaCount: 5, thirstLevel: 4, ddavpDoseText: '尚未启治（禁水加压素试验确诊中枢性尿崩症）', hyponatremiaFlag: 0, note: '每日饮水超 6L' },
        { id: 'di-a2', loggedOn: '2026-11-20', urineVol24hMl: 2050, urineOsmVal: 512, serumNaVal: 140.1, nocturiaCount: 1, thirstLevel: 1, ddavpDoseText: '弥凝 0.05mg 晨起 + 0.1mg 睡前口服', hyponatremiaFlag: 0, note: '控水平稳，无头晕恶心' }
      ],
      mapkSafetyLogs: [
        { id: 'ms-a1', assessedOn: '2026-10-28', regimenDrugText: '当前未用 BRAF/MEK 靶向（克拉屈滨方案）', qtcMs: 412, lvefPct: 65, rashPhotosensFlag: 0, arthralgiaFlag: 0, ocularSymptomFlag: 0, doseAdjustNote: '若后续需换用 MEK 抑制剂可参考本基线心电图与超声', org: '示例医院心内科', note: '基线留存' }
      ],
      boneRenalCardiacLogs: [
        { id: 'brc-a1', loggedOn: '2026-10-28', bonePainLevel: 1, painSiteText: '右侧股骨近端久走后轻微酸胀', egfrVal: 106, bpSystolic: 116, bpDiastolic: 74, edemaDyspneaFlag: 0, imagingNote: '骨皮质边缘见硬化修复，避免剧烈撞击或负重跳跃', note: '步态正常' }
      ],
      ddavpEndocrineLogs: [
        { id: 'de-a1', loggedOn: '2026-11-18', ddavpScheduleText: '弥凝 0.05mg 07:30 + 0.1mg 22:00', cortisolActhText: '晨 8 点皮质醇 13.8 μg/dL，ACTH 26 pg/mL（正常，暂不需氢化可的松）', thyroidFt4Text: 'FT4 15.2 pmol/L，TSH 2.1 mIU/L（正常）', sexHormoneText: 'FSH/LH/E2 正常范围', missedDoseFlag: 0, note: '每半年复查垂体前叶全套' }
      ],
      meds: [
        { id: 'med-a1', name: '醋酸去氨加压素片（弥凝 DDAVP）', schedule: '0.05 mg 早 + 0.1 mg 睡前口服', since: '2026-06-15', note: '中枢性尿崩症长期替代，按口渴饮水勿盲目猛灌' },
        { id: 'med-a2', name: '碳酸钙 D3 片', schedule: '每日 1 片随餐口服', since: '2026-07-05', note: '骨病灶修复期基础补钙' }
      ],
      visitPrep: [
        { id: 'vp-a1', itemKind: 'question', content: '右股骨病灶 PET SUVmax 已从 8.4 降到 3.1，后续是继续观察还是需要再巩固 1–2 个周期？', sourceRef: 'PET_SUVMAX 变化衍生', selectedForExport: true, addedOn: '2026-11-21', answered: false },
        { id: 'vp-a2', itemKind: 'question', content: '目前弥凝早 0.05mg + 晚 0.1mg 下血钠 140.1、晨尿渗透压 512，出差坐长途飞机时饮水与服药时间如何微调？', sourceRef: '垂体尿崩随访衍生', selectedForExport: true, addedOn: '2026-11-22', answered: false },
        { id: 'vp-a3', itemKind: 'checklist', content: '携带 10 月 PET-CT 胶片、垂体 MRI 对比报告及近 3 个月血钠/尿渗透压记录表', sourceRef: '复诊前清单', selectedForExport: true, addedOn: '2026-11-23', answered: false }
      ],
      feelings: [
        { id: 'feel-a1', kind: 'di_anxiety', notedOn: '2026-11-12', topic: '出门找洗手间与控水焦虑', body: '刚确诊那阵每天提着大水壶上班，总担心半夜起夜影响伴侣休息，心里很委屈也很怕以后离不开药。', author: '本人', private: true }
      ],
      reports: [
        { id: 'REP-A-01', title: '右股骨溶骨病灶活检免疫组化与 NGS 报告', kind: '活检与免疫组化', reportedOn: '2026-06-12', sourceState: '原件已登记', keyFinding: 'CD1a+、Langerin+、S100+，MAP2K1 框内缺失阳性，BRAF V600E 阴性。', fullText: '送检材料：右股骨近端穿刺骨组织。\n病理诊断原话：朗格汉斯细胞组织细胞增生症（LCH）。\n免疫组化：CD1a(+)、Langerin/CD207(+)、S100(+)、Ki-67(约15%+)。\n分子病理：MAP2K1 p.E102_I103del 阳性，BRAF V600E 阴性。' },
        { id: 'REP-A-02', title: '中期全身 18F-FDG PET-CT 与垂体 MRI 复查', kind: 'PET-CT代谢影像', reportedOn: '2026-10-28', sourceState: '原件已登记', keyFinding: '右股骨病灶 SUVmax 8.4 → 3.1，垂体柄较前变细（4.6mm → 3.2mm）。', fullText: '核医学原话：右股骨近端溶骨灶高代谢较基线明显减低（SUVmax 3.1），骨皮质见修复硬化。\n垂体 MRI 原话：垂体柄厚度约 3.2mm，神经垂体高信号仍缺如。' }
      ],
      docs: [
        { id: 'doc-a1', name: '2026-06-12_右股骨活检与MAP2K1分子病理.pdf', docType: '分子病理报告', docDate: '2026-06-12', state: '已核对' },
        { id: 'doc-a2', name: '2026-10-28_PET-CT与垂体MRI复查.pdf', docType: '影像评估单', docDate: '2026-10-28', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-a1', name: '示例综合医院（血液科 · 组织细胞专病门诊）', dept: '血液内科 / 内分泌科 MDT', contact: '门诊楼 4 层周三上午', ver: 1 }
      ],
      savedTrials: ['NCT07187193', 'NCT04079179']
    },
    {
      id: 'profile-b',
      name: '顾远山',
      ageYears: 54,
      tag: '多系统 ECD BRAF V600E+ · 维莫非尼+考比替尼长期随访',
      headline: '腹膜后活检确诊多系统 Erdheim-Chester 病（BRAF V600E+），累及长骨/肾周“毛肾”/升主动脉，维莫非尼+考比替尼减量维持随访中。',
      anchorDate: '2025-11-18',
      anchorLabel: 'ECD BRAF V600E 维莫非尼+考比替尼启治',
      actionPlan: '医生原话：维持维莫非尼 480mg bid + 考比替尼 40mg qd（d1–21/28d），每 3 个月查血常规/CRP/eGFR/血钠/心电图 QTc，每 6 个月查 PET-CT、cfDNA BRAF VAF%、超声心动图与眼科眼底。',
      isDemo: true,
      pathology: {
        specimenDate: '2025-11-06',
        biopsySite: '左腹膜后肾周纤维脂肪组织 CT 引导穿刺活检',
        histologyText: '纤维组织显著增生背景中见成片泡沫样（黄瘤样）组织细胞及 Touton 巨细胞浸润，未见朗格汉斯细胞形态（病历原话）。',
        subtypeText: 'Erdheim-Chester 病（ECD · 非朗格汉斯细胞组织细胞肿瘤）',
        subtypeLabel: 'ECD · BRAF V600E 阳性（多系统）',
        ihcPanelText: 'CD68（+）、CD163（+）、Factor XIIIa（+）、CD1a（-）、Langerin（-）、S100（-）',
        mapkMutationText: '组织 PCR 与血浆 ddPCR 均检出 BRAF V600E 突变阳性（基线血浆 cfDNA VAF 4.20%）',
        brafV600eStatus: 'positive',
        organInvolvementText: '病历原话：双侧股骨及胫骨干骺端对称性骨硬化（SUVmax 11.6）、双侧肾周软组织包绕（“毛肾”征伴轻度肾盂积水）、升主动脉壁“涂层样”增厚、轻度中枢性尿崩症。',
        pathologyOrg: '示例肿瘤中心病理科与血液分子实验室',
        reportRef: 'REP-B-01'
      },
      organPetAssessments: [
        {
          id: 'opa-b1', assessedOn: '2025-11-12', timepointLabel: 'baseline',
          petSuvmax: 11.6, cfdnaVafPct: 4.20,
          boneLesionText: '双侧股骨远端及胫骨近端对称性骨髓腔硬化伴 FDG 显著高摄取（SUVmax 11.6）',
          pituitaryCnsText: '垂体柄轻度增粗（3.8 mm），小脑未见异常强化',
          perirenalCardiacText: '双侧肾周见软组织袖套样包绕（“毛肾”征），升主动脉外膜增厚约 4.5 mm，LVEF 64%',
          doctorNoteVerbatim: '多系统 ECD 伴 BRAF V600E 阳性，启动维莫非尼联合考比替尼靶向方案并严密随访肾功与皮肤/心脏安全（病历原话）。',
          scanOrg: '示例肿瘤中心核医学科', note: '靶向治疗前基线'
        },
        {
          id: 'opa-b2', assessedOn: '2026-05-18', timepointLabel: 'month_6',
          petSuvmax: 4.8, cfdnaVafPct: 0.85,
          boneLesionText: '双下肢长骨对称性代谢摄取明显减低（SUVmax 11.6 → 4.8）',
          pituitaryCnsText: '垂体柄较前略缩小，尿量可控',
          perirenalCardiacText: '肾周软组织厚度较前变薄，肾盂积水减轻，eGFR 由 58 回升至 69 mL/min',
          doctorNoteVerbatim: '代谢与 cfDNA 均较基线大幅回落；因 2 级光敏皮疹与关节酸痛，维莫非尼已调整至 480mg bid 维持（病历原话）。',
          scanOrg: '示例肿瘤中心核医学科', note: '6 个月随访评估'
        },
        {
          id: 'opa-b3', assessedOn: '2026-11-16', timepointLabel: 'month_12',
          petSuvmax: 2.3, cfdnaVafPct: 0.12,
          boneLesionText: '长骨代谢接近背景水平（SUVmax 2.3），骨硬化形态稳定',
          pituitaryCnsText: '垂体及脑部 MRI 未见新发病灶',
          perirenalCardiacText: '肾周包绕持续退缩，主动脉壁增厚稳定，eGFR 74 mL/min，LVEF 63%',
          doctorNoteVerbatim: '治疗满 1 年代谢与分子负荷均维持低位，血钠、肾功与心电图平稳，继续低剂量联合维持（病历原话）。',
          scanOrg: '示例肿瘤中心核医学科', note: '12 个月长期随访'
        }
      ],
      treatments: [
        {
          id: 'tr-b1', courseKind: 'braf_inhibitor', title: '维莫非尼起步（720→480mg）',
          regimenText: '维莫非尼（Vemurafenib）720mg bid 口服起步，第 2 个月因光敏皮疹调至 480mg bid',
          startDate: '2025-11-18', endDate: '2026-02-20', cycleCount: 3,
          cumulativeNote: '严格物理防晒 + 皮肤科角化皮损随访；每 4 周复查心电图 QTc',
          statusText: '已过渡联合', org: '示例肿瘤中心血液科', note: '骨痛与 CRP 迅速下降'
        },
        {
          id: 'tr-b2', courseKind: 'braf_mek_combo', title: '维莫非尼+考比替尼维持',
          regimenText: '维莫非尼 480mg bid + 考比替尼 40mg qd（d1–21，每 28 天周期）',
          startDate: '2026-02-21', endDate: null, cycleCount: 10,
          cumulativeNote: '联合 MEK 抑制剂降低皮肤角化棘皮瘤风险并加深分子控制；每 3–6 月查 LVEF 与眼底 OCT',
          statusText: '长期维持中', org: '示例肿瘤中心血液科', note: 'PET SUVmax 11.6→2.3，cfDNA 4.20%→0.12%'
        },
        {
          id: 'tr-b3', courseKind: 'ddavp', title: '小剂量 DDAVP 辅助',
          regimenText: '醋酸去氨加压素片 0.05 mg 睡前口服（控制夜尿）',
          startDate: '2025-11-22', endDate: null, cycleCount: null,
          cumulativeNote: '血钠稳定在 139–142 mmol/L',
          statusText: '长期维持中', org: '示例肿瘤中心内分泌科', note: '轻度中枢性尿崩辅助'
        }
      ],
      labs: [
        { id: 'lb-1', metricKey: 'PET_SUVMAX', date: '2025-11-12', carePhase: '初诊基线', value: 11.6, unit: 'SUV', refLow: 0, refHigh: 2.5, method: '18F-FDG PET-CT', org: '示例肿瘤中心核医学科', note: '双下肢长骨基线' },
        { id: 'lb-2', metricKey: 'PET_SUVMAX', date: '2026-02-18', carePhase: '维莫非尼+考比替尼期', value: 7.4, unit: 'SUV', refLow: 0, refHigh: 2.5, method: '18F-FDG PET-CT', org: '示例肿瘤中心核医学科', note: '3 个月复查' },
        { id: 'lb-3', metricKey: 'PET_SUVMAX', date: '2026-05-18', carePhase: '维莫非尼+考比替尼期', value: 4.8, unit: 'SUV', refLow: 0, refHigh: 2.5, method: '18F-FDG PET-CT', org: '示例肿瘤中心核医学科', note: '6 个月复查' },
        { id: 'lb-4', metricKey: 'PET_SUVMAX', date: '2026-08-20', carePhase: '减量维持随访期', value: 3.0, unit: 'SUV', refLow: 0, refHigh: 2.5, method: '18F-FDG PET-CT', org: '示例肿瘤中心核医学科', note: '9 个月复查' },
        { id: 'lb-5', metricKey: 'PET_SUVMAX', date: '2026-11-16', carePhase: '减量维持随访期', value: 2.3, unit: 'SUV', refLow: 0, refHigh: 2.5, method: '18F-FDG PET-CT', org: '示例肿瘤中心核医学科', note: '12 个月接近背景' },

        { id: 'lb-6', metricKey: 'CFDNA_VAF', date: '2025-11-12', carePhase: '初诊基线', value: 4.20, unit: '%', refLow: 0, refHigh: 0.05, method: 'ddPCR液体活检', org: '示例肿瘤中心分子实验室', note: 'BRAF V600E 基线' },
        { id: 'lb-7', metricKey: 'CFDNA_VAF', date: '2026-02-18', carePhase: '维莫非尼+考比替尼期', value: 1.95, unit: '%', refLow: 0, refHigh: 0.05, method: 'ddPCR液体活检', org: '示例肿瘤中心分子实验室', note: '' },
        { id: 'lb-8', metricKey: 'CFDNA_VAF', date: '2026-05-18', carePhase: '维莫非尼+考比替尼期', value: 0.85, unit: '%', refLow: 0, refHigh: 0.05, method: 'ddPCR液体活检', org: '示例肿瘤中心分子实验室', note: '' },
        { id: 'lb-9', metricKey: 'CFDNA_VAF', date: '2026-08-20', carePhase: '减量维持随访期', value: 0.28, unit: '%', refLow: 0, refHigh: 0.05, method: 'ddPCR液体活检', org: '示例肿瘤中心分子实验室', note: '' },
        { id: 'lb-10', metricKey: 'CFDNA_VAF', date: '2026-11-16', carePhase: '减量维持随访期', value: 0.12, unit: '%', refLow: 0, refHigh: 0.05, method: 'ddPCR液体活检', org: '示例肿瘤中心分子实验室', note: '持续维持低位' },

        { id: 'lb-11', metricKey: 'CRP', date: '2025-11-12', carePhase: '初诊基线', value: 48.5, unit: 'mg/L', refLow: 0, refHigh: 5.0, method: '免疫比浊法', org: '示例肿瘤中心检验科', note: '基线明显升高' },
        { id: 'lb-12', metricKey: 'CRP', date: '2026-02-18', carePhase: '维莫非尼+考比替尼期', value: 19.2, unit: 'mg/L', refLow: 0, refHigh: 5.0, method: '免疫比浊法', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-13', metricKey: 'CRP', date: '2026-05-18', carePhase: '维莫非尼+考比替尼期', value: 8.6, unit: 'mg/L', refLow: 0, refHigh: 5.0, method: '免疫比浊法', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-14', metricKey: 'CRP', date: '2026-08-20', carePhase: '减量维持随访期', value: 4.4, unit: 'mg/L', refLow: 0, refHigh: 5.0, method: '免疫比浊法', org: '示例肿瘤中心检验科', note: '降至正常' },
        { id: 'lb-15', metricKey: 'CRP', date: '2026-11-16', carePhase: '减量维持随访期', value: 3.8, unit: 'mg/L', refLow: 0, refHigh: 5.0, method: '免疫比浊法', org: '示例肿瘤中心检验科', note: '平稳' },

        { id: 'lb-16', metricKey: 'HB', date: '2025-11-12', carePhase: '初诊基线', value: 108, unit: 'g/L', refLow: 130, refHigh: 175, method: '全自动血细胞分析', org: '示例肿瘤中心检验科', note: '慢性炎症性贫血' },
        { id: 'lb-17', metricKey: 'HB', date: '2026-02-18', carePhase: '维莫非尼+考比替尼期', value: 118, unit: 'g/L', refLow: 130, refHigh: 175, method: '全自动血细胞分析', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-18', metricKey: 'HB', date: '2026-05-18', carePhase: '维莫非尼+考比替尼期', value: 128, unit: 'g/L', refLow: 130, refHigh: 175, method: '全自动血细胞分析', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-19', metricKey: 'HB', date: '2026-08-20', carePhase: '减量维持随访期', value: 134, unit: 'g/L', refLow: 130, refHigh: 175, method: '全自动血细胞分析', org: '示例肿瘤中心检验科', note: '回升至正常' },
        { id: 'lb-20', metricKey: 'HB', date: '2026-11-16', carePhase: '减量维持随访期', value: 138, unit: 'g/L', refLow: 130, refHigh: 175, method: '全自动血细胞分析', org: '示例肿瘤中心检验科', note: '稳定' },

        { id: 'lb-21', metricKey: 'URINE_OSM', date: '2025-11-12', carePhase: '初诊基线', value: 245, unit: 'mOsm/kg', refLow: 300, refHigh: 900, method: '冰点渗透压法', org: '示例肿瘤中心检验科', note: '轻度低渗' },
        { id: 'lb-22', metricKey: 'URINE_OSM', date: '2026-02-18', carePhase: '维莫非尼+考比替尼期', value: 390, unit: 'mOsm/kg', refLow: 300, refHigh: 900, method: '冰点渗透压法', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-23', metricKey: 'URINE_OSM', date: '2026-05-18', carePhase: '维莫非尼+考比替尼期', value: 445, unit: 'mOsm/kg', refLow: 300, refHigh: 900, method: '冰点渗透压法', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-24', metricKey: 'URINE_OSM', date: '2026-08-20', carePhase: '减量维持随访期', value: 472, unit: 'mOsm/kg', refLow: 300, refHigh: 900, method: '冰点渗透压法', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-25', metricKey: 'URINE_OSM', date: '2026-11-16', carePhase: '减量维持随访期', value: 495, unit: 'mOsm/kg', refLow: 300, refHigh: 900, method: '冰点渗透压法', org: '示例肿瘤中心检验科', note: '稳定' },

        { id: 'lb-26', metricKey: 'SERUM_NA', date: '2025-11-12', carePhase: '初诊基线', value: 145.6, unit: 'mmol/L', refLow: 137.0, refHigh: 147.0, method: '离子选择电极', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-27', metricKey: 'SERUM_NA', date: '2026-02-18', carePhase: '维莫非尼+考比替尼期', value: 141.2, unit: 'mmol/L', refLow: 137.0, refHigh: 147.0, method: '离子选择电极', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-28', metricKey: 'SERUM_NA', date: '2026-05-18', carePhase: '维莫非尼+考比替尼期', value: 140.4, unit: 'mmol/L', refLow: 137.0, refHigh: 147.0, method: '离子选择电极', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-29', metricKey: 'SERUM_NA', date: '2026-08-20', carePhase: '减量维持随访期', value: 139.8, unit: 'mmol/L', refLow: 137.0, refHigh: 147.0, method: '离子选择电极', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-30', metricKey: 'SERUM_NA', date: '2026-11-16', carePhase: '减量维持随访期', value: 140.5, unit: 'mmol/L', refLow: 137.0, refHigh: 147.0, method: '离子选择电极', org: '示例肿瘤中心检验科', note: '正常' },

        { id: 'lb-31', metricKey: 'EGFR', date: '2025-11-12', carePhase: '初诊基线', value: 58, unit: 'mL/min', refLow: 90, refHigh: 130, method: 'CKD-EPI', org: '示例肿瘤中心检验科', note: '肾周包绕致轻度肾功受累' },
        { id: 'lb-32', metricKey: 'EGFR', date: '2026-02-18', carePhase: '维莫非尼+考比替尼期', value: 64, unit: 'mL/min', refLow: 90, refHigh: 130, method: 'CKD-EPI', org: '示例肿瘤中心检验科', note: '逐步改善' },
        { id: 'lb-33', metricKey: 'EGFR', date: '2026-05-18', carePhase: '维莫非尼+考比替尼期', value: 69, unit: 'mL/min', refLow: 90, refHigh: 130, method: 'CKD-EPI', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-34', metricKey: 'EGFR', date: '2026-08-20', carePhase: '减量维持随访期', value: 72, unit: 'mL/min', refLow: 90, refHigh: 130, method: 'CKD-EPI', org: '示例肿瘤中心检验科', note: '' },
        { id: 'lb-35', metricKey: 'EGFR', date: '2026-11-16', carePhase: '减量维持随访期', value: 74, unit: 'mL/min', refLow: 90, refHigh: 130, method: 'CKD-EPI', org: '示例肿瘤中心检验科', note: '持续回升' },

        { id: 'lb-36', metricKey: 'HISTIO_BONE_PAIN', date: '2025-11-12', carePhase: '初诊基线', value: 3, unit: '级', refLow: 0, refHigh: 1, method: '自评记录', org: '本人自录', note: '双小腿深部钝痛明显，夜间起夜 3 次' },
        { id: 'lb-37', metricKey: 'HISTIO_BONE_PAIN', date: '2026-02-18', carePhase: '维莫非尼+考比替尼期', value: 2, unit: '级', refLow: 0, refHigh: 1, method: '自评记录', org: '本人自录', note: '骨痛减轻，偶有膝踝关节酸' },
        { id: 'lb-38', metricKey: 'HISTIO_BONE_PAIN', date: '2026-05-18', carePhase: '维莫非尼+考比替尼期', value: 1, unit: '级', refLow: 0, refHigh: 1, method: '自评记录', org: '本人自录', note: '仅阴雨天轻度酸胀' },
        { id: 'lb-39', metricKey: 'HISTIO_BONE_PAIN', date: '2026-08-20', carePhase: '减量维持随访期', value: 1, unit: '级', refLow: 0, refHigh: 1, method: '自评记录', org: '本人自录', note: '日常步行 6000 步无碍' },
        { id: 'lb-40', metricKey: 'HISTIO_BONE_PAIN', date: '2026-11-16', carePhase: '减量维持随访期', value: 1, unit: '级', refLow: 0, refHigh: 1, method: '自评记录', org: '本人自录', note: '平稳' }
      ],
      pituitaryDiLogs: [
        { id: 'di-b1', loggedOn: '2025-11-12', urineVol24hMl: 3900, urineOsmVal: 245, serumNaVal: 145.6, nocturiaCount: 3, thirstLevel: 3, ddavpDoseText: '基线未用药', hyponatremiaFlag: 0, note: '轻度多饮多尿' },
        { id: 'di-b2', loggedOn: '2026-11-16', urineVol24hMl: 1950, urineOsmVal: 495, serumNaVal: 140.5, nocturiaCount: 1, thirstLevel: 1, ddavpDoseText: '弥凝 0.05mg 睡前', hyponatremiaFlag: 0, note: '平稳' }
      ],
      mapkSafetyLogs: [
        { id: 'ms-b1', assessedOn: '2026-01-22', regimenDrugText: '维莫非尼 720mg bid', qtcMs: 446, lvefPct: 64, rashPhotosensFlag: 1, arthralgiaFlag: 1, ocularSymptomFlag: 0, doseAdjustNote: '户外晒后手臂红斑与膝关节痛，医生减量至 480mg bid 并联合考比替尼', org: '示例肿瘤中心血液科/皮肤科', note: '防晒霜 SPF50+ 与长袖物理遮挡' },
        { id: 'ms-b2', assessedOn: '2026-11-16', regimenDrugText: '维莫非尼 480mg bid + 考比替尼 40mg qd', qtcMs: 432, lvefPct: 63, rashPhotosensFlag: 0, arthralgiaFlag: 0, ocularSymptomFlag: 0, doseAdjustNote: '眼底 OCT 与皮肤科全身皮肤镜未见新发角化结节，QTc 与 LVEF 均在安全范围', org: '示例肿瘤中心心内科/眼科', note: '耐受良好' }
      ],
      boneRenalCardiacLogs: [
        { id: 'brc-b1', loggedOn: '2025-11-12', bonePainLevel: 3, painSiteText: '双侧膝下胫骨与股骨远端深部钝痛', egfrVal: 58, bpSystolic: 146, bpDiastolic: 90, edemaDyspneaFlag: 0, imagingNote: '腹膜后“毛肾”包绕伴轻度肾盂积水，加用氨氯地平控压', note: '基线' },
        { id: 'brc-b2', loggedOn: '2026-11-16', bonePainLevel: 1, painSiteText: '偶有轻度膝关节酸胀', egfrVal: 74, bpSystolic: 126, bpDiastolic: 78, edemaDyspneaFlag: 0, imagingNote: '肾周软组织持续退缩，避免使用非甾体抗炎止痛药（NSAIDs）护肾', note: '血压与肾功双改善' }
      ],
      ddavpEndocrineLogs: [
        { id: 'de-b1', loggedOn: '2026-11-16', ddavpScheduleText: '弥凝 0.05mg 22:00 口服', cortisolActhText: '晨 8 点皮质醇 12.6 μg/dL（正常）', thyroidFt4Text: 'FT4 14.8 pmol/L，TSH 1.9 mIU/L（正常）', sexHormoneText: '总睾酮轻度偏低，内分泌科随访观察中', missedDoseFlag: 0, note: '每 6 个月复查垂体功能' }
      ],
      meds: [
        { id: 'med-b1', name: '维莫非尼片（Vemurafenib）', schedule: '480 mg 每日两次口服', since: '2025-11-18', note: 'BRAF V600E 靶向维持，外出严格防晒' },
        { id: 'med-b2', name: '考比替尼片（Cobimetinib）', schedule: '40 mg 每日一次（服 21 天停 7 天）', since: '2026-02-21', note: 'MEK 抑制剂联用，定期查 LVEF 与眼底' },
        { id: 'med-b3', name: '苯磺酸氨氯地平片', schedule: '5 mg 每日一次晨服', since: '2025-11-20', note: '肾保护与血压控制' }
      ],
      visitPrep: [
        { id: 'vp-b1', itemKind: 'question', content: '治疗满 1 年 PET SUVmax 降到 2.3、cfDNA VAF 降至 0.12%，维莫非尼+考比替尼是否继续当前减量方案？', sourceRef: 'PET_SUVMAX 与 CFDNA_VAF 衍生', selectedForExport: true, addedOn: '2026-11-18', answered: false },
        { id: 'vp-b2', itemKind: 'question', content: 'eGFR 已从 58 回升到 74 mL/min，后续增强 CT 复查是否需要提前水化或改用平扫 MRI 保护肾脏？', sourceRef: '肾周包绕与 eGFR 随访衍生', selectedForExport: true, addedOn: '2026-11-20', answered: false },
        { id: 'vp-b3', itemKind: 'checklist', content: '携带 11 月心电图 QTc、超声心动图 LVEF、眼科 OCT 及血浆 ddPCR 原始报告', sourceRef: '复诊前清单', selectedForExport: true, addedOn: '2026-11-22', answered: false }
      ],
      feelings: [
        { id: 'feel-b1', kind: 'fatigue_pain', notedOn: '2026-11-10', topic: '长期靶向药经济与停药反弹担忧', body: '虽然骨痛和肾功都好转很多，但每次买靶向药开销压力还是很大，也不敢想以后减量会不会复发，没敢跟家里人多说。', author: '本人', private: true },
        { id: 'feel-b2', kind: 'family', notedOn: '2026-11-15', topic: '家属照护心声（仅本机私密）', body: '看他夏天穿长袖防晒热得满头汗还强撑着，心里很心疼，想私下记下来别让他看到有负担。', author: '家属', private: true }
      ],
      reports: [
        { id: 'REP-B-01', title: '腹膜后肾周活检病理与 BRAF V600E 分子报告', kind: 'BRAF与MAPK分子病理', reportedOn: '2025-11-06', sourceState: '原件已登记', keyFinding: '泡沫样组织细胞 CD68+/CD163+/FXIIIa+，CD1a-/Langerin-，BRAF V600E 阳性。', fullText: '送检材料：左腹膜后肾周纤维脂肪组织。\n病理原话：符合 Erdheim-Chester 病（ECD）。\n免疫组化：CD68(+)、CD163(+)、Factor XIIIa(+)、CD1a(-)、Langerin(-)、S100(-)。\n分子检测：BRAF V600E 突变阳性，基线血浆 cfDNA VAF 4.20%。' },
        { id: 'REP-B-02', title: '12 个月全身 PET-CT、cfDNA 与心眼安全复查汇总', kind: 'PET-CT代谢影像', reportedOn: '2026-11-16', sourceState: '原件已登记', keyFinding: '长骨 SUVmax 11.6 → 2.3，cfDNA VAF 4.20% → 0.12%，eGFR 58 → 74，QTc 432ms / LVEF 63%。', fullText: '影像原话：双侧长骨代谢接近背景（SUVmax 2.3），肾周软组织包绕持续退缩。\n分子原话：血浆 ddPCR BRAF V600E VAF 0.12%。\n安全原话：心电图 QTc 432ms，超声 LVEF 63%，眼科 OCT 未见视网膜下积液。' }
      ],
      docs: [
        { id: 'doc-b1', name: '2025-11-06_腹膜后活检与BRAF-V600E分子报告.pdf', docType: '分子病理报告', docDate: '2025-11-06', state: '已核对' },
        { id: 'doc-b2', name: '2026-11-16_12个月PET-CT与心眼安全汇总.pdf', docType: '影像与安全随访', docDate: '2026-11-16', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-b1', name: '示例肿瘤中心（血液肿瘤科 · 组织细胞专病组）', dept: '血液科 / 肾内科 / 眼科协作组', contact: '新住院部 8 层周二下午', ver: 1 }
      ],
      savedTrials: ['NCT05786924', 'NCT04079179', 'NCT02285582']
    }
  ]

  global.DEMO_DATA = {
    TODAY: '2026-11-25',
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_SNAPSHOT_META: TRIAL_SNAPSHOT_META,
    TRIAL_SAMPLES: TRIAL_SAMPLES,
    profiles: profiles
  }
})(typeof window !== 'undefined' ? window : globalThis)
