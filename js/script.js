$(function () {
  "use strict";

  /* ======================================================================
       A. GENERATE CRISP .WEBP DATA-URI SAMPLES & QR GRAPHICS (100% OFFLINE SAFE)
       Owner can replace any image simply by setting src="images/filename.webp"
       ====================================================================== */
  const webpCatalogMeta = {
    studentCopy: {
      file: "images/student-copy.webp",
      label: "STUDENT COPY",
      sub: "2 TK / PAGE",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "2৳",
    },
    studentColor: {
      file: "images/student-color.webp",
      label: "STUDENT COLOR",
      sub: "5 TK / PAGE",
      bg: "#e9f5db",
      fg: "#2d6a4f",
      icon: "5৳",
    },
    studentBothSide: {
      file: "images/student-duplex.webp",
      label: "BOTH-SIDE PRINT",
      sub: "6 TK / SHEET",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "2X",
    },
    studentAdmit: {
      file: "images/student-admit.webp",
      label: "ADMIT / RESULT",
      sub: "BROWSING FREE",
      bg: "#fff3cd",
      fg: "#664d03",
      icon: "ID",
    },

    bwCopy: {
      file: "images/bw-photocopy.webp",
      label: "B&W PHOTOCOPY",
      sub: "3 TK / PAGE",
      bg: "#edf2ef",
      fg: "#10241b",
      icon: "B&W",
    },
    bwPrint: {
      file: "images/bw-print.webp",
      label: "B&W PRINT",
      sub: "5 TK / PAGE",
      bg: "#e6efe9",
      fg: "#1b4332",
      icon: "DOC",
    },
    colorPrint: {
      file: "images/color-print.webp",
      label: "COLOR PRINT",
      sub: "10 TK / PAGE",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "CLR",
    },
    photo4Copy: {
      file: "images/passport-4r-4pcs.webp",
      label: "PASSPORT 4R",
      sub: "4 COPIES = 40 TK",
      bg: "#dbeafe",
      fg: "#1e3a8a",
      icon: "4xPP",
    },
    photoStamp: {
      file: "images/stamp-4r-6pcs.webp",
      label: "STAMP 4R",
      sub: "6 COPIES = 30 TK",
      bg: "#e0f2fe",
      fg: "#0c4a6e",
      icon: "6xST",
    },
    photoA4Sheet: {
      file: "images/passport-a4-24pcs.webp",
      label: "A4 PHOTO PACK",
      sub: "24 COPIES = 120 TK",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "24x",
    },
    lamId: {
      file: "images/lamination-id.webp",
      label: "ID LAMINATION",
      sub: "20 TK / CARD",
      bg: "#e9f5db",
      fg: "#1b4332",
      icon: "NID",
    },
    lamA4: {
      file: "images/lamination-a4.webp",
      label: "A4 LAMINATION",
      sub: "40 TK / SHEET",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "A4",
    },
    docScan: {
      file: "images/hd-scan.webp",
      label: "HD PDF SCAN",
      sub: "10 TK / PAGE",
      bg: "#f1f5f9",
      fg: "#0f172a",
      icon: "PDF",
    },

    cvSample: {
      file: "images/cv-format.webp",
      label: "CV / BIO-DATA",
      sub: "50 TK FORMAT",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "CV",
    },
    jobApply: {
      file: "images/job-apply.webp",
      label: "JOB APPLICATION",
      sub: "50 TK / FORM",
      bg: "#e9f5db",
      fg: "#2d6a4f",
      icon: "JOB",
    },
    admissionApply: {
      file: "images/admission-apply.webp",
      label: "ADMISSION FORM",
      sub: "50 TK / FORM",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "UNI",
    },
    nidService: {
      file: "images/nid-service.webp",
      label: "NID SERVICE",
      sub: "30 TK STARTS",
      bg: "#e0f2fe",
      fg: "#075985",
      icon: "NID",
    },
    passportApply: {
      file: "images/epassport-apply.webp",
      label: "e-PASSPORT",
      sub: "100 TK / FORM",
      bg: "#dcfce7",
      fg: "#14532d",
      icon: "PASS",
    },
    etinService: {
      file: "images/etin-challan.webp",
      label: "e-TIN & CHALLAN",
      sub: "50 TK / COPY",
      bg: "#f1f5f9",
      fg: "#1e293b",
      icon: "TIN",
    },

    cardSimple1: {
      file: "images/card-simple-1side.webp",
      label: "CARD 1-SIDE",
      sub: "500 TK / 1000",
      bg: "#f8fafc",
      fg: "#1e293b",
      icon: "1S",
    },
    cardSimple2: {
      file: "images/card-simple-2side.webp",
      label: "CARD BOTH-SIDE",
      sub: "700 TK / 1000",
      bg: "#f1f5f9",
      fg: "#0f172a",
      icon: "2S",
    },
    cardThick: {
      file: "images/card-thick-board.webp",
      label: "THICK CARD",
      sub: "800 / 1000 TK",
      bg: "#e9f5db",
      fg: "#1b4332",
      icon: "THK",
    },
    cardSpot: {
      file: "images/card-raised-text.webp",
      label: "RAISED TEXT",
      sub: "1200 / 1500 TK",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "3D",
    },
    cardEmbossed: {
      file: "images/card-full-emboss.webp",
      label: "FULL EMBOSSED",
      sub: "1800 TK / 1000",
      bg: "#1b4332",
      fg: "#d8f3dc",
      icon: "VIP",
    },
    cashMemo: {
      file: "images/cash-memo-book.webp",
      label: "CASH MEMO",
      sub: "650 TK STARTS",
      bg: "#fef9c3",
      fg: "#713f12",
      icon: "BILL",
    },
    letterPad: {
      file: "images/official-pad.webp",
      label: "OFFICIAL PAD",
      sub: "500 TK / 10 PADS",
      bg: "#e0f2fe",
      fg: "#0c4a6e",
      icon: "PAD",
    },
    leafletBanner: {
      file: "images/leaflet-banner.webp",
      label: "LEAFLET / BANNER",
      sub: "1200 / 25 SQ.FT",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "AD",
    },

    clearLFile: {
      file: "images/clear-l-file.webp",
      label: "CLEAR L-FILE",
      sub: "15 TK / PC",
      bg: "#e0f2fe",
      fg: "#0369a1",
      icon: "L",
    },
    buttonFile: {
      file: "images/button-folder.webp",
      label: "BUTTON FILE",
      sub: "25 TK / PC",
      bg: "#d8f3dc",
      fg: "#1b4332",
      icon: "BAG",
    },
    paperFile: {
      file: "images/paper-lace-file.webp",
      label: "PAPER FILE",
      sub: "20 TK / PC",
      bg: "#fef3c7",
      fg: "#92400e",
      icon: "FILE",
    },
    whiteEnv: {
      file: "images/white-envelope.webp",
      label: "WHITE ENVELOPE",
      sub: "5 TK / PC",
      bg: "#f8fafc",
      fg: "#334155",
      icon: "5৳",
    },
    brownEnv: {
      file: "images/brown-envelope.webp",
      label: "BROWN ENVELOPE",
      sub: "3 TK / 8 TK",
      bg: "#f5ebe0",
      fg: "#5c4033",
      icon: "ENV",
    },
    ballPen: {
      file: "images/ballpen.webp",
      label: "BALLPEN",
      sub: "10 TK / PC",
      bg: "#dbeafe",
      fg: "#1e40af",
      icon: "PEN",
    },
    gelPen: {
      file: "images/gel-pen.webp",
      label: "GEL PEN",
      sub: "15 TK / PC",
      bg: "#e0e7ff",
      fg: "#3730a3",
      icon: "GEL",
    },
    pencilSet: {
      file: "images/pencil-eraser.webp",
      label: "PENCIL / ERASER",
      sub: "5 - 10 TK",
      bg: "#fef9c3",
      fg: "#854d0e",
      icon: "HB",
    },
    noteBook: {
      file: "images/notebook-khata.webp",
      label: "NOTEBOOK / খাতা",
      sub: "20 / 30 / 50 TK",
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
      label: "FREE WI-FI QR",
      sub: "AhsanIT_Guest",
      isQr: true,
      color: "#2d6a4f",
    },
    qrPayment: {
      file: "images/qr-payment.webp",
      label: "BKASH / NAGAD",
      sub: "MERCHANT PAY",
      isQr: true,
      color: "#10241b",
    },
    qrLocation: {
      file: "images/qr-location.webp",
      label: "GOOGLE MAPS QR",
      sub: "NAYABAZAR",
      isQr: true,
      color: "#1b4332",
    },
  };

  const generatedWebpCache = {};

  function buildWebpDataUri(key) {
    if (generatedWebpCache[key]) return generatedWebpCache[key];
    const meta = webpCatalogMeta[key];
    if (!meta) return "";

    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 480;
    const ctx = canvas.getContext("2d");

    if (meta.isQr) {
      // Draw clean, realistic high-contrast QR matrix Graphic
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 480, 480);

      const cell = 16;
      const margin = 48;
      const grid = 24;
      ctx.fillStyle = meta.color;

      // Deterministic pseudo-random matrix per key
      let seed = 0;
      for (let i = 0; i < key.length; i++) seed += key.charCodeAt(i) * (i + 7);

      for (let r = 0; r < grid; r++) {
        for (let c = 0; c < grid; c++) {
          // Skip finder corners
          const inTopLeft = r < 7 && c < 7;
          const inTopRight = r < 7 && c >= grid - 7;
          const inBotLeft = r >= grid - 7 && c < 7;
          if (inTopLeft || inTopRight || inBotLeft) continue;

          seed = (seed * 1103515245 + 12345) & 0x7fffffff;
          if (seed % 100 < 48) {
            ctx.fillRect(
              margin + c * cell,
              margin + r * cell,
              cell - 2,
              cell - 2,
            );
          }
        }
      }

      // Draw 3 standard QR Finder Patterns
      function drawFinder(x, y) {
        ctx.fillStyle = meta.color;
        ctx.fillRect(x, y, 7 * cell, 7 * cell);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x + cell, y + cell, 5 * cell, 5 * cell);
        ctx.fillStyle = meta.color;
        ctx.fillRect(x + 2 * cell, y + 2 * cell, 3 * cell, 3 * cell);
      }
      drawFinder(margin, margin);
      drawFinder(margin + (grid - 7) * cell, margin);
      drawFinder(margin, margin + (grid - 7) * cell);

      // Center badge
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(166, 204, 148, 72);
      ctx.strokeStyle = meta.color;
      ctx.lineWidth = 4;
      ctx.strokeRect(166, 204, 148, 72);
      ctx.fillStyle = meta.color;
      ctx.font = "bold 20px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("AHSAN IT", 240, 236);
      ctx.font = "bold 14px Inter, sans-serif";
      ctx.fillText(meta.label, 240, 258);
    } else {
      // Draw crisp sample card graphic
      ctx.fillStyle = meta.bg;
      ctx.fillRect(0, 0, 480, 480);

      // Decorative Leaf Green corner arc
      ctx.fillStyle = "rgba(45, 106, 79, 0.14)";
      ctx.beginPath();
      ctx.arc(440, 40, 170, 0, Math.PI * 2);
      ctx.fill();

      // Center emblem circle
      ctx.fillStyle = meta.fg;
      ctx.beginPath();
      ctx.arc(240, 185, 74, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 40px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(meta.icon, 240, 199);

      ctx.fillStyle = meta.fg;
      ctx.font = "800 28px Inter, sans-serif";
      ctx.fillText(meta.label, 240, 315);

      ctx.font = "700 22px Inter, sans-serif";
      ctx.fillText(meta.sub, 240, 355);

      ctx.fillStyle = "rgba(16, 36, 27, 0.48)";
      ctx.font = "600 15px monospace";
      ctx.fillText(meta.file, 240, 435);
    }

    const dataUrl = canvas.toDataURL("image/webp", 0.88);
    generatedWebpCache[key] = dataUrl;
    return dataUrl;
  }

  // Populate all data-webp images
  $("img[data-webp]").each(function () {
    const key = $(this).data("webp");
    $(this).attr("src", buildWebpDataUri(key));
  });

  /* ======================================================================
       B. LANGUAGE SWITCHER (ENGLISH <-> বাংলা)
       ====================================================================== */
  let currentLang = localStorage.getItem("ahsan_it_lang") || "en";

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("ahsan_it_lang", lang);
    $("body").toggleClass("lang-bn", lang === "bn");

    $(".lang-pill-opt").removeClass("active");
    $(`.lang-pill-opt[data-lang="${lang}"]`).addClass("active");

    $("[data-en]").each(function () {
      const val = $(this).attr(`data-${lang}`);
      if (val !== undefined) {
        $(this).html(val);
      }
    });

    const $searchInput = $("#globalSearchInput");
    $searchInput.attr(
      "placeholder",
      $searchInput.attr(`data-placeholder-${lang}`),
    );
  }

  $("#langToggleBtn").on("click", function () {
    applyLanguage(currentLang === "en" ? "bn" : "en");
  });

  applyLanguage(currentLang);

  /* ======================================================================
       C. HIGH-RES LIGHTBOX MODAL ON IMAGE / QR CLICK
       ====================================================================== */
  const lightboxModal = new bootstrap.Modal(
    document.getElementById("imageLightboxModal"),
  );

  $(document).on("click", ".webp-thumb-box, .qr-card", function () {
    const $el = $(this);
    const key = $el.data("img-key");
    const title =
      $el.attr(`data-title-${currentLang}`) || $el.attr("data-title-en");
    const price =
      $el.attr(`data-price-${currentLang}`) || $el.attr("data-price-en");
    const meta = webpCatalogMeta[key];

    $("#lightboxTitle").text(title);
    $("#lightboxPrice").text(price);
    $("#lightboxImg").attr("src", buildWebpDataUri(key));
    $("#lightboxFileHint").text(meta ? `Replaceable path: ${meta.file}` : "");
    lightboxModal.show();
  });

  /* ======================================================================
       D. CATEGORY-WISE PRODUCT & SERVICE GROUPING (DYNAMIC FILTERING)
       ====================================================================== */
  $(".category-filter-bar").on("click", ".cat-filter-btn", function () {
    const $btn = $(this);
    const $bar = $btn.closest(".category-filter-bar");
    const filter = $btn.data("filter");
    const $section = $bar.closest("section");

    $bar.find(".cat-filter-btn").removeClass("active");
    $btn.addClass("active");

    $section.find(".filter-item").each(function () {
      const $item = $(this);
      const itemCat = $item.data("category");
      if (filter === "all" || itemCat === filter) {
        $item.stop(true, true).fadeIn(260);
      } else {
        $item.stop(true, true).fadeOut(180);
      }
    });
  });

  /* ======================================================================
       E. REAL-TIME NAVBAR SEARCH ACROSS ALL SERVICES & PRODUCTS
       ====================================================================== */
  const $searchInput = $("#globalSearchInput");
  const $clearBtn = $("#clearSearchBtn");
  const $searchBar = $("#searchResultBar");

  function runLiveSearch() {
    const query = ($searchInput.val() || "").toLowerCase().trim();
    const $banner = $("#searchStatusBanner");
    const $countEl = $("#searchMatchCount");

    if (!query) {
      if ($banner.length) $banner.hide();
      $clearBtn.hide();
      $searchBar.stop(true, true).fadeOut(160);
      $(".searchable-item").show();
      $(".catalog-section").show();
      return;
    }

    $clearBtn.css("display", "flex");
    $(".cat-filter-btn").removeClass("active");
    $('.cat-filter-btn[data-filter="all"]').addClass("active");

    let matchCount = 0;
    $(".searchable-item").each(function () {
      const $item = $(this);
      const keywords = (
        $item.data("search") +
        " " +
        $item.text()
      ).toLowerCase();
      if (keywords.indexOf(query) !== -1) {
        $item.show();
        matchCount++;
      } else {
        $item.hide();
      }
    });

    if ($countEl.length) $countEl.text(matchCount);
    if ($banner.length) $banner.show();

    $(".catalog-section").each(function () {
      const visibleItems = $(this).find(".searchable-item:visible").length;
      $(this).toggle(visibleItems > 0);
    });

    const label =
      currentLang === "bn"
        ? `"${query}" এর জন্য ${matchCount}টি আইটেম পাওয়া গেছে`
        : `Found ${matchCount} matching item(s) for "${query}"`;
    $("#searchResultText").text(label);
    $searchBar.stop(true, true).fadeIn(180);
  }

  $searchInput.on("input keyup search change", runLiveSearch);

  $("#clearSearchBtn, #resetAllFiltersBtn").on("click", function () {
    $searchInput.val("");
    runLiveSearch();
  });

  /* ======================================================================
       F. NAVBAR SCROLL & APPLE DUAL-WING GLASSMORPHIC DRAWER
       ====================================================================== */
  const $navbar = $("#topNavbar");
  const $menuBtn = $("#mobileMenuBtn");
  const $duoDrawer = $("#appleDuoDrawer");
  const $wingTop = $(".duo-wing-top");
  const $wingBottom = $(".duo-wing-bottom");
  const $duoItems = $(".duo-link-item");
  let menuOpen = false;

  $(window).on("scroll", function () {
    $navbar.toggleClass("scrolled", $(window).scrollTop() > 24);
  });

  function openAppleDrawer() {
    menuOpen = true;
    $menuBtn.addClass("open").attr("aria-expanded", "true");
    $duoDrawer.attr("aria-hidden", "false").stop(true, true).fadeIn(200);

    $wingTop
      .css({ opacity: 0, transform: "translateY(-28px) scale(0.94)" })
      .animate(
        { opacity: 1 },
        {
          duration: 300,
          step: function (now) {
            $(this).css(
              "transform",
              `translateY(${-28 * (1 - now)}px) scale(${0.94 + 0.06 * now})`,
            );
          },
        },
      );

    $wingBottom
      .css({ opacity: 0, transform: "translateY(28px) scale(0.94)" })
      .delay(50)
      .animate(
        { opacity: 1 },
        {
          duration: 320,
          step: function (now) {
            $(this).css(
              "transform",
              `translateY(${28 * (1 - now)}px) scale(${0.94 + 0.06 * now})`,
            );
          },
        },
      );

    $duoItems.each(function (idx) {
      $(this)
        .css({ opacity: 0, transform: "translateX(-16px)" })
        .delay(60 + idx * 45)
        .animate(
          { opacity: 1 },
          {
            duration: 240,
            step: function (now) {
              $(this).css("transform", `translateX(${-16 * (1 - now)}px)`);
            },
          },
        );
    });
  }

  function closeAppleDrawer() {
    menuOpen = false;
    $menuBtn.removeClass("open").attr("aria-expanded", "false");
    $duoDrawer.attr("aria-hidden", "true").stop(true, true).fadeOut(180);
  }

  $menuBtn.on("click", function () {
    menuOpen ? closeAppleDrawer() : openAppleDrawer();
  });

  $(".drawer-nav-link").on("click", closeAppleDrawer);
  $duoDrawer.on("click", function (e) {
    if ($(e.target).is("#appleDuoDrawer")) closeAppleDrawer();
  });

  /* ======================================================================
       G. HERO BANNER SLIDER + SELECTABLE DOCK CHIPS
       ====================================================================== */
  const $slides = $(".hero-slide");
  const $dockChips = $(".dock-chip");
  let currentSlide = 0;
  let sliderTimer = null;

  function goToSlide(idx) {
    currentSlide = (idx + $slides.length) % $slides.length;
    $slides.removeClass("active").eq(currentSlide).addClass("active");
    $dockChips.removeClass("active").eq(currentSlide).addClass("active");
  }

  function startAutoSlider() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 5400);
  }

  $("#nextSlide").on("click", () => {
    goToSlide(currentSlide + 1);
    startAutoSlider();
  });
  $("#prevSlide").on("click", () => {
    goToSlide(currentSlide - 1);
    startAutoSlider();
  });
  $dockChips.on("click", function () {
    goToSlide(parseInt($(this).data("target-slide"), 10));
    startAutoSlider();
  });

  $("#heroSlider")
    .on("mouseenter", () => clearInterval(sliderTimer))
    .on("mouseleave", startAutoSlider);
  startAutoSlider();

  /* ======================================================================
       H. SCROLL REVEAL ANIMATION
       ====================================================================== */
  const $revealEls = $(".reveal-up");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(
              () => $(entry.target).addClass("revealed"),
              (i % 3) * 65,
            );
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    $revealEls.each(function () {
      observer.observe(this);
    });
  } else {
    $revealEls.addClass("revealed");
  }

  /* ======================================================================
       I. FULL PWA (WEB APP MANIFEST + OFFLINE SERVICE WORKER)
       ====================================================================== */
  try {
    const iconDataUri = buildWebpDataUri("studentCopy");
    const manifestObj = {
      name: "Ahsan IT — Digital Print & Online Studio",
      short_name: "Ahsan IT",
      start_url: ".",
      display: "standalone",
      background_color: "#f3f7f4",
      theme_color: "#1b4332",
      description:
        "Offline-ready rate card, QR gallery, and service catalog for Ahsan IT, Nayabazar, Dhaka-1100.",
      icons: [{ src: iconDataUri, sizes: "480x480", type: "image/webp" }],
    };
    const manifestBlob = new Blob([JSON.stringify(manifestObj)], {
      type: "application/manifest+json",
    });
    const manifestUrl = URL.createObjectURL(manifestBlob);
    $("head").append(`<link rel="manifest" href="${manifestUrl}">`);

    // Cache HTML snapshot in localStorage as universal offline backup
    localStorage.setItem(
      "ahsan_it_offline_snapshot_ts",
      new Date().toISOString(),
    );

    // Register Service Worker via Blob URL when supported on HTTP(S)
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      const swCode = `
            const CACHE_NAME = 'ahsan-it-v1';
            self.addEventListener('install', (e) => {
              self.skipWaiting();
              e.waitUntil(
                caches.open(CACHE_NAME).then((cache) => cache.addAll(['./']).catch(() => {}))
              );
            });
            self.addEventListener('activate', (e) => {
              e.waitUntil(self.clients.claim());
            });
            self.addEventListener('fetch', (e) => {
              if (e.request.method !== 'GET') return;
              e.respondWith(
                caches.match(e.request).then((cached) => {
                  const networkFetch = fetch(e.request).then((res) => {
                    if (res && res.status === 200) {
                      const clone = res.clone();
                      caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
                    }
                    return res;
                  }).catch(() => cached);
                  return cached || networkFetch;
                })
              );
            });
          `;
      const swBlob = new Blob([swCode], {
        type: "application/javascript",
      });
      const swUrl = URL.createObjectURL(swBlob);
      navigator.serviceWorker.register(swUrl).catch(() => {});
    }

    // Capture BeforeInstallPrompt for one-tap PWA install
    let deferredPrompt = null;
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      $("#installPwaBtn").show();
    });

    $("#installPwaBtn").on("click", async function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      $(this).hide();
    });
  } catch (err) {
    // Safe fallback if sandboxed iframe restricts Service Worker registration
  }
});

