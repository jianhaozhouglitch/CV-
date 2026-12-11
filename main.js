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
      summary: "围绕岭南碉楼文化遗产展开数字互动展陈空间设计，将传统建筑风格、防御结构特征与历史使用功能转化为当代观众可感知的沉浸式展览体验。",
      points: [
        "提炼碉楼立面比例、拱券语汇与防御性空间特色，转译为当代展陈空间的结构秩序。",
        "结合现代数字科技与互动展览装置，降低大众理解传统建筑文化的门槛。",
        "兼顾观展流线组织与沉浸氛围营造，增强展区叙事连续性与互动参与感。"
      ],
      tools: ["空间叙事", "互动展陈", "SketchUp", "D5 Render", "Photoshop"],
      outcome: "第十三届 NCDA 省赛二等奖"
    },
    {
      id: "icad",
      eyebrow: "02 / URBAN COMMERCIAL STREET",
      badge: "★ 国际赛银奖",
      title: "第四届 ICAD 国际当代青年美术设计大赛",
      summary: "参与广州市从化区太平商业步行街优化改造设计，立足既有街区风貌与商业运营需求，系统提升步行尺度的空间活力与视觉识别度。",
      points: [
        "基于从化太平商业步行街现状调研，梳理人行动线、节点滞留空间与沿街商业界面问题。",
        "通过节点微更新与公共设施优化，改善街区步行舒适度与夜间商业氛围。",
        "平衡在地文化延续与现代商业消费体验，打造更具吸引力的社区商业步行街。"
      ],
      tools: ["城市更新", "商业步行街改造", "AutoCAD", "SketchUp", "Enscape / Lumion"],
      outcome: "第四届 ICAD 国际当代青年美术设计大赛 银奖"
    },
    {
      id: "villa-bim",
      eyebrow: "03 / ARCHITECTURAL BIM",
      badge: "★ 一等奖",
      title: "小别墅 BIM 建模大赛",
      summary: "运用 Revit 根据项目原始平面图完整搭建小别墅建筑信息模型，在体块关系、空间标高、门窗构件及图纸一致性方面斩获一等奖。",
      points: [
        "准确识读建筑平面图与立剖面关系，高效构建完整的小别墅 Revit 信息模型。",
        "细致把控建筑内外空间尺度、楼梯与屋面节点构造，确保模型几何严谨无冲突。",
        "输出规范视图与清晰的空间表达，以高完成度与精度获评竞赛一等奖。"
      ],
      tools: ["Revit", "AutoCAD", "建筑信息模型", "节点深化"],
      outcome: "小别墅 BIM 建模大赛 一等奖"
    },
    {
      id: "bim-master",
      eyebrow: "04 / MULTI-DISCIPLINE BIM",
      badge: "全国二等奖",
      title: "第六届“BIM 建模大师”杯全国建筑信息模型大赛",
      summary: "围绕房建、轨道交通、市政与装配式等多元工程方向开展建筑信息模型竞赛，全面锻炼高精度的多专业构件搭建与信息协同能力。",
      points: [
        "依据竞赛图纸规范完成建筑、结构及专项构件的系统化 BIM 信息模型搭建。",
        "熟悉房建、轨道交通、市政与装配式方向的建模标准与空间逻辑。",
        "强化模型准确度、构件参数化表达及工程图纸校核能力，为实际室内落地奠定技术支撑。"
      ],
      tools: ["Revit", "AutoCAD", "BIM 建模规范", "装配式与房建协同"],
      outcome: "第六届“BIM 建模大师”杯全国大赛 二等奖"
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
      summary: "针对校园教学楼架空层存量公共空间实施翻新改造，以精准建模还原场地现状为基础，重新激活师生交流、休憩与活动复合功能并实现落地。",
      points: [
        "结合现场实测精准建模还原教学楼架空层柱网结构与周边广场现状。",
        "围绕师生课余通行、交流研讨与遮阴休憩需求，优化空间功能布局与视觉氛围。",
        "输出直观的改造前后效果呈现，助力方案评审通过并顺利完成项目落地。"
      ],
      tools: ["现状建模还原", "存量空间改造", "SketchUp", "Enscape / Lumion", "Photoshop"],
      outcome: "校园公共空间改造项目落地"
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
      liveUrl: "https://jianhaozhouglitch.github.io/Blue-symbiosis/",
      liveLabel: "在线体验蔚蓝共生计划 ↗"
    }
  ];

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  var root = document.documentElement;
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var topbar = document.getElementById("topbar");
  var progressBar = document.getElementById("progressBar");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".main-nav a"));
  var navIndicator = document.getElementById("navIndicator");
  var railDots = Array.prototype.slice.call(document.querySelectorAll(".rail-dot"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-section]"));
  var dockSectionEls = Array.prototype.slice.call(document.querySelectorAll("[data-dock-section]"));
  var toastEl = document.getElementById("toast");

  function smootherstep(t) {
    var c = Math.max(0, Math.min(1, t));
    return c * c * c * (c * (c * 6 - 15) + 10);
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
      initialized: false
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
      applyDockVars(item, item.curP);
    });
  }

  function applyDockVars(item, p) {
    var clamped = Math.max(0, Math.min(1, p));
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
    item.sec.classList.toggle("is-stage-active", clamped < 0.35);
    item.sec.classList.toggle("is-docked", clamped >= 0.72);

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
    sections.forEach(function (sec) {
      var rgb = (sec.getAttribute("data-bg") || "248,236,220").split(",").map(Number);
      var top = sec.offsetTop;
      var h = sec.offsetHeight;
      var enterY = top + Math.min(h * 0.18, vh * 0.24);
      var exitY = top + Math.max(h * 0.22, h - vh * 0.32);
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

  function computeTargetViewportColors() {
    var sy = window.scrollY;
    var vh = window.innerHeight || 800;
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

  function tick() {
    var colorLerp = reducedMotion ? 1 : 0.085;
    var dockLerp = reducedMotion ? 1 : 0.16;
    var diff = 0;

    for (var i = 0; i < 3; i++) {
      var dt = tgtTop[i] - curTop[i];
      var dm = tgtMid[i] - curMid[i];
      var db = tgtBot[i] - curBot[i];
      curTop[i] += dt * colorLerp;
      curMid[i] += dm * colorLerp;
      curBot[i] += db * colorLerp;
      diff += Math.abs(dt) + Math.abs(dm) + Math.abs(db);
    }

    var pDiff = targetProgress - currentProgress;
    currentProgress += pDiff * (reducedMotion ? 1 : 0.16);
    diff += Math.abs(pDiff) * 100;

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

    root.style.setProperty("--bg-top", formatRgbTriplet(curTop));
    root.style.setProperty("--bg-mid", formatRgbTriplet(curMid));
    root.style.setProperty("--bg-bot", formatRgbTriplet(curBot));

    if (themeMeta) {
      themeMeta.setAttribute("content", rgbToHex(curTop));
    }

    if (progressBar) {
      progressBar.style.transform = "scaleX(" + currentProgress.toFixed(4) + ")";
    }

    if (diff > 0.10) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function scheduleTick() {
    var sy = window.scrollY;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetProgress = Math.max(0, Math.min(1, sy / maxScroll));
    computeTargetViewportColors();

    dockItems.forEach(function (item) {
      item.tgtP = reducedMotion
        ? 1
        : Math.max(0, Math.min(1, (sy - item.startScrollY) / item.runwayPx));
    });

    if (topbar) {
      topbar.classList.toggle("is-scrolled", sy > 20);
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
    var scrollPos = window.scrollY + window.innerHeight * 0.36;
    var current = sections[0] ? sections[0].getAttribute("data-section") : "home";
    for (var i = 0; i < sections.length; i++) {
      if (scrollPos >= sections[i].offsetTop) {
        current = sections[i].getAttribute("data-section");
      }
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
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

      rebuildDockMetrics();
      rebuildColorAnchors();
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

  function openLightbox(src, caption) {
    lastFocusedEl = document.activeElement;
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
    document.body.classList.remove("has-modal");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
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
  var mobileMenuBtn = document.getElementById("mobileMenuBtn");
  var mobileDrawer = document.getElementById("mobileDrawer");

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
      closeProjectModal();
      closeLightbox();
      setDrawerOpen(false);
    } else if (projectModal && projectModal.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderProjectModal(activeProjectIndex - 1);
      if (e.key === "ArrowRight") renderProjectModal(activeProjectIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     10. Event Wiring & Initial Sync
     ------------------------------------------------------------------------ */
  function onScroll() {
    scheduleTick();
    updateScrollSpy();
  }

  function onResize() {
    rebuildDockMetrics();
    rebuildColorAnchors();
    scheduleTick();
    updateScrollSpy();
    var currentLink = document.querySelector('.main-nav a[data-nav="' + activeSectionId + '"]');
    if (currentLink) positionNavIndicator(currentLink);
    if (window.innerWidth > 980) setDrawerOpen(false);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("load", onResize);

  // Also re-measure once web fonts finish loading so heights & offsets stay pixel-exact
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(onResize);
  }

  rebuildDockMetrics();
  rebuildColorAnchors();
  scheduleTick();
  updateScrollSpy();
  var initialLink = document.querySelector(".main-nav a.is-active");
  if (initialLink) {
    window.requestAnimationFrame(function () {
      positionNavIndicator(initialLink);
    });
  }
}());
