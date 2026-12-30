$(function () {
  "use strict";

  /* ======================================================================
     1. OFFLINE-SAFE .WEBP THUMBNAIL & LOGO GENERATOR
     ====================================================================== */
  const webpMeta = {
    studentCopy: {
      file: "images/student-copy.webp",
      label: "STUDENT B&W",
      sub: "৳2 | ৳3–4",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "A4",
    },
    studentColor: {
      file: "images/student-color.webp",
      label: "STUDENT COLOR",
      sub: "৳7 1-SIDE",
      bg: "#e9f5db",
      fg: "#2d6a4f",
      icon: "৳7",
    },
    assignment120: {
      file: "images/assignment-120gsm.webp",
      label: "120 GSM COVER",
      sub: "৳25–৳35",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "120G",
    },
    studentAdmit: {
      file: "images/student-admit.webp",
      label: "ADMIT / RESULT",
      sub: "৳20 | ৳30",
      bg: "#fff3cd",
      fg: "#664d03",
      icon: "ID",
    },
    bwCopy: {
      file: "images/bw-photocopy.webp",
      label: "B&W COPY A4",
      sub: "৳3 | ৳5",
      bg: "#edf2ef",
      fg: "#10241b",
      icon: "CPY",
    },
    bwPrint: {
      file: "images/bw-print.webp",
      label: "B&W PRINT A4",
      sub: "৳5 | ৳7–8",
      bg: "#e6efe9",
      fg: "#1b4332",
      icon: "PRT",
    },
    bwPrint80: {
      file: "images/bw-print-80g.webp",
      label: "OFFICIAL A4",
      sub: "৳10 | ৳15",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "80G",
    },
    legalBw: {
      file: "images/legal-bw.webp",
      label: "LEGAL B&W",
      sub: "৳5 | ৳8",
      bg: "#e2ece6",
      fg: "#10241b",
      icon: "LGL",
    },
    colorPrint: {
      file: "images/color-print.webp",
      label: "COLOR A4",
      sub: "৳10 | ৳15",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "CLR",
    },
    colorHeavy: {
      file: "images/color-heavy.webp",
      label: "HEAVY A4",
      sub: "৳15–35",
      bg: "#cce3de",
      fg: "#1b4332",
      icon: "HD",
    },
    legalColor: {
      file: "images/legal-color.webp",
      label: "LEGAL COLOR",
      sub: "৳15–20",
      bg: "#eaf4f4",
      fg: "#1b4332",
      icon: "L-C",
    },
    photo4Copy: {
      file: "images/passport-4r-4pcs.webp",
      label: "4R 4 PCS",
      sub: "৳40",
      bg: "#dbeafe",
      fg: "#1e3a8a",
      icon: "4R",
    },
    photoA4Sheet: {
      file: "images/passport-a4-20pcs.webp",
      label: "A4 20 PCS",
      sub: "৳100",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "20x",
    },
    photoStamp: {
      file: "images/stamp-4r-6pcs.webp",
      label: "STAMP 6 PCS",
      sub: "৳30–40",
      bg: "#e0f2fe",
      fg: "#0c4a6e",
      icon: "6x",
    },
    photoA4Glossy: {
      file: "images/photo-a4-glossy.webp",
      label: "A4 PHOTO",
      sub: "৳80–150",
      bg: "#e9f5db",
      fg: "#1b4332",
      icon: "A4",
    },
    docScan: {
      file: "images/hd-scan.webp",
      label: "HD SCAN",
      sub: "৳10–15",
      bg: "#f1f5f9",
      fg: "#0f172a",
      icon: "PDF",
    },
    lamA4: {
      file: "images/lamination-a4.webp",
      label: "A4 LAM",
      sub: "৳50",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "A4",
    },
    lamId: {
      file: "images/lamination-id.webp",
      label: "ID LAM",
      sub: "৳20",
      bg: "#e9f5db",
      fg: "#1b4332",
      icon: "ID",
    },
    jobApply: {
      file: "images/job-apply.webp",
      label: "JOB APPLY",
      sub: "৳100–120",
      bg: "#e9f5db",
      fg: "#2d6a4f",
      icon: "JOB",
    },
    landTax: {
      file: "images/land-tax.webp",
      label: "LAND TAX",
      sub: "৳150–250",
      bg: "#e9f5db",
      fg: "#1b4332",
      icon: "TAX",
    },
    mutation: {
      file: "images/e-mutation.webp",
      label: "e-MUTATION",
      sub: "৳300–500",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "LND",
    },
    cvModern: {
      file: "images/cv-modern.webp",
      label: "CV DESIGN",
      sub: "৳100–200",
      bg: "#e9f5db",
      fg: "#2d6a4f",
      icon: "CV",
    },
    typingDesk: {
      file: "images/typing-en-bn.webp",
      label: "EN / BN TYPE",
      sub: "৳30 | ৳40–50",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "TYP",
    },
    passportApply: {
      file: "images/epassport-apply.webp",
      label: "NID / PSP",
      sub: "৳100–300",
      bg: "#dcfce7",
      fg: "#14532d",
      icon: "ID",
    },
    admissionApply: {
      file: "images/admission-apply.webp",
      label: "ADMISSION",
      sub: "৳100–150",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "EDU",
    },
    deedTyping: {
      file: "images/deed-typing.webp",
      label: "DEED TYPE",
      sub: "৳100–150",
      bg: "#f1f5f9",
      fg: "#0f172a",
      icon: "LAW",
    },
    cardSimple1: {
      file: "images/card-standard.webp",
      label: "STD CARD",
      sub: "৳500 | ৳700",
      bg: "#f8fafc",
      fg: "#1e293b",
      icon: "1K",
    },
    cardThick: {
      file: "images/card-thick-board.webp",
      label: "HEAVY CARD",
      sub: "৳800 | ৳1,000",
      bg: "#e9f5db",
      fg: "#1b4332",
      icon: "THK",
    },
    cardSpot: {
      file: "images/card-raised-text.webp",
      label: "RAISED TEXT",
      sub: "৳1,200 | ৳1,500",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "3D",
    },
    cardEmbossed: {
      file: "images/card-full-emboss.webp",
      label: "EMBOSSED",
      sub: "৳1,800",
      bg: "#1b4332",
      fg: "#d8f3dc",
      icon: "VIP",
    },
    cashMemo: {
      file: "images/cash-memo-book.webp",
      label: "MEMO & PAD",
      sub: "৳650 | ৳500",
      bg: "#fef9c3",
      fg: "#713f12",
      icon: "MEM",
    },
    clearLFile: {
      file: "images/clear-l-file.webp",
      label: "L-FILE",
      sub: "৳15",
      bg: "#e0f2fe",
      fg: "#0369a1",
      icon: "L",
    },
    buttonFile: {
      file: "images/button-folder.webp",
      label: "BUTTON FILE",
      sub: "৳25",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "BAG",
    },
    whiteEnv: {
      file: "images/white-envelope.webp",
      label: "WHITE ENV",
      sub: "৳5",
      bg: "#f8fafc",
      fg: "#334155",
      icon: "৳5",
    },
    brownEnv: {
      file: "images/brown-envelope.webp",
      label: "BROWN ENV",
      sub: "৳3 | A4 ৳8",
      bg: "#f5ebe0",
      fg: "#5c4033",
      icon: "ENV",
    },
    ballPen: {
      file: "images/ballpen.webp",
      label: "PENS",
      sub: "৳10 | ৳15",
      bg: "#dbeafe",
      fg: "#1e40af",
      icon: "PEN",
    },
    pencilSet: {
      file: "images/pencil-eraser.webp",
      label: "PENCIL SET",
      sub: "৳5–10",
      bg: "#fef9c3",
      fg: "#854d0e",
      icon: "HB",
    },
    noteBook: {
      file: "images/notebook-khata.webp",
      label: "KHATA",
      sub: "৳20/30/50",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "BOOK",
    },
    qrWhatsapp: {
      file: "images/qr-whatsapp.webp",
      label: "WHATSAPP QR",
      sub: "+8801600962535",
      isQr: true,
      color: "#1b4332",
    },
    qrWifi: {
      file: "images/qr-wifi.webp",
      label: "WI-FI QR",
      sub: "AhsanIT_Guest",
      isQr: true,
      color: "#2d6a4f",
    },
    qrPayment: {
      file: "images/qr-bkash.webp",
      label: "PAY QR",
      sub: "bKash",
      isQr: true,
      color: "#10241b",
    },
    qrLocation: {
      file: "images/qr-location.webp",
      label: "MAPS QR",
      sub: "Nayabazar",
      isQr: true,
      color: "#1b4332",
    },
  };

  const imgCache = {};
  function getWebp(key) {
    if (imgCache[key]) return imgCache[key];
    const m = webpMeta[key];
    if (!m) return "";
    const c = document.createElement("canvas");
    c.width = 480;
    c.height = 480;
    const ctx = c.getContext("2d");

    if (m.isQr) {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, 480, 480);
      ctx.fillStyle = m.color;
      const cell = 16,
        margin = 48,
        grid = 24;
      let seed = key
        .split("")
        .reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 7), 0);
      for (let r = 0; r < grid; r++) {
        for (let col = 0; col < grid; col++) {
          if (
            (r < 7 && col < 7) ||
            (r < 7 && col >= grid - 7) ||
            (r >= grid - 7 && col < 7)
          )
            continue;
          seed = (seed * 1103515245 + 12345) & 0x7fffffff;
          if (seed % 100 < 48)
            ctx.fillRect(
              margin + col * cell,
              margin + r * cell,
              cell - 2,
              cell - 2,
            );
        }
      }
      const drawFinder = (x, y) => {
        ctx.fillStyle = m.color;
        ctx.fillRect(x, y, 7 * cell, 7 * cell);
        ctx.fillStyle = "#fff";
        ctx.fillRect(x + cell, y + cell, 5 * cell, 5 * cell);
        ctx.fillStyle = m.color;
        ctx.fillRect(x + 2 * cell, y + 2 * cell, 3 * cell, 3 * cell);
      };
      drawFinder(margin, margin);
      drawFinder(margin + (grid - 7) * cell, margin);
      drawFinder(margin, margin + (grid - 7) * cell);
      ctx.fillStyle = "#fff";
      ctx.fillRect(156, 204, 168, 72);
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 4;
      ctx.strokeRect(156, 204, 168, 72);
      ctx.fillStyle = m.color;
      ctx.font = "bold 18px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(m.label, 240, 236);
      ctx.font = "bold 14px Inter, sans-serif";
      ctx.fillText(m.sub, 240, 260);
    } else {
      const g = ctx.createLinearGradient(0, 0, 480, 480);
      g.addColorStop(0, "#fff");
      g.addColorStop(1, m.bg);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 480, 480);
      ctx.fillStyle = "#1b4332";
      ctx.fillRect(0, 0, 480, 56);
      ctx.fillStyle = "#d8f3dc";
      ctx.font = "700 16px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("AHSAN IT • NAYABAZAR", 24, 34);
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.roundRect(54, 96, 372, 250, 22);
      ctx.fill();
      ctx.fillStyle = m.fg;
      ctx.beginPath();
      ctx.arc(240, 186, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "800 28px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(m.icon, 240, 196);
      ctx.fillStyle = "#10241b";
      ctx.font = "800 26px Inter, sans-serif";
      ctx.fillText(m.label, 240, 286);
      ctx.fillStyle = m.fg;
      ctx.font = "800 22px Inter, sans-serif";
      ctx.fillText(m.sub, 240, 326);
      ctx.fillStyle = "rgba(16,36,27,0.55)";
      ctx.font = "600 15px monospace";
      ctx.fillText(m.file, 240, 428);
    }
    const url = c.toDataURL("image/webp", 0.88);
    imgCache[key] = url;
    return url;
  }

  $("img[data-webp]").each(function () {
    $(this).attr("src", getWebp($(this).data("webp")));
  });

  // Hero fallback artwork
  function buildHeroArt(kind) {
    const c = document.createElement("canvas");
    c.width = 1400;
    c.height = 700;
    const ctx = c.getContext("2d");
    const bg = ctx.createLinearGradient(0, 0, 1400, 700);
    bg.addColorStop(0, "#10241b");
    bg.addColorStop(0.6, "#1b4332");
    bg.addColorStop(1, "#40916c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1400, 700);
    ctx.fillStyle = "rgba(216,243,220,0.12)";
    ctx.beginPath();
    ctx.arc(1140, 280, 310, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d8f3dc";
    ctx.font = "800 44px Inter, sans-serif";
    ctx.fillText(
      kind === "software"
        ? "AHSAN IT • SOFTWARE COMING SOON"
        : "AHSAN IT • PRESS & STATIONERY",
      82,
      120,
    );
    return c.toDataURL("image/webp", 0.88);
  }

  $("img[data-hero-art]").each(function () {
    const kind = $(this).data("hero-art");
    const fb = buildHeroArt(kind);
    $(this).on("error", function () {
      if (!this.dataset.fb) {
        this.dataset.fb = "1";
        this.src = fb;
      }
    });
    if (location.protocol === "blob:" || location.protocol === "about:")
      $(this).attr("src", fb);
  });

  // PWA Logo Manifest
  function buildLogo(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, size, size);
    g.addColorStop(0, "#1b4332");
    g.addColorStop(1, "#40916c");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(0, 0, size, size, size * 0.24);
    ctx.fill();
    ctx.fillStyle = "#d8f3dc";
    ctx.font = `800 ${Math.round(size * 0.28)}px Inter, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("AIT", size * 0.5, size * 0.54);
    return c.toDataURL("image/webp");
  }

  /* ======================================================================
     2. LANGUAGE SWITCHER (EN <-> বাংলা)
     ====================================================================== */
  let lang = localStorage.getItem("ahsan_it_lang") || "en";
  function applyLang(next) {
    lang = next;
    localStorage.setItem("ahsan_it_lang", lang);
    $("body").toggleClass("lang-bn", lang === "bn");
    $(".lang-pill-opt")
      .removeClass("active")
      .filter(`[data-lang="${lang}"]`)
      .addClass("active");
    $("[data-en]").each(function () {
      const val = $(this).attr(`data-${lang}`);
      if (val !== undefined) $(this).html(val);
    });
    const $inp = $("#globalSearchInput");
    $inp.attr("placeholder", $inp.attr(`data-placeholder-${lang}`));
  }
  $("#langToggleBtn").on("click", () => applyLang(lang === "en" ? "bn" : "en"));
  applyLang(lang);

  /* ======================================================================
     3. SECTION SEE MORE / SEE LESS + CATEGORY SORTING
     ====================================================================== */
  function syncSectionVisibility($section) {
    const activeFilter =
      $section.find(".cat-filter-btn.active").data("filter") || "all";
    const query = $.trim($("#globalSearchInput").val()).toLowerCase();
    const isExpanded = $section.data("expanded") === true;
    const limit = parseInt($section.data("default-limit"), 10) || 999;
    const $seeMoreBtn = $section.find(".see-more-btn");

    // Search or non-"All" category filter hides See More/Less and shows all matches
    if (query.length > 0 || activeFilter !== "all") {
      $seeMoreBtn.closest(".see-more-wrap").hide();
      $section.find(".catalog-item").each(function () {
        const $item = $(this);
        const matchesCat =
          activeFilter === "all" || $item.data("category") === activeFilter;
        const matchesQuery =
          !query ||
          ($item.data("search") + " " + $item.text())
            .toLowerCase()
            .indexOf(query) !== -1;
        $item.toggle(matchesCat && matchesQuery);
      });
      const visibleCount = $section.find(".catalog-item:visible").length;
      $section.toggle(visibleCount > 0);
      return;
    }

    // Default "All" mode
    $section.show();
    const $items = $section.find(".catalog-item");
    if ($items.length > limit) {
      $seeMoreBtn.closest(".see-more-wrap").show();
      $items.each(function (idx) {
        const shouldShow = isExpanded || idx < limit;
        $(this).toggle(shouldShow);
      });
    } else {
      $seeMoreBtn.closest(".see-more-wrap").hide();
      $items.show();
    }
  }

  $(".catalog-section").each(function () {
    syncSectionVisibility($(this));
  });

  $(".category-filter-bar").on("click", ".cat-filter-btn", function () {
    const $btn = $(this);
    const $section = $btn.closest(".catalog-section");
    $btn.siblings(".cat-filter-btn").removeClass("active");
    $btn.addClass("active");
    syncSectionVisibility($section);
  });

  $(document).on("click", ".see-more-btn", function () {
    const $btn = $(this);
    const $section = $($btn.data("target-section"));
    const nextState = !($section.data("expanded") === true);
    $section.data("expanded", nextState);
    $btn.attr("data-expanded", String(nextState));
    $btn.find("i").toggleClass("bi-chevron-down bi-chevron-up");

    const $label = $btn.find(".btn-label");
    const nextText = nextState
      ? lang === "bn"
        ? "কম দেখুন (See Less)"
        : "See Less"
      : $label.attr(`data-${lang}`) || "See More";
    $label.text(nextText);

    syncSectionVisibility($section);
    if (nextState) {
      $section.find(".catalog-item:visible").slice(-2).hide().fadeIn(280);
    }
  });

  /* ======================================================================
     4. DEBOUNCED WHOLE-PAGE SEARCH WITH SMOOTH AUTO-SCROLL & HIGHLIGHT
     ====================================================================== */
  let searchDebounceTimer = null;
  const $searchInput = $("#globalSearchInput");
  const $clearBtn = $("#clearSearchBtn");
  const $searchBar = $("#searchResultBar");

  function clearHighlights() {
    $("mark.search-hit").each(function () {
      $(this).replaceWith($(this).text());
    });
    $(".search-focus-pulse").removeClass("search-focus-pulse");
  }

  function highlightMatches(query) {
    clearHighlights();
    if (!query) return;
    const safe = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${safe})`, "gi");

    $(
      ".searchable-item:visible .catalog-title, .searchable-item:visible .catalog-desc",
    ).each(function () {
      const walker = document.createTreeWalker(this, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((node) => {
        if (regex.test(node.nodeValue)) {
          const span = document.createElement("span");
          span.innerHTML = node.nodeValue.replace(
            regex,
            '<mark class="search-hit">$1</mark>',
          );
          node.parentNode.replaceChild(span, node);
        }
      });
    });
  }

  function executeWholePageSearch(shouldScroll) {
    const query = $.trim($searchInput.val()).toLowerCase();
    clearHighlights();

    if (!query) {
      $clearBtn.hide();
      $searchBar.fadeOut(160);
      $(".catalog-section").each(function () {
        syncSectionVisibility($(this));
      });
      return;
    }

    $clearBtn.css("display", "flex");
    let totalMatches = 0;
    let firstMatchEl = null;

    $(".catalog-section").each(function () {
      const $sec = $(this);
      syncSectionVisibility($sec);
      const $vis = $sec.find(".searchable-item:visible");
      totalMatches += $vis.length;
      if (!firstMatchEl && $vis.length) firstMatchEl = $vis.first()[0];
    });

    highlightMatches(query);

    const msg =
      lang === "bn"
        ? `"${query}" এর জন্য ${totalMatches}টি ফলাফল`
        : `${totalMatches} match(es) for "${query}"`;
    $("#searchResultText").text(msg);
    $searchBar.fadeIn(160);

    if (shouldScroll && firstMatchEl) {
      firstMatchEl.scrollIntoView({ behavior: "smooth", block: "center" });
      const $card = $(firstMatchEl).find(".catalog-card, .qr-card").first();
      $card.addClass("search-focus-pulse");
      setTimeout(() => $card.removeClass("search-focus-pulse"), 1800);
    }
  }

  $searchInput.on("input", function () {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => executeWholePageSearch(true), 450);
  });

  $("#clearSearchBtn, #resetAllFiltersBtn").on("click", function () {
    clearTimeout(searchDebounceTimer);
    $searchInput.val("");
    executeWholePageSearch(false);
  });

  /* ======================================================================
     5. DRAWER, SLIDER, LIGHTBOX, SOFTWARE BUBBLE & PWA
     ====================================================================== */
  const $menuBtn = $("#mobileMenuBtn");
  const $duoDrawer = $("#appleDuoDrawer");
  let menuOpen = false;

  function openDrawer() {
    menuOpen = true;
    $menuBtn.addClass("open").attr("aria-expanded", "true");
    $duoDrawer.attr("aria-hidden", "false").stop(true, true).fadeIn(180);
    $(".duo-wing-top, .duo-wing-bottom").css({
      opacity: 1,
      transform: "translateY(0) scale(1)",
    });
    $(".duo-link-item").css({ opacity: 1, transform: "translateX(0)" });
  }
  function closeDrawer() {
    menuOpen = false;
    $menuBtn.removeClass("open").attr("aria-expanded", "false");
    $duoDrawer.attr("aria-hidden", "true").stop(true, true).fadeOut(160);
  }
  $menuBtn.on("click", () => (menuOpen ? closeDrawer() : openDrawer()));
  $(".drawer-nav-link").on("click", closeDrawer);
  $duoDrawer.on("click", (e) => {
    if ($(e.target).is("#appleDuoDrawer")) closeDrawer();
  });

  const $slides = $(".hero-slide"),
    $chips = $(".dock-chip");
  let slideIdx = 0;
  function goSlide(i) {
    slideIdx = (i + $slides.length) % $slides.length;
    $slides.removeClass("active").eq(slideIdx).addClass("active");
    $chips.removeClass("active").eq(slideIdx).addClass("active");
  }
  $("#nextSlide").on("click", () => goSlide(slideIdx + 1));
  $("#prevSlide").on("click", () => goSlide(slideIdx - 1));
  $chips.on("click", function () {
    goSlide(parseInt($(this).data("target-slide"), 10));
  });
  setInterval(() => goSlide(slideIdx + 1), 15000);

  const lightbox = new bootstrap.Modal(
    document.getElementById("imageLightboxModal"),
  );
  $(document).on("click", ".webp-thumb-box, .qr-card", function () {
    const key = $(this).data("img-key");
    const m = webpMeta[key];
    $("#lightboxTitle").text(
      $(this).attr(`data-title-${lang}`) || $(this).attr("data-title-en"),
    );
    $("#lightboxPrice").text(
      $(this).attr(`data-price-${lang}`) || $(this).attr("data-price-en"),
    );
    $("#lightboxImg").attr("src", getWebp(key));
    $("#lightboxFileHint").text(m ? m.file : "");
    lightbox.show();
  });
});

