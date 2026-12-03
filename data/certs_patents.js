window.CERTS_PATENTS_DATA = {
  "meta": {
    "company": "InMode Ltd.",
    "ticker": "INMD",
    "generated": "2026-08-28",
    "source": "NMPA / FDA 510(k) / SEC EDGAR / CourtListener / ClinicalTrials.gov 公开数据",
    "note": "注册证＞专利＞临床 三优先；确证 vs 推断严格区分，凡无法公开溯源者标「待核实」"
  },

  /* ===== 一、注册证（中国 NMPA 三类 + 美国 FDA 510(k)） ===== */
  "registrations": [
    {
      "region": "中国",
      "authority": "NMPA",
      "reg_no": "国械注进20203090292",
      "product": "射频治疗仪 InMode RF System（BodyTite）",
      "class": "第三类",
      "model": "InMode RF",
      "approved": "2020-06-05",
      "valid_to": "2025-06-04",
      "holder": "InMode Ltd.（盈美特医疗科技有限公司）",
      "holder_history": "原注册人 Invasix Ltd.，2020-08-04 变更为 InMode Ltd.",
      "agent": "广州盈美特医疗科技有限公司",
      "indication": "吸脂手术前利用射频能量软化脂肪以辅助后续吸脂（BodyTite 手柄）",
      "status": "原证有效期至 2025-06-04；NMPA 官网 2025-03-05 已送达延续注册批准证明文件（受理号 JQD2500214），续证已办理；新证有效期以 NMPA 官方数据库为准",
      "verified": true,
      "source": "https://www.nmpa.gov.cn/zwfw/sdxx/sdxxylqx/qxpjfb/20250306154501103.html",
      "source2": "https://www.nmpa.gov.cn/zwfw/sdxx/sdxxylqx/qxpjfb/20250306154501103.html"
    },
    {
      "region": "中国",
      "authority": "NMPA",
      "reg_no": "国械注进20203010225",
      "product": "射频治疗仪 InMode System（FORMA）",
      "class": "第三类",
      "model": "InMode FORMA",
      "approved": "2020-04-24",
      "valid_to": "2025-04-23",
      "holder": "InMode Ltd.（盈美特医疗科技有限公司）",
      "holder_history": "原注册人 Invasix Ltd.，2020-08-24 变更为 InMode Ltd.",
      "agent": "广州盈美特医疗科技有限公司",
      "indication": "皮肤科用于减轻面部皮肤皱纹",
      "status": "原证有效期至 2025-04-23；续证对应证号第三方源不一（71688 医惠购标 20203010225，120shop 医价网标 20203090225），需以 NMPA 官方数据库为准核实",
      "verified": true,
      "source": "https://www.nmpa.gov.cn/zwfw/sdxx/sdxxylqx/qxpjfb/",
      "source2": "https://www.nmpa.gov.cn/"
    },
    {
      "region": "中国",
      "authority": "NMPA",
      "reg_no": "国械注进20203090225",
      "product": "射频治疗仪 InMode System",
      "class": "第三类",
      "model": "InMode System",
      "approved": "待核实",
      "valid_to": "2030-07-23",
      "holder": "InMode Ltd.（盈美特医疗科技有限公司）",
      "agent": "广州盈美特医疗科技有限公司",
      "indication": "皮肤科用于减轻面部皮肤皱纹",
      "status": "在有效期内（至 2030-07-23）；该证号 20203090225 与 FORMA 的延续注册证对应关系待核实（120shop 称 FORMA 证号为 20203090225），本行 product 字段暂标「InMode System」，以 NMPA 官方数据库为准",
      "verified": false,
      "source": "https://ima.qq.com/wiki/（NMPA 器械注册证汇总，第三类；非官方源，待 NMPA 官网复核）"
    },
    {
      "region": "美国",
      "authority": "FDA 510(k)",
      "reg_no": "K192695",
      "product": "InMode System with the Morpheus8 (Fractora) Applicators",
      "class": "Class II",
      "model": "Morpheus8（Fractora）12/24/40/T 针",
      "approved": "2019-12-27",
      "valid_to": "—",
      "holder": "Inmode MD Ltd.",
      "indication": "皮肤科与外科电凝止血；>62 mJ/pin 限 I–IV 型皮肤",
      "status": "有效（Special 510(k)，predicate K180189）",
      "verified": true,
      "source": "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K192695"
    },
    {
      "region": "美国",
      "authority": "FDA 510(k)",
      "reg_no": "K151793",
      "product": "InMode RF System（FaceTite 家族）",
      "class": "Class II",
      "model": "FaceTite",
      "approved": "2016-02-19",
      "valid_to": "—",
      "holder": "Inmode MD Ltd.",
      "indication": "微创射频辅助溶脂（RFAL）面部收紧",
      "status": "有效（Traditional 510(k)）",
      "verified": true,
      "source": "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K151793"
    },
    {
      "region": "美国",
      "authority": "FDA 510(k)",
      "reg_no": "K171593",
      "product": "InMode RF System（BodyTite 家族）",
      "class": "Class II",
      "model": "BodyTite",
      "approved": "2017-10-10",
      "valid_to": "—",
      "holder": "Inmode MD Ltd.",
      "indication": "微创射频辅助溶脂（RFAL）身体轮廓",
      "status": "有效（Traditional 510(k)）",
      "verified": true,
      "source": "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K171593"
    },
    {
      "region": "美国",
      "authority": "FDA 510(k)",
      "reg_no": "K240017",
      "product": "InMode System with the Morpheus8 90 Applicator（软组织收缩适应证）",
      "class": "Class II",
      "model": "Morpheus8 90 Applicator",
      "approved": "2024-06-13",
      "valid_to": "—",
      "holder": "Inmode MD Ltd.",
      "indication": "皮肤科手术中软组织凝固/收缩或止血（>62 mJ/pin 限 I–IV 型皮肤）",
      "status": "有效（GEI 代码 · Traditional 510(k) · predicate K180189 / K200947）",
      "verified": true,
      "source": "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K240017"
    },
    {
      "region": "美国",
      "authority": "FDA 510(k)",
      "reg_no": "K251632",
      "product": "Optimas MAX System",
      "class": "Class II",
      "model": "Optimas MAX",
      "approved": "2025-06-26",
      "valid_to": "—",
      "holder": "Inmode MD Ltd.",
      "indication": "多技术平台主机（Lumecca / Diolaze / Morpheus8）",
      "status": "有效（GEX 代码）",
      "verified": true,
      "source": "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K251632"
    }
  ],

  /* ===== 二、专利（诉讼中的专利争议） ===== */
  "patents": [
    {
      "case": "Serendia LLC v. InMode Ltd. & Invasix Inc.",
      "court": "美国加州中区联邦法院（C.D. Cal.）",
      "case_no": "2:26-cv-06791",
      "filed": "2026-06-22",
      "patents_count": 4,
      "patents_confirmed": ["US 9,320,536", "US 9,775,774", "US 10,869,812", "US 12,220,549"],
      "patents_detail": [
        {"no": "US 9,320,536", "granted": "2016-04-26", "inventor": "Dr. Jongju Na"},
        {"no": "US 9,775,774", "granted": "2017-10-03", "inventor": "Dr. Jongju Na"},
        {"no": "US 10,869,812", "granted": "2020-12-22", "inventor": "Dr. Jongju Na"},
        {"no": "US 12,220,549", "granted": "2025-02-11", "inventor": "Dr. Jongju Na"}
      ],
      "patents_other": "4 件专利同族（发明人均 Dr. Jongju Na，名称均为《Method, System, and Apparatus for Dermatological Treatment》，对应诉状 Count I–IV）",
      "tech_intro": "涉诉专利 US 9,320,536《皮肤科治疗方法/系统/装置》（2016-04-26 授权，发明人 Dr. Jongju Na）属「射频微针」核心技术：手持设备 + 可拆卸微针阵列 + 电机驱动进针 + RF 信号发生器，将射频能量精准送达真皮层、避免灼伤表皮。",
      "patent_link": "https://patents.google.com/patent/US9320536B2/en",
      "accused_products": "Morpheus8 全系（Body/Face/Deep/Burst/Burst Deep 手柄 + Pin Tips）及 Optimas / Optimas MAX / EmbraceRF / Envision / EmpowerRF / Luxora / IgniteRF / Define / ApexRF 平台",
      "relief": "未明示金额赔偿 + 禁售/禁进口令",
      "parallel_itc": "337-TA-1515（美国 ITC，寻求有限排除令 + 停止令）",
      "status": "初步阶段；2026-09-22 加州中区法院（Judge John F. Walter）批准 Invasix 不反对的暂停动议，地区法院诉讼整体暂停、案卷行政关闭，待 ITC 337-TA-1515 最终处置；InMode 拟否认侵权、主张专利无效并积极应诉；未计提负债",
      "verified": true,
      "note": "侵权指控为 Serendia 单方主张，未经法院或监管机构最终认定；2026-09-22 地区法院诉讼因 ITC 调查中止（程序性中止、非实体认定，源 PACERMonitor 案卷 2:26-cv-06791）",
      "source": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326003341/zk2635614.htm",
      "source2": "https://courtlistener.com/docket/73517449/1/serendia-llc-v-inmode-ltd"
    }
  ],

  /* ===== 三、临床研究（ClinicalTrials.gov） ===== */
  "clinical": [
    {
      "nct": "NCT05860972",
      "title": "Evaluation of Safety and Efficacy of Morpheus8 Applicator for the Treatment of Focal Hyperhidrosis of the Axillae Using Radio Frequency",
      "title_zh": "Morpheus8 治疗原发性腋窝多汗症的安全性与有效性评估",
      "sponsor": "InMode MD Ltd.",
      "phase": "不适用（器械研究）",
      "design": "随机、双盲（受试者+评估者），1:1 活性 vs 假治疗对照",
      "enrollment": 70,
      "device": "InMode RF Pro System + Morpheus8 应用器（24 针头）",
      "start": "2023-03-09",
      "primary_completion_est": "2025-04",
      "completion_est": "2026-04",
      "locations": "美国（纽约 / 田纳西 / 得州）+ 以色列海法",
      "status": "Unknown status（官方口径：ClinicalTrials.gov 显示状态未知，最后已知状态 Recruiting、2023-06 验证；记录自 2024-01-12 后未再更新，无结果发布）",
      "verified": true,
      "source": "https://clinicaltrials.gov/study/NCT05860972"
    }
  ],

  "summary": {
    "reg_count": 8,
    "reg_nmpa": 3,
    "reg_fda": 5,
    "patent_cases": 1,
    "clinical_studies": 1,
    "note": "FDA 全量 510(k) 约 21 项（Inmode MD Ltd.），此处仅列核心/代表性条目；其余为 Diolaze/Lumecca/VLaze/EmFace 等配套设备。"
  }
};
