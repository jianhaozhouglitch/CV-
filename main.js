(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Project Data (Strictly Grounded in Resume Facts)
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
      eyebrow: "02 / URBAN RENEWAL",
      badge: "银奖",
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
      id: "bim-master",
      eyebrow: "03 / BIM COMPETITION",
      badge: "二等奖",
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
      id: "villa-bim",
      eyebrow: "04 / ARCHITECTURAL MODELING",
      badge: "一等奖",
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
      id: "furniture-showroom",
      eyebrow: "05 / COMMERCIAL INTERIOR",
      badge: "项目落地",
      title: "家具厂展厅与办公区设计",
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
      eyebrow: "06 / CAMPUS RENOVATION",
      badge: "项目落地",
      title: "校园教学楼架空层广场改造",
      summary: "针对校园教学楼架空层存量公共空间实施翻新改造，以精准建模还原场地现状为基础，重新激活师生交流、休憩与活动复合功能并实现落地。",
      points: [
        "结合现场实测精准建模还原教学楼架空层柱网结构与周边广场现状。",
        "围绕师生课余通行、交流研讨与遮阴休憩需求，优化空间功能布局与视觉氛围。",
        "输出直观的改造前后效果呈现，助力方案评审通过并顺利完成项目落地。"
      ],
      tools: ["现状建模还原", "存量空间改造", "SketchUp", "Enscape / Lumion", "Photoshop"],
      outcome: "校园公共空间改造项目落地"
    }
  ];

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  var root = document.documentElement;
  var topbar = document.getElementById("topbar");
  var progressBar = document.getElementById("progressBar");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".main-nav a"));
  var navIndicator = document.getElementById("navIndicator");
  var railDots = Array.prototype.slice.call(document.querySelectorAll(".rail-dot"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-section]"));
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var bridges = Array.prototype.slice.call(document.querySelectorAll("[data-bridge]"));
  var glowOne = document.querySelector(".ambient-glow--one");
  var glowTwo = document.querySelector(".ambient-glow--two");
  var toastEl = document.getElementById("toast");

  /* ------------------------------------------------------------------------
     1. Smooth Scroll Engine: Continuous Background Tone + Parallax + Progress
     ------------------------------------------------------------------------ */
  var sectionColors = sections.map(function (sec) {
    var parts = (sec.getAttribute("data-bg") || "246,243,236").split(",").map(Number);
    return { el: sec, rgb: parts };
  });

  var currentBg = sectionColors.length ? sectionColors[0].rgb.slice() : [246, 243, 236];
  var targetBg = currentBg.slice();
  var currentProgress = 0;
  var targetProgress = 0;
  var smoothScrollY = window.scrollY;
  var targetScrollY = window.scrollY;
  var rafId = null;

  function computeTargetColor() {
    if (!sectionColors.length) return;
    var anchorY = window.scrollY + window.innerHeight * 0.45;
    var centers = sectionColors.map(function (item) {
      return item.el.offsetTop + Math.min(item.el.offsetHeight * 0.35, window.innerHeight * 0.5);
    });

    if (anchorY <= centers[0]) {
      targetBg = sectionColors[0].rgb.slice();
      return;
    }
    var lastIdx = centers.length - 1;
    if (anchorY >= centers[lastIdx]) {
      targetBg = sectionColors[lastIdx].rgb.slice();
      return;
    }

    for (var i = 0; i < lastIdx; i++) {
      if (anchorY >= centers[i] && anchorY <= centers[i + 1]) {
        var span = Math.max(1, centers[i + 1] - centers[i]);
        var t = (anchorY - centers[i]) / span;
        // Smoothstep curve for buttery color transitions between chapters
        var s = t * t * (3 - 2 * t);
        var a = sectionColors[i].rgb;
        var b = sectionColors[i + 1].rgb;
        targetBg = [
          a[0] + (b[0] - a[0]) * s,
          a[1] + (b[1] - a[1]) * s,
          a[2] + (b[2] - a[2]) * s
        ];
        return;
      }
    }
  }

  function updateParallaxAndBridges() {
    if (reducedMotion) return;
    var vh = window.innerHeight || 1;
    var isDesktop = window.innerWidth > 960;
    var scrollLag = targetScrollY - smoothScrollY;

    parallaxEls.forEach(function (el) {
      if (!isDesktop) {
        el.style.transform = "";
        return;
      }
      var rect = el.getBoundingClientRect();
      var visualTop = rect.top + scrollLag;
      var centerOffset = (visualTop + rect.height * 0.5 - vh * 0.5) / vh;
      var clamped = Math.max(-1, Math.min(1, centerOffset));
      var strength = parseFloat(el.getAttribute("data-parallax")) || 0.14;
      var shiftY = clamped * -28 * (strength / 0.15);
      var scale = 1 - Math.abs(clamped) * 0.022;
      el.style.transform = "translate3d(0, " + shiftY.toFixed(2) + "px, 0) scale(" + scale.toFixed(4) + ")";
    });

    bridges.forEach(function (bridge) {
      var quote = bridge.querySelector(".bridge-quote");
      if (!quote) return;
      var rect = bridge.getBoundingClientRect();
      var visualTop = rect.top + scrollLag;
      var norm = (visualTop + rect.height * 0.5 - vh * 0.5) / (vh * 0.65);
      var clamped = Math.max(-1, Math.min(1, norm));
      var opacity = Math.max(0.32, 1 - Math.abs(clamped) * 0.64);
      var tx = clamped * 14;
      quote.style.opacity = opacity.toFixed(3);
      quote.style.transform = "translate3d(" + tx.toFixed(1) + "px, 0, 0)";
    });

    if (glowOne && glowTwo) {
      glowOne.style.transform = "translate3d(" + (-currentProgress * 60).toFixed(1) + "px, " + (currentProgress * 90).toFixed(1) + "px, 0)";
      glowTwo.style.transform = "translate3d(" + (currentProgress * 70).toFixed(1) + "px, " + (-currentProgress * 70).toFixed(1) + "px, 0)";
    }
  }

  function tick() {
    var lerp = reducedMotion ? 1 : 0.11;
    var diff = 0;

    for (var i = 0; i < 3; i++) {
      var d = targetBg[i] - currentBg[i];
      currentBg[i] += d * lerp;
      diff += Math.abs(d);
    }

    var pDiff = targetProgress - currentProgress;
    currentProgress += pDiff * (reducedMotion ? 1 : 0.16);
    diff += Math.abs(pDiff) * 100;

    var sDiff = targetScrollY - smoothScrollY;
    smoothScrollY += sDiff * (reducedMotion ? 1 : 0.15);
    diff += Math.abs(sDiff) * 0.25;

    root.style.setProperty("--bg-r", Math.round(currentBg[0]));
    root.style.setProperty("--bg-g", Math.round(currentBg[1]));
    root.style.setProperty("--bg-b", Math.round(currentBg[2]));

    if (progressBar) {
      progressBar.style.transform = "scaleX(" + currentProgress.toFixed(4) + ")";
    }

    updateParallaxAndBridges();

    if (diff > 0.08) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      smoothScrollY = targetScrollY;
      rafId = null;
    }
  }

  function scheduleTick() {
    targetScrollY = window.scrollY;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetProgress = Math.max(0, Math.min(1, targetScrollY / maxScroll));
    computeTargetColor();

    if (topbar) {
      topbar.classList.toggle("is-scrolled", targetScrollY > 24);
    }

    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  /* ------------------------------------------------------------------------
     2. Sliding Topbar Indicator & Scroll-Spy
     ------------------------------------------------------------------------ */
  var activeSectionId = "home";

  function positionNavIndicator(link) {
    if (!navIndicator || !link) return;
    if (window.innerWidth <= 960) {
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

  function updateScrollSpy() {
    var scrollPos = window.scrollY + window.innerHeight * 0.36;
    var current = sections[0] ? sections[0].getAttribute("data-section") : "home";
    for (var i = 0; i < sections.length; i++) {
      if (scrollPos >= sections[i].offsetTop) {
        current = sections[i].getAttribute("data-section");
      }
    }
    // Bottom of page ensures final contact chapter highlights smoothly
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      current = "contact";
    }
    setActiveSection(current);
  }

  /* ------------------------------------------------------------------------
     3. Reveal Choreography & Metric Counter
     ------------------------------------------------------------------------ */
  function animateCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target) || reducedMotion) {
      el.textContent = target;
      return;
    }
    var duration = 950;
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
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
     4. Project Category Filtering
     ------------------------------------------------------------------------ */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var projectCards = Array.prototype.slice.call(document.querySelectorAll(".project-card"));

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      projectCards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        var show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.classList.add("is-visible");
        }
      });
      scheduleTick();
    });
  });

  /* ------------------------------------------------------------------------
     5. Project Detail Modal
     ------------------------------------------------------------------------ */
  var projectModal = document.getElementById("projectModal");
  var modalEyebrow = document.getElementById("modalEyebrow");
  var modalBadge = document.getElementById("modalBadge");
  var modalTitle = document.getElementById("modalTitle");
  var modalSummary = document.getElementById("modalSummary");
  var modalPoints = document.getElementById("modalPoints");
  var modalTools = document.getElementById("modalTools");
  var modalOutcome = document.getElementById("modalOutcome");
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
    card.addEventListener("click", function () { openProjectModal(id); });
    card.addEventListener("keydown", function (e) {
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
     6. Illustration Lightbox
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
     7. Mobile Drawer, Clipboard Copy, Print & Keyboard Shortcuts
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
     8. Event Wiring & Initial Sync
     ------------------------------------------------------------------------ */
  function onScroll() {
    scheduleTick();
    updateScrollSpy();
  }

  function onResize() {
    scheduleTick();
    updateScrollSpy();
    var currentLink = document.querySelector('.main-nav a[data-nav="' + activeSectionId + '"]');
    if (currentLink) positionNavIndicator(currentLink);
    if (window.innerWidth > 960) setDrawerOpen(false);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("load", onResize);

  // Initial pass
  scheduleTick();
  updateScrollSpy();
  var initialLink = document.querySelector(".main-nav a.is-active");
  if (initialLink) {
    window.requestAnimationFrame(function () {
      positionNavIndicator(initialLink);
    });
  }
}());
