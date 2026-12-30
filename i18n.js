/* ==========================================================================
   周健豪 — 个人简历 / 综合作品集三语词库（简体中文 / 香港繁體中文 / English）
   ========================================================================== */
(function (global) {
  "use strict";

  var EMAIL = "jianhaozhou930@gmail.com";

  function mailtoHref(subject) {
    return "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject);
  }

  var LANGS = {
    /* ======================================================================
       1. SIMPLIFIED CHINESE (zh-Hans) — Default
       ====================================================================== */
    "zh-Hans": {
      htmlLang: "zh-Hans",
      meta: {
        title: "周健豪 — 室内设计师 | Portfolio CV",
        description: "周健豪 — 室内设计师个人简历与空间设计实践。专注饮品店与商业空间全案设计，46个饮品店项目全部落地，香港岭南大学 ATB 硕士在读。",
        ogTitle: "周健豪 — 室内设计师 | 个人简历",
        ogDescription: "从需求沟通到空间落地，46个商业饮品店落地经验、多项国家级/国际空间与 BIM 设计大奖。"
      },
      fonts: {
        serif: '"Noto Serif SC", "Cormorant Garamond", "Songti SC", "STSong", Georgia, serif',
        sans: '"Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", system-ui, sans-serif'
      },
      ui: {
        toastCopied: "已复制邮箱：",
        toastCopyFallback: "请手动复制邮箱：",
        modalMediaDefaultHeading: "荣誉证书与成果附件",
        modalMediaAriaPrefix: "点击放大查看：",
        modalLiveDefaultLabel: "在线体验项目 ↗",
        puzzleFinaleHudText: "周健豪 · 个人简历总览"
      },
      puzzle: [
        {
          eyebrow: "00 / OVERVIEW",
          label: "概览与亮点",
          sub: "从构想到落地 · 商业空间全案",
          badge: "46 店 100% 落地"
        },
        {
          eyebrow: "01 / EDUCATION",
          label: "教育背景与荣誉",
          sub: "广州软件学院 · 香港岭南大学",
          badge: "港校 ATB · 优秀毕设"
        },
        {
          eyebrow: "02 / PROJECTS",
          label: "代表项目经历",
          sub: "空间展陈 · BIM · 真实落地",
          badge: "6 项代表作品"
        },
        {
          eyebrow: "03 / SKILLS",
          label: "核心技能与资质",
          sub: "CAD / SU / D5 / Revit 全栈链",
          badge: "BIM 一级认证"
        },
        {
          eyebrow: "04 / EXPERIENCE",
          label: "工作经历实战",
          sub: "广州合纵 · 商业饮品门店全案",
          badge: "需求到渲染闭环"
        },
        {
          eyebrow: "05 / CONTACT",
          label: "联系与面试邀约",
          sub: "期待共筑下一座理想落地空间",
          badge: "jianhaozhou930@gmail.com"
        }
      ],
      text: {
        "hud.initial": "概览与亮点",
        "hud.finaleTip": "点击任意拼图模块即可快速跳转回看",
        "hud.backTop": "返回顶部 ↑",

        "topbar.brandName": "周健豪",
        "topbar.brandRole": "INTERIOR DESIGNER",
        "nav.home": "概览",
        "nav.education": "教育荣誉",
        "nav.projects": "代表项目",
        "nav.skills": "核心技能",
        "nav.experience": "工作经历",
        "nav.contact": "联系邀约",
        "topbar.copyEmail": "复制邮箱",
        "topbar.exportPdf": "导出 PDF",

        "mobile.langLabel": "界面语言",
        "mobile.home": "概览与核心亮点",
        "mobile.education": "教育背景与荣誉",
        "mobile.projects": "代表项目精选",
        "mobile.skills": "核心技能与资质",
        "mobile.experience": "工作经历（46店落地）",
        "mobile.contact": "联系与面试邀约",
        "mobile.copyEmail": "复制邮箱：jianhaozhou930@gmail.com",
        "mobile.exportPdf": "导出 / 打印 A4 简历",

        "rail.home": "概览亮点",
        "rail.education": "教育荣誉",
        "rail.projects": "代表项目",
        "rail.skills": "核心技能",
        "rail.experience": "工作经历",
        "rail.contact": "联系邀约",

        "home.stageEyebrow": "00 / INTERIOR DESIGNER · 周健豪",
        "home.stageMotto": "从构想到落地",
        "home.stageDesc": "每一次空间营造，都始于现场一毫米一毫米的精准测量",
        "home.stageSkip": "继续下滑 · 展开个人概览",
        "home.statusBadge": "求职目标：室内设计师 / 商业空间设计",
        "home.metaEdu": "香港岭南大学硕士在读",
        "home.metaLang": "粤 / 普 / 英三语",
        "home.ctaInvite": "发送面试邀约",
        "home.ctaProjects": "直达代表项目",
        "home.ctaCopy": "复制",
        "home.kpi1Tag": "商业实战 · DELIVERY",
        "home.kpi1Unit": "个落地项目",
        "home.kpi2Tag": "竞赛斩获 · AWARDS",
        "home.kpi2Unit": "项大奖",
        "home.kpi3Tag": "学术背景 · ACADEMIC",
        "home.kpi3Num": "港校硕士在读",
        "home.kpi4Tag": "软件与资质 · STACK",
        "home.kpi4Num": "BIM 一级认证",

        "edu.stageEyebrow": "01 / EDUCATION & HONORS",
        "edu.stageMotto": "持续学习与成长",
        "edu.stageSkip": "继续下滑 · 查看教育与荣誉",
        "edu.chapterChip": "01 / EDUCATION & HONORS",
        "edu.title": "教育背景与荣誉",
        "edu.masterBadge": "硕士在读 · 跨学科商业与设计",
        "edu.masterMajor": "Arts and Technology for Business（ATB）",
        "edu.masterTag1": "艺术科技与商业跨学科",
        "edu.masterTag2": "全英商业与空间视野",
        "edu.bachelorBadge": "本科 · 学士 · 获优秀毕业设计",
        "edu.bachelorSchool": "广州软件学院",
        "edu.bachelorMajor": "环境设计（室内方向）",
        "edu.bachelorDesc": "科班系统修习室内空间规划、施工制图、三维表现与 BIM 信息模型技术，专业成绩优异。",
        "edu.honorsTitle": "核心荣誉表彰",
        "edu.honor1Title": "优秀毕业设计",
        "edu.honor1Desc": "本科毕业设计最高成果荣誉",
        "edu.honor2Title": "学生奖学金二等奖",
        "edu.honor2Desc": "2024 — 2025 学年综合表彰",
        "edu.honor3Title": "系部优秀学生骨干",
        "edu.honor3Desc": "2023 — 2024 学年组织领导力表彰",
        "edu.campusTitle": "校园职责与技术工作室",
        "edu.campus1Title": "班长（大二-大四）",
        "edu.campus1Desc": "统筹全班日常管理、跨部门师生协调与集体活动落地，锤炼出扎实的跨方沟通与项目推进力。",
        "edu.campus2Title": "广软 BIM 工作室核心成员",
        "edu.campus2Desc": "深耕 Revit 建筑信息模型协同技术与装配式建模实战，多次代表团队斩获全国及专项 BIM 竞赛奖项。",
        "edu.campus3Title": "班级生活委员",
        "edu.campus3Desc": "负责班级日常事务服务、生活后勤统筹与班级活动物资协调，认真细致履行大一班委职责。",
        "edu.campus4Title": "学生自我管理服务工作站",
        "edu.campus4Desc": "参与校园学生服务与自治管理工作，协助组织校内日常服务与跨院系同学联络协作。",

        "proj.stageEyebrow": "02 / SELECTED PROJECTS",
        "proj.stageMotto": "让空间讲述故事",
        "proj.stageSkip": "继续下滑 · 浏览代表项目",
        "proj.chapterChip": "02 / SELECTED PROJECTS",
        "proj.title": "代表项目经历",
        "proj.filterAll": "全部精选",
        "proj.filterSpatial": "空间与展陈获奖",
        "proj.filterBim": "BIM 建模获奖",
        "proj.filterBuilt": "真实项目落地",
        "proj.p1Badge": "省赛二等奖",
        "proj.p1Title": "第十三届 NCDA 全国高校数字艺术设计大赛",
        "proj.p1Tags": "文化展陈 · 互动空间",
        "proj.p2Badge": "★ 国际银奖",
        "proj.p2Title": "第四届 ICAD 国际当代青年美术设计大赛",
        "proj.p2Tags": "商业街更新 · 公共空间",
        "proj.p3Badge": "全国二等奖",
        "proj.p3Title": "第七届“建模大师杯”全国 BIM 建模大赛",
        "proj.p3Tags": "多专业 BIM · 装配式",
        "proj.p4Badge": "★ 一等奖",
        "proj.p4Title": "小别墅 BIM 建模大赛",
        "proj.p4Tags": "Revit 建模 · 节点深化",
        "proj.p5Badge": "真实落地",
        "proj.p5Title": "家具厂展厅与办公区改造设计",
        "proj.p5Tags": "商业展厅 · 建模渲染",
        "proj.p6Badge": "真实落地",
        "proj.p6Title": "校园教学楼架空层广场改造",
        "proj.p6Tags": "存量改造 · 现状还原",
        "proj.moreDetail": "详情 ↗",
        "proj.moreRender": "效果图 ↗",

        "skills.stageEyebrow": "03 / CORE CAPABILITIES",
        "skills.stageMotto": "以专业连接细节",
        "skills.stageSkip": "继续下滑 · 查看软件与资质",
        "skills.chapterChip": "03 / CORE CAPABILITIES",
        "skills.title": "核心技能与资质",
        "skills.primaryTitle": "主力空间设计生产力工具",
        "skills.t1Sub": "平面 / 施工制图",
        "skills.t1Desc": "原始平面复核、商业动线布局与平立剖节点制图",
        "skills.t2Sub": "快速空间建模",
        "skills.t2Desc": "46+ 商业饮品门店主力推敲建模与体块深化工具",
        "skills.t3Sub": "商业照片级渲染",
        "skills.t3Desc": "高真实感材质灯光表现，助力商业客户快速定稿",
        "skills.t4Sub": "实时渲染表现",
        "skills.t4Desc": "高频方案迭代与实时光影推敲，缩短沟通周期",
        "skills.t5Sub": "BIM 信息建模",
        "skills.t5Desc": "持 BIM 一级证书，获全国及专项 BIM 大赛一/二等奖",
        "skills.t6Sub": "精细室内三维建模",
        "skills.t6Desc": "复杂商业展厅、定制家具造型与深化空间表现",
        "skills.secLabel1": "拓展渲染与快搭：",
        "skills.secKjl": "酷家乐",
        "skills.secLabel2": "后期与方案汇报：",
        "skills.credSeal": "重点资质",
        "skills.cred1Title": "BIM 一级证书",
        "skills.cred1Desc": "国家级建筑信息模型专业建模技能认证",
        "skills.cred2Title": "计算机一级证书",
        "skills.cred2Desc": "信息处理与综合数字化办公能力认证",
        "skills.lang1Name": "粤语",
        "skills.lang1Tag": "精通 · 母语级",
        "skills.lang2Name": "普通话",
        "skills.lang2Tag": "二级乙等 · 标准汇报",
        "skills.lang3Name": "英语",
        "skills.lang3Tag": "IELTS 5.5 · 港校全英环境",

        "exp.stageEyebrow": "04 / WORK EXPERIENCE",
        "exp.stageMotto": "工位方案深化",
        "exp.stageDesc": "独立推进 46 家商业饮品门店平面规划、3D 建模与渲染落地",
        "exp.stageSkip": "继续下滑 · 查看工作经历",
        "exp.chapterChip": "04 / WORK EXPERIENCE",
        "exp.title": "工作经历",
        "exp.bannerSummary": "高频商业门店实战 · 独立负责从需求对接到建模渲染落地全流程",
        "exp.typeBadge": "商业连锁空间实战",
        "exp.company": "广州合纵信息发展有限公司",
        "exp.role": "室内设计师（商业饮品门店全案方向）",
        "exp.statUnit": "个",
        "exp.statSub": "饮品店项目 100% 落地",
        "exp.tag1": "客户直接对接",
        "exp.tag2": "吧台动线与坪效优化",
        "exp.tag3": "SketchUp / 3ds Max 建模",
        "exp.tag4": "D5 / Enscape 商业渲染",
        "exp.tag5": "100% 方案落地率",
        "exp.step1Title": "需求沟通与现场研判",
        "exp.step2Title": "吧台操作与客流动线规划",
        "exp.step3Title": "三维空间建模与照片级渲染",
        "exp.step4Title": "高频反馈迭代与落地交付",

        "contact.eyebrow": "05 / READY FOR NEXT SPACE",
        "contact.emailLabel": "DIRECT EMAIL · 联系邮箱",
        "contact.btnInvite": "发送面试邀约邮件",
        "contact.btnCopy": "一键复制邮箱",
        "contact.btnPdf": "导出 / 打印 PDF 简历",
        "contact.footerName": "周健豪",
        "contact.footerRole": "室内设计师 · 46+ 商业空间落地实践",
        "contact.footerEdu": "香港岭南大学 ATB 硕士在读 · 广州软件学院环境设计学士",
        "contact.backTop": "返回顶部 ↑",

        "modal.pointsHeading": "项目定位与设计要点",
        "modal.toolsHeading": "核心方法与软件应用",
        "modal.outcomeLabel": "项目成果",
        "modal.mediaHint": "点击图片可全屏放大查看",
        "modal.prev": "← 上一个项目",
        "modal.next": "下一个项目 →",
        "modal.portfolioLink": "邮件索取完整图纸与作品集 ↗"
      },
      html: {
        "home.heroName": '周健豪 <span class="hero-en">JIANHAO ZHOU</span>',
        "home.heroRole": "室内设计师 · <strong>商业门店落地</strong>与<strong>空间改造</strong>",
        "home.heroLead": "本科读环境设计（室内方向），现于香港岭南大学读研。曾独立完成 <strong>46 家商业饮品店</strong>从需求沟通、平面布局到建模渲染的全程落地，也做过展厅办公与校园公区改造，持 <strong>BIM 一级证书</strong>，粤普英三语工作。对我来说，好方案不只是效果图好看，更要现场尺寸准、动线顺手、能踏实做出来。",
        "home.kpi1Sub": "商业饮品店 <strong>100% 落地</strong> · 独立推进平面规划、3D 建模与渲染定稿",
        "home.kpi2Sub": "小别墅 BIM <strong>一等奖</strong> · ICAD <strong>国际银奖</strong> · 全国/省赛二等奖",
        "home.kpi3Sub": "<strong>香港岭南大学 ATB</strong> · 广州软件学院环境设计学士（获<strong>优秀毕业设计</strong>）",
        "home.kpi4Sub": "精通 <strong>CAD / SU / D5 / Enscape / Revit / 3ds Max</strong>",

        "edu.stageDesc": "广州软件学院-环境设计（室内）<br>香港岭南大学-艺术科技与商业（在读）",
        "edu.bannerSummary": "港校跨学科硕士在读<br>室内设计科班优秀毕设<br>大二至大四班长与 BIM 工作室骨干",
        "edu.masterSchool": '香港岭南大学 <span class="edu-en">Lingnan University</span>',
        "edu.masterDesc": "融合艺术创意、商业运营思维与空间品牌体验，在港校全英跨学科环境中持续拓展<strong>商业空间策划</strong>、<strong>视觉叙事</strong>与大湾区国际化设计视野。",

        "proj.stageDesc": "商业展厅与校园改造真实落地<br>多项空间与展陈权威竞赛大奖<br>BIM 建筑信息模型国家级获奖",
        "proj.bannerSummary": "4 项权威空间与 BIM 竞赛获奖 · 2 项真实工程落地<br>点击卡片查看项目详情、证书与效果图",
        "proj.p1Desc": "以数字交互与空间叙事演绎<strong>江门岭南碉楼</strong>建筑特色与功能，打造沉浸式文化展陈。",
        "proj.p2Desc": "参与<strong>从化太平商业步行街</strong>改造，重塑沿街商业界面、人行动线与节点活力。",
        "proj.p3Desc": "围绕<strong>《新兴学校建设项目设计》</strong>及房建、装配式方向开展多专业 BIM 协同建模。",
        "proj.p4Desc": "运用 <strong>Revit</strong> 依平立剖图纸搭建高精度三维信息模型，严控标高、楼梯屋面与节点参数。",
        "proj.p5Desc": "重构原始平面布局，统筹<strong>产品展陈动线与办公分区</strong>，完成三维建模与渲染落地。",
        "proj.p6Desc": "针对明德广场与架空层存量公区翻新，<strong>精准建模还原现状</strong>并激活师生休憩展陈场景。",

        "skills.stageDesc": "实地材质感知<br>CAD / SU / D5 / Revit 全栈工具链<br>BIM 一级认证",
        "skills.bannerSummary": "商业空间主力工具链与 BIM 一级认证<br>全流程建模渲染与施工图表达<br>粤 / 普 / 英大湾区三语沟通",
        "skills.credHeading": "专业资质认证 <span>CERTIFICATIONS</span>",
        "skills.langHeading": "大湾区三语沟通 <span>LANGUAGES</span>",

        "exp.highlightCopy": "面向高节奏商业餐饮客户，独立负责门店从<strong>前期需求沟通、现场条件研判</strong>到<strong>平面动线规划、3D 建模渲染及多轮微调定稿</strong>的完整闭环，保障全部 46 个门店高效交付落地。",
        "exp.step1Desc": "直接对接客户品牌诉求与预算，结合现场柱网、给排水及原始尺度确立<strong>可执行落地方向</strong>。",
        "exp.step2Desc": "围绕饮品出餐效率与点单取餐体验，科学切分<strong>水吧设备区、后厨储藏与客座停留区</strong>。",
        "exp.step3Desc": "高效输出<strong>精准三维空间模型与材质灯光效果图</strong>，直观呈现门头视觉识别度与室内氛围。",
        "exp.step4Desc": "快速响应客户修改意见与现场施工配合，精细调整立面与材质节点，达成 <strong>46 店全数落地</strong>。",

        "contact.title": "期待加入您的团队，<br>共同打造下一个落地的理想空间",
        "contact.note": "目前正在积极寻找<strong>室内设计师 / 商业空间设计师</strong>岗位机会。如需查阅<strong>完整高清作品集 PDF、饮品店及展厅效果图集</strong>或预约面试沟通，欢迎随时来信联系。"
      },
      aria: {
        "puzzle.canvas": "六模块建筑空间拼图总览",
        "topbar.brand": "周健豪，返回首页",
        "topbar.nav": "页面导航",
        "topbar.langGroup": "语言切换",
        "topbar.copyEmail": "复制联系邮箱",
        "topbar.exportPdf": "导出或打印 PDF 简历",
        "topbar.mobileMenu": "展开导航菜单",
        "mobile.nav": "移动端导航",
        "rail.aside": "章节快速索引",
        "rail.home": "概览",
        "rail.education": "教育背景",
        "rail.projects": "项目经历",
        "rail.skills": "技能与资质",
        "rail.experience": "工作经历",
        "rail.contact": "联系",
        "home.bento": "核心竞争力总览",
        "edu.honors": "核心荣誉奖项",
        "proj.filters": "按项目类型筛选",
        "proj.p1Card": "查看省赛二等奖项目详情：第十三届 NCDA 未来设计师大赛",
        "proj.p2Card": "查看国际银奖项目详情：第四届 ICAD 国际当代青年美术设计大赛",
        "proj.p3Card": "查看全国二等奖项目详情：第七届建模大师杯全国 BIM 建模大赛",
        "proj.p4Card": "查看一等奖项目详情：小别墅 BIM 建模大赛",
        "proj.p5Card": "查看落地项目详情：家具厂展厅与办公区设计",
        "proj.p6Card": "查看落地改造项目详情：校园教学楼架空层广场改造",
        "exp.heroStat": "累计完成46个饮品店设计项目全部落地",
        "exp.workflow": "核心工作闭环",
        "modal.close": "关闭项目详情",
        "lightbox.dialog": "插画高清预览",
        "lightbox.close": "关闭预览"
      },
      title: {
        "home.emailChip": "点击复制邮箱"
      },
      caption: {
        "home.char": "00 · 从构想到落地 — 现场拉尺实测空间尺寸",
        "home.art": "PLATE 00 · 设计始于理解 — 商业空间光影与尺度构想",
        "edu.char": "01 · 持续学习与成长 — 空间体块研究与跨学科探索",
        "edu.art": "PLATE 01 · 空间研习静物 — 手绘透视草图与建筑典籍",
        "proj.char": "02 · 让空间讲述故事 — 精细拼装建筑模型与 BIM 建构",
        "proj.art": "PLATE 02 · 岭南碉楼与下沉庭院展陈空间模型",
        "skills.char": "03 · 以专业连接细节 — 实地把控室内材质肌理与比例",
        "skills.art": "PLATE 03 · 室内材质样板 — 洞石、木格栅、长虹玻璃与红陶砖",
        "exp.char": "04 · 工作经历 — 坐在设计工位操作电脑进行 3D 建模与渲染深化",
        "exp.art": "PLATE 04 · 商业饮品空间轴测剖面 — 吧台动线与材质落地"
      },
      alt: {
        "home.m1": "手持卷尺现场量尺寸的室内设计师男孩子（收尺）",
        "home.m2": "手持卷尺拉开测量的室内设计师男孩子（中展）",
        "home.m3": "手持卷尺全展测量的室内设计师男孩子（全展）",
        "home.art": "暖木拱门与日光穿透商业茶饮空间的建筑水彩手绘插画",
        "edu.char": "俯身在木桌前研习木质空间体块模型与建筑立面图纸的男孩子",
        "edu.art": "室内建筑设计手绘草图本、建筑典籍与木质玻璃模型水彩插画",
        "proj.char": "站在工作台前精细拼装红砖与木质岭南庭院建筑模型的男孩子",
        "proj.art": "融合岭南碉楼元素与现代阶梯庭院的木质建筑模型水彩插画",
        "skills.char": "手持洞石与木格栅材质样板、三角比例尺和绘图笔细细比对质感的男孩子",
        "skills.art": "室内设计师材质样板手绘插画：洞石、木格栅、长虹玻璃、红陶砖与亚麻",
        "exp.char": "坐在木质设计工位前操作电脑键盘鼠标、屏幕呈现3D室内线框模型的男孩子",
        "exp.art": "现代精品茶饮店商业空间轴测剖面水彩插画"
      },
      href: {
        "mailto.interview": mailtoHref("面试邀约 - 周健豪（室内设计师）"),
        "mailto.portfolio": mailtoHref("索取完整作品集 - 周健豪")
      },
      projects: null // Uses main.js built-in zh-Hans PROJECTS as single source of truth
    },

    /* ======================================================================
       2. HONG KONG TRADITIONAL CHINESE (zh-Hant) — 香港繁體習慣用語
       ====================================================================== */
    "zh-Hant": {
      htmlLang: "zh-Hant",
      meta: {
        title: "周健豪 — 室內設計師 | Portfolio CV",
        description: "周健豪 — 室內設計師個人履歷與空間設計實踐。專注飲品店與商業空間全案設計，46個飲品店項目全部落地，香港嶺南大學 ATB 碩士在讀。",
        ogTitle: "周健豪 — 室內設計師 | 個人履歷",
        ogDescription: "由需求溝通到空間落地，46個商業飲品店落地經驗、多項國家級／國際空間與 BIM 設計大獎。"
      },
      fonts: {
        serif: '"Noto Serif TC", "Noto Serif SC", "Cormorant Garamond", "PingFang HK", "Songti TC", "PMingLiU", Georgia, serif',
        sans: '"Inter", "PingFang HK", "PingFang TC", "Hiragino Sans CNS", "Microsoft JhengHei", "Segoe UI", system-ui, sans-serif'
      },
      ui: {
        toastCopied: "已複製電郵：",
        toastCopyFallback: "請手動複製電郵：",
        modalMediaDefaultHeading: "榮譽證書與成果附件",
        modalMediaAriaPrefix: "點擊放大檢視：",
        modalLiveDefaultLabel: "線上體驗項目 ↗",
        puzzleFinaleHudText: "周健豪 · 個人履歷總覽"
      },
      puzzle: [
        {
          eyebrow: "00 / OVERVIEW",
          label: "概覽與亮點",
          sub: "由構想到落地 · 商業空間全案",
          badge: "46 店 100% 落地"
        },
        {
          eyebrow: "01 / EDUCATION",
          label: "教育背景與榮譽",
          sub: "廣州軟件學院 · 香港嶺南大學",
          badge: "港校 ATB · 優秀畢設"
        },
        {
          eyebrow: "02 / PROJECTS",
          label: "代表項目經歷",
          sub: "空間展陳 · BIM · 真實落地",
          badge: "6 項代表作品"
        },
        {
          eyebrow: "03 / SKILLS",
          label: "核心技能與資質",
          sub: "CAD / SU / D5 / Revit 全棧鏈",
          badge: "BIM 一級認證"
        },
        {
          eyebrow: "04 / EXPERIENCE",
          label: "工作經歷實戰",
          sub: "廣州合縱 · 商業飲品門店全案",
          badge: "需求至渲染閉環"
        },
        {
          eyebrow: "05 / CONTACT",
          label: "聯絡與面試邀約",
          sub: "期待共築下一座理想落地空間",
          badge: "jianhaozhou930@gmail.com"
        }
      ],
      text: {
        "hud.initial": "概覽與亮點",
        "hud.finaleTip": "點擊任意拼圖模組即可快速跳轉回看",
        "hud.backTop": "返回頂部 ↑",

        "topbar.brandName": "周健豪",
        "topbar.brandRole": "INTERIOR DESIGNER",
        "nav.home": "概覽",
        "nav.education": "教育榮譽",
        "nav.projects": "代表項目",
        "nav.skills": "核心技能",
        "nav.experience": "工作經歷",
        "nav.contact": "聯絡邀約",
        "topbar.copyEmail": "複製電郵",
        "topbar.exportPdf": "匯出 PDF",

        "mobile.langLabel": "介面語言",
        "mobile.home": "概覽與核心亮點",
        "mobile.education": "教育背景與榮譽",
        "mobile.projects": "代表項目精選",
        "mobile.skills": "核心技能與資質",
        "mobile.experience": "工作經歷（46店落地）",
        "mobile.contact": "聯絡與面試邀約",
        "mobile.copyEmail": "複製電郵：jianhaozhou930@gmail.com",
        "mobile.exportPdf": "匯出 / 列印 A4 履歷",

        "rail.home": "概覽亮點",
        "rail.education": "教育榮譽",
        "rail.projects": "代表項目",
        "rail.skills": "核心技能",
        "rail.experience": "工作經歷",
        "rail.contact": "聯絡邀約",

        "home.stageEyebrow": "00 / INTERIOR DESIGNER · 周健豪",
        "home.stageMotto": "由構想到落地",
        "home.stageDesc": "每一次空間營造，都始於現場一毫米一毫米的精準實測",
        "home.stageSkip": "繼續下滑 · 展開個人概覽",
        "home.statusBadge": "求職目標：室內設計師 / 商業空間設計",
        "home.metaEdu": "香港嶺南大學碩士在讀",
        "home.metaLang": "粵 / 普 / 英三語",
        "home.ctaInvite": "發送面試邀約",
        "home.ctaProjects": "直達代表項目",
        "home.ctaCopy": "複製",
        "home.kpi1Tag": "商業實戰 · DELIVERY",
        "home.kpi1Unit": "個落地項目",
        "home.kpi2Tag": "競賽斬獲 · AWARDS",
        "home.kpi2Unit": "項大獎",
        "home.kpi3Tag": "學術背景 · ACADEMIC",
        "home.kpi3Num": "港校碩士在讀",
        "home.kpi4Tag": "軟件與資質 · STACK",
        "home.kpi4Num": "BIM 一級認證",

        "edu.stageEyebrow": "01 / EDUCATION & HONORS",
        "edu.stageMotto": "持續學習與成長",
        "edu.stageSkip": "繼續下滑 · 查看教育與榮譽",
        "edu.chapterChip": "01 / EDUCATION & HONORS",
        "edu.title": "教育背景與榮譽",
        "edu.masterBadge": "碩士在讀 · 跨學科商業與設計",
        "edu.masterMajor": "Arts and Technology for Business（ATB）",
        "edu.masterTag1": "藝術科技與商業跨學科",
        "edu.masterTag2": "全英商業與空間視野",
        "edu.bachelorBadge": "本科 · 學士 · 獲優秀畢業設計",
        "edu.bachelorSchool": "廣州軟件學院",
        "edu.bachelorMajor": "環境設計（室內方向）",
        "edu.bachelorDesc": "科班系統修習室內空間規劃、施工製圖、三維表現與 BIM 建築資訊模型技術，專業成績優異。",
        "edu.honorsTitle": "核心榮譽表彰",
        "edu.honor1Title": "優秀畢業設計",
        "edu.honor1Desc": "本科畢業設計最高成果榮譽",
        "edu.honor2Title": "學生獎學金二等獎",
        "edu.honor2Desc": "2024 — 2025 學年綜合表彰",
        "edu.honor3Title": "系部優秀學生骨幹",
        "edu.honor3Desc": "2023 — 2024 學年組織領導力表彰",
        "edu.campusTitle": "校園職責與技術工作室",
        "edu.campus1Title": "班長（大二至大四）",
        "edu.campus1Desc": "統籌全班日常管理、跨部門師生協調與集體活動落地，錘煉出紮實的跨方溝通與項目推進力。",
        "edu.campus2Title": "廣軟 BIM 工作室核心成員",
        "edu.campus2Desc": "深耕 Revit 建築資訊模型協同技術與裝配式建模實戰，多次代表團隊斬獲全國及專項 BIM 競賽獎項。",
        "edu.campus3Title": "班級生活委員",
        "edu.campus3Desc": "負責班級日常事務服務、生活後勤統籌與班級活動物資協調，認真細緻履行大一班委職責。",
        "edu.campus4Title": "學生自我管理服務工作站",
        "edu.campus4Desc": "參與校園學生服務與自治管理工作，協助組織校內日常服務與跨院系同學聯絡協作。",

        "proj.stageEyebrow": "02 / SELECTED PROJECTS",
        "proj.stageMotto": "讓空間講述故事",
        "proj.stageSkip": "繼續下滑 · 瀏覽代表項目",
        "proj.chapterChip": "02 / SELECTED PROJECTS",
        "proj.title": "代表項目經歷",
        "proj.filterAll": "全部精選",
        "proj.filterSpatial": "空間與展陳獲獎",
        "proj.filterBim": "BIM 建模獲獎",
        "proj.filterBuilt": "真實項目落地",
        "proj.p1Badge": "省賽二等獎",
        "proj.p1Title": "第十三屆 NCDA 全國高校數字藝術設計大賽",
        "proj.p1Tags": "文化展陳 · 互動空間",
        "proj.p2Badge": "★ 國際銀獎",
        "proj.p2Title": "第四屆 ICAD 國際當代青年美術設計大賽",
        "proj.p2Tags": "商業街更新 · 公共空間",
        "proj.p3Badge": "全國二等獎",
        "proj.p3Title": "第七屆「建模大師杯」全國 BIM 建模大賽",
        "proj.p3Tags": "多專業 BIM · 裝配式",
        "proj.p4Badge": "★ 一等獎",
        "proj.p4Title": "小別墅 BIM 建模大賽",
        "proj.p4Tags": "Revit 建模 · 節點深化",
        "proj.p5Badge": "真實落地",
        "proj.p5Title": "傢俱廠展廳與辦公區改造設計",
        "proj.p5Tags": "商業展廳 · 建模渲染",
        "proj.p6Badge": "真實落地",
        "proj.p6Title": "校園教學樓架空層廣場改造",
        "proj.p6Tags": "存量改造 · 現狀還原",
        "proj.moreDetail": "詳情 ↗",
        "proj.moreRender": "效果圖 ↗",

        "skills.stageEyebrow": "03 / CORE CAPABILITIES",
        "skills.stageMotto": "以專業連接細節",
        "skills.stageSkip": "繼續下滑 · 查看軟件與資質",
        "skills.chapterChip": "03 / CORE CAPABILITIES",
        "skills.title": "核心技能與資質",
        "skills.primaryTitle": "主力空間設計生產力工具",
        "skills.t1Sub": "平面 / 施工製圖",
        "skills.t1Desc": "原始平面覆核、商業動線佈局與平立剖節點製圖",
        "skills.t2Sub": "快速空間建模",
        "skills.t2Desc": "46+ 商業飲品門店主力推敲建模與體塊深化工具",
        "skills.t3Sub": "商業照片級渲染",
        "skills.t3Desc": "高真實感材質燈光表現，助力商業客戶快速定稿",
        "skills.t4Sub": "實時渲染表現",
        "skills.t4Desc": "高頻方案迭代與實時光影推敲，縮短溝通週期",
        "skills.t5Sub": "BIM 資訊建模",
        "skills.t5Desc": "持 BIM 一級證書，獲全國及專項 BIM 大賽一／二等獎",
        "skills.t6Sub": "精細室內三維建模",
        "skills.t6Desc": "複雜商業展廳、訂製傢俱造型與深化空間表現",
        "skills.secLabel1": "拓展渲染與快搭：",
        "skills.secKjl": "酷家樂",
        "skills.secLabel2": "後期與方案匯報：",
        "skills.credSeal": "重點資質",
        "skills.cred1Title": "BIM 一級證書",
        "skills.cred1Desc": "國家級建築資訊模型專業建模技能認證",
        "skills.cred2Title": "電腦一級證書",
        "skills.cred2Desc": "資訊處理與綜合數碼化辦公能力認證",
        "skills.lang1Name": "粵語",
        "skills.lang1Tag": "精通 · 母語級",
        "skills.lang2Name": "普通話",
        "skills.lang2Tag": "二級乙等 · 標準匯報",
        "skills.lang3Name": "英語",
        "skills.lang3Tag": "IELTS 5.5 · 港校全英環境",

        "exp.stageEyebrow": "04 / WORK EXPERIENCE",
        "exp.stageMotto": "工位方案深化",
        "exp.stageDesc": "獨立推進 46 間商業飲品門店平面規劃、3D 建模與渲染落地",
        "exp.stageSkip": "繼續下滑 · 查看工作經歷",
        "exp.chapterChip": "04 / WORK EXPERIENCE",
        "exp.title": "工作經歷",
        "exp.bannerSummary": "高頻商業門店實戰 · 獨立負責由需求對接到建模渲染落地全流程",
        "exp.typeBadge": "商業連鎖空間實戰",
        "exp.company": "廣州合縱信息發展有限公司",
        "exp.role": "室內設計師（商業飲品門店全案方向）",
        "exp.statUnit": "個",
        "exp.statSub": "飲品店項目 100% 落地",
        "exp.tag1": "客戶直接對接",
        "exp.tag2": "吧台動線與坪效優化",
        "exp.tag3": "SketchUp / 3ds Max 建模",
        "exp.tag4": "D5 / Enscape 商業渲染",
        "exp.tag5": "100% 方案落地率",
        "exp.step1Title": "需求溝通與現場研判",
        "exp.step2Title": "吧台操作與客流動線規劃",
        "exp.step3Title": "三維空間建模與照片級渲染",
        "exp.step4Title": "高頻回饋迭代與落地交付",

        "contact.eyebrow": "05 / READY FOR NEXT SPACE",
        "contact.emailLabel": "DIRECT EMAIL · 聯絡電郵",
        "contact.btnInvite": "發送面試邀約電郵",
        "contact.btnCopy": "一鍵複製電郵",
        "contact.btnPdf": "匯出 / 列印 PDF 履歷",
        "contact.footerName": "周健豪",
        "contact.footerRole": "室內設計師 · 46+ 商業空間落地實踐",
        "contact.footerEdu": "香港嶺南大學 ATB 碩士在讀 · 廣州軟件學院環境設計學士",
        "contact.backTop": "返回頂部 ↑",

        "modal.pointsHeading": "項目定位與設計要點",
        "modal.toolsHeading": "核心方法與軟件應用",
        "modal.outcomeLabel": "項目成果",
        "modal.mediaHint": "點擊圖片可全屏放大檢視",
        "modal.prev": "← 上一個項目",
        "modal.next": "下一個項目 →",
        "modal.portfolioLink": "電郵索取完整圖紙與作品集 ↗"
      },
      html: {
        "home.heroName": '周健豪 <span class="hero-en">JIANHAO ZHOU</span>',
        "home.heroRole": "室內設計師 · <strong>商業門店落地</strong>與<strong>空間改造</strong>",
        "home.heroLead": "本科修讀環境設計（室內方向），現於香港嶺南大學讀研。曾獨立完成 <strong>46 間商業飲品店</strong>由需求溝通、平面佈局到建模渲染的全程落地，亦做過展廳辦公與校園公區改造，持 <strong>BIM 一級證書</strong>，可流暢以粵語、普通話及英語工作。對我而言，好方案不止於效果圖好看，更要現場尺寸準確、動線順手、能踏實做出來。",
        "home.kpi1Sub": "商業飲品店 <strong>100% 落地</strong> · 獨立推進平面規劃、3D 建模與渲染定稿",
        "home.kpi2Sub": "小別墅 BIM <strong>一等獎</strong> · ICAD <strong>國際銀獎</strong> · 全國／省賽二等獎",
        "home.kpi3Sub": "<strong>香港嶺南大學 ATB</strong> · 廣州軟件學院環境設計學士（獲<strong>優秀畢業設計</strong>）",
        "home.kpi4Sub": "精通 <strong>CAD / SU / D5 / Enscape / Revit / 3ds Max</strong>",

        "edu.stageDesc": "廣州軟件學院－環境設計（室內）<br>香港嶺南大學－藝術科技與商業（在讀）",
        "edu.bannerSummary": "港校跨學科碩士在讀<br>室內設計科班優秀畢設<br>大二至大四班長與 BIM 工作室骨幹",
        "edu.masterSchool": '香港嶺南大學 <span class="edu-en">Lingnan University</span>',
        "edu.masterDesc": "融合藝術創意、商業營運思維與空間品牌體驗，於港校全英跨學科環境中持續拓展<strong>商業空間策劃</strong>、<strong>視覺敘事</strong>與大灣區國際化設計視野。",

        "proj.stageDesc": "商業展廳與校園改造真實落地<br>多項空間與展陳權威競賽大獎<br>BIM 建築資訊模型國家級獲獎",
        "proj.bannerSummary": "4 項權威空間與 BIM 競賽獲獎 · 2 項真實工程落地<br>點擊卡片查看項目詳情、證書與效果圖",
        "proj.p1Desc": "以數碼互動與空間敘事演繹<strong>江門嶺南碉樓</strong>建築特色與功能，打造沉浸式文化展陳。",
        "proj.p2Desc": "參與<strong>從化太平商業步行街</strong>改造，重塑沿街商業介面、人行動線與節點活力。",
        "proj.p3Desc": "圍繞<strong>《新興學校建設項目設計》</strong>及房建、裝配式方向開展多專業 BIM 協同建模。",
        "proj.p4Desc": "運用 <strong>Revit</strong> 依平立剖圖紙搭建高精度三維資訊模型，嚴控標高、樓梯屋面與節點參數。",
        "proj.p5Desc": "重構原始平面佈局，統籌<strong>產品展陳動線與辦公分區</strong>，完成三維建模與渲染落地。",
        "proj.p6Desc": "針對明德廣場與架空層存量公區翻新，<strong>精準建模還原現狀</strong>並激活師生休憩展陳場景。",

        "skills.stageDesc": "實地材質感知<br>CAD / SU / D5 / Revit 全棧工具鏈<br>BIM 一級認證",
        "skills.bannerSummary": "商業空間主力工具鏈與 BIM 一級認證<br>全流程建模渲染與施工圖表達<br>粵 / 普 / 英大灣區三語溝通",
        "skills.credHeading": "專業資質認證 <span>CERTIFICATIONS</span>",
        "skills.langHeading": "大灣區三語溝通 <span>LANGUAGES</span>",

        "exp.highlightCopy": "面向高節奏商業餐飲客戶，獨立負責門店由<strong>前期需求溝通、現場條件研判</strong>到<strong>平面動線規劃、3D 建模渲染及多輪微調定稿</strong>的完整閉環，保障全部 46 間門店高效交付落地。",
        "exp.step1Desc": "直接對接客戶品牌訴求與預算，結合現場柱網、給排水及原始尺度確立<strong>可執行落地方向</strong>。",
        "exp.step2Desc": "圍繞飲品出餐效率與點單取餐體驗，科學切分<strong>水吧設備區、後廚儲藏與客座停留區</strong>。",
        "exp.step3Desc": "高效輸出<strong>精準三維空間模型與材質燈光效果圖</strong>，直觀呈現門頭視覺識別度與室內氛圍。",
        "exp.step4Desc": "快速回應客戶修改意見與現場施工配合，精細調整立面與材質節點，達成 <strong>46 店全數落地</strong>。",

        "contact.title": "期待加入您的團隊，<br>共同打造下一個落地的理想空間",
        "contact.note": "現正積極尋找<strong>室內設計師 / 商業空間設計師</strong>職位機會。如需查閱<strong>完整高清作品集 PDF、飲品店及展廳效果圖集</strong>或預約面試溝通，歡迎隨時來信聯絡。"
      },
      aria: {
        "puzzle.canvas": "六模組建築空間拼圖總覽",
        "topbar.brand": "周健豪，返回首頁",
        "topbar.nav": "頁面導覽",
        "topbar.langGroup": "語言切換",
        "topbar.copyEmail": "複製聯絡電郵",
        "topbar.exportPdf": "匯出或列印 PDF 履歷",
        "topbar.mobileMenu": "展開導覽選單",
        "mobile.nav": "流動端導覽",
        "rail.aside": "章節快速索引",
        "rail.home": "概覽",
        "rail.education": "教育背景",
        "rail.projects": "項目經歷",
        "rail.skills": "技能與資質",
        "rail.experience": "工作經歷",
        "rail.contact": "聯絡",
        "home.bento": "核心競爭力總覽",
        "edu.honors": "核心榮譽獎項",
        "proj.filters": "按項目類型篩選",
        "proj.p1Card": "查看省賽二等獎項目詳情：第十三屆 NCDA 未來設計師大賽",
        "proj.p2Card": "查看國際銀獎項目詳情：第四屆 ICAD 國際當代青年美術設計大賽",
        "proj.p3Card": "查看全國二等獎項目詳情：第七屆建模大師杯全國 BIM 建模大賽",
        "proj.p4Card": "查看一等獎項目詳情：小別墅 BIM 建模大賽",
        "proj.p5Card": "查看落地項目詳情：傢俱廠展廳與辦公區設計",
        "proj.p6Card": "查看落地改造項目詳情：校園教學樓架空層廣場改造",
        "exp.heroStat": "累計完成46個飲品店設計項目全部落地",
        "exp.workflow": "核心工作閉環",
        "modal.close": "關閉項目詳情",
        "lightbox.dialog": "插畫高清預覽",
        "lightbox.close": "關閉預覽"
      },
      title: {
        "home.emailChip": "點擊複製電郵"
      },
      caption: {
        "home.char": "00 · 由構想到落地 — 現場拉尺實測空間尺寸",
        "home.art": "PLATE 00 · 設計始於理解 — 商業空間光影與尺度構想",
        "edu.char": "01 · 持續學習與成長 — 空間體塊研究與跨學科探索",
        "edu.art": "PLATE 01 · 空間研習靜物 — 手繪透視草圖與建築典籍",
        "proj.char": "02 · 讓空間講述故事 — 精細拼裝建築模型與 BIM 建構",
        "proj.art": "PLATE 02 · 嶺南碉樓與下沉庭院展陳空間模型",
        "skills.char": "03 · 以專業連接細節 — 實地把控室內材質肌理與比例",
        "skills.art": "PLATE 03 · 室內材質樣板 — 洞石、木格柵、長虹玻璃與紅陶磚",
        "exp.char": "04 · 工作經歷 — 坐在設計工位操作電腦進行 3D 建模與渲染深化",
        "exp.art": "PLATE 04 · 商業飲品空間軸測剖面 — 吧台動線與材質落地"
      },
      alt: {
        "home.m1": "手持捲尺現場量度尺寸的室內設計師男孩子（收尺）",
        "home.m2": "手持捲尺拉開量度的室內設計師男孩子（中展）",
        "home.m3": "手持捲尺全展量度的室內設計師男孩子（全展）",
        "home.art": "暖木拱門與日光穿透商業茶飲空間的建築水彩手繪插畫",
        "edu.char": "俯身於木桌前研習木質空間體塊模型與建築立面圖紙的男孩子",
        "edu.art": "室內建築設計手繪草圖本、建築典籍與木質玻璃模型水彩插畫",
        "proj.char": "站在工作台前精細拼裝紅磚與木質嶺南庭院建築模型的男孩子",
        "proj.art": "融合嶺南碉樓元素與現代階梯庭院的木質建築模型水彩插畫",
        "skills.char": "手持洞石與木格柵材質樣板、三角比例尺和繪圖筆細細比對質感的男孩子",
        "skills.art": "室內設計師材質樣板手繪插畫：洞石、木格柵、長虹玻璃、紅陶磚與亞麻",
        "exp.char": "坐在木質設計工位前操作電腦鍵盤滑鼠、螢幕呈現3D室內線框模型的男孩子",
        "exp.art": "現代精品茶飲店商業空間軸測剖面水彩插畫"
      },
      href: {
        "mailto.interview": mailtoHref("面試邀約 - 周健豪（室內設計師）"),
        "mailto.portfolio": mailtoHref("索取完整作品集 - 周健豪")
      },
      projects: [
        {
          id: "ncda",
          eyebrow: "01 / EXHIBITION DESIGN",
          badge: "省賽二等獎",
          title: "第十三屆 NCDA 未來設計師·全國高校數字藝術設計大賽",
          summary: "獲獎作品《時空穿梭》江門碉樓藝術體驗館空間設計（人居環境規劃與設計組）。圍繞嶺南碉樓文化遺產展開數碼互動展陳空間設計，將傳統建築風格、防禦結構特徵與歷史使用功能轉化為當代觀眾可感知的沉浸式展覽體驗。",
          points: [
            "提煉江門碉樓立面比例、拱券語彙與防禦性空間特色，轉譯為當代藝術體驗館的結構秩序。",
            "結合現代數碼科技與互動展覽裝置，降低大眾理解傳統嶺南建築文化的門檻。",
            "兼顧觀展流線組織與沉浸氛圍營造，增強展區敘事連續性與互動參與感。"
          ],
          tools: ["空間敘事", "互動展陳", "SketchUp", "D5 Render", "Photoshop"],
          outcome: "第十三屆 NCDA 廣東賽區二等獎（2025年8月）",
          media: [
            {
              src: "./assets/cert-ncda.jpg",
              alt: "2025 NCDA 第13屆未來設計師全國高校數字藝術設計大賽廣東賽區二等獎榮譽證書（周健豪《時空穿梭》江門碉樓藝術體驗館空間設計）",
              caption: "2025 NCDA 廣東賽區二等獎榮譽證書 · 《時空穿梭》江門碉樓藝術體驗館空間設計"
            }
          ]
        },
        {
          id: "icad",
          eyebrow: "02 / URBAN COMMERCIAL STREET",
          badge: "★ 國際賽銀獎",
          title: "第四屆 ICAD 國際當代青年美術設計大賽",
          summary: "獲獎作品《城市的連接-從化太平商業步行街改造》。立足廣州市從化區太平商業步行街既有風貌與商業營運需求，系統提升步行尺度的空間活力與視覺識別度。",
          points: [
            "基於從化太平商業步行街現狀調研，梳理人行動線、節點滯留空間與沿街商業介面問題。",
            "透過節點微更新與公共設施優化，改善街區步行舒適度與夜間商業氛圍。",
            "平衡在地文化延續與現代商業消費體驗，打造更具吸引力的社區商業步行街。"
          ],
          tools: ["城市更新", "商業步行街改造", "AutoCAD", "SketchUp", "Enscape / Lumion"],
          outcome: "第四屆 ICAD 國際當代青年美術設計大賽 銀獎（2024年8月）",
          media: [
            {
              src: "./assets/cert-icad.jpg",
              alt: "第四屆 ICAD 國際當代青年美術設計大賽銀獎獲獎證書（周健豪《城市的連接-從化太平商業步行街改造》）",
              caption: "第四屆 ICAD 國際賽銀獎獲獎證書 · 《城市的連接-從化太平商業步行街改造》"
            }
          ]
        },
        {
          id: "bim-master",
          eyebrow: "03 / MULTI-DISCIPLINE BIM",
          badge: "全國二等獎",
          title: "2024 年第七屆「建模大師杯」全國建築信息模型（BIM）建模大賽",
          summary: "獲獎項目《新興學校建設項目設計》。圍繞公共建築及房建、軌道交通、市政與裝配式等多元工程方向開展建築資訊模型競賽，全面鍛煉高精度的多專業構件搭建與資訊協同能力。",
          points: [
            "依據競賽圖紙規範完成《新興學校建設項目設計》建築、結構及專項構件的系統化 BIM 資訊模型搭建。",
            "熟悉房建、軌道交通、市政與裝配式方向的建模標準與空間邏輯。",
            "強化模型準確度、構件參數化表達及工程圖紙校核能力，為實際室內落地奠定技術支撐。"
          ],
          tools: ["Revit", "AutoCAD", "BIM 建模規範", "裝配式與房建協同"],
          outcome: "2024 年第七屆「建模大師杯」全國 BIM 建模大賽 二等獎（2024年6月）",
          media: [
            {
              src: "./assets/cert-bim-master.jpg",
              alt: "2024年第七屆建模大師杯全國建築信息模型（BIM）建模大賽二等獎榮譽證書（周健豪《新興學校建設項目設計》）",
              caption: "2024 第七屆「建模大師杯」全國 BIM 建模大賽二等獎榮譽證書 · 《新興學校建設項目設計》"
            }
          ]
        },
        {
          id: "villa-bim",
          eyebrow: "04 / ARCHITECTURAL BIM",
          badge: "★ 一等獎",
          title: "小別墅 BIM 建模大賽",
          summary: "參加上海紅瓦信息科技有限公司（紅瓦科技）舉辦的「小別墅 BIM 建模大賽」，運用 Revit 根據原始建築圖紙完整搭建高精度三維資訊模型，在體塊關係、空間標高、門窗構件及圖紙一致性方面斬獲一等獎。",
          points: [
            "準確識讀建築平面圖與立剖面關係，高效構建完整的小別墅 Revit 資訊模型。",
            "細緻把控建築內外空間尺度、樓梯與屋面節點構造，確保模型幾何嚴謹無衝突。",
            "輸出規範視圖與清晰的空間表達，以高完成度與精度獲評競賽一等獎。"
          ],
          tools: ["Revit", "AutoCAD", "建築資訊模型", "節點深化"],
          outcome: "紅瓦科技「小別墅 BIM 建模大賽」 一等獎（2024年1月）",
          media: [
            {
              src: "./assets/cert-villa-bim.jpg",
              alt: "紅瓦科技小別墅 BIM 建模大賽一等獎榮譽證書（周健豪）",
              caption: "紅瓦科技「小別墅 BIM 建模大賽」一等獎榮譽證書（2024年1月）"
            }
          ]
        },
        {
          id: "furniture-showroom",
          eyebrow: "05 / COMMERCIAL INTERIOR",
          badge: "真實項目落地",
          title: "傢俱廠展廳與辦公區改造設計",
          summary: "承接真實甲方商業室內空間委託，在原始場地框架內重新規劃展廳陳列區與日常辦公區功能佈局，完成空間三維建模與效果圖渲染並實現項目落地。",
          points: [
            "充分理解甲方展示產品線與日常辦公接待需求，重構原始平面動線與分區比例。",
            "兼顧傢俱展品的陳列視覺焦點與辦公區高效實用性，優化燈光層次與材質搭配。",
            "透過三維建模與高保真效果圖渲染清晰傳遞設計意圖，順利推進施工落地。"
          ],
          tools: ["AutoCAD", "SketchUp", "3ds Max", "D5 Render / Enscape", "商業落地"],
          outcome: "甲方認可並完成商業項目落地"
        },
        {
          id: "campus-plaza",
          eyebrow: "06 / PUBLIC RENOVATION",
          badge: "真實項目落地",
          title: "校園教學樓架空層廣場改造",
          summary: "針對校園教學樓架空層及明德廣場存量公共空間實施翻新改造，以精準建模還原場地現狀為基礎，重新激活師生交流、文化展陳與休憩活動複合功能並實現落地。",
          points: [
            "結合現場實測精準建模還原教學樓架空層柱網結構、入口大台階及明德廣場周邊現狀。",
            "圍繞師生課餘通行、文化展陳牆與遮陰休憩需求，優化空間功能佈局與建築立面視覺氛圍。",
            "輸出高保真多視角改造效果圖，助力方案評審通過並順利完成項目落地。"
          ],
          tools: ["現狀建模還原", "存量空間改造", "SketchUp", "Enscape / Lumion", "Photoshop"],
          outcome: "校園公共空間改造項目落地",
          mediaTitle: "項目方案效果圖",
          media: [
            {
              src: "./assets/proj-campus-2.jpg",
              alt: "校園教學樓架空層廣場改造效果圖：明德廣場教學樓正面與架空層視角",
              captionTitle: "明德廣場教學樓正面",
              captionSub: "主立面台階與架空層文化展牆效果圖",
              caption: "明德廣場教學樓正面 — 主立面台階與架空層文化展牆效果圖"
            },
            {
              src: "./assets/proj-campus-1.jpg",
              alt: "校園教學樓架空層廣場改造效果圖：明德廣場教學樓背面與架空層視角",
              captionTitle: "明德廣場教學樓背面",
              captionSub: "入口台階與通透架空層公區效果圖",
              caption: "明德廣場教學樓背面 — 入口台階與通透架空層公區效果圖"
            }
          ]
        }
      ]
    },

    /* ======================================================================
       3. ENGLISH (en) — Polished International Spatial Designer Portfolio
       ====================================================================== */
    "en": {
      htmlLang: "en",
      meta: {
        title: "Jianhao Zhou — Interior Designer | Portfolio CV",
        description: "Jianhao Zhou — Interior & Commercial Spatial Designer. End-to-end delivery across 46 built beverage stores, national & international spatial/BIM awards, and Master's candidate in ATB at Lingnan University, Hong Kong.",
        ogTitle: "Jianhao Zhou — Interior Designer | Portfolio CV",
        ogDescription: "From client brief to built space: 46 built commercial beverage stores, national/international spatial & BIM awards, and BIM Level 1 modeling expertise."
      },
      fonts: {
        serif: '"Cormorant Garamond", "Noto Serif SC", Georgia, "Times New Roman", serif',
        sans: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif'
      },
      ui: {
        toastCopied: "Email copied: ",
        toastCopyFallback: "Please copy manually: ",
        modalMediaDefaultHeading: "Certificates & Visual Attachments",
        modalMediaAriaPrefix: "Click to view fullscreen: ",
        modalLiveDefaultLabel: "Open Live Demo ↗",
        puzzleFinaleHudText: "Jianhao Zhou · Portfolio Overview"
      },
      puzzle: [
        {
          eyebrow: "00 / OVERVIEW",
          label: "Overview",
          sub: "Concept to Built Commercial Spaces",
          badge: "46 Stores · 100% Built"
        },
        {
          eyebrow: "01 / EDUCATION",
          label: "Education",
          sub: "SEIG · Lingnan Univ. HK (ATB)",
          badge: "HK Master's · Honors"
        },
        {
          eyebrow: "02 / PROJECTS",
          label: "Projects",
          sub: "Spatial · BIM · Built Works",
          badge: "6 Selected Works"
        },
        {
          eyebrow: "03 / SKILLS",
          label: "Capabilities",
          sub: "CAD / SU / D5 / Revit Full Stack",
          badge: "BIM Level 1 Certified"
        },
        {
          eyebrow: "04 / EXPERIENCE",
          label: "Experience",
          sub: "Guangzhou Hezong · Retail Chain",
          badge: "Brief-to-Render Loop"
        },
        {
          eyebrow: "05 / CONTACT",
          label: "Contact",
          sub: "Ready for Your Next Built Space",
          badge: "jianhaozhou930@gmail.com"
        }
      ],
      text: {
        "hud.initial": "Overview",
        "hud.finaleTip": "Click any puzzle piece to jump back to that chapter",
        "hud.backTop": "Back to Top ↑",

        "topbar.brandName": "Jianhao Zhou",
        "topbar.brandRole": "INTERIOR DESIGNER",
        "nav.home": "Overview",
        "nav.education": "Education",
        "nav.projects": "Projects",
        "nav.skills": "Skills",
        "nav.experience": "Experience",
        "nav.contact": "Contact",
        "topbar.copyEmail": "Copy Email",
        "topbar.exportPdf": "Export PDF",

        "mobile.langLabel": "Language",
        "mobile.home": "Overview & Highlights",
        "mobile.education": "Education & Honors",
        "mobile.projects": "Selected Projects",
        "mobile.skills": "Core Skills & Credentials",
        "mobile.experience": "Work Experience (46 Built)",
        "mobile.contact": "Contact & Interviews",
        "mobile.copyEmail": "Copy Email: jianhaozhou930@gmail.com",
        "mobile.exportPdf": "Export / Print A4 CV",

        "rail.home": "Overview",
        "rail.education": "Education",
        "rail.projects": "Projects",
        "rail.skills": "Skills",
        "rail.experience": "Experience",
        "rail.contact": "Contact",

        "home.stageEyebrow": "00 / INTERIOR DESIGNER · JIANHAO ZHOU",
        "home.stageMotto": "Concept to Built",
        "home.stageDesc": "Every well-crafted interior begins on site—measured millimeter by millimeter.",
        "home.stageSkip": "Scroll down · Explore Overview",
        "home.statusBadge": "Target Role: Interior / Commercial Spatial Designer",
        "home.metaEdu": "Lingnan Univ. HK (Master's)",
        "home.metaLang": "Cantonese / Mandarin / EN",
        "home.ctaInvite": "Interview Inquiry",
        "home.ctaProjects": "View Projects",
        "home.ctaCopy": "Copy",
        "home.kpi1Tag": "DELIVERY · COMMERCIAL",
        "home.kpi1Unit": "Built Stores",
        "home.kpi2Tag": "AWARDS · COMPETITIONS",
        "home.kpi2Unit": "Major Awards",
        "home.kpi3Tag": "ACADEMIC · HONG KONG",
        "home.kpi3Num": "HK Master's",
        "home.kpi4Tag": "STACK & CREDENTIAL",
        "home.kpi4Num": "BIM Level 1",

        "edu.stageEyebrow": "01 / EDUCATION & HONORS",
        "edu.stageMotto": "Continuous Growth",
        "edu.stageSkip": "Scroll down · Education & Honors",
        "edu.chapterChip": "01 / EDUCATION & HONORS",
        "edu.title": "Education & Honors",
        "edu.masterBadge": "Master's Candidate · Art, Tech & Business",
        "edu.masterMajor": "Arts and Technology for Business (ATB)",
        "edu.masterTag1": "Art, Tech & Business",
        "edu.masterTag2": "HK EMI Commercial Perspective",
        "edu.bachelorBadge": "B.A. · Outstanding Graduation Design",
        "edu.bachelorSchool": "Software Engineering Institute of Guangzhou",
        "edu.bachelorMajor": "Environmental Design (Interior Design)",
        "edu.bachelorDesc": "Formally trained in interior spatial planning, construction drafting, 3D visualization, and BIM modeling with strong academic performance.",
        "edu.honorsTitle": "Key Honors & Awards",
        "edu.honor1Title": "Outstanding Graduation Design",
        "edu.honor1Desc": "Highest honors for undergraduate thesis project",
        "edu.honor2Title": "2nd-Class Academic Scholarship",
        "edu.honor2Desc": "2024 — 2025 academic year recognition",
        "edu.honor3Title": "Outstanding Student Leader",
        "edu.honor3Desc": "2023 — 2024 department leadership honor",
        "edu.campusTitle": "Leadership & Technical Studio",
        "edu.campus1Title": "Class President (Years 2–4)",
        "edu.campus1Desc": "Coordinated class operations, faculty-student liaison, and group events across three years, strengthening cross-team communication and execution.",
        "edu.campus2Title": "Core Member, SEIG BIM Studio",
        "edu.campus2Desc": "Focused on Revit multi-discipline collaboration and prefabricated BIM workflows, earning national and specialized BIM awards.",
        "edu.campus3Title": "Class Welfare Officer",
        "edu.campus3Desc": "Managed day-to-day class affairs, student welfare logistics, and activity supplies with attention to detail during freshman year.",
        "edu.campus4Title": "Student Self-Governance Service Station",
        "edu.campus4Desc": "Contributed to campus student services and cross-department peer coordination.",

        "proj.stageEyebrow": "02 / SELECTED PROJECTS",
        "proj.stageMotto": "Spaces Tell Stories",
        "proj.stageSkip": "Scroll down · Selected Projects",
        "proj.chapterChip": "02 / SELECTED PROJECTS",
        "proj.title": "Selected Projects",
        "proj.filterAll": "All Works",
        "proj.filterSpatial": "Spatial Awards",
        "proj.filterBim": "BIM Awards",
        "proj.filterBuilt": "Built Projects",
        "proj.p1Badge": "2nd Prize · Provincial",
        "proj.p1Title": "13th NCDA National Digital Art & Design Awards",
        "proj.p1Tags": "Cultural Exhibition · Interactive",
        "proj.p2Badge": "★ Int'l Silver",
        "proj.p2Title": "4th ICAD Int'l Youth Art & Design Competition",
        "proj.p2Tags": "Commercial Street · Public Space",
        "proj.p3Badge": "2nd Prize · National",
        "proj.p3Title": "7th Modeling Master Cup National BIM Competition",
        "proj.p3Tags": "Multi-Discipline BIM · Prefab",
        "proj.p4Badge": "★ 1st Prize",
        "proj.p4Title": "Villa BIM Modeling Competition",
        "proj.p4Tags": "Revit Modeling · Detailing",
        "proj.p5Badge": "Built Project",
        "proj.p5Title": "Furniture Factory Showroom & Office Renovation",
        "proj.p5Tags": "Commercial Showroom · 3D Render",
        "proj.p6Badge": "Built Project",
        "proj.p6Title": "Campus Stilt Floor & Mingde Plaza Renovation",
        "proj.p6Tags": "Adaptive Reuse · As-Built Model",
        "proj.moreDetail": "Details ↗",
        "proj.moreRender": "Renders ↗",

        "skills.stageEyebrow": "03 / CORE CAPABILITIES",
        "skills.stageMotto": "Craft in Every Detail",
        "skills.stageSkip": "Scroll down · Skills & Credentials",
        "skills.chapterChip": "03 / CORE CAPABILITIES",
        "skills.title": "Core Skills & Credentials",
        "skills.primaryTitle": "Primary Spatial Design & Render Stack",
        "skills.t1Sub": "Plans & CAD Drafting",
        "skills.t1Desc": "As-built plan verification, commercial circulation layout, and detailed sections",
        "skills.t2Sub": "Rapid 3D Massing",
        "skills.t2Desc": "Primary 3D modeling engine across 46+ built commercial beverage stores",
        "skills.t3Sub": "Photoreal Rendering",
        "skills.t3Desc": "High-realism materials & lighting that accelerate commercial client sign-off",
        "skills.t4Sub": "Real-Time Visualization",
        "skills.t4Desc": "Fast design iterations and live lighting reviews that shorten feedback loops",
        "skills.t5Sub": "BIM Authoring",
        "skills.t5Desc": "BIM Level 1 certified; 1st & 2nd Prize winner in national BIM competitions",
        "skills.t6Sub": "Detailed 3D Modeling",
        "skills.t6Desc": "Complex showrooms, bespoke furniture forms, and refined interior scenes",
        "skills.secLabel1": "Extended Rendering:",
        "skills.secKjl": "Coohom (Kujiale)",
        "skills.secLabel2": "Post-Production & Decks:",
        "skills.credSeal": "KEY CREDENTIAL",
        "skills.cred1Title": "National BIM Level 1 Certificate",
        "skills.cred1Desc": "National Building Information Modeling professional certification",
        "skills.cred2Title": "National Computer Rank (Level 1)",
        "skills.cred2Desc": "Certified digital office & information processing proficiency",
        "skills.lang1Name": "Cantonese",
        "skills.lang1Tag": "Native · Fluent",
        "skills.lang2Name": "Mandarin",
        "skills.lang2Tag": "PSC Grade 2-B · Professional",
        "skills.lang3Name": "English",
        "skills.lang3Tag": "IELTS 5.5 · HK EMI Master's",

        "exp.stageEyebrow": "04 / WORK EXPERIENCE",
        "exp.stageMotto": "Studio Execution",
        "exp.stageDesc": "Independently led layout planning, 3D modeling, and rendering across 46 built beverage stores.",
        "exp.stageSkip": "Scroll down · Work Experience",
        "exp.chapterChip": "04 / WORK EXPERIENCE",
        "exp.title": "Work Experience",
        "exp.bannerSummary": "High-tempo commercial retail delivery · Sole ownership from brief to 3D sign-off",
        "exp.typeBadge": "Commercial Retail Chain",
        "exp.company": "Guangzhou Hezong Information Development Co., Ltd.",
        "exp.role": "Interior Designer (End-to-End Commercial Beverage Stores)",
        "exp.statUnit": "+",
        "exp.statSub": "Beverage Stores · 100% Built",
        "exp.tag1": "Direct Client Liaison",
        "exp.tag2": "Bar Flow & Space Efficiency",
        "exp.tag3": "SketchUp / 3ds Max 3D",
        "exp.tag4": "D5 / Enscape Commercial Render",
        "exp.tag5": "100% Built Delivery Rate",
        "exp.step1Title": "Client Brief & Site Assessment",
        "exp.step2Title": "Bar Ergonomics & Guest Flow",
        "exp.step3Title": "3D Modeling & Photoreal Renders",
        "exp.step4Title": "Rapid Iteration & Built Delivery",

        "contact.eyebrow": "05 / READY FOR NEXT SPACE",
        "contact.emailLabel": "DIRECT EMAIL",
        "contact.btnInvite": "Send Interview Inquiry",
        "contact.btnCopy": "Copy Email Address",
        "contact.btnPdf": "Export / Print PDF CV",
        "contact.footerName": "Jianhao Zhou",
        "contact.footerRole": "Interior Designer · 46+ Built Commercial Spaces",
        "contact.footerEdu": "Master's Candidate in ATB, Lingnan Univ. HK · B.A. Environmental Design, SEIG",
        "contact.backTop": "Back to Top ↑",

        "modal.pointsHeading": "Design Positioning & Highlights",
        "modal.toolsHeading": "Methods & Software Stack",
        "modal.outcomeLabel": "Outcome",
        "modal.mediaHint": "Click any image to zoom fullscreen",
        "modal.prev": "← Previous",
        "modal.next": "Next →",
        "modal.portfolioLink": "Request Full Drawings & Portfolio PDF ↗"
      },
      html: {
        "home.heroName": 'Jianhao Zhou <span class="hero-en">周健豪</span>',
        "home.heroRole": "Interior Designer · <strong>Commercial Retail</strong> &amp; <strong>Spatial Renovation</strong>",
        "home.heroLead": "Trained in Environmental Design (Interior) and currently pursuing my Master's at Lingnan University, Hong Kong. I have independently taken <strong>46 commercial beverage stores</strong> from client brief and floor planning through 3D modeling and rendering—every single one built—alongside showroom, office, and campus renovations. I hold a <strong>BIM Level 1 certificate</strong> and work fluently across Cantonese, Mandarin, and English. To me, good design isn't just about a pretty render; dimensions have to be exact, the flow has to work, and it has to get built right.",
        "home.kpi1Sub": "<strong>100% built</strong> commercial beverage stores · end-to-end layout, 3D modeling &amp; render sign-off",
        "home.kpi2Sub": "Villa BIM <strong>1st Prize</strong> · ICAD <strong>Int'l Silver</strong> · National &amp; Provincial 2nd Prizes",
        "home.kpi3Sub": "<strong>Lingnan Univ. HK (ATB)</strong> · B.A. Environmental Design, SEIG (<strong>Outstanding Thesis</strong>)",
        "home.kpi4Sub": "Proficient in <strong>CAD / SU / D5 / Enscape / Revit / 3ds Max</strong>",

        "edu.stageDesc": "SEIG · B.A. Environmental Design (Interior)<br>Lingnan University HK · ATB Master's (In Progress)",
        "edu.bannerSummary": "Hong Kong Interdisciplinary Master's<br>Outstanding Interior Design Thesis<br>3-Year Class President &amp; BIM Studio Core",
        "edu.masterSchool": 'Lingnan University <span class="edu-en">Hong Kong</span>',
        "edu.masterDesc": "Integrating creative design, business strategy, and spatial brand experience in an English-medium Hong Kong postgraduate environment—expanding <strong>commercial spatial planning</strong>, <strong>visual storytelling</strong>, and Greater Bay Area design perspective.",

        "proj.stageDesc": "Built Commercial Showroom &amp; Campus Upgrades<br>Spatial &amp; Exhibition Competition Awards<br>National &amp; Specialized BIM Honors",
        "proj.bannerSummary": "4 Spatial &amp; BIM Competition Awards · 2 Built Projects<br>Click any card for details, certificates &amp; renders",
        "proj.p1Desc": "Translated <strong>Jiangmen Lingnan Diaolou</strong> heritage into an immersive digital-interactive cultural exhibition.",
        "proj.p2Desc": "Revitalized <strong>Conghua Taiping Pedestrian Street</strong>, upgrading storefronts, pedestrian flow, and civic nodes.",
        "proj.p3Desc": "Multi-discipline BIM modeling for <strong>Xinxing School Construction Design</strong> across building &amp; prefab scopes.",
        "proj.p4Desc": "Built a high-precision <strong>Revit</strong> 3D model from CAD plans with exact elevations, stairs, roof, and joints.",
        "proj.p5Desc": "Replanned an existing factory layout, aligning <strong>showroom circulation, offices, 3D modeling &amp; built delivery</strong>.",
        "proj.p6Desc": "Renovated Mingde Plaza &amp; stilt-floor commons via <strong>accurate as-built modeling</strong> to revive campus gathering.",

        "skills.stageDesc": "Tactile Material Mastery<br>CAD / SU / D5 / Revit Full Stack<br>National BIM Level 1 Certified",
        "skills.bannerSummary": "Commercial Spatial Stack &amp; BIM Level 1<br>End-to-End 3D Modeling, Rendering &amp; CAD<br>Greater Bay Area Trilingual Communication",
        "skills.credHeading": "Certifications <span>CREDENTIALS</span>",
        "skills.langHeading": "Trilingual Fluency <span>LANGUAGES</span>",

        "exp.highlightCopy": "Serving fast-paced F&amp;B retail clients with sole ownership from <strong>briefing and site evaluation</strong> to <strong>floor-plan zoning, 3D modeling, photoreal rendering, and final sign-off</strong>—delivering all 46 beverage stores to completion.",
        "exp.step1Desc": "Aligned directly with brand goals, budget, structural grids, MEP constraints, and as-built dimensions to set a <strong>buildable direction</strong>.",
        "exp.step2Desc": "Balanced drink-prep efficiency with ordering/pickup flow across <strong>bar stations, back-of-house storage, and guest seating</strong>.",
        "exp.step3Desc": "Delivered <strong>accurate 3D models and photoreal material/lighting renders</strong> showcasing storefront identity and interior ambiance.",
        "exp.step4Desc": "Responded rapidly to client revisions and site coordination, refining elevations and details to achieve <strong>46 / 46 built stores</strong>.",

        "contact.title": "Ready to join your team and<br>craft your next built space.",
        "contact.note": "Actively seeking <strong>Interior Designer / Commercial Spatial Designer</strong> roles. Reach out anytime to request the <strong>full high-res portfolio PDF, retail &amp; showroom render sets</strong>, or to schedule an interview."
      },
      aria: {
        "puzzle.canvas": "6-chapter architectural jigsaw puzzle overview",
        "topbar.brand": "Jianhao Zhou, back to top",
        "topbar.nav": "Primary navigation",
        "topbar.langGroup": "Language switcher",
        "topbar.copyEmail": "Copy contact email",
        "topbar.exportPdf": "Export or print PDF resume",
        "topbar.mobileMenu": "Toggle navigation menu",
        "mobile.nav": "Mobile navigation",
        "rail.aside": "Chapter index rail",
        "rail.home": "Overview",
        "rail.education": "Education",
        "rail.projects": "Projects",
        "rail.skills": "Skills",
        "rail.experience": "Experience",
        "rail.contact": "Contact",
        "home.bento": "Key strengths overview",
        "edu.honors": "Key honors and awards",
        "proj.filters": "Filter projects by category",
        "proj.p1Card": "View project details: 13th NCDA National Digital Art & Design Awards (2nd Prize)",
        "proj.p2Card": "View project details: 4th ICAD International Youth Art & Design Competition (Silver)",
        "proj.p3Card": "View project details: 7th Modeling Master Cup National BIM Competition (2nd Prize)",
        "proj.p4Card": "View project details: Villa BIM Modeling Competition (1st Prize)",
        "proj.p5Card": "View project details: Furniture Factory Showroom & Office Renovation",
        "proj.p6Card": "View project details: Campus Stilt Floor & Mingde Plaza Renovation",
        "exp.heroStat": "46 commercial beverage store projects 100 percent built",
        "exp.workflow": "Core end-to-end delivery workflow",
        "modal.close": "Close project details",
        "lightbox.dialog": "High-resolution image preview",
        "lightbox.close": "Close preview"
      },
      title: {
        "home.emailChip": "Click to copy email"
      },
      caption: {
        "home.char": "00 · Concept to Built — On-site spatial measurement",
        "home.art": "PLATE 00 · Design Begins with Understanding — Commercial light & proportion study",
        "edu.char": "01 · Continuous Growth — Massing model study & interdisciplinary learning",
        "edu.art": "PLATE 01 · Spatial Study — Perspective sketches, architectural monographs & models",
        "proj.char": "02 · Spaces Tell Stories — Hand-crafting architectural & BIM models",
        "proj.art": "PLATE 02 · Lingnan Diaolou & Sunken Courtyard Exhibition Model",
        "skills.char": "03 · Craft in Every Detail — Comparing stone, timber & glass material swatches",
        "skills.art": "PLATE 03 · Material Palette — Travertine, timber louvers, fluted glass & terracotta",
        "exp.char": "04 · Work Experience — 3D modeling & rendering refinement at the studio desk",
        "exp.art": "PLATE 04 · Commercial Tea Bar Axonometric — Bar ergonomics & material execution"
      },
      alt: {
        "home.m1": "Watercolor illustration of an interior designer measuring a space with a tape measure (retracted)",
        "home.m2": "Watercolor illustration of an interior designer extending a tape measure (mid extension)",
        "home.m3": "Watercolor illustration of an interior designer measuring full span with a tape measure",
        "home.art": "Architectural watercolor illustration of warm timber arches and sunlit commercial tea interior",
        "edu.char": "Watercolor illustration of a designer studying wooden spatial massing models and architectural elevations",
        "edu.art": "Watercolor still life of architectural perspective sketchbooks, books, and timber-glass models",
        "proj.char": "Watercolor illustration of a designer assembling a brick-and-timber Lingnan courtyard model",
        "proj.art": "Architectural watercolor model blending Lingnan Diaolou heritage with a modern terraced courtyard",
        "skills.char": "Watercolor illustration of a designer comparing travertine and timber swatches with a scale ruler",
        "skills.art": "Watercolor material palette featuring travertine, timber louvers, fluted glass, terracotta, and linen",
        "exp.char": "Watercolor illustration of a designer working on 3D interior wireframe models at a studio desk",
        "exp.art": "Axonometric watercolor cutaway of a modern specialty beverage store interior"
      },
      href: {
        "mailto.interview": mailtoHref("Interview Inquiry - Jianhao Zhou (Interior Designer)"),
        "mailto.portfolio": mailtoHref("Full Portfolio Request - Jianhao Zhou")
      },
      projects: [
        {
          id: "ncda",
          eyebrow: "01 / EXHIBITION DESIGN",
          badge: "2nd Prize · Provincial",
          title: "13th NCDA National College Digital Art & Design Awards",
          summary: "Award-winning entry \"Time Shuttle\" — Jiangmen Diaolou Art Experience Pavilion (Human Habitat Planning & Design track). Reimagined Lingnan Diaolou heritage through digital-interactive exhibition design, translating vernacular architecture, defensive structures, and historical functions into an immersive spatial narrative.",
          points: [
            "Distilled Jiangmen Diaolou facade proportions, arched motifs, and defensive tectonics into a contemporary gallery spatial order.",
            "Integrated interactive digital installations to make traditional Lingnan architectural heritage intuitive and engaging for modern visitors.",
            "Balanced exhibition circulation and atmospheric lighting to strengthen narrative continuity and visitor participation."
          ],
          tools: ["Spatial Narrative", "Interactive Exhibition", "SketchUp", "D5 Render", "Photoshop"],
          outcome: "2nd Prize, Guangdong Region — 13th NCDA Awards (Aug 2025)",
          media: [
            {
              src: "./assets/cert-ncda.jpg",
              alt: "2025 13th NCDA Guangdong 2nd Prize Certificate — Jianhao Zhou, Time Shuttle Jiangmen Diaolou Art Experience Pavilion",
              caption: "2025 NCDA Guangdong 2nd Prize Certificate · \"Time Shuttle\" Jiangmen Diaolou Art Experience Pavilion"
            }
          ]
        },
        {
          id: "icad",
          eyebrow: "02 / URBAN COMMERCIAL STREET",
          badge: "★ Int'l Silver Award",
          title: "4th ICAD International Contemporary Youth Art & Design Competition",
          summary: "Award-winning entry \"Urban Connection — Renovation of Taiping Commercial Pedestrian Street, Conghua\". Grounded in the existing streetscape and commercial operations of Taiping Street in Conghua, Guangzhou, systematically revitalizing pedestrian-scale vibrancy and visual identity.",
          points: [
            "Surveyed existing site conditions to diagnose pedestrian bottlenecks, underused gathering pockets, and fragmented storefront frontages.",
            "Applied micro-interventions and upgraded street furniture to elevate daytime walkability and evening commercial vitality.",
            "Balanced local neighborhood memory with contemporary retail experience to foster a more inviting community commercial corridor."
          ],
          tools: ["Urban Renewal", "Commercial Streetscape", "AutoCAD", "SketchUp", "Enscape / Lumion"],
          outcome: "Silver Award — 4th ICAD International Competition (Aug 2024)",
          media: [
            {
              src: "./assets/cert-icad.jpg",
              alt: "4th ICAD International Silver Award Certificate — Jianhao Zhou, Urban Connection Conghua Taiping Commercial Pedestrian Street Renovation",
              caption: "4th ICAD International Silver Award Certificate · \"Urban Connection\" Taiping Commercial Street Renovation"
            }
          ]
        },
        {
          id: "bim-master",
          eyebrow: "03 / MULTI-DISCIPLINE BIM",
          badge: "2nd Prize · National",
          title: "7th \"Modeling Master Cup\" National BIM Modeling Competition (2024)",
          summary: "Award-winning project \"Xinxing School Construction Project Design\". Executed high-precision multi-discipline Building Information Modeling across public architecture, building engineering, transit/municipal, and prefabricated scopes.",
          points: [
            "Built a systematic architectural, structural, and specialty-component BIM model for Xinxing School in strict compliance with competition drawing standards.",
            "Applied standardized modeling workflows and spatial logic across building, transit, municipal, and prefabricated construction disciplines.",
            "Strengthened parametric component accuracy and drawing cross-checking—providing a solid technical foundation for interior construction delivery."
          ],
          tools: ["Revit", "AutoCAD", "BIM Standards", "Prefab & Multi-Discipline"],
          outcome: "National 2nd Prize — 7th Modeling Master Cup BIM Competition (Jun 2024)",
          media: [
            {
              src: "./assets/cert-bim-master.jpg",
              alt: "2024 7th Modeling Master Cup National BIM Competition 2nd Prize Certificate — Jianhao Zhou, Xinxing School Construction Project Design",
              caption: "2024 7th Modeling Master Cup National BIM 2nd Prize Certificate · Xinxing School Construction Project Design"
            }
          ]
        },
        {
          id: "villa-bim",
          eyebrow: "04 / ARCHITECTURAL BIM",
          badge: "★ 1st Prize",
          title: "Villa BIM Modeling Competition (Hongwa Tech)",
          summary: "Competed in the Villa BIM Modeling Competition hosted by Shanghai Hongwa Information Technology Co., Ltd. Authored a complete, high-precision Revit 3D information model directly from architectural drawings, winning 1st Prize for massing accuracy, elevations, fenestration, and drawing fidelity.",
          points: [
            "Accurately interpreted architectural floor plans, elevations, and sections to construct a complete residential Revit model.",
            "Strictly controlled interior/exterior dimensions, stair geometry, and roof junction details with zero geometric clashes.",
            "Produced clean standard views and clear spatial documentation, earning 1st Prize for completeness and precision."
          ],
          tools: ["Revit", "AutoCAD", "BIM Authoring", "Detail Coordination"],
          outcome: "1st Prize — Hongwa Tech Villa BIM Modeling Competition (Jan 2024)",
          media: [
            {
              src: "./assets/cert-villa-bim.jpg",
              alt: "Hongwa Tech Villa BIM Modeling Competition 1st Prize Certificate — Jianhao Zhou",
              caption: "Hongwa Tech Villa BIM Modeling Competition 1st Prize Certificate (Jan 2024)"
            }
          ]
        },
        {
          id: "furniture-showroom",
          eyebrow: "05 / COMMERCIAL INTERIOR",
          badge: "Built Project",
          title: "Furniture Factory Showroom & Office Renovation",
          summary: "Commissioned real-world commercial interior project. Re-zoned an existing factory premises into an integrated product showroom and workplace, delivering 3D modeling, photoreal visualizations, and built completion.",
          points: [
            "Aligned closely with the client's furniture product lines and daily reception workflows to restructure floor-plan circulation and zoning.",
            "Balanced focal product display lighting with practical office ergonomics, optimizing material contrasts and spatial rhythm.",
            "Communicated design intent clearly via 3D models and high-fidelity renders to support smooth on-site execution."
          ],
          tools: ["AutoCAD", "SketchUp", "3ds Max", "D5 Render / Enscape", "Built Delivery"],
          outcome: "Client-approved and completed commercial interior delivery"
        },
        {
          id: "campus-plaza",
          eyebrow: "06 / PUBLIC RENOVATION",
          badge: "Built Project",
          title: "Campus Teaching Building Stilt Floor & Plaza Renovation",
          summary: "Renovated the existing stilt-floor commons and Mingde Plaza public realm of a university teaching building. Built an accurate as-built digital model first, then reactivated the space for student exchange, exhibitions, and shaded rest.",
          points: [
            "Modeled existing column grids, entrance steps, and Mingde Plaza context accurately from on-site measurements.",
            "Reorganized circulation, cultural display walls, and shaded seating around daily student and faculty rhythms.",
            "Delivered multi-angle photoreal renovation renders that secured review approval and guided built completion."
          ],
          tools: ["As-Built Modeling", "Adaptive Renovation", "SketchUp", "Enscape / Lumion", "Photoshop"],
          outcome: "Completed campus public space renovation",
          mediaTitle: "Renovation Renderings",
          media: [
            {
              src: "./assets/proj-campus-2.jpg",
              alt: "Campus stilt floor renovation render: Mingde Plaza teaching building front facade and cultural display wall",
              captionTitle: "Mingde Plaza — Front Elevation",
              captionSub: "Main entrance steps & stilt-floor cultural display wall render",
              caption: "Mingde Plaza Front Elevation — Main entrance steps & stilt-floor cultural display wall render"
            },
            {
              src: "./assets/proj-campus-1.jpg",
              alt: "Campus stilt floor renovation render: Mingde Plaza teaching building rear facade and open stilt commons",
              captionTitle: "Mingde Plaza — Rear Elevation",
              captionSub: "Entrance stairs & open ventilated stilt-floor commons render",
              caption: "Mingde Plaza Rear Elevation — Entrance stairs & open ventilated stilt-floor commons render"
            }
          ]
        }
      ]
    }
  };

  global.CV_I18N = {
    defaultLang: "zh-Hans",
    supported: ["zh-Hans", "zh-Hant", "en"],
    normalize: function (raw) {
      if (!raw) return "zh-Hans";
      var s = String(raw).trim().toLowerCase();
      if (s === "en" || s.indexOf("en-") === 0 || s === "english") return "en";
      if (s === "zh-hant" || s === "zh-hk" || s === "zh-tw" || s === "zh-mo" || s === "tc" || s === "hk" || s === "tw" || s === "hant") return "zh-Hant";
      if (s === "zh-hans" || s === "zh-cn" || s === "zh-sg" || s === "sc" || s === "cn" || s === "zh" || s === "hans") return "zh-Hans";
      return "zh-Hans";
    },
    langs: LANGS
  };
}(window));
