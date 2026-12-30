(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Project Data (Ordered 01 -> 09 Matching Project Card Grid Order)
     ------------------------------------------------------------------------ */
  var DEFAULT_PROJECTS = [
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

  var PROJECTS = DEFAULT_PROJECTS;

  var uiText = {
    toastCopied: "已复制邮箱：",
    toastCopyFallback: "请手动复制邮箱：",
    modalMediaDefaultHeading: "荣誉证书与成果附件",
    modalMediaAriaPrefix: "点击放大查看：",
    modalLiveDefaultLabel: "在线体验项目 ↗",
    puzzleFinaleHudText: "周健豪 · 个人简历总览"
  };

  /* ------------------------------------------------------------------------
     DOM References & Layout Cache
     ------------------------------------------------------------------------ */
  var ambientBgCanvas = document.getElementById("ambientBgCanvas");
  var ambientBgCtx = ambientBgCanvas ? ambientBgCanvas.getContext("2d", { alpha: false }) : null;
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
  var puzzleCanvas = document.getElementById("puzzleCanvas");
  var puzzleCtx = puzzleCanvas ? puzzleCanvas.getContext("2d") : null;
  var carveCanvas = document.getElementById("carveCanvas");
  var carveCtx = carveCanvas ? carveCanvas.getContext("2d") : null;
  var puzzleHud = document.getElementById("puzzleHud");
  var puzzleHudCount = document.getElementById("puzzleHudCount");
  var puzzleHudText = document.getElementById("puzzleHudText");
  var stageWrapEls = Array.prototype.slice.call(document.querySelectorAll("[data-puzzle-stage]"));
  var toastEl = document.getElementById("toast");

  var cachedVW = window.innerWidth || 1280;
  var cachedVH = window.innerHeight || 800;
  var cachedDpr = Math.min(window.devicePixelRatio || 1, 2);
  var cachedScrollH = document.documentElement.scrollHeight || 1;
  var cachedMaxScroll = Math.max(1, cachedScrollH - cachedVH);
  var cachedSectionTops = [];

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function smootherstep(t) {
    var c = clamp01(t);
    return c * c * c * (c * (c * 6 - 15) + 10);
  }

  function scrollToSectionId(id) {
    if (!id) return;
    var sec = document.getElementById(id);
    if (!sec) return;
    var idx = sections.indexOf(sec);
    var targetY = (idx >= 0 && cachedSectionTops[idx] !== undefined)
      ? cachedSectionTops[idx]
      : (sec.parentElement ? sec.parentElement.offsetTop : sec.offsetTop);
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: reducedMotion ? "auto" : "smooth"
    });
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  /* ------------------------------------------------------------------------
     0. 6-Piece Interlocking Jigsaw Geometry + HiDPI Pre-Rendered Sprite Engine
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
  var PZ_PAD = 96; // Generous margin around cell for protruding jigsaw tabs
  var PZ_V_TABS = [
    [1, 1],
    [-1, -1]
  ];
  var PZ_H_TABS = [
    [-1, 1, -1]
  ];
  var CARVE_OUTER_RECT = "M -8000 -8000 H 9200 V 8720 H -8000 Z ";

  var FONT_SERIF = '"Noto Serif SC", "Cormorant Garamond", "Songti SC", "STSong", Georgia, serif';
  var FONT_SANS = '"Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", system-ui, sans-serif';
  var FONT_MONO = '"JetBrains Mono", "SFMono-Regular", Consolas, ui-monospace, monospace';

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
    d.push("M " + (tlRound ? (x0 + r) : x0) + " " + y0);

    if (row === 0) {
      d.push("L " + (trRound ? (x1 - r) : x1) + " " + y0);
      if (trRound) d.push("Q " + x1 + " " + y0 + " " + x1 + " " + (y0 + r));
    } else {
      appendCubics(d, buildJigsawEdgeCubics(x0, y0, x1, y0, 0, 1, PZ_H_TABS[0][col]), false);
    }

    if (col === 2) {
      d.push("L " + x1 + " " + (brRound ? (y1 - r) : y1));
      if (brRound) d.push("Q " + x1 + " " + y1 + " " + (x1 - r) + " " + y1);
    } else {
      appendCubics(d, buildJigsawEdgeCubics(x1, y0, x1, y1, 1, 0, PZ_V_TABS[row][col]), false);
    }

    if (row === 1) {
      d.push("L " + (blRound ? (x0 + r) : x0) + " " + y1);
      if (blRound) d.push("Q " + x0 + " " + y1 + " " + x0 + " " + (y1 - r));
    } else {
      appendCubics(d, buildJigsawEdgeCubics(x0, y1, x1, y1, 0, 1, PZ_H_TABS[0][col]), true);
    }

    if (col === 0) {
      d.push("L " + x0 + " " + (tlRound ? (y0 + r) : y0));
      if (tlRound) d.push("Q " + x0 + " " + y0 + " " + (x0 + r) + " " + y0);
    } else {
      appendCubics(d, buildJigsawEdgeCubics(x0, y0, x0, y1, 1, 0, PZ_V_TABS[row][col - 1]), true);
    }

    d.push("Z");
    return d.join(" ");
  }

  // Tiny reusable 32x32 architectural drafting micro-grid pattern for pieces & 40x40 grid for carve curtain
  function makeGridTile(size, stroke) {
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var g = c.getContext("2d");
    g.strokeStyle = stroke;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(0.5, size);
    g.lineTo(0.5, 0.5);
    g.lineTo(size, 0.5);
    g.stroke();
    return c;
  }

  var pieceGridTile = makeGridTile(32, "rgba(21,32,28,0.048)");
  var carveGridTile = makeGridTile(40, "rgba(21,32,28,0.055)");
  var carveGridPattern = carveCtx ? carveCtx.createPattern(carveGridTile, "repeat") : null;

  var puzzlePieces = PUZZLE_META.map(function (meta) {
    var pathD = buildPuzzlePiecePath(meta.col, meta.row);
    var x0 = meta.col * PZ_CW;
    var y0 = meta.row * PZ_CH;
    return {
      meta: meta,
      x0: x0,
      y0: y0,
      cx: x0 + PZ_CW * 0.5,
      cy: y0 + PZ_CH * 0.5,
      pathD: pathD,
      path2D: typeof Path2D !== "undefined" ? new Path2D(pathD) : null,
      evenOddPath2D: typeof Path2D !== "undefined" ? new Path2D(CARVE_OUTER_RECT + pathD) : null,
      spriteCanvas: document.createElement("canvas"),
      imgObj: null,
      imgLoading: false,
      imgReady: !meta.img,
      // Dynamic per-frame render state
      opacity: 0,
      dx: 0,
      dy: 0,
      scale: 1,
      rot: 0,
      lift: 0,
      snapGlow: 0,
      isTarget: false
    };
  });

  var trayCanvas = document.createElement("canvas");
  var boardLeft = 0;
  var boardTop = 0;
  var boardW = 960;
  var boardH = 576;
  var boardCx = 640;
  var boardCy = 400;
  var boardScale = 0.8;
  var spriteScale = 1.6;

  var carveStartScale = 6.8;

  var puzzleFocus = 0;
  var puzzleFinaleActive = false;
  var hoveredPieceIdx = -1;
  var activeTopPieceIdx = -1;
  var puzzleCanvasNeedsRedraw = true;

  function buildTraySprite() {
    var scale = Math.max(0.5, boardScale * cachedDpr);
    var tw = Math.max(1, Math.ceil(PZ_BW * scale));
    var th = Math.max(1, Math.ceil(PZ_BH * scale));
    if (trayCanvas.width !== tw || trayCanvas.height !== th) {
      trayCanvas.width = tw;
      trayCanvas.height = th;
    }
    var g = trayCanvas.getContext("2d");
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.clearRect(0, 0, PZ_BW, PZ_BH);

    // Recessed architectural puzzle tray frame
    drawRoundedRectPath(g, 0, 0, PZ_BW, PZ_BH, PZ_CR);
    g.fillStyle = "rgba(255, 255, 255, 0.20)";
    g.fill();
    g.strokeStyle = "rgba(21, 32, 28, 0.24)";
    g.lineWidth = 1.6;
    g.stroke();

    // 6 dashed empty sockets with centered chapter numbers & titles
    for (var i = 0; i < puzzlePieces.length; i++) {
      var piece = puzzlePieces[i];
      if (!piece.path2D) continue;
      g.save();
      g.fillStyle = "rgba(255, 255, 255, 0.22)";
      g.fill(piece.path2D);
      g.strokeStyle = "rgba(21, 32, 28, 0.34)";
      g.lineWidth = 1.6;
      g.setLineDash([8, 6]);
      g.stroke(piece.path2D);
      g.restore();

      g.textAlign = "center";
      g.textBaseline = "alphabetic";
      g.font = "700 32px " + FONT_MONO;
      g.fillStyle = "rgba(21, 32, 28, 0.20)";
      g.fillText(piece.meta.num, piece.cx, piece.cy - 4);

      g.font = "600 16px " + FONT_SERIF;
      g.fillStyle = "rgba(21, 32, 28, 0.28)";
      g.fillText(piece.meta.label, piece.cx, piece.cy + 24, PZ_CW - 48);
    }
  }

  function rebuildPieceSprite(piece) {
    if (!piece || !piece.path2D) return;
    var meta = piece.meta;
    var x0 = piece.x0;
    var y0 = piece.y0;
    var swTotal = PZ_CW + PZ_PAD * 2;
    var shTotal = PZ_CH + PZ_PAD * 2;
    var pw = Math.max(1, Math.ceil(swTotal * spriteScale));
    var ph = Math.max(1, Math.ceil(shTotal * spriteScale));

    var c = piece.spriteCanvas;
    if (c.width !== pw || c.height !== ph) {
      c.width = pw;
      c.height = ph;
    }
    var g = c.getContext("2d");
    g.setTransform(spriteScale, 0, 0, spriteScale, 0, 0);
    g.clearRect(0, 0, swTotal, shTotal);
    g.translate(PZ_PAD - x0, PZ_PAD - y0);

    // 1. Clipped piece body (mineral gradient + micro-grid + safe typography + plate artwork)
    g.save();
    g.clip(piece.path2D);

    var grad = g.createLinearGradient(x0 - 40, y0 - 40, x0 + PZ_CW + 40, y0 + PZ_CH + 40);
    grad.addColorStop(0, meta.bgA);
    grad.addColorStop(1, meta.bgB);
    g.fillStyle = grad;
    g.fillRect(x0 - PZ_PAD, y0 - PZ_PAD, swTotal, shTotal);

    var gridPat = g.createPattern(pieceGridTile, "repeat");
    if (gridPat) {
      g.fillStyle = gridPat;
      g.fillRect(x0 - PZ_PAD, y0 - PZ_PAD, swTotal, shTotal);
    }

    // Compute exact unclipped inner safe box clear of inward jigsaw blanks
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
    g.beginPath();
    g.arc(sx + sw * 0.78, midY, 128, 0, Math.PI * 2);
    g.fillStyle = "rgba(255, 255, 255, 0.42)";
    g.fill();

    // Right safe-area artwork or Z seal
    if (meta.img) {
      if (piece.imgReady && piece.imgObj && piece.imgObj.naturalWidth > 0) {
        var artW = Math.min(116, sw * 0.36);
        var artH = Math.min(sh - 16, artW * 1.38);
        var artX = sx + sw - artW - 2;
        var artY = midY - artH * 0.5;
        var iw = piece.imgObj.naturalWidth;
        var ih = piece.imgObj.naturalHeight;
        var fit = Math.min(artW / iw, artH / ih);
        var dw = iw * fit;
        var dh = ih * fit;
        g.save();
        g.globalAlpha = 0.92;
        g.drawImage(piece.imgObj, artX + (artW - dw) * 0.5, artY + (artH - dh) * 0.5, dw, dh);
        g.restore();
      }
    } else {
      var sealX = sx + sw - 68;
      var sealY = midY;
      g.save();
      g.beginPath();
      g.arc(sealX, sealY, 64, 0, Math.PI * 2);
      g.strokeStyle = "rgba(21, 32, 28, 0.16)";
      g.lineWidth = 1.2;
      g.setLineDash([5, 5]);
      g.stroke();
      g.setLineDash([]);

      g.beginPath();
      g.arc(sealX, sealY, 42, 0, Math.PI * 2);
      g.fillStyle = "rgba(22, 38, 33, 0.92)";
      g.fill();

      g.beginPath();
      g.moveTo(sealX - 76, sealY);
      g.lineTo(sealX + 76, sealY);
      g.moveTo(sealX, sealY - 76);
      g.lineTo(sealX, sealY + 76);
      g.strokeStyle = "rgba(21, 32, 28, 0.14)";
      g.lineWidth = 1;
      g.stroke();

      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = "600 38px " + FONT_SERIF;
      g.fillStyle = "#f5efe6";
      g.fillText("Z", sealX, sealY + 2);
      g.restore();
    }

    // Architectural drafting corner crosshair
    var tx = sx + 6;
    var ty = sy + 12;
    g.beginPath();
    g.moveTo(tx - 7, ty);
    g.lineTo(tx + 7, ty);
    g.moveTo(tx, ty - 7);
    g.lineTo(tx, ty + 7);
    g.strokeStyle = "rgba(21, 32, 28, 0.22)";
    g.lineWidth = 1.1;
    g.stroke();

    var blockTop = midY - 82;
    var maxTextW = meta.img ? Math.max(150, sw - Math.min(116, sw * 0.36) - 14) : Math.max(165, sw - 126);
    g.textAlign = "left";
    g.textBaseline = "alphabetic";

    // Auto-fitted dark chapter chip
    g.font = "600 11px " + FONT_MONO;
    var chipW = Math.min(Math.ceil(g.measureText(meta.eyebrow).width) + 24, sw - 8);
    drawRoundedRectPath(g, sx, blockTop, chipW, 23, 5);
    g.fillStyle = "#162621";
    g.fill();
    g.fillStyle = "#e8845d";
    g.fillText(meta.eyebrow, sx + 11, blockTop + 15.5, chipW - 20);

    // Chapter serif title
    g.font = "700 23px " + FONT_SERIF;
    g.fillStyle = "#15201c";
    g.fillText(meta.label, sx, blockTop + 60, maxTextW);

    // Accent divider line
    g.beginPath();
    g.moveTo(sx, blockTop + 76);
    g.lineTo(sx + Math.min(148, maxTextW), blockTop + 76);
    g.strokeStyle = meta.accent;
    g.globalAlpha = 0.75;
    g.lineWidth = 2;
    g.stroke();
    g.globalAlpha = 1;

    // Subtitle
    g.font = "500 11.8px " + FONT_SANS;
    g.fillStyle = "#33403b";
    g.fillText(meta.sub, sx, blockTop + 102, maxTextW);

    // Auto-fitted highlight badge pill
    g.font = "600 11.5px " + FONT_SANS;
    var badgeW = Math.min(Math.ceil(g.measureText(meta.badge).width) + 28, sw - 8);
    drawRoundedRectPath(g, sx, blockTop + 122, badgeW, 27, 13.5);
    g.fillStyle = "rgba(255, 255, 255, 0.80)";
    g.fill();
    g.strokeStyle = "rgba(21, 32, 28, 0.14)";
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = "#9f401d";
    g.fillText(meta.badge, sx + 14, blockTop + 139.5, badgeW - 24);

    // Inner bright bevel highlight
    g.strokeStyle = "rgba(255, 255, 255, 0.72)";
    g.lineWidth = 2.4;
    g.lineJoin = "round";
    g.stroke(piece.path2D);

    g.restore();

    // Crisp outer interlocking seam
    g.strokeStyle = "rgba(21, 32, 28, 0.28)";
    g.lineWidth = 1.8;
    g.lineJoin = "round";
    g.stroke(piece.path2D);
  }

  function rebuildAllPuzzleSprites() {
    buildTraySprite();
    for (var i = 0; i < puzzlePieces.length; i++) {
      rebuildPieceSprite(puzzlePieces[i]);
    }
    puzzleCanvasNeedsRedraw = true;
  }

  function hydratePieceImage(piece) {
    if (!piece || piece.imgReady || piece.imgLoading || !piece.meta.img) return;
    piece.imgLoading = true;
    var img = new Image();
    img.decoding = "async";
    img.onload = function () {
      piece.imgObj = img;
      piece.imgReady = true;
      piece.imgLoading = false;
      rebuildPieceSprite(piece);
      puzzleCanvasNeedsRedraw = true;
      drawPuzzleCanvas();
    };
    img.onerror = function () {
      piece.imgLoading = false;
    };
    img.src = piece.meta.img;
  }

  function hydrateAllPuzzleImages() {
    for (var i = 0; i < puzzlePieces.length; i++) {
      hydratePieceImage(puzzlePieces[i]);
    }
  }

  function drawPuzzleCanvas() {
    if (!puzzleCtx || !puzzleCanvas) return;
    if (!puzzleCanvasNeedsRedraw) return;
    puzzleCanvasNeedsRedraw = false;

    var dpr = cachedDpr;
    puzzleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    puzzleCtx.clearRect(0, 0, cachedVW, cachedVH);

    var boardAlpha = 0.42 + puzzleFocus * 0.58;
    var focusScale = 0.955 + puzzleFocus * 0.045;
    var trayS = boardScale * focusScale;

    // 1. Draw recessed board tray + dashed sockets (single fast drawImage!)
    puzzleCtx.save();
    puzzleCtx.globalAlpha = boardAlpha;
    puzzleCtx.translate(boardCx, boardCy);
    puzzleCtx.scale(trayS, trayS);
    puzzleCtx.translate(-PZ_BW * 0.5, -PZ_BH * 0.5);
    puzzleCtx.drawImage(trayCanvas, 0, 0, PZ_BW, PZ_BH);

    // Highlight active drop target socket
    for (var t = 0; t < puzzlePieces.length; t++) {
      var tp = puzzlePieces[t];
      if (tp.isTarget && tp.path2D) {
        puzzleCtx.save();
        puzzleCtx.fillStyle = "rgba(200, 90, 50, 0.11)";
        puzzleCtx.fill(tp.path2D);
        puzzleCtx.strokeStyle = "rgba(200, 90, 50, 0.80)";
        puzzleCtx.lineWidth = 2.6;
        puzzleCtx.setLineDash([9, 5]);
        puzzleCtx.stroke(tp.path2D);
        puzzleCtx.restore();
      }
    }

    // 2. Draw all locked/background pieces cleanly inside board transform
    var spriteW = PZ_CW + PZ_PAD * 2;
    var spriteH = PZ_CH + PZ_PAD * 2;
    for (var i = 0; i < puzzlePieces.length; i++) {
      if (i === activeTopPieceIdx) continue;
      var p = puzzlePieces[i];
      if (p.opacity <= 0.002) continue;
      puzzleCtx.save();
      puzzleCtx.globalAlpha = boardAlpha * p.opacity;
      puzzleCtx.drawImage(p.spriteCanvas, p.x0 - PZ_PAD, p.y0 - PZ_PAD, spriteW, spriteH);
      if (p.snapGlow > 0.01 && p.path2D) {
        puzzleCtx.globalAlpha = boardAlpha * p.snapGlow;
        puzzleCtx.strokeStyle = "#e8845d";
        puzzleCtx.lineWidth = 8;
        puzzleCtx.lineJoin = "round";
        puzzleCtx.stroke(p.path2D);
      }
      if (puzzleFinaleActive && hoveredPieceIdx === i && p.path2D) {
        puzzleCtx.globalAlpha = 1;
        puzzleCtx.strokeStyle = "#c85a32";
        puzzleCtx.lineWidth = 3.6;
        puzzleCtx.lineJoin = "round";
        puzzleCtx.stroke(p.path2D);
      }
      puzzleCtx.restore();
    }
    puzzleCtx.restore();

    // 3. Draw active transitioning/flying piece on top (0.00px aligned with carveCanvas at boardScale!)
    if (activeTopPieceIdx >= 0) {
      var ap = puzzlePieces[activeTopPieceIdx];
      if (ap && ap.opacity > 0.002) {
        // Keep exact carve boardScale while flying; lock cleanly to trayS once landed in slot!
        var activeS = (Math.abs(ap.dx) > 0.5 || Math.abs(ap.dy) > 0.5 || ap.scale > 1.04) ? boardScale : trayS;
        puzzleCtx.save();
        puzzleCtx.translate(boardCx, boardCy);
        puzzleCtx.scale(activeS, activeS);
        puzzleCtx.translate(-PZ_BW * 0.5 + ap.cx + ap.dx, -PZ_BH * 0.5 + ap.cy + ap.dy);
        if (Math.abs(ap.rot) > 0.02) {
          puzzleCtx.rotate(ap.rot * Math.PI / 180);
        }
        if (Math.abs(ap.scale - 1) > 0.0005) {
          puzzleCtx.scale(ap.scale, ap.scale);
        }
        puzzleCtx.translate(-ap.cx, -ap.cy);

        // Lightweight dual vector drop shadow while airborne (0ms CPU blur!)
        if (ap.lift > 0.01 && ap.path2D) {
          puzzleCtx.fillStyle = "#15201c";
          puzzleCtx.save();
          puzzleCtx.globalAlpha = ap.opacity * ap.lift * 0.075;
          puzzleCtx.translate(0, 18);
          puzzleCtx.fill(ap.path2D);
          puzzleCtx.restore();
          puzzleCtx.save();
          puzzleCtx.globalAlpha = ap.opacity * ap.lift * 0.14;
          puzzleCtx.translate(0, 9);
          puzzleCtx.fill(ap.path2D);
          puzzleCtx.restore();
        }

        puzzleCtx.globalAlpha = boardAlpha * ap.opacity;
        puzzleCtx.drawImage(ap.spriteCanvas, ap.x0 - PZ_PAD, ap.y0 - PZ_PAD, spriteW, spriteH);

        if (ap.snapGlow > 0.01 && ap.path2D) {
          puzzleCtx.globalAlpha = ap.snapGlow;
          puzzleCtx.strokeStyle = "#e8845d";
          puzzleCtx.lineWidth = 8;
          puzzleCtx.lineJoin = "round";
          puzzleCtx.stroke(ap.path2D);
        }
        if (puzzleFinaleActive && hoveredPieceIdx === activeTopPieceIdx && ap.path2D) {
          puzzleCtx.globalAlpha = 1;
          puzzleCtx.strokeStyle = "#c85a32";
          puzzleCtx.lineWidth = 3.6;
          puzzleCtx.lineJoin = "round";
          puzzleCtx.stroke(ap.path2D);
        }
        puzzleCtx.restore();
      }
    }
  }

  // Finale hover & click-to-jump hit testing directly against exact Path2D silhouettes
  function hitTestPuzzlePiece(clientX, clientY) {
    if (!puzzleFinaleActive || !puzzleCtx) return -1;
    var focusScale = 0.955 + puzzleFocus * 0.045;
    var s = boardScale * focusScale;
    if (s <= 0) return -1;
    var bx = PZ_BW * 0.5 + (clientX - boardCx) / s;
    var by = PZ_BH * 0.5 + (clientY - boardCy) / s;
    if (bx < -80 || bx > PZ_BW + 80 || by < -80 || by > PZ_BH + 80) return -1;
    puzzleCtx.save();
    puzzleCtx.setTransform(1, 0, 0, 1, 0, 0);
    var hitIdx = -1;
    for (var i = puzzlePieces.length - 1; i >= 0; i--) {
      if (puzzlePieces[i].path2D && puzzleCtx.isPointInPath(puzzlePieces[i].path2D, bx, by)) {
        hitIdx = i;
        break;
      }
    }
    puzzleCtx.restore();
    return hitIdx;
  }

  if (puzzleCanvas) {
    puzzleCanvas.addEventListener("mousemove", function (e) {
      if (!puzzleFinaleActive) return;
      var hit = hitTestPuzzlePiece(e.clientX, e.clientY);
      if (hit !== hoveredPieceIdx) {
        hoveredPieceIdx = hit;
        puzzleCanvas.style.cursor = hit >= 0 ? "pointer" : "";
        puzzleCanvasNeedsRedraw = true;
        drawPuzzleCanvas();
      }
    });
    puzzleCanvas.addEventListener("mouseleave", function () {
      if (hoveredPieceIdx >= 0) {
        hoveredPieceIdx = -1;
        puzzleCanvas.style.cursor = "";
        puzzleCanvasNeedsRedraw = true;
        drawPuzzleCanvas();
      }
    });
    puzzleCanvas.addEventListener("click", function (e) {
      if (!puzzleFinaleActive) return;
      var hit = hitTestPuzzlePiece(e.clientX, e.clientY);
      if (hit >= 0) {
        scrollToSectionId(PUZZLE_META[hit].sectionId);
      }
    });
  }

  /* ------------------------------------------------------------------------
     0b. Fullscreen GPU Path2D Carve Canvas (Replaces Heavy SVG Curtain!)
     ------------------------------------------------------------------------ */
  // Bespoke graceful curved Bezier arc vector (board units) & subtle aerodynamic bank tilt for each of the 6 slots
  var PIECE_ARCS = [
    { ax: 45, ay: -145, tilt: -3.2 },   // 00 top-left: high graceful arch left-up
    { ax: -155, ay: -20, tilt: 2.8 },   // 01 top-center: elegant leftward bow into top-mid
    { ax: -45, ay: -145, tilt: 3.2 },   // 02 top-right: high graceful arch right-up
    { ax: -55, ay: 140, tilt: 3.0 },    // 03 bottom-left: low sweeping swoop left-down
    { ax: 155, ay: 20, tilt: -2.8 },    // 04 bottom-center: elegant rightward bow into bot-mid
    { ax: 55, ay: 140, tilt: -3.0 }     // 05 bottom-right: low sweeping swoop right-down
  ];

  var carveVisible = false;
  var lastCarveKey = "";

  function drawCarveCanvas(pieceIdx, scale, shiftX, shiftY, rotDeg, curtainOp, outlineOp, midRgbStr) {
    if (!carveCanvas || !carveCtx) return;
    var layerOp = Math.max(curtainOp, outlineOp);
    if (pieceIdx < 0 || layerOp <= 0.002) {
      if (carveVisible) {
        carveCanvas.style.display = "none";
        carveVisible = false;
        lastCarveKey = "";
      }
      return;
    }

    var piece = puzzlePieces[pieceIdx];
    if (!piece || !piece.path2D || !piece.evenOddPath2D) return;

    var key = pieceIdx + "|" + scale.toFixed(4) + "|" + shiftX.toFixed(1) + "|" + shiftY.toFixed(1) + "|" + rotDeg.toFixed(2) + "|" + curtainOp.toFixed(3) + "|" + outlineOp.toFixed(3) + "|" + midRgbStr;
    if (carveVisible && lastCarveKey === key) return;
    lastCarveKey = key;

    if (!carveVisible) {
      carveCanvas.style.display = "block";
      carveVisible = true;
    }

    var dpr = cachedDpr;
    carveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    carveCtx.clearRect(0, 0, cachedVW, cachedVH);

    var s = scale * boardScale;
    if (s <= 0.001) return;

    var cxScreen = boardCx + shiftX;
    var cyScreen = boardCy + shiftY;
    var rotRad = Math.abs(rotDeg) > 0.02 ? (rotDeg * Math.PI / 180) : 0;

    // 1. 100%-opaque mineral paper curtain outside the smoothly curving & shrinking jigsaw window
    if (curtainOp > 0.002) {
      carveCtx.save();
      carveCtx.globalAlpha = curtainOp;
      carveCtx.translate(cxScreen, cyScreen);
      if (rotRad) carveCtx.rotate(rotRad);
      carveCtx.scale(s, s);
      carveCtx.translate(-piece.cx, -piece.cy);

      carveCtx.fillStyle = "rgb(" + (midRgbStr || "248, 236, 220") + ")";
      carveCtx.fill(piece.evenOddPath2D, "evenodd");
      carveCtx.fillStyle = "rgba(21, 32, 28, 0.085)";
      carveCtx.fill(piece.evenOddPath2D, "evenodd");

      if (carveGridPattern) {
        carveCtx.clip(piece.evenOddPath2D, "evenodd");
        carveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        carveCtx.fillStyle = carveGridPattern;
        carveCtx.fillRect(0, 0, cachedVW, cachedVH);
      }
      carveCtx.restore();
    }

    // 2. Crisp constant-pixel-width terracotta jigsaw contour glow & hairline (locked 0.00px to curving piece!)
    if (outlineOp > 0.002) {
      carveCtx.save();
      carveCtx.translate(cxScreen, cyScreen);
      if (rotRad) carveCtx.rotate(rotRad);
      carveCtx.scale(s, s);
      carveCtx.translate(-piece.cx, -piece.cy);
      carveCtx.lineJoin = "round";

      carveCtx.globalAlpha = outlineOp * 0.92;
      carveCtx.strokeStyle = "rgba(200, 90, 50, 0.36)";
      carveCtx.lineWidth = 14 / s;
      carveCtx.stroke(piece.path2D);

      carveCtx.globalAlpha = outlineOp;
      carveCtx.strokeStyle = "#c85a32";
      carveCtx.lineWidth = 3 / s;
      carveCtx.stroke(piece.path2D);

      carveCtx.globalAlpha = outlineOp * 0.72;
      carveCtx.strokeStyle = "rgba(21, 32, 28, 0.62)";
      carveCtx.lineWidth = 1.25 / s;
      carveCtx.stroke(piece.path2D);

      carveCtx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     0c. Bridge Items & Section Transition Choreography (1:1 Direct Scroll)
     ------------------------------------------------------------------------ */
  var bridgeItems = stageWrapEls.map(function (wrap, idx) {
    var secEl = sections[idx] || wrap.querySelector("[data-section]");
    var bgRgb = secEl ? (secEl.getAttribute("data-bg") || "248,236,220") : "248,236,220";
    return {
      idx: idx,
      wrap: wrap,
      sec: secEl,
      inner: secEl ? secEl.querySelector(".container") : null,
      bgRgb: bgRgb,
      isFinale: idx === stageWrapEls.length - 1,
      wrapTop: 0,
      innerOriginY: 0,
      startY: 0,
      endY: 1,
      curP: reducedMotion ? 1 : 0,
      _lastVis: "",
      _lastBg: "",
      _lastHidden: false,
      _lastInvisible: false,
      _lastAnimating: false,
      _lastScale: "",
      _lastOriginY: ""
    };
  });

  var lastHudOpStr = "";
  var lastHudVisible = false;
  var lastHudFinale = false;
  var lastHudCount = "";
  var lastHudText = "";

  var lastSpriteBuildKey = "";

  function resizeCanvasesAndMetrics(forceSprites) {
    cachedVW = window.innerWidth || 1280;
    cachedVH = window.innerHeight || 800;
    cachedDpr = Math.min(window.devicePixelRatio || 1, 2);
    var isMobile = cachedVW <= 680;

    // Resize fullscreen puzzleCanvas & carveCanvas only when viewport changes
    var cw = Math.max(1, Math.round(cachedVW * cachedDpr));
    var ch = Math.max(1, Math.round(cachedVH * cachedDpr));
    if (puzzleCanvas && (puzzleCanvas.width !== cw || puzzleCanvas.height !== ch)) {
      puzzleCanvas.width = cw;
      puzzleCanvas.height = ch;
    }
    if (carveCanvas && (carveCanvas.width !== cw || carveCanvas.height !== ch)) {
      carveCanvas.width = cw;
      carveCanvas.height = ch;
    }

    // Measure exact responsive CSS board layout probe
    if (puzzleBoardWrap) {
      var rect = puzzleBoardWrap.getBoundingClientRect();
      if (rect.width > 40 && rect.height > 40) {
        boardLeft = rect.left;
        boardTop = rect.top;
        boardW = rect.width;
        boardH = rect.height;
        boardCx = rect.left + rect.width * 0.5;
        boardCy = rect.top + rect.height * 0.5;
      } else {
        boardW = Math.min(cachedVW * (isMobile ? 0.94 : 0.86), 1020);
        boardH = boardW * (PZ_BH / PZ_BW);
        boardCx = cachedVW * 0.5;
        boardCy = (isMobile ? 64 : 72) + (cachedVH - (isMobile ? 122 : 136)) * 0.5;
        boardLeft = boardCx - boardW * 0.5;
        boardTop = boardCy - boardH * 0.5;
      }
    }
    boardScale = boardW / PZ_BW;
    spriteScale = Math.min(2.35, Math.max(0.95, boardScale * cachedDpr * 1.45));

    // Re-render HiDPI tray & 6 piece sprites only when viewport/DPR or fonts change
    var spriteKey = Math.round(boardW) + "x" + Math.round(boardH) + "@" + cachedDpr;
    if (forceSprites || lastSpriteBuildKey !== spriteKey) {
      lastSpriteBuildKey = spriteKey;
      rebuildAllPuzzleSprites();
    }

    // Compute exact edge-inward carve start scale so jigsaw silhouette starts just outside all 4 viewport edges
    var safeHalfPxW = Math.max(20, (132 / PZ_BW) * boardW);
    var safeHalfPxH = Math.max(20, (112 / PZ_BH) * boardH);
    carveStartScale = Math.max(4.4, Math.min(11.0, Math.max((cachedVW * 0.515) / safeHalfPxW, (cachedVH * 0.515) / safeHalfPxH)));

    var puzzleCenterY = boardCy;
    for (var i = 0; i < bridgeItems.length; i++) {
      var b = bridgeItems[i];
      if (!b.wrap || !b.sec) continue;
      var wrapTop = b.wrap.offsetTop;
      var wrapH = b.wrap.offsetHeight;
      var secH = b.sec.offsetHeight;

      var stickyTop = Math.min(0, cachedVH - secH);
      b.sec.style.setProperty("--sec-sticky-top", stickyTop.toFixed(1) + "px");

      b.wrapTop = wrapTop;
      b.startY = wrapTop + Math.max(0, secH - cachedVH);
      var originY = Math.max(0, Math.max(0, secH - cachedVH) + puzzleCenterY);
      b.innerOriginY = b.inner ? Math.max(0, originY - b.inner.offsetTop) : originY;

      if (b.isFinale) {
        b.endY = Math.max(b.startY + cachedVH * 0.80, wrapTop + wrapH - cachedVH * 1.02);
      } else {
        b.endY = Math.max(b.startY + cachedVH * 0.85, wrapTop + wrapH);
      }
    }
  }

  function applySectionTransform(b, scale, shiftX, shiftY, rotDeg, active) {
    if (!b || !b.inner) return;
    if (!active || (Math.abs(scale - 1) < 0.0005 && Math.abs(shiftX) < 0.2 && Math.abs(shiftY) < 0.2 && Math.abs(rotDeg) < 0.02)) {
      if (b._lastScale) {
        b.inner.style.transform = "";
        b.inner.style.transformOrigin = "";
        b._lastScale = "";
        b._lastOriginY = "";
      }
      return;
    }
    var originStr = "50% " + b.innerOriginY.toFixed(1) + "px";
    var rotPart = Math.abs(rotDeg) > 0.02 ? (" rotate(" + rotDeg.toFixed(2) + "deg)") : "";
    var xformStr = "translate3d(" + shiftX.toFixed(1) + "px," + shiftY.toFixed(1) + "px,0)" + rotPart + " scale(" + scale.toFixed(4) + ")";
    if (b._lastOriginY !== originStr) {
      b.inner.style.transformOrigin = originStr;
      b._lastOriginY = originStr;
    }
    if (b._lastScale !== xformStr) {
      b.inner.style.transform = xformStr;
      b._lastScale = xformStr;
    }
  }

  function renderPuzzleState(forceRedraw) {
    if (!puzzleLayer || !puzzlePieces.length) return;

    if (reducedMotion) {
      hydrateAllPuzzleImages();
      puzzleFocus = 0;
      puzzleFinaleActive = false;
      activeTopPieceIdx = -1;
      puzzleLayer.classList.remove("is-finale");
      drawCarveCanvas(-1, 1, 0, 0, 0, 0, 0, lastBgMidStr);
      for (var r = 0; r < puzzlePieces.length; r++) {
        var rp = puzzlePieces[r];
        rp.opacity = 1;
        rp.dx = 0;
        rp.dy = 0;
        rp.scale = 1;
        rp.rot = 0;
        rp.lift = 0;
        rp.snapGlow = 0;
        rp.isTarget = false;
      }
      for (var rs = 0; rs < bridgeItems.length; rs++) {
        var rb = bridgeItems[rs];
        if (!rb.sec) continue;
        rb.sec.style.opacity = "1";
        rb.sec.style.visibility = "visible";
        rb.sec.style.backgroundColor = "transparent";
        rb.sec.classList.remove("is-puzzle-hidden", "is-puzzle-animating");
        applySectionTransform(rb, 1, 0, 0, 0, false);
      }
      puzzleCanvasNeedsRedraw = true;
      drawPuzzleCanvas();
      return;
    }

    var focus = 0;
    var hudOp = 0;
    var isFinaleActive = false;
    var activeBridge = null;
    var newTopIdx = -1;

    var secVis = [1, 1, 1, 1, 1, 1];
    var secMatte = [0, 0, 0, 0, 0, 0];
    var secScale = [1, 1, 1, 1, 1, 1];
    var secShiftX = [0, 0, 0, 0, 0, 0];
    var secShiftY = [0, 0, 0, 0, 0, 0];
    var secRot = [0, 0, 0, 0, 0, 0];
    var secScaling = [false, false, false, false, false, false];
    var secAnimating = [false, false, false, false, false, false];

    var carveIdx = -1;
    var carveSc = carveStartScale;
    var carveShiftX = 0;
    var carveShiftY = 0;
    var carveRot = 0;
    var carveCurtainOp = 0;
    var carveOutlineOp = 0;

    var piecesChanged = !!forceRedraw;

    for (var i = 0; i < bridgeItems.length; i++) {
      var b = bridgeItems[i];
      var p = b.curP;
      var piece = puzzlePieces[i];
      if (!piece) continue;

      var nextOp = 0, nextDx = 0, nextDy = 0, nextSc = 1, nextRot = 0, nextLift = 0, nextGlow = 0, nextTarget = false;

      if (p <= 0.002) {
        nextOp = 0;
      } else if (!b.isFinale && p >= 0.998) {
        hydratePieceImage(piece);
        nextOp = 1;
        // Completely completed earlier section: hide cleanly so browser frees compositor tiles!
        secVis[i] = 0;
      } else {
        hydratePieceImage(piece);
        activeBridge = b;
        newTopIdx = i;
        secAnimating[i] = true;

        // Single Unbroken Curved Glide Directly From Fullscreen Into Target Slot (No Center Pivot/Pause!):
        // [0.00 -> flyEnd] Continuous smooth exponential scale down (carveStartScale -> 1.0)
        // [0.06 -> flyEnd] Continuous Quadratic Bezier arc directly into slot (piece.cx, piece.cy)
        // [0.24 -> 0.36]   Puzzle cover fades in (0 -> 1) while live <section> finishes fading to 0
        // [0.36 -> 0.45]   Outer opaque curtain dissolves revealing the 6-piece board while piece is mid-curve!
        // [flyEnd -> 1.00] Magnetic snap shimmer + board recedes cleanly; next module rises on top!
        var coverStart = 0.24;
        var coverEnd = 0.36;
        var curtainFadeStart = 0.36;
        var curtainFadeEnd = 0.45;
        var flyEnd = b.isFinale ? 0.78 : 0.76;

        var u = clamp01(p / flyEnd);
        var scaleE = smootherstep(Math.pow(u, 0.74));
        var continuousScale = carveStartScale * Math.pow(1.0 / carveStartScale, scaleE);
        var contentScale = Math.pow(0.46, scaleE);

        // Smooth curved Quadratic Bezier trajectory straight from fullscreen center -> target slot!
        var moveT = smootherstep(clamp01((p - 0.06) / (flyEnd - 0.06)));
        var invT = 1 - moveT;
        var arc = PIECE_ARCS[i] || { ax: 0, ay: -100, tilt: 2.6 };
        var dx = invT * (PZ_BW * 0.5 - piece.cx) + 2 * moveT * invT * arc.ax;
        var dy = invT * (PZ_BH * 0.5 - piece.cy) + 2 * moveT * invT * arc.ay;

        // Shared screen-space offset from board center (exact 0.00px lock across carveCanvas, puzzleCanvas & b.inner!)
        var shiftX = ((piece.cx + dx) - PZ_BW * 0.5) * boardScale;
        var shiftY = ((piece.cy + dy) - PZ_BH * 0.5) * boardScale;

        // Gentle aerodynamic bank tilt during curved flight (0 deg during initial readable text shrink!)
        var rotT = clamp01((p - 0.24) / (flyEnd - 0.24));
        var rot = Math.sin(rotT * Math.PI) * arc.tilt;

        var coverT = smootherstep((p - coverStart) / (coverEnd - coverStart));
        var curtainFadeOut = smootherstep((p - curtainFadeStart) / (curtainFadeEnd - curtainFadeStart));
        var visNow = 1 - coverT;

        secVis[i] = Math.min(secVis[i], visNow);
        if (visNow > 0.005) {
          secMatte[i] = smootherstep(p / 0.06);
          secScale[i] = contentScale;
          secShiftX[i] = shiftX;
          secShiftY[i] = shiftY;
          secRot[i] = rot;
          secScaling[i] = contentScale < 0.9995 || Math.abs(shiftX) > 0.2 || Math.abs(shiftY) > 0.2;
        }

        var cIn = smootherstep(p / 0.04);
        var cCurtain = (p > 0.002 ? 1 : 0) * (1 - curtainFadeOut);
        var cOutline = cIn * (1 - smootherstep((p - (curtainFadeEnd - 0.05)) / 0.07));
        if (cCurtain > 0.002 || cOutline > 0.002) {
          carveIdx = i;
          carveSc = continuousScale;
          carveShiftX = shiftX;
          carveShiftY = shiftY;
          carveRot = rot;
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

        var snapStart = flyEnd - 0.04;
        var snapDur = b.isFinale ? 0.15 : 0.13;
        var snapPulse = (p >= snapStart && p <= snapStart + snapDur)
          ? Math.sin(clamp01((p - snapStart) / snapDur) * Math.PI)
          : 0;
        var liftT = clamp01((p - 0.34) / (flyEnd - 0.34));

        nextOp = coverT;
        nextDx = dx;
        nextDy = dy;
        nextSc = continuousScale + snapPulse * 0.028;
        nextRot = rot;
        nextLift = (liftT > 0.01 && liftT < 0.98) ? Math.sin(liftT * Math.PI) : 0;
        nextGlow = snapPulse * 0.95;
        nextTarget = p > coverStart && p < flyEnd + 0.01;

        if (b.isFinale && p >= 0.80) {
          isFinaleActive = true;
          var celeGlow = Math.sin(clamp01((p - 0.80) / 0.18) * Math.PI) * 0.45;
          for (var c = 0; c < puzzlePieces.length - 1; c++) {
            if (Math.abs(puzzlePieces[c].snapGlow - celeGlow) > 0.002) {
              puzzlePieces[c].snapGlow = celeGlow;
              piecesChanged = true;
            }
          }
        }
      }

      if (
        Math.abs(piece.opacity - nextOp) > 0.001 ||
        Math.abs(piece.dx - nextDx) > 0.05 ||
        Math.abs(piece.dy - nextDy) > 0.05 ||
        Math.abs(piece.scale - nextSc) > 0.0004 ||
        Math.abs(piece.rot - nextRot) > 0.02 ||
        Math.abs(piece.lift - nextLift) > 0.005 ||
        Math.abs(piece.snapGlow - nextGlow) > 0.005 ||
        piece.isTarget !== nextTarget
      ) {
        piece.opacity = nextOp;
        piece.dx = nextDx;
        piece.dy = nextDy;
        piece.scale = nextSc;
        piece.rot = nextRot;
        piece.lift = nextLift;
        piece.snapGlow = nextGlow;
        piece.isTarget = nextTarget;
        piecesChanged = true;
      }
    }

    if (Math.abs(puzzleFocus - focus) > 0.001 || puzzleFinaleActive !== isFinaleActive || activeTopPieceIdx !== newTopIdx) {
      puzzleFocus = focus;
      activeTopPieceIdx = newTopIdx;
      if (puzzleFinaleActive !== isFinaleActive) {
        puzzleFinaleActive = isFinaleActive;
        puzzleLayer.classList.toggle("is-finale", isFinaleActive);
        if (!isFinaleActive && hoveredPieceIdx >= 0) {
          hoveredPieceIdx = -1;
          if (puzzleCanvas) puzzleCanvas.style.cursor = "";
        }
      }
      piecesChanged = true;
    }

    if (piecesChanged) {
      puzzleCanvasNeedsRedraw = true;
      drawPuzzleCanvas();
    }

    drawCarveCanvas(carveIdx, carveSc, carveShiftX, carveShiftY, carveRot, carveCurtainOp, carveOutlineOp, lastBgMidStr);

    // Update floating bottom HUD directly on compositor (zero CSS var updates!)
    if (puzzleHud) {
      var hudVis = hudOp > 0.002;
      if (lastHudVisible !== hudVis) {
        puzzleHud.classList.toggle("is-visible", hudVis);
        lastHudVisible = hudVis;
      }
      var hudStr = hudOp.toFixed(3);
      if (lastHudOpStr !== hudStr) {
        puzzleHud.style.opacity = hudStr;
        var ty = (1 - hudOp) * 18;
        puzzleHud.style.transform = "translate3d(-50%, " + ty.toFixed(1) + "px, 0)";
        lastHudOpStr = hudStr;
      }
      if (lastHudFinale !== isFinaleActive) {
        puzzleHud.classList.toggle("is-finale", isFinaleActive);
        lastHudFinale = isFinaleActive;
      }
      if (puzzleHudCount && puzzleHudText && activeBridge) {
        var meta = PUZZLE_META[activeBridge.idx];
        var nextCount = isFinaleActive ? "6 / 6" : ((activeBridge.idx + 1) + " / 6");
        var nextText = isFinaleActive ? uiText.puzzleFinaleHudText : meta.label;
        if (lastHudCount !== nextCount) {
          puzzleHudCount.textContent = nextCount;
          lastHudCount = nextCount;
        }
        if (lastHudText !== nextText) {
          puzzleHudText.textContent = nextText;
          lastHudText = nextText;
        }
      }
    }

    // Direct property updates on sections (zero CSS variable cascade across child cards!)
    for (var s = 0; s < bridgeItems.length; s++) {
      var bi = bridgeItems[s];
      if (!bi.sec) continue;
      var v = secVis[s];
      var vStr = v.toFixed(3);
      var m = secMatte[s];
      var bgStr = m > 0.002 ? ("rgba(" + bi.bgRgb + ", " + m.toFixed(3) + ")") : "transparent";
      var isHidden = v < 0.14;
      var isInvisible = v <= 0.002;
      var isAnim = secAnimating[s];

      if (bi._lastVis !== vStr) {
        bi.sec.style.opacity = vStr;
        bi._lastVis = vStr;
      }
      if (bi._lastInvisible !== isInvisible) {
        bi.sec.style.visibility = isInvisible ? "hidden" : "visible";
        bi._lastInvisible = isInvisible;
      }
      if (bi._lastBg !== bgStr) {
        bi.sec.style.backgroundColor = bgStr;
        bi._lastBg = bgStr;
      }
      if (bi._lastHidden !== isHidden) {
        bi.sec.classList.toggle("is-puzzle-hidden", isHidden);
        bi._lastHidden = isHidden;
      }
      if (bi._lastAnimating !== isAnim) {
        bi.sec.classList.toggle("is-puzzle-animating", isAnim);
        bi._lastAnimating = isAnim;
      }
      applySectionTransform(bi, secScale[s], secShiftX[s], secShiftY[s], secRot[s], secScaling[s]);
    }
  }

  /* ------------------------------------------------------------------------
     1. Scroll-Dock Engine: Direct Compositor Transforms (Zero CSS Vars!)
     ------------------------------------------------------------------------ */
  var dockItems = dockSectionEls.map(function (sec) {
    return {
      sec: sec,
      track: sec.querySelector(".module-left-track"),
      leftEl: sec.querySelector(".module-left"),
      slot: sec.querySelector(".dock-slot"),
      actorEl: sec.querySelector(".dock-actor"),
      headlineEl: sec.querySelector(".dock-stage-headline"),
      rightEl: sec.querySelector(".module-right"),
      artCardEl: sec.querySelector(".left-art-card"),
      charBgEl: sec.querySelector(".left-card-bg"),
      skipBtn: sec.querySelector("[data-dock-skip]"),
      counters: Array.prototype.slice.call(sec.querySelectorAll("[data-count]")),
      startScrollY: 0,
      runwayPx: 420,
      fullDx: 0,
      fullDy: 0,
      dockScale: 0.43,
      actorHalfW: 240,
      actorHalfH: 321.6,
      headlineTx: "0px",
      _lastP: -1,
      _isStageActive: false,
      _isDocked: false,
      _isDockAnim: false,
      _headlineHidden: true
    };
  });

  function rebuildDockMetrics() {
    var vw = cachedVW;
    var vh = cachedVH;
    var isMobile = vw <= 680;
    var isTablet = vw > 680 && vw <= 980;
    var stickyTop = isMobile ? 66 : 84;
    var runwayPx = Math.max(220, vh * (isMobile ? 0.42 : 0.50));

    var actorFullW, targetCx, targetCy;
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
    var actorFullH = actorFullW * (938 / 700);
    var sy = window.scrollY;

    for (var i = 0; i < dockItems.length; i++) {
      var item = dockItems[i];
      if (!item.track || !item.leftEl || !item.slot) continue;

      var trackRect = item.track.getBoundingClientRect();
      var leftRect = item.leftEl.getBoundingClientRect();
      var slotRect = item.slot.getBoundingClientRect();

      var trackTopDocY = trackRect.top + sy;
      item.startScrollY = Math.max(0, trackTopDocY - stickyTop);
      item.runwayPx = runwayPx;

      var localSlotCx = (slotRect.left - leftRect.left) + slotRect.width * 0.5;
      var localSlotCy = (slotRect.top - leftRect.top) + slotRect.height * 0.5;
      var dockedViewportCx = leftRect.left + localSlotCx;
      var dockedViewportCy = stickyTop + localSlotCy;

      item.fullDx = targetCx - dockedViewportCx;
      item.fullDy = targetCy - dockedViewportCy;
      item.dockScale = slotRect.width > 0 ? (slotRect.width / actorFullW) : 0.43;
      item.actorHalfW = actorFullW * 0.5;
      item.actorHalfH = actorFullH * 0.5;
      item.headlineTx = isMobile ? "-50%" : "0px";

      if (item.actorEl) {
        item.actorEl.style.width = actorFullW.toFixed(1) + "px";
      }
      if (item.headlineEl) {
        var hlLeft = (isMobile ? (vw * 0.50) : (vw * 0.56)) - leftRect.left;
        item.headlineEl.style.left = hlLeft.toFixed(1) + "px";
      }

      item._lastP = -1;
      var raw = reducedMotion ? 1 : clamp01((sy - item.startScrollY) / item.runwayPx);
      applyDockFrame(item, raw);
    }
  }

  function applyDockFrame(item, p) {
    var clamped = clamp01(p);
    if (Math.abs(clamped - item._lastP) < 0.0002) return;
    item._lastP = clamped;

    var e = smootherstep(clamped);
    var tx = -item.actorHalfW + (1 - e) * item.fullDx;
    var ty = -item.actorHalfH + (1 - e) * item.fullDy;
    var sc = 1 + e * (item.dockScale - 1);

    var stageOp = clamp01(1 - clamped / 0.46);
    var stageY = -(1 - stageOp) * 24;
    var chromeOp = clamp01((clamped - 0.62) / 0.38);
    var rightOp = clamp01((clamped - 0.22) / 0.56);
    var rightY = (1 - rightOp) * 26;

    if (item.actorEl) {
      item.actorEl.style.transform = "translate3d(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px,0) scale(" + sc.toFixed(4) + ")";
    }

    if (item.headlineEl) {
      var hlHidden = stageOp <= 0.002;
      if (item._headlineHidden !== hlHidden) {
        item.headlineEl.style.visibility = hlHidden ? "hidden" : "visible";
        item._headlineHidden = hlHidden;
      }
      if (!hlHidden) {
        item.headlineEl.style.opacity = stageOp.toFixed(3);
        item.headlineEl.style.transform = "translate3d(" + item.headlineTx + ", calc(-50% + " + stageY.toFixed(1) + "px), 0)";
      } else {
        item.headlineEl.style.opacity = "0";
      }
    }

    if (item.rightEl) {
      item.rightEl.style.opacity = rightOp.toFixed(3);
      item.rightEl.style.transform = rightY > 0.05 ? ("translate3d(0," + rightY.toFixed(1) + "px,0)") : "none";
    }

    if (item.charBgEl) {
      item.charBgEl.style.opacity = chromeOp.toFixed(3);
    }

    if (item.artCardEl) {
      item.artCardEl.style.opacity = chromeOp.toFixed(3);
      var artY = (1 - chromeOp) * 18;
      item.artCardEl.style.transform = artY > 0.05 ? ("translate3d(0," + artY.toFixed(1) + "px,0)") : "none";
    }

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
     2. Micro 2x48 GPU-Upscaled Mineral Background Engine (0.002ms/frame!)
     ------------------------------------------------------------------------ */
  var colorStops = [];

  function rebuildColorAnchors() {
    var vh = cachedVH;
    colorStops = [];
    for (var i = 0; i < sections.length; i++) {
      var sec = sections[i];
      var rgb = (sec.getAttribute("data-bg") || "248,236,220").split(",").map(Number);
      var wrap = stageWrapEls[i] || sec;
      var top = wrap.offsetTop;
      var h = wrap.offsetHeight;
      var enterY = top + Math.min(h * 0.12, vh * 0.24);
      var exitY = top + Math.max(h * 0.22, h - vh * 0.36);
      colorStops.push({ y: enterY, rgb: rgb });
      if (exitY > enterY + 40) {
        colorStops.push({ y: exitY, rgb: rgb });
      }
    }
  }

  var initialRgb = [248, 236, 220];
  var curTop = initialRgb.slice();
  var curMid = initialRgb.slice();
  var curBot = initialRgb.slice();
  var tgtTop = initialRgb.slice();
  var tgtMid = initialRgb.slice();
  var tgtBot = initialRgb.slice();

  var lastBgTopStr = "";
  var lastBgMidStr = "";
  var lastBgBotStr = "";
  var lastThemeHex = "";
  var lastProgressStr = "";
  var lastTopbarScrolled = false;

  function sampleColorAtDocY(docY) {
    if (!colorStops.length) return [248, 236, 220];
    if (docY <= colorStops[0].y) return colorStops[0].rgb;
    var last = colorStops.length - 1;
    if (docY >= colorStops[last].y) return colorStops[last].rgb;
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
    return colorStops[last].rgb;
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

  function paintAmbientBgCanvas(topStr, midStr, botStr) {
    if (!ambientBgCtx || !ambientBgCanvas) return;
    var w = ambientBgCanvas.width;
    var h = ambientBgCanvas.height;
    var grad = ambientBgCtx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgb(" + topStr + ")");
    grad.addColorStop(0.5, "rgb(" + midStr + ")");
    grad.addColorStop(1, "rgb(" + botStr + ")");
    ambientBgCtx.fillStyle = grad;
    ambientBgCtx.fillRect(0, 0, w, h);
  }

  function applyAmbientColors() {
    var topStr = formatRgbTriplet(curTop);
    var midStr = formatRgbTriplet(curMid);
    var botStr = formatRgbTriplet(curBot);

    if (topStr !== lastBgTopStr || midStr !== lastBgMidStr || botStr !== lastBgBotStr) {
      paintAmbientBgCanvas(topStr, midStr, botStr);
      if (topStr !== lastBgTopStr) {
        if (topbar) topbar.style.backgroundColor = "rgba(" + topStr + ", 0.94)";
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
        if (mobileDrawer) mobileDrawer.style.backgroundColor = "rgba(" + midStr + ", 0.98)";
        lastBgMidStr = midStr;
      }
      lastBgBotStr = botStr;
      return true;
    }
    return false;
  }

  /* ------------------------------------------------------------------------
     3. Single-Pass Coalesced rAF Frame Loop (Zero Scroll-Event Reflows!)
     ------------------------------------------------------------------------ */
  var rafId = null;
  var scrollDirty = false;
  var lastFrameTime = 0;
  var scrollIdleTimer = null;
  var isScrollActiveClass = false;

  function frameTick(now) {
    rafId = null;
    var dt = lastFrameTime ? Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000)) : 0.016;
    lastFrameTime = now;

    var sy = window.scrollY;
    var needPuzzleRender = false;

    if (scrollDirty) {
      scrollDirty = false;

      // 1. Instant 1:1 progress bar
      if (progressBar) {
        var prog = clamp01(sy / cachedMaxScroll);
        var progStr = "scaleX(" + prog.toFixed(4) + ")";
        if (lastProgressStr !== progStr) {
          progressBar.style.transform = progStr;
          lastProgressStr = progStr;
        }
      }

      // 2. Topbar compact scroll state
      if (topbar) {
        var scrolled = sy > 20;
        if (lastTopbarScrolled !== scrolled) {
          topbar.classList.toggle("is-scrolled", scrolled);
          lastTopbarScrolled = scrolled;
        }
      }

      // 3. Zero-reflow Scroll-Spy
      updateScrollSpy(sy);

      // 4. Sample target ambient colors
      tgtTop = sampleColorAtDocY(sy + cachedVH * 0.15);
      tgtMid = sampleColorAtDocY(sy + cachedVH * 0.50);
      tgtBot = sampleColorAtDocY(sy + cachedVH * 0.85);

      // 5. Crisp 1:1 direct Scroll-Dock (zero rubber-band muddiness!)
      for (var d = 0; d < dockItems.length; d++) {
        var item = dockItems[d];
        var dp = reducedMotion ? 1 : clamp01((sy - item.startScrollY) / item.runwayPx);
        applyDockFrame(item, dp);
      }

      // 6. Crisp 1:1 direct Puzzle choreography (100% locked to native position:sticky!)
      for (var j = 0; j < bridgeItems.length; j++) {
        var b = bridgeItems[j];
        var nextP = reducedMotion ? 1 : clamp01((sy - b.startY) / Math.max(1, b.endY - b.startY));
        if (Math.abs(nextP - b.curP) > 0.0001) {
          b.curP = nextP;
          needPuzzleRender = true;
        }
      }
    }

    // Framerate-independent watercolor background glide (works identically at 60/120/144/240Hz!)
    var colorAlpha = reducedMotion ? 1 : (1 - Math.exp(-16 * dt));
    var colorDiff = 0;
    for (var c = 0; c < 3; c++) {
      var dTop = tgtTop[c] - curTop[c];
      var dMid = tgtMid[c] - curMid[c];
      var dBot = tgtBot[c] - curBot[c];
      if (Math.abs(dTop) < 0.35) { curTop[c] = tgtTop[c]; } else { curTop[c] += dTop * colorAlpha; colorDiff += Math.abs(dTop); }
      if (Math.abs(dMid) < 0.35) { curMid[c] = tgtMid[c]; } else { curMid[c] += dMid * colorAlpha; colorDiff += Math.abs(dMid); }
      if (Math.abs(dBot) < 0.35) { curBot[c] = tgtBot[c]; } else { curBot[c] += dBot * colorAlpha; colorDiff += Math.abs(dBot); }
    }

    var colorChanged = applyAmbientColors();
    if (needPuzzleRender || (colorChanged && carveVisible)) {
      renderPuzzleState(false);
    }

    if (scrollDirty || colorDiff > 0.35) {
      rafId = window.requestAnimationFrame(frameTick);
    } else {
      lastFrameTime = 0;
    }
  }

  function requestFrameUpdate() {
    scrollDirty = true;
    if (!rafId) {
      rafId = window.requestAnimationFrame(frameTick);
    }
  }

  function onScroll() {
    if (!isScrollActiveClass) {
      document.body.classList.add("is-scrolling");
      isScrollActiveClass = true;
    }
    window.clearTimeout(scrollIdleTimer);
    scrollIdleTimer = window.setTimeout(function () {
      document.body.classList.remove("is-scrolling");
      isScrollActiveClass = false;
    }, 140);
    requestFrameUpdate();
  }

  /* ------------------------------------------------------------------------
     4. Sliding Topbar Indicator & Zero-Reflow Scroll-Spy
     ------------------------------------------------------------------------ */
  var activeSectionId = "home";

  function positionNavIndicator(link) {
    if (!navIndicator || !link) return;
    if (cachedVW <= 980) {
      navIndicator.style.opacity = "0";
      return;
    }
    navIndicator.style.opacity = "1";
    navIndicator.style.width = link.offsetWidth + "px";
    navIndicator.style.transform = "translateX(" + link.offsetLeft + "px)";
  }

  function setActiveSection(id) {
    if (!id || id === activeSectionId) return;
    activeSectionId = id;
    var activeLink = null;
    for (var i = 0; i < navLinks.length; i++) {
      var link = navLinks[i];
      var match = link.getAttribute("data-nav") === id;
      link.classList.toggle("is-active", match);
      if (match) activeLink = link;
    }
    for (var j = 0; j < railDots.length; j++) {
      var dot = railDots[j];
      dot.classList.toggle("is-active", dot.getAttribute("data-rail") === id);
    }
    if (activeLink) positionNavIndicator(activeLink);
  }

  function updateScrollSpy(sy) {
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
     5. Reveal Choreography & Metric Counter
     ------------------------------------------------------------------------ */
  function animateCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target) || reducedMotion) {
      el.textContent = target;
      return;
    }
    var duration = 850;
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
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ------------------------------------------------------------------------
     6. Character Animations (IntersectionObserver + Tab-Visibility Gated)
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
    for (var i = 0; i < measureFrames.length; i++) {
      measureFrames[i].classList.toggle("is-current", i === frameIdx);
    }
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
    if (reducedMotion || measureTimer || !measureFrames.length || document.hidden) return;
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
    charStages.forEach(function (st) { charObserver.observe(st); });
  } else if (!reducedMotion) {
    charStages.forEach(function (st) { st.classList.add("is-playing"); });
    startMeasureLoop();
  }

  /* ------------------------------------------------------------------------
     7. Project Category Filtering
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

      var visibleCount = 0;
      projectCards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        var show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visibleCount++;
      });

      if (projectGrid) {
        projectGrid.classList.toggle("is-filtered", filter !== "all");
        projectGrid.classList.toggle("is-filtered-pair", filter !== "all" && visibleCount === 2);
      }

      rebuildAllMetrics();
      requestFrameUpdate();
    });
  });

  /* ------------------------------------------------------------------------
     8. Project Detail Modal & High-Res Lightbox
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
        modalMediaHeading.textContent = p.mediaTitle || uiText.modalMediaDefaultHeading;
      }
      if (p.media && p.media.length) {
        p.media.forEach(function (item) {
          var card = document.createElement("div");
          card.className = "modal-media-card";
          card.setAttribute("tabindex", "0");
          card.setAttribute("role", "button");
          card.setAttribute("aria-label", uiText.modalMediaAriaPrefix + (item.caption || item.alt || p.title));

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
        modalLiveLink.textContent = p.liveLabel || uiText.modalLiveDefaultLabel;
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
      if (e.target && e.target.closest && e.target.closest("[data-external-link]")) return;
      openProjectModal(id);
    });
    card.addEventListener("keydown", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-external-link]")) return;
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
        showToast(uiText.toastCopied + text);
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
      showToast(uiText.toastCopied + text);
    } catch (err) {
      showToast(uiText.toastCopyFallback + text);
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     9b. Trilingual Switcher Engine (zh-Hans / zh-Hant HK / English)
     ------------------------------------------------------------------------ */
  var I18N = window.CV_I18N || null;
  var langBtns = Array.prototype.slice.call(document.querySelectorAll("[data-lang-btn]"));
  var currentLang = "zh-Hans";
  var tcFontLoaded = false;

  function ensureTraditionalFont() {
    if (tcFontLoaded || !document.head || typeof document.createElement !== "function") return;
    tcFontLoaded = true;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;600;700&display=swap";
    link.onload = function () {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { runResizeImmediate(true); });
      } else {
        runResizeImmediate(true);
      }
    };
    document.head.appendChild(link);
  }

  function detectInitialLang() {
    if (!I18N) return "zh-Hans";
    try {
      if (window.location && window.location.search) {
        var m = window.location.search.match(/[?&]lang=([^&#]+)/i);
        if (m && m[1]) {
          return I18N.normalize(decodeURIComponent(m[1]));
        }
      }
    } catch (_) {}
    try {
      if (window.localStorage) {
        var saved = window.localStorage.getItem("cv_lang");
        if (saved) return I18N.normalize(saved);
      }
    } catch (_) {}
    return I18N.defaultLang || "zh-Hans";
  }

  function applyLanguage(rawCode, opts) {
    if (!I18N || !I18N.langs) return;
    var options = opts || {};
    var code = I18N.normalize(rawCode);
    var pack = I18N.langs[code] || I18N.langs["zh-Hans"];
    if (!pack) return;
    currentLang = code;

    if (code === "zh-Hant") {
      ensureTraditionalFont();
    }

    if (document.documentElement) {
      if (typeof document.documentElement.setAttribute === "function") {
        document.documentElement.setAttribute("lang", pack.htmlLang || code);
        document.documentElement.setAttribute("data-lang", code);
      }
    }

    if (pack.meta) {
      if (pack.meta.title) document.title = pack.meta.title;
      var descMeta = document.querySelector('meta[name="description"]');
      if (descMeta && pack.meta.description) descMeta.setAttribute("content", pack.meta.description);
      var ogTitleMeta = document.querySelector('meta[property="og:title"]');
      if (ogTitleMeta && pack.meta.ogTitle) ogTitleMeta.setAttribute("content", pack.meta.ogTitle);
      var ogDescMeta = document.querySelector('meta[property="og:description"]');
      if (ogDescMeta && pack.meta.ogDescription) ogDescMeta.setAttribute("content", pack.meta.ogDescription);
    }

    if (pack.ui) {
      uiText = {
        toastCopied: pack.ui.toastCopied || uiText.toastCopied,
        toastCopyFallback: pack.ui.toastCopyFallback || uiText.toastCopyFallback,
        modalMediaDefaultHeading: pack.ui.modalMediaDefaultHeading || uiText.modalMediaDefaultHeading,
        modalMediaAriaPrefix: pack.ui.modalMediaAriaPrefix || uiText.modalMediaAriaPrefix,
        modalLiveDefaultLabel: pack.ui.modalLiveDefaultLabel || uiText.modalLiveDefaultLabel,
        puzzleFinaleHudText: pack.ui.puzzleFinaleHudText || uiText.puzzleFinaleHudText
      };
    }

    if (pack.fonts) {
      if (pack.fonts.serif) FONT_SERIF = pack.fonts.serif;
      if (pack.fonts.sans) FONT_SANS = pack.fonts.sans;
    }

    PROJECTS = (pack.projects && pack.projects.length) ? pack.projects : DEFAULT_PROJECTS;

    if (pack.puzzle && pack.puzzle.length === PUZZLE_META.length) {
      for (var pIdx = 0; pIdx < PUZZLE_META.length; pIdx++) {
        var pm = pack.puzzle[pIdx];
        if (!pm) continue;
        if (pm.eyebrow) PUZZLE_META[pIdx].eyebrow = pm.eyebrow;
        if (pm.label) PUZZLE_META[pIdx].label = pm.label;
        if (pm.sub) PUZZLE_META[pIdx].sub = pm.sub;
        if (pm.badge) PUZZLE_META[pIdx].badge = pm.badge;
      }
    }

    if (pack.text) {
      Array.prototype.slice.call(document.querySelectorAll("[data-i18n]")).forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (key && Object.prototype.hasOwnProperty.call(pack.text, key)) {
          el.textContent = pack.text[key];
        }
      });
    }

    if (pack.html) {
      Array.prototype.slice.call(document.querySelectorAll("[data-i18n-html]")).forEach(function (el) {
        var key = el.getAttribute("data-i18n-html");
        if (key && Object.prototype.hasOwnProperty.call(pack.html, key)) {
          el.innerHTML = pack.html[key];
        }
      });
    }

    if (pack.aria) {
      Array.prototype.slice.call(document.querySelectorAll("[data-i18n-aria]")).forEach(function (el) {
        var key = el.getAttribute("data-i18n-aria");
        if (key && Object.prototype.hasOwnProperty.call(pack.aria, key)) {
          el.setAttribute("aria-label", pack.aria[key]);
        }
      });
    }

    if (pack.title) {
      Array.prototype.slice.call(document.querySelectorAll("[data-i18n-title]")).forEach(function (el) {
        var key = el.getAttribute("data-i18n-title");
        if (key && Object.prototype.hasOwnProperty.call(pack.title, key)) {
          el.setAttribute("title", pack.title[key]);
        }
      });
    }

    if (pack.alt) {
      Array.prototype.slice.call(document.querySelectorAll("[data-i18n-alt]")).forEach(function (el) {
        var key = el.getAttribute("data-i18n-alt");
        if (key && Object.prototype.hasOwnProperty.call(pack.alt, key)) {
          el.setAttribute("alt", pack.alt[key]);
        }
      });
    }

    if (pack.caption) {
      Array.prototype.slice.call(document.querySelectorAll("[data-i18n-caption]")).forEach(function (el) {
        var key = el.getAttribute("data-i18n-caption");
        if (key && Object.prototype.hasOwnProperty.call(pack.caption, key)) {
          el.setAttribute("data-lightbox-caption", pack.caption[key]);
        }
      });
    }

    if (pack.href) {
      Array.prototype.slice.call(document.querySelectorAll("[data-i18n-href]")).forEach(function (el) {
        var key = el.getAttribute("data-i18n-href");
        if (key && Object.prototype.hasOwnProperty.call(pack.href, key)) {
          el.setAttribute("href", pack.href[key]);
        }
      });
    }

    langBtns.forEach(function (btn) {
      var match = btn.getAttribute("data-lang-btn") === code;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    });

    lastHudText = "";

    if (projectModal && projectModal.classList.contains("is-open")) {
      renderProjectModal(activeProjectIndex);
    }

    if (options.persist !== false) {
      try {
        if (window.localStorage) window.localStorage.setItem("cv_lang", code);
      } catch (_) {}
    }

    if (options.syncLayout !== false) {
      runResizeImmediate(true);
    }
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var nextLang = btn.getAttribute("data-lang-btn");
      if (!nextLang || nextLang === currentLang) return;
      applyLanguage(nextLang, { persist: true, syncLayout: true });
    });
  });

  window.setPortfolioLang = function (code) {
    applyLanguage(code, { persist: true, syncLayout: true });
  };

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
     10. Event Wiring, Metrics Sync & Idle Asset Hydration
     ------------------------------------------------------------------------ */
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

  function rebuildAllMetrics(forceSprites) {
    document.body.classList.add("is-measuring");
    resizeCanvasesAndMetrics(forceSprites);
    rebuildDockMetrics();
    rebuildColorAnchors();
    cachedSectionTops = sections.map(function (sec, idx) {
      var wrap = stageWrapEls[idx] || sec;
      return wrap.offsetTop;
    });
    document.body.classList.remove("is-measuring");
    cachedScrollH = document.documentElement.scrollHeight || 1;
    cachedMaxScroll = Math.max(1, cachedScrollH - cachedVH);

    // Sync initial state immediately for current scrollY (including scroll restoration on reload!)
    var sy = window.scrollY;
    var topC = sampleColorAtDocY(sy + cachedVH * 0.15);
    var midC = sampleColorAtDocY(sy + cachedVH * 0.50);
    var botC = sampleColorAtDocY(sy + cachedVH * 0.85);
    curTop = topC.slice(); tgtTop = topC.slice();
    curMid = midC.slice(); tgtMid = midC.slice();
    curBot = botC.slice(); tgtBot = botC.slice();
    lastBgTopStr = ""; lastBgMidStr = ""; lastBgBotStr = "";
    applyAmbientColors();

    for (var j = 0; j < bridgeItems.length; j++) {
      var b = bridgeItems[j];
      b.curP = reducedMotion ? 1 : clamp01((sy - b.startY) / Math.max(1, b.endY - b.startY));
    }
    renderPuzzleState(true);
    updateScrollSpy(sy);
  }

  function runResizeImmediate(forceSprites) {
    rebuildAllMetrics(forceSprites === true);
    requestFrameUpdate();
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
  window.addEventListener("load", function () { runResizeImmediate(false); });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopMeasureLoop();
    } else if (measureStage && measureStage.classList.contains("is-playing")) {
      startMeasureLoop();
    }
  });

  // Re-render HiDPI puzzle piece typography & re-measure layout once web fonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { runResizeImmediate(true); });
  }

  // Apply saved or URL-specified language before initial layout & HiDPI puzzle sprite build
  var initialLang = detectInitialLang();
  if (I18N && initialLang !== "zh-Hans") {
    applyLanguage(initialLang, { persist: false, syncLayout: false });
  } else {
    langBtns.forEach(function (btn) {
      var match = btn.getAttribute("data-lang-btn") === "zh-Hans";
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    });
  }

  rebuildAllMetrics();
  requestFrameUpdate();

  // Quietly hydrate puzzle plate thumbnails right after Hero paints
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(hydrateAllPuzzleImages, { timeout: 900 });
  } else {
    window.setTimeout(hydrateAllPuzzleImages, 350);
  }

  var initialLink = document.querySelector(".main-nav a.is-active");
  if (initialLink) {
    window.requestAnimationFrame(function () {
      positionNavIndicator(initialLink);
    });
  }
}());
