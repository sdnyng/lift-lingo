export type CategoryId =
  | "types"
  | "shaft"
  | "car-door"
  | "drive"
  | "control"
  | "safety"
  | "suspension"
  | "machine-room"
  | "escalator"
  | "install"
  | "maintenance"
  | "business";

export type Term = {
  id: string;
  en: string;
  cn: string;
  abbr?: string;
  note?: string;
  category: CategoryId;
};

export type Category = {
  id: CategoryId;
  en: string;
  cn: string;
  blurb: string;
};

export const categories: Category[] = [
  {
    id: "types",
    en: "Elevator Types & Systems",
    cn: "整机与系统类型",
    blurb: "客梯、货梯、无机房等整机分类，接待时先对齐产品线。",
  },
  {
    id: "shaft",
    en: "Shaft & Civil Works",
    cn: "井道与土建",
    blurb: "井道、底坑、顶层高度等土建接口术语。",
  },
  {
    id: "car-door",
    en: "Car & Door System",
    cn: "轿厢与门系统",
    blurb: "轿厢、轿门、厅门及相关内装部件。",
  },
  {
    id: "drive",
    en: "Drive & Traction Machine",
    cn: "驱动与主机",
    blurb: "主机、变频器、曳引轮等驱动核心。",
  },
  {
    id: "control",
    en: "Control System",
    cn: "控制系统",
    blurb: "控制柜、群控、召唤与楼层显示。",
  },
  {
    id: "safety",
    en: "Safety Devices",
    cn: "安全装置",
    blurb: "限速器、安全钳、缓冲器等强制安全件。",
  },
  {
    id: "suspension",
    en: "Guide Rails & Suspension",
    cn: "导轨与悬挂",
    blurb: "导轨、钢丝绳、补偿装置等。",
  },
  {
    id: "machine-room",
    en: "Machine Room & Hoistway Equipment",
    cn: "机房与井道设备",
    blurb: "机房布置及井道附属设备。",
  },
  {
    id: "escalator",
    en: "Escalator & Moving Walk",
    cn: "扶梯与自动人行道",
    blurb: "扶梯、自动人行道常用接待词汇。",
  },
  {
    id: "install",
    en: "Installation & Commissioning",
    cn: "安装与调试",
    blurb: "安装、调试、验收相关说法。",
  },
  {
    id: "maintenance",
    en: "Maintenance & Faults",
    cn: "维保与故障",
    blurb: "保养、困人、召修等高频沟通用语。",
  },
  {
    id: "business",
    en: "Business & Reception Phrases",
    cn: "商务与接待用语",
    blurb: "报价、交期、规格书等客户沟通句型与词组。",
  },
];

