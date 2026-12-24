(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Project Data (Ordered 01 -> 08 Matching Project Card Grid Order)
     ------------------------------------------------------------------------ */
  var PROJECTS = [
    {
      id: "ncda",
      eyebrow: "01 / EXHIBITION DESIGN",
      badge: "省赛二等奖",
      title: "第十三届 NCDA 未来设计师·全国高校数字艺术设计大赛",
      summary: "获奖作品《时空穿梭》江门碉楼艺术体验馆空间设计（人居环境规划与设计组）。围绕岭南碉楼文化遗产展开数字互动展陈空间设计，将传统建筑风格、防御结构特征与历史使用功能转化为当代观众可感知的沉浸式展览体验。",
      points: [
        "提炼江门碉楼立面比例、拱券语汇与防御性空间特色，转译为当代艺术体验馆的结构秩序。",
        "结合现代数字科技与互动展览装置，降低大众理解传统岭南建筑文化的门槛。",
        "兼顾观展流线组织与沉浸氛围营造，增强展区叙事连续性与互动参与感。"
      ],
      tools: ["空间叙事", "互动展陈", "SketchUp", "D5 Render", "Photoshop"],
      outcome: "第十三届 NCDA 广东赛区二等奖（2025年8月）",
      media: [
        {
          src: "./assets/cert-ncda.jpg",
          alt: "2025 NCDA 第13届未来设计师全国高校数字艺术设计大赛广东赛区二等奖荣誉证书（周健豪《时空穿梭》江门碉楼艺术体验馆空间设计）",
          caption: "2025 NCDA 广东赛区二等奖荣誉证书 · 《时空穿梭》江门碉楼艺术体验馆空间设计"
        }
      ]
    },
    {
      id: "icad",
      eyebrow: "02 / URBAN COMMERCIAL STREET",
      badge: "★ 国际赛银奖",
      title: "第四届 ICAD 国际当代青年美术设计大赛",
      summary: "获奖作品《城市的连接-从化太平商业步行街改造》。立足广州市从化区太平商业步行街既有风貌与商业运营需求，系统提升步行尺度的空间活力与视觉识别度。",
      points: [
        "基于从化太平商业步行街现状调研，梳理人行动线、节点滞留空间与沿街商业界面问题。",
        "通过节点微更新与公共设施优化，改善街区步行舒适度与夜间商业氛围。",
        "平衡在地文化延续与现代商业消费体验，打造更具吸引力的社区商业步行街。"
      ],
      tools: ["城市更新", "商业步行街改造", "AutoCAD", "SketchUp", "Enscape / Lumion"],
      outcome: "第四届 ICAD 国际当代青年美术设计大赛 银奖（2024年8月）",
      media: [
        {
          src: "./assets/cert-icad.jpg",
          alt: "第四届 ICAD 国际当代青年美术设计大赛银奖获奖证书（周健豪《城市的连接-从化太平商业步行街改造》）",
          caption: "第四届 ICAD 国际赛银奖获奖证书 · 《城市的连接-从化太平商业步行街改造》"
        }
      ]
    },
    {
      id: "bim-master",
      eyebrow: "03 / MULTI-DISCIPLINE BIM",
      badge: "全国二等奖",
      title: "2024 年第七届“建模大师杯”全国建筑信息模型（BIM）建模大赛",
      summary: "获奖项目《新兴学校建设项目设计》。围绕公共建筑及房建、轨道交通、市政与装配式等多元工程方向开展建筑信息模型竞赛，全面锻炼高精度的多专业构件搭建与信息协同能力。",
      points: [
        "依据竞赛图纸规范完成《新兴学校建设项目设计》建筑、结构及专项构件的系统化 BIM 信息模型搭建。",
        "熟悉房建、轨道交通、市政与装配式方向的建模标准与空间逻辑。",
        "强化模型准确度、构件参数化表达及工程图纸校核能力，为实际室内落地奠定技术支撑。"
      ],
      tools: ["Revit", "AutoCAD", "BIM 建模规范", "装配式与房建协同"],
      outcome: "2024 年第七届“建模大师杯”全国 BIM 建模大赛 二等奖（2024年6月）",
      media: [
        {
          src: "./assets/cert-bim-master.jpg",
          alt: "2024年第七届建模大师杯全国建筑信息模型（BIM）建模大赛二等奖荣誉证书（周健豪《新兴学校建设项目设计》）",
          caption: "2024 第七届“建模大师杯”全国 BIM 建模大赛二等奖荣誉证书 · 《新兴学校建设项目设计》"
        }
      ]
    },
    {
      id: "villa-bim",
      eyebrow: "04 / ARCHITECTURAL BIM",
      badge: "★ 一等奖",
      title: "小别墅 BIM 建模大赛",
      summary: "参加上海红瓦信息科技有限公司（红瓦科技）举办的“小别墅 BIM 建模大赛”，运用 Revit 根据原始建筑图纸完整搭建高精度三维信息模型，在体块关系、空间标高、门窗构件及图纸一致性方面斩获一等奖。",
      points: [
        "准确识读建筑平面图与立剖面关系，高效构建完整的小别墅 Revit 信息模型。",
        "细致把控建筑内外空间尺度、楼梯与屋面节点构造，确保模型几何严谨无冲突。",
        "输出规范视图与清晰的空间表达，以高完成度与精度获评竞赛一等奖。"
      ],
      tools: ["Revit", "AutoCAD", "建筑信息模型", "节点深化"],
      outcome: "红瓦科技“小别墅 BIM 建模大赛” 一等奖（2024年1月）",
      media: [
        {
          src: "./assets/cert-villa-bim.jpg",
          alt: "红瓦科技小别墅 BIM 建模大赛一等奖荣誉证书（周健豪）",
          caption: "红瓦科技“小别墅 BIM 建模大赛”一等奖荣誉证书（2024年1月）"
        }
      ]
    },
    {
      id: "furniture-showroom",
      eyebrow: "05 / COMMERCIAL INTERIOR",
      badge: "真实项目落地",
      title: "家具厂展厅与办公区改造设计",
      summary: "承接真实甲方商业室内空间委托，在原始场地框架内重新规划展厅陈列区与日常办公区功能布局，完成空间三维建模与效果图渲染并实现项目落地。",
      points: [
        "充分理解甲方展示产品线与日常办公接待需求，重构原始平面动线与分区比例。",
        "兼顾家具展品的陈列视觉焦点与办公区高效实用性，优化灯光层次与材质搭配。",
        "通过三维建模与高保真效果图渲染清晰传递设计意图，顺利推进施工落地。"
      ],
      tools: ["AutoCAD", "SketchUp", "3ds Max", "D5 Render / Enscape", "商业落地"],
      outcome: "甲方认可并完成商业项目落地"
    },
    {
      id: "campus-plaza",
      eyebrow: "06 / PUBLIC RENOVATION",
      badge: "真实项目落地",
      title: "校园教学楼架空层广场改造",
      summary: "针对校园教学楼架空层及明德广场存量公共空间实施翻新改造，以精准建模还原场地现状为基础，重新激活师生交流、文化展陈与休憩活动复合功能并实现落地。",
      points: [
        "结合现场实测精准建模还原教学楼架空层柱网结构、入口大台阶及明德广场周边现状。",
        "围绕师生课余通行、文化展陈墙与遮阴休憩需求，优化空间功能布局与建筑立面视觉氛围。",
        "输出高保真多视角改造效果图，助力方案评审通过并顺利完成项目落地。"
      ],
      tools: ["现状建模还原", "存量空间改造", "SketchUp", "Enscape / Lumion", "Photoshop"],
      outcome: "校园公共空间改造项目落地",
      mediaTitle: "项目方案效果图",
      media: [
        {
          src: "./assets/proj-campus-2.jpg",
          alt: "校园教学楼架空层广场改造效果图：明德广场教学楼正面与架空层视角",
          captionTitle: "明德广场教学楼正面",
          captionSub: "主立面台阶与架空层文化展墙效果图",
          caption: "明德广场教学楼正面 — 主立面台阶与架空层文化展墙效果图"
        },
        {
          src: "./assets/proj-campus-1.jpg",
          alt: "校园教学楼架空层广场改造效果图：明德广场教学楼背面与架空层视角",
          captionTitle: "明德广场教学楼背面",
          captionSub: "入口台阶与通透架空层公区效果图",
          caption: "明德广场教学楼背面 — 入口台阶与通透架空层公区效果图"
        }
      ]
    },
    {
      id: "archive404-vr",
      eyebrow: "07 / WEBXR & 3DGS EXHIBITION",
      badge: "团队协作 · WebXR / VR",
      title: "《第404号档案馆 VR》沉浸式虚拟艺术展厅",
      summary: "香港岭南大学 ATB 硕士阶段与组员协作完成的跨平台 WebXR 虚拟艺术展厅项目。将空间策展叙事与 Vibe Coding（AI 协同编程）结合，打造从桌面浏览器到 Meta Quest VR 头显无缝漫游的四幕式记忆画廊。",
      points: [
        "【空间叙事与情绪光影调度】构建“纯白潜意识主展厅 → 梵高《阿尔勒的卧室》、马格里特《戈尔康达》、霍珀《夜游者》三幅名画记忆画境 → 暖木美术馆尾声”的多场景展陈动线，以材质与氛围反差强化沉浸体验。",
        "【前沿 3D 空间技术落地】借助 Vibe Coding 协同完成基于 WebXR 与 3D Gaussian Splatting（32~112 MB 三维高斯泼溅场景）的交互开发，支持贴掌入画、信物收集、3D 空间菜单与 VR 内无缝跃迁。",
        "【跨平台联调与团队交付】与组员协作推进场景联调、Meta Quest 适配诊断及 GitHub Pages 上线发布，拓展了空间设计师在虚拟展陈与数字互动场景的跨界落地边界。"
      ],
      tools: ["Vibe Coding", "WebXR / Meta Quest", "3D Gaussian Splatting", "虚拟空间策展", "团队协作交付"],
      outcome: "团队协作上线运行（支持桌面 3D 漫游与 Meta Quest VR 沉浸体验）",
      mediaTitle: "在线项目界面预览",
      media: [
        {
          src: "./assets/proj-archive404.jpg",
          alt: "《第404号档案馆 VR》在线入口页面截图，展示主展厅与三幅世界名画 3DGS VR 记忆场景",
          captionTitle: "《第404号档案馆 VR》在线场景入口页",
          captionSub: "支持桌面 3D 漫游与 Meta Quest WebXR 沉浸体验",
          caption: "《第404号档案馆 VR》在线场景入口页 — 支持桌面 3D 漫游与 Meta Quest WebXR 沉浸体验"
        }
      ],
      liveUrl: "https://jianhaozhouglitch.github.io/Archive404-VR/",
      liveLabel: "在线体验第404号档案馆 VR ↗"
    },
    {
      id: "blue-symbiosis",
      eyebrow: "08 / INTERACTIVE BRAND WEB",
      badge: "独立开发 · Vibe Coding",
      title: "《蔚蓝共生计划》海洋微塑料治理与文创交互网站",
      summary: "香港岭南大学 ATB 硕士阶段个人独立运用 Vibe Coding（AI 协同编程）从 0 到 1 构思、设计与开发上线的品牌数字交互体验站。围绕海洋微塑料再生文创与线下多感官艺术展，完整呈现商业闭环、材质溯源与高参与度 Web 互动。",
      points: [
        "【独立从 0 到 1 商业与体验闭环】贯通“AI 无人打捞 → 聚合物识别分类 → 绿色溶解纯化 → 再生文创成型 → 线下多感官艺术展预约”全链路，以可交互网页替代静态方案汇报，大幅增强商业说服力。",
        "【多模块高交互前端原型自研】独立通过 Vibe Coding 构建 Canvas 100x–400x 微观分子显微镜、海洋塑料溯源手绘 GIS 地图、3D 翻转 NFT 数字护照（支持产品切换与打卡海报生成）、Canvas 声波护渔小游戏及商业反哺计算器。",
        "【材质叙事与 O2O 空间融合】将 HDPE 等回收海洋塑料的再生工艺、NFC 碰一碰物联溯源与线下沉浸式体验展预约有机衔接，体现极强的 AI 工具驾驭力与跨学科独立交付能力。"
      ],
      tools: ["Vibe Coding", "HTML / CSS / Canvas JS", "交互原型设计", "品牌与体验策展", "独立全流程上线"],
      outcome: "个人独立完成全站设计、开发与 GitHub Pages 上线交付",
      mediaTitle: "在线项目界面预览",
      media: [
        {
          src: "./assets/proj-blue-symbiosis.jpg",
          alt: "《蔚蓝共生计划》海洋环保文创数字交互网站首页预览，展示海洋空间站思维蓝图与微塑料治理四步曲",
          captionTitle: "《蔚蓝共生计划》首页主视觉与治理蓝图",
          captionSub: "个人独立完成 Vibe Coding 开发与线上交互部署",
          caption: "《蔚蓝共生计划》首页主视觉与治理蓝图 — 个人独立 Vibe Coding 开发上线"
        }
      ],
      liveUrl: "https://jianhaozhouglitch.github.io/Blue-symbiosis/",
      liveLabel: "在线体验蔚蓝共生计划 ↗"
    },
    {
      id: "moonlight-mod",
      eyebrow: "09 / ANDROID MOD · VIBE CODING",
      badge: "个人兴趣 · 独立重构",
      title: "《Zhou's Moonlight》安卓远程串流客户端深度重构",
      summary: "个人兴趣驱动的 Vibe Coding 跨界实战项目。针对安卓开源远程串流软件 Moonlight 在三星平板生态下的交互与视觉痛点，利用 Antigravity 进行源码级分析与深度二次开发，重新设计更现代、贴合三星 One UI 风格的客户端界面，并大幅重构触控板交互逻辑，实现 1:1 还原 Windows 端原生触控板手感。",
      points: [
        "【真实痛点定位与硬件适配】原版 Moonlight 在远程串流时无法正确识别三星官方触控板键盘，存在触控板方向错误、难以正常操控的问题；依托 Antigravity 协同排查并重构输入事件处理链路，彻底解决三星官方触控板键盘的识别与方向异常。",
        "【1:1 Windows 原生触控板手感与多指手势】深度优化远程串流触控板操控体验，做到与 Windows 端触控板 1:1 一致的使用手感，完整支持平滑上下滚动、双指捏合缩放，以及原版 Moonlight 不支持的 Windows 原生三指、四指多任务手势映射。",
        "【贴合三星系统风格的现代 UI 重构】摒弃原版陈旧的深灰界面、传统平铺列表与旧式勾选框，围绕三星 One UI 设计语言重构主页主机卡片与设置页分组圆角卡片、信息层级及现代开关控件，显著提升大屏平板端的视觉品质与操作直觉。"
      ],
      tools: ["Antigravity", "Vibe Coding", "Android 开源二次开发", "三星 One UI 界面重构", "触控板多指手势映射"],
      outcome: "独立完成界面现代重构与 1:1 Windows 触控板全手势体验落地",
      mediaTitle: "修改前后界面对比（主页 & 设置页）",
      media: [
        {
          src: "./assets/proj-moonlight-new-home.jpg",
          alt: "Zhou's Moonlight 修改后主页界面截图，采用贴合三星 One UI 风格的浅色现代卡片布局",
          captionTitle: "修改后主页界面",
          captionSub: "贴合三星 One UI 的现代浅色卡片布局",
          caption: "修改后主页界面 — 贴合三星 One UI 的现代浅色卡片布局（Zhou's Moonlight）"
        },
        {
          src: "./assets/proj-moonlight-old-home.jpg",
          alt: "原版 Moonlight 主页界面截图，深灰底色搭配传统图标排布",
          captionTitle: "原版主页界面",
          captionSub: "原版深灰底色与传统图标排布",
          caption: "原版主页界面 — 原版深灰底色与传统图标排布"
        },
        {
          src: "./assets/proj-moonlight-new-settings.jpg",
          alt: "Zhou's Moonlight 修改后设置界面截图，采用分组圆角卡片与现代切换开关控件",
          captionTitle: "修改后设置界面",
          captionSub: "分组圆角卡片与现代开关控件重构",
          caption: "修改后设置界面 — 分组圆角卡片与现代开关控件重构"
        },
        {
          src: "./assets/proj-moonlight-old-settings.jpg",
          alt: "原版 Moonlight 设置界面截图，深灰平铺列表搭配旧式方框勾选框",
          captionTitle: "原版设置界面",
          captionSub: "原版深灰平铺列表与旧式勾选框",
          caption: "原版设置界面 — 原版深灰平铺列表与旧式勾选框"
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  var root = document.documentElement;
  var ambientCanvas = document.querySelector(".ambient-canvas");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var topbar = document.getElementById("topbar");
  var mobileMenuBtn = document.getElementById("mobileMenuBtn");
  var mobileDrawer = document.getElementById("mobileDrawer");
  var progressBar = document.getElementById("progressBar");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".main-nav a"));
  var navIndicator = document.getElementById("navIndicator");
  var railDots = Array.prototype.slice.call(document.querySelectorAll(".rail-dot"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-section]"));
  var dockSectionEls = Array.prototype.slice.call(document.querySelectorAll("[data-dock-section]"));
  var puzzleLayer = document.getElementById("puzzleLayer");
  var puzzleBoardWrap = document.getElementById("puzzleBoardWrap");
  var puzzleSvg = document.getElementById("puzzleSvg");
  var puzzleCarveLayer = document.getElementById("puzzleCarveLayer");
  var puzzleCarveSvg = document.getElementById("puzzleCarveSvg");
  var puzzleHud = document.getElementById("puzzleHud");
  var puzzleHudCount = document.getElementById("puzzleHudCount");
  var puzzleHudText = document.getElementById("puzzleHudText");
  var stageWrapEls = Array.prototype.slice.call(document.querySelectorAll("[data-puzzle-stage]"));
  var toastEl = document.getElementById("toast");

  // Cached viewport & document layout metrics (refreshed on load/resize/filter — zero reflows during scroll!)
  var cachedVW = window.innerWidth || 1280;
  var cachedVH = window.innerHeight || 800;
  var cachedScrollH = document.documentElement.scrollHeight || 1;
  var cachedMaxScroll = Math.max(1, cachedScrollH - cachedVH);
  var cachedSectionTops = [];

  function scrollToSectionId(id) {
    if (!id) return;
    var sec = document.getElementById(id);
    if (!sec) return;
    var wrap = sec.closest ? sec.closest("[data-puzzle-stage]") : sec.parentElement;
    var targetY = wrap ? wrap.offsetTop : sec.offsetTop;
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: reducedMotion ? "auto" : "smooth"
    });
  }

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function smootherstep(t) {
    var c = clamp01(t);
    return c * c * c * (c * (c * 6 - 15) + 10);
  }

  /* ------------------------------------------------------------------------
     0. 6-Piece Interlocking Jigsaw Puzzle Builder & Scroll Choreography
     ------------------------------------------------------------------------ */
  var PUZZLE_META = [
    {
      idx: 0,
      col: 0,
      row: 0,
      sectionId: "home",
      num: "00",
      eyebrow: "00 / OVERVIEW",
      label: "概览与亮点",
      sub: "从构想到落地 · 商业空间全案",
      badge: "46 店 100% 落地",
      bgA: "#fdf5e9",
      bgB: "#f3dec2",
      accent: "#c85a32",
      img: "./assets/illus-hero.png"
    },
    {
      idx: 1,
      col: 1,
      row: 0,
      sectionId: "education",
      num: "01",
      eyebrow: "01 / EDUCATION",
      label: "教育背景与荣誉",
      sub: "广州软件学院 · 香港岭南大学",
      badge: "港校 ATB · 优秀毕设",
      bgA: "#eef6f0",
      bgB: "#c9e0d0",
      accent: "#1f5748",
      img: "./assets/illus-education.png"
    },
    {
      idx: 2,
      col: 2,
      row: 0,
      sectionId: "projects",
      num: "02",
      eyebrow: "02 / PROJECTS",
      label: "代表项目经历",
      sub: "空间展陈 · BIM · Vibe Coding",
      badge: "9 项代表作品",
      bgA: "#fbf3df",
      bgB: "#ead5ad",
      accent: "#a37120",
      img: "./assets/illus-projects.png"
    },
    {
      idx: 3,
      col: 0,
      row: 1,
      sectionId: "skills",
      num: "03",
      eyebrow: "03 / SKILLS",
      label: "核心技能与资质",
      sub: "CAD / SU / D5 / Revit 全栈链",
      badge: "BIM 一级认证",
      bgA: "#edf4fa",
      bgB: "#c5d8ea",
      accent: "#2d5a7b",
      img: "./assets/illus-skills.png"
    },
    {
      idx: 4,
      col: 1,
      row: 1,
      sectionId: "experience",
      num: "04",
      eyebrow: "04 / EXPERIENCE",
      label: "工作经历实战",
      sub: "广州合纵 · 商业饮品门店全案",
      badge: "需求到渲染闭环",
      bgA: "#faeee7",
      bgB: "#eac9b6",
      accent: "#b54b27",
      img: "./assets/illus-experience.png"
    },
    {
      idx: 5,
      col: 2,
      row: 1,
      sectionId: "contact",
      num: "05",
      eyebrow: "05 / CONTACT",
      label: "联系与面试邀约",
      sub: "期待共筑下一座理想落地空间",
      badge: "jianhaozhou930@gmail.com",
      bgA: "#f4f0f8",
      bgB: "#d9cde4",
      accent: "#5b4875",
      img: ""
    }
  ];

  var PZ_CW = 400;
  var PZ_CH = 360;
  var PZ_BW = 1200;
  var PZ_BH = 720;
  var PZ_CR = 24;
  // Balanced alternating internal edge tabs (at most 1-2 inward blanks per piece for generous safe typography!)
  var PZ_V_TABS = [
    [1, 1],
    [-1, -1]
  ];
  var PZ_H_TABS = [
    [-1, 1, -1]
  ];

  function createSvgEl(tag, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "xlink:href") {
          el.setAttributeNS("http://www.w3.org/1999/xlink", "href", attrs[k]);
        } else {
          el.setAttribute(k, attrs[k]);
        }
      });
    }
    return el;
  }

  function buildJigsawEdgeCubics(x0, y0, x1, y1, nx, ny, sign) {
    var dx = x1 - x0;
    var dy = y1 - y0;
    var len = Math.sqrt(dx * dx + dy * dy);
    var tx = dx / len;
    var ty = dy / len;
    var s = sign || 1;

    function pt(u, v) {
      return [
        x0 + tx * (u * len) + nx * (v * len * s),
        y0 + ty * (u * len) + ny * (v * len * s)
      ];
    }

    var p0 = pt(0, 0);
    var c1a = pt(0.24, 0.0);
    var c1b = pt(0.375, -0.036);
    var p1 = pt(0.415, 0.024);

    var c2a = pt(0.439, 0.060);
    var c2b = pt(0.375, 0.155);
    var p2 = pt(0.500, 0.155);

    var c3a = pt(0.625, 0.155);
    var c3b = pt(0.561, 0.060);
    var p3 = pt(0.585, 0.024);

    var c4a = pt(0.625, -0.036);
    var c4b = pt(0.760, 0.0);
    var p4 = pt(1.0, 0.0);

    return [
      [p0, c1a, c1b, p1],
      [p1, c2a, c2b, p2],
      [p2, c3a, c3b, p3],
      [p3, c4a, c4b, p4]
    ];
  }

  function appendCubics(dArr, cubics, reverse) {
    function f(n) { return Number(n.toFixed(2)); }
    if (!reverse) {
      for (var i = 0; i < cubics.length; i++) {
        var seg = cubics[i];
        dArr.push("C " + f(seg[1][0]) + " " + f(seg[1][1]) + " " + f(seg[2][0]) + " " + f(seg[2][1]) + " " + f(seg[3][0]) + " " + f(seg[3][1]));
      }
    } else {
      for (var j = cubics.length - 1; j >= 0; j--) {
        var rseg = cubics[j];
        dArr.push("C " + f(rseg[2][0]) + " " + f(rseg[2][1]) + " " + f(rseg[1][0]) + " " + f(rseg[1][1]) + " " + f(rseg[0][0]) + " " + f(rseg[0][1]));
      }
    }
  }

  function buildPuzzlePiecePath(col, row) {
    var x0 = col * PZ_CW;
    var y0 = row * PZ_CH;
    var x1 = x0 + PZ_CW;
    var y1 = y0 + PZ_CH;
    var r = PZ_CR;
    var tlRound = col === 0 && row === 0;
    var trRound = col === 2 && row === 0;
    var brRound = col === 2 && row === 1;
    var blRound = col === 0 && row === 1;

    var d = [];
    // Start point on top edge
    d.push("M " + (tlRound ? (x0 + r) : x0) + " " + y0);

    // 1. TOP EDGE (left -> right)
    if (row === 0) {
      d.push("L " + (trRound ? (x1 - r) : x1) + " " + y0);
      if (trRound) {
        d.push("Q " + x1 + " " + y0 + " " + x1 + " " + (y0 + r));
      }
    } else {
      var topCubics = buildJigsawEdgeCubics(x0, y0, x1, y0, 0, 1, PZ_H_TABS[0][col]);
      appendCubics(d, topCubics, false);
    }

    // 2. RIGHT EDGE (top -> bottom)
    if (col === 2) {
      d.push("L " + x1 + " " + (brRound ? (y1 - r) : y1));
      if (brRound) {
        d.push("Q " + x1 + " " + y1 + " " + (x1 - r) + " " + y1);
      }
    } else {
      var rightCubics = buildJigsawEdgeCubics(x1, y0, x1, y1, 1, 0, PZ_V_TABS[row][col]);
      appendCubics(d, rightCubics, false);
    }

    // 3. BOTTOM EDGE (right -> left)
    if (row === 1) {
      d.push("L " + (blRound ? (x0 + r) : x0) + " " + y1);
      if (blRound) {
        d.push("Q " + x0 + " " + y1 + " " + x0 + " " + (y1 - r));
      }
    } else {
      var botCubics = buildJigsawEdgeCubics(x0, y1, x1, y1, 0, 1, PZ_H_TABS[0][col]);
      appendCubics(d, botCubics, true);
    }

    // 4. LEFT EDGE (bottom -> top)
    if (col === 0) {
      d.push("L " + x0 + " " + (tlRound ? (y0 + r) : y0));
      if (tlRound) {
        d.push("Q " + x0 + " " + y0 + " " + (x0 + r) + " " + y0);
      }
    } else {
      var leftCubics = buildJigsawEdgeCubics(x0, y0, x0, y1, 1, 0, PZ_V_TABS[row][col - 1]);
      appendCubics(d, leftCubics, true);
    }

    d.push("Z");
    return d.join(" ");
  }

  var puzzlePieces = [];
  var puzzlePiecesLayer = null;
  var carveGroupEl = null;
  var carveCurtainEl = null;
  var carveCurtainTintEl = null;
  var carveCurtainGridEl = null;
  var carveGlowEl = null;
  var carveOutlineEl = null;
  var carveInnerEl = null;
  var activeCarveIdx = -1;
  var carveStartScale = 6.8;
  var CARVE_OUTER_RECT = "M -8000 -8000 H 9200 V 8720 H -8000 Z ";

  function buildJigsawBoard() {
    if (!puzzleSvg) return;
    puzzleSvg.innerHTML = "";

    var defs = createSvgEl("defs");

    // Architectural drafting micro-grid pattern
    var gridPat = createSvgEl("pattern", {
      id: "pzDraftGrid",
      width: "32",
      height: "32",
      patternUnits: "userSpaceOnUse"
    });
    gridPat.appendChild(createSvgEl("path", {
      d: "M 32 0 L 0 0 0 32",
      fill: "none",
      stroke: "rgba(21,32,28,0.048)",
      "stroke-width": "1"
    }));
    defs.appendChild(gridPat);

    PUZZLE_META.forEach(function (meta) {
      var grad = createSvgEl("linearGradient", {
        id: "pzGrad" + meta.idx,
        x1: "0%",
        y1: "0%",
        x2: "100%",
        y2: "100%"
      });
      grad.appendChild(createSvgEl("stop", { offset: "0%", "stop-color": meta.bgA }));
      grad.appendChild(createSvgEl("stop", { offset: "100%", "stop-color": meta.bgB }));
      defs.appendChild(grad);
    });

    puzzleSvg.appendChild(defs);

    // Base recessed architectural puzzle board tray
    var boardGroup = createSvgEl("g", { class: "pz-board-base" });
    boardGroup.appendChild(createSvgEl("rect", {
      x: "0",
      y: "0",
      width: String(PZ_BW),
      height: String(PZ_BH),
      rx: String(PZ_CR),
      ry: String(PZ_CR),
      class: "pz-board-frame"
    }));

    var slotsLayer = createSvgEl("g", { class: "pz-slots-layer" });
    puzzlePiecesLayer = createSvgEl("g", { class: "pz-pieces-layer" });

    puzzlePieces = PUZZLE_META.map(function (meta) {
      var pathD = buildPuzzlePiecePath(meta.col, meta.row);
      var x0 = meta.col * PZ_CW;
      var y0 = meta.row * PZ_CH;
      var cx = x0 + PZ_CW * 0.5;
      var cy = y0 + PZ_CH * 0.5;

      // Clip path in board coordinates
      var clip = createSvgEl("clipPath", { id: "pzClip" + meta.idx });
      clip.appendChild(createSvgEl("path", { d: pathD }));
      defs.appendChild(clip);

      // 1. Empty recessed slot in background board
      var slotG = createSvgEl("g", { class: "pz-slot-group" });
      var slotPath = createSvgEl("path", { d: pathD, class: "pz-slot" });
      slotG.appendChild(slotPath);

      var slotNum = createSvgEl("text", { x: String(cx), y: String(cy - 4), class: "pz-slot-num" });
      slotNum.textContent = meta.num;
      slotG.appendChild(slotNum);

      var slotName = createSvgEl("text", { x: String(cx), y: String(cy + 24), class: "pz-slot-name" });
      slotName.textContent = meta.label;
      slotG.appendChild(slotName);

      slotsLayer.appendChild(slotG);

      // 2. Complete visual jigsaw piece group
      var pieceG = createSvgEl("g", {
        class: "pz-piece-group",
        "data-piece-idx": String(meta.idx),
        "data-target-section": meta.sectionId
      });

      // Fast pure-vector dual shadow layers (GPU-friendly lift depth without CPU feDropShadow blur!)
      var shadow2 = createSvgEl("path", {
        d: pathD,
        class: "pz-piece-shadow-2",
        transform: "translate(0 18)"
      });
      var shadow1 = createSvgEl("path", {
        d: pathD,
        class: "pz-piece-shadow-1",
        transform: "translate(0 9)"
      });
      pieceG.appendChild(shadow2);
      pieceG.appendChild(shadow1);

      var clippedBody = createSvgEl("g", { "clip-path": "url(#pzClip" + meta.idx + ")" });

      // Mineral watercolor paper fill (expanded slightly beyond cell to fill protruding tabs!)
      clippedBody.appendChild(createSvgEl("rect", {
        x: String(x0 - 95),
        y: String(y0 - 95),
        width: String(PZ_CW + 190),
        height: String(PZ_CH + 190),
        fill: "url(#pzGrad" + meta.idx + ")"
      }));
      clippedBody.appendChild(createSvgEl("rect", {
        x: String(x0 - 95),
        y: String(y0 - 95),
        width: String(PZ_CW + 190),
        height: String(PZ_CH + 190),
        fill: "url(#pzDraftGrid)"
      }));

      // Compute exact unclipped inner safe box clear of any inward jigsaw blanks
      var inLeft = meta.col > 0 && PZ_V_TABS[meta.row][meta.col - 1] === 1;
      var inRight = meta.col < 2 && PZ_V_TABS[meta.row][meta.col] === -1;
      var inTop = meta.row === 1 && PZ_H_TABS[0][meta.col] === 1;
      var inBottom = meta.row === 0 && PZ_H_TABS[0][meta.col] === -1;

      var sx = x0 + (inLeft ? 64 : 26);
      var sy = y0 + (inTop ? 68 : 26);
      var sw = PZ_CW - (inLeft ? 64 : 26) - (inRight ? 64 : 22);
      var sh = PZ_CH - (inTop ? 68 : 26) - (inBottom ? 68 : 24);
      var midY = sy + sh * 0.5;

      // Soft ambient corner wash circle
      clippedBody.appendChild(createSvgEl("circle", {
        cx: String(sx + sw * 0.78),
        cy: String(midY),
        r: "128",
        fill: "rgba(255,255,255,0.42)"
      }));

      // Architectural plate artwork inside each tile's right safe area (deferred until idle/demand so Hero LCP wins bandwidth!)
      var imgEl = null;
      if (meta.img) {
        var artW = Math.min(116, sw * 0.36);
        var artH = Math.min(sh - 16, artW * 1.38);
        imgEl = createSvgEl("image", {
          "data-href": meta.img,
          x: String(sx + sw - artW - 2),
          y: String(midY - artH * 0.5),
          width: artW.toFixed(1),
          height: artH.toFixed(1),
          preserveAspectRatio: "xMidYMid meet",
          opacity: "0.92"
        });
        clippedBody.appendChild(imgEl);
      } else {
        // Bespoke architectural compass rose + monogram Z seal for Piece 05 (Contact)
        var sealX = sx + sw - 68;
        var sealY = midY;
        clippedBody.appendChild(createSvgEl("circle", {
          cx: String(sealX), cy: String(sealY), r: "64",
          fill: "none", stroke: "rgba(21,32,28,0.16)", "stroke-width": "1.2", "stroke-dasharray": "5 5"
        }));
        clippedBody.appendChild(createSvgEl("circle", {
          cx: String(sealX), cy: String(sealY), r: "42",
          fill: "rgba(22,38,33,0.92)"
        }));
        clippedBody.appendChild(createSvgEl("line", {
          x1: String(sealX - 76), y1: String(sealY), x2: String(sealX + 76), y2: String(sealY),
          stroke: "rgba(21,32,28,0.14)", "stroke-width": "1"
        }));
        clippedBody.appendChild(createSvgEl("line", {
          x1: String(sealX), y1: String(sealY - 76), x2: String(sealX), y2: String(sealY + 76),
          stroke: "rgba(21,32,28,0.14)", "stroke-width": "1"
        }));
        var sealZ = createSvgEl("text", {
          x: String(sealX), y: String(sealY + 13),
          "text-anchor": "middle",
          fill: "#f5efe6",
          "font-family": "'Cormorant Garamond', Georgia, serif",
          "font-size": "38",
          "font-weight": "600"
        });
        sealZ.textContent = "Z";
        clippedBody.appendChild(sealZ);
      }

      // Architectural corner drafting crosshairs
      var tx = sx + 6;
      var ty = sy + 12;
      clippedBody.appendChild(createSvgEl("path", {
        d: "M " + (tx - 7) + " " + ty + " H " + (tx + 7) + " M " + tx + " " + (ty - 7) + " V " + (ty + 7),
        class: "pz-reg-mark"
      }));

      // Vertically balanced editorial typography block inside safe box
      var blockTop = midY - 82;

      // Chapter tag pill
      var chipRect = createSvgEl("rect", {
        x: String(sx),
        y: String(blockTop),
        width: "130",
        height: "23",
        rx: "5",
        class: "pz-chip-bg"
      });
      clippedBody.appendChild(chipRect);
      var chipTxt = createSvgEl("text", {
        x: String(sx + 11),
        y: String(blockTop + 15.5),
        class: "pz-chip-txt"
      });
      chipTxt.textContent = meta.eyebrow;
      clippedBody.appendChild(chipTxt);

      // Chapter Serif title
      var titleEl = createSvgEl("text", {
        x: String(sx),
        y: String(blockTop + 60),
        class: "pz-title"
      });
      titleEl.textContent = meta.label;
      clippedBody.appendChild(titleEl);

      // Divider rule
      clippedBody.appendChild(createSvgEl("line", {
        x1: String(sx),
        y1: String(blockTop + 76),
        x2: String(sx + 148),
        y2: String(blockTop + 76),
        stroke: meta.accent,
        "stroke-width": "2",
        opacity: "0.75"
      }));

      // Subtitle
      var subEl = createSvgEl("text", {
        x: String(sx),
        y: String(blockTop + 102),
        class: "pz-sub"
      });
      subEl.textContent = meta.sub;
      clippedBody.appendChild(subEl);

      // Key highlight badge pill (auto-sized to exact rendered text width)
      var badgeRect = createSvgEl("rect", {
        x: String(sx),
        y: String(blockTop + 122),
        width: "168",
        height: "27",
        rx: "13.5",
        class: "pz-badge-bg"
      });
      clippedBody.appendChild(badgeRect);
      var badgeTxt = createSvgEl("text", {
        x: String(sx + 14),
        y: String(blockTop + 139.5),
        class: "pz-badge-txt"
      });
      badgeTxt.textContent = meta.badge;
      clippedBody.appendChild(badgeTxt);

      // Subtle inner highlight along puzzle edge
      clippedBody.appendChild(createSvgEl("path", { d: pathD, class: "pz-piece-inner-hi" }));
      pieceG.appendChild(clippedBody);

      // Crisp interlocking seam outline
      var seamPath = createSvgEl("path", { d: pathD, class: "pz-piece-seam" });
      pieceG.appendChild(seamPath);

      // Animated contour drawing stroke (traces jigsaw shape during Phase 1)
      var tracePath = createSvgEl("path", { d: pathD, class: "pz-trace-outline" });
      pieceG.appendChild(tracePath);

      // Magnetic snap golden shimmer stroke
      var snapRim = createSvgEl("path", { d: pathD, class: "pz-snap-rim" });
      pieceG.appendChild(snapRim);

      // Click-to-jump when finale is active
      pieceG.addEventListener("click", function () {
        if (!puzzleLayer || !puzzleLayer.classList.contains("is-finale")) return;
        scrollToSectionId(meta.sectionId);
      });

      puzzlePiecesLayer.appendChild(pieceG);

      var pathLen = 1900;
      try {
        if (typeof tracePath.getTotalLength === "function") {
          pathLen = Math.ceil(tracePath.getTotalLength());
        }
      } catch (e) {
        pathLen = 1900;
      }
      tracePath.style.strokeDasharray = String(pathLen);
      tracePath.style.strokeDashoffset = String(pathLen);

      return {
        meta: meta,
        pathD: pathD,
        cx: cx,
        cy: cy,
        group: pieceG,
        shadow1: shadow1,
        shadow2: shadow2,
        imgEl: imgEl,
        _imgLoaded: !imgEl,
        chipRect: chipRect,
        chipTxt: chipTxt,
        badgeRect: badgeRect,
        badgeTxt: badgeTxt,
        slotPath: slotPath,
        tracePath: tracePath,
        snapRim: snapRim,
        pathLen: pathLen,
        _state: "",
        _op: "",
        _xform: "",
        _shadowOp: "",
        _target: false,
        _rimOp: "",
        _flying: false
      };
    });

    boardGroup.appendChild(slotsLayer);
    boardGroup.appendChild(puzzlePiecesLayer);
    puzzleSvg.appendChild(boardGroup);
    fitPuzzlePillWidths();

    // Build fullscreen edge-inward jigsaw carve overlay SVG (sits above <main> during contraction)
    if (puzzleCarveSvg) {
      puzzleCarveSvg.innerHTML = "";
      var cDefs = createSvgEl("defs");
      var cGrid = createSvgEl("pattern", {
        id: "pzCarveGrid",
        width: "40",
        height: "40",
        patternUnits: "userSpaceOnUse"
      });
      cGrid.appendChild(createSvgEl("path", {
        d: "M 40 0 L 0 0 0 40",
        fill: "none",
        stroke: "rgba(21,32,28,0.055)",
        "stroke-width": "1"
      }));
      cDefs.appendChild(cGrid);
      puzzleCarveSvg.appendChild(cDefs);

      carveGroupEl = createSvgEl("g", { id: "pzCarveGroup" });
      carveCurtainEl = createSvgEl("path", { class: "pz-carve-curtain" });
      carveCurtainTintEl = createSvgEl("path", { class: "pz-carve-curtain-tint" });
      carveCurtainGridEl = createSvgEl("path", { class: "pz-carve-curtain-grid" });
      carveGlowEl = createSvgEl("path", { class: "pz-carve-outline-glow" });
      carveOutlineEl = createSvgEl("path", { class: "pz-carve-outline" });
      carveInnerEl = createSvgEl("path", { class: "pz-carve-outline-inner" });

      carveGroupEl.appendChild(carveCurtainEl);
      carveGroupEl.appendChild(carveCurtainTintEl);
      carveGroupEl.appendChild(carveCurtainGridEl);
      carveGroupEl.appendChild(carveGlowEl);
      carveGroupEl.appendChild(carveOutlineEl);
      carveGroupEl.appendChild(carveInnerEl);
      puzzleCarveSvg.appendChild(carveGroupEl);
    }
  }

  function fitPuzzlePillWidths() {
    puzzlePieces.forEach(function (piece) {
      if (piece.chipRect && piece.chipTxt && typeof piece.chipTxt.getComputedTextLength === "function") {
        var cw = piece.chipTxt.getComputedTextLength();
        if (cw > 10) {
          piece.chipRect.setAttribute("width", String(Math.ceil(cw) + 22));
        }
      }
      if (piece.badgeRect && piece.badgeTxt && typeof piece.badgeTxt.getComputedTextLength === "function") {
        var bw = piece.badgeTxt.getComputedTextLength();
        if (bw > 10) {
          piece.badgeRect.setAttribute("width", String(Math.ceil(bw) + 28));
        }
      }
    });
  }

  function hydratePieceImage(piece) {
    if (!piece || piece._imgLoaded || !piece.imgEl) return;
    var src = piece.imgEl.getAttribute("data-href");
    if (src) {
      piece.imgEl.setAttribute("href", src);
      piece.imgEl.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", src);
    }
    piece._imgLoaded = true;
  }

  function hydrateAllPuzzleImages() {
    puzzlePieces.forEach(hydratePieceImage);
  }

  buildJigsawBoard();

  // Quietly preload puzzle plate thumbnails right after Hero paints
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(hydrateAllPuzzleImages, { timeout: 900 });
  } else {
    window.setTimeout(hydrateAllPuzzleImages, 420);
  }

  sections.forEach(function (sec) {
    sec.style.setProperty("--sec-bg", sec.getAttribute("data-bg") || "248,236,220");
  });

  var bridgeItems = stageWrapEls.map(function (wrap, idx) {
    var secEl = sections[idx] || wrap.querySelector("[data-section]");
    return {
      idx: idx,
      wrap: wrap,
      sec: secEl,
      inner: secEl ? secEl.querySelector(".container") : null,
      isFinale: idx === stageWrapEls.length - 1,
      wrapTop: 0,
      originY: 0,
      innerOriginY: 0,
      startY: 0,
      endY: 1,
      curP: reducedMotion ? 1 : 0,
      tgtP: reducedMotion ? 1 : 0,
      initialized: false,
      _lastVis: "",
      _lastMatte: "",
      _lastHidden: false,
      _lastAnimating: false,
      _lastScale: "",
      _lastOriginY: ""
    };
  });

  var carveFrameScale = 2.18;
  var carveMidScale = 1.42;

  function rebuildPuzzleMetrics() {
    var vw = window.innerWidth || 1280;
    var vh = window.innerHeight || 800;
    var isMobile = vw <= 680;
    var padTop = isMobile ? 64 : 72;
    var padBot = isMobile ? 58 : 64;
    var puzzleCenterY = padTop + (vh - padTop - padBot) * 0.5;

    // Measure untransformed board wrap size for exact screen-to-SVG mapping
    var bw = Math.min(vw * (isMobile ? 0.94 : 0.86), 1020);
    var bh = bw * (PZ_BH / PZ_BW);
    if (puzzleBoardWrap && puzzleBoardWrap.offsetWidth > 40 && puzzleBoardWrap.offsetHeight > 40) {
      bw = puzzleBoardWrap.offsetWidth;
      bh = puzzleBoardWrap.offsetHeight;
    }

    // 1. Start scale: innermost safe rect sits right outside all 4 viewport edges so contour appears immediately
    var safeHalfPxW = Math.max(20, (132 / PZ_BW) * bw);
    var safeHalfPxH = Math.max(20, (112 / PZ_BH) * bh);
    carveStartScale = Math.max(4.4, Math.min(11.0, Math.max((vw * 0.515) / safeHalfPxW, (vh * 0.515) / safeHalfPxH)));

    // 2. Frame scale: outer jigsaw silhouette (with ears) sits cleanly inside viewport around frozen content
    var outerHalfPxW = Math.max(30, (256 / PZ_BW) * bw);
    var outerHalfPxH = Math.max(30, (236 / PZ_BH) * bh);
    carveFrameScale = Math.max(1.78, Math.min(2.55, Math.min((vw * 0.46) / outerHalfPxW, (vh * 0.47) / outerHalfPxH)));

    // 3. Mid scale: target shrunk scale after content & contour shrink together (~0.62x) before flying to slot
    carveMidScale = Math.max(1.24, Math.min(1.68, carveFrameScale * 0.62));

    bridgeItems.forEach(function (b) {
      if (!b.wrap || !b.sec) return;
      var wrapTop = b.wrap.offsetTop;
      var wrapH = b.wrap.offsetHeight;
      var secH = b.sec.offsetHeight;

      // Native GPU compositor sticky offset: scroll normally until bottom hits viewport bottom, then freeze!
      var stickyTop = Math.min(0, vh - secH);
      b.sec.style.setProperty("--sec-sticky-top", stickyTop.toFixed(1) + "px");

      b.wrapTop = wrapTop;
      b.startY = wrapTop + Math.max(0, secH - vh);
      b.originY = Math.max(0, Math.max(0, secH - vh) + puzzleCenterY);
      b.innerOriginY = b.inner ? Math.max(0, b.originY - b.inner.offsetTop) : b.originY;

      if (b.isFinale) {
        b.endY = Math.max(b.startY + vh * 0.90, wrapTop + wrapH - vh * 1.02);
      } else {
        b.endY = Math.max(b.startY + vh * 1.10, wrapTop + wrapH);
      }

      var raw = reducedMotion
        ? 1
        : clamp01((window.scrollY - b.startY) / Math.max(1, b.endY - b.startY));
      b.tgtP = raw;
      if (!b.initialized || reducedMotion) {
        b.curP = raw;
        b.initialized = true;
      }
    });
  }

  function setPieceTransform(piece, dx, dy, scale, rotDeg) {
    var t = "";
    if (!(Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05 && Math.abs(scale - 1) < 0.0005 && Math.abs(rotDeg) < 0.02)) {
      t = "translate(" + (piece.cx + dx).toFixed(2) + " " + (piece.cy + dy).toFixed(2) + ") "
        + "rotate(" + rotDeg.toFixed(2) + ") "
        + "scale(" + scale.toFixed(4) + ") "
        + "translate(" + (-piece.cx).toFixed(2) + " " + (-piece.cy).toFixed(2) + ")";
    }
    if (piece._xform === t) return;
    piece._xform = t;
    if (t) {
      piece.group.setAttribute("transform", t);
    } else {
      piece.group.removeAttribute("transform");
    }
  }

  function setPieceLiftShadow(piece, strength) {
    var key = strength > 0.01 ? strength.toFixed(2) : "0";
    if (piece._shadowOp === key) return;
    piece._shadowOp = key;
    if (piece.shadow1) piece.shadow1.style.opacity = key === "0" ? "0" : (strength * 0.14).toFixed(3);
    if (piece.shadow2) piece.shadow2.style.opacity = key === "0" ? "0" : (strength * 0.075).toFixed(3);
  }

  var lastCarveVisible = false;
  var lastCarveXform = "";
  var lastCarveCurtain = "";
  var lastCarveOutline = "";
  var lastCarveFill = "";

  function updateCarveOverlay(pieceIdx, scale, curtainOp, outlineOp) {
    if (!puzzleCarveLayer || !carveGroupEl) return;
    var layerOp = Math.max(curtainOp, outlineOp);
    if (pieceIdx < 0 || layerOp <= 0.002) {
      if (lastCarveVisible) {
        puzzleCarveLayer.style.opacity = "0";
        lastCarveVisible = false;
      }
      return;
    }
    var piece = puzzlePieces[pieceIdx];
    if (!piece) {
      if (lastCarveVisible) {
        puzzleCarveLayer.style.opacity = "0";
        lastCarveVisible = false;
      }
      return;
    }
    if (activeCarveIdx !== pieceIdx) {
      var evenOddD = CARVE_OUTER_RECT + piece.pathD;
      carveCurtainEl.setAttribute("d", evenOddD);
      carveCurtainTintEl.setAttribute("d", evenOddD);
      carveCurtainGridEl.setAttribute("d", evenOddD);
      carveGlowEl.setAttribute("d", piece.pathD);
      carveOutlineEl.setAttribute("d", piece.pathD);
      carveInnerEl.setAttribute("d", piece.pathD);
      activeCarveIdx = pieceIdx;
    }

    if (lastBgMidStr && lastCarveFill !== lastBgMidStr) {
      carveCurtainEl.style.fill = "rgb(" + lastBgMidStr + ")";
      lastCarveFill = lastBgMidStr;
    }

    // Center piece's jigsaw contour at board center (600, 360) with exact contracting scale
    var t = "translate(" + (PZ_BW * 0.5).toFixed(2) + " " + (PZ_BH * 0.5).toFixed(2) + ") "
      + "scale(" + scale.toFixed(4) + ") "
      + "translate(" + (-piece.cx).toFixed(2) + " " + (-piece.cy).toFixed(2) + ")";
    if (lastCarveXform !== t) {
      carveGroupEl.setAttribute("transform", t);
      lastCarveXform = t;
    }

    if (!lastCarveVisible) {
      puzzleCarveLayer.style.opacity = "1";
      lastCarveVisible = true;
    }
    var cOpStr = curtainOp.toFixed(3);
    if (lastCarveCurtain !== cOpStr) {
      carveCurtainEl.style.opacity = cOpStr;
      carveCurtainTintEl.style.opacity = cOpStr;
      carveCurtainGridEl.style.opacity = cOpStr;
      lastCarveCurtain = cOpStr;
    }
    var oOpStr = outlineOp.toFixed(3);
    if (lastCarveOutline !== oOpStr) {
      carveGlowEl.style.opacity = (outlineOp * 0.92).toFixed(3);
      carveOutlineEl.style.opacity = oOpStr;
      carveInnerEl.style.opacity = (outlineOp * 0.72).toFixed(3);
      lastCarveOutline = oOpStr;
    }
  }

  var lastTopPieceIdx = -1;
  var lastPuzzleFocusStr = "";
  var lastPuzzleFinale = false;
  var lastPuzzleHudOpStr = "";
  var lastPuzzleHudCount = "";
  var lastPuzzleHudText = "";

  function applySectionScale(idx, scale, active) {
    var b = bridgeItems[idx];
    if (!b || !b.inner) return;
    // Scale ONLY the inner .container while keeping <section> full 100vw x >=100svh so sides NEVER expose background!
    if (!active || Math.abs(scale - 1) < 0.0005) {
      if (b._lastScale) {
        b.inner.style.transform = "";
        b.inner.style.transformOrigin = "";
        b._lastScale = "";
        b._lastOriginY = "";
      }
      return;
    }
    var originStr = "50% " + b.innerOriginY.toFixed(1) + "px";
    var scaleStr = "scale(" + scale.toFixed(4) + ")";
    if (b._lastOriginY !== originStr) {
      b.inner.style.transformOrigin = originStr;
      b._lastOriginY = originStr;
    }
    if (b._lastScale !== scaleStr) {
      b.inner.style.transform = scaleStr;
      b._lastScale = scaleStr;
    }
  }

  function renderPuzzleFrame() {
    if (!puzzleLayer || !puzzlePieces.length) return;

    if (reducedMotion) {
      hydrateAllPuzzleImages();
      puzzleLayer.style.setProperty("--puzzle-focus", "0");
      puzzleLayer.classList.remove("is-finale");
      if (puzzleHud) {
        puzzleHud.style.setProperty("--puzzle-hud-op", "0");
        puzzleHud.classList.remove("is-finale");
      }
      updateCarveOverlay(-1, 1, 0, 0);
      puzzlePieces.forEach(function (piece) {
        piece.group.style.opacity = "1";
        piece.group.classList.remove("is-flying");
        setPieceLiftShadow(piece, 0);
        piece.slotPath.classList.remove("is-target");
        piece.tracePath.style.opacity = "0";
        piece.snapRim.style.opacity = "0";
        setPieceTransform(piece, 0, 0, 1, 0);
        piece._state = "locked";
      });
      sections.forEach(function (sec, idx) {
        sec.style.setProperty("--sec-vis", "1");
        sec.style.setProperty("--sec-matte", "0");
        sec.classList.remove("is-puzzle-hidden", "is-puzzle-animating");
        applySectionScale(idx, 1, false);
      });
      return;
    }

    var focus = 0;
    var hudOp = 0;
    var isFinaleActive = false;
    var activeBridge = null;
    var snappedCount = 0;
    var secVis = [1, 1, 1, 1, 1, 1];
    var secMatte = [0, 0, 0, 0, 0, 0];
    var secScale = [1, 1, 1, 1, 1, 1];
    var secScaling = [false, false, false, false, false, false];
    var secAnimating = [false, false, false, false, false, false];

    var carveIdx = -1;
    var carveSc = carveStartScale;
    var carveCurtainOp = 0;
    var carveOutlineOp = 0;

    for (var i = 0; i < bridgeItems.length; i++) {
      var b = bridgeItems[i];
      var p = b.curP;
      var piece = puzzlePieces[i];
      if (!piece) continue;

      if (p <= 0.002) {
        // Waiting in background as empty dashed socket (skip all DOM writes if already idle!)
        if (piece._state !== "idle") {
          piece._state = "idle";
          piece.group.style.opacity = "0";
          piece._op = "0";
          if (piece._flying) { piece.group.classList.remove("is-flying"); piece._flying = false; }
          setPieceLiftShadow(piece, 0);
          if (piece._target) { piece.slotPath.classList.remove("is-target"); piece._target = false; }
          if (piece._rimOp !== "0") { piece.snapRim.style.opacity = "0"; piece._rimOp = "0"; }
          setPieceTransform(piece, 0, 0, 1, 0);
        }
      } else if (!b.isFinale && p >= 0.998) {
        // Permanently locked into the background puzzle board (skip all DOM writes if already locked!)
        snappedCount++;
        if (piece._state !== "locked") {
          hydratePieceImage(piece);
          piece._state = "locked";
          piece.group.style.opacity = "1";
          piece._op = "1";
          if (piece._flying) { piece.group.classList.remove("is-flying"); piece._flying = false; }
          setPieceLiftShadow(piece, 0);
          if (piece._target) { piece.slotPath.classList.remove("is-target"); piece._target = false; }
          if (piece._rimOp !== "0") { piece.snapRim.style.opacity = "0"; piece._rimOp = "0"; }
          setPieceTransform(piece, 0, 0, 1, 0);
        }
      } else {
        hydratePieceImage(piece);
        piece._state = "active";
        activeBridge = b;
        secAnimating[i] = true;
        if (puzzlePiecesLayer && lastTopPieceIdx !== i) {
          puzzlePiecesLayer.appendChild(piece.group);
          lastTopPieceIdx = i;
        }

        // Unified Simultaneous Contraction -> Cover-Reveal -> Curtain-Lift -> Snap -> Recede:
        var shrinkEnd = 0.46;
        var coverStart = 0.26;
        var coverEnd = 0.38;
        var curtainFadeStart = 0.38;
        var curtainFadeEnd = 0.47;
        var flyStart = 0.46;
        var flyEnd = b.isFinale ? 0.78 : 0.76;

        var shrinkE = smootherstep(p / shrinkEnd);
        var cScale = carveStartScale * Math.pow(carveMidScale / carveStartScale, shrinkE);
        var contentScale = Math.pow(0.56, shrinkE);

        var coverT = smootherstep((p - coverStart) / (coverEnd - coverStart));
        var secFadeOut = coverT;
        var curtainFadeOut = smootherstep((p - curtainFadeStart) / (curtainFadeEnd - curtainFadeStart));
        var visNow = 1 - secFadeOut;

        secVis[i] = Math.min(secVis[i], visNow);
        if (visNow > 0.005) {
          secMatte[i] = smootherstep(p / 0.06);
          secScale[i] = contentScale;
          secScaling[i] = contentScale < 0.9995;
        }

        var cIn = smootherstep(p / 0.04);
        var cCurtain = (p > 0.002 ? 1 : 0) * (1 - curtainFadeOut);
        var cOutline = cIn * (1 - smootherstep((p - (curtainFadeEnd - 0.05)) / 0.07));
        if (cCurtain > 0.002 || cOutline > 0.002) {
          carveIdx = i;
          carveSc = cScale;
          carveCurtainOp = cCurtain;
          carveOutlineOp = cOutline;
        }

        var enterFocus = smootherstep((p - 0.20) / 0.16);
        if (!b.isFinale) {
          var exitFocus = 1 - smootherstep((p - 0.78) / 0.20);
          focus = Math.max(focus, Math.min(enterFocus, exitFocus));

          var hudIn = smootherstep((p - 0.04) / 0.12);
          var hudOut = 1 - smootherstep((p - 0.80) / 0.14);
          hudOp = Math.max(hudOp, Math.min(hudIn, hudOut));

          if (i + 1 < secVis.length) {
            var nextV = smootherstep((p - 0.78) / 0.20);
            secVis[i + 1] = Math.min(secVis[i + 1], nextV);
            if (nextV < 0.999) secAnimating[i + 1] = true;
          }
        } else {
          focus = Math.max(focus, enterFocus);
          hudOp = Math.max(hudOp, smootherstep((p - 0.04) / 0.14));
        }

        var flyT = smootherstep((p - flyStart) / (flyEnd - flyStart));
        var sc = p <= flyStart ? cScale : carveMidScale * Math.pow(1.0 / carveMidScale, flyT);

        var snapStart = flyEnd - 0.04;
        var snapDur = b.isFinale ? 0.15 : 0.13;
        var snapPulse = (p >= snapStart && p <= snapStart + snapDur)
          ? Math.sin(clamp01((p - snapStart) / snapDur) * Math.PI)
          : 0;
        sc += snapPulse * 0.028;

        var dx = (1 - flyT) * (PZ_BW * 0.5 - piece.cx);
        var dy = (1 - flyT) * (PZ_BH * 0.5 - piece.cy) - Math.sin(flyT * Math.PI) * 28;
        var tiltSign = (i % 2 === 0 ? -2.6 : 2.6);
        var rot = Math.sin(flyT * Math.PI) * tiltSign;

        var opStr = coverT.toFixed(3);
        if (piece._op !== opStr) {
          piece.group.style.opacity = opStr;
          piece._op = opStr;
        }
        var isFlying = coverT > 0.02 && flyT < 0.98;
        if (piece._flying !== isFlying) {
          piece.group.classList.toggle("is-flying", isFlying);
          piece._flying = isFlying;
        }
        var liftStrength = (flyT > 0.02 && flyT < 0.96) ? Math.sin(flyT * Math.PI) : 0;
        setPieceLiftShadow(piece, liftStrength);
        setPieceTransform(piece, dx, dy, sc, rot);

        var isTarget = p > coverStart && p < flyEnd + 0.01;
        if (piece._target !== isTarget) {
          piece.slotPath.classList.toggle("is-target", isTarget);
          piece._target = isTarget;
        }
        var rimStr = (snapPulse * 0.95).toFixed(3);
        if (piece._rimOp !== rimStr) {
          piece.snapRim.style.opacity = rimStr;
          piece._rimOp = rimStr;
        }

        if (p >= flyEnd - 0.02) {
          snappedCount++;
        }

        if (b.isFinale && p >= 0.80) {
          isFinaleActive = true;
          var celeStr = (Math.sin(clamp01((p - 0.80) / 0.18) * Math.PI) * 0.45).toFixed(3);
          for (var c = 0; c < puzzlePieces.length - 1; c++) {
            if (puzzlePieces[c]._rimOp !== celeStr) {
              puzzlePieces[c].snapRim.style.opacity = celeStr;
              puzzlePieces[c]._rimOp = celeStr;
            }
          }
        }
      }
    }

    updateCarveOverlay(carveIdx, carveSc, carveCurtainOp, carveOutlineOp);

    var focusStr = focus.toFixed(3);
    if (lastPuzzleFocusStr !== focusStr) {
      puzzleLayer.style.setProperty("--puzzle-focus", focusStr);
      lastPuzzleFocusStr = focusStr;
    }
    if (lastPuzzleFinale !== isFinaleActive) {
      puzzleLayer.classList.toggle("is-finale", isFinaleActive);
      if (puzzleHud) puzzleHud.classList.toggle("is-finale", isFinaleActive);
      lastPuzzleFinale = isFinaleActive;
    }
    if (puzzleHud) {
      var hudStr = hudOp.toFixed(3);
      if (lastPuzzleHudOpStr !== hudStr) {
        puzzleHud.style.setProperty("--puzzle-hud-op", hudStr);
        lastPuzzleHudOpStr = hudStr;
      }
    }

    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s];
      var bi = bridgeItems[s];
      var v = secVis[s];
      var vStr = v.toFixed(3);
      var mStr = secMatte[s].toFixed(3);
      var isHidden = v < 0.14;
      var isAnim = secAnimating[s];
      if (bi._lastVis !== vStr) {
        sec.style.setProperty("--sec-vis", vStr);
        bi._lastVis = vStr;
      }
      if (bi._lastMatte !== mStr) {
        sec.style.setProperty("--sec-matte", mStr);
        bi._lastMatte = mStr;
      }
      if (bi._lastHidden !== isHidden) {
        sec.classList.toggle("is-puzzle-hidden", isHidden);
        bi._lastHidden = isHidden;
      }
      if (bi._lastAnimating !== isAnim) {
        sec.classList.toggle("is-puzzle-animating", isAnim);
        bi._lastAnimating = isAnim;
      }
      applySectionScale(s, secScale[s], secScaling[s]);
    }

    if (puzzleHudCount && puzzleHudText && activeBridge) {
      var meta = PUZZLE_META[activeBridge.idx];
      var nextCount = isFinaleActive ? "6 / 6" : ((activeBridge.idx + 1) + " / 6");
      var nextText = isFinaleActive ? "周健豪 · 个人简历总览" : meta.label;
      if (lastPuzzleHudCount !== nextCount) {
        puzzleHudCount.textContent = nextCount;
        lastPuzzleHudCount = nextCount;
      }
      if (lastPuzzleHudText !== nextText) {
        puzzleHudText.textContent = nextText;
        lastPuzzleHudText = nextText;
      }
    }
  }

  /* ------------------------------------------------------------------------
     1. Scroll-Dock Engine: Fullscreen Animated Character -> Smoothly Shrinks to Left
     ------------------------------------------------------------------------ */
  var dockItems = dockSectionEls.map(function (sec) {
    return {
      sec: sec,
      track: sec.querySelector(".module-left-track"),
      leftEl: sec.querySelector(".module-left"),
      slot: sec.querySelector(".dock-slot"),
      skipBtn: sec.querySelector("[data-dock-skip]"),
      counters: Array.prototype.slice.call(sec.querySelectorAll("[data-count]")),
      startScrollY: 0,
      runwayPx: 500,
      fullDx: 0,
      fullDy: 0,
      dockScale: 0.43,
      curP: reducedMotion ? 1 : 0,
      tgtP: reducedMotion ? 1 : 0,
      initialized: false,
      _lastP: -1,
      _isStageActive: false,
      _isDocked: false,
      _isDockAnim: false
    };
  });

  function rebuildDockMetrics() {
    var vw = window.innerWidth || 1280;
    var vh = window.innerHeight || 800;
    var isMobile = vw <= 680;
    var isTablet = vw > 680 && vw <= 980;
    var stickyTop = isMobile ? 66 : 84;
    var runwayPx = Math.max(260, vh * (isMobile ? 0.56 : 0.70));

    // Fullscreen high-res character width (always <= 700px native PNG width -> zero blur!)
    var actorFullW;
    var targetCx;
    var targetCy;
    if (isMobile) {
      actorFullW = Math.min(vh * 0.37, vw * 0.72, 290);
      targetCx = vw * 0.50;
      targetCy = vh * 0.39;
    } else if (isTablet) {
      actorFullW = Math.min(vh * 0.50, vw * 0.42, 400);
      targetCx = vw * 0.36;
      targetCy = vh * 0.51;
    } else {
      actorFullW = Math.min(vh * 0.56, vw * 0.38, 490);
      targetCx = vw * 0.37;
      targetCy = vh * 0.52;
    }

    dockItems.forEach(function (item) {
      if (!item.track || !item.leftEl || !item.slot) return;

      var trackRect = item.track.getBoundingClientRect();
      var leftRect = item.leftEl.getBoundingClientRect();
      var slotRect = item.slot.getBoundingClientRect();

      var trackTopDocY = trackRect.top + window.scrollY;
      item.startScrollY = Math.max(0, trackTopDocY - stickyTop);
      item.runwayPx = runwayPx;

      // Slot's fixed local center relative to .module-left (immune to scroll & transform!)
      var localSlotCx = (slotRect.left - leftRect.left) + slotRect.width * 0.5;
      var localSlotCy = (slotRect.top - leftRect.top) + slotRect.height * 0.5;

      var dockedViewportCx = leftRect.left + localSlotCx;
      var dockedViewportCy = stickyTop + localSlotCy;

      item.fullDx = targetCx - dockedViewportCx;
      item.fullDy = targetCy - dockedViewportCy;
      item.dockScale = slotRect.width > 0 ? (slotRect.width / actorFullW) : 0.43;

      item.sec.style.setProperty("--actor-full-w", actorFullW.toFixed(1) + "px");
      item.sec.style.setProperty("--left-col-x", leftRect.left.toFixed(1) + "px");

      // Sync target progress immediately
      var raw = reducedMotion
        ? 1
        : Math.max(0, Math.min(1, (window.scrollY - item.startScrollY) / item.runwayPx));
      item.tgtP = raw;
      if (!item.initialized || reducedMotion) {
        item.curP = raw;
        item.initialized = true;
      }
      item._lastP = -1;
      applyDockVars(item, item.curP);
    });
  }

  function applyDockVars(item, p) {
    var clamped = Math.max(0, Math.min(1, p));
    if (Math.abs(clamped - item._lastP) < 0.0001) return;
    item._lastP = clamped;

    var e = smootherstep(clamped);

    var dx = (1 - e) * item.fullDx;
    var dy = (1 - e) * item.fullDy;
    var sc = 1 + e * (item.dockScale - 1);

    var stageOp = Math.max(0, Math.min(1, 1 - clamped / 0.46));
    var stageY = -(1 - stageOp) * 24;
    var chromeOp = Math.max(0, Math.min(1, (clamped - 0.62) / 0.38));
    var rightOp = Math.max(0, Math.min(1, (clamped - 0.22) / 0.56));
    var rightY = (1 - rightOp) * 26;

    item.sec.style.setProperty("--actor-dx", dx.toFixed(2) + "px");
    item.sec.style.setProperty("--actor-dy", dy.toFixed(2) + "px");
    item.sec.style.setProperty("--actor-scale", sc.toFixed(4));
    item.sec.style.setProperty("--dock-stage-opacity", stageOp.toFixed(3));
    item.sec.style.setProperty("--dock-stage-y", stageY.toFixed(1) + "px");
    item.sec.style.setProperty("--dock-chrome", chromeOp.toFixed(3));
    item.sec.style.setProperty("--right-opacity", rightOp.toFixed(3));
    item.sec.style.setProperty("--right-y", rightY.toFixed(1) + "px");

    var stageActive = clamped < 0.35;
    if (item._isStageActive !== stageActive) {
      item.sec.classList.toggle("is-stage-active", stageActive);
      item._isStageActive = stageActive;
    }
    var docked = clamped >= 0.72;
    if (item._isDocked !== docked) {
      item.sec.classList.toggle("is-docked", docked);
      item._isDocked = docked;
    }
    var dockAnim = clamped > 0.001 && clamped < 0.999;
    if (item._isDockAnim !== dockAnim) {
      item.sec.classList.toggle("is-dock-animating", dockAnim);
      item._isDockAnim = dockAnim;
    }

    if (clamped >= 0.42 && item.counters.length) {
      item.counters.forEach(animateCounter);
    }
  }

  // Click fullscreen "继续下滑 · 查看详情 ↓" pill to smoothly glide into docked view
  dockItems.forEach(function (item) {
    if (!item.skipBtn) return;
    item.skipBtn.addEventListener("click", function () {
      var targetY = item.startScrollY + item.runwayPx + 6;
      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    });
  });

  /* ------------------------------------------------------------------------
     2. Two-Plateau 3-Stop Living Background Color Engine
     ------------------------------------------------------------------------ */
  var colorStops = [];

  function rebuildColorAnchors() {
    var vh = window.innerHeight || 800;
    colorStops = [];
    sections.forEach(function (sec, idx) {
      var rgb = (sec.getAttribute("data-bg") || "248,236,220").split(",").map(Number);
      var wrap = stageWrapEls[idx] || sec;
      var top = wrap.offsetTop;
      var h = wrap.offsetHeight;
      var enterY = top + Math.min(h * 0.12, vh * 0.24);
      var exitY = top + Math.max(h * 0.22, h - vh * 0.36);
      colorStops.push({ y: enterY, rgb: rgb });
      if (exitY > enterY + 40) {
        colorStops.push({ y: exitY, rgb: rgb });
      }
    });
  }

  rebuildColorAnchors();

  var initialRgb = colorStops.length ? colorStops[0].rgb.slice() : [248, 236, 220];
  var curTop = initialRgb.slice();
  var curMid = initialRgb.slice();
  var curBot = initialRgb.slice();
  var tgtTop = initialRgb.slice();
  var tgtMid = initialRgb.slice();
  var tgtBot = initialRgb.slice();

  var currentProgress = 0;
  var targetProgress = 0;
  var rafId = null;
  var lastBgTopStr = "";
  var lastBgMidStr = "";
  var lastBgBotStr = "";
  var lastThemeHex = "";
  var lastProgressStr = "";
  var lastTopbarScrolled = false;

  function sampleColorAtDocY(docY) {
    if (!colorStops.length) return [248, 236, 220];
    if (docY <= colorStops[0].y) return colorStops[0].rgb.slice();
    var last = colorStops.length - 1;
    if (docY >= colorStops[last].y) return colorStops[last].rgb.slice();
    for (var i = 0; i < last; i++) {
      var a = colorStops[i];
      var b = colorStops[i + 1];
      if (docY >= a.y && docY <= b.y) {
        var span = Math.max(1, b.y - a.y);
        var s = smootherstep((docY - a.y) / span);
        return [
          a.rgb[0] + (b.rgb[0] - a.rgb[0]) * s,
          a.rgb[1] + (b.rgb[1] - a.rgb[1]) * s,
          a.rgb[2] + (b.rgb[2] - a.rgb[2]) * s
        ];
      }
    }
    return colorStops[last].rgb.slice();
  }

  function computeTargetViewportColors(sy) {
    var vh = cachedVH;
    tgtTop = sampleColorAtDocY(sy + vh * 0.15);
    tgtMid = sampleColorAtDocY(sy + vh * 0.50);
    tgtBot = sampleColorAtDocY(sy + vh * 0.85);
  }

  function formatRgbTriplet(arr) {
    return Math.round(arr[0]) + ", " + Math.round(arr[1]) + ", " + Math.round(arr[2]);
  }

  function rgbToHex(arr) {
    function hex(n) {
      var s = Math.max(0, Math.min(255, Math.round(n))).toString(16);
      return s.length < 2 ? "0" + s : s;
    }
    return "#" + hex(arr[0]) + hex(arr[1]) + hex(arr[2]);
  }

  function applyAmbientColors() {
    var topStr = formatRgbTriplet(curTop);
    var midStr = formatRgbTriplet(curMid);
    var botStr = formatRgbTriplet(curBot);

    // Direct scoped style writes avoid invalidating :root custom properties across the entire DOM!
    if (topStr !== lastBgTopStr || midStr !== lastBgMidStr || botStr !== lastBgBotStr) {
      if (ambientCanvas) {
        ambientCanvas.style.background = "linear-gradient(180deg, rgb(" + topStr + ") 0%, rgb(" + midStr + ") 50%, rgb(" + botStr + ") 100%)";
      }
      if (topStr !== lastBgTopStr) {
        if (topbar) topbar.style.backgroundColor = "rgba(" + topStr + ", 0.76)";
        if (themeMeta) {
          var hex = rgbToHex(curTop);
          if (hex !== lastThemeHex) {
            themeMeta.setAttribute("content", hex);
            lastThemeHex = hex;
          }
        }
        lastBgTopStr = topStr;
      }
      if (midStr !== lastBgMidStr) {
        document.body.style.backgroundColor = "rgb(" + midStr + ")";
        if (mobileDrawer) mobileDrawer.style.backgroundColor = "rgba(" + midStr + ", 0.97)";
        if (carveCurtainEl && lastCarveVisible) {
          carveCurtainEl.style.fill = "rgb(" + midStr + ")";
          lastCarveFill = midStr;
        }
        lastBgMidStr = midStr;
      }
      lastBgBotStr = botStr;
    }
  }

  function tick() {
    var colorLerp = reducedMotion ? 1 : 0.11;
    var dockLerp = reducedMotion ? 1 : 0.16;
    var diff = 0;

    for (var i = 0; i < 3; i++) {
      var dt = tgtTop[i] - curTop[i];
      var dm = tgtMid[i] - curMid[i];
      var db = tgtBot[i] - curBot[i];
      if (Math.abs(dt) < 0.35) { curTop[i] = tgtTop[i]; } else { curTop[i] += dt * colorLerp; diff += Math.abs(dt); }
      if (Math.abs(dm) < 0.35) { curMid[i] = tgtMid[i]; } else { curMid[i] += dm * colorLerp; diff += Math.abs(dm); }
      if (Math.abs(db) < 0.35) { curBot[i] = tgtBot[i]; } else { curBot[i] += db * colorLerp; diff += Math.abs(db); }
    }

    var pDiff = targetProgress - currentProgress;
    if (Math.abs(pDiff) < 0.0005) {
      currentProgress = targetProgress;
    } else {
      currentProgress += pDiff * (reducedMotion ? 1 : 0.18);
      diff += Math.abs(pDiff) * 100;
    }

    dockItems.forEach(function (item) {
      var dp = item.tgtP - item.curP;
      if (Math.abs(dp) > 0.0004) {
        item.curP += dp * dockLerp;
        applyDockVars(item, item.curP);
        diff += Math.abs(dp) * 140;
      } else if (item.curP !== item.tgtP) {
        item.curP = item.tgtP;
        applyDockVars(item, item.curP);
      }
    });

    var puzzleLerp = reducedMotion ? 1 : 0.18;
    var puzzleDirty = false;
    bridgeItems.forEach(function (b) {
      var bp = b.tgtP - b.curP;
      if (Math.abs(bp) > 0.0004) {
        b.curP += bp * puzzleLerp;
        puzzleDirty = true;
        diff += Math.abs(bp) * 160;
      } else if (b.curP !== b.tgtP) {
        b.curP = b.tgtP;
        puzzleDirty = true;
      }
    });

    applyAmbientColors();

    if (puzzleDirty) {
      renderPuzzleFrame();
    }

    if (progressBar) {
      var progStr = "scaleX(" + currentProgress.toFixed(4) + ")";
      if (lastProgressStr !== progStr) {
        progressBar.style.transform = progStr;
        lastProgressStr = progStr;
      }
    }

    if (diff > 0.08) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function scheduleTick() {
    var sy = window.scrollY;
    targetProgress = Math.max(0, Math.min(1, sy / cachedMaxScroll));
    computeTargetViewportColors(sy);

    for (var i = 0; i < dockItems.length; i++) {
      var item = dockItems[i];
      item.tgtP = reducedMotion
        ? 1
        : Math.max(0, Math.min(1, (sy - item.startScrollY) / item.runwayPx));
    }

    for (var j = 0; j < bridgeItems.length; j++) {
      var b = bridgeItems[j];
      b.tgtP = reducedMotion
        ? 1
        : clamp01((sy - b.startY) / Math.max(1, b.endY - b.startY));
    }

    if (topbar) {
      var scrolled = sy > 20;
      if (lastTopbarScrolled !== scrolled) {
        topbar.classList.toggle("is-scrolled", scrolled);
        lastTopbarScrolled = scrolled;
      }
    }

    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  /* ------------------------------------------------------------------------
     3. Sliding Topbar Indicator & Scroll-Spy
     ------------------------------------------------------------------------ */
  var activeSectionId = "home";

  function positionNavIndicator(link) {
    if (!navIndicator || !link) return;
    if (window.innerWidth <= 980) {
      navIndicator.style.opacity = "0";
      return;
    }
    navIndicator.style.opacity = "1";
    navIndicator.style.width = link.offsetWidth + "px";
    navIndicator.style.transform = "translateX(" + link.offsetLeft + "px)";
  }

  function setActiveSection(id) {
    if (!id) return;
    if (id !== activeSectionId) {
      activeSectionId = id;
      var activeLink = null;
      navLinks.forEach(function (link) {
        var match = link.getAttribute("data-nav") === id;
        link.classList.toggle("is-active", match);
        if (match) activeLink = link;
      });
      railDots.forEach(function (dot) {
        dot.classList.toggle("is-active", dot.getAttribute("data-rail") === id);
      });
      if (activeLink) positionNavIndicator(activeLink);
    }
  }

  function updateScrollSpy() {
    var sy = window.scrollY;
    var scrollPos = sy + cachedVH * 0.36;
    var current = sections[0] ? sections[0].getAttribute("data-section") : "home";
    for (var i = 0; i < cachedSectionTops.length; i++) {
      if (scrollPos >= cachedSectionTops[i]) {
        current = sections[i].getAttribute("data-section");
      }
    }
    if (cachedVH + sy >= cachedScrollH - 40) {
      current = "contact";
    }
    setActiveSection(current);
  }

  /* ------------------------------------------------------------------------
     4. Reveal Choreography & Metric Counter
     ------------------------------------------------------------------------ */
  function animateCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target) || reducedMotion) {
      el.textContent = target;
      return;
    }
    var duration = 900;
    var startTime = performance.now();
    function step(now) {
      var t = Math.min(1, (now - startTime) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target);
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    window.requestAnimationFrame(step);
  }

  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !reducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            var counters = entry.target.querySelectorAll("[data-count]");
            counters.forEach(animateCounter);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.10, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------------
     5. Character Animations & Universal Dual-View Switcher
     ------------------------------------------------------------------------ */
  var charStages = Array.prototype.slice.call(document.querySelectorAll("[data-char-anim]"));
  var measureStage = document.querySelector('[data-char-anim="measure"]');
  var measureFrames = measureStage
    ? Array.prototype.slice.call(measureStage.querySelectorAll(".char-frame"))
    : [];
  var measureEndExt = document.getElementById("measureEndExt");
  var measureDimLine = document.getElementById("measureDimLine");
  var measureEndDot = document.getElementById("measureEndDot");
  var measureReadout = document.getElementById("measureReadout");

  var MEASURE_STATES = [
    { x: 71.2, y: 36.8, extTop: 33.4, extBot: 47.4, label: "1,680 mm" },
    { x: 81.4, y: 35.9, extTop: 32.5, extBot: 46.5, label: "2,140 mm" },
    { x: 85.2, y: 35.5, extTop: 32.0, extBot: 46.0, label: "2,480 mm" }
  ];
  var MEASURE_SEQ = [0, 1, 2, 2, 1, 0];
  var measureSeqIdx = 0;
  var measureTimer = null;

  function applyMeasurePose(frameIdx) {
    var st = MEASURE_STATES[frameIdx] || MEASURE_STATES[0];
    measureFrames.forEach(function (img, i) {
      img.classList.toggle("is-current", i === frameIdx);
    });
    if (measureEndExt) {
      measureEndExt.setAttribute("x1", st.x);
      measureEndExt.setAttribute("x2", st.x);
      measureEndExt.setAttribute("y1", st.extTop);
      measureEndExt.setAttribute("y2", st.extBot);
    }
    if (measureDimLine) {
      measureDimLine.setAttribute("x2", st.x);
      measureDimLine.setAttribute("y2", st.y);
    }
    if (measureEndDot) {
      measureEndDot.setAttribute("cx", st.x);
      measureEndDot.setAttribute("cy", st.y);
    }
    if (measureReadout) {
      measureReadout.textContent = st.label;
    }
  }

  function startMeasureLoop() {
    if (reducedMotion || measureTimer || !measureFrames.length) return;
    measureSeqIdx = 0;
    applyMeasurePose(MEASURE_SEQ[measureSeqIdx]);
    measureTimer = window.setInterval(function () {
      measureSeqIdx = (measureSeqIdx + 1) % MEASURE_SEQ.length;
      applyMeasurePose(MEASURE_SEQ[measureSeqIdx]);
    }, 680);
  }

  function stopMeasureLoop() {
    if (measureTimer) {
      window.clearInterval(measureTimer);
      measureTimer = null;
    }
  }

  if (measureFrames.length) {
    applyMeasurePose(reducedMotion ? 2 : 0);
  }

  if ("IntersectionObserver" in window && !reducedMotion) {
    var charObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var el = entry.target;
          var kind = el.getAttribute("data-char-anim");
          if (entry.isIntersecting) {
            el.classList.add("is-playing");
            if (kind === "measure") startMeasureLoop();
          } else {
            el.classList.remove("is-playing");
            if (kind === "measure") stopMeasureLoop();
          }
        });
      },
      { threshold: 0.08 }
    );
    charStages.forEach(function (st) {
      charObserver.observe(st);
    });
  } else if (!reducedMotion) {
    charStages.forEach(function (st) { st.classList.add("is-playing"); });
    startMeasureLoop();
  }

  /* ------------------------------------------------------------------------
     6. Project Category Filtering
     ------------------------------------------------------------------------ */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var projectGrid = document.getElementById("projectGrid");
  var projectCards = Array.prototype.slice.call(document.querySelectorAll(".project-card"));

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (projectGrid) {
        projectGrid.classList.toggle("is-filtered", filter !== "all");
      }

      projectCards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        var show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
      });

      rebuildAllMetrics();
      scheduleTick();
    });
  });

  /* ------------------------------------------------------------------------
     7. Project Detail Modal
     ------------------------------------------------------------------------ */
  var projectModal = document.getElementById("projectModal");
  var modalEyebrow = document.getElementById("modalEyebrow");
  var modalBadge = document.getElementById("modalBadge");
  var modalTitle = document.getElementById("modalTitle");
  var modalSummary = document.getElementById("modalSummary");
  var modalPoints = document.getElementById("modalPoints");
  var modalTools = document.getElementById("modalTools");
  var modalOutcome = document.getElementById("modalOutcome");
  var modalMediaSection = document.getElementById("modalMediaSection");
  var modalMediaHeading = document.getElementById("modalMediaHeading");
  var modalMediaGrid = document.getElementById("modalMediaGrid");
  var modalLiveLink = document.getElementById("modalLiveLink");
  var modalClose = document.getElementById("modalClose");
  var modalPrev = document.getElementById("modalPrev");
  var modalNext = document.getElementById("modalNext");

  var activeProjectIndex = 0;
  var lastFocusedEl = null;

  function renderProjectModal(index) {
    activeProjectIndex = (index + PROJECTS.length) % PROJECTS.length;
    var p = PROJECTS[activeProjectIndex];
    modalEyebrow.textContent = p.eyebrow;
    modalBadge.textContent = p.badge;
    modalTitle.textContent = p.title;
    modalSummary.textContent = p.summary;
    modalOutcome.textContent = p.outcome;

    modalPoints.innerHTML = "";
    p.points.forEach(function (pt) {
      var li = document.createElement("li");
      li.textContent = pt;
      modalPoints.appendChild(li);
    });

    modalTools.innerHTML = "";
    p.tools.forEach(function (tool) {
      var span = document.createElement("span");
      span.textContent = tool;
      modalTools.appendChild(span);
    });

    if (modalMediaSection && modalMediaGrid) {
      modalMediaGrid.innerHTML = "";
      if (modalMediaHeading) {
        modalMediaHeading.textContent = p.mediaTitle || "荣誉证书与成果附件";
      }
      if (p.media && p.media.length) {
        p.media.forEach(function (item) {
          var card = document.createElement("div");
          card.className = "modal-media-card";
          card.setAttribute("tabindex", "0");
          card.setAttribute("role", "button");
          card.setAttribute("aria-label", "点击放大查看：" + (item.caption || item.alt || p.title));

          var img = document.createElement("img");
          img.src = item.src;
          img.alt = item.alt || item.caption || p.title;
          img.loading = "lazy";
          img.decoding = "async";
          card.appendChild(img);

          if (item.captionTitle || item.caption) {
            var cap = document.createElement("span");
            cap.className = "modal-media-cap";
            if (item.captionTitle) {
              var capTitle = document.createElement("strong");
              capTitle.className = "modal-media-cap-title";
              capTitle.textContent = item.captionTitle;
              cap.appendChild(capTitle);
              if (item.captionSub) {
                var capSub = document.createElement("span");
                capSub.className = "modal-media-cap-sub";
                capSub.textContent = item.captionSub;
                cap.appendChild(capSub);
              }
            } else {
              cap.textContent = item.caption;
            }
            card.appendChild(cap);
          }

          card.addEventListener("click", function () {
            openLightbox(item.src, item.caption || item.alt || p.title);
          });
          card.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openLightbox(item.src, item.caption || item.alt || p.title);
            }
          });

          modalMediaGrid.appendChild(card);
        });
        modalMediaSection.hidden = false;
      } else {
        modalMediaSection.hidden = true;
      }
    }

    if (modalLiveLink) {
      if (p.liveUrl) {
        modalLiveLink.href = p.liveUrl;
        modalLiveLink.textContent = p.liveLabel || "在线体验项目 ↗";
        modalLiveLink.hidden = false;
      } else {
        modalLiveLink.removeAttribute("href");
        modalLiveLink.hidden = true;
      }
    }
  }

  function openProjectModal(projectId) {
    var idx = PROJECTS.findIndex(function (p) { return p.id === projectId; });
    if (idx < 0) return;
    lastFocusedEl = document.activeElement;
    renderProjectModal(idx);
    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-modal");
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!projectModal.classList.contains("is-open")) return;
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("has-modal");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  projectCards.forEach(function (card) {
    var id = card.getAttribute("data-project-id");
    card.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-external-link]")) {
        return;
      }
      openProjectModal(id);
    });
    card.addEventListener("keydown", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-external-link]")) {
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(id);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalPrev) modalPrev.addEventListener("click", function () { renderProjectModal(activeProjectIndex - 1); });
  if (modalNext) modalNext.addEventListener("click", function () { renderProjectModal(activeProjectIndex + 1); });
  if (projectModal) {
    projectModal.addEventListener("click", function (e) {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  /* ------------------------------------------------------------------------
     8. Illustration Lightbox
     ------------------------------------------------------------------------ */
  var lightboxModal = document.getElementById("lightboxModal");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var lightboxReturnFocus = null;

  function openLightbox(src, caption) {
    lightboxReturnFocus = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCaption.textContent = caption || "";
    lightboxModal.classList.add("is-open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-modal");
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxModal.classList.contains("is-open")) return;
    lightboxModal.classList.remove("is-open");
    lightboxModal.setAttribute("aria-hidden", "true");
    if (!projectModal || !projectModal.classList.contains("is-open")) {
      document.body.classList.remove("has-modal");
    }
    if (lightboxReturnFocus && typeof lightboxReturnFocus.focus === "function") {
      lightboxReturnFocus.focus();
    }
  }

  Array.prototype.slice.call(document.querySelectorAll("[data-lightbox-src]")).forEach(function (frame) {
    frame.setAttribute("tabindex", "0");
    frame.setAttribute("role", "button");
    frame.addEventListener("click", function () {
      openLightbox(frame.getAttribute("data-lightbox-src"), frame.getAttribute("data-lightbox-caption"));
    });
    frame.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(frame.getAttribute("data-lightbox-src"), frame.getAttribute("data-lightbox-caption"));
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener("click", function (e) {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     9. Mobile Drawer, Clipboard Copy, Print & Keyboard Shortcuts
     ------------------------------------------------------------------------ */
  function setDrawerOpen(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.classList.toggle("is-open", open);
    mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("has-modal", open);
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", function () {
      setDrawerOpen(!mobileDrawer.classList.contains("is-open"));
    });
  }

  Array.prototype.slice.call(document.querySelectorAll("[data-mobile-link]")).forEach(function (a) {
    a.addEventListener("click", function () { setDrawerOpen(false); });
  });

  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-shown");
    }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("已复制邮箱：" + text);
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("已复制邮箱：" + text);
    } catch (err) {
      showToast("请手动复制邮箱：" + text);
    }
    document.body.removeChild(ta);
  }

  Array.prototype.slice.call(document.querySelectorAll("[data-copy-email]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-copy-email"));
      setDrawerOpen(false);
    });
  });

  Array.prototype.slice.call(document.querySelectorAll("[data-print-cv]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      setDrawerOpen(false);
      window.print();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (lightboxModal && lightboxModal.classList.contains("is-open")) {
        closeLightbox();
      } else {
        closeProjectModal();
        setDrawerOpen(false);
      }
    } else if (projectModal && projectModal.classList.contains("is-open") && (!lightboxModal || !lightboxModal.classList.contains("is-open"))) {
      if (e.key === "ArrowLeft") renderProjectModal(activeProjectIndex - 1);
      if (e.key === "ArrowRight") renderProjectModal(activeProjectIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     10. Event Wiring & Initial Sync
     ------------------------------------------------------------------------ */
  // Intercept in-page chapter links so jumping up/down always lands cleanly at the wrapper top
  Array.prototype.slice.call(document.querySelectorAll('a[href^="#"]')).forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      var targetId = href.slice(1);
      var targetSec = document.getElementById(targetId);
      if (targetSec && targetSec.hasAttribute("data-section")) {
        e.preventDefault();
        setDrawerOpen(false);
        scrollToSectionId(targetId);
      }
    });
  });

  function rebuildAllMetrics() {
    fitPuzzlePillWidths();
    document.body.classList.add("is-measuring");
    cachedVW = window.innerWidth || 1280;
    cachedVH = window.innerHeight || 800;
    rebuildDockMetrics();
    rebuildPuzzleMetrics();
    rebuildColorAnchors();
    cachedSectionTops = sections.map(function (sec, idx) {
      var wrap = stageWrapEls[idx] || sec;
      return wrap.offsetTop;
    });
    document.body.classList.remove("is-measuring");
    cachedScrollH = document.documentElement.scrollHeight || 1;
    cachedMaxScroll = Math.max(1, cachedScrollH - cachedVH);
    renderPuzzleFrame();
    applyAmbientColors();
  }

  function onScroll() {
    scheduleTick();
    updateScrollSpy();
  }

  function runResizeImmediate() {
    rebuildAllMetrics();
    scheduleTick();
    updateScrollSpy();
    var currentLink = document.querySelector('.main-nav a[data-nav="' + activeSectionId + '"]');
    if (currentLink) positionNavIndicator(currentLink);
    if (cachedVW > 980) setDrawerOpen(false);
  }

  var resizeTimer = null;
  function onResize() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(runResizeImmediate, 110);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("load", runResizeImmediate);

  // Pause hero frame-swap interval when browser tab is hidden to save CPU/battery
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopMeasureLoop();
    } else if (measureStage && measureStage.classList.contains("is-playing")) {
      startMeasureLoop();
    }
  });

  // Also re-measure once web fonts finish loading so heights & offsets stay pixel-exact
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(runResizeImmediate);
  }

  rebuildAllMetrics();
  scheduleTick();
  updateScrollSpy();
  var initialLink = document.querySelector(".main-nav a.is-active");
  if (initialLink) {
    window.requestAnimationFrame(function () {
      positionNavIndicator(initialLink);
    });
  }
}());
