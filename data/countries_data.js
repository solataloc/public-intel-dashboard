window.COUNTRIES_DATA = {
  "meta": {
    "company": "InMode Ltd.",
    "ticker": "INMD",
    "generated": "2026-08-26",
    "source": "SEC 20-F Exhibit 8.1（子公司清单，确证）",
    "note": "已进入市场以「全资子公司直接布局」为准；经销商覆盖为补充说明，具体清单待核实。中国香港为中国的一部分，标注为「中国香港」。",
    "coord_note": "各条目 lat/lng 为地图定位用坐标：美国/以色列/中国/中国香港取 20-F 披露的总部城市（Irvine / Yokneam / 广州 / 香港），其余取该国主要城市（首都或经济中心）近似经纬度，非精确办公地址。"
  },

  /* ===== 已进入市场（子公司直接布局，20-F Exhibit 8.1 确证） ===== */
  "markets": [
    { "country": "美国", "name_en": "United States", "map_names": ["United States", "United States of America"], "entity": "Invasix Inc.", "note": "最大单一市场（2019 20-F 口径营收占比约 79%）；专利诉讼/ITC 主战场", "lat": 33.68, "lng": -117.83 },
    { "country": "加拿大", "name_en": "Canada", "map_names": ["Canada"], "entity": "Invasix Corp.", "note": "", "lat": 43.65, "lng": -79.38 },
    { "country": "以色列", "name_en": "Israel", "map_names": ["Israel"], "entity": "InMode M.D. Ltd. / InMode Innovations Ltd.", "note": "总部 + 研发制造（约克尼穆 / Migdal Haemek）", "lat": 32.66, "lng": 35.10 },
    { "country": "英国", "name_en": "United Kingdom", "map_names": ["United Kingdom", "United Kingdom of Great Britain and Northern Ireland", "UK"], "entity": "Invasix UK Ltd.", "note": "", "lat": 51.51, "lng": -0.13 },
    { "country": "日本", "name_en": "Japan", "map_names": ["Japan"], "entity": "InMode Japan KK", "note": "", "lat": 35.68, "lng": 139.69 },
    { "country": "西班牙", "name_en": "Spain", "map_names": ["Spain"], "entity": "Invasix Iberia S.L.", "note": "", "lat": 40.42, "lng": -3.70 },
    { "country": "中国", "name_en": "China", "map_names": ["China"], "entity": "广州盈美特医疗科技有限公司（Guangzhou InMode Medical Technology Ltd.）", "note": "本土化策略激活；持 NMPA 三类注册证", "lat": 23.13, "lng": 113.26 },
    { "country": "中国香港", "name_en": "Hong Kong, China", "map_names": ["Hong Kong", "Hong Kong, China", "China"], "entity": "InMode Asia Limited", "note": "中国香港特别行政区（地图中与中国大陆合并高亮，属中国的一部分）", "lat": 22.32, "lng": 114.17 },
    { "country": "印度", "name_en": "India", "map_names": ["India"], "entity": "InMode India Private Limited", "note": "", "lat": 28.61, "lng": 77.21 },
    { "country": "澳大利亚", "name_en": "Australia", "map_names": ["Australia"], "entity": "InMode Australia Pty Ltd", "note": "", "lat": -33.87, "lng": 151.21 },
    { "country": "法国", "name_en": "France", "map_names": ["France"], "entity": "IMD France EURL", "note": "", "lat": 48.86, "lng": 2.35 },
    { "country": "意大利", "name_en": "Italy", "map_names": ["Italy"], "entity": "InMode Italy S.r.l", "note": "", "lat": 45.46, "lng": 9.19 },
    { "country": "德国", "name_en": "Germany", "map_names": ["Germany"], "entity": "InMode Germany GmbH", "note": "", "lat": 50.11, "lng": 8.68 }
  ],

  /* ===== 各国企业活动/新闻（仅确证事件，无可靠来源者标待核实） ===== */
  "events_by_country": {
    "美国": [
      { "date": "2026-06-22", "text": "Serendia 于加州中区法院起诉专利侵权（案号 2:26-cv-06791），指控 Morpheus8 侵害 4 项美国专利；并行 ITC 337-TA-1515", "source": "SEC 6-K", "url": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326003341/zk2635614.htm" },
      { "date": "2026-07-22", "text": "美国 ITC 正式立案调查 Serendia 337 申诉（337-TA-1515）", "source": "USITC 新闻稿", "url": "https://www.usitc.gov/press_room/news_release/2026/er0722_66708.htm" },
      { "date": "2026-05", "text": "北美销售架构重组：美加统一为单一北美团队，替换约 30 名销售", "source": "MarketBeat / Q1 2026 电话会", "url": "https://www.marketbeat.com/instant-alerts/inmode-details-israel-disruptions-60-capacity-and-600m-buyback-plans-at-oppenheimer-conference-2026-03-18/" }
    ],
    "加拿大": [
      { "date": "2026-05", "text": "北美运营统一：加拿大并入单一北美团队；Invasix Corp. 董事含 CFO Itzkovich", "source": "Q1 2026 电话会 / SEC 6-K", "url": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326002822/zk2635375.htm" }
    ],
    "以色列": [
      { "date": "2026-08-10", "text": "海法法院驳回 SP Strategic（Steel 关联方）临时禁令申请全部内容", "source": "SEC 6-K", "url": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326004040/zk2635934.htm" },
      { "date": "—", "text": "总部（约克尼穆）+ 制造基地（Migdal Haemek）所在国；Q2 财报称中东冲突尚未实质影响运营", "source": "20-F / Q2 2026 财报", "url": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326000377/0001178913-26-000377-index.htm" }
    ],
    "英国": [
      { "date": "2026-01", "text": "InMode UK 与 Cure Medical 战略合作，任命 Adam Bashir 为 MD（英国/爱尔兰市场）", "source": "inmodemd.co.uk", "url": "https://inmodemd.co.uk/inmode-uk-strategic-business-collaboration-and-appointment-of-new-md/" }
    ],
    "日本": [
      { "date": "—", "text": "近 30 天无重大公开动态；子公司 InMode Japan KK 运营中", "source": "20-F Exhibit 8.1", "url": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326000377/exhibit_8-1.htm" }
    ],
    "西班牙": [
      { "date": "2026-05", "text": "CEO 巡访欧洲子公司（马德里），称欧洲子公司季度表现良好", "source": "Needham 会议纪要", "url": "https://stockanalysis.com/stocks/inmd/transcripts/620580-25th-annual-needham-virtual-healthcare-conference/" }
    ],
    "中国": [
      { "date": "2026-08-23", "text": "昆明双新品首发：钻石超塑 XL（形体管理）+ LUMECCA 钻石露美光（IPL 平台）；云南华美美莱获西南/昆明首发机构，INMODE 授「LUMECCA 全国首个临床培训基地」", "source": "中华网科技频道", "url": "https://m.tech.china.com/redian/2026/0825/082026_1949807.html" },
      { "date": "2026-05", "text": "CEO：针对中国水疗/美容市场，拟在北京或广州设公司、由香港公司控股", "source": "Needham 会议纪要", "url": "https://stockanalysis.com/stocks/inmd/transcripts/620580-25th-annual-needham-virtual-healthcare-conference/" },
      { "date": "—", "text": "广州子公司（广州盈美特医疗科技有限公司）为 NMPA 注册代理人，持射频治疗仪三类注册证", "source": "NMPA / 20-F", "url": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326000377/exhibit_8-1.htm" }
    ],
    "中国香港": [
      { "date": "2026-05", "text": "InMode Asia Limited 拟作为中国扩张的控股主体", "source": "Needham 会议纪要", "url": "https://stockanalysis.com/stocks/inmd/transcripts/620580-25th-annual-needham-virtual-healthcare-conference/" },
      { "date": "—", "text": "InMode Asia Limited（香港）为亚太区运营实体之一", "source": "20-F Exhibit 8.1", "url": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326000377/exhibit_8-1.htm" }
    ],
    "印度": [
      { "date": "—", "text": "近 30 天无重大公开动态；子公司 InMode India Private Limited 运营中", "source": "20-F Exhibit 8.1", "url": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326000377/exhibit_8-1.htm" }
    ],
    "澳大利亚": [
      { "date": "2026-07-27", "text": "收购 Viveve 专利（女性健康 IP，扩充 EmpowerRF 产品线）", "source": "inmode.com.au", "url": "https://www.inmode.com.au/blogs/press-releases/inmode-expands-women-s-wellness-portfolio-with-acquisition-of-viveve-patents" }
    ],
    "法国": [
      { "date": "2026-05", "text": "法国子公司（IMD France EURL）负责比利时市场", "source": "Needham 会议纪要", "url": "https://stockanalysis.com/stocks/inmd/transcripts/620580-25th-annual-needham-virtual-healthcare-conference/" }
    ],
    "意大利": [
      { "date": "—", "text": "近 30 天无重大公开动态；子公司 InMode Italy S.r.l. 运营中", "source": "20-F Exhibit 8.1", "url": "https://www.sec.gov/Archives/edgar/data/1742692/000117891326000377/exhibit_8-1.htm" }
    ],
    "德国": [
      { "date": "2026-05", "text": "德国子公司（InMode Germany GmbH）负责奥地利市场", "source": "Needham 会议纪要", "url": "https://stockanalysis.com/stocks/inmd/transcripts/620580-25th-annual-needham-virtual-healthcare-conference/" }
    ]
  },

  "distributor_note": "除上述 13 个国家/地区子公司外，InMode 另通过经销商网络覆盖全球多个国家/地区（公司口径称 80+ 国家，具体清单待核实）。分地区营收占比最新口径以 FY2025 20-F 为准（历史口径：2019 年美国约 79% / 国际约 21%）。",

  "source": "https://www.sec.gov/Archives/edgar/data/1742692/000117891322000512/exhibit_8-1.htm"
};