export const terms: Term[] = [
  // —— Types ——
  {
    id: "passenger-elevator",
    en: "passenger elevator / passenger lift",
    cn: "乘客电梯 / 客梯",
    note: "美式多用 elevator，英联邦多用 lift。",
    category: "types",
  },
  {
    id: "freight-elevator",
    en: "freight elevator / goods lift",
    cn: "载货电梯 / 货梯",
    category: "types",
  },
  {
    id: "service-elevator",
    en: "service elevator / service lift",
    cn: "服务电梯 / 杂物梯（视容量）",
    note: "酒店后勤、医院后勤常用。",
    category: "types",
  },
  {
    id: "hospital-elevator",
    en: "hospital / bed elevator",
    cn: "病床电梯 / 医用电梯",
    category: "types",
  },
  {
    id: "observation-elevator",
    en: "observation / panoramic elevator",
    cn: "观光电梯",
    category: "types",
  },
  {
    id: "home-elevator",
    en: "home elevator / residential lift",
    cn: "家用电梯 / 别墅梯",
    category: "types",
  },
  {
    id: "mrl",
    en: "machine-room-less elevator",
    cn: "无机房电梯",
    abbr: "MRL",
    note: "强调节省机房空间时常用。",
    category: "types",
  },
  {
    id: "traction-elevator",
    en: "traction elevator",
    cn: "曳引式电梯",
    category: "types",
  },
  {
    id: "hydraulic-elevator",
    en: "hydraulic elevator",
    cn: "液压电梯",
    category: "types",
  },
  {
    id: "dumbwaiter",
    en: "dumbwaiter",
    cn: "杂物电梯（传菜梯）",
    category: "types",
  },
  {
    id: "rated-load",
    en: "rated load / rated capacity",
    cn: "额定载重量",
    note: "如 1000 kg / 13 persons。",
    category: "types",
  },
  {
    id: "rated-speed",
    en: "rated speed",
    cn: "额定速度",
    note: "如 1.75 m/s、2.5 m/s。",
    category: "types",
  },
  {
    id: "travel-height",
    en: "travel / rise / lifting height",
    cn: "提升高度",
    category: "types",
  },
  {
    id: "number-of-stops",
    en: "number of stops / landings",
    cn: "停站数 / 层站数",
    category: "types",
  },
  {
    id: "high-rise",
    en: "high-rise / high-speed elevator",
    cn: "高速梯 / 高层电梯",
    category: "types",
  },

  // —— Shaft ——
  {
    id: "hoistway",
    en: "hoistway / elevator shaft",
    cn: "电梯井道",
    category: "shaft",
  },
  {
    id: "pit",
    en: "pit / elevator pit",
    cn: "底坑",
    category: "shaft",
  },
  {
    id: "pit-depth",
    en: "pit depth",
    cn: "底坑深度",
    category: "shaft",
  },
  {
    id: "overhead",
    en: "overhead / top clearance",
    cn: "顶层高度 / 顶部间距",
    note: "土建条件核对时必问。",
    category: "shaft",
  },
  {
    id: "landing",
    en: "landing / floor landing",
    cn: "层站 / 厅站",
    category: "shaft",
  },
  {
    id: "hoistway-entrance",
    en: "hoistway entrance",
    cn: "井道入口 / 层门开口",
    category: "shaft",
  },
  {
    id: "hoistway-wall",
    en: "hoistway wall",
    cn: "井道壁",
    category: "shaft",
  },
  {
    id: "civil-works",
    en: "civil works / building interface",
    cn: "土建接口 / 土建条件",
    category: "shaft",
  },
  {
    id: "shaft-dimensions",
    en: "shaft dimensions (W × D)",
    cn: "井道尺寸（宽×深）",
    category: "shaft",
  },
  {
    id: "front-opening",
    en: "front opening / single entrance",
    cn: "前门开启 / 单开门",
    category: "shaft",
  },
  {
    id: "through-type",
    en: "through-type / opposite openings",
    cn: "贯通门 / 前后开门",
    category: "shaft",
  },
  {
    id: "adjacent-opening",
    en: "adjacent opening / two-way opening",
    cn: "直角开门 / 相邻开门",
    category: "shaft",
  },

  // —— Car & Door ——
  {
    id: "car",
    en: "car / cabin",
    cn: "轿厢",
    note: "接待时最常说 car；cabin 也通用。",
    category: "car-door",
  },
  {
    id: "car-enclosure",
    en: "car enclosure / car walls",
    cn: "轿厢围壁 / 轿厢壁",
    category: "car-door",
  },
  {
    id: "car-floor",
    en: "car floor / car platform",
    cn: "轿厢地板 / 轿底",
    category: "car-door",
  },
  {
    id: "car-ceiling",
    en: "car ceiling",
    cn: "轿厢吊顶",
    category: "car-door",
  },
  {
    id: "car-operating-panel",
    en: "car operating panel",
    cn: "轿厢操纵箱 / 轿内按钮盘",
    abbr: "COP",
    category: "car-door",
  },
  {
    id: "handrail",
    en: "handrail",
    cn: "扶手",
    category: "car-door",
  },
  {
    id: "mirror",
    en: "mirror finish / car mirror",
    cn: "镜子 / 镜面装饰",
    category: "car-door",
  },
  {
    id: "car-door",
    en: "car door",
    cn: "轿门",
    category: "car-door",
  },
  {
    id: "landing-door",
    en: "landing door / hall door",
    cn: "层门 / 厅门",
    category: "car-door",
  },
  {
    id: "door-operator",
    en: "door operator / door drive",
    cn: "门机",
    category: "car-door",
  },
  {
    id: "center-opening",
    en: "center-opening door",
    cn: "中分门",
    category: "car-door",
  },
  {
    id: "side-opening",
    en: "side-opening / two-panel side door",
    cn: "旁开门 / 双折旁开",
    category: "car-door",
  },
  {
    id: "door-sill",
    en: "door sill / threshold",
    cn: "门坎 / 地坎",
    category: "car-door",
  },
  {
    id: "door-hanger",
    en: "door hanger",
    cn: "门挂板 / 吊门装置",
    category: "car-door",
  },
  {
    id: "light-curtain",
    en: "light curtain / multi-beam door detector",
    cn: "光幕 / 门光幕",
    category: "car-door",
  },
  {
    id: "door-safety-edge",
    en: "safety edge / mechanical safety edge",
    cn: "安全触板",
    category: "car-door",
  },
  {
    id: "clear-opening",
    en: "clear opening (width × height)",
    cn: "开门净宽×净高",
    category: "car-door",
  },
  {
    id: "car-interior",
    en: "car interior / cabin finish",
    cn: "轿厢内装",
    category: "car-door",
  },
  {
    id: "hairline-stainless",
    en: "hairline stainless steel",
    cn: "拉丝不锈钢",
    category: "car-door",
  },
  {
    id: "mirror-stainless",
    en: "mirror-finished stainless steel",
    cn: "镜面不锈钢",
    category: "car-door",
  },

  // —— Drive ——
  {
    id: "traction-machine",
    en: "traction machine / hoisting machine",
    cn: "曳引主机 / 主机",
    note: "客户常说 main machine / drive machine。",
    category: "drive",
  },
  {
    id: "gearless",
    en: "gearless traction machine",
    cn: "永磁同步无齿轮主机",
    note: "现代客梯主流配置。",
    category: "drive",
  },
  {
    id: "geared",
    en: "geared traction machine",
    cn: "有齿轮主机",
    category: "drive",
  },
  {
    id: "inverter",
    en: "inverter / variable frequency drive",
    cn: "变频器",
    abbr: "VFD / VVVF",
    note: "VVVF = Variable Voltage Variable Frequency。",
    category: "drive",
  },
  {
    id: "traction-sheave",
    en: "traction sheave",
    cn: "曳引轮",
    category: "drive",
  },
  {
    id: "deflector-sheave",
    en: "deflector / diversion sheave",
    cn: "导向轮 / 反绳轮",
    category: "drive",
  },
  {
    id: "brake",
    en: "machine brake / electromagnetic brake",
    cn: "电磁制动器 / 抱闸",
    category: "drive",
  },
  {
    id: "motor",
    en: "drive motor / traction motor",
    cn: "驱动电机 / 曳引电机",
    category: "drive",
  },
  {
    id: "encoder",
    en: "encoder",
    cn: "编码器",
    category: "drive",
  },
  {
    id: "rope-ratio",
    en: "roping ratio (1:1 / 2:1)",
    cn: "曳引比（1:1 / 2:1）",
    category: "drive",
  },
  {
    id: "regenerative-drive",
    en: "regenerative drive / energy feedback",
    cn: "能量回馈 / 再生驱动",
    category: "drive",
  },
  {
    id: "machine-bed",
    en: "machine bed / machine frame",
    cn: "主机座 / 机架",
    category: "drive",
  },

  // —— Control ——
  {
    id: "controller",
    en: "controller / control cabinet",
    cn: "控制柜 / 控制系统",
    category: "control",
  },
  {
    id: "mainboard",
    en: "main board / control board",
    cn: "主板 / 控制板",
    category: "control",
  },
  {
    id: "group-control",
    en: "group control / elevator group supervisory control",
    cn: "群控",
    abbr: "EGCS",
    category: "control",
  },
  {
    id: "destination-control",
    en: "destination control system",
    cn: "目的层选层系统 / 目的层群控",
    abbr: "DCS",
    category: "control",
  },
  {
    id: "hall-call",
    en: "hall call / landing call",
    cn: "厅外召唤",
    category: "control",
  },
  {
    id: "car-call",
    en: "car call",
    cn: "轿内选层",
    category: "control",
  },
  {
    id: "lop",
    en: "landing operating panel / hall call button",
    cn: "层站召唤盒 / 厅外按钮",
    abbr: "LOP",
    category: "control",
  },
  {
    id: "position-indicator",
    en: "position indicator / floor indicator",
    cn: "楼层显示器 / 层显",
    abbr: "PI",
    category: "control",
  },
  {
    id: "traveling-cable",
    en: "traveling cable / trailing cable",
    cn: "随行电缆 / 随缆",
    category: "control",
  },
  {
    id: "intercom",
    en: "car intercom / emergency communication",
    cn: "轿厢对讲 / 应急通信",
    category: "control",
  },
  {
    id: "load-weighing",
    en: "load weighing device",
    cn: "称重装置",
    category: "control",
  },
  {
    id: "overload",
    en: "overload device / overload alarm",
    cn: "超载装置 / 超载报警",
    category: "control",
  },
  {
    id: "ard",
    en: "automatic rescue device",
    cn: "自动救援装置 / 停电应急平层",
    abbr: "ARD",
    category: "control",
  },
  {
    id: "ups",
    en: "uninterruptible power supply",
    cn: "不间断电源",
    abbr: "UPS",
    category: "control",
  },
  {
    id: "ic-card",
    en: "IC card access / floor access control",
    cn: "刷卡选层 / 楼层权限",
    category: "control",
  },

  // —— Safety ——
  {
    id: "governor",
    en: "overspeed governor",
    cn: "限速器",
    category: "safety",
  },
  {
    id: "safety-gear",
    en: "safety gear",
    cn: "安全钳",
    category: "safety",
  },
  {
    id: "buffer",
    en: "buffer (oil / spring / polyurethane)",
    cn: "缓冲器（液压 / 弹簧 / 聚氨酯）",
    category: "safety",
  },
  {
    id: "door-lock",
    en: "landing door lock / interlock",
    cn: "层门门锁 / 电气联锁",
    category: "safety",
  },
  {
    id: "final-limit",
    en: "final limit switch",
    cn: "极限开关",
    category: "safety",
  },
  {
    id: "inspection-switch",
    en: "inspection operation / inspection switch",
    cn: "检修运行 / 检修开关",
    category: "safety",
  },
  {
    id: "emergency-stop",
    en: "emergency stop button",
    cn: "急停按钮",
    category: "safety",
  },
  {
    id: "safety-circuit",
    en: "safety circuit / safety chain",
    cn: "安全回路",
    category: "safety",
  },
  {
    id: "asc-overspeed",
    en: "ascending car overspeed protection",
    cn: "轿厢上行超速保护",
    abbr: "ACOP",
    category: "safety",
  },
  {
    id: "ucmp",
    en: "unintended car movement protection",
    cn: "轿厢意外移动保护",
    abbr: "UCMP",
    category: "safety",
  },
  {
    id: "fireman-switch",
    en: "fireman's switch / firefighter service",
    cn: "消防开关 / 消防返回",
    category: "safety",
  },
  {
    id: "emergency-lighting",
    en: "emergency car lighting",
    cn: "应急照明",
    category: "safety",
  },
  {
    id: "safety-code",
    en: "safety code / standard (EN 81 / ASME A17.1 / GB)",
    cn: "安全规范 / 标准（EN 81、ASME、国标）",
    note: "出口项目务必确认适用标准。",
    category: "safety",
  },

  // —— Suspension ——
  {
    id: "guide-rail",
    en: "guide rail",
    cn: "导轨",
    category: "suspension",
  },
  {
    id: "car-rail",
    en: "car guide rail",
    cn: "轿厢导轨",
    category: "suspension",
  },
  {
    id: "cwt-rail",
    en: "counterweight guide rail",
    cn: "对重导轨",
    category: "suspension",
  },
  {
    id: "guide-shoe",
    en: "guide shoe / sliding shoe",
    cn: "导靴（滑动导靴）",
    category: "suspension",
  },
  {
    id: "roller-guide",
    en: "roller guide shoe",
    cn: "滚轮导靴",
    category: "suspension",
  },
  {
    id: "rail-bracket",
    en: "rail bracket",
    cn: "导轨支架",
    category: "suspension",
  },
  {
    id: "suspension-rope",
    en: "suspension rope / hoist rope",
    cn: "曳引钢丝绳 / 悬挂钢丝绳",
    category: "suspension",
  },
  {
    id: "steel-belt",
    en: "coated steel belt / flat belt",
    cn: "复合钢带 / 扁平曳引带",
    category: "suspension",
  },
  {
    id: "rope-fastening",
    en: "rope fastening / rope hitch",
    cn: "绳头组合 / 绳头装置",
    category: "suspension",
  },
  {
    id: "counterweight",
    en: "counterweight",
    cn: "对重",
    abbr: "CWT",
    category: "suspension",
  },
  {
    id: "compensation-chain",
    en: "compensation chain / compensation rope",
    cn: "补偿链 / 补偿绳",
    category: "suspension",
  },
  {
    id: "governor-rope",
    en: "governor rope",
    cn: "限速器绳",
    category: "suspension",
  },

  // —— Machine room ——
  {
    id: "machine-room",
    en: "machine room",
    cn: "机房",
    category: "machine-room",
  },
  {
    id: "machine-room-layout",
    en: "machine room layout",
    cn: "机房布置图",
    category: "machine-room",
  },
  {
    id: "main-power",
    en: "main power supply",
    cn: "主电源",
    category: "machine-room",
  },
  {
    id: "three-phase",
    en: "three-phase power (380V / 400V / 415V)",
    cn: "三相电源（电压因国家而异）",
    category: "machine-room",
  },
  {
    id: "machine-beam",
    en: "machine beam / support beam",
    cn: "承重梁 / 主机梁",
    category: "machine-room",
  },
  {
    id: "hook",
    en: "lifting hook / hoisting point",
    cn: "吊钩 / 吊装点",
    category: "machine-room",
  },
  {
    id: "ventilation",
    en: "machine room ventilation",
    cn: "机房通风",
    category: "machine-room",
  },
  {
    id: "hoistway-lighting",
    en: "hoistway lighting",
    cn: "井道照明",
    category: "machine-room",
  },
  {
    id: "pit-ladder",
    en: "pit ladder / access ladder",
    cn: "底坑爬梯",
    category: "machine-room",
  },
  {
    id: "governor-tension",
    en: "governor tension sheave",
    cn: "限速器张紧轮",
    category: "machine-room",
  },

  // —— Escalator ——
  {
    id: "escalator",
    en: "escalator",
    cn: "自动扶梯",
    category: "escalator",
  },
  {
    id: "moving-walk",
    en: "moving walk / moving walkway",
    cn: "自动人行道",
    category: "escalator",
  },
  {
    id: "step",
    en: "step",
    cn: "梯级",
    category: "escalator",
  },
  {
    id: "step-chain",
    en: "step chain",
    cn: "梯级链",
    category: "escalator",
  },
  {
    id: "balustrade",
    en: "balustrade",
    cn: "栏杆 / 扶手带侧护壁",
    category: "escalator",
  },
  {
    id: "handrail-belt",
    en: "handrail (belt)",
    cn: "扶手带",
    category: "escalator",
  },
  {
    id: "comb-plate",
    en: "comb plate / comb",
    cn: "梳齿板",
    category: "escalator",
  },
  {
    id: "landing-plate",
    en: "landing plate",
    cn: "前沿板 / 出入口盖板",
    category: "escalator",
  },
  {
    id: "truss",
    en: "truss",
    cn: "桁架",
    category: "escalator",
  },
  {
    id: "inclination",
    en: "inclination / incline angle (30° / 35°)",
    cn: "倾斜角",
    category: "escalator",
  },
  {
    id: "rise-escalator",
    en: "rise (escalator)",
    cn: "提升高度（扶梯）",
    category: "escalator",
  },
  {
    id: "glass-balustrade",
    en: "glass balustrade",
    cn: "玻璃栏板",
    category: "escalator",
  },

  // —— Install ——
  {
    id: "installation",
    en: "installation / erection",
    cn: "安装",
    category: "install",
  },
  {
    id: "commissioning",
    en: "commissioning / adjustment",
    cn: "调试",
    category: "install",
  },
  {
    id: "handover",
    en: "handover / take-over",
    cn: "移交 / 交工",
    category: "install",
  },
  {
    id: "acceptance-test",
    en: "acceptance test / inspection & acceptance",
    cn: "验收试验 / 验收",
    category: "install",
  },
  {
    id: "shop-drawing",
    en: "shop drawing / layout drawing",
    cn: "施工图 / 布置图",
    category: "install",
  },
  {
    id: "ga-drawing",
    en: "general arrangement drawing",
    cn: "总布置图",
    abbr: "GA",
    category: "install",
  },
  {
    id: "method-statement",
    en: "method statement / installation procedure",
    cn: "施工方案 / 安装工艺",
    category: "install",
  },
  {
    id: "scaffolding",
    en: "scaffolding / falsework",
    cn: "脚手架",
    category: "install",
  },
  {
    id: "alignment",
    en: "alignment / plumbing",
    cn: "找正 / 垂直度校正",
    category: "install",
  },
  {
    id: "no-load-test",
    en: "no-load test",
    cn: "空载试验",
    category: "install",
  },
  {
    id: "load-test",
    en: "load test / full-load test",
    cn: "载荷试验 / 满载试验",
    category: "install",
  },
  {
    id: "balancing-test",
    en: "balancing test / counterweight balance",
    cn: "平衡系数试验",
    category: "install",
  },
  {
    id: "running-in",
    en: "running-in / trial operation",
    cn: "试运行",
    category: "install",
  },

  // —— Maintenance ——
  {
    id: "preventive-maintenance",
    en: "preventive maintenance",
    cn: "预防性保养",
    abbr: "PM",
    category: "maintenance",
  },
  {
    id: "service-contract",
    en: "service / maintenance contract",
    cn: "维保合同",
    category: "maintenance",
  },
  {
    id: "call-out",
    en: "call-out / breakdown call",
    cn: "召修 / 急修",
    category: "maintenance",
  },
  {
    id: "entrapment",
    en: "passenger entrapment / trapped passengers",
    cn: "困人",
    note: "紧急情况优先用语：We will release the passengers safely.",
    category: "maintenance",
  },
  {
    id: "rescue-operation",
    en: "rescue operation / manual rescue",
    cn: "救援操作 / 盘车救援",
    category: "maintenance",
  },
  {
    id: "fault-code",
    en: "fault code / error code",
    cn: "故障代码",
    category: "maintenance",
  },
  {
    id: "downtime",
    en: "downtime / out of service",
    cn: "停梯时间 / 停运",
    category: "maintenance",
  },
  {
    id: "spare-parts",
    en: "spare parts / replacement parts",
    cn: "备件",
    category: "maintenance",
  },
  {
    id: "wear-parts",
    en: "wear parts / consumables",
    cn: "易损件",
    category: "maintenance",
  },
  {
    id: "lubrication",
    en: "lubrication",
    cn: "润滑",
    category: "maintenance",
  },
  {
    id: "noise-vibration",
    en: "noise and vibration",
    cn: "噪声与振动",
    category: "maintenance",
  },
  {
    id: "leveling-accuracy",
    en: "leveling accuracy / landing accuracy",
    cn: "平层精度",
    category: "maintenance",
  },
  {
    id: "riding-comfort",
    en: "riding comfort",
    cn: "乘坐舒适感",
    category: "maintenance",
  },
  {
    id: "modernization",
    en: "modernization / retrofit",
    cn: "改造 / 旧梯更新",
    category: "maintenance",
  },

  // —— Business ——
  {
    id: "specification",
    en: "technical specification / datasheet",
    cn: "技术规格书 / 参数表",
    category: "business",
  },
  {
    id: "quotation",
    en: "quotation / quote",
    cn: "报价",
    category: "business",
  },
  {
    id: "bom",
    en: "bill of materials",
    cn: "物料清单",
    abbr: "BOM",
    category: "business",
  },
  {
    id: "lead-time",
    en: "lead time / delivery time",
    cn: "交期 / 交货周期",
    category: "business",
  },
  {
    id: "exw-fob-cif",
    en: "EXW / FOB / CIF",
    cn: "工厂交货 / 离岸价 / 到岸价",
    note: "国际贸易常用贸易术语。",
    category: "business",
  },
  {
    id: "oem-odm",
    en: "OEM / ODM",
    cn: "贴牌 / 原始设计制造",
    category: "business",
  },
  {
    id: "scope-of-supply",
    en: "scope of supply",
    cn: "供货范围",
    note: "是否含安装、运输、土建配合要说清。",
    category: "business",
  },
  {
    id: "excluded-items",
    en: "excluded items / buyer’s scope",
    cn: "不含项目 / 甲方范围",
    category: "business",
  },
  {
    id: "warranty",
    en: "warranty / guarantee period",
    cn: "质保期",
    category: "business",
  },
  {
    id: "after-sales",
    en: "after-sales service",
    cn: "售后服务",
    category: "business",
  },
  {
    id: "site-survey",
    en: "site survey / site inspection",
    cn: "现场勘察",
    category: "business",
  },
  {
    id: "sample-car",
    en: "sample car / mock-up cabin",
    cn: "样梯 / 样厢",
    category: "business",
  },
  {
    id: "factory-acceptance",
    en: "factory acceptance test",
    cn: "出厂验收",
    abbr: "FAT",
    category: "business",
  },
  {
    id: "certificate",
    en: "certificate / type examination certificate",
    cn: "证书 / 型式试验证书",
    category: "business",
  },
  {
    id: "compliance",
    en: "code compliance / regulatory compliance",
    cn: "规范符合性 / 合规",
    category: "business",
  },
  {
    id: "phrase-capacity",
    en: "“What’s the rated capacity and speed?”",
    cn: "额定载重和速度分别是多少？",
    note: "接待常用问句。",
    category: "business",
  },
  {
    id: "phrase-shaft",
    en: "“Could you share the shaft dimensions and overhead?”",
    cn: "能否提供井道尺寸和顶层高度？",
    category: "business",
  },
  {
    id: "phrase-standard",
    en: "“Which safety code should we comply with?”",
    cn: "需要符合哪套安全标准？",
    category: "business",
  },
  {
    id: "phrase-delivery",
    en: "“The lead time is approximately 8–10 weeks.”",
    cn: "交期大约 8–10 周。",
    category: "business",
  },
  {
    id: "phrase-tour",
    en: "“Let me show you our machine room / sample car.”",
    cn: "我带您看看机房 / 样厢。",
    category: "business",
  },
];

export function getCategory(id: CategoryId): Category {
  const found = categories.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown category: ${id}`);
  return found;
}
