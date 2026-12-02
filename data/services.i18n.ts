import type { Locale } from "../lib/i18n";
import type { Service } from "./services";

/**
 * Localised copy for the service catalogue. English lives in `services.ts`;
 * this table supplies the translated fields and `localizeService` merges them
 * back onto a service record. Emoji-free, plain text, same structure.
 */
export interface ServiceCopy {
  title: string;
  tagline: string;
  description: string;
  forWhom: string[];
  features: string[];
  deliverables: string[];
  complexity: string[];
  process: { title: string; description: string }[];
}

type TranslatedLocale = Exclude<Locale, "en">;

export const serviceCopy: Record<
  string,
  Partial<Record<TranslatedLocale, ServiceCopy>>
> = {
  "web-development": {
    zh: {
      title: "网站开发",
      tagline: "能用的网站，不只是好看。",
      description:
        "我们构建企业网站、落地页与 Web 应用——从简单的信息型站点到复杂的数据库驱动平台。每个项目都以性能、可扩展性与可维护性为核心。",
      forWhom: [
        "需要线上形象的小型企业",
        "正在发布产品的初创公司",
        "需要内部工具的组织",
        "任何想要一个真正可用的网站的人",
      ],
      features: [
        "定制企业网站",
        "落地页与营销站点",
        "Web 应用与仪表盘",
        "预约与排期系统",
        "学校与机构系统",
        "库存与管理系统",
        "网站改版",
        "网站维护与支持",
      ],
      deliverables: [
        "完全响应式网站",
        "移动端优化体验",
        "SEO 友好的结构",
        "管理后台（如需）",
        "数据分析集成",
        "源代码与文档",
      ],
      complexity: [
        "入门 — 简单的信息型站点",
        "商业 — 多页面、表单、CMS",
        "进阶 — 仪表盘、数据库、集成",
        "定制 — 复杂平台、企业级功能",
      ],
      process: [
        {
          title: "调研",
          description: "我们了解你的目标、受众与需求。你的业务真正需要什么？",
        },
        {
          title: "设计",
          description: "我们制作品牌一致、真正服务用户的线框图与视觉方案。",
        },
        {
          title: "构建",
          description: "我们以整洁、可维护的代码开发你的网站，并持续同步进展。",
        },
        {
          title: "上线",
          description: "我们部署、测试并确保一切正常，然后交付——或继续为你维护。",
        },
      ],
    },
  },

  "web-applications": {
    zh: {
      title: "Web 应用",
      tagline: "解决真实问题的定制软件。",
      description:
        "不止于网站——完整的 Web 应用，包含用户账户、数据库、实时功能与复杂的业务逻辑。为扩展而构建，为可用而设计。",
      forWhom: [
        "有定制流程需求的企业",
        "需要内部工具的团队",
        "打造 SaaS 产品的创业者",
        "用系统替代人工流程的组织",
      ],
      features: [
        "定制 Web 应用",
        "SaaS 平台",
        "实时协作工具",
        "用户认证与权限",
        "数据库设计与管理",
        "API 集成",
        "渐进式 Web 应用（PWA）",
        "性能优化",
      ],
      deliverables: [
        "可上线的应用",
        "用户认证系统",
        "数据库架构",
        "API 文档",
        "部署与托管配置",
        "源码所有权",
      ],
      complexity: [
        "入门 — 单一用途工具",
        "商业 — 多用户与角色权限",
        "进阶 — 实时功能、复杂逻辑",
        "定制 — 企业级平台",
      ],
      process: [
        {
          title: "调研",
          description: "深入理解你的问题场景。你要改善的是哪个流程？",
        },
        {
          title: "架构",
          description: "设计系统架构、数据模型与技术方案。",
        },
        {
          title: "构建",
          description: "迭代开发并定期演示，你每周都能看到进展。",
        },
        {
          title: "部署与支持",
          description: "生产部署、监控，以及按需的持续支持。",
        },
      ],
    },
  },

  "e-commerce": {
    zh: {
      title: "电商",
      tagline: "能转化的在线商店。",
      description:
        "完整的电商方案——从商品目录到支付处理、库存管理与履约。为增长而构建。",
      forWhom: [
        "在线销售产品的企业",
        "开始做电商的创业者",
        "需要更好平台的现有商店",
        "多商户市场的运营者",
      ],
      features: [
        "商品目录与管理",
        "支付处理（M-Pesa、银行卡）",
        "库存追踪",
        "订单管理系统",
        "客户账户",
        "分析与报表",
        "多商户支持",
        "自定义结算流程",
      ],
      deliverables: [
        "完整电商平台",
        "支付集成",
        "管理后台",
        "移动端自适应店铺",
        "订单管理系统",
        "数据看板",
      ],
      complexity: [
        "入门 — 简单商品目录",
        "商业 — 含库存的完整商店",
        "进阶 — 多商户、订阅",
        "定制 — 企业级电商平台",
      ],
      process: [
        {
          title: "策略",
          description: "你卖什么？客户是谁？购买体验应该是怎样的？",
        },
        {
          title: "设计",
          description: "展示商品、引导下单的店铺设计。",
        },
        {
          title: "构建",
          description: "完整的电商开发，含支付、库存与订单系统。",
        },
        {
          title: "上线",
          description: "测试、部署与上线支持。你上线时我们就在。",
        },
      ],
    },
  },

  dashboards: {
    zh: {
      title: "仪表盘与分析",
      tagline: "看清数据，做出更好的决策。",
      description:
        "定制仪表盘与分析平台，把原始数据转化为可执行的洞察。实时监控、报表与可视化。",
      forWhom: [
        "追踪 KPI 的企业",
        "监控运营的团队",
        "拥有多个数据源的组织",
        "需要实时信息的决策者",
      ],
      features: [
        "实时数据可视化",
        "自定义报表工具",
        "KPI 追踪与告警",
        "多源数据聚合",
        "导出与分享",
        "基于角色的访问控制",
        "移动端自适应仪表盘",
        "自动报表",
      ],
      deliverables: [
        "交互式仪表盘",
        "实时数据流",
        "自定义报表生成器",
        "用户管理",
        "数据源集成",
        "文档与培训",
      ],
      complexity: [
        "入门 — 单页仪表盘",
        "商业 — 多视图与报表",
        "进阶 — 实时、多数据源",
        "定制 — 企业级分析平台",
      ],
      process: [
        {
          title: "数据审计",
          description: "你有哪些数据？需要做出哪些决策？",
        },
        {
          title: "设计",
          description: "在恰当的时间呈现恰当信息的仪表盘布局。",
        },
        {
          title: "构建",
          description: "数据管道、可视化与交互组件。",
        },
        {
          title: "优化",
          description: "性能调优、用户反馈与持续改进。",
        },
      ],
    },
  },

  "booking-systems": {
    zh: {
      title: "预约与排期",
      tagline: "让客户自助预约，自动完成。",
      description:
        "预约排期、预订系统与席位管理平台。把反复沟通自动化，让客户在他们方便的时间预订。",
      forWhom: [
        "服务型企业（美容、诊所、咨询）",
        "组织活动的机构",
        "任何需要排期的业务",
      ],
      features: [
        "在线预约",
        "日历集成",
        "自动提醒",
        "预约时支付",
        "多员工排班",
        "周期预约",
        "候补名单管理",
        "客户管理",
      ],
      deliverables: [
        "预约网站／应用",
        "日历系统",
        "通知系统",
        "支付集成",
        "管理后台",
        "客户门户",
      ],
      complexity: [
        "入门 — 简单预约表单",
        "商业 — 日历 + 支付",
        "进阶 — 多门店、多员工",
        "定制 — 完整预订平台",
      ],
      process: [
        {
          title: "了解",
          description: "你现在的预约流程是怎样的？哪里最麻烦？",
        },
        {
          title: "设计",
          description: "为你的客户与团队设计理想的预约流程。",
        },
        {
          title: "构建",
          description: "含日历、通知与支付的预约系统。",
        },
        {
          title: "上线",
          description: "用真实场景测试后上线，并提供支持。",
        },
      ],
    },
  },

  "api-development": {
    zh: {
      title: "API 开发",
      tagline: "连接一切，自动化一切。",
      description:
        "定制 API、系统集成与数据管道，连接你的工具并自动化你的流程。RESTful、GraphQL、Webhook——管道由我们来做。",
      forWhom: [
        "需要连接多个工具的企业",
        "构建平台集成的团队",
        "需要后端 API 的开发者",
        "需要自动化数据流的组织",
      ],
      features: [
        "RESTful API 设计与开发",
        "GraphQL API",
        "Webhook 集成",
        "第三方 API 对接",
        "数据同步",
        "限流与安全",
        "API 文档",
        "性能优化",
      ],
      deliverables: [
        "可上线的 API",
        "API 文档",
        "集成指南",
        "测试套件",
        "监控与日志",
        "安全审计",
      ],
      complexity: [
        "入门 — 简单 REST API",
        "商业 — 多个集成",
        "进阶 — 实时、微服务",
        "定制 — 企业级 API 平台",
      ],
      process: [
        {
          title: "梳理",
          description: "哪些系统需要连接？数据流向何处？",
        },
        {
          title: "设计",
          description: "API 架构、数据模型与集成模式。",
        },
        {
          title: "构建",
          description: "具备完善错误处理、安全与文档的 API 开发。",
        },
        {
          title: "测试与部署",
          description: "充分测试、编写文档并部署到生产环境。",
        },
      ],
    },
  },

  "digital-marketing": {
    zh: {
      title: "数字营销",
      tagline: "真正触达用户的营销。",
      description:
        "推动流量、获取线索并增长业务的数字营销策略。没有空话——只有适用于肯尼亚与非洲市场的务实打法。",
      forWhom: [
        "想要更多线上曝光的企业",
        "需要获客的初创公司",
        "正在扩展数字版图的公司",
        "任何准备在线上增长的业务",
      ],
      features: [
        "数字营销策略",
        "搜索引擎优化（SEO）",
        "谷歌广告与 PPC",
        "邮件营销",
        "内容营销",
        "分析与报表",
        "转化优化",
        "市场调研",
      ],
      deliverables: [
        "营销策略文档",
        "活动搭建与管理",
        "月度效果报告",
        "SEO 审计与建议",
        "内容日历",
        "数据分析看板",
      ],
      complexity: [
        "入门 — 基础线上曝光",
        "商业 — 多渠道策略",
        "进阶 — 全漏斗营销",
        "定制 — 企业级营销运营",
      ],
      process: [
        {
          title: "审计",
          description: "现状如何？哪些有效？哪些无效？",
        },
        {
          title: "策略",
          description: "含目标、渠道与预算的清晰营销计划。",
        },
        {
          title: "执行",
          description: "启动活动、创作内容、带来流量。",
        },
        {
          title: "优化",
          description: "衡量结果、测试有效做法，并在成功处加倍投入。",
        },
      ],
    },
  },

  "social-media": {
    zh: {
      title: "社交媒体管理",
      tagline: "你的社交形象，交给我们。",
      description:
        "完整的社交媒体管理——内容创作、发布、社群运营与数据分析。让品牌在各平台保持活跃与互动。",
      forWhom: [
        "想要稳定社交存在感的企业",
        "正在建立线上社群的品牌",
        "没时间做社交媒体的公司",
      ],
      features: [
        "内容创作与排期",
        "社群管理",
        "平台策略（Instagram、TikTok、X、LinkedIn）",
        "互动与增长",
        "社媒数据分析",
        "达人协作",
        "趋势监测",
        "舆情应对",
      ],
      deliverables: [
        "月度内容日历",
        "定制视觉与文案",
        "平台运营",
        "互动报告",
        "增长分析",
        "策略建议",
      ],
      complexity: [
        "入门 — 1-2 个平台的基础发布",
        "商业 — 多平台运营与互动",
        "进阶 — 全面运营 + 广告",
        "定制 — 企业级社交运营",
      ],
      process: [
        {
          title: "评估",
          description: "你当前的社交现状、受众与竞品。",
        },
        {
          title: "规划",
          description: "内容策略、发布节奏与平台重点。",
        },
        {
          title: "创作",
          description: "设计、撰写并排期有共鸣的内容。",
        },
        {
          title: "互动",
          description: "运营社群、回应互动并带来增长。",
        },
      ],
    },
  },

  "brand-promotion": {
    zh: {
      title: "品牌推广",
      tagline: "让你的品牌被看见。",
      description:
        "跨数字渠道的品牌推广策略。我们帮助你的业务在对的时间、以对的信息触达对的人。",
      forWhom: [
        "正在建立品牌认知的新企业",
        "正在发布新产品的公司",
        "想要脱颖而出的品牌",
      ],
      features: [
        "品牌认知活动",
        "社交媒体广告",
        "内容推广",
        "达人合作",
        "活动推广",
        "产品发布",
        "声誉管理",
        "竞争定位",
      ],
      deliverables: [
        "推广策略",
        "活动创意素材",
        "广告投放管理",
        "效果报告",
        "受众洞察",
        "竞品分析",
      ],
      complexity: [
        "入门 — 基础品牌认知",
        "商业 — 多渠道推广",
        "进阶 — 全案活动管理",
        "定制 — 企业级品牌策略",
      ],
      process: [
        {
          title: "定义",
          description: "你的品牌识别、目标受众与目标。",
        },
        {
          title: "规划",
          description: "含渠道、信息与预算的推广策略。",
        },
        {
          title: "执行",
          description: "启动活动、制作素材、提升可见度。",
        },
        {
          title: "衡量",
          description: "追踪结果、优化活动并汇报成效。",
        },
      ],
    },
  },

  "logo-branding": {
    zh: {
      title: "Logo 与品牌",
      tagline: "让人记住的品牌。",
      description:
        "Logo 设计、品牌识别系统与视觉语言，让你的业务显得专业且难忘。从概念到完整的品牌规范。",
      forWhom: [
        "需要品牌的新企业",
        "正在刷新形象的公司",
        "准备上线的初创公司",
      ],
      features: [
        "Logo 设计（多方案 + 修改）",
        "品牌色板",
        "字体选择",
        "品牌规范文档",
        "名片设计",
        "信纸与办公物料",
        "社交媒体品牌包",
        "品牌使用规则",
      ],
      deliverables: [
        "最终 Logo（全部格式）",
        "品牌规范 PDF",
        "色值与大字号规格",
        "名片设计",
        "社媒模板",
        "源文件（AI／PSD）",
      ],
      complexity: [
        "入门 — Logo + 基础品牌色",
        "商业 — 完整品牌识别",
        "进阶 — 完整品牌体系",
        "定制 — 企业级品牌重塑",
      ],
      process: [
        {
          title: "需求",
          description: "你的业务、受众、竞品，以及你想传达的内容。",
        },
        {
          title: "概念",
          description: "多个 Logo 方案与方向探索。",
        },
        {
          title: "打磨",
          description: "在选定方向上反复迭代，直到完美。",
        },
        {
          title: "交付",
          description: "最终文件、品牌规范，以及你需要的一切。",
        },
      ],
    },
  },

  "ui-ux-design": {
    zh: {
      title: "UI/UX 设计",
      tagline: "能用的设计，不只是好看。",
      description:
        "在美学与可用性之间取得平衡的界面与体验设计。我们设计人们真正愿意使用的数字产品。",
      forWhom: [
        "构建数字产品的团队",
        "正在重做现有应用的企业",
        "需要专业设计的初创公司",
      ],
      features: [
        "用户研究与画像",
        "线框与原型",
        "视觉设计",
        "交互设计",
        "设计系统",
        "可用性测试",
        "响应式设计",
        "无障碍考量",
      ],
      deliverables: [
        "线框与原型",
        "高保真稿",
        "可交互原型",
        "设计规范",
        "组件库",
        "向开发者交付",
      ],
      complexity: [
        "入门 — 单页设计",
        "商业 — 多页面应用",
        "进阶 — 设计系统",
        "定制 — 企业级产品设计",
      ],
      process: [
        {
          title: "研究",
          description: "了解你的用户、他们的需求与痛点。",
        },
        {
          title: "构思",
          description: "真正解决问题的线框与信息架构。",
        },
        {
          title: "设计",
          description: "让方案焕发生命的视觉设计。",
        },
        {
          title: "测试",
          description: "用真实用户验证、迭代，然后交付。",
        },
      ],
    },
  },

  "graphics-design": {
    zh: {
      title: "平面与设计",
      tagline: "会说话的视觉。",
      description:
        "满足各类业务需求的平面设计——海报、传单、社媒视觉、广告与营销物料。专业、契合品牌、有效。",
      forWhom: [
        "需要营销物料的企业",
        "正在筹办活动的机构",
        "任何需要专业视觉的人",
      ],
      features: [
        "海报与传单设计",
        "社交媒体视觉",
        "广告创意",
        "营销物料",
        "演示文稿设计",
        "信息图表",
        "包装设计",
        "活动物料",
      ],
      deliverables: [
        "可直接印刷的文件",
        "社媒素材",
        "可编辑源文件",
        "多格式导出",
        "品牌一致的设计",
        "快速交付",
      ],
      complexity: [
        "入门 — 单件设计",
        "商业 — 设计套装",
        "进阶 — 活动全套素材",
        "定制 — 长期设计支持",
      ],
      process: [
        {
          title: "需求",
          description: "你需要什么？给谁看？要传达什么？",
        },
        {
          title: "概念",
          description: "基于需求的初步设计概念。",
        },
        {
          title: "打磨",
          description: "反复修改与打磨，直到你满意。",
        },
        {
          title: "交付",
          description: "你需要的全部格式的最终文件。",
        },
      ],
    },
  },

  "video-editing": {
    zh: {
      title: "视频剪辑",
      tagline: "让素材成为故事。",
      description:
        "为社交媒体、广告、商业内容与个人项目提供专业剪辑。我们把原始素材变成精致、有吸引力的视频。",
      forWhom: [
        "制作视频内容的企业",
        "需要剪辑的内容创作者",
        "制作宣传视频的机构",
      ],
      features: [
        "社交媒体视频剪辑",
        "商业广告剪辑",
        "宣传片剪辑",
        "产品视频剪辑",
        "YouTube 内容剪辑",
        "播客剪辑",
        "调色与校正",
        "音效设计与混音",
      ],
      deliverables: [
        "成片（多格式）",
        "社媒版本（竖版、方版）",
        "封面设计",
        "字幕",
        "音频优化",
        "按需导出格式",
      ],
      complexity: [
        "入门 — 短社媒片段",
        "商业 — 2-5 分钟宣传片",
        "进阶 — 完整制作剪辑",
        "定制 — 多视频整合活动",
      ],
      process: [
        {
          title: "审看",
          description: "我们审看素材并理解你的构想。",
        },
        {
          title: "剪辑",
          description: "先初剪，再精剪，加入音乐、特效与调色。",
        },
        {
          title: "反馈",
          description: "你审看，我们修改，直到满意。",
        },
        {
          title: "导出",
          description: "你需要的一切格式的成片。",
        },
      ],
    },
  },

  "motion-graphics": {
    zh: {
      title: "动态图形",
      tagline: "让静态动起来。",
      description:
        "动画图形、Logo 动效、信息图表与视觉效果，让你的内容活起来。适用于社交媒体、演示与品牌内容的吸睛动效。",
      forWhom: [
        "想要脱颖而出的品牌",
        "制作社交内容的企业",
        "需要动画讲解的机构",
      ],
      features: [
        "Logo 动画",
        "动态信息图表",
        "社媒动态图形",
        "文字动效",
        "讲解视频动画",
        "转场特效",
        "数据可视化动画",
        "品牌动态识别",
      ],
      deliverables: [
        "动画视频文件",
        "社媒尺寸版本",
        "GIF 导出",
        "工程源文件",
        "多分辨率导出",
        "品牌动效工具包",
      ],
      complexity: [
        "入门 — 简单 Logo／文字动画",
        "商业 — 动态社交内容",
        "进阶 — 完整讲解动画",
        "定制 — 完整动态识别系统",
      ],
      process: [
        {
          title: "概念",
          description: "什么需要动？动效讲述什么故事？",
        },
        {
          title: "分镜",
          description: "我们规划动画序列与节奏。",
        },
        {
          title: "制作",
          description: "用流畅、有目的的动效让概念成真。",
        },
        {
          title: "交付",
          description: "全部格式与分辨率的成片。",
        },
      ],
    },
  },

  "video-production": {
    zh: {
      title: "视频制作",
      tagline: "从概念到成片。",
      description:
        "完整视频制作服务——策划、拍摄、剪辑与后期。我们负责全流程，让你专注于想表达的内容。",
      forWhom: [
        "制作品牌视频的企业",
        "需要记录活动的机构",
        "需要专业内容的公司",
      ],
      features: [
        "前期策划",
        "脚本撰写",
        "视频拍摄",
        "后期剪辑",
        "调色",
        "音效设计与混音",
        "图形与字幕条",
        "多平台交付",
      ],
      deliverables: [
        "完整视频制作",
        "脚本与分镜",
        "原始素材备份",
        "精剪成片",
        "多格式导出",
        "幕后花絮",
      ],
      complexity: [
        "入门 — 单条短视频",
        "商业 — 专业宣传片",
        "进阶 — 多场景制作",
        "定制 — 广告／品牌影片",
      ],
      process: [
        {
          title: "前期",
          description: "脚本、分镜、勘景与筹备。",
        },
        {
          title: "拍摄",
          description: "用专业设备与导演完成拍摄。",
        },
        {
          title: "后期",
          description: "剪辑、调色、声音、图形与特效。",
        },
        {
          title: "交付",
          description: "全部格式的成片，随时面向你的受众。",
        },
      ],
    },
  },

  "ai-integration": {
    zh: {
      title: "AI 集成",
      tagline: "为你的业务真正发挥作用的 AI。",
      description:
        "解决真实业务问题的务实 AI 集成。聊天机器人、自动化、数据分析、内容生成——真正创造价值的 AI，而不只是噱头。",
      forWhom: [
        "想用 AI 实现自动化的企业",
        "正在探索 AI 工作流的团队",
        "拥有可用数据的组织",
      ],
      features: [
        "AI 聊天机器人开发",
        "内容生成系统",
        "数据分析与洞察",
        "基于 AI 的流程自动化",
        "文档处理",
        "推荐引擎",
        "定制 AI 模型集成",
        "AI 驱动搜索",
      ],
      deliverables: [
        "可用的 AI 集成",
        "训练数据准备",
        "性能基准",
        "文档",
        "监控与维护",
        "ROI 报告",
      ],
      complexity: [
        "入门 — 简单聊天机器人或 AI 功能",
        "商业 — 多功能 AI 集成",
        "进阶 — 定制 AI 流水线",
        "定制 — 企业级 AI 平台",
      ],
      process: [
        {
          title: "评估",
          description: "AI 能在哪里真正帮到你？ROI 如何？",
        },
        {
          title: "设计",
          description: "AI 架构、数据需求与集成方案。",
        },
        {
          title: "构建",
          description: "开发、训练并集成 AI 方案。",
        },
        {
          title: "优化",
          description: "监控效果、重新训练并持续改进。",
        },
      ],
    },
  },

  automation: {
    zh: {
      title: "自动化与工作流",
      tagline: "别再手工做机器能做的事。",
      description:
        "业务流程自动化、流程优化与系统集成，节省时间并减少错误。把重复工作自动化，专注真正重要的事。",
      forWhom: [
        "有大量重复手工任务的企业",
        "被琐事淹没的团队",
        "正在扩张运营的组织",
      ],
      features: [
        "业务流程自动化",
        "工作流设计与实施",
        "邮件自动化",
        "数据录入自动化",
        "报表生成自动化",
        "通知系统",
        "集成自动化",
        "自定义触发与动作",
      ],
      deliverables: [
        "自动化工作流",
        "集成配置",
        "文档",
        "监控看板",
        "错误处理",
        "维护计划",
      ],
      complexity: [
        "入门 — 单一工作流自动化",
        "商业 — 多步骤自动化",
        "进阶 — 跨系统自动化",
        "定制 — 企业级自动化平台",
      ],
      process: [
        {
          title: "审计",
          description: "哪些流程在重复？时间浪费在哪里？",
        },
        {
          title: "设计",
          description: "规划理想的自动化流程。",
        },
        {
          title: "构建",
          description: "实现自动化，并做好错误处理。",
        },
        {
          title: "监控",
          description: "追踪效果并持续优化。",
        },
      ],
    },
  },

  "technical-consulting": {
    zh: {
      title: "技术咨询",
      tagline: "为技术决策提供专业指引。",
      description:
        "为做出技术决策的企业提供技术咨询。架构评审、技术选型、安全审计与战略性技术指导。",
      forWhom: [
        "正在做技术决策的企业",
        "需要专家指导的团队",
        "规划技术栈的初创公司",
      ],
      features: [
        "技术战略",
        "架构评审",
        "技术选型",
        "安全评估",
        "性能审计",
        "扩展性规划",
        "代码评审",
        "技术尽职调查",
      ],
      deliverables: [
        "技术评估报告",
        "建议文档",
        "架构图",
        "实施路线图",
        "成本估算",
        "后续咨询",
      ],
      complexity: [
        "入门 — 快速咨询",
        "商业 — 完整技术审计",
        "进阶 — 架构重构",
        "定制 — 长期技术顾问",
      ],
      process: [
        {
          title: "理解",
          description: "你的业务、目标与当前的技术现状。",
        },
        {
          title: "评估",
          description: "对系统与需求进行深入的技术分析。",
        },
        {
          title: "建议",
          description: "清晰、可执行、有优先级的建议。",
        },
        {
          title: "支持",
          description: "在落地建议的过程中持续提供指导。",
        },
      ],
    },
  },

  cybersecurity: {
    zh: {
      title: "网络安全服务",
      tagline: "保护真正重要的东西。",
      description:
        "技术型网络安全服务——安全评估、漏洞测试、安全编码实践与防护策略。面向真实企业的务实安全。",
      forWhom: [
        "处理敏感数据的企业",
        "需要合规的组织",
        "任何认真对待安全的业务",
      ],
      features: [
        "安全评估",
        "漏洞测试",
        "安全代码评审",
        "渗透测试",
        "安全策略制定",
        "应急响应规划",
        "数据保护合规",
        "安全培训",
      ],
      deliverables: [
        "安全评估报告",
        "漏洞发现清单",
        "修复建议",
        "安全策略",
        "合规检查清单",
        "培训材料",
      ],
      complexity: [
        "入门 — 基础安全评审",
        "商业 — 完整安全评估",
        "进阶 — 渗透测试",
        "定制 — 企业级安全体系",
      ],
      process: [
        {
          title: "评估",
          description: "评估你当前的安全态势与风险。",
        },
        {
          title: "测试",
          description: "通过测试与分析发现漏洞。",
        },
        {
          title: "修复",
          description: "修复问题并实施安全改进。",
        },
        {
          title: "监控",
          description: "持续监控与安全维护。",
        },
      ],
    },
  },
};

/** Merge localised copy onto a service record, falling back to English. */
export function localizeService(service: Service, locale: Locale): Service {
  if (locale === "en") return service;
  const copy = serviceCopy[service.slug]?.[locale];
  if (!copy) return service;

  return {
    ...service,
    title: copy.title,
    tagline: copy.tagline,
    description: copy.description,
    forWhom: copy.forWhom,
    features: copy.features,
    deliverables: copy.deliverables,
    complexity: copy.complexity,
    process: service.process.map((step, index) => ({
      step: step.step,
      title: copy.process[index]?.title ?? step.title,
      description: copy.process[index]?.description ?? step.description,
    })),
  };
}
