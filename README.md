# 公开信息情报站 · Public Filings Intelligence

两份单页竞争情报看板，对象是医美能量设备赛道的两家上市公司：**InMode**（NASDAQ: INMD）与 **Alma Lasers**（母公司 Sisram Medical，1696.HK）。

看板里的每个数字都来自公开披露，并且能点回原始文件。页面不区分"好看的数字"和"准确的数字"——**公司披露的**与**我推算的**在视觉上就是两种东西，永远不会被排版抹平成同一种。

[![Node](https://img.shields.io/badge/test-node%2020%2B-3c873a.svg)]()
[![Python](https://img.shields.io/badge/collector-python%203.10%2B-3776ab.svg)]()
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)]()

---

## 为什么做这个

竞品看板常见的问题不在设计，在排版：一个"预测值"和一个"披露值"用了同样的字号、同样的字重，读的人分不出来。于是有人把预测值写进汇报材料，事后才发现没人核对过。

这个项目把"分不清"当成第一号要解决的问题：

```
SEC EDGAR / 港交所 HKEXnews / NMPA / FDA 510(k)
   |
   v
scripts/crawl_personnel.py        真实 HTTP，按 CIK / 股票代码索引
   |                              20-F 年报  -> 人数、部门结构、研发费用
   |                              6-K / 8-K  -> 高管任命 / 离任 / 辞职
   v
data/*.js                         每条记录携带 source、date、derived 标记
   |
   v
单页 HTML（无构建、无后端、打开即用）
   |
   +-- 绿色徽标   确证：原文怎么写就怎么记
   +-- 琥珀徽标   推断：公式写在数字旁边
```

打开 `index.html` 即可浏览，无需服务器、无需构建、无需联网（ECharts 已本地化到 `assets/vendor/`）。

---

## 核心设计：确证与推断不共用一套样式

| | 确证 Confirmed | 推断 Inferred |
|---|---|---|
| 来源 | 披露文件原文 | 由披露数字计算 |
| 徽标 | 绿 | 琥珀 |
| 公式 | 不适用 | 写在数字旁 |
| 置信度 | 不适用 | 给出，并说明理由 |

`data/*.js` 里每个推算值都带 `derived: true`，并附 `note` 说明算法。采集器的文档字符串把规则写死了：

> 所有"确证"数据均来自官方披露，可溯源。
> 所有"推导"数据均标注 `derived=true` 与计算公式。
> InMode 不披露普通员工的入职/离职流动，不臆造。

最后一句是关键。这个领域的多数流水线会把空白填掉；这里选择留空，并在页面上写明为什么空。

---

## 页面

| 文件 | 内容 | 主数据源 |
|---|---|---|
| `index.html` | 站点入口，两份看板的索引 | — |
| `inmode_monitor.html` | 产品矩阵、装机趋势、注册证与专利、法务时间轴、人员变动、国别分布 | SEC EDGAR、NMPA、FDA 510(k)、CourtListener、ClinicalTrials.gov |
| `alma_monitor.html` | 累计装机、产品线、认证与专利、国别分布、组织变动、注射填充转型 | HKEXnews、NMPA、FDA 510(k)、公司官网 |

覆盖规模（随披露更新，条目数会变）：注册证 13 张，国别市场 27 条，高管任免 9 起，年度人员与研发口径 12 个财年。

### 一个例子：装机量为什么不给精确值

InMode 从未披露分产品装机台数。看板没有编一个"约 X 台"，而是：

1. 用公司披露的累计售出平台数、季度营收、单台均价做三角校验；
2. 把推算过程写在页面下方的口径说明里；
3. 对没有代理指标支撑的产品，直接标注"数据不足，无法判断"。

---

## 目录结构

```
public-intel-dashboard/
├── index.html                  # 入口
├── inmode_monitor.html         # 看板一：InMode (INMD)
├── alma_monitor.html           # 看板二：Alma (1696.HK)
├── assets/
│   ├── vendor/echarts.min.js   # 本地化，避免运行期依赖 CDN
│   ├── inmode/                 # 产品图与地图纹理
│   └── alma/
├── data/                       # 纯 JS 数据文件，改数不用改页面
│   ├── personnel_data.js       # 分部门人数、多年趋势、高管事件
│   ├── certs_patents.js        # 注册证 / 专利 / 临床
│   ├── countries_data.js       # 国别市场与坐标
│   ├── countries_borders.js    # 海岸线几何（绘图用）
│   ├── jobs_data.js            # 招聘快照
│   └── alma_*.js               # 第二家公司，同构
├── scripts/
│   ├── crawl_personnel.py      # SEC EDGAR 采集器（主体）
│   ├── check_assets.py         # 静态引用完整性检查
│   └── verify_no_secrets.py    # 提交前凭证扫描
└── tests/
    └── data-contract.test.mjs  # 10 条数据契约断言
```

---

## 采集器

`scripts/crawl_personnel.py` 是工程量所在的部分。

| 项 | 说明 |
|---|---|
| 数据源 | `data.sec.gov/submissions/CIK{cik}.json`，再取各期文件正文 |
| 索引 | 7 份 20-F 年报，accession 号与主文档名硬编码在文件头 |
| 事件 | 扫描 6-K / 8-K，三组正则匹配高管变动措辞 |
| 输出 | 写成 `window.PERSONNEL_DATA` 的 `.js` 文件 |
| 鉴权 | 无需密钥；SEC 要求 `User-Agent` 带联系方式 |

`User-Agent` 是硬性要求，不是礼貌约定——缺了会被限流或直接拒绝。跑之前换成自己的：

```python
UA = "your-project/1.0 (research; contact: you@example.com)"
```

### 推导指标的口径

| 指标 | 算法 |
|---|---|
| 研发人员占比 | 研发人数 / 总人数，两者均取自同一份年报 |
| 年度净增 | 相邻两年人数差 |
| 地区分布残差 | 总人数减已披露地区，明确标为残差 |
| 单条置信度 | 依据该数字在原文中被直接陈述的程度 |

残差就叫残差，不叫"其他地区"。

---

## 运行

```bash
# 看页面
open index.html            # 或直接双击

# 校验：静态引用 + 数据契约
python scripts/check_assets.py
node --test tests/data-contract.test.mjs

# 刷新人员数据
python scripts/crawl_personnel.py
```

采集器只用标准库（`urllib` / `json` / `re` / `html`），没有依赖要装。测试用 Node 内置 runner，也不需要装包。

换一家公司：改文件头的 `CIK` 和 `F20F` 索引，重跑。输出结构是与公司无关的。

---

## 自动校验

页面是静态的，没有构建步骤，所以"引用断了"不会报错，只会显示一张空图。这 10 条断言把这类问题挡在提交前：

| 断言 | 防的是什么 |
|---|---|
| 每个数据文件只暴露一个 CONSTANT_CASE 全局变量 | 两个文件撞名，页面加载到一半 |
| 每份数据集都有 company / source / generated | 数据脱离出处被复制走 |
| 每条引用都是 https 且可解析 | 混入 `http://` 或拼错的链接 |
| 人员序列逐年带 source_url | 关键数字丢溯源 |
| 高管事件有唯一 id、有引用、日期格式合法 | 重复计入、日期被补成假精度 |
| `derived: true` 必须附 note/formula | 推算值伪装成披露值 |
| 注册证有监管机构、证号、引用 | 只留结论不留依据 |
| 国别坐标在合法范围内 | 地图上出现幽灵点位 |
| 海岸线几何是 `[[lng,lat],…]` 的环 | 绘图数据被改坏 |
| 几何顶点的经纬度在合法范围内 | 同上 |

日期那条值得单独说：年报经常只写"2025 年 12 月"，看板就记 `2025-12`，不补成 `2025-12-01`。真不知道的记 `—`，但必须写清为什么不知道。

```bash
$ node --test tests/data-contract.test.mjs
# tests 10  # pass 10  # fail 0
```

---

## 已知限制

- **快照，不是实时。** 数据停在各自文件 `meta.generated` 记录的日期，页面加载时不会重新抓取。
- **只解析英文披露。** 20-F 与港交所英文公告为主，本地语种 statutory filing 没有覆盖。
- **部门口径随披露变化。** 跨年比较的一致性，取决于公司自己怎么定义部门——这个定义是会变的。
- **高管事件靠正则。** 对标准的"任命/离任/辞职"措辞可靠，遇到非常规写法会漏。把它当成"提示去看原文"，不是完整记录。
- **国别分布是"有实体的市场"，不是装机台数。** 两者的区别在页面上单独写了。
- **招聘数据受反爬影响。** LinkedIn / Indeed / Glassdoor 有登录墙，改用检索工具聚合，因此只能给区间与快照日期。

---

## 关于数据来源与个人信息

仓库内容**全部来自公开披露**：

- SEC EDGAR（20-F / 6-K / 8-K）与港交所 HKEXnews 公告
- NMPA 注册证公示、FDA 510(k) 数据库、ClinicalTrials.gov 临床试验登记
- CourtListener 与 USITC 的诉讼、337 调查公开文书
- 公司官网产品页与官方招聘页
- 公开新闻稿与财经媒体转述（页面均标注转述层级）

**高管姓名与职务出现，是因为它们在监管披露文件里就写着**，且与治理追踪直接相关——这些不是内部信息，任何人现在都能在 EDGAR 或 HKEXnews 上查到同一条记录。仓库不含：

- 任何凭证、密钥、Token
- 任何非公开端点或内部链接
- 任何未公开的联系方式、身份证件、薪酬明细
- 任何内部纪要、邮件、非公开分析

采集器遵守 SEC 的 `User-Agent` 约定；批量跑请把联系邮箱写真实，并放慢请求频率。

商标与产品图片版权归各权利人所有，此处仅用于产品识别与评论；如权利人要求，会移除对应素材。

---

## License

MIT。`data/` 中的事实性数据版权归原披露方；`scripts/` 与页面代码以 MIT 授权。
