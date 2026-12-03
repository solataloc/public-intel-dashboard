window.JOBS_DATA = {
  "meta": {
    "company": "Alma Lasers Ltd.（母公司 Sisram Medical Ltd 1696.HK）",
    "ticker": "1696.HK",
    "generated": "2026-12-03",
    "source": "Alma 官方 Careers（almainc.com/careers）+ 国内招聘平台（猎聘 / 全智 / 全职招聘网）+ 港交所 HKEXnews",
    "method": "官方 careers 页直接抓取 + 招聘平台聚合（WebSearch / WebFetch，非 Python requests）",
    "note": "⚠️ 北美官方 careers 聚合页（almainc.com/careers）2026-11-23 两次 WebFetch 抓取一致为 31 个在招岗位（Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1，R&D 0，确证），较 10-24~11-20 基线的 29 岗 +2：新增 3 个 Operation 岗（Shipping and Receiving Coordinator + Field Service Technician II ×2：Tampa Bay / Manhattan 增补），Marketing 由 3 减至 2（Director of Digital 本次未呈现，待核）。国内复锐医疗渠道岗位来自猎聘/全智等招聘平台（可验证，标注平台与更新时间）；第三方平台（ZoomInfo 等）入职记录标「待核实」。确证 vs 待核实分开标注。"
  },
  "sources": [
    {
      "name": "Alma 官方 Careers（北美）",
      "url": "https://www.almainc.com/careers",
      "note": "官方 careers 聚合页：2026-11-23 抓取 31 个在招岗位（Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1），含岗位名/地点/部门；较 10-24~11-20 基线 29 岗 +2"
    },
    {
      "name": "Alma 官方 Careers 岗位详情",
      "url": "https://www.almainc.com/careers/co/manhattan-new-york/85.D55/territory-sales-manager-nyc/all",
      "note": "示例岗位详情页：Territory Sales Manager - NYC（官方申请流程）"
    },
    {
      "name": "LinkedIn Alma 招聘帖",
      "url": "https://www.linkedin.com/posts/benmoorhouse1_careers-at-alma-join-a-global-innovator-activity-7466151250192142336-LZZ3",
      "note": "Alma 市场团队招聘 3 岗（Marketing Manager / Digital Marketing Manager / Director of Digital），2026-08 发布"
    },
    {
      "name": "猎聘（复锐医疗）",
      "url": "https://m.liepin.com/job/1984256261.shtml",
      "note": "Business & Incentive Specialist 上海闵行 7-10k（2026-07-21 更新）；Marketing Operation Specialist 上海闵行 7-10k（2026-08-11 更新）"
    },
    {
      "name": "全智网（复锐医疗）",
      "url": "https://www.quanzhi.com/job/6a0635a35e57101829266e39",
      "note": "MSL（医学科学联络官）上海闵行 2-3万x15薪；Sales Support Intern 上海 120-150/天（截止 2026-10-31）"
    },
    {
      "name": "全职招聘网（复锐医疗）",
      "url": "https://m.quanzhi.com/job/detail/69d1926c85fb8af095bf9d3a",
      "note": "Medical Advisor 上海闵行 1.5-4万"
    },
    {
      "name": "港交所 HKEXnews",
      "url": "https://www1.hkexnews.hk/",
      "note": "确证口径：仅披露员工总数/研发开支等科目，不披露岗位数"
    }
  ],
  "job_postings_trend": [
    {
      "year": 2024,
      "count": null,
      "derived": false,
      "note": "无公开可比数据 · 待核实"
    },
    {
      "year": 2025,
      "count": null,
      "derived": false,
      "note": "无公开可比数据 · 待核实"
    },
    {
      "year": 2026,
      "count": 31,
      "derived": false,
      "note": "Alma 官方 careers 聚合页直接抓取 31 个在招岗位（2026-11-23，北美主体 almainc.com：Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1 / R&D 0），较 10-24~11-20 的 29 岗 +2（Operation +3、Marketing -1）；另国内复锐医疗渠道 5 条在招/实习（上海），未计入北美 31 条"
    }
  ],
  "current": {
    "total": 31,
    "as_of": "2026-12-03",
    "total_note": "Alma 官方 careers 聚合页（almainc.com/careers）在招岗位 31 个（2026-12-03 复检与 2026-11-23~12-02 逐岗一致，官方确证）：Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1 / R&D 0，较 10-24~11-20 基线的 29 岗 +2（新增 Shipping and Receiving Coordinator + Field Service Technician II ×2；Marketing 或减少 Director of Digital 1 岗，待核）；另有国内复锐医疗渠道在招 4 岗 + 实习 1 岗（猎聘/全智/全职招聘网，上海），口径为北美 + 中国双主体。",
    "by_type": [
      {
        "type": "销售（北美）",
        "count": 15,
        "note": "Area Business Director ×4 / Area Sales Manager ×7 / Territory Manager ×1 + Territory Sales Manager ×3，覆盖 Princeton/Boston/NYC/DC/Chicago/Charleston/Charlotte/Raleigh/Lexington"
      },
      {
        "type": "市场（北美）",
        "count": 2,
        "note": "Digital Marketing Manager / Director of Events（Chicago）；原 Director of Digital 本次抓取未呈现（待核，可能已下架/填补）"
      },
      {
        "type": "客户体验（北美）",
        "count": 1,
        "note": "Client Relations Supervisor（Buffalo Grove, IL；原 Customer Experience Specialist 岗位更名/重组，2026-10-24 抓取归 Customer Experience 部门）"
      },
      {
        "type": "运营/售后（北美）",
        "count": 13,
        "note": "Field Service Technician II ×11（Tampa Bay + Manhattan ×2 + Brooklyn / Queens / Long Island / Princeton / Dallas / Houston / Austin / San Antonio）+ Shipping and Receiving Coordinator（Buffalo Grove, IL）+ VP of Operations（Buffalo Grove, IL）；较 10-24~11-20 基线（9 个 FST II + VP）新增 Tampa Bay / Manhattan 各 1 个 FST II 及 1 个 Shipping and Receiving Coordinator"
      },
      {
        "type": "研发/合规（北美）",
        "count": 0,
        "note": "Regulatory and Quality Assurance Project Coordinator（Buffalo Grove, IL，R&D 部门）；Alma 研发主体仍在以色列总部，北美以售后工程与合规为主"
      }
    ],
    "china_additional": [
      {
        "type": "医学事务（中国·上海）",
        "count": 2,
        "note": "MSL（2-3万x15薪）与 Medical Advisor（1.5-4万），上海闵行，招聘平台可验证"
      },
      {
        "type": "销售支持（中国·上海）",
        "count": 2,
        "note": "Business & Incentive Specialist（7-10k）/ Marketing Operation Specialist（7-10k），猎聘 2026-07/08 更新"
      },
      {
        "type": "实习（中国·上海）",
        "count": 1,
        "note": "Sales Support Intern（120-150/天，截止 2026-10-31）"
      }
    ],
    "rd_jobs": 0,
    "rd_jobs_note": "截至 2026-11-23 抓取，官方 careers 页 R&D 部门未呈现岗位（此前 09-24 的 Regulatory and Quality Assurance Project Coordinator 合规岗本次抓取未出现，可能已下架/填补，待核）；Operation 序列含 11 个 Field Service Technician II（售后/工程岗）。Alma 研发主体仍在以色列总部，北美以售后工程与合规为主。",
    "hiring_signals": [
      {
        "date": "2026-11-27",
        "event": "Alma 官方 careers 页 WebFetch 复检：在招仍 31 岗（Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1，R&D 0），与 11-23~11-26 抓取逐岗一致（Sales 15 = Area Business Director ×4 + Area Sales Manager ×7 + Territory Manager TN/KY ×1 + Territory Sales Manager ×3；Operation 13 = Field Service Technician II ×11 + Shipping and Receiving Coordinator + VP of Operations；Marketing 2 = Digital Marketing Manager + Director of Events）；R&D 合规岗仍未呈现（待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 ≥ 36（北美 31 + 中国 5）。岗位数与结构无变化。",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "确证-口径待核"
      },
      {
        "date": "2026-11-26",
        "event": "Alma 官方 careers 页 WebFetch 复检：在招仍 31 岗（Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1，R&D 0），与 11-23~11-25 抓取逐岗一致（Sales 15 含 Area Business Director ×4、Area Sales Manager ×7、Territory Manager ×1、Territory Sales Manager ×3；Operation 13 = Field Service Technician II ×11 + Shipping and Receiving Coordinator + VP of Operations）；R&D 合规岗仍未呈现（待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 ≥ 36（北美 31 + 中国 5）。岗位数与结构无变化。",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "确证-口径待核"
      },
      {
        "date": "2026-11-25",
        "event": "Alma 官方 careers 页 WebFetch 复检：在招仍 31 岗（Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1，R&D 0），与 11-23/11-24 抓取逐岗一致；11 个 Field Service Technician II + Shipping and Receiving Coordinator + VP of Operations 构成 Operation 13；R&D 合规岗仍未呈现（待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 ≥ 36（北美 31 + 中国 5）。岗位数与结构无变化。",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "确证-口径待核"
      },
      {
        "date": "2026-11-24",
        "event": "Alma 官方 careers 页 WebFetch 复检：在招仍 31 岗（Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1，R&D 0），与 11-23 抓取逐岗一致；11 个 Field Service Technician II + Shipping and Receiving Coordinator + VP of Operations 构成 Operation 13；R&D 合规岗仍未呈现（待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 ≥ 36（北美 31 + 中国 5）。",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "确证-口径待核"
      },
      {
        "date": "2026-11-23",
        "event": "Alma 官方 careers 页两次 WebFetch 抓取一致：在招升至 31 岗（Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1，R&D 0），较 10-24~11-20 基线的 29 岗 +2。新增：Shipping and Receiving Coordinator（Buffalo Grove, IL）+ Field Service Technician II ×2（Tampa Bay, FL / Manhattan, NY，使 FST II 由 9 增至 11）；市场序列由 3 减至 2（Director of Digital 本次未呈现，待核）。R&D 合规岗仍未呈现（待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 ≥ 36（北美 31 + 中国 5）。",
        "source": "almainc.com/careers 直接抓取（WebFetch，两次一致）",
        "conf": "确证-口径待核"
      },
      {
        "date": "2026-11-20",
        "event": "Alma 官方 careers 页复检：在招仍 29 岗（Sales 15 / Marketing 3 / Operation 10 / Customer Experience 1），与 10-24 基线逐岗一致；R&D 合规岗本次抓取仍未呈现（待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 ≥ 34（北美 29 + 中国 5）。",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "确证-口径待核"
      },
      {
        "date": "2026-11-17",
        "event": "Alma 官方 careers 页复检：在招仍 29 岗（Sales 15 / Marketing 3 / Operation 10 / Customer Experience 1），与 10-24 基线逐岗一致；R&D 合规岗本次抓取仍未呈现（待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 ≥ 34（北美 29 + 中国 5）。",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "确证-口径待核"
      },
      {
        "date": "2026-11-12",
        "event": "Alma 官方 careers 页复检：在招仍 29 岗（Sales 15 / Marketing 3 / Operation 10 / Customer Experience 1），与 10-24 基线逐岗一致；R&D 合规岗本次抓取仍未呈现（待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 \u2265 34（北美 29 + 中国 5）。",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "\u786e\u8bc1-\u53e3\u5f84\u5f85\u6838"
      },
      {
        "date": "2026-11-11",
        "event": "Alma 官方 careers 页复检：在招仍 29 岗（Sales 15 / Marketing 3 / Operation 10 / Customer Experience 1），与 10-24 基线逐岗一致；R&D 合规岗本次抓取仍未呈现（待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 ≥ 34（北美 29 + 中国 5）。",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "确证-口径待核"
      },
      {
        "date": "2026-10-24",
        "event": "Alma 官方 careers 页复检：在招约 29 岗（Sales 15 / Marketing 3 / Operation 10 / Customer Experience 1），较 09-24 基线 30 岗 -1；原 Operation 序列的 Customer Experience Specialist 重组为 Client Relations Supervisor（独立 Customer Experience 部门），R&D 合规岗本次抓取未呈现（待核，可能已下架/填补）；国内复锐医疗渠道岗位口径不变",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "确证-口径待核"
      },
      {
        "date": "2026-09-24",
        "event": "Alma 官方 careers 页抓取：在招 30 岗（Sales 15 / Marketing 3 / Operation 11 / R&D 1），较 09-14/09-23 的 23 岗 +7；新增 9 个 Field Service Technician II（美国多城市售后）+ 1 个 R&D 合规岗，原 Canada/Quebec 售后岗下架",
        "source": "almainc.com/careers 直接抓取（WebFetch）",
        "conf": "确证"
      },
      {
        "date": "2026-09-14",
        "event": "Alma 官方 careers 页在招 23 岗（Sales 15 / Marketing 3 / Operation 5），较 09-01 基线 +3（新增 Customer Experience Specialist / Field Service Technician - Quebec / VP of Operations，均运营序列）",
        "source": "almainc.com/careers 直接抓取",
        "conf": "确证"
      },
      {
        "date": "2026-08-26",
        "event": "Alma 官方 careers 页在招 20 岗（Sales 15 / Marketing 3 / Operation 2）",
        "source": "almainc.com/careers 直接抓取",
        "conf": "确证"
      },
      {
        "date": "2026-08-01",
        "event": "LinkedIn 发布市场团队招聘帖（Marketing Manager / Digital Marketing Manager / Director of Digital）",
        "source": "LinkedIn",
        "conf": "确证"
      },
      {
        "date": "2026-08-11",
        "event": "复锐医疗上海发布 Marketing Operation Specialist（7-10k）",
        "source": "猎聘",
        "conf": "可验证"
      },
      {
        "date": "2026-07-21",
        "event": "复锐医疗上海发布 Business & Incentive Specialist（7-10k）",
        "source": "猎聘",
        "conf": "可验证"
      },
      {
        "date": "2026-07-01",
        "event": "Roman Chalot 入职，任 Area Sales Manager",
        "source": "ZoomInfo",
        "conf": "待核实"
      },
      {
        "date": "2026-07-01",
        "event": "Austin Regis 入职，任 Area Sales Manager",
        "source": "ZoomInfo",
        "conf": "待核实"
      },
      {
        "date": "2026-03-11",
        "event": "Maddison Belleville 入职，任 Director, Area Business",
        "source": "ZoomInfo",
        "conf": "待核实"
      },
      {
        "date": "2026-03-11",
        "event": "Matan Rabiy 入职，任 Service Assistant",
        "source": "ZoomInfo",
        "conf": "待核实"
      }
    ],
    "last_check_note": "2026-12-03 复检（WebFetch 实时复核 almainc.com/careers 仍 31 岗，与 2026-11-23~12-02 逐岗一致：Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1，R&D 0；国内复锐渠道 4 在招 + 1 实习）。此前记录：2026-12-02 复检（WebFetch 实时复核 almainc.com/careers 仍 31 岗，与 2026-11-23~11-30 逐岗一致：Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1，R&D 0；国内复锐渠道 4 在招 + 1 实习）。此前记录：2026-11-27 复检（WebFetch 实时复核 almainc.com/careers 仍 31 岗，与 11-23~11-26 逐岗一致：Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1，R&D 0；国内复锐渠道 4 在招 + 1 实习）。此前记录：2026-11-24 复检（WebFetch 实时复核 almainc.com/careers 仍 31 岗）：Alma 北美官方 careers 聚合页在招 31 岗（与 11-23 逐岗一致，Sales 15 / Operation 13 / Marketing 2 / Customer Experience 1；11 个 Field Service Technician II 美国多城市售后 + Shipping and Receiving Coordinator + VP of Operations 构成 Operation 13，Client Relations Supervisor 独立归 Customer Experience 部门；R&D 合规岗本次抓取仍未呈现，待核）；国内复锐医疗渠道沿用既有口径 4 在招 + 1 实习。两口径合计在招岗位 ≥ 36（北美 31 + 中国 5）。"
  },
  "note": "2026-09-24 更新：①北美官方 careers 页 23→30 岗（+7：新增 9 个 Field Service Technician II 美国多城市售后 + 1 个 R&D 合规岗 Regulatory and Quality Assurance Project Coordinator，原 Canada/Quebec 售后岗下架）；②销售（15）与市场（3）岗位构成无变化；③国内复锐渠道沿用既有口径（4 在招 + 1 实习）。"
};
