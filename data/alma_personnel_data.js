window.PERSONNEL_DATA = {
  "meta": {
    "company": "Sisram Medical Ltd（1696.HK）· 核心子公司 Alma Lasers Ltd.",
    "ticker": "1696.HK",
    "cik": "—",
    "source": "港交所 HKEXnews：2025 年度报告（2026-04-22）/ 2025 中期报告 / FY2025 年度业绩公告（2026-03-23）；管理层信息来自 Yahoo Finance 与 2025 年报「董事及高级管理层履历」",
    "generated": "2026-09-01",
    "crawler": "人工采集（港股披露走 HKEXnews，无 SEC EDGAR 对应爬虫）",
    "note": "员工结构与人数为 Sisram 集团口径（Alma 为核心子公司，占集团绝对比重）；集团未在年报中单独拆分 Alma 主体人数。分职能人数来自 2025 中期报告「EMPLOYEES AND REMUNERATION POLICIES」章节（官方确证），员工总数与研发占比来自 2025 年度报告（官方确证）。确证 vs 推算严格区分。"
  },
  "snapshot": {
    "as_of": "2025-12-31",
    "total": 1047,
    "total_note": "2025 年度报告披露：截至报告期末公司拥有 1,047 名员工（全职 1,032 + 兼职 15），较 2024 年末 1,015 人增加 32 人（+3.15%）。",
    "departments": [
      {"name": "销售与市场", "count": 530, "pct": 51.0, "derived": false, "note": "2025 中期报告（截至 2025-06-30）分职能口径，官方确证；占比 = 530/1040"},
      {"name": "运营", "count": 269, "pct": 25.9, "derived": false, "note": "2025 中期报告分职能口径，官方确证；含生产制造与运营能力扩充"},
      {"name": "一般及行政", "count": 154, "pct": 14.8, "derived": false, "note": "2025 中期报告分职能口径，官方确证"},
      {"name": "研发", "count": 87, "pct": 8.4, "derived": false, "note": "2025 中期报告分职能口径，官方确证。2025 年末年报口径为「研发员工占比约 8.0%」（约 84 人）"}
    ],
    "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0422/2026042200867_c.pdf",
    "note": "分部门人数为 2025 中期报告官方披露（确证，时点 2025-06-30，合计 1,040 人）；员工总数为 2025 年度报告披露（确证，时点 2025-12-31，1,047 人）。两个口径时点不同，故部门合计数 1,040 与年末总数 1,047 存在 7 人差异，属正常披露口径差异，未做人为调平。占比为各部门/当期合计推导。"
  },
  "headcount_trend": [
    {"year": 2021, "total": 703, "departments": null, "rd_expense": 15.6, "source_url": "https://stockanalysis.com/quote/hkg/1696/employees", "note": "员工总数 703（同比 +218，+44.95%）；研发投资 ¥1.06亿（原币 $15.6M，2021 年报口径，+42.3%）"},
    {"year": 2022, "total": 851, "departments": null, "rd_expense": null, "source_url": "https://stockanalysis.com/quote/hkg/1696/employees", "note": "员工总数 851（同比 +148，+21.05%）；研发费用待核实"},
    {"year": 2023, "total": 1079, "departments": null, "rd_expense": null, "source_url": "https://stockanalysis.com/quote/hkg/1696/employees", "note": "员工总数 1,079（同比 +228，+26.79%），为近年峰值"},
    {"year": 2024, "total": 1015, "departments": null, "rd_expense": 15.937, "source_url": "https://stockanalysis.com/quote/hkg/1696/employees", "note": "员工总数 1,015（同比 -64，-5.93%）；研发开支 ¥1.08亿（原币 $15.937M，FY2025 年报对比列，确证）"},
    {"year": 2025, "total": 1047, "departments": {"运营":269,"研发":87,"销售与市场":530,"一般及行政":154}, "rd_expense": 16.861, "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0422/2026042200867_c.pdf", "note": "员工总数 1,047（同比 +32，+3.15%，年报确证）；研发开支 ¥1.14亿（原币 $16.861M，+5.8%，年报确证）；分职能为 2025-06-30 中期报告口径"}
  ],
  "rd": {
    "headcount_trend": [
      {"year": 2021, "count": 91, "derived": true, "note": "推算 = 当年总数 703 × 研发占比 13%（分子分母均确证）"},
      {"year": 2022, "count": 93, "derived": true, "note": "推算 = 当年总数 851 × 研发占比 10.9%（2022 年报口径）"},
      {"year": 2023, "count": 104, "derived": true, "note": "推算 = 当年总数 1,079 × 研发占比 9.6%（占比为 2022 与 2024 两年确证值的线性插值）"},
      {"year": 2024, "count": 84, "derived": false, "note": "2024 年报 ESG 章节披露「研发活动由 84 名雇员进行」，官方确证（84/1015≈8.3%）"},
      {"year": 2025, "count": 87, "derived": false, "note": "2025 中期报告分职能口径（截至 2025-06-30），官方确证；2025 年末年报口径为占比约 8.0%（约 84 人）"}
    ],
    "ratio_trend": [
      {"year": 2021, "ratio": 0.13, "note": "13% 的公司员工为研发专家（2021 年报口径，确证）"},
      {"year": 2022, "ratio": 0.109, "note": "10.9%（2022 年报口径，国盛证券研报引用，确证）"},
      {"year": 2023, "ratio": 0.096, "derived": true, "note": "9.6%（2022→2024 两年确证值的线性插值，推算）"},
      {"year": 2024, "ratio": 0.083, "note": "8.3%（84/1,015，2024 年报 ESG 披露 84 名研发雇员，确证）"},
      {"year": 2025, "ratio": 0.084, "note": "8.4%（87/1,040，2025 中期报告口径）；2025 年末年报口径约 8.0%"}
    ],
    "expense_trend": [
      {"year": 2020, "expense": 11.0},
      {"year": 2021, "expense": 15.6},
      {"year": 2024, "expense": 15.937},
      {"year": 2025, "expense": 16.861}
    ],
    "note": "研发开支为年报「研发开支」科目确证数据：2020–2021 来自 2021 年报，2024–2025 来自 FY2025 年报对比列（原币单位百万美元，已按 1 USD=6.7828 CNY 换算）。2025 年研发开支 ¥1.14亿（原币 $16.861M），占营收 ¥24.8亿（原币 $365.3M）的 4.6%。研发人数：2025 中期报告确证 87 人，占 8.4%，较 2021 年的 13% 明显下降——反映研发外包/效率调整或人员规模扩张快于研发团队扩张。"
  },
  "events": [
    {
      "id": "alma-ev-01",
      "name": "Lior Moshe Dayan",
      "type": "高管变动",
      "level": "执行董事兼主席（Executive Chairman & President）",
      "from": "首席执行官（CEO，2017–2025，任职 8 年）",
      "to": "执行董事兼主席",
      "dept": "集团管理层",
      "date": "2025-12",
      "sources": "2025 年度报告主席报告书 / PR Newswire（2025-12-09）",
      "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0422/2026042200867_c.pdf",
      "conf": "confirmed",
      "highlight": true,
      "note": "年报主席报告书由「Lior Moshe Dayan 執行董事兼主席」署名；报告中其向前任董事会主席刘毅先生致谢——刘毅自 2017 年其出任 CEO 起密切合作，同年共同带领公司在港交所上市。",
      "background": "在能量源医疗设备领域拥有逾 20 年经验，涵盖供应链、财务、销售与市场，主要在北美与亚洲市场积累。1970 年生。",
      "roles": ["执行董事兼主席", "前 Sisram Medical CEO（2017–2025）"]
    },
    {
      "id": "alma-ev-02",
      "name": "Eyal Ben David（Eyal BEN DAVID）",
      "type": "高管变动",
      "level": "联席首席执行官（Co-CEO）",
      "from": "—",
      "to": "Sisram Medical 联席 CEO",
      "dept": "集团管理层",
      "date": "2025-12",
      "sources": "2025 年度报告 / Yahoo Finance 公司概况（截至 2025-12-31）",
      "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0422/2026042200867_c.pdf",
      "conf": "confirmed",
      "highlight": true,
      "note": "与李家宏共同担任联席 CEO。年报「首席執行官回顧」章节由 Eyal BEN DAVID 与李家宏共同署名（夯實根基，蓄力新程）。1981 年生。",
      "background": "销售与业务拓展出身，擅长渠道建设、区域管理与商业化落地。",
      "roles": ["Sisram Medical 联席 CEO"]
    },
    {
      "id": "alma-ev-03",
      "name": "李家宏（Jiahong Li, M.B.A.）",
      "type": "高管变动",
      "level": "联席首席执行官兼首席财务官、执行董事",
      "from": "—",
      "to": "Co-CEO、CFO 兼执行董事",
      "dept": "财务 / 集团管理层",
      "date": "2026-01",
      "sources": "Yahoo Finance 公司概况（截至 2025-12-31）/ 2025 年度报告",
      "source_url": "https://ca.finance.yahoo.com/quote/1696.HK/profile",
      "conf": "confirmed",
      "highlight": true,
      "note": "联席 CEO 架构在医美器械行业较为少见，值得持续跟踪。1980 年生。",
      "background": "财务背景，兼任 CFO 与执行董事，与 Eyal Ben David 形成「商业化 + 财务管控」的联席搭配。",
      "roles": ["Sisram Medical 联席 CEO 兼 CFO", "执行董事"]
    },
    {
      "id": "alma-ev-04",
      "name": "刘毅",
      "type": "高管变动",
      "level": "前任董事会主席",
      "from": "董事会主席",
      "to": "卸任（2025 年报中获致谢）",
      "dept": "董事会",
      "date": "2025",
      "sources": "2025 年度报告主席报告书",
      "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0422/2026042200867_c.pdf",
      "conf": "confirmed",
      "highlight": false,
      "note": "Lior Dayan 在 2025 年报主席报告中向其致谢：「在公司发展的关键阶段，他展现了卓越领导力。自 2017 年我出任首席执行官以来，我们一直紧密合作，同年共同带领公司于香港交易所成功上市。」具体卸任时点以公司公告为准。",
      "background": "复星医药体系背景，2017 年带领 Sisram 完成港交所主板上市。",
      "roles": ["前任董事会主席"]
    },
    {
      "id": "alma-ev-05",
      "name": "Ziv Karni",
      "type": "创始人",
      "level": "创始人",
      "from": "—",
      "to": "Alma Lasers 创始人",
      "dept": "—",
      "date": "—",
      "sources": "Alma Lasers 公开资料",
      "source_url": "https://leadiq.com/c/alma-lasers-inc/5a1d9af623000054008a3a66",
      "conf": "confirmed",
      "highlight": false,
      "note": "Alma 约 1999 年前后成立；2019 年年报以「庆祝 Alma 20 年业务成功、累计售出 30,000 台平台」为里程碑，据此外推成立时间约在 1999 年（推算，非官方精确成立日）。",
      "background": "—",
      "roles": ["创始人"]
    }
  ]
};