$(function () {
  const $softwarePopup = $("#softwareComingSoonPopup");

  function openSoftwareBubble() {
    // যদি Apple Duo Drawer খোলা থাকে, আগে সেটি বন্ধ করবে
    $("#appleDuoDrawer").fadeOut(200).attr("aria-hidden", "true");
    $("#mobileMenuBtn").removeClass("open").attr("aria-expanded", "false");

    $softwarePopup.addClass("show").attr("aria-hidden", "false");
  }

  function closeSoftwareBubble() {
    $softwarePopup.removeClass("show").attr("aria-hidden", "true");
  }

  // Navbar বাটন ও অন্যান্য Software বাটনে ক্লিক
  $(document).on(
    "click",
    "#openSoftwareModalBtn, .open-software-popup",
    function (e) {
      e.preventDefault();
      openSoftwareBubble();
    },
  );

  // Close বাটন বা বাইরে ক্লিক করলে বন্ধ হবে
  $("#closeSoftwarePopupBtn").on("click", closeSoftwareBubble);

  $softwarePopup.on("click", function (e) {
    if ($(e.target).is("#softwareComingSoonPopup")) {
      closeSoftwareBubble();
    }
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && $softwarePopup.hasClass("show")) {
      closeSoftwareBubble();
    }
  });

  // Banner quick chip দিয়ে Software স্লাইডে যাওয়া
  $(document).on("click", "[data-go-slide='software']", function () {
    const $targetSlide = $(".hero-slide[data-slide='software']");
    if ($targetSlide.length) {
      $(".hero-slide").removeClass("active");
      $targetSlide.addClass("active");
      $("[data-go-slide]").removeClass("active");
      $(this).addClass("active");
    }
  });
});