(() => {
  const resolveAssetPath = (raw) => {
    if (!raw) return "";
    const cleaned = raw.trim().replace(/^\.\.\//, "");
    if (/^(https?:|data:|blob:|\/)/i.test(cleaned)) return cleaned;
    return cleaned;
  };

  document.addEventListener(
    "click",
    (e) => {
      const trigger = e.target.closest(".qr-card, .webp-thumb-box");
      if (!trigger) return;

      const qrCard = trigger.classList.contains("qr-card")
        ? trigger
        : trigger.closest(".qr-card");
      const thumbBox = trigger.classList.contains("webp-thumb-box")
        ? trigger
        : trigger.querySelector(".webp-thumb-box");
      const imgEl =
        (thumbBox && thumbBox.querySelector("img")) ||
        (qrCard && qrCard.querySelector("img"));

      const rawSrc =
        (qrCard && qrCard.dataset.qrSrc) ||
        (thumbBox && thumbBox.dataset.zoomSrc) ||
        (imgEl &&
          (imgEl.dataset.resolvedSrc ||
            imgEl.getAttribute("src") ||
            imgEl.currentSrc)) ||
        "";

      const src = resolveAssetPath(rawSrc);
      const modalEl = document.getElementById("imageLightboxModal");
      const modalImg = document.getElementById("lightboxImg");
      if (!modalEl || !modalImg || !src) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      const isBn = document.documentElement.lang === "bn";
      const metaHost = thumbBox || qrCard;
      const titleEl = document.getElementById("lightboxTitle");
      const priceEl = document.getElementById("lightboxPrice");
      const hintEl = document.getElementById("lightboxFileHint");

      if (titleEl && metaHost) {
        titleEl.textContent =
          (isBn ? metaHost.dataset.titleBn : metaHost.dataset.titleEn) ||
          "Preview";
      }
      if (priceEl && metaHost) {
        priceEl.textContent =
          (isBn ? metaHost.dataset.priceBn : metaHost.dataset.priceEn) || "";
      }
      if (hintEl) hintEl.textContent = src;

      modalImg.style.display = "block";
      modalImg.removeAttribute("srcset");
      modalImg.onload = () => {
        modalImg.style.display = "block";
      };
      modalImg.onerror = () => {
        const fallback = src.startsWith("images/") ? "../" + src : "";
        if (fallback && modalImg.dataset.retried !== "1") {
          modalImg.dataset.retried = "1";
          modalImg.src = fallback;
          return;
        }
        if (hintEl) hintEl.textContent = "Image not found: " + src;
      };

      delete modalImg.dataset.retried;
      modalImg.src = src;

      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    },
    true,
  );
})();

(() => {
  const WA_FALLBACK_PHONE = "8801948484161";
  const WA_MESSAGE_LINK = "https://wa.me/message/PUD3Z3UETFYLD1?src=qr";

  function buildWhatsAppOrderUrl(title, price, lang) {
    const isBn = lang === "bn";
    const cleanTitle = (title || "Service").trim();
    const cleanPrice = (price || "").trim();
    const text = isBn
      ? `আসসালামু আলাইকুম Ahsan IT, আমি এই সার্ভিসটি নিতে চাই: ${cleanTitle}${cleanPrice ? ` (${cleanPrice})` : ""}`
      : `Hello Ahsan IT, I would like to order: ${cleanTitle}${cleanPrice ? ` (${cleanPrice})` : ""}`;

    return `https://wa.me/${WA_FALLBACK_PHONE}?text=${encodeURIComponent(text)}`;
  }

  function syncLightboxWhatsAppLink(title, price) {
    const waLink = document.getElementById("lightboxWhatsAppLink");
    if (!waLink) return;

    const lang = document.documentElement.lang === "bn" ? "bn" : "en";
    const url = buildWhatsAppOrderUrl(title, price, lang);
    waLink.href = url;
    waLink.dataset.messageLink = WA_MESSAGE_LINK;
    waLink.setAttribute("target", "_blank");
    waLink.setAttribute("rel", "noopener noreferrer");
  }

  // Hook into existing lightbox click handler (capture phase so it runs with the modal)
  document.addEventListener(
    "click",
    (e) => {
      const trigger = e.target.closest(
        ".qr-card, .webp-thumb-box, .catalog-card",
      );
      if (!trigger) return;

      const card = trigger.closest(".catalog-card, .qr-card") || trigger;
      const metaHost =
        trigger.closest("[data-title-en], [data-title-bn]") || card;
      const isBn = document.documentElement.lang === "bn";

      const title =
        (metaHost &&
          (isBn ? metaHost.dataset.titleBn : metaHost.dataset.titleEn)) ||
        card.querySelector(".catalog-title, h3, h6")?.textContent ||
        "Services";

      const price =
        (metaHost &&
          (isBn ? metaHost.dataset.priceBn : metaHost.dataset.priceEn)) ||
        card.querySelector(".price-pill-large, .price-combo-box")
          ?.textContent ||
        "";

      syncLightboxWhatsAppLink(title, price);
    },
    true,
  );
})();

// download conttact auto
(() => {
  const ENDPOINT = "/contacts/ahsanit.vcf";
  const SESSION_KEY = "ahsanit_vcf_checked";

  async function downloadOnceByServerIp() {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      sessionStorage.setItem(SESSION_KEY, "1");

      const res = await fetch(ENDPOINT, { cache: "no-store" });
      if (res.status !== 200) return;

      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = "ahsanit.vcf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    } catch (_) {
      // Fail silently to avoid reload loops.
    }
  }

  window.addEventListener(
    "load",
    () => {
      setTimeout(downloadOnceByServerIp, 800);
    },
    { once: true },
  );
})();
