  // GitHub Pages copy: settings, bags, and history persist on this
  // device (localStorage + IndexedDB). Start from the saved theme,
  // language, and Liquid Glass level so nothing flashes on open.
  (function(){
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem("rashfa-v1") || "null"); } catch(e){}
    var dark = saved && saved.theme ? saved.theme === "dark"
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    document.documentElement.dataset.glass = (saved && saved.glass === false) ? "off" : "on";
    var glassLevel = saved && isFinite(Number(saved.glassLevel))
      ? Math.max(0, Math.min(100, Number(saved.glassLevel))) : 70;
    document.documentElement.style.setProperty("--glass-amt", String(glassLevel / 100));
    var deviceLang = ((navigator.languages && navigator.languages[0]) || navigator.language || "")
      .toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
    var startLang = saved && (saved.langMode === "ar" || saved.langMode === "en")
      ? saved.langMode : deviceLang;
    document.documentElement.lang = startLang;
    document.documentElement.dir = startLang === "ar" ? "rtl" : "ltr";
  })();

/* Splash controller, independent of the main script so skipping
     works from the first paint. The app initializes underneath and
     lands on the home page; the main script dismisses this
     instantly only if a brew timer is running, so it never covers
     a live pour cue.
     The lockup starts hidden over the plain background; the
     entrance (.is-in) begins only once both logo fonts are
     ready — capped at 700ms so a slow font never stalls the
     opening — and after a painted background-only frame, so
     the logo fades in smoothly from nothing in its real
     typefaces. The four-second hold counts from that start. */
  (function(){
    var splash = document.getElementById("splash");
    if (!splash) return;
    var reduceMotion = !!(window.matchMedia
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var holdMs = reduceMotion ? 1050 : 4000;
    var startedAt = 0;
    var dismissed = false;
    var autoTimer = 0, removeTimer = 0;
    function finish(){
      clearTimeout(autoTimer);
      clearTimeout(removeTimer);
      splash.hidden = true;
    }
    function dismiss(immediate){
      if (dismissed) return;
      dismissed = true;
      clearTimeout(autoTimer);
      splash.setAttribute("aria-hidden", "true");
      splash.tabIndex = -1;
      if (immediate || reduceMotion){
        splash.classList.add("is-gone");
        finish();
        return;
      }
      splash.classList.add("is-leaving");
      removeTimer = setTimeout(finish, 580);
    }
    window.__rashfaDismissSplash = dismiss;
    splash.addEventListener("click", function(){ dismiss(false); });
    document.addEventListener("keydown", function(event){
      if (!dismissed && event.key === "Escape") dismiss(false);
    });
    document.addEventListener("visibilitychange", function(){
      if (!document.hidden && !dismissed && startedAt
          && Date.now() - startedAt >= holdMs) dismiss(true);
    });
    var begun = false;
    function begin(){
      if (begun || dismissed) return;
      begun = true;
      /* two frames: the first paints the plain background, the
         second starts the fade from a clean hidden state */
      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          if (dismissed) return;
          startedAt = Date.now();
          splash.classList.add("is-in");
          autoTimer = setTimeout(function(){ dismiss(false); }, holdMs);
        });
      });
    }
    if (reduceMotion || !document.fonts || !document.fonts.load){
      begin();
    } else {
      var fontsReady;
      try {
        fontsReady = Promise.all([
          document.fonts.load('700 80px "Reem Kufi"', "رَشفة"),
          document.fonts.load('400 80px "Tenor Sans"', "Rashfa")
        ]);
      } catch (error) {
        fontsReady = Promise.resolve();
      }
      Promise.race([
        fontsReady,
        new Promise(function(resolve){ setTimeout(resolve, 700); })
      ]).then(begin, begin);
    }
  })();
(function(){
  "use strict";

  /* ---------- languages ---------- */
  var I18N = {
    ar: {
      docTitle: "رَشفة | حاسبة قهوة V60",
      heroSub: "حاسبة V60: ادخل جرامات البُن، ونحسب لك الماء والثلج والصبات وتوقيتها — ساخنة أو باردة.",
      heroTaglineHtml: "رشفة <span class=\"tag-dot\" aria-hidden=\"true\">•</span> لحظة <span class=\"tag-dot\" aria-hidden=\"true\">•</span> مزاج",
      langAria: "اختيار اللغة",
      themeAria: "تبديل الوضع الليلي والنهاري",
      themeToDark: "الوضع الليلي",
      themeToLight: "الوضع النهاري",
      brandPlain: "رَشفة",
      brandTag: "ماء وثلج وصبات محسوبة لك",
      navAria: "أقسام الموقع",
      navCalc: "الحاسبة",
      navCustom: "التخصيص",
      navSchedule: "جدول الصبات",
      navTimer: "المؤقت",
      navAbout: "عن رَشفة",
      aboutTitle: "عن رَشفة",
      aboutIdeaTitle: "الفكرة",
      aboutP1: "رَشفة أداة بسيطة لحساب تحضير قهوة V60 بدقة: تدخل جرامات البُن، فتحسب لك كمية الماء والثلج وعدد الصبات ووقت كل صبة، مع مؤقت يرافقك خطوة بخطوة أثناء التحضير.",
      aboutStoryTitle: "كيف جاءت؟",
      aboutP2: "جاءت الفكرة من حاجة بسيطة أثناء تحضير القهوة: بدل حساب الماء والصبات يدويًا كل مرة، أردت أداة سريعة تعطيني الوصفة كاملة في ثوانٍ، وتتيح لي أيضًا إدخال وصفتي الخاصة واستخدامها وقت التحضير.",
      aboutMeTitle: "عنّي",
      aboutP3: "أنا حسن السيابي، مهندس برمجيات، شغوف ببناء التطبيقات وتطوير الحلول الرقمية. أستمتع بتحويل الأفكار إلى مشاريع عملية تجمع بين التقنية وسهولة الاستخدام. ومن بين هذه المشاريع «رشفة»، فكرة بدأت من ركن القهوة الخاص بي، وتحولت إلى مساحة رقمية أشارك من خلالها شغفي بالقهوة المختصة.",
      footerDesc: "رَشفة حاسبة بسيطة لتحضير قهوة V60: ادخل جرامات البُن واحصل على كمية الماء والثلج وجدول الصبات ومؤقت يمشي معك خطوة بخطوة.",
      footerRights: "كل الحقوق محفوظة",
      settingsAria: "إعدادات القهوة",
      gramsLabel: "كم جرام بُن؟",
      gramUnit: "جرام",
      gramsAria: "جرامات البُن",
      rangeAria: "جرامات البُن بالمنزلق",
      presetsAria: "كميات جاهزة",
      modeLabel: "ساخنة ولا باردة؟",
      hot: "ساخنة",
      iced: "باردة (ثلج)",
      ratioLabel: "قوة القهوة (نسبة البُن للماء)",
      strong: "قوية",
      balanced: "متوازنة",
      light: "خفيفة",
      customTitle: "تخصيص الوصفة",
      customIntro: "ادخل تفاصيل وصفتك بنفسك، وجدول الصبات والمؤقت بيشتغلون عليها وقت التحضير.",
      sourceAria: "مصدر الوصفة",
      autoSource: "حساب تلقائي",
      customSource: "وصفتي الخاصة",
      myRecipe: "وصفتي الخاصة",
      cName: "اسم الوصفة",
      cGramsHtml: "البُن <span>(جرام)</span>",
      cGramsAria: "جرامات البن في الوصفة المخصصة",
      cTempHtml: "حرارة الماء <span>(° مئوية)</span>",
      cTempAria: "حرارة الماء بالدرجة المئوية",
      cHotHtml: "ماء ساخن للصب <span>(مل)</span>",
      cHotAria: "كمية الماء الساخن للصب بالملليتر",
      cIceHtml: "ثلج في الإبريق <span>(جرام)</span>",
      cIceAria: "كمية الثلج بالجرام",
      cGrind: "درجة الطحنة",
      cGrindPh: "مثال: مثل حبيبات السكر",
      cFinishHtml: "وقت الانتهاء <span>(دقيقة:ثانية)</span>",
      cFinishAria: "وقت الانتهاء دقيقة وثانية",
      poursHeadName: "اسم الصبة",
      poursHeadAmount: "الكمية (مل)",
      poursHeadTime: "الوقت",
      addPour: "+ إضافة صبة",
      notesLabel: "ملاحظاتك أثناء التحضير",
      notesPh: "مثال: أحرّك بعد الترطيب، وأصب من ارتفاع قريب",
      copyAuto: "انسخ الوصفة التلقائية وعدّل عليها",
      fixSum: "وزّع الفرق على آخر صبة",
      sessionNote: "وصفتك وإعداداتك تنحفظ على جهازك. وتقدر تنزّل نسخة احتياطية من الإعدادات علشان تنقلها أو ترجع لها.",
      resultAria: "نتيجة الحساب",
      ml: "مل",
      totalWater: "مجموع الماء",
      hotWater: "ماء ساخن للصب",
      iceLabel: "ثلج في الإبريق",
      poursUnit: "صبات",
      pourCountLabel: "عدد الصبات",
      bloomAmountLabel: "كمية الترطيب",
      waterTempLabel: "حرارة الماء",
      tipsTitle: "نصائح التحضير",
      copyRecipe: "انسخ الوصفة",
      copied: "تم النسخ ✓",
      copyFailed: "تعذّر النسخ — جرّب مرة ثانية",
      grindMediumFine: "مثل حبيبات السكر",
      stopBrew: "إنهاء",
      barNext: "الصبة الجاية: {name} عند {at} (بعد {s} ثانية)",
      barDrawdown: "اتركها تنزل… تخلص عند {at}",
      barDrawdownRange: "اتركها تنزل… ينتهي التقطير بين {from} و{to}",
      copyTitle: "وصفة V60 — رَشفة",
      copyCoffee: "البُن: {g} جرام",
      copyTotal: "مجموع الماء: {total} مل",
      copyHot: "ماء ساخن للصب: {hot} مل",
      copyIce: "ثلج: {ice} جرام",
      copyTemp: "حرارة الماء: {temp}° مئوية",
      copyStep: "{at} — {name}: صب {amt} مل (الميزان {cum} مل)",
      copyFinish: "الانتهاء: {at} تقريبًا",
      copyFinishRange: "الانتهاء: ينتهي التقطير بين {from} و{to} تقريبًا",
      totalTime: "الوقت الكلي تقريبًا",
      scheduleTitle: "جدول الصبات",
      tipCircular: "صب بحركة دائرية هادية من الوسط للخارج، وتجنب صب الماء على الفلتر مباشرة.",
      tipScale: "الرقم عند كل صبة هو ما يجب أن يصل له الميزان (المجموع التراكمي).",
      timerTitle: "مؤقت التحضير",
      reset: "إعادة",
      resultAuto: "وصفتك: {g} جرام بُن — {mode}",
      modeHot: "ساخنة",
      modeIced: "باردة بالثلج",
      resultCustom: "{name}: {g} جرام بُن",
      formulaCustom: "وصفة مخصصة على ذوقك: <b>{g} جرام</b> بُن و<b>{hot} مل</b> ماء ساخن",
      formulaCustomIce: " و<b>{ice} جرام</b> ثلج",
      formulaCustomTemp: "، حرارة الماء <b>{temp}°</b>",
      formulaAuto: "<b dir=\"ltr\">{g} × {ratio} = {total}</b> مل مجموع الماء",
      formulaAutoIce: "، نقسمه نصفين: <b>{hot} مل</b> ماء ساخن للصب و<b>{ice} جرام</b> ثلج",
      bloomName: "الصبة 1 (الترطيب)",
      bloomHint: "حط القهوة في القمع واصببها على كل البن، ثم اضغط ابدأ التحضير وانتظر 45 ثانية",
      pourN: "الصبة {n}",
      pourHint: "اصببها عند 0:45 بحركة دائرية هادية",
      lastHint: "اصببها عند 1:30 تقريبًا، قبل ما ينشف الماء كامل عن القهوة",
      stepLine: "{name} — صب {amt} مل",
      scaleLine: "الميزان: {cum} مل",
      finishTitle: "خلصت — استمتع بقهوتك",
      finishIce: "حرّك الإبريق حتى يذوب الثلج وتتجانس القهوة",
      finishHot: "اتركها دقيقة تهدأ قبل أول رشفة",
      finishRange: "ينتهي التقطير بين {from} و{to}",
      approx: "تقريبًا",
      iceNote: "قبل ما تبدأ: حط {ice} جرام ثلج في إبريق التقديم، وصب القهوة الساخنة فوقه مباشرة عشان تبرد وتحافظ على نكهتها.",
      customNote: "ملاحظاتك: {notes}",
      tipTempCustom: "حرارة الماء: {temp}° مئوية حسب وصفتك.",
      tipTempIced: "حرارة الماء: 90–93° مئوية، وخلّها عند الطرف الأعلى مع الثلج.",
      tipTempHot: "حرارة الماء: 90–93° مئوية — أعلى من كذا مرارة، وأقل حموضة.",
      tipGrind: "درجة الطحنة: {grind} — والأفضل قريبة من حبيبات السكر.",
      tipGrindAuto: "درجة الطحنة: مثل حبيبات السكر — أنعم مرارة، وأخشن حموضة.",
      checkOk: "مجموع الصبات {sum} مل، مطابق لكمية الماء الساخن.",
      checkUnder: "مجموع الصبات {sum} مل، ناقص {diff} مل عن الماء الساخن ({hot} مل).",
      checkOver: "مجموع الصبات {sum} مل، زايد {diff} مل عن الماء الساخن ({hot} مل).",
      derived: "مجموع الماء: <b>{total} مل</b>",
      derivedRatio: " — نسبة تقريبية 1:{ratio}",
      pourNameAria: "اسم الصبة {n}",
      pourAmountAria: "كمية الصبة {n} بالملليتر",
      pourTimeAria: "وقت الصبة {n}",
      pourDelAria: "حذف الصبة {n}",
      defaultPour: "صبة",
      timerReady: "جاهز؟ جهّز الفلتر والبُن والماء",
      timerFirst: "البداية: {name} — {amt} مل",
      timerDone: "خلصت! قهوتك جاهزة",
      timerStep: "{name}: صب {amt} مل (الميزان يوصل {cum})",
      timerNext: "الصبة الجاية بعد {s} ثانية",
      timerDrawdown: "اتركها تنزل… تخلص بعد {s} ثانية تقريبًا",
      timerDrawdownRange: "اتركها تنزل… ينتهي التقطير بين {from} و{to}",
      start: "ابدأ التحضير",
      pause: "إيقاف مؤقت",
      resume: "أكمل",
      restart: "ابدأ من جديد",
      brewModeTitle: "وضع التحضير",
      brewModeOpen: "شاشة التحضير الكبيرة",
      brewModeMinimize: "تصغير",
      brewModeMinimizeAria: "تصغير شاشة التحضير والرجوع للصفحة، المؤقت يكمل",
      brewModeExpand: "تكبير",
      brewModeExpandAria: "تكبير شاشة التحضير والرجوع لوضع ملء الشاشة، المؤقت يكمل",
      brewModeProgress: "تقدّم التحضير من أول صبة إلى الانتهاء",
      brewModeOf: "من {finish}",
      brewModePourOf: "الصبة {n} من {total}",
      brewModeReadyStep: "استعد — الصبة 1 من {total}",
      brewModeDrawdownStep: "آخر خطوة — التقطير",
      brewModePourNow: "صب {amt} غ",
      brewModePourSoon: "أول صبة بعد {s} ثانية — جهّز الماء والفلتر",
      brewModeDrawdown: "اتركها تنزل على مهلها",
      brewModeScaleReach: "اصبب حتى",
      brewModeScaleFirst: "اصبب حتى",
      brewModeScaleFinal: "المجموع النهائي",
      brewModeGram: "غ",
      brewRestored: "رجعنا مؤقتك من آخر مرة",
      prepTitle: "قبل ما تبدأ",
      prepSub: "جهّز كل شيء أولًا، وآخر خطوة صبة الترطيب قبل ما تضغط البدء.",
      prepFilter: "اشطف الفلتر الورقي بماء ساخن",
      prepIce: "حط {ice} غ ثلج في السيرفر",
      prepTare: "صفّر الميزان",
      prepStart: "جاهز — ابدأ التحضير",
      prepSkip: "تخطي وابدأ",
      prepCancel: "مو الحين",
      prepTipSourTemp: "آخر مرة كان الطعم حامضًا — جرّب ترفع حرارة الماء من {from}° إلى {to}° هالمرة.",
      prepTipSourGrind: "آخر مرة كان الطعم حامضًا — ما نرفع حرارة الماء فوق 93°، فجرّب طحنة أنعم شوي، أقرب لحبيبات السكر.",
      prepTipBitterTemp: "آخر مرة كان الطعم مرًّا — جرّب تنزّل حرارة الماء من {from}° إلى {to}° هالمرة.",
      prepTipBitterGrind: "آخر مرة كان الطعم مرًّا — ما ننزّل حرارة الماء تحت 90°، فجرّب طحنة أخشن شوي، أقرب لحبيبات السكر.",
      prepTipDismiss: "إخفاء الاقتراح",
      prepBloom: "حط القهوة في القمع، واصبب صبة الترطيب {amt}غ على كل البن، ثم اضغط «ابدأ التحضير» ليبدأ عدّ 45 ثانية عشان البن يترطب صح.",
      prepBloomStart: "ابدأ عدّ 45 ثانية ترطيب",
      scheduleBeforeStart: "قبل البدء",
      readyBloomStep: "استعد — الترطيب أولًا",
      readyBloomNext: "بعد البدء: عدّ 45 ثانية ترطيب، ثم {name} — {amt}غ عند {at}",
      timerReadyBloom: "حط القهوة في القمع واصبب صبة الترطيب {amt} مل، ثم اضغط ابدأ التحضير",
      bloomDoneStep: "الصبة 1 من {total} — الترطيب تم ✓",
      bloomWaiting: "الترطيب — خلي البن يترطب",
      bloomReadyHint: "اصبب {amt}غ ترطيب، ثم ابدأ العد",
      bloomWaitHint: "الصبة الثانية بعد {s} ثانية",
      scaleNow: "الميزان الحين",
      pourNowHint: "اصبب {amt}غ الحين بحركة دائرية هادية",
      nextPourBeforeDry: "بعدها {name} — {amt}غ عند {at} تقريبًا، قبل ما ينشف الماء كامل عن القهوة",
      pourBeforeDryHint: "اصبب {amt}غ قبل ما ينشف الماء كامل عن القهوة",
      nextDrawdownGuide: "بعدها اتركها تنزل — ينتهي التحضير بين {from} و{to}",
      drawdownHint: "اتركها تنزل على مهلها — ينتهي التحضير تلقائيًا عند {to}",
      drawdownGuide: "الانتهاء عادة بين {from} و{to}",
      finishAutoHint: "ينتهي التقطير عادة بين {from} و{to}، والمؤقت ينتهي تلقائيًا عند {to}",
      totalTimeDone: "الوقت الإجمالي: {time}",
      barBloom: "الترطيب… {name} بعد {s} ثانية (عند {at})",
      barPourNow: "اصبب {name} حتى {cum}غ",
      barPourBeforeDry: "{name} قبل ما ينشف الماء كامل — حتى {cum}غ",
      barDrawdownAuto: "اتركها تنزل… ينتهي التحضير بين {from} و{to}",
      timerBloomStatus: "الترطيب تم — انتظر، الصبة الثانية بعد {s} ثانية",
      timerPourBeforeDry: "{name}: اصبب {amt} مل قبل ما ينشف الماء كامل (الميزان يوصل {cum})",
      timerDrawdownAuto: "اتركها تنزل… ينتهي التحضير تلقائيًا عند {to}",
      copyBloom: "قبل البدء — {name}: حط القهوة في القمع واصبب {amt} مل (الميزان {cum} مل)، ثم اضغط ابدأ التحضير وانتظر 45 ثانية",
      copyPourBeforeDry: "قبل ما ينشف الماء كامل (تقريبًا {at}) — {name}: اصبب {amt} مل (الميزان {cum} مل)",
      copyFinishAuto: "الانتهاء: ينتهي التقطير عادة بين {from} و{to}، والمؤقت ينتهي تلقائيًا عند {to}",
      brewModeNextPour: "التالي: {name} — {amt} غ عند {at}",
      brewModeNextFinish: "التالي: الانتهاء عند {at}",
      brewModeNextFinishRange: "التالي: ينتهي التقطير بين {from} و{to}",
      brewModeSeconds: "ثانية",
      flowCurrent: "الحالي",
      flowNext: "التالي",
      flowFinish: "الانتهاء",
      flowUntil: "حتى {cum}غ",
      phaseBloom: "الترطيب",
      phaseDrawdown: "التقطير",
      phaseReady: "استعد",
      paceGuide: "دليل الإيقاع",
      paceNote: "دليل بالوقت، مو قياس",
      paceAria: "دليل إيقاع الصب: اصبب حتى {cum} غرام. الرقم يتحرك بالوقت كدليل سرعة، ومو قياس من الميزان.",
      brewModeContextRecipe: "{g} جرام بُن • {mode} • {total} مل",
      ratingAsk: "كيف الطعم؟",
      summaryBean: "البُن",
      summaryRecipe: "الوصفة",
      summaryAutoRecipe: "وصفة رشفة",
      summaryCustomRecipe: "وصفة مخصصة",
      summaryAmount: "كمية البُن",
      summaryGrams: "{g} جرام",
      summaryWater: "الماء",
      summaryWaterMl: "{total} مل",
      summaryWaterSplit: "{hot} مل ساخن • {ice} جرام ثلج",
      summaryType: "النوع",
      summaryHot: "ساخنة",
      summaryIced: "باردة بالثلج",
      summaryFinishRange: "مدى الانتهاء",
      summaryRatio: "النسبة",
      summaryTotal: "الوقت الإجمالي",
      ratingAgain: "حضّر مرة ثانية",
      ratingSourTemp: "اقتراح للمرة الجاية: ارفع حرارة الماء من {from}° إلى {to}° — جرّبه إن حبيت، ما نفرضه عليك.",
      ratingSourGrind: "اقتراح للمرة الجاية: ما نرفع حرارة الماء فوق 93°، فجرّب طحنة أنعم شوي، أقرب لحبيبات السكر.",
      ratingBalancedTip: "ممتاز — نفس الوصفة ضبطت معك، خلك عليها المرة الجاية.",
      ratingBitterTemp: "اقتراح للمرة الجاية: نزّل حرارة الماء من {from}° إلى {to}° — جرّبه إن حبيت، ما نفرضه عليك.",
      ratingBitterGrind: "اقتراح للمرة الجاية: ما ننزّل حرارة الماء تحت 90°، فجرّب طحنة أخشن شوي، أقرب لحبيبات السكر.",
      ratingSaved: "انحفظت التحضيرة مع «{name}» في سجل التحضيرات.",
      ratingNoBean: "انحفظت التحضيرة في سجل التحضيرات (بدون كيس بن).",
      ratingSaveError: "تعذّر حفظ التقييم على جهازك.",
      navBeans: "أكياس البن",
      beansTitle: "أكياس البن",
      beansIntro: "صوّر كيس البن واحفظ اسمه وتفاصيله والوصفة التي ضبطت معه على جهازك، علشان ترجع له وتعرف كيف حضّرته آخر مرة.",
      beansPrivacyTitle: "خاص بك:",
      beansPrivacy: "الصور والتفاصيل وسجل التحضيرات تبقى على جهازك فقط، ولا تُرفع إلى خادم. وتقدر تنزّل نسخة احتياطية من الإعدادات علشان تنقلها لجهاز ثاني أو ترجع لها إذا انحذف التطبيق. قراءة الصورة تتم داخل المتصفح؛ أول مرة تُحمّل أداة القراءة وملفات اللغة فقط، ولا تُرسل صورتك.",
      beansSearchPh: "ابحث باسم البن أو المحمصة أو المنشأ",
      beanAdd: "+ أضف كيس بن",
      beansStepsAria: "خطوات التحضير",
      beansStepMethod: "✓ الطريقة",
      beansStepMethodSub: "يدويًا",
      beansStepDripper: "✓ الأداة",
      beansStepCoffee: "3 البن",
      beansStepCoffeeSub: "اختر كيسك",
      beansStepCup: "4 الكوب",
      beansStepCupSub: "الحجم والطعم",
      beansStepOf: "الخطوة 3 من 4",
      beanSnapTitle: "صوّر كيس البن",
      beanSnapText: "نقرأ الاسم والمحمصة والمنشأ والمعالجة والإيحاءات وتاريخ التحميص من الصورة على جهازك، وأنت تكمل ما لم نجده.",
      beanTakePhoto: "التقط صورة",
      beanUploadPhoto: "ارفع صورة",
      beanManualNamePh: "أو اكتب اسم البن",
      beanManualAdd: "أضف يدويًا",
      beansShelfTitle: "أكياسك",
      beansAll: "الكل {n}",
      beansCropsTitle: "رفّ البُن",
      beansCropsNone: "لا أكياس على الرف بعد",
      beansCropsOne: "كيس واحد على الرف",
      beansCropsTwo: "كيسان على الرف",
      beansCropsFew: "{n} أكياس على الرف",
      beansCropsMany: "{n} كيسًا على الرف",
      beanAddCrop: "أضف كيس",
      beanBrewFrom: "حضّر منه",
      beanBrewFromAria: "حضّر من {name}",
      beanOriginUnknown: "المنشأ غير محدد",
      beanWeightUnknown: "الوزن غير محدد",
      beanNewBag: "كيس جديد",
      beanNoRoastDate: "بلا تاريخ تحميص",
      beansBack: "رجوع",
      beansNext: "التالي: كوبك",
      navHome: "الرئيسية",
      navMyCoffees: "أكياس البن",
      navMyRecipes: "وصفاتي",
      navSettings: "الإعدادات",
      mobileNavAria: "التنقل الرئيسي",
      beanCaptureAria: "التقط صورة كيس البن",
      settingsTitle: "الإعدادات",
      settingsLanguage: "اللغة",
      langDevice: "لغة الجهاز",
      settingsTheme: "المظهر",
      glassTitle: "Liquid Glass",
      glassHint: "معاينة: زجاج شفاف بتمويه وحواف مضيئة",
      glassOn: "يعمل",
      glassOff: "موقوف",
      glassLevel: "نسبة Liquid Glass",
      glassLevelHint: "0 صلب تمامًا، وكل ما زادت النسبة صار الزجاج أوضح",
      beansEmptyTitle: "ما عندك أكياس محفوظة بعد",
      beansEmptyText: "اضغط «أضف كيس» أو «كيس جديد» لتصوير أول كيس بن وحفظ اسمه وتفاصيله ووصفته.",
      beansNoResults: "لا توجد أكياس مطابقة لبحثك.",
      beanFormIntro: "الصورة والتفاصيل تنحفظ على جهازك فقط.",
      beanAddTitle: "أضف كيس بن",
      beanEditTitle: "عدّل كيس البن",
      close: "إغلاق",
      cancel: "إلغاء",
      beanNoPhoto: "بدون صورة",
      beanChoosePhoto: "صوّر الكيس أو اختر صورة",
      beanPhotoHelp: "من الكاميرا أو المعرض. نقرأ معلومات الكيس تلقائيًا داخل جهازك، ثم تُصغّر الصورة قبل حفظها لتوفير المساحة.",
      beanRemovePhoto: "إزالة الصورة",
      beanName: "اسم البن *",
      beanNamePh: "مثال: إثيوبيا قوجي شاكيسو",
      beanRoastery: "المحمصة",
      beanRoasteryPh: "اسم المحمصة",
      beanOrigin: "بلد / منطقة المنشأ",
      beanOriginPh: "مثال: إثيوبيا — قوجي",
      beanRoastDate: "تاريخ التحميص",
      beanFlavor: "الإيحاءات",
      beanFlavorPh: "مثال: ياسمين، خوخ، عسل",
      beanNotes: "ملاحظات",
      beanNotesPh: "أي تفاصيل تريد تذكرها عن هذا الكيس",
      beanLinkRecipe: "اربط الوصفة الحالية بهذا البن",
      beanSave: "احفظ الكيس",
      beanNameRequired: "اكتب اسم البن أولًا.",
      beanPhotoError: "تعذّرت قراءة هذه الصورة. جرّب صورة أخرى بصيغة JPG أو PNG.",
      beanSaved: "تم حفظ «{name}» على جهازك.",
      beanUpdated: "تم تحديث «{name}».",
      beanDeleted: "تم حذف «{name}».",
      beanSaveError: "تعذّر الحفظ على جهازك. جرّب صورة أصغر أو احذف كيسًا قديمًا.",
      beanRoastedOn: "التحميص: {date}",
      beanLastBrew: "آخر تحضير: {date}",
      beanNeverBrewed: "لم يُحضّر بعد",
      beanRecipeTitle: "وصفة هذا البن",
      beanNoRecipe: "لا توجد وصفة مرتبطة بعد. اضبط الحاسبة ثم احفظ الوصفة الحالية لهذا البن.",
      beanUseRecipe: "استخدم وصفة هذا البن",
      beanSaveCurrent: "احفظ الوصفة الحالية لهذا البن",
      beanRecipeSaved: "تم حفظ الوصفة الحالية لبن «{name}».",
      beanRecipeApplied: "تم تجهيز وصفة «{name}» في الحاسبة والمؤقت.",
      beanLogBrew: "سجّل تحضيرة",
      beanHistory: "سجل التحضيرات",
      beanHistoryEmpty: "لا توجد تحضيرات مسجلة بعد — أول تحضيرة تخلصها بتنحفظ هنا تلقائيًا.",
      historySub: "كل تحضيرة تخلصها تنحفظ هنا تلقائيًا مع كيس البن ووصفتها وتقييم الطعم، وتبقى على جهازك.",
      historyEmpty: "لا توجد تحضيرات بعد. حضّر قهوتك وأول ما يخلص المؤقت بتنحفظ التحضيرة هنا تلقائيًا، حتى بدون كيس بن أو تقييم طعم. أو استورد نسختك الاحتياطية من الإعدادات.",
      historyCount: "{n} تحضيرة",
      historyNoBean: "تحضيرة بدون كيس بن",
      historyOpenBean: "افتح كيس البن",
      favoritesTitle: "المفضلة",
      favoritesSub: "التحضيرات والوصفات اللي علّمتها كمفضلة، محفوظة على جهازك.",
      favoritesEmpty: "لا توجد عناصر في المفضلة بعد. اسحب أي بطاقة يمينًا بالكامل لإضافتها، أو اضغط أيقونة النجمة أعلى البطاقة.",
      favoritesCount: "{n} في المفضلة",
      favoritesDrawerAria: "المفضلة، {n} عنصر",
      swipeHint: "اسحب البطاقة يمينًا بالكامل لإضافتها للمفضلة، ويسارًا بالكامل للحذف — أو استخدم الأيقونات أعلى البطاقة.",
      swipeTipLabel: "Tips",
      entryEditAria: "تعديل التحضيرة",
      entryDeleteAria: "حذف التحضيرة",
      entryFavoriteAddAria: "إضافة إلى المفضلة",
      entryFavoriteRemoveAria: "إزالة من المفضلة",
      entryEdit: "تعديل",
      entryFavorite: "مفضلة",
      entryFavorited: "بالمفضلة",
      entryDelete: "حذف",
      entryActionsAria: "إجراءات التحضيرة",
      entryBrew: "حضّر هذه الوصفة",
      entryBrewAria: "حضّر هذه الوصفة: {title}",
      entryBrewBusy: "عندك تحضيرة جارية الحين — خلّصها أو انهِها أولًا، وبعدها حضّر هذه الوصفة.",
      entryAddedFavorite: "أُضيفت «{title}» إلى المفضلة.",
      entryAlreadyFavorite: "«{title}» موجودة في المفضلة أصلًا.",
      entryRemovedFavorite: "أُزيلت «{title}» من المفضلة.",
      entryEditTitle: "تعديل التحضيرة",
      entryEditSub: "عدّل بيانات التحضيرة ووصفتها، وبتنحفظ على جهازك.",
      entryFieldTitle: "عنوان التحضيرة / الوصفة",
      entryFieldDate: "تاريخ ووقت التحضير",
      entryFieldTotal: "الوقت الإجمالي (دقيقة:ثانية)",
      entryFieldNote: "ملاحظة",
      entryFieldFavorite: "في قائمة المفضلة",
      entryRecipeTitle: "بيانات الوصفة",
      entrySave: "احفظ التعديلات",
      entrySaved: "انحفظت تعديلات «{title}».",
      entryEditError: "شيّك على القيم: جرامات البُن والماء والصبات والأوقات (دقيقة:ثانية) لازم تكون صحيحة.",
      entryDeleteTitle: "حذف التحضيرة؟",
      entryDeleteConfirm: "هل تريد حذف «{title}» من سجل التحضيرات والمفضلة؟",
      entryDeleteSub: "إذا أكّدت، بيبدأ عدّ تنازلي 5 ثوانٍ تقدر تتراجع فيه قبل الحذف النهائي.",
      entryDeleteYes: "نعم، احذف",
      entryDeleteCountdown: "سيُحذف «{title}» خلال {seconds} ثوانٍ…",
      entryDeletePending: "جارٍ حذف «{title}». اضغط تراجع للإلغاء.",
      entryUndo: "تراجع",
      entryDeleted: "انحذفت «{title}».",
      entryDeleteUndone: "تم التراجع، وبقيت «{title}» كما هي.",
      historyTotal: "الوقت الإجمالي: {time}",
      summaryFinish: "الانتهاء",
      historyPours: "الصبات",
      historyPourCol: "الصبة",
      historyPourTime: "الوقت",
      historyPourAmount: "الكمية",
      historyPourScale: "الميزان",
      tasteNone: "بدون تقييم",
      beanEdit: "تعديل",
      beanDelete: "حذف",
      beanDeleteConfirm: "تحذف «{name}» وصورته وسجل تحضيراته؟",
      beanDeleteYes: "نعم، احذف",
      beanTaste: "تقييم الطعم",
      tasteSour: "حامض",
      tasteBalanced: "متوازن",
      tasteBitter: "مر",
      beanBrewNotePh: "ملاحظة عن هذه التحضيرة (اختياري)",
      beanSaveBrew: "احفظ التحضيرة",
      beanBrewSaved: "تم تسجيل تحضيرة «{name}».",
      beanCurrentRecipe: "الوصفة الحالية: {summary}",
      beanRecipeSummary: "{g} جرام • {total} مل • {mode} • انتهاء {finish}",
      beanRecipeDetails: "ماء ساخن {hot} مل{ice} • حرارة {temp}° • طحنة {grind}",
      beanRecipeIce: " • ثلج {ice} جرام",
      beanPoursSummary: "الصبات: {pours}",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",
      drawerAria: "القائمة والإعدادات",
      drawerSub: "رشفة. لحظة. مزاج",
      splashSkip: "تخطي شاشة البداية",
      installDrawerTitle: "تطبيق رَشفة",
      installBannerTitle: "ثبّت رَشفة على شاشتك",
      installBannerText: "خلّ رَشفة تطبيقًا على شاشة تلفونك: أيقونة ذهبية تفتحها بضغطة، بملء الشاشة.",
      installSettingsTitle: "ثبّت رَشفة كتطبيق",
      installSettingsText: "ثبّت رَشفة على الشاشة الرئيسية لتلفونك لتفتح بملء الشاشة كتطبيق، بأيقونتها الذهبية. على آيفون من سفاري، وعلى أندرويد من كروم.",
      installBtn: "ثبّت رَشفة على شاشتك",
      installBtnSteps: "شوف طريقة التثبيت",
      installDismiss: "إخفاء بانر التثبيت",
      installReady: "جاهزة للتثبيت بضغطة وحدة من هذا المتصفح.",
      installIosHint: "على آيفون، التثبيت من سفاري بخطوات بسيطة — اضغط الزر واتبعها.",
      installFramedHint: "أنت تفتح رَشفة من داخل تطبيق Muse الحين؛ الإضافة للشاشة الرئيسية من هنا تثبّت Muse (أيقونة M وتسجيل دخول). افتح رابط رَشفة العام في سفاري وثبّتها من هناك — اضغط الزر للخطوات.",
      installAndroidHint: "اضغط الزر لعرض خطوات التثبيت من كروم.",
      installInstalled: "رَشفة مثبّتة على جهازك ✓",
      installInstalledText: "أنت تفتح رَشفة من أيقونتها على الشاشة الرئيسية، بملء الشاشة كتطبيق.",
      installIos1: "افتح رابط رَشفة العام في متصفح <b>سفاري (Safari)</b> على آيفونك — <b>مو من داخل تطبيق Muse</b>؛ الإضافة من داخل التطبيق تثبّت Muse نفسه (أيقونة M ويطلب تسجيل دخول)، مو رَشفة.",
      installIos2: "اضغط زر <b>المشاركة</b> أسفل سفاري — المربع اللي يطلع منه سهم لفوق.",
      installIos3: "مرّر واختر <b>«إضافة إلى الشاشة الرئيسية»</b>.",
      installIos4: "قبل ما تضغط <b>«إضافة»</b> تأكد: أيقونة رَشفة الذهبية واسم «رَشفة» ظهران تلقائيًا، والرابط تحت الاسم يبدأ بـ <b>muse.ai/s/</b>. إذا شفت أيقونة <b>M</b> أو رابط <b>muse.ai/?__pwa=1</b> اضغط إلغاء — أنت تضيف Muse مو رَشفة — واحذف أيقونة M القديمة إن كنت أضفتها. بعدها اضغط «إضافة» — والمفروض تفتح رَشفة من أيقونتها مباشرة بملء الشاشة، بدون تسجيل دخول؛ إن ما صار كذا، صوّر لي شاشة الإضافة وأشيّكها معك.",
      installIosNote: "ملاحظة: بيانات سفاري والتطبيق المثبّت منفصلة، فاستخدم النسخة الاحتياطية من الإعدادات علشان تنقل أكياسك ووصفاتك بينهما.",
      installAndroid1: "افتح رابط رَشفة في متصفح <b>كروم (Chrome)</b>.",
      installAndroid2: "اضغط زر <b>«ثبّت رَشفة على شاشتك»</b> هنا، أو قائمة <b>⋮</b> أعلى المتصفح.",
      installAndroid3: "اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.",
      installAndroid4: "أكّد <b>«تثبيت»</b> — وبتظهر أيقونة رَشفة مع تطبيقاتك، وتفتح بملء الشاشة.",
      drawerPages: "الصفحات",
      navCup: "كوبك",
      navBrew: "الوصفة والمؤقت",
      goBrew: "الوصفة والمؤقت",
      goAuto: "الحساب التلقائي",
      goSchedule: "جدول الصبات والمؤقت",
      settingsIntro: "اللغة والمظهر والصوت والنسبة الافتراضية وطاحنتك ونسختك الاحتياطية.",
      settingsGeneral: "عام",
      settingsBrew: "التحضير",
      settingsSound: "التنبيه الصوتي",
      settingsPrePour: "تنبيه قبل الصبة",
      settingsPrePourHint: "نغمة هادية واهتزاز خفيف قبل كل صبة بخمس ثواني",
      beanRemainingTitle: "باقي الكيس",
      beanRemaining: "باقي تقريبًا {g} غ • تحضيرات باقية: {n}",
      beanLowTitle: "قرب يخلص",
      beanEmptyTitle: "خلص تقريبًا",
      beanEmptyDetail: "باقي {g} غ",
      beanLowHomeTitle: "{name} — قرب يخلص",
      beanEmptyHomeTitle: "{name} — خلص تقريبًا",
      beanLowOpen: "ادخل صفحة الأكياس وشوف {name}",
      beanLowDismiss: "إخفاء تنبيه قرب النفاد",
      beanRemainingAdjust: "تعديل الباقي",
      beanRemainingAdjustHint: "ينحسب تلقائيًا من وزن الكيس ناقص غرامات كل تحضير. إذا استخدمت من الكيس برا التطبيق، عدّل الرقم هنا.",
      beanRemainingLabel: "الباقي بالغرام",
      beanRemainingSaved: "تعدّل باقي «{name}».",
      onboardAria: "التعريف برَشفة",
      onboardSkip: "تخطي",
      onboardNext: "التالي",
      onboardBack: "السابق",
      onboardStart: "ابدأ التحضير",
      onboardStep: "{n} من {total}",
      onboard1Text: "حاسبة V60 تحسب لك الماء والصبات والتوقيت بدقة.",
      onboard2Title: "صوّر كيس البن",
      onboard2Text: "نقرأ معلومات الكيس تلقائيًا ونحفظ وصفتك مع كل بن على جهازك، علشان ترجع لها متى ما بغيت.",
      onboard3Title: "حضّر بثقة",
      onboard3Text: "مؤقت بملء الشاشة: الترطيب أولًا، ثم صبّات تلقائية التوقيت حتى الانتهاء بين 2:45 و3:00.",
      onboardReplay: "إعادة عرض التعريف",
      themeDevice: "الجهاز",
      themeDark: "ليلي",
      themeLight: "نهاري",
      soundOnShort: "يعمل",
      soundOffShort: "صامت",
      settingsRatio: "النسبة الافتراضية",
      settingsRatioHint: "للحساب التلقائي وخطوة الكوب",
      settingsGrinder: "طاحنتي",
      settingsGrinderHint: "اختر موديل طاحنتك مرة، واقتراح الطحنة يطلع بعدد نقراتها من الصفر",
      settingsGrinderNone: "بدون طاحنة محددة",
      settingsGrinderStart: "نقطة بداية لطحنة مثل حبيبات السكر — عدد النقرات: {setting}. تقدير، عدّله حسب وقت التحضير والطعم.",
      grinderClicks: "{n} نقرة",
      grinderCardStart: "عدد النقرات: {setting}",
      grinderByPhoto: "اختر بالصورة",
      grinderCardsTitle: "اختر طاحنتك بالصورة",
      grinderCardsHint: "اضغط أي طاحنة لتكبيرها واختيارها — والنقرات تُحسب دائمًا من الصفر.",
      grinderHowZero: "النقرات تُحسب دائمًا من الصفر: أغلق الطاحنة تمامًا، ثم عدّ النقرات إلى العدد المحدد.",
      grinderModalNote: "نقطة بداية لطحنة قريبة من حبيبات السكر — تقدير، عدّله حسب وقت التحضير والطعم.",
      grinderModalHow: "ابدأ العد من الصفر لين توصل الرقم المحدد.",
      grinderModalSelect: "اختر هذه الطاحنة",
      grinderModalSelected: "مختارة حاليًا \u2713",
      grinderModalDeselect: "إلغاء اختيار هذه الطاحنة",
      grinderCardAria: "{model} — عدد النقرات: {setting}. اضغط للتكبير والاختيار",
      tipGrindGrinder: "درجة الطحنة: مثل حبيبات السكر — على طاحنتك {model} — عدد النقرات: {setting}. تقدير، عدّله حسب وقت التحضير والطعم.",
      grinderFiner: "({model}: عدد النقرات: {setting}، وروح أنعم بخطوة — تقدير، عدّل حسب الوقت والطعم.)",
      grinderCoarser: "({model}: عدد النقرات: {setting}، وروح أخشن بخطوة — تقدير، عدّل حسب الوقت والطعم.)",
      grinderPageIntro: "اختر موديل طاحنتك مرة وحدة، واقتراح الطحنة يطلع بعدد نقراتها من الصفر — بدون جداول وبدون تشتيت.",
      grinderHowTitle: "كيف تتعدل الطحنة؟",
      grinderHowFast: "نزل الماء سريع؟ الطحنة خشنة شوي — جرّب أنعم بخطوة المرة الجاية.",
      grinderHowMuddy: "تكوّنت طبقة طينية ونزل الماء بطيء؟ الطحنة ناعمة شوي — جرّب أخشن بخطوة.",
      grinderHowSugar: "والأفضل دائمًا قريبة من حبيبات السكر. بعد كل تحضير تسألك رَشفة كيف نزل الماء، والاقتراح يتعدل على نتيجتك.",
      prepGrinderAsk: "طاحنتك؟ اخترها مرة وحدة، واقتراح الطحنة يطلع بعدد نقراتها من الصفر",
      prepGrinderLater: "مو الحين",
      drainAsk: "كيف نزل الماء؟",
      drainFast: "نزل سريع",
      drainMuddy: "طيني وبطيء",
      drainLabelFast: "نزول سريع",
      drainLabelBalanced: "نزول متوازن",
      drainLabelMuddy: "طبقة طينية",
      entryDrain: "نزول الماء",
      drainNone: "بدون تسجيل",
      ratingDrainFast: "اقتراح للمرة الجاية: الماء نزل سريع، فالطحنة خشنة شوي — جرّب أنعم بخطوة، أقرب لحبيبات السكر.",
      ratingDrainMuddy: "اقتراح للمرة الجاية: الطبقة الطينية تعني طحنة ناعمة شوي — جرّب أخشن بخطوة، أقرب لحبيبات السكر.",
      ratingDrainFastMore: "والماء نزل سريع بعد، فالطحنة أنعم بخطوة.",
      ratingDrainMuddyMore: "والطبقة الطينية تعني طحنة أخشن بخطوة بعد.",
      prepTipDrainFast: "آخر مرة نزل الماء سريع — الطحنة كانت خشنة شوي، فجرّب أنعم بخطوة هالمرة، أقرب لحبيبات السكر.",
      prepTipDrainMuddy: "آخر مرة تكوّنت طبقة طينية — الطحنة كانت ناعمة شوي، فجرّب أخشن بخطوة هالمرة، أقرب لحبيبات السكر.",
      prepTipDrainFastMore: "والماء نزل سريع بعد، فالطحنة أنعم بخطوة.",
      prepTipDrainMuddyMore: "والطبقة الطينية تعني طحنة أخشن بخطوة بعد.",
      settingsData: "بياناتك ونسختك الاحتياطية",
      settingsDataText: "أكياس البن والصور والوصفات والإعدادات تنحفظ على جهازك فقط، ولا تُرفع إلى خادم. نزّل نسخة احتياطية علشان تنقلها لجهاز ثاني أو ترجع لها إذا انحذف التطبيق. عند الاستيراد تشوف معاينة أولًا وتختار الدمج أو الاستبدال. قراءة صورة الكيس تتم داخل المتصفح ولا تُرفع الصورة.",
      clearData: "مسح بيانات الجهاز",
      clearDataConfirm: "سيتم حذف أكياس البن وصورها وسجل التحضيرات ووصفتك وإعداداتك من هذا الجهاز. نسختك الاحتياطية المنزّلة ما تتأثر. لا يمكن التراجع.",
      clearDataYes: "نعم، امسح كل شيء",
      clearDataDone: "تم مسح بيانات هذا الجهاز.",
      backupExport: "نزّل نسخة احتياطية",
      backupImport: "استورد نسخة احتياطية",
      backupExported: "تم تنزيل النسخة الاحتياطية. احفظ الملف عندك علشان تستورده في زيارتك الجاية.",
      backupImported: "تم استيراد النسخة: {bags} كيس بن و{brews} تحضيرة.",
      backupImportError: "تعذّرت قراءة هذا الملف. اختر ملف نسخة احتياطية من رَشفة بصيغة JSON.",
      backupLastNever: "آخر نسخة احتياطية: ما سويت نسخة بعد — نزّل وحدة واحفظها خارج التطبيق.",
      backupLastToday: "آخر نسخة احتياطية: اليوم ({date}).",
      backupLastYesterday: "آخر نسخة احتياطية: أمس ({date}).",
      backupLastDays: "آخر نسخة احتياطية: قبل {n} يوم ({date}).",
      backupSize: "حجم بياناتك على هذا الجهاز تقريبًا: {size} — {bags} كيس بن و{brews} تحضيرة.",
      backupReminderTitle: "نسخة احتياطية تحمي بياناتك",
      backupReminderNew: "عندك {bags} كيس بن و{brews} تحضيرة بدون نسخة احتياطية محفوظة خارج التطبيق. نزّل ملفًا واحدًا فيه كل شيء.",
      backupReminderStale: "أضفت بيانات جديدة بعد آخر نسخة احتياطية ({date}). حدّث نسختك بملف واحد.",
      backupReminderOld: "آخر نسخة احتياطية كانت قبل {n} يوم. حدّثها بملف واحد فيه كل شيء.",
      backupReminderDismiss: "إخفاء تذكير النسخة الاحتياطية",
      importPreviewTitle: "معاينة النسخة الاحتياطية",
      importPreviewSub: "ملف من {date} — راجعه قبل ما نلمس بياناتك الحالية.",
      importPreviewSubNoDate: "راجع محتوى الملف قبل ما نلمس بياناتك الحالية.",
      importCountBags: "أكياس بن",
      importCountBrews: "تحضيرات",
      importCountPhotos: "صور أكياس",
      importCountFavorites: "في المفضلة",
      importMergeNote: "الدمج يضيف أكياس الملف وتحضيراته إلى بياناتك الحالية بدون حذف شيء، وإعداداتك الحالية تبقى كما هي.",
      importReplaceNote: "الاستبدال يحلّ بيانات الملف محل بيانات هذا الجهاز الحالية — وقبلها ننزّل نسخة احتياطية من الحالي تلقائيًا.",
      importMerge: "ادمج مع الحالي",
      importReplace: "استبدل الحالي",
      backupMerged: "تم الدمج: صار عندك {bags} كيس بن و{brews} تحضيرة.",
      backupReplaced: "تم الاستبدال: {bags} كيس بن و{brews} تحضيرة. ونزّلنا نسخة من بياناتك السابقة قبلها.",
      appVersion: "إصدار رَشفة: {version}",
      updateTitle: "يتوفر تحديث لرَشفة",
      updateDetail: "نسخة أحدث ({version}) جاهزة. ما نحدّث أثناء التحضير، ولا بدون ما تحفظ بياناتك.",
      updateNow: "حدّث الآن",
      updateBackupFirst: "نسخة احتياطية ثم تحديث",
      updateLater: "لاحقًا",
      updateDismiss: "إخفاء تنبيه التحديث",
      strengthAsk: "القوة؟",
      strengthLight: "خفيف",
      strengthBalanced: "متوازنة",
      strengthHeavy: "ثقيل",
      strengthLabelLight: "قوة خفيفة",
      strengthLabelHeavy: "قوة ثقيلة",
      ratingStrengthLight: "اقتراح للمرة الجاية: القوة خفيفة — جرّب نسبة أقوى شوي (مثل 1:14) بدون ما تغيّر الطحنة أو الحرارة.",
      ratingStrengthHeavy: "اقتراح للمرة الجاية: القوة ثقيلة — جرّب نسبة أخف شوي (مثل 1:16) بدون ما تغيّر الطحنة أو الحرارة.",
      prepTipStrengthLight: "آخر مرة كانت القوة خفيفة — جرّب نسبة أقوى شوي (مثل 1:14) هالمرة.",
      prepTipStrengthHeavy: "آخر مرة كانت القوة ثقيلة — جرّب نسبة أخف شوي (مثل 1:16) هالمرة.",
      beanBestTitle: "أفضل إعداد لهذا الكيس",
      beanBestDetail: "من تحضيرة متوازنة بتاريخ {date}: {summary}",
      beanBestUse: "جهّز أفضل إعداد",
      beanRoastDays: "اليوم {n} بعد التحميص",
      beanRoastToday: "حُمّص اليوم",
      beanOpenedDate: "تاريخ فتح الكيس (اختياري)",
      beanOpenedOn: "فُتح: {date}",
      ocrUncertainBadge: "قراءة غير مؤكدة — راجعه",
      ocrRetake: "إعادة تصوير الكيس",
      cupTitle: "كوبك",
      cupIntro: "ساخن أو بارد، الحجم، والطعم اللي تميل له.",
      cupStepCoffeeDone: "✓ البن",
      cupStepSub: "الحجم والطعم",
      cupNoBean: "بدون كيس محدد — تقدر تكمل، أو ارجع واختر كيس بن.",
      cupWithBean: "البن المختار: {name}",
      cupSize: "حجم الكوب",
      cupUnitAria: "وحدة حجم الكوب",
      cupMinus: "إنقاص حجم الكوب",
      cupPlus: "زيادة حجم الكوب",
      cupDerivedMl: "حجم الكوب؛ نحسب البن من النسبة: <b>{g} جرام</b> بن لمجموع <b>{total} مل</b>",
      cupDerivedG: "كمية البن؛ مجموع الماء من النسبة: <b>{total} مل</b> لـ<b>{g} جرام</b>",
      cupSplitIced: " — {hot} مل ماء ساخن و{ice} جرام ثلج",
      cupStyle: "الأسلوب",
      cupHot: "ساخن",
      cupIced: "بارد",
      cupTaste: "الطعم",
      tasteFruity: "فاكهي",
      tasteBalancedProfile: "متوازن",
      tasteSweet: "حلو",
      tasteChocolatey: "شوكولاتي",
      tasteFloral: "زهري",
      tasteBright: "مشرق",
      tasteFull: "ممتلئ الجسم",
      tasteLightProfile: "خفيف",
      cupRatioNote: "ذوق «{taste}» يضبط النسبة على <b>1:{ratio}</b>. تقدر تغيّر النسبة الافتراضية من الإعدادات.",
      cupBrew: "حضّر الوصفة",
      brewContextBean: "تحضير {name}",
      brewContextCup: "{size} مل • {mode} • طعم {taste} • نسبة 1:{ratio}",
      beanProcess: "المعالجة",
      beanProcessPh: "مثال: مغسولة / طبيعية / عسلية",
      beanWeight: "وزن الكيس",
      beanWeightPh: "مثال: 250 جرام",
      ocrAutoBadge: "قُرئ تلقائيًا — راجعه",
      ocrMissingBadge: "أضفها بنفسك",
      ocrReadingTitle: "نقرأ معلومات الكيس…",
      ocrReadingText: "القراءة تتم داخل متصفح جهازك ولا تُرفع الصورة. أول مرة قد تأخذ وقتًا أطول لتحميل أداة القراءة.",
      ocrReadingProgress: "جارٍ قراءة الصورة… {n}٪",
      ocrDoneTitle: "تمت قراءة الصورة",
      ocrDoneText: "وجدنا {n} من المعلومات وعبّيناها لك. راجعها وعدّل أي شيء، وأضف الحقول الفارغة بنفسك.",
      ocrWeakTitle: "القراءة ضعيفة",
      ocrWeakText: "ما قدرنا نستخرج معلومات واضحة من هذه الصورة. أضف التفاصيل بنفسك، أو جرّب صورة أقرب وإضاءة أوضح.",
      ocrFailedTitle: "تعذّرت القراءة التلقائية",
      ocrFailedText: "ما قدرنا نشغّل قراءة الصورة على هذا الجهاز أو الاتصال. الصورة محفوظة للمراجعة، وأضف المعلومات بنفسك.",
      ocrRawTitle: "النص المقروء من الصورة",
      soundOn: "التنبيه الصوتي: يعمل",
      soundOff: "التنبيه الصوتي: صامت"
    },
    en: {
      docTitle: "Rashfa | V60 Coffee Calculator",
      heroSub: "A V60 calculator: enter your coffee grams and get the water, ice, pours, and their timing — hot or iced.",
      heroTaglineHtml: "Sip <span class=\"tag-dot\" aria-hidden=\"true\">•</span> Moment <span class=\"tag-dot\" aria-hidden=\"true\">•</span> Mood",
      langAria: "Choose language",
      themeAria: "Toggle dark and light mode",
      themeToDark: "Dark mode",
      themeToLight: "Light mode",
      brandPlain: "Rashfa",
      brandTag: "Water, ice, and pours worked out for you",
      navAria: "Site sections",
      navCalc: "Calculator",
      navCustom: "Customize",
      navSchedule: "Pour schedule",
      navTimer: "Timer",
      navAbout: "About",
      aboutTitle: "About Rashfa",
      aboutIdeaTitle: "The idea",
      aboutP1: "Rashfa is a simple tool for brewing V60 coffee with precision: enter your coffee grams, and it works out the water, ice, number of pours, and the timing of each pour, with a timer that walks you through the brew step by step.",
      aboutStoryTitle: "How it started",
      aboutP2: "The idea came from a small, everyday need while making coffee: instead of calculating the water and pours by hand every time, I wanted a quick tool that gives me the full recipe in seconds — and also lets me enter my own recipe and use it while brewing.",
      aboutMeTitle: "About me",
      aboutP3: "I'm Hassan Al Siyabi, a software engineer passionate about building applications and developing digital solutions. I enjoy turning ideas into practical projects that combine technology with ease of use. Among these projects is Rashfa, an idea that started at my own coffee corner and grew into a digital space where I share my passion for specialty coffee.",
      footerDesc: "Rashfa is a simple V60 brewing calculator: enter your coffee grams and get the water, ice, pour schedule, and a timer that walks you through each step.",
      footerRights: "All rights reserved",
      settingsAria: "Coffee settings",
      gramsLabel: "How many grams of coffee?",
      gramUnit: "g",
      gramsAria: "Coffee in grams",
      rangeAria: "Coffee grams slider",
      presetsAria: "Preset amounts",
      modeLabel: "Hot or iced?",
      hot: "Hot",
      iced: "Iced",
      ratioLabel: "Strength (coffee-to-water ratio)",
      strong: "Strong",
      balanced: "Balanced",
      light: "Light",
      customTitle: "Customize recipe",
      customIntro: "Enter your recipe details yourself, and the pour schedule and timer will run on it while you brew.",
      sourceAria: "Recipe source",
      autoSource: "Automatic",
      customSource: "My recipe",
      myRecipe: "My recipe",
      cName: "Recipe name",
      cGramsHtml: "Coffee <span>(g)</span>",
      cGramsAria: "Coffee grams in your custom recipe",
      cTempHtml: "Water temp <span>(°C)</span>",
      cTempAria: "Water temperature in Celsius",
      cHotHtml: "Hot water <span>(ml)</span>",
      cHotAria: "Hot water to pour in milliliters",
      cIceHtml: "Ice in the server <span>(g)</span>",
      cIceAria: "Ice in grams",
      cGrind: "Grind size",
      cGrindPh: "e.g. like sugar grains",
      cFinishHtml: "Finish time <span>(min:sec)</span>",
      cFinishAria: "Finish time, minutes and seconds",
      poursHeadName: "Pour name",
      poursHeadAmount: "Amount (ml)",
      poursHeadTime: "Time",
      addPour: "+ Add pour",
      notesLabel: "Your brewing notes",
      notesPh: "e.g. swirl after the bloom, pour from low height",
      copyAuto: "Copy the automatic recipe and tweak it",
      fixSum: "Put the difference on the last pour",
      sessionNote: "Your recipe and settings are saved on this device. You can also download a backup from Settings to move or restore them.",
      resultAria: "Result",
      ml: "ml",
      totalWater: "Total water",
      hotWater: "Hot water to pour",
      iceLabel: "Ice in the server",
      poursUnit: "pours",
      pourCountLabel: "Number of pours",
      bloomAmountLabel: "Bloom water",
      waterTempLabel: "Water temp",
      tipsTitle: "Brewing tips",
      copyRecipe: "Copy recipe",
      copied: "Copied ✓",
      copyFailed: "Copy failed — try again",
      grindMediumFine: "like sugar grains",
      stopBrew: "Stop",
      barNext: "Next: {name} at {at} (in {s}s)",
      barDrawdown: "Let it draw down… done at {at}",
      barDrawdownRange: "Let it draw down… ends between {from} and {to}",
      copyTitle: "V60 recipe — Rashfa",
      copyCoffee: "Coffee: {g} g",
      copyTotal: "Total water: {total} ml",
      copyHot: "Hot water to pour: {hot} ml",
      copyIce: "Ice: {ice} g",
      copyTemp: "Water temp: {temp}°C",
      copyStep: "{at} — {name}: pour {amt} ml (scale {cum} ml)",
      copyFinish: "Finish: about {at}",
      copyFinishRange: "Finish: drawdown ends between {from} and {to}",
      totalTime: "Total time (approx.)",
      scheduleTitle: "Pour schedule",
      tipCircular: "Pour in a slow circular motion from the center outward, and avoid pouring directly onto the filter.",
      tipScale: "The number at each pour is what your scale should read (the running total).",
      timerTitle: "Brew timer",
      reset: "Reset",
      resultAuto: "Your recipe: {g} g coffee — {mode}",
      modeHot: "hot",
      modeIced: "iced",
      resultCustom: "{name}: {g} g coffee",
      formulaCustom: "Your own recipe: <b>{g} g</b> coffee and <b>{hot} ml</b> hot water",
      formulaCustomIce: " and <b>{ice} g</b> ice",
      formulaCustomTemp: ", water at <b>{temp}°C</b>",
      formulaAuto: "<b dir=\"ltr\">{g} × {ratio} = {total} ml</b> total water",
      formulaAutoIce: ", split in half: <b>{hot} ml</b> hot water to pour and <b>{ice} g</b> ice",
      bloomName: "Pour 1 (Bloom)",
      bloomHint: "Put the coffee in the dripper, pour over all of it, then tap Start brewing and wait 45 seconds",
      pourN: "Pour {n}",
      pourHint: "Pour at 0:45 in a slow circular motion",
      lastHint: "Pour at about 1:30, before the water fully dries off the coffee",
      stepLine: "{name} — pour {amt} ml",
      scaleLine: "Scale: {cum} ml",
      finishTitle: "Done — enjoy your coffee",
      finishIce: "Swirl the server until the ice melts and the coffee comes together",
      finishHot: "Let it settle for a minute before the first sip",
      finishRange: "Drawdown ends between {from} and {to}",
      approx: "approx.",
      iceNote: "Before you start: put {ice} g of ice in the server and brew the hot coffee straight over it, so it chills fast and keeps its flavor.",
      customNote: "Your notes: {notes}",
      tipTempCustom: "Water temperature: {temp}°C, per your recipe.",
      tipTempIced: "Water temperature: 90–93°C — stay near the top of the range with ice.",
      tipTempHot: "Water temperature: 90–93°C — hotter turns bitter, cooler turns sour.",
      tipGrind: "Grind size: {grind} — closest to sugar grains is best.",
      tipGrindAuto: "Grind size: like sugar grains — finer turns bitter, coarser turns sour.",
      checkOk: "Pours add up to {sum} ml, matching the hot water.",
      checkUnder: "Pours add up to {sum} ml — {diff} ml short of the hot water ({hot} ml).",
      checkOver: "Pours add up to {sum} ml — {diff} ml over the hot water ({hot} ml).",
      derived: "Total water: <b>{total} ml</b>",
      derivedRatio: " — roughly a 1:{ratio} ratio",
      pourNameAria: "Pour {n} name",
      pourAmountAria: "Pour {n} amount in milliliters",
      pourTimeAria: "Pour {n} time",
      pourDelAria: "Delete pour {n}",
      defaultPour: "Pour",
      timerReady: "Ready? Set up the filter, coffee, and water",
      timerFirst: "First up: {name} — {amt} ml",
      timerDone: "Done! Your coffee is ready",
      timerStep: "{name}: pour {amt} ml (scale reads {cum})",
      timerNext: "Next pour in {s}s",
      timerDrawdown: "Let it draw down… done in about {s}s",
      timerDrawdownRange: "Let it draw down… ends between {from} and {to}",
      start: "Start brewing",
      pause: "Pause",
      resume: "Resume",
      restart: "Start again",
      brewModeTitle: "Brew mode",
      brewModeOpen: "Full-screen brew mode",
      brewModeMinimize: "Minimize",
      brewModeMinimizeAria: "Minimize the brew screen and return to the page; the timer keeps running",
      brewModeExpand: "Expand",
      brewModeExpandAria: "Expand the brew screen back to full screen; the timer keeps running",
      brewModeProgress: "Brew progress from the first pour to the finish",
      brewModeOf: "of {finish}",
      brewModePourOf: "Pour {n} of {total}",
      brewModeReadyStep: "Get ready — pour 1 of {total}",
      brewModeDrawdownStep: "Last step — drawdown",
      brewModePourNow: "Pour {amt} g",
      brewModePourSoon: "First pour in {s}s — get the water and filter ready",
      brewModeDrawdown: "Let it draw down gently",
      brewModeScaleReach: "Pour to",
      brewModeScaleFirst: "Pour to",
      brewModeScaleFinal: "Final total",
      brewModeGram: "g",
      brewRestored: "Your timer is back",
      prepTitle: "Before you start",
      prepSub: "Get everything ready first — the bloom pour is the last step before you tap start.",
      prepFilter: "Rinse the paper filter with hot water",
      prepIce: "Put {ice} g of ice in the server",
      prepTare: "Tare the scale to zero",
      prepStart: "Ready — start brewing",
      prepSkip: "Skip & start",
      prepCancel: "Not now",
      prepTipSourTemp: "Last time it tasted sour — try raising the water from {from}°C to {to}°C this time.",
      prepTipSourGrind: "Last time it tasted sour — don't raise the water above 93°C; try a slightly finer grind, closer to sugar grains.",
      prepTipBitterTemp: "Last time it tasted bitter — try lowering the water from {from}°C to {to}°C this time.",
      prepTipBitterGrind: "Last time it tasted bitter — don't lower the water below 90°C; try a slightly coarser grind, closer to sugar grains.",
      prepTipDismiss: "Dismiss suggestion",
      prepBloom: "Put the coffee in the dripper and pour the {amt} g bloom over all of it, then tap “Start brewing” to begin the 45-second bloom count.",
      prepBloomStart: "Start the 45s bloom count",
      scheduleBeforeStart: "Before start",
      readyBloomStep: "Get ready — bloom first",
      readyBloomNext: "After start: a 45-second bloom count, then {name} — {amt} g at {at}",
      timerReadyBloom: "Put the coffee in the dripper, pour the {amt} ml bloom, then tap Start brewing",
      bloomDoneStep: "Pour 1 of {total} — bloom done ✓",
      bloomWaiting: "Blooming — let it soak",
      bloomReadyHint: "Pour the {amt} g bloom, then start",
      bloomWaitHint: "Second pour in {s}s",
      scaleNow: "Scale now",
      pourNowHint: "Pour {amt} g now in a slow circular motion",
      nextPourBeforeDry: "Then {name} — {amt} g at about {at}, before the water fully dries off the coffee",
      pourBeforeDryHint: "Pour {amt} g before the water fully dries off the coffee",
      nextDrawdownGuide: "Then let it draw down — the brew ends between {from} and {to}",
      drawdownHint: "Let it draw down gently — the brew ends automatically at {to}",
      drawdownGuide: "Usually finishes between {from} and {to}",
      finishAutoHint: "Drawdown usually ends between {from} and {to}; the timer ends automatically at {to}",
      totalTimeDone: "Total time: {time}",
      barBloom: "Blooming… {name} in {s}s (at {at})",
      barPourNow: "Pour {name} to {cum} g",
      barPourBeforeDry: "{name} before the water fully dries off — to {cum} g",
      barDrawdownAuto: "Let it draw down… the brew ends between {from} and {to}",
      timerBloomStatus: "Bloom done — wait, second pour in {s}s",
      timerPourBeforeDry: "{name}: pour {amt} ml before the water fully dries off (scale reads {cum})",
      timerDrawdownAuto: "Let it draw down… the brew ends automatically at {to}",
      copyBloom: "Before start — {name}: put the coffee in the dripper and pour {amt} ml (scale {cum} ml), then tap Start brewing and wait 45 seconds",
      copyPourBeforeDry: "Before the water fully dries off (about {at}) — {name}: pour {amt} ml (scale {cum} ml)",
      copyFinishAuto: "Finish: drawdown usually ends between {from} and {to}; the timer ends automatically at {to}",
      brewModeNextPour: "Next: {name} — {amt} g at {at}",
      brewModeNextFinish: "Next: finish at {at}",
      brewModeNextFinishRange: "Next: drawdown ends between {from} and {to}",
      brewModeSeconds: "seconds",
      flowCurrent: "Now",
      flowNext: "Next",
      flowFinish: "Finish",
      flowUntil: "to {cum} g",
      phaseBloom: "Bloom",
      phaseDrawdown: "Drawdown",
      phaseReady: "Get ready",
      paceGuide: "Pace guide",
      paceNote: "Time guide, not a reading",
      paceAria: "Pour pace guide: pour to {cum} grams. The number moves with time as a speed guide; it is not measured by your scale.",
      brewModeContextRecipe: "{g} g coffee • {mode} • {total} ml",
      ratingAsk: "How does it taste?",
      summaryBean: "Coffee",
      summaryRecipe: "Recipe",
      summaryAutoRecipe: "Rashfa recipe",
      summaryCustomRecipe: "Custom recipe",
      summaryAmount: "Coffee amount",
      summaryGrams: "{g} g",
      summaryWater: "Water",
      summaryWaterMl: "{total} ml",
      summaryWaterSplit: "{hot} ml hot • {ice} g ice",
      summaryType: "Type",
      summaryHot: "Hot",
      summaryIced: "Iced",
      summaryFinishRange: "Finish window",
      summaryRatio: "Ratio",
      summaryTotal: "Total time",
      ratingAgain: "Brew again",
      ratingSourTemp: "For next time, raise the water from {from}°C to {to}°C — only if you like; nothing is forced.",
      ratingSourGrind: "For next time, don't raise the water above 93°C — try a slightly finer grind, closer to sugar grains.",
      ratingBalancedTip: "Lovely — this recipe worked. Keep it the same next time.",
      ratingBitterTemp: "For next time, lower the water from {from}°C to {to}°C — only if you like; nothing is forced.",
      ratingBitterGrind: "For next time, don't lower the water below 90°C — try a slightly coarser grind, closer to sugar grains.",
      ratingSaved: "This brew is saved with “{name}” in your brew history.",
      ratingNoBean: "This brew is saved in your brew history (without a coffee bag).",
      ratingSaveError: "The rating could not be saved on this device.",
      navBeans: "Bean library",
      beansTitle: "Bean library",
      beansIntro: "Photograph each coffee bag and save its name, details, and the recipe that worked with it on this device, so you can brew it the same way again.",
      beansPrivacyTitle: "Private to you:",
      beansPrivacy: "Photos, details, and brew history stay on this device only and are not uploaded to a server. You can download a backup from Settings to move them to another device or restore them if the app is deleted. Photo reading runs in the browser; the first time only the reading tool and language files download, never your photo.",
      beansSearchPh: "Search by bean, roastery, or origin",
      beanAdd: "+ Add a coffee bag",
      beansStepsAria: "Brewing steps",
      beansStepMethod: "✓ Method",
      beansStepMethodSub: "By hand",
      beansStepDripper: "✓ Dripper",
      beansStepCoffee: "3 Coffee",
      beansStepCoffeeSub: "Your bag",
      beansStepCup: "4 Cup",
      beansStepCupSub: "Size & taste",
      beansStepOf: "Step 3 of 4",
      beanSnapTitle: "Snap your coffee",
      beanSnapText: "We read the name, roastery, origin, process, tasting notes, and roast date from the photo on your device; you add anything we miss.",
      beanTakePhoto: "Take photo",
      beanUploadPhoto: "Upload",
      beanManualNamePh: "or type the coffee name",
      beanManualAdd: "Add manually",
      beansShelfTitle: "Your bags",
      beansAll: "All {n}",
      beansCropsTitle: "Bean shelf",
      beansCropsNone: "No bags on the shelf yet",
      beansCropsOne: "One bag on the shelf",
      beansCropsTwo: "{n} bags on the shelf",
      beansCropsFew: "{n} bags on the shelf",
      beansCropsMany: "{n} bags on the shelf",
      beanAddCrop: "Add a bag",
      beanBrewFrom: "Brew with it",
      beanBrewFromAria: "Brew with {name}",
      beanOriginUnknown: "Origin not set",
      beanWeightUnknown: "Weight not set",
      beanNewBag: "New bag",
      beanNoRoastDate: "No roast date",
      beansBack: "Back",
      beansNext: "Next: your cup",
      navHome: "Home",
      navMyCoffees: "My coffees",
      navMyRecipes: "My recipes",
      navSettings: "Settings",
      mobileNavAria: "Main navigation",
      beanCaptureAria: "Take a photo of the coffee bag",
      settingsTitle: "Settings",
      settingsLanguage: "Language",
      langDevice: "Device language",
      settingsTheme: "Appearance",
      glassTitle: "Liquid Glass",
      glassHint: "Preview: translucent glass, blur, lit edges",
      glassOn: "On",
      glassOff: "Off",
      glassLevel: "Liquid Glass level",
      glassLevelHint: "0 is fully solid; higher makes the glass clearer",
      beansEmptyTitle: "No coffee bags saved yet",
      beansEmptyText: "Tap \u201cAdd a bag\u201d or \u201cNew bag\u201d to photograph your first coffee bag and save its name, details, and recipe.",
      beansNoResults: "No coffee bags match your search.",
      beanFormIntro: "The photo and details are saved on this device only.",
      beanAddTitle: "Add a coffee bag",
      beanEditTitle: "Edit coffee bag",
      close: "Close",
      cancel: "Cancel",
      beanNoPhoto: "No photo",
      beanChoosePhoto: "Photograph the bag or choose a photo",
      beanPhotoHelp: "Use the camera or your photo library. We read the bag details automatically on your device, then resize the photo before saving it to save space.",
      beanRemovePhoto: "Remove photo",
      beanName: "Bean name *",
      beanNamePh: "e.g. Ethiopia Guji Shakiso",
      beanRoastery: "Roastery",
      beanRoasteryPh: "Roastery name",
      beanOrigin: "Country / region of origin",
      beanOriginPh: "e.g. Ethiopia — Guji",
      beanRoastDate: "Roast date",
      beanFlavor: "Tasting notes",
      beanFlavorPh: "e.g. jasmine, peach, honey",
      beanNotes: "Notes",
      beanNotesPh: "Anything you want to remember about this bag",
      beanLinkRecipe: "Link the current recipe to this bean",
      beanSave: "Save bag",
      beanNameRequired: "Enter the bean name first.",
      beanPhotoError: "This photo could not be read. Try another JPG or PNG photo.",
      beanSaved: "“{name}” was saved on this device.",
      beanUpdated: "“{name}” was updated.",
      beanDeleted: "“{name}” was deleted.",
      beanSaveError: "Could not save on this device. Try a smaller photo or delete an old bag.",
      beanRoastedOn: "Roasted: {date}",
      beanLastBrew: "Last brewed: {date}",
      beanNeverBrewed: "Not brewed yet",
      beanRecipeTitle: "This bean's recipe",
      beanNoRecipe: "No recipe is linked yet. Set up the calculator, then save the current recipe to this bean.",
      beanUseRecipe: "Use this bean's recipe",
      beanSaveCurrent: "Save current recipe to this bean",
      beanRecipeSaved: "The current recipe was saved for “{name}”.",
      beanRecipeApplied: "The recipe for “{name}” is ready in the calculator and timer.",
      beanLogBrew: "Log a brew",
      beanHistory: "Brew history",
      beanHistoryEmpty: "No brews logged yet — your next finished brew will be saved here automatically.",
      historySub: "Every brew you finish is saved here automatically with its coffee bag, recipe, and taste rating, and stays on this device.",
      historyEmpty: "No brews yet. Brew your coffee and the moment the timer finishes, the brew is saved here automatically — even without a coffee bag or a taste rating. Or import your backup from Settings.",
      historyCount: "{n} brews",
      historyNoBean: "Brew without a coffee bag",
      historyOpenBean: "Open the coffee bag",
      favoritesTitle: "Favorites",
      favoritesSub: "Brews and recipes you marked as favorites, saved on this device.",
      favoritesEmpty: "Nothing in Favorites yet. Swipe any card fully right to add it, or tap the star icon at the top of the card.",
      favoritesCount: "{n} in Favorites",
      favoritesDrawerAria: "Favorites, {n} items",
      swipeHint: "Swipe a card fully right to add it to Favorites, or fully left to delete — or use the icons at the top of each card.",
      swipeTipLabel: "Tip",
      entryEditAria: "Edit brew",
      entryDeleteAria: "Delete brew",
      entryFavoriteAddAria: "Add to Favorites",
      entryFavoriteRemoveAria: "Remove from Favorites",
      entryEdit: "Edit",
      entryFavorite: "Favorite",
      entryFavorited: "Favorited",
      entryDelete: "Delete",
      entryActionsAria: "Brew actions",
      entryBrew: "Brew this recipe",
      entryBrewAria: "Brew this recipe: {title}",
      entryBrewBusy: "A brew is already in progress — finish or end it first, then brew this recipe.",
      entryAddedFavorite: "“{title}” was added to Favorites.",
      entryAlreadyFavorite: "“{title}” is already in Favorites.",
      entryRemovedFavorite: "“{title}” was removed from Favorites.",
      entryEditTitle: "Edit brew",
      entryEditSub: "Edit this brew and its recipe; changes save on this device.",
      entryFieldTitle: "Brew / recipe title",
      entryFieldDate: "Brew date and time",
      entryFieldTotal: "Total time (minutes:seconds)",
      entryFieldNote: "Note",
      entryFieldFavorite: "In the Favorites list",
      entryRecipeTitle: "Recipe details",
      entrySave: "Save changes",
      entrySaved: "Changes to “{title}” were saved.",
      entryEditError: "Check the values: coffee grams, water, pours, and times (minutes:seconds) must be valid.",
      entryDeleteTitle: "Delete this brew?",
      entryDeleteConfirm: "Delete “{title}” from your brew history and Favorites?",
      entryDeleteSub: "If you confirm, a 5-second countdown starts and you can undo before it is deleted for good.",
      entryDeleteYes: "Yes, delete",
      entryDeleteCountdown: "“{title}” will be deleted in {seconds} seconds…",
      entryDeletePending: "Deleting “{title}”. Tap Undo to cancel.",
      entryUndo: "Undo",
      entryDeleted: "“{title}” was deleted.",
      entryDeleteUndone: "Undone — “{title}” is still here.",
      historyTotal: "Total time: {time}",
      summaryFinish: "Finish",
      historyPours: "Pours",
      historyPourCol: "Pour",
      historyPourTime: "Time",
      historyPourAmount: "Amount",
      historyPourScale: "Scale",
      tasteNone: "Not rated",
      beanEdit: "Edit",
      beanDelete: "Delete",
      beanDeleteConfirm: "Delete “{name}”, its photo, and its brew history?",
      beanDeleteYes: "Yes, delete",
      beanTaste: "Taste rating",
      tasteSour: "Sour",
      tasteBalanced: "Balanced",
      tasteBitter: "Bitter",
      beanBrewNotePh: "Note about this brew (optional)",
      beanSaveBrew: "Save brew",
      beanBrewSaved: "A brew of “{name}” was logged.",
      beanCurrentRecipe: "Current recipe: {summary}",
      beanRecipeSummary: "{g} g • {total} ml • {mode} • finish {finish}",
      beanRecipeDetails: "Hot water {hot} ml{ice} • {temp}°C • grind {grind}",
      beanRecipeIce: " • ice {ice} g",
      beanPoursSummary: "Pours: {pours}",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      drawerAria: "Menu and settings",
      drawerSub: "Sip. Moment. Mood",
      splashSkip: "Skip the opening screen",
      installDrawerTitle: "The Rashfa app",
      installBannerTitle: "Install Rashfa on your home screen",
      installBannerText: "Keep Rashfa as an app on your phone: a golden icon you open with one tap, full-screen.",
      installSettingsTitle: "Install Rashfa as an app",
      installSettingsText: "Install Rashfa on your phone's home screen so it opens full-screen like an app, with its golden icon. On iPhone use Safari; on Android use Chrome.",
      installBtn: "Install Rashfa on your home screen",
      installBtnSteps: "Show me how to install",
      installDismiss: "Hide the install banner",
      installReady: "Ready to install in one tap from this browser.",
      installIosHint: "On iPhone, installation happens in Safari in a few simple steps — tap the button and follow them.",
      installFramedHint: "You are viewing Rashfa inside the Muse app right now; adding to the home screen from here installs Muse (the M icon and a sign-in). Open the public Rashfa link in Safari and install from there — tap the button for the steps.",
      installAndroidHint: "Tap the button to see the Chrome install steps.",
      installInstalled: "Rashfa is installed on your device ✓",
      installInstalledText: "You are opening Rashfa from its home-screen icon, full-screen like an app.",
      installIos1: "Open the public Rashfa link in <b>Safari</b> on your iPhone — <b>not from inside the Muse app</b>; adding from inside the app installs Muse itself (the M icon, asking you to sign in), not Rashfa.",
      installIos2: "Tap the <b>Share</b> button at the bottom of Safari — the square with an arrow pointing up.",
      installIos3: "Scroll and choose <b>“Add to Home Screen”</b>.",
      installIos4: "Before tapping <b>“Add”</b>, check: the golden Rashfa icon and the name “رَشفة” appeared automatically, and the address under the name starts with <b>muse.ai/s/</b>. If you see the <b>M</b> icon or <b>muse.ai/?__pwa=1</b>, cancel — you are adding Muse, not Rashfa — and delete the old M icon if you added it. Then tap “Add” — Rashfa should open from its icon directly, full-screen, with no sign-in; if it does not, screenshot the Add screen and we will check it together.",
      installIosNote: "Note: Safari and the installed app keep separate data, so use the backup in Settings to carry your bags and recipes between them.",
      installAndroid1: "Open the Rashfa link in <b>Chrome</b>.",
      installAndroid2: "Tap the <b>“Install Rashfa on your home screen”</b> button here, or the <b>⋮</b> menu at the top of the browser.",
      installAndroid3: "Choose <b>“Install app”</b> or <b>“Add to Home screen”</b>.",
      installAndroid4: "Confirm <b>“Install”</b> — the Rashfa icon appears with your apps and opens full-screen.",
      drawerPages: "Pages",
      navCup: "Your cup",
      navBrew: "Recipe & timer",
      goBrew: "Recipe & timer",
      goAuto: "Automatic calculator",
      goSchedule: "Pour schedule & timer",
      settingsIntro: "Language, appearance, sound, default ratio, your grinder, and your backup.",
      settingsGeneral: "General",
      settingsBrew: "Brewing",
      settingsSound: "Sound alerts",
      settingsPrePour: "Pre-pour alert",
      settingsPrePourHint: "A soft tone and a gentle vibration five seconds before each pour",
      beanRemainingTitle: "Left in the bag",
      beanRemaining: "About {g} g left • brews left: {n}",
      beanLowTitle: "Running low",
      beanEmptyTitle: "Almost finished",
      beanEmptyDetail: "{g} g left",
      beanLowHomeTitle: "{name} is running low",
      beanEmptyHomeTitle: "{name} is almost finished",
      beanLowOpen: "Open the bean bags page to see {name}",
      beanLowDismiss: "Hide the low-stock alert",
      beanRemainingAdjust: "Adjust remaining",
      beanRemainingAdjustHint: "Worked out automatically from the bag weight minus each brew's grams. If you used some outside the app, adjust the number here.",
      beanRemainingLabel: "Remaining (g)",
      beanRemainingSaved: "Remaining updated for “{name}”.",
      onboardAria: "Meet Rashfa",
      onboardSkip: "Skip",
      onboardNext: "Next",
      onboardBack: "Back",
      onboardStart: "Start brewing",
      onboardStep: "{n} of {total}",
      onboard1Text: "A V60 calculator that works out your water, pours, and timing precisely.",
      onboard2Title: "Snap your bean bag",
      onboard2Text: "We read the bag's details automatically and save your recipe with each coffee on this device, so you can come back to it anytime.",
      onboard3Title: "Brew with confidence",
      onboard3Text: "A full-screen timer: bloom first, then automatically timed pours to a 2:45–3:00 finish.",
      onboardReplay: "Show the intro again",
      themeDevice: "Device",
      themeDark: "Dark",
      themeLight: "Light",
      soundOnShort: "On",
      soundOffShort: "Off",
      settingsRatio: "Default ratio",
      settingsRatioHint: "For the automatic calculator and cup step",
      settingsGrinder: "My grinder",
      settingsGrinderHint: "Pick your grinder model once, and grind suggestions show its clicks from zero",
      settingsGrinderNone: "No grinder selected",
      settingsGrinderStart: "Starting point for a sugar-grain grind — number of clicks: {setting}. An estimate; adjust by brew time and taste.",
      grinderClicks: "{n} clicks",
      grinderCardStart: "Number of clicks: {setting}",
      grinderByPhoto: "Choose by photo",
      grinderCardsTitle: "Choose your grinder by photo",
      grinderCardsHint: "Tap any grinder to enlarge it and choose it — clicks always count from zero.",
      grinderHowZero: "Clicks always count from zero: close the grinder fully, then count the clicks up to the number shown.",
      grinderModalNote: "A starting point for a grind close to sugar grains — an estimate; adjust by brew time and taste.",
      grinderModalHow: "Start counting from zero to the number.",
      grinderModalSelect: "Choose this grinder",
      grinderModalSelected: "Currently selected \u2713",
      grinderModalDeselect: "Deselect this grinder",
      grinderCardAria: "{model} — number of clicks: {setting}. Tap to enlarge and choose",
      tipGrindGrinder: "Grind size: like sugar grains — on your {model} — number of clicks: {setting}. An estimate; adjust by brew time and taste.",
      grinderFiner: "({model}: number of clicks: {setting}, then go one step finer — an estimate; adjust by time and taste.)",
      grinderCoarser: "({model}: number of clicks: {setting}, then go one step coarser — an estimate; adjust by time and taste.)",
      grinderPageIntro: "Pick your grinder model once, and grind suggestions show its clicks from zero — no tables, no clutter.",
      grinderHowTitle: "How the grind adjusts",
      grinderHowFast: "Water drained fast? The grind was a bit coarse — go one step finer next time.",
      grinderHowMuddy: "A muddy layer and slow drawdown? The grind was a bit fine — go one step coarser.",
      grinderHowSugar: "Best is always close to sugar grains. After each brew Rashfa asks how the water drained, and the suggestion adjusts to your result.",
      prepGrinderAsk: "Your grinder? Pick it once and grind suggestions show its clicks from zero",
      prepGrinderLater: "Not now",
      drainAsk: "How did the water drain?",
      drainFast: "Drained fast",
      drainMuddy: "Muddy & slow",
      drainLabelFast: "Fast drain",
      drainLabelBalanced: "Even drain",
      drainLabelMuddy: "Muddy layer",
      entryDrain: "Water drain",
      drainNone: "Not recorded",
      ratingDrainFast: "For next time: the water drained fast, so the grind was a bit coarse — go one step finer, closer to sugar grains.",
      ratingDrainMuddy: "For next time: a muddy layer means the grind was a bit fine — go one step coarser, closer to sugar grains.",
      ratingDrainFastMore: "The water also drained fast, so go one step finer as well.",
      ratingDrainMuddyMore: "The muddy layer also means one step coarser.",
      prepTipDrainFast: "Last time the water drained fast — the grind was a bit coarse, so go one step finer this time, closer to sugar grains.",
      prepTipDrainMuddy: "Last time a muddy layer formed — the grind was a bit fine, so go one step coarser this time, closer to sugar grains.",
      prepTipDrainFastMore: "The water also drained fast, so one step finer on the grind too.",
      prepTipDrainMuddyMore: "The muddy layer also means one step coarser.",
      settingsData: "Your data & backup",
      settingsDataText: "Coffee bags, photos, recipes, and settings are saved on this device only and are not uploaded to a server. Download a backup to move them to another device or restore them if the app is deleted. Importing shows a preview first, then you choose merge or replace. Bag-photo reading happens in the browser; the photo is not uploaded.",
      clearData: "Clear device data",
      clearDataConfirm: "This deletes your coffee bags, photos, brew history, recipe, and settings from this device. A backup file you downloaded is not affected. This cannot be undone.",
      clearDataYes: "Yes, clear everything",
      clearDataDone: "This device’s data was cleared.",
      backupExport: "Download backup",
      backupImport: "Import backup",
      backupExported: "Backup downloaded. Keep the file so you can import it on your next visit.",
      backupImported: "Backup imported: {bags} coffee bags and {brews} brews.",
      backupImportError: "Could not read that file. Choose a Rashfa backup file in JSON format.",
      backupLastNever: "Last backup: none yet — download one and keep it outside the app.",
      backupLastToday: "Last backup: today ({date}).",
      backupLastYesterday: "Last backup: yesterday ({date}).",
      backupLastDays: "Last backup: {n} days ago ({date}).",
      backupSize: "Your data on this device is about {size} — {bags} coffee bags and {brews} brews.",
      backupReminderTitle: "A backup protects your data",
      backupReminderNew: "You have {bags} coffee bags and {brews} brews with no backup saved outside the app. Download one file with everything.",
      backupReminderStale: "You added new data after your last backup ({date}). Refresh it with one file.",
      backupReminderOld: "Your last backup was {n} days ago. Refresh it with one file that holds everything.",
      backupReminderDismiss: "Hide the backup reminder",
      importPreviewTitle: "Backup preview",
      importPreviewSub: "File from {date} — check it before we touch your current data.",
      importPreviewSubNoDate: "Check the file before we touch your current data.",
      importCountBags: "Coffee bags",
      importCountBrews: "Brews",
      importCountPhotos: "Bag photos",
      importCountFavorites: "Favorites",
      importMergeNote: "Merging adds the file's bags and brews to your current data without deleting anything, and your current settings stay as they are.",
      importReplaceNote: "Replacing puts the file's data in place of this device's current data — and we download a backup of the current data first, automatically.",
      importMerge: "Merge with current",
      importReplace: "Replace current",
      backupMerged: "Merged: you now have {bags} coffee bags and {brews} brews.",
      backupReplaced: "Replaced: {bags} coffee bags and {brews} brews. We downloaded a backup of your previous data first.",
      appVersion: "Rashfa version: {version}",
      updateTitle: "A Rashfa update is available",
      updateDetail: "A newer version ({version}) is ready. We never update during a brew, or before your data is saved.",
      updateNow: "Update now",
      updateBackupFirst: "Back up, then update",
      updateLater: "Later",
      updateDismiss: "Hide the update notice",
      strengthAsk: "Strength?",
      strengthLight: "Light",
      strengthBalanced: "Balanced",
      strengthHeavy: "Heavy",
      strengthLabelLight: "Light strength",
      strengthLabelHeavy: "Heavy strength",
      ratingStrengthLight: "Suggestion for next time: it was light — try a slightly stronger ratio (like 1:14) without changing grind or temperature.",
      ratingStrengthHeavy: "Suggestion for next time: it was heavy — try a slightly lighter ratio (like 1:16) without changing grind or temperature.",
      prepTipStrengthLight: "Last time it was light — try a slightly stronger ratio (like 1:14) this time.",
      prepTipStrengthHeavy: "Last time it was heavy — try a slightly lighter ratio (like 1:16) this time.",
      beanBestTitle: "Best setting for this bag",
      beanBestDetail: "From a balanced brew on {date}: {summary}",
      beanBestUse: "Set up the best setting",
      beanRoastDays: "Day {n} after roast",
      beanRoastToday: "Roasted today",
      beanOpenedDate: "Date opened (optional)",
      beanOpenedOn: "Opened: {date}",
      ocrUncertainBadge: "Uncertain reading — check it",
      ocrRetake: "Retake the bag photo",
      cupTitle: "Your cup",
      cupIntro: "Hot or iced pour-over, the amount and taste.",
      cupStepCoffeeDone: "✓ Coffee",
      cupStepSub: "Size & taste",
      cupNoBean: "No bag selected — you can continue, or go back and choose a coffee bag.",
      cupWithBean: "Selected coffee: {name}",
      cupSize: "Cup size",
      cupUnitAria: "Cup size unit",
      cupMinus: "Decrease cup size",
      cupPlus: "Increase cup size",
      cupDerivedMl: "Cup size; we work out the coffee from the ratio: <b>{g} g</b> coffee for <b>{total} ml</b> total",
      cupDerivedG: "Coffee amount; total water from the ratio: <b>{total} ml</b> for <b>{g} g</b>",
      cupSplitIced: " — {hot} ml hot water and {ice} g ice",
      cupStyle: "Style",
      cupHot: "Hot",
      cupIced: "Iced",
      cupTaste: "Taste",
      tasteFruity: "Fruity",
      tasteBalancedProfile: "Balanced",
      tasteSweet: "Sweet",
      tasteChocolatey: "Chocolatey",
      tasteFloral: "Floral",
      tasteBright: "Bright",
      tasteFull: "Full-bodied",
      tasteLightProfile: "Light",
      cupRatioNote: "A “{taste}” taste sets the ratio to <b>1:{ratio}</b>. You can change the default ratio in Settings.",
      cupBrew: "Brew recipe",
      brewContextBean: "Brewing {name}",
      brewContextCup: "{size} ml • {mode} • {taste} taste • 1:{ratio} ratio",
      beanProcess: "Process",
      beanProcessPh: "e.g. washed / natural / honey",
      beanWeight: "Bag weight",
      beanWeightPh: "e.g. 250 g",
      ocrAutoBadge: "Read automatically — check it",
      ocrMissingBadge: "Add it yourself",
      ocrReadingTitle: "Reading the bag…",
      ocrReadingText: "Reading happens in your device's browser and the photo is not uploaded. The first time may take longer while the reading tool downloads.",
      ocrReadingProgress: "Reading the photo… {n}%",
      ocrDoneTitle: "Photo read",
      ocrDoneText: "We found {n} details and filled them in. Check and edit anything, and add the empty fields yourself.",
      ocrWeakTitle: "Weak reading",
      ocrWeakText: "We could not extract clear details from this photo. Add them yourself, or try a closer photo in clearer light.",
      ocrFailedTitle: "Automatic reading failed",
      ocrFailedText: "We could not run photo reading on this device or connection. The photo is kept for reference; add the details yourself.",
      ocrRawTitle: "Text read from the photo",
      soundOn: "Sound alerts: on",
      soundOff: "Sound alerts: off"
    }
  };
  var lang = "ar";
  // "auto" follows the phone's language; "ar"/"en" is a manual choice
  // that is saved and wins over the device language.
  var langMode = "auto";
  function deviceLang(){
    var tag = ((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase();
    return tag.indexOf("ar") === 0 ? "ar" : "en";
  }
  function resolvedLang(){ return langMode === "auto" ? deviceLang() : langMode; }
  function t(key, vars){
    var text = (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
    if (vars){
      Object.keys(vars).forEach(function(k){
        text = text.split("{" + k + "}").join(vars[k]);
      });
    }
    return text;
  }

  /* ---------- light / dark mode ---------- */
  var themeBtn = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-toggle-label");
  var themeChosen = false; // true once the user taps the toggle
  function applyTheme(theme){
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    themeLabel.textContent = theme === "dark" ? t("themeToLight") : t("themeToDark");
    document.querySelectorAll("[data-theme-toggle]").forEach(function(btn){
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.textContent = theme === "dark" ? t("themeToLight") : t("themeToDark");
    });
    document.querySelectorAll('meta[name="theme-color"]').forEach(function(meta){
      meta.setAttribute("content", theme === "dark" ? "#312114" : "#f8f1e7");
    });
  }
  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  themeBtn.addEventListener("click", function(){
    themeChosen = true;
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    if (typeof saveState === "function") saveState();
  });
  // Follow the device mode until the user picks one manually.
  if (window.matchMedia){
    var schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    var onSchemeChange = function(e){ if (!themeChosen) applyTheme(e.matches ? "dark" : "light"); };
    if (schemeQuery.addEventListener) schemeQuery.addEventListener("change", onSchemeChange);
    else if (schemeQuery.addListener) schemeQuery.addListener(onSchemeChange);
  }

  /* Persistent on-device store (GitHub Pages copy). Settings, recipe,
     brew timer/history, and drafts live in localStorage under rashfa*
     keys; coffee bags also live in IndexedDB (see bean library) so
     photos are not limited by the localStorage quota. Only rashfa*
     keys are ever enumerated, exported, or cleared: this origin is
     shared with the owner's other Pages projects. If localStorage is
     unavailable (private mode), fall back to memory for this visit. */
  var memoryStore = (function(){
    var fallback = {};
    var ls = null;
    try {
      localStorage.setItem("__rashfa_probe__", "1");
      localStorage.removeItem("__rashfa_probe__");
      ls = localStorage;
    } catch(e){ ls = null; }
    function keys(){
      if (!ls) return Object.keys(fallback);
      var out = [];
      for (var i = 0; i < ls.length; i++){
        var k = ls.key(i);
        if (k && k.indexOf("rashfa") === 0) out.push(k);
      }
      return out;
    }
    return {
      getItem: function(k){
        if (ls) { try { return ls.getItem(k); } catch(e){} }
        return Object.prototype.hasOwnProperty.call(fallback, k) ? fallback[k] : null;
      },
      setItem: function(k, v){
        v = String(v);
        if (ls) { ls.setItem(k, v); return; }
        fallback[k] = v;
      },
      removeItem: function(k){
        if (ls) { try { ls.removeItem(k); } catch(e){} }
        delete fallback[k];
      },
      key: function(i){ return keys()[i] || null; },
      get length(){ return keys().length; },
      dump: function(){
        var out = {}, self = this;
        keys().forEach(function(k){ out[k] = self.getItem(k); });
        return out;
      },
      load: function(obj){
        var self = this;
        keys().forEach(function(k){ self.removeItem(k); });
        Object.keys(obj || {}).forEach(function(k){
          if (k.indexOf("rashfa") === 0) self.setItem(k, String(obj[k]));
        });
      }
    };
  })();

  var savedState = null;
  try { savedState = JSON.parse(memoryStore.getItem("rashfa-v1") || "null"); } catch(e){}
  if (!savedState || typeof savedState !== "object" || Array.isArray(savedState)) savedState = null;
  if (savedState && (savedState.langMode === "ar" || savedState.langMode === "en" || savedState.langMode === "auto"))
    langMode = savedState.langMode;
  // Intro flag: persisted on this device; the intro opens once on a
  // first visit (after the splash) and is replayable from Settings.
  var onboarded = !!(savedState && savedState.onboarded === true);

  // Saved data can come from an older version or be partly damaged.
  // Normalize it before use so one bad field cannot stop the page.
  function sanitizeCustom(raw){
    if (!raw || typeof raw !== "object" || !Array.isArray(raw.steps)) return null;
    var savedLang = resolvedLang();
    var steps = [];
    raw.steps.forEach(function(step, i){
      if (!step || typeof step !== "object") return;
      steps.push({
        name: typeof step.name === "string" && step.name.trim()
          ? step.name : (savedLang === "en" ? "Pour " + (i + 1) : "الصبة " + (i + 1)),
        amount: Math.round(clampNum(step.amount, 0, 3000, 0)),
        at: Math.round(clampNum(step.at, 0, 3600, i * 45))
      });
    });
    if (!steps.length) return null;
    var lastAt = steps.reduce(function(max, step){ return Math.max(max, step.at); }, 0);
    var temp = Number(raw.temp);
    return {
      name: typeof raw.name === "string" ? raw.name : "",
      grams: clampNum(raw.grams, 1, 200, 20),
      hot: Math.round(clampNum(raw.hot, 0, 3000, 0)),
      ice: Math.round(clampNum(raw.ice, 0, 3000, 0)),
      temp: isFinite(temp) && temp > 0 ? clampNum(temp, 70, 100, 93) : null,
      grind: typeof raw.grind === "string" ? raw.grind : "",
      finish: Math.max(Math.round(clampNum(raw.finish, 30, 3600, Math.max(180, lastAt + 45))), lastAt + 15),
      notes: typeof raw.notes === "string" ? raw.notes : "",
      steps: steps
    };
  }

  var CUP_TASTES = ["fruity","balanced","sweet","chocolatey","floral","bright","full","light"];
  function sanitizeCup(raw){
    raw = raw && typeof raw === "object" ? raw : {};
    var totalMl = Math.round(clampNum(raw.totalMl, 75, 1000, 250));
    var grams = Math.round(clampNum(raw.grams, 5, 100, totalMl / 15) * 10) / 10;
    return {
      unit: raw.unit === "g" ? "g" : "ml",
      totalMl: totalMl,
      grams: grams,
      mode: raw.mode === "iced" ? "iced" : "hot",
      taste: CUP_TASTES.indexOf(raw.taste) >= 0 ? raw.taste : "balanced"
    };
  }
  /* My grinder: the user picks their model once in Settings, and
     grind suggestions then show only that grinder's number — never
     a table of every model. Each setting is a starting estimate
     for a sugar-grain V60 grind, anchored on the Comandante C40
     MK4 at 22 clicks with the Timemore equivalents from the
     Pourist converter table at that point. Estimates only: the
     user adjusts by brew time and taste. */
  var GRINDERS = [
    { id: "comandante-c40", name: "Comandante C40 MK4", setting: "22" },
    { id: "timemore-c2", name: "Timemore C2 / C2 Max", setting: "18" },
    { id: "timemore-c3", name: "Timemore C3 / C3S / C3S Pro", setting: "12" },
    { id: "timemore-c5", name: "Timemore C5 / C5 Pro", setting: "12.1" },
    { id: "timemore-c3-esp", name: "Timemore C3 ESP / ESP Pro", setting: "1.4.2" },
    { id: "timemore-c5-esp", name: "Timemore C5 ESP / ESP Pro", setting: "1.5.2" },
    { id: "timemore-s3", name: "Timemore S3", setting: "3.6" },
    { id: "timemore-s3-esp", name: "Timemore S3 ESP", setting: "5.5" },
    { id: "timemore-s5", name: "Timemore S5 / S5 Pro", setting: "5.2" },
    { id: "timemore-millab-m01", name: "Timemore × Millab M01", setting: "5.8" },
    { id: "timemore-chestnut-x", name: "Timemore Chestnut X", setting: "13" }
  ];
  /* Real grinder photos, background removed, embedded so the
     published copy needs no extra image files. */
  var GRINDER_IMAGES = {
    "comandante-c40": "data:image/webp;base64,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",
    "timemore-c2": "data:image/webp;base64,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",
    "timemore-c3": "data:image/webp;base64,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",
    "timemore-c5": "data:image/webp;base64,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",
    "timemore-c3-esp": "data:image/webp;base64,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",
    "timemore-c5-esp": "data:image/webp;base64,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",
    "timemore-s3": "data:image/webp;base64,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",
    "timemore-s3-esp": "data:image/webp;base64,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",
    "timemore-s5": "data:image/webp;base64,UklGRqRoAABXRUJQVlA4WAoAAAAQAAAAfwIAfwIAQUxQSDEzAAAB/6WgbRtmK3/YZxdARChs2wbpmHdH5BeC+4DnqE/zPqK+nqY+HxV5npMDhhCBJElu2AbrXQl0gv3/g2WkAqRyj+j/BMS/mbnji1U7aJ+z4W3bK1xle8+1ICLu2hIkd3ALt3AOhecc+aFqqnhdj/b3itCKJIHXAvLxfa6p9ydAGsoOU1U/0MxtN5BGIuwG0pQbSCNx+TS4dSYifBqM5WkAjQTS3a2RyDwNpJFQqkFqJJSvBqmRkNTAM6HUp+JQpPUgxyItvLghkOKOkLf8XQrjhm3jSNT+W6eHhPYfEROgv3TYTNi0ZE8Ej+CZaWWFjPKxSp0ElNBOwmTCZnYlJgSQ0I5Wb9DiSpR8Q3SWfYeOfKPuGcGKYEVw5ZJ8JZfElVySr0RpmQNh8LAZZUThqb7W17ZNihzZtvaaOURGZKaUUlGPhsl8uv7r+gfrjPmMeTLznNVQ1WqVKDHI3cwOqmtCt+TX5YsqIibAtyRJliRJtkXE6p5d+f8/2Y/3u5vSg8dHRMQEeLK2TZEk27be7xdRNXMImHMxrw5wF1Z7Vx1bQVXmtYLD3c1MRf7/KyQsniCliJgA/Nr/GZJs6/v7RURGstTmeGbZ2lg6tu1zLuDcyrkA6w5s21xeM6s9aFR1KRXx+2PjDA7jKCImAB/9/9H/H/3/0f8f/f/R/wXKkWV73VFFt0iiRq066WB1kMTR1qq84uje9cWuIXBse6bXG3vx6SJRBHjaCbsWG+o/dTVuxDOTEG57z/JKo7df3EBjwDpiai1j69heZ+InXi0mkrIiAqAQInpkrTIrr1xGE0fCRN4JR4RN9JazlhgvPnFJzShFoxQLtG4qRELlWGG0+bm/++e4z0vbBqVA2HtMmKFZ6wvH6q+Oo/WaEYUwZToE2PJcXlSaxv/eWxKyiZDLVgBygKsWl6hPkrdKmrAKOlUtMIaAmGsLsc39VJ0tDDLGOFq4HDaKPnNlkXzJgNP8SU02Jma5CQmQympiel3hqPFG16ZfICITZjUpKvo3MDiylhWWjho2SVumr2rKmVnD0bcO1RTfENlrLirEls66nbZlNglQjvnk2E6boKwQQFOlFxSCUC9ZQW2Nd8rk5ls2Pr+8erV7uDcqQBKad7rWckKkIY7i3qARw7Ukp+cMri95euxbTYeEAiOZFjNXEzYU2aKoS53ZJFIkUXvOdnycr1+LsiRoRkLQbq3NxYQtJF4Z5Fx7VmmkDOPlPj9/6Y93CgOCUJgQVozWx2Iiio1XSygTgo+VeNbHdv3Mm8dWCRACBViWlG2biwl0nmZqc8UUsdWZEqeyev98/3hqyDYqFM0ChGU2YjHpvE2pyQujiJBGSuvs9u+n82MMS0YFQkiBJWS1bSmx6bC+eb1ab3OYSOFDf3j4c2fHi044A57oFoCUV5J+uxvyhVmcZKFgHfbTd3/5/d5lR5w6rs8Nybh3leuIoT+kW1k0lgBDHvK4/Wr+tQMe5FsuZ69jxbWq6WWE+iO8DsMF75lH6Hza3g/+9w0Fza88OxYFX7mKkDb+blptll4liyZDvnqbl+GDgKI4d+TeewUtmSO9iLA+OxMOz0OvCk2+v7lJ5Bn5IVQZVTdQ706pqhXEbAxwm7O8dQYI5UHvr6YmkPGzgjoQBhO826da5RJyubncNMuX5xjJWFRPd9djCM7glwpDGZcNp/BsV1vN5YMgd8rBgQiAUjONuvtqHyOJMeCUEME6ikpx+r96Di8e5ujtLQQf3s+H42l3Uu/FwOocIop2fe7nQnl4btOs1QPm7t86/RClaUjvrlZRMznYRbdBDhGPxTm2F/97uo8aXjqETtPylvBBGTlOb24bT2rEBDduoQuVvGzrpvcucmqycpKmKccJH3TzSNPDFZ0nJTIjPmcVjB+/ErvhfZzTYS8cgoedpv5DwdrDlzfr5UgwgIhVkXGDHAygeakQ5TG8bjBcNUvKwweY3XR9LZ0DGRkxQ8lbCPHtjYsx1SaCWevGtu92+W9goRuv92Eh6siIiMBJQfyoSgY4UQNLM1cNIv0H/re5h10dm8i//OW/v//4/z0cnZ63LFSnIoqbm5MhjOdcMwjIt+fnU8sIaKh6vf8Hr+5kTnF6oSAAAUHOGCpymUovGax4feU/Xn7QZkYonfDy8T9/vJ///ul9z8YY3XvlRigUmuZBJiCVXCuG+Gi7H5unvZVCVXW6fvZ1nHf3xBmMLtdJDhREnevl8ZvRfXjBAJa2Ir/1I7YwLVoez9fz+5HVS5yxFgqgABEOcZtDKrvNJcMvbNvI1f44tRE9fHwZTUf9PK83J5ggG4RyodvXcHMq2C2PqvVCYDiKVY8bUgtzO9LNyXt4VdQjoWBAECFTZU5/s2pOLxd+ZTlWXnaXoDffxnG0zTh+/eYzAA/PlQQioLqgOOEMQsLIy4VeKeBc3fSqHXdu4zq9bcCOhztk2keCm0u6kMrwpGdKCiFleq1w8aX2rHZtq+ld0zkOa6ujHl7jVdasvY9TJetaKAuRl2cC2VCjlgrRHetmXsEzHZTnnGrNhbxHPBoEDjG4UFBgBLqD5ltdc6UgtMvJyHsxaCWDXOCQYIuxXz58CzDvbbtR/BjEdJaBsFXphYLjfjSFa1Uz2/eaotRE2Q5PvbZf/A9JN/eCa16LBARGxxeEoInGqHXC2z6TwFXezZu6yjaEjeSmuOYGezG13Q8WgShohzmFFBTKW64T0Wo8K1HWTcv+mH2n5EJqYQzqvM57591n8ViTR1QuU4QYOpdpmaExa5lopvNWGqlr17ReMsKyMUaoOAjMAgS5BQQI5o87RFMjomaOWiT6z/2Gn+JciBBAjIaCyEX///HXfH79+nzcdmSc1JDvkJqq9eaQSx7TS4Qefvnx5Xqi1EOtXa6Ad8jPxupcQR/ZcWuA8Z0AAtGiC4VScZu1RGw/8/Y626nG3ogIg/uMLX5WLof/7mXJOhuYEfdCt/oyR29NrdmKPMYKodc/Vy+6j9QmRWj1IO1uELILysUBnNjE65UMKQvCpRYtogmX87ZCbD+8v47TltUpo4ia7DJQfpQYTLmbDUxEmAUkaSJJppEUt1ogzj/Upd3Xte2jQqLgHHMRB7iLkh2lq+dUHABJb1H8KNGiEV1ZjmOuD+18tvY2r30bNAIyT5xi4zvhKplcY2knUYjoWiEWEWptC4OcV68Our+75H07CM+zpknHuDsf84C4q6X873M8aNcdck7m520/jgBDblt633L4yOXhbn+oVKhLgASjs6tXu3fCqFeAQG5dj9jI4PKjFxUHvbLvvRLGWB52nWsiHLKM4GouvhUaOCT5GkjsCAo6UPQBQbBJ+67SxrysDkTVyWkJjIAA4uehBwFJvp8pyhYaU4WIb2Wr2t5JbfvMY3lQjv1UxlARllGfyHF1z9ABiZDj2Jch2wyoJxJAoRk71XrUS+byQGXrtLRbhMFqAqYVqWIMQHXeVC4x5yMCN74tCani/nx8vsxaHyAdinKTyzbhvKcErriQ2RJI5vfF/MKjQCDZ0Gy2na+fR7E+ymNGBP5mVQEItFpOUhzf3k04p4S7bcrxjLtTQRmk2Nv4+HlsuUCASz1USFSZwcUAL6+gxcQ0CAUGgnPrnFBMbjZK912fvk7hJUKMVHdlJ9OB5UI9cryc7iy71GtsIUotB10KNW4RIaIHTSai2S65yrHN1PVr9X5ljTRV6qKmQaGiRCIaxpaxmpFACoUAZYZCTRIhJFGnOaaaxIh2vYgcrJJ2uTfSBgrUCtyiz6ECDBJyk2WKCMMhWiBzVlghEcMNqKLntZrSywSmJBtKtg0BqPcciIIKGeEmSiYMLiTA2jsKtYjbqVPDdlNONM1CaWdWqFwWyqIMoa0BJcDIwqG0AImwQ9GjbRNFRCP3OlIRwd6dR7JUmkwxnVII20y79lOBhA0uCQHIbqFNzrZF601Ja2G1ulXfuV7y/mf8dGO9rKy0EeoCl22hCiO5UIbMrCaQ1b2LkKLvoNYcZLW7/vL+edbJt1ovZLvKZUxIHdocIjBhKGTH/Fwn7DT47m4OKcTZbsKlUPjp6+Ty3Drrpa3CduG0FC38TZAoyZbBSaMSquJ6vZ/HXaWz9agit+B25Jhmxsm1XEDRMFXBMYswlLOK6B4KWb49/IyvM+fMrFmjkx09zfDhrm307Rg/++qalRVGXi7A4IjMpsqZ5NzPp9AYjixEC1yyq47aQRe1q6+9zYt3X+RZp7u2343IOcOpBeObVdoyT5mVRVYGW3Q5bJdpgFVgm7LKuW0M9czen973nz3rrimvw1LzmgFOGCJk5jEmRIstIspmr1mFOqOccsJ+sG9ztFN8/JfPcXfeHu6PMapKO7VoYDCUoZnKeUwRvbXo5axKY9Ium9J+madtjt7e//mHU//49OYXX2W58pZtSy8a32mMwOWqWTOj9UAhUbPCpqyipGLv88tfftz67d3z+fUPHu64jZx5Vq4dQPFNuZij5szopglq+ltx3vZ+G6f27q//dd/ya9b1ww9+/lVcJ/PWz+vH9wwJFHtcjjFGVmFXFWQEA9vpOjURM+Bm47bIUuupmblYexn5Tvk4jjEtwGkEimNqQv8whm7A+y1mbbLQo8ZPamPtxQThnLfr5co1IZN8Znhc33ZR8P2ubHp98uSpnMmu1eTbXfN4upXTjsxkPMhZ9OMHxJWTfLtbTlzdSMhLCuDKcb1cHZ/5Ju2w8IYPSzuu1u1Uo6pdBStr5TFmCW2wyIS/qfjp2Vivm9nMlbyyADIf54kC4W/bnJx3L8+aqSuzvKpOir+1oGmT9UkzF9ZY+9sBJDqPRiWWXTFJl+ikDXjixy+eHJ9LuIPFFybD4YQCnu7qKd+pEO7yQjYZ7yPgTa+72TsU8qxv3ZvtIOA9/CSJr1PAU38om70OAt7jw2Spo8IdGR/VqwNGuNveoSLVFPCMjuMNg4CnFK9TEoS6gqlZixDwVvOqjlXI01aTzFPAI9vzGuFuqso0Fgp2eu5vXU0IdtVOMQQS7KSf+14ghLpxrgyMYHd6P79eeer54elrY93t7ct2Giy82yO3xror3eYWaNlRKCjW3bjGNiVr1alf4LLLLLuh/e1lSl51WlyOe4xYc9VSXz4IzJIrqp2Oxwqz5toRs41mll0/XxxYy47v4nATq66s3l1Iq86+H5uwxaLbvrzkTqhYc/31Xau7oxBrrvr88OVTw2bRvb08PNzALLra54tPjWDVncJlrFWnZ55biVXXjnsyjFYd3V1P2wCz5sofeTgpMGuu40FPudssukq2nDeLRVc4Kcssum6n+7zILLtN2TdWXiv1DOEu8Uzb2Ac7rJPemFIEuz4yw14xEQp1qKqydpooQaArUXc6qk4dgt1qslWMagS7pPmEC0awa4GlnToEu2RRzyctQl0yCjsTlRLqGPttr22NQJdC02q0txXCXHLZ5mH1KWZQkGM5rHYP19f3BEGQS6xEi/6gIIS4xEpFliY1QbDiRkurVuKN03uiGAEuyXyCeGBvOtKCz3uKhYajBOf7pwWmFBvB55621tYFks/DwiDxIBIytix/P+Fvk/97SKV97Sqi/b+Lr1zW+FzVt511kcEsTgiAEADB5zX/O5nXn12Kjq8trD3ZG6wMzwkELrhosSoQgcQ5ASmlCMyKBV5ATYoyuIzxN/QN+zvI3jMQAAJY5ytX11/advsffP2XXXz5xvEYAuHe8rrJaRZEEhKANOB0WhS9taVMsbaR975CkS+zbpVTx0vGpFLja+6uvNXRqwND4eDZ2AXNRbG01F1ashjuVyN+6bPZZDzzgMnS1UHENsshCbRnEHGiLm5dXl7uTxtXz1uFEs47ghYvp+tJjvHqch7dY7/V9ZXRvL/5IQriuPIUmLzzijMCjm/fPbg30YsX1kfjj85akFJrn92clh4LIpMA2rAddPtFHmN+5+Bw/2zewCZWnEettsdLr3MPzcex5Ya7H+ve9HjU5USzRls3CwdTFSfTux/+88FEtFx7emXl3l/vzcF26Yn1SZW0DQJEVq0xohwWLyzT+V/+1Qf/+NGwEVtkWb55tSEByc4hSZ7XhiICvbSoMbTtc5pGoUU426ycpGmo2tv7R2e+uP7sCs+Pd/7BUbT88luPP7k1ujUThIiEJJKm1t1seufevcPR4f61bzyOFxJP0aCPf3kF3+qXFr69jGhd6odk5PhyzSmJNJjOqxpwcvzJ4fGo6b/wHT/06lZyfFhBwoSoaNy04u5W+fd/8Y69+vRa//qlc5NxrQYpHqD/cbtreVS0C5rHlAFWgxF7NrN5Xc6mw+HeLq8vLn79axnh7t690iNMjKSdDZOLm7d+7e+j7Ze21dCs2CaNorTftybx4spV/fF72ZJv6bKjbe2UU2ZToV3SBAaokeb4xBk/zldWN3McvvtPf/HRrBUJEOS2M2pWL/Nf/xHZ7aJ0lVLKrm6YRGfWgJRAjB39e31rhcuSRFIYAXpzuxPHZK5h3Y5mxUq3Xu7U1d2b7//dwbgSBIiCeGhf11689fu3yCzFUTI8bOK11SLPlFEGAggAART6FpdsRWACQY65Inzv3XZLradczTsFtc7mNB0Oj/d2PjqvWi9BgiC2lObJL+8r3emoyd1qbYNz/kHnf3Y2vrOuOovLqFu1urz7h38e74+H16cmiSWRmJPOpQX8wozswP7VydL1LN048Qcjr5ccc2Yqr0JQ/dzcqyFxziiFVGc3hdQc4AhLx6B5PlvvP14ul5vvz3dbD7EqUrTYL5JL/h7ItAdDs52b9N7OcPf449Pf/2tejjEtJ9907OqnakTwkG20fdPtjfe27dryXNa+uV2/zmnfRpxCc9tbC0liVRREvcHC9fjvPaK29Mie7py8f/P2O3ySfb1MyxgkwHxTPSgIlTARLsuShKpQKHxEDKta662HxMpIRIqKfGXj6LYstCWAwXPln+x/vKNizWT+K8N8f4HFdxpAYFpZDgGB8LLAzFrn/Xjd3mmF8Lmrr49+/a+aSBEeoP5z/FfK4MAYzKpIzKS72zee3D67p6LGAOC17d/4jTa3jBBWJE5VvF1cuFEIRdqDoLvq1odOE8JYX7kornx80zSInUCIFuS9vVQhkCVPzP3uFB+00ijB55a7NQJZ0kojvbzW2+jMnFWlAGLteM9QIEOk4iLOi15cp+wMBGDMqloTQllW6Va3b9C3aVRXAnhnXOkZYaz3pJN0cWAR9webVgEgNZ0qJRLISD0Z+yRRIM57A0OAtN6wI4SyvmnHQwJGy1s6sxpglLVnQiArbOen07vAYNRpXz5eijjFLFwrDBGTbqP87m6Fpt/wx/+4pto9Uy5WWFIm4m5ULWQnzfiu1fU/HbA9qHCxwhKRTfvr66tG8d2DHYPyy9hOJx0ls8Zox/2NLTtYktPbaXQ2b2ftb+OKxRrrpRmq9Yurole5ak0EV9IcE0VbY4jG5yNSCunj65OzugMfWz3PU6hrjTHRHYYDmmJ9wHqhY9SZUU520gtMmheD1mm06CfqylazmVjKmVbZZdZXvnjVNVKiYe5d71V921URHeVCKrHA6mwhOjmft76RyaW3+vTCp7YzZaSywl5cCEJxt2mbWePMrJmYN777M29/7zf0IQmwiqWVSITjlWJ8p6kRW+518oWLT1x6+pU1bYjWUFtaCBxRfInmu+bMZz2juv2FhSTvP/P29Y6i76e+tWhaV1hHoO5K3r5zNqHWbzyeRBEBotJry1G8+rm7Y3QRLKvE2mfJ8tbJwf58vqRc/NSiBpjHZf/Ji2u/+Tu/9fZ6O2amlxVpvVPUGgaW+7bmQgNobn98m1J9T3/b1z8zSLV33gcr4l3lY9QQSJpHSLQA/nz3WOf95LB+vMe2KxUgCFOZwKY8H1UQcaiVsgoAyum0jfJMPjh1o/PZ/HbZIlBlZo4X9Oyju818NFO1UUKfU7eerKqwUy118s5imrMNU4itTYr+IK3uHA6PT5UB4fO2npkBHOfP3Hjs8aeeePz5J3Nls/CETWRMb3FxpT4ateVccD9jaeu2mVA5Ucr70IRMnkZRZ8n0eCyJFtx3VtKWbVMLU2gCO8gzUAxk/RwPkIxqbVxOCd6FJWJ7g4qhZo1Xmh8ElKgiaoQ8lAQkSsziUukxS2MiavFAyRmqxMrUISCN+subdv8A58PKgjQesEM1h0wmrffhSP7sY/XOzs58dE6TFg/ee0E5RiulBCFEguTJcn9cvjeKYsN4GDV5D33GSR2IwC4NR0TvjlJlGQ+lOO+9Rv8SCyj0UEqJj1ZPT/HP7jtbCB5SAZEmvralHSjc0C5eGfKAMf7sL8rvWZcGDy0rVtxee/3FFdWGG2yMEuSdlbXRnpwtFI6C/nCgpl/Qf+HtCwg1mZTW3bjKTdKV4fjcJhDGD9nlm/ju5Re3EgozNGtbdaOKz+pidD42cF7wwzaXzDb5a9/3KocZAKt7kVjihlQlYDyClzg3emHzyhJTiEGs6S67VHq4k3Uhmh6BoZN+eXDAr18KMhRb3Drauzm+c6/otyR4JBn18N7e8TkpUHjBAnN81psfNM1I41EhZM896yTW2UIWXnhF00kzq9pIQYTwyHIqLWlWFF4Arbz/yR+eO0DwCJPw21+deFXrLA0uhJ88judN/agRr657r4Tz8AKXXr1d5ea8wiOu6lIUQeomtKDBE387//BuWzrIo0UqMpqEjA4s6OnXPpws2SkMCI84sUoM+VkZVBC9+tn38P0DNcCjT2kWWRu1k2lAQZH6zlf/rPi2Z1bxr6E4X9d1Swgq5Xuu/on5+ic1/lUkFXVXu8oHFfTuj67nPAv+j9TUX7JCIYUeV6/faZPHx4LAJRfnIcXh9OqF9nDyWAB1mQ92QFpHFEL4uJ3cr3UpMR5LIZ0tHa8cLXbjp9YzRaGDXW6mw1ZiR3g8oLm7/vJacjp/5vUXFiIKG+Tyu+Ni4QyPKSPpFjRrZ+PZvFr7zCVDHDA4i/HCIzwugpcgNPwt2P5CdOlbf2SFQMFCQ396bD2Y8KgSPlca5YH5yubwo0EMUJjg06W8m5Hw+ApQfA0EX/nVby3zSz/6hAIoROie3YWOwPoIEaC7AHq9jradgbMaROGBXSJxUZXwSHsAvnXkykY+/bwhRaFBRmypwSR4rBkAK01OW/vUprUIDHlm83wrifd49LWhxn+kL3pISOAX7NBeM2PG408E1/JetWZMSEB3DuLurFENnkYet83cXk4FsQrQs9r1VW01nkgf9xeeeO3V7/jqteprgMc7vlh3pHhCx0E0Xv37B832vwFY6k4P60EYT6iJ6mlob/9KjKn6+WUb+Q0040kh6G703dveUP3CSIvlZ8ejx9NqNBzbU9r6hWe1qqe/lMcFPfPJnhhg2K/SHW0uX7mMmq/T4ny15IkIT670AgtR892JtNIRwf/kZt84eh7wJOd9sIXT3XWwSicofj1+Nt2D8ETbvpeWVHpOlY4uPzd8/nOdEp5s0RfnIj6uFFTjzJW18a7zs+Ap9+64Mz59NZtVNgUgzU9O/tRF1afMVCesY59eGao7yeTWsP4XFBhPOoEXS0rx2ZyrGgmZSxvdC88+/uuAPW0AU77PScbJKppirL3w/OZTb77xOkB46g3zTUcKHyqaSN2t6jt3z85FUYCU+kbMGrnTSsZAemUwiY9uEzOK0KbZSM/SFRxXMcHWl4PlsPjyi/rfCdijdr2/nf7sD7WG0eoraSf5YOObLipGMdrBcZzHH1kNW3mpY0d7l1+/RkL/fsByTub7I1UvMotdO7yVf+V1AgmsJI7y14pnqXbpPtd3bvW+fC1jELyaFgI4ze1o7WqqXILl9tC8+QxZTQBKggo/t3E3zpWLRFH+1FNpnJAD+ywoR6uu9+MUzDGoZvlSLy4WnNOkNVSLFgR45iEsnY0ZVq8AZcezrUS7e7poWoWVBDzxmpi2M6hmSS3z/e7prs9ihhHKsuK8k9yf3zurWAAp01btoNegQHlSs1qcfb5u56oliNq6XxRs/j3CIbi4cLt7q1mA2HY9z/M0sfIwVTW5pxR8xSJiTvtZN0virMUBEJFZa5tlrleAuJzjQZFYVSsQmPJDou1VxSLSSX9tJY2sEkpUBeIZTWPVqoh5jqfc4TLBFbSdzxfVKnBsc9qNrUxodkB9ulGtciUfT69CKNaK43gYf75PVqtCVz3ohSilAjrtl+tvhQ2IahRZ1UkUUK6tzbx/68QFsip1Cx3trgmVC5l5vdylbkpVirzucghcMMbaFs9lO1Yp55ecPqmJHlQqQEQcLPSJqD7BkUd2MjXgyKUiKdvKp7MzjtXJzs+Rnx9WuWU2doUClpYn8+JtrE2Q88s4H8NiwWnZmCsWRpJxwHyL6lyazzdtNsDOlmRMhQJpHoY2vqaT1ibKGp9eumNDrmmjMRUKICks9fSLX3uA6pJNXj9P7SyLrg3GXCzGbaBFiyggq0o44Zi6B+paB1i5AD66Ydff9ITK9M0pOcSDWxkgXCwGQGAbp4HqE2rWdy+6aMZMpQL2rHl2nnB9MqfNXfvTCZolumKRytvWYn5pFSojxVcXLgNgBhUKVFZ1s7e+OsEc4sa5tbE6IzYqFDO2lhuXPwBRZaIkSs+WA2vDBDgDFQlyT/sT1xditclsOn1qX63mMErj2H2fUWmA1Y/LmxxvCFaV3u/n4ZiFeUTrPAGAgg1UGGyN09t3J1qhPss74hvvl27i4BwBIEwuOyoMl/B9bqBWnSyltMjXt+25WEiezNxwc+64NJCEnq295OrEsZFe23m4ya/u4qlN+yPasRVPUhYgqftqcHm2ykRpL3OifOjHYZh27bQb6ROweUelgZWOm+Vpl6kugQXIKfu03789n/d3Ps58imvAFwcwjfpwCr4yCcx0zmlKMhxOuJYXOcWwgqcCQfLSty/RW1X6XoWYTYvDnPO+p0WOMcCXiIZZzt3+oPUJZITMWUfNBzs7oT3TnAsESD6eWgupPn2vGhLMFG3ulnF+KBK3oPj51O5znfr+JHfDhUvrpYUSgeaU+7SdrWIRu9CtmoYQi8TUnLNNMwOuViHruLNGFheuSEDsGacjEUFrFZz5Lvr1ksoEIKOr4YzgyGqVON3GlcQNQEUCxSGcT9OqXoEw+rPUXRChUDgvFofJ34xElYptsVysIpM6KhKw8DR0+Wo0I6pSlAk48zuf12xUIoCe4vPZ8YGYq5S6fDjxQtEsPaFMLZxF/on7lSUvhCsUjObxKM92F1j4QgEMQFp8YzZGqVBwMNetpTPJPhqoRAAYqJF3xqlGMXm90y+M4RpPhGKBIs2mVp+IyCPDk4QACJMrEgPomPMuGhzVJjgWNG4HbgIyOyJXIoDZnDI1I5FYbTJT83PKsbERS0dEVCIGJbiQOaihPoEUYpKIlEPgMgGMmcQa8Q2sMgGTKEg3y5fD1JASOaICwWXpktvXi1WbnA2L1A/HbfezfpDcNlYk6W6/+Zn/qPJem3iCTjmG036cli+ZXCCjAqFvNbvGm3cXZl+ZyAae5jT36fOldzbxAlQgUN7E1l0+GFNVAswDMAub6Jxk18KoRKxeY44nLyBETFUJCoOK/aRhNlhGQ1QgSDnzNnfnjR2rVSUzMii+WABKJIjgEoFytNa6xeCRcl0CCMDiU3MK5xwFZwYqEYJRONxgEqpN33sOGDlSH4gYoPJAzMk0ix2IpELN16vrWcZe25NbOwOoPLA9+Ryqo5LVJ3nz5vTw7dXDqRXXLiMRSjQ828W3D9uHZeBQnSCjTSbqrrtWVy3KBLP0b307nJomSXUCzNixm1bL0EYqFOT0KkSlpQ3e1ScQO9ZE3VlUckRFgsmVpDn44+xVKhSEfHZnS8fsAFCJwIY1abDsXCKuToDBOy8x+AD2hQJej9lNztnsSOsTqmHeee8Xnh0ZU4kYtuKGVm///LveqD4xSQouNedeFExFArLOnZzgePW2VwWIqxKxWr9bwla5icoOViAAjYd5WrrbP3o9M4gJVI26muFiv5tkxPOOAQOVCBSM5TDnb9568iE4WC36tpgwjTLP6NYOxUo42GGxuP+LnI1VRWsSZnNIglGeLQmqRkUCm33fLeW0UO7UCHXZAORRNi88kRlgRQLie2W3frn1i9mcWVWCGlsSv+nMMqFY9QhZLPUOSMEZWVWCmTebVkvSDCOCFQmo8Qs5eHGxM7O5LsFItV0HR0QGo0KBqQnNuzbkw2hamaCQ4XlnyHnOkgErEpAIb+OmP43KtYlYka4vb6aH3W672wsRFQl0nOi8nzEQU2WCAvnmr2/u//1//frbd+8mhpaJaeiQPuEcXcdNcEz16P284/nb11/9dS+WspUJQD6ESz+OTVAfsqE2Eyny0J1ZQpqtSMycI0V2F1tLfFSqTQBUmjMdZR5mlCkxMCp7esOjGxSg2kSamijtbB2cMVN5vJ+J0/Y6nJAM4LqkCDTNnVp05DVHLhQhN75r3u7ENV1jVQkcZb3fNy0SgiwCW5GkZDHdLr/cGow1VyZ1JusheyLdz76jTCUCH736V/nF2rFVJ2JVxf7GFmPTnXzrXZEAprO7o2Hbi5PKBOEwGR3HRtRrOPOqZQKC3603L794rqk2AR4knO95dd+ul0GtUCAizfKM1yz1KQPZZEw4XF4snAFUJJbJM7v9y1+Y6pOpkRlk6/nFkgxUJqAQApP74nKuTwCMTc1s9+lGhQilapaTP323OdQomLJakrP1MClbqYAIi/mbb/9MahRgLMzzmSrZLKAygYk/vb674ToFMna+gbEmMUlaJDA3X+mDr1Ti0YiTPkmf2QRUJKDwIt1vrU5BdDxOf/nrf3z94L3zjq1IwEtu1j/VOR8jU20CNO3+4s/evjsBzjmAisTm5c99Svjpf/ALG7j6RMxUz/3xTrYA/SgisP/0v4Zf/fRPf/MrqFUnQnPO8fY8bm33jyYATg/Tjfhvvv6PA8SqU9o5zYP7Q8PEjyQ2z+3d19sD/+fXe9QnrOj7dvdIfygklQiQ8eaap/Hwx79+RI1WmfncHrZW8CPL13fduJ22v/5XA6g62dgt7l93HhWClYgh5eMbPen1n/0huDphpNvw3euWZ1Em7+//3M1DP/7mUbU6oeYaR7vfrZ2UQCVimLc6j7fp7S54p7UJG8Zs28lNYyYUa4+/up/yZoFUnbCodOluKgvMysRsljf7Odkg9Uk0FMeltzjlZKplAqjO6SZsXNxWJ5SQzquu+zjBmKlMAElX9zQu/tqqE5hIu+alt/40EFmhGF0/YI5/LBVKdiTzy/UwjGJBYVYouzvW/FeZ6xMmVG18OZnB/JwBKhFAwsucvurTVJ+wXRqXMe1PnBIx1IoEbiHhPnbe1ydAJ3Y4bq+k2ALpRxIlHDDxCu+ORtUJ0Rvz4J66b5L1owjIUncY1t3D1z1LdQJB9dnu+nkT/GgCUHZT1v7wZitWn0JiPDzcnapvtqwiQcIMNfrLNzvUZ23bvNVBf0ifBwZUIoqs/WF6k/58FKtNlGrWGO3c5+V2O0WZAOKH++G0+fLdEdXZdrpGth4hzqJCMT7caOL97rVUJ6oKz+frbPfBI0QGKhDYYN1+i/QtqDqBizxuBxHdGxMKxRp8NYhoFKPqhAtypvvb0RomMioQEMbbVly0UyZQbcJ2VeZ+f8JFCBcJAIpNHHMInp3VJlyOepnzOCuCMYGKJGek+yHvTma5OgHyfJZYEgIIXCQwkrl7tuySaoVypTWOPrYr9ewUVCJQg7MJ+9XB6hO2exxXQ9OyIjCK1MhsOsjp+Z8b1Scwbb5koQvPiERFAlLkE1LzlSOrUFAtb/rB63OjC/SjCJFhKfNxOEqNsnHqzQ9PtAaWfhSBQH6y6cgNVSicM8fxEON+t0LSjyLQlJVz82IFpvoENce85NP5zPkU4kdT9l4WrdnqmbPI1embPW5jf+xqUCqR95kDD/e5cWL1Sa1v2l6/PpU7RaGyQMPGr2jSGtU1X3qe0js9DSsSzEpsO7uZBLDaRFHz5hFvTlMIRkWiIbAMcX8xEhvVJtvUkfujbnvH1IoEDNjstu2xcQKrTODUyMvLkTsWclQkMLPkTtQ0ozBRdXJGfXl3ufcLs3eAlQhArs1h2R+bYLDKhFwtL3nScZeZCUZlAjvyNEY5jPUJ1bTnU9299njfigTQFOOnmz0aT44qE/K0jkl/e5q3YxIrEyjUDffoEzuxyoSg5e3Cw+5hP6gxlYmxal58RkTI1QmR5XG7ut/tLIJQqCRGgb+dTzWK7sUdZ3iPiPepQLiOUo4Xm+7dqT59y9RPoW1WDDIQFQjsYIv2zO9vcpUi0xmvPl0FEAhcIgAhZ+vRP2iVghi5exXVMcyMiwTsiI4j9YNUKTMdpyYdW5/FyJcIMTlw2oXPeJ9rFEwkHZciLNo1KFMyxnnKn13qIFj46gRTW9AhU7eKrlDAAC4udPOL6XaKOVcngLnVsLo8I3VWJiBCYGvOU3+kxFyhooyhjSFPLVOhME+2ov3dJooyWXWCS8OYppTHZlbVEgEI7GWWyzAApNXJMmTqJyG2lCelIoHjWdtIh9mzn9UqE0wVktU11poGb0UCEHNSaUKWmaQ2wVRNsmg3gaIzLhJyLH4Vl00/uMjVCTCDTIYFkVNCoZJjDGl6aOI8G1UnwFiHLK499ACplQiIEM/is19Os/OuRglb4s7NKdAuU5GAAGDl/mKEGnF1Ama6n9FgN72AUYnQQ86m9ed2dyJofXI550Ea3Tu0DlQi4Eyo6/Y29MnqE2BVsTw5eRaUqEhIrZlP9PmLh61WKcxynqbVq0uGEZUIyDeUNi9f+LfHOgXLkuTTTzcOBlCRMJi1nxrcjHWKjKLjnzknBQAqEADkaAaQH+YqBcic5ZU7bmOnjEKB881x2633fY0yzfMwHUYeTl0LKhMQOV366dPl7Vih3tck03dH1bggwKxEAGuCta+efUtUpQCHvrlslucJhUpEMJPly2lGrWIKy2XDXq1MQORkzPDpmmBVSpGGCeYXu0QEKxAQ6ewwz3kjWqdEZZ6ac7k6GEAlYiSzR8bFckeOKhQ0G8bZd4ebIwqVNBmFzLu9F7IKBZh38DPs+ggtEYJrY3YUuG36FlSlMsvg/7o/fvVAViAAiGdDaPMR+ahWodh7CJ78qwsBzMoDZh6c2Iefm76eieqT3g+soC7AQ4oEDhWOtmr3u2z1CehF4Bg4DDAjKpHJnrx/WP7M+N1co2Sm7WbR0p1poeA40mybSz7eC1l1Asw6nzg/DEmNrESICRJIFpfDu0QVSrAn5flLdswoU3KK4DPF6bZKARjMDX/+cvmiFZgVCOA1ex7vbjPqtDnXnAX+1YuXrUFRpNQkcU7vDlqnAOLU7/DJRX+988yjlAcc6NRt6NsjrE7Z3O++vs8P37yZqJ/6xhXHvH+V33WH3zNCrTbTmXy4u8c8DWFZHCnHdE/Xv35EvXrfXX6itmrbZhVRmhK6h/34X+5AVrXQrnnxfNMtgodZQZgQebi4//e3qN5+mQeCjKIAqBwKZGke/9M3qN8uThObTpiyoSQJYsM/eosKziwC0gf0s8yAFYMRv/l336CKa0p52jksN62lBlQGIro/wVDPVXI878xitAJQ9WCct/eMms7p2IYcVg0KQDSYhMYEdV0mOA6udYAa6OkyArlM/k8mRm330xQXjWsJKsRPlxIC7ld3/zo7X9cIlgb3/Myxp2wEeqoMYJn6q39MmlHZTZE1aswGBRGeMDqNq38IQn0nhY6UWhccnmrLZIE0/MW/BKzCvT8fRBYueqOnCRmBhb7596j1BrjN6iW3rRoR0RNjIMCb9Hf/DWSVDnAuh84vcmpAeGoJBjKiN//cod4TTYf7d9s09dwCxPSUzIJpWrXzb/4ug7TamaqM26utzynM5PyTcn8ycWfH3/1rAIaqb5p0sWqmZYzOng7DO83Li2/++xvC/wZIcfNytfxl70XoyRjk5mLpdv/5Fv9bIC8W7VpgRtHDnoa0o3Smb37jAf9boOJOt7f3g78Q8cr0BPjaH5PfXr+YRcDeeWqT8y9pXuAJ5CRbT3XNOWIRQK1fnpwir0WbbM49csJ6RjY6O/fqqwChI1+m0OgkZJ0Rgx4xkigdt1jlc0wtA4TyMvV2ZhYkRCN6xIQaiUbzcQvEOhgyzsfDIno/yDIEPN7kTTty5f7OubcXAqoEZLwW3/vLaR1goMfJgzr5zK8OGrBYCW0XmR4Psn7WhOjwWDOJWlqngyOGFxZD25ymPJ7OPg/BAUaPEpFAp1lTghAiihHMlp/4Do+ziK8YbVxMAUGoaBqDtbp2AOixsZBpoFAbQcBICMG3tg5gA0CPSno2YMRKEDQQN7w8j0zZoI+MvQeh6WkEjrnvJ922SzhkwOzRqGpuPCubWwqgoIHyKX39+pvjT35mYZ5SAj0SvlSgPL2JOUgQOLpjnvSWfrmzhu7mYI9DVe1fdTeaAILQUa4q95//uWFj0n4bL4x+fNF19f75XwdLZEc0Xv9mTjy3SHFBeAQ34nOLT14jKovK9pbRzaNzvlOmH1+0h/PoYpk04DnO1LXiV6ZEPyYb9+3x5QeYpdL1NAixeT9bC0c/HrkkuP9klssjYd5LoEkuKPyIIjA5plkt1dAJTTzhMgQE/tEUkLcZxYI5VACbdNk2cO7HEjeP2fPrwYIpDBPEx0y2ifzjqBeUH+oRsWKWAc3teXReE+cm2g8vzv2Y+4f/GMWiaSAZ4Ge/SMHF8MOzZOed80OxbJoziR3CoeHQsOgPTC0ul9M/v8xi5aRgy08ONq7JBcB+WEBvevyXweLpBv/5zU8eOkHnHdMPSXh+1s/+4Nmrh5APjUefJuvm2Yh+OBjvXj64s3yqTg/LLe7x3fXq7TfMsB+Iga9v73mu9QNCZ++3bWy/n7sUAqKHAhTVzX6whgrA8MtX7fwssV7RgyMAXVeeWEUFPYpf2k58W2gh8AOqZq40U4xbLSPA3ks/u5TGqjCeRdGDkMig3I860VhYSSX0ph9r7kUtoPkBkDcqKqLKaISnp4zAPetaRET3j8UNT2mVawSoG7WVKxJpXCSK7hdB4ex4OIoQoLb7yk2rXobWa8+K7ttgNYvjKShAUYdvmkFBIkoUM90fVLrDYwdBmJrx8A4vxF551N7Q30pa8SfjhGtCoBqGmtI1qhNVFEcM/lsYUkULRlHrEayouhZMj3WuJYnQ+L+RQgWyc250xghXnYNQOz3BWq3a2pPTD5lKQq/8P7mhRuAq8LPjVFJpTexm/wGlFPh35LFqVlHoAiGpDvyFQthqXtn3geBe/x6iVSfhy+dWw8WO9zzrSu37kP70d1+6m4JgdrnfmjpjIRoCkPydfvnoahZaerYaKyogYPLa/87jT73zc2KpGXfsDmlK8ztqee9XX3n+4x8jvNLASC4Uu4N5tSJ/d/eJF3/rpwnLbVq4Vnqk+GTv8ut/+uMIcXf4ud1u9rd3X7385z+BIPf85maH7lRPXvqzn0egW/3j9uG7F5/9019EsDs+Psf06AMEvEPB5BP8v/8/+v+j/z/6/6P/P64fAFZQOCBMNQAAkA8BnQEqgAKAAj4pFIhDIaEhEJrUeBgChLS3fi3qKhtXIxj7eWvfwF0ZkvT6x+34gBSzXos2bQ/27uP/zv5Xecf5393/tfzL/u/MPbC/wfWx/W99fz91FPyP+k/6v0IPt+3N23/X+gd70+6/pnzZftnUB/NbjhP6v/S9gL9F+q9/ff/b/YeeX6V/9/+g+Aj9b/+z/i/bt9sf7ve1T+1oaqBmMMYYwxhjDGGMMYYwxhjDGGMMYYwxhjDGGMMYYwxhjDGGMMYYwxhjDGGMMYYwxhjDGGMMYYwxhjDGGMMYYww0vJW55VhICQEgJASAkBICQEgJAR+k+WFIMqVp1CinLbYjUQMxhjDGGMMYYwxhjDF+tMhjD3O7J/wAMLZD3/ngZjDGGMMYYwxhjDGGMMNqx3oPsarb0MM8O6v4R8lFXcS4lxLiXEuJcS4lxLiXEixRG7wEjqlEExH7XCJrfjDxLiXEuJcS4lxLiXEuJcS4lxLiXEuJcS4lxLiXEuJcS4lwq5SxAuydk7J2TsnZOydk7J2TsbOnI876WPxGRlwRqIGYwxhjDGGMMYYwqZHEeBwOqPibaZGXBGogZjDGGMMYYwxhhZ6lY7IKcmyWnyCQEgJASAkBICQEgJARt7ian669QSdNx1/wzGmbl8k4/lX5B+GO5qh7ukDibxwBfw6phOYAeLgjUQMxhjDGGMMYYwxdidlyai/ykkPqVz2sZK0H/6Z70zN7nj//mlqNgLOvksjbekca/g4UDMYYwxhjDGGMMYYwwtsF2Kfa1FV2dF57j0ku6FSpLWck9mMMYYwxhjDGGMMYYwxhi93gmWJVr5olE0Gojl4zzW0FklOLyXiYSNuL5ACaf8BzlNOm2BICQEgJASAkBICQEgI/HC1M7TZkMfBCGh9OkkZLmsxGqF92WxekVGQXFK/VlX4UKyZlIF2TsnZOydk7J2TsnZOkaHTFceqhdLSyXDk4IoxD/1BiZHAkppiRSGeJWCTulniJRnVkKzur9vYcNSax8+1aA7qZ5Dzn4PSmRlwRqIGYwxhjDGGMJ2V3HwKXDkFduvFGyp4RJamEBkH8MEe5lM5JmG3uiXfx2qbOQ2LItjAaz+PEP3sxc7W+DbVtxYmH69axp1bmAK4xJiTEmJMSYkxJiTEh+VuvDG/2aSySCSYVTeH7iuFMAxiJg3m7jMzgXGxrrDz5CBBzy8RzcU0B+Mj7TWh0gEy5qbVDe/QzWcplsf0ZGXBGogZjDGGMMYYW2NxaVEYz+UrBwMS3EIykcvnt2s/vug+KdfAxcWYgVovE0F4s6RckcDEmQONdWRThmJpS1PQK5K2dw23DeqrFK/swhzsudk7J2TsnZOydk7JpMs5KeniMzSY7rxpOWvxG4BnOxB1Gsqjxb700WlxljTjq55v7zq6FZXh/RhlgZnOVS1H4GAj+3K5b3B3NWrnYPuP0ZGXBGogZjDGGMMYUJT8INhDq15FoQOuguJKWzEdTJCICdnRijWLrHemNn1GMCqRfs4IJuimuZ6S6Yn0MhFDunJuK8zwDiXnLrHYw8S4lxLiXEuJcS1J8hS+L7J6+DbbaTNkI2EsPexDTMHT1ZnYDgV83cOi/cLdesaTaKSIHqE417t3kwWyzYK2DdHQ+qxiIa21OV0x5kOHYdoKolxDxLiXEuJcS4lxLiZFUxtwo/lGOBgzl6eEt75gdGMejZUi1xbIbNJwaZaGrT9l6X56V8FFaCaf7Xh3xL+lIVlHGxPYgo0H0en6JeM7J2TsnZOydk7J2WJgJFJlY+Vy8YKYSY3exBArq5oOCVNfKX+siYsKQSBNupj70O5yc2qn/ydlqL5P1kD1kuUOa4MPASAkBICQEgJASAkAaw6URdU/JqdqzHLKnaVMbxFiKpE5WT69QMJl7djMOPxN4wyAktVH/SsmORmL7Tdn2888sLS0cTsSGC6Ea+PHZOydk7J2TsnZOydkl4xau7dybdJPbxPAtoEgVkfd6Q092+cdpqY5SvQRXomhFdyerU8snvxMdSkVBv3hByrqYDhNf04H1i+mctlwRqIGYwxhjDGGMIfSdCzW0q6y7s9MzAJCcTEs7MWQqS9MYMPBwgyQzKi3TouxR3thec1L1/FbcB1JWbyZOwPVHX8yMCJ0uSQXsKSFeR2dVRs2XgjUQMxhjDGGMMYYlLJ3JYrhK9xGNwrL9S46J6g3qtVhZYamiuWfy0At4tIh/mnj7eWOz3WwpV+Mkj3EyNFvyNf/SLYP6q/bKRb0e5zgUkOGwf7zHZOydk7J2TsnZOydkqeIoWcxXa6mNQCowmgMkvH1pmvRFtB5oOB+ePqcygI9DdyEl4sXEb+2AAmrb/iAjzPJ+cDWE+8uWngbO+6HKOb3ELMKfV9Zp8aZGXBGogZjDGGMMYTrD2cLnBv0Aqiq3OkPCdZQV2XDDPwtS6BCHCrCBHoNhVoEBmY/+hR8+HNermPmRQVFuORfRZazJ2oz10ld61ZDT4rmoVRXiXgoy4I1EDMYYwxhjDGE9WAJ/TV5oSB5uvu6SOGuqpiHX5h9huykbh/GC8yyzJMpV8VglwPZMWFuYnaJWMulO6v0ZDyMQjqCBBRSdNpLqSu9bTIy4I1EDMYYwxhjDC4wIWzRKC1Q3UZ7iguSHsaRGJSuVKkRwvmCfn7en6COSU14Kcm46eI3+y7kMjPhahy2Dh1OWogZjDGGMMYYwxhjDGE2kICosPsZBjhaoSlX77Ff1NTxg99QZAMT5KT5ruyo3ER9+0MHgCBdk7J2TsnZOydk7J2T4/6AjSOGwhiqlQ7tc3pDFoH4zsEIEepssS9ws7J2TsnZOydk7J2TsnZOyxPF0ly/MZhWMFckImzkmJMSYkxJiTEmJMSYkxJiTH7EmJMSYkxJiTEmJMSYkxJiTEmJMSYkxJh2AAP7/hrIAAAAAAAAAlsiyv9UM8h/sEn6cCnldcQjveXXMq4qOPFlgMV5RAAEHDGfEtAEpou6qNMfXKQZ5KNMXeCTXEtaAvVCvParvX4vj2JOHZVQ6wvIlcAYq/3i9gUWCZp3hIfKAe5vqqRu2wzda7upHEQAAX0Ui0AsnozcOtq4gt0XapD/faUUF504wqJzyNl+BNN0xlrzUVpevN4Brwrix9tTE2/8pgAxEr5qj1CTIdQSJpZ+40yXqei5ComDPqrpCj7DZmMJ4hPCCMNNWuSnknfdo8rUqV61DNBYABLiysgvN2ltnLTrWcPpXKie6GByyvHLToISHih16/kGJIKbzIjEYjjcPE2ZA6MgAAAAALuLdZvCkhZ/sC9YADY845KbrYpQhVGmx7+Q+s00OY+FgFQH3rqCQmPplUrkKIpAAHUV6jCGBDb2LsYjKgBR6Wjh+bWcNdoxtYZYDtZV9FdKt3Fd0R3r8z0xRhCAk6ErkKLwsI58egiIAAf5PBxnzwM1UxzYzw4LJlaolQuLLW206fbEaJLpFGV+smCxF+EXRXnPw5FQlTZZbvDtfYkInSS3Wmj51TbsM57sjCdEZNp326yT99BIAABM6Nh1SdnIbXlxRj0H6B5NwwjygwchN/VlDrK1Na1VsOFb2qtIQXkdr97rhQ3y88xIiOnDuxvccR55A46ofL++GAfTwunJbIBRd15H8FxXYewtMCb9OATVbKW/8SHE2gbGU6Kkj/yXeaQjRMVue4GustLhK1cem33lBBv48NWHXHI4zoqQgqienoyeZ6AoS0nWl3GtjFMXvQ+/buHfIviATedEA16MCxqGLXgZW30o6UMiLF6m3Ebec9aR1DOhLsfzfgu9dLADOFH+r16tM17Z/hPxK3szTKUtroB37KfZtpR7yPKB8q6JENw70bVQLPAoG+xnkm2+NqatFGaM7U70mypQIUOD/qyZ7pDrxpptU1eEbCWtXdbJIhrCh8Tk1ZedfX/0cEfzDfL5h55euJP1ZXnVn9HRcRLhkBwKDjKYzbYzd6xqJCIs3souvxdcDx+Pn8BSppYHmw48G7HPtoCQJwxU+ImrafpJgA8Ky6rAv76ZgEfzeWAcKOmgzgnpP5vHrX6PgYP4+FFBAFKd6H56YWCTKYPD1/WSJhrPSUuAAj9y3Yukf4u0vKIvi2c0zDfiZZWNdqsbycTv2SL8O87vy0pwO/W/0lQDsFbT4SbTdxJM77e1sasaVzo8isIgsSaoaNnVFnpKcTJipGiRl75REV7Huj9B/H2LSzh6jldScQNVCG5bqCuIUnIFxKn2rLI6lrg21WierHOr7F6Ipx6185Rvu9uaoEJX80vjis+poHbyacGVMGjFdwinQjcDQQZ129FyN1BaqaO/sOcLn0kcfp3vFKeW8nhUDkaOs4y3Wx1wIgyv389O5N9ytbHvQZleUtBWYDsKo7sFQeMcgUGK3bAeDKe+APJYVNCjOtE/7bc9Npz4kMaqukLybNbspVb1qG5XOYmd6HEr+ISLpjEjZdtW0RvIw67mqPxIXEC3XLOPm4Ppun0vAGsspDMXJqWAPuLkqZC4Vh5SVCMredV6OrH+gKz3q731bQAPAst11TqSi5kbswgeOabDVYU/eH7WTYTmQO/85X9y6dc0im8BklmlSoNZlbsJK7yX/uHDbKzjpym+K70uj8jSnUJmVOX8vjDcGSDzr8EShh3krQigolxzc3+ZvyRhUw9UejAhhPNrR6sX3+rqLnLqDWTk52y1SroayseqHKIbVckeMiLY0TbLBzhdSN7OWZJTqQ+UwJk/tv4L27LvWJrUSWnWAup1PDsbfz4hZgaMXiA7nkbWLuMZmWaXW1YNco3wbtPNUEe6VHDmnKHEOu3rRO1Jm+3OgQ6oh8S5/CnEFA+U1gAALChCWeKboNPgPWTXyBUaODr05Un+3KWsydkhRG45UVmcag8htdJAitnzTdSBU446b3gY+TdTwf8UluE/DQ2TBzPP7fpYMLCjm0b6+2qWsX8tcrtP/2pD/1ZQtaRMKTNBS+z2C9LPh/vw3GCF0Hsus4QlRx8vAWO3heziPiNNiNVDRT1Vv/PaFEWIH1NeQheo15rRIZ0M3JoxKKpd6ugWj5Hfzywr/hLFMPtjNOE5osHKEY+7Z4ohbbBv4mgWsKTd3SHmrSee6tZt53nSK2jsDuURAT2ji5JDUCOR3aLfo2Bq4+dzGJVb7zP0S7Wf7smhIRpbA9TVu98CnoMSCTytJRWgDZwpgeITFJVISacoRX5fJf8Tle1HiOGNHmSyeBOQhFRRlkADUM9rKlqqZJ/j56+pKZYhF1d80DDK8P4vdC3UEX18w+ouxnnotjywjqMWfXkeyekXtmX5lpXuPiyD14v171oE0TgztyFGRgdCLUdUwbLHX0bLshdHwRaekhskT56t5kqEObzJPwZGiUGfPX6xwm3QC0rOh2fEcNM7MlDGUzdpbaf2hKY1w272SfgNjf1FOZz3PpgkURkbZWDOh1ducbITvPcUV6CMOh9X+m3aUUeIRmITl2f7CibTxPscPvzrF6kUCdIMzpuOQMYTerccd6ELaRN2d0qET2DvLC17YkI/qJ/fQzzgCnm3ocJV2Ftt7H9rZVCL5syAWA9lkL4cXSaJB0ahN//fyEBUAC2yg6YrDgWvql8ouKWNfwRIrz8TqtYTxtRD/keKgaNShWELswWVNEiO3YnBmo5aHQji61JJ7T5kfjGnL+JmG+jS0XGlgJGopoDQJnKaFv/z/pJff40jLgkPDb2QO8CUQqlkuWjvknEe6gyharSRneu1wnO8G47kqS6Ys2W43XB6eiADD0wN4V8e+arUvxk/NJ2LcEJEIvEYiSq2/2aSk8hfjcxlY4LyE8fT2qffTrVC9Hr3XHye4dSttKpUb/Q6+/gWDNo6gjD0MfCaCyRRA1+5raIGi4kHPIbmEQAllnziOawfo1S+klNy/krgq8W0prdIkXTRELitoJ7tMqCK73TCfo8s3K8LraiHYlvntGHdhR9Or9tZdQj6jh9AfIh+cs17PHiEfGHoi1SYrs1XcDYPiPUb+HOcZ4YDjrSWsnUVzQSFnfrKtWGEl4PgbcBpNN4GuKe2s0yuG/+THxREtUT+fVeEab3VOoAWrYn3/a0mgXD47YTVTUn7QBIq9zcw6s1dP/Fp08rGU81l77OT4g9TsCGDOT0PpxbNbDXyMcr7SANg5aNEBkErz7KAADNVpONThJUG5wB60AoGaXU6WXb1X6Ni36jNG75TaNTdr30WkrAuFlj6khkSGtrBAWiYeH/ehxyt40WZZA+2Br3fPVYmza1a662zaqtlLe1l6yCU9yKTwV2jdcKxyENNNBnfQdxuyEP+Mxgc2WEF1xy2w4v+FhVDa9rBpGJRWjEiwQRMhH048elIEyEmbk7xW68KSZ8H4lR2N4xgfpRHo/3NB+hRhdafBR/iws/92TAGkjjz8Q13aGA/UbljE5Fj6tYgppPMpBBOsXDUUq1uwTYd38QPWN2PiEJM61EdNg9Dtbeh8b4EQFWJVuLSD0Q0tDS5Mwds+0lX9AVSk8UOdP/1zTLtvovwKSznhZab7o/Lq0sG/TQE22KoLftPyYYQzyivzK9wSpg8ilIwb/uSiKO1YT4mNkqDsxJsllwmqJd/nNRDFEd8IGKWOSUQm1z1Zhg3lYIhEg9W/N44yRD20XWsRBoWl87ca38tZmDmf4Qr+a5LBq7IqFelqM8wxOBM3RoRsDrRPGN5qRcvKqHEDrDi7TfT5JVA2oijgFIwECAdMmN6w6fF2SJwlwBZEelM24NMlY/ozu9isKUjn2gjFkheEiWXTpnyH4wAUvtGL7dzG6lQvC0V0dAQGtfM/1sUI6+NI51lKlIisB7xKkQRN8TTaSJ7gmieF+Hc/rd4v0aHNC8+Lr0/wFaPwnqTgIJvQCv+iwvH+8he8WTMsYc3vqMd/kIGQGBPaYv8MIKOcicR537PtGGfglAVeNvQJkccgVVWlEM5gxWD7l8Q5q+laT3bza/LQmntK61jgDn4HtV9Fxzo5hoTZooToSj1kI8Udywvg/sUKaqtjYuzXkiQLB0nCzc2WBWrdBAEqzcCXJ/u/+nn0xzGpKwqbe7d09a3PiP8E3c+PQd9IlVZ9ULU78kVFuL7rk/z59IeenW59eRtxPX5unWd1t15ZIHFYsUXcKia6a+DT2B4IrMDCvqTz01ZcjVVgEijdf7XHM8qrdWAYzdml305wzf0rGen7XrUa+ZCB8Rr/LB3ZaAwXCBGyN3qh4bzGJRL4J4x8ct3jnxdEX6debqzh/g/RPb/8wEDvEMbyKMiDDJjnVmIFOSkDrs3Ie2JjShqE3uc4msbvyLgJvQGMqYyPZuuRgMs1R4NdimUv4QStRpib24xWlH4I8LG4FzguTNXbk0Zimi8HpVlT7MWZB1qFj1TBOTdONa3sj53af8SlP8h/379/vDhN847Yn3rzZYnLmZNLuhWDFCLdpnG4HD7CE2HYrxHzGklrXOZOQr51Gd3oAtnNsS8VzH99lXJXVQQEWpWo1NCiRW9ofoCMwyPW2rNrXDW0Jn6DiDdsU5/wL0WL3YZvu9eO9NJMyhNLenEp0OGT3UyU9bo+CCHmcL7UbCcV2f6KHkx+288V6w6phpywFt2+JVbZzLifzv0+BftzTOQMQe1UemW32tXirHGRml5rSO0QviopA58jnuxi70v17FopR7jq4RdZydrG/Uhw5gLvg//kWBQcrEtAPB8EktRNZHU44i74/wHZ5HwM9e5BKTQkHOrbX1AhIJtQfKMXGZWO5U4gOatFWlrUuvXrCKCgxQ1R3vVsio1De4J9F+tmD1ZCzZeFC2/rttvy6vp3bnj0f8JlNrhzbn3+TbKMYLOgvrCMDRPYA0byTPJzw9vqb0W2AbRPr7+A0df36Z14NBEEeNrdMS9gQQ+73vM2UiBB4tb+bPmwxuVd+4DWOErYbg5JNhePRWXK4DCcBRc0CqCj0TlmT92iBv+5h614Eyo0giq7ewFriFvT/q/yJB5dwE7OsurU/VE8cz/7AT9rpGMnNa8I8pFnzyN+z9rJ8H+zjFgfgirGVxFP8vyvkfCi8AU2yQzSOef3lo013wMBJPiaGOH8Rd9Y2itZRKCL/jtKc5lRZvsmdX9gVtP44R9lQg125VFCn6RIXMZ7rqkGCqpOm3W/ae39U+37isevfEPT+v3fCn6/6I2edR9QmG4RvhgXv75jVrGChTxLFqD4BgEdB3hgyFKDoqsWIoRLOue0I3b9HQvENsCeA28TEmVQSzGq8NWHH5bXEYR8ymVbhDqV9jpbge8Cst7q84lYf4Ob7zq9eK1d+sJ6Tq0FOv0zwir1+RPDOL7gPCfZswhSZdbyU6aFd9n+dl6aCx4DR19ZirxD7ujDQ8+OnnrawBthZaRXvL7/VAYySg5K7D/RBSJOrTfk00copriMn92km0yWTVJZu/5g2PS9Egw3edbgxkH7vWjkkWMH/st3pSknYutpgH66Q+ngc75DKr0Iyj4gVTqaNgLblQdi05dA3YnZ/SsCv9jsmChbOf4JsUgSRexFgqJKE+pE1q7QTKZHgl/uUg0RyjZN0BI/getSxmL+x08iK3YNVGwhzZ+UMsJBCeE2Ao5aAu4Yz09WNUt9x6dI0ITv02ILs+KOKYEST92d2yM8CdcszgpLyAX0wsPSuUXuQA5AM4ecbujlDNt6YBul9QXMWBjbP5RA1kJ3dadCcaYUMh52PiG37yehlXw+46jU1w8O7dydg0G2MTb6Hm2BqT8TY0e+ZBV0djdVJx6ha6WmSS5XWvJssORGWM1McPra7/PMRaQ1nAplkrHor1RM8hqDDR++1whgPTOJqLHtUudlmAkZe5wA+PN2j79nWtEMyN0I5WoRUnl0jeZIZiDHMH0Dj8eriMHDPUBpFRzI8Kp1U3a4Kzx9+GbevK59NI5Q1urbmSNrlEcXHEPMT1RmUDRPu7B3lKpV0fxCCI0oF/ZS4VF04PXWlnTleEVYPOZjor+P6eMLR1w41KrVniVAg8MxBqu96xZRAUWxEOUJUfM/zKzQoNWHhLi6ne94Q4B5I6KhB2gOCB6Tk2ihDOzdfmTPEwHgnmuGX3uvs+15VVQ8YxSomYX0m3WZ6lbiDIZxGMybAo723Vnij9PUzRbOBDBExMxJRERTSR0dBR31/Bo07hXYlViTBQNnvULpOsJYGLgM61TNDbUodaFmP5yxW65NTUWvfMapRkkoW0spdfJMQbISGj5KbfBkDkncJY170GOTgU+aPSaYrluxmVG9L82/nO8dkUY6gftJeNKrJ+9zTpmuG5Sh9gji/+msCt1mkrnEp2u1OJw+lyuYPHsOvOoBT0pmhnRi4uZw0mM9aqVEgiIA30ZO1ccBrbSTfB9NEHqsc9u3iZKRG/S+9CW0U/GYNdJcPlUB5pokvwSiIibVlND3vD8mZn3XBL2FqwegUHP1feI2PCGUCfzy+sCadNdoFAdEmOu1dHNw+G+Il5T7eF1pnfuoikrTlen2oaBS6rs0ZPfgengMHeIqZFk7kLObjyn4xWCK9Ew6mrTlGB5AZafIRcBBBZLEOOBYOftbMldLIsWbQZyNZGErQ0kkVMiImEf1197774vjXiCC8yE3m0JwcaWc22psmUwnNF8Lqd3lG5S/do2xSmqd3miEKLOFvmul+nZbwda9ObysvT8gn614cABhg6KkjOq18Mqnr3hf2lqXAMIAAHdYwWTQ9pJbEZLRVh23Wb0sN8JcsOAEt2BGGgy5VC9oDfg84q04HC/Z8SVx20noGLZT1dKECsiD80YE6N9DVVN9cFX3+FUvb29Rde9j6cvp0jK7hrq8Rd34VY+fj+vfX5YX8TXb6EcGhr53+g+rdK/1IsPJFSjPahjkDQFMlE9xyimwAY3waadib8EkW+EBSSdZGhFCBJazdl1IquhgeFhuHpke7r0kUB5IbjBWOy8buE0ZZwH6XFZIFc+343LieiaU6GCl1doVmzW/gYisrdC5yc4LaX30waPPAzLzdjYalEN3AyYWjqlJJcNNEc5vBt6Kmtd6XODSwnVO3rd3AmcpPujw/HBbEAB6Aq/12CjEL+pIhZVQodGvdGNvozmP9mUaLF7qAffatAFLXXLPgLGqqdEZutmPUTVG7vhD+0gNKvpFecjnsyeiWAWGXq83SDUKpmkgCVpqtTQwWW2PpzpfgoDx277ZwALcRw5/RKi989LFK2EyhTqKgQt6Jalbvj00JKUAUiULmbTzgX893SAJ762ioepuaFpEidssXD7g8P4QZuc3fJQgYlbvyISKYD5tIgxqYjusj05OdBDg7F7Qi8rDEazM/VnGtK2Qxf5RBnzXH+xMxXpvJcLrtcpf/eMPF41kKJiBLp7U5Z9/1LO88KgxWZMaUEjOZ4zlCsei8MEuUG4yM4hd9zOHtfNlmTwQjGd/Zl2vLeeTYFRfGpTOnlVQmiM7yIv8oKU4JwzCvyKijD+vl/mp4fC0mJxfgnHDOT6QJ3UmD6EHQ3AeC8kNWvCeHt723cVzIJyE66RA+S24SLPnF1UQCljzCkmu1HH37xMwREUMEyQX3sh2PH6X+uALOV3vzJaLM+ZASDOqD3x9qnd1MDe2ZCvzi3ZqbIqn9t8keC/IQD5qI6J8jqrxzyqp9zGKCBdLP0yQrXKBXyWbIsofOZMC4kzEgpRWgBzmLlLf9cDd/8o5oJr8eChuoNJGKpg5Jv544q9VRC70vROOs9CHBUzMykfhxzyKUgjntPuVg6Ce1ciKT0057NsONxhAJR1+Z8T3pASiavoVpibtxf3Gxh+mxxKAwJZ+Bt+FjnZjIpqPjrzW27YokWuUPitWLB4hh4P2Bdjevv3LgV3V6K0bQK6ek7EMilSFBt2j92O/mgQb4dI3buswJBKue5+fk+aQxeteC83AAToNQR21GB6YB6b79uuCnKB3RPUAGzJtA6yDSUaGDiFk2ALZWTUHYA3IaJY2Kk3JNI6T0K4TG1byu2VpLnZRZTkrCdlwVZK7au7FG8dYQV7IJ8ZxmtXZVy8KdJO98PlOKIkT5Y2GhWRZJgOk+h6KBwwh1aIzGM56UQn3maNNGr1efYI48fh6N3/+yLxwu0l80I8weRiuBolEp3zM4LD1jYwMG6HsIB8rq52dW2P16Jucw7DOHmNXW0FRtWZigcI4k3EHhk3pploic3SWrpp/47EUK2nwbscs8ci2ocWUF6/5YODtAJgjv1MZSuAxBeOl6r5W6Pc8M5DfasvrKbqENDojjE9juJxdNaiufiVHw665rnAx/M6eCL+2hbO3Xty9wRF1yxOHSDrIQNO1JRbvYmB45SmDOJrbX0MVRvJUAlVaW0r96OmyCYivvHRFBPAQq0yXfdysG9lsHJz8u6TjDuceiZJg6mQWq/1Ko0uR0ij93PivnXNMjm3Tcjk23yjGRPz2nVAa+r67/YjCtUqyT5jlIo0H/Ww02T9Hwz8kNRy5kn6CpfQe4J6o4Cvh3gvC4VVPhZt9blAGEWJmX/7R1qF5rbONWhqlo2fWWd3lP54QB/1Ix3grjFae9Psv/d+vdR+Ihc6Etv0yl0DrW13dM/jADCmJbO5u5b4luTlMEhSoRCzFXqph9nN6cE2GGlRYVX1hvaAxEIZEsx9eKilPpA5nz5xlBERQPsZArmpMLU0IbYnJscqpYcZOYh56XubpXBuBYjMWAeQrDF6hLyW0gR2rDyqqgofE0fsPQhFN3NeDj6UbkDje2Kc5ZTFgfmJVM6NQtWPW1totQIau5keJfXnqDt9qZnuoGvR8aF7n7XtPfsQMqo9w4wagxYiziyf2nAWeQ7aemx6zKZZT/zBD18oSB4E9acoQrRcyuGmXuaAPAxZbzh98zadz+Nquwni38nMJ6JGtJZJzT9pSTgQ4g7iQLgG6OkDEjGiVuDmCkyfysxc/Tz44iF/ZK/28HHfN63WQHSrkKaupGZw0eMMCNRZdzi2+Gthc/Rfwk2Phvvzj61vF8C8ogSJUUnQ7UIxCzND0oXC9QEaTliTm3giK1wy3mmSVjPldSicSkJrywry5mSTItiEV0JdRSsluEscp4EnavbPjJzpjmKkPYAv/jIPZW5zDZsnxmRfBIbjITCpbqj+u/Acu53WdjyA+EOr07RG+olEjxfzHZrQsyBGEIl8tHFQPxFHoj8WcQTIpe14NfBFQ9rDpIZxB5K21XLcDg9tl5yV5iH0WazBDkEM5a4M5LhmA9Drq2zScCAGmrJNB1LyNpOCprFtqob/Dq8m071+q2eetSnITntjp6IDaKAtwyH7rHuoRTC3ine7qYBkeSEAk/p1d6YZfgQST15HGHzgzt7lr5Z8raBOBJKIxrm9l5ZqKYLoqF59Zjx+rfGdjn91Va2ylRL7kp9mhMGLb+GvS+XRCkQlVv71n/prvVqLyO8UzSH9wfx9JwdnT2rN1S3dDHrGS5RO3vMryi8d+KXQs9fqYfwrz+ckJ7lsyC1GA9HbCrlwI8ad5QTeBShW+bYaPs/2CGiHC/LqEks0X5sHnwQvRtMHi3jLNrf7d0dyefkNk0rhjk9WdGQpBJjwyTOnLLHqpCs+8p/OMgx8ehLYS8rEkKzV0m9SSPVkD2OK0oBdQKPDmpd1GUW8FOxbeixlYzQ1mrHwAQFF+ONNHY/YyUu7rWITXYqIWVmzR8gLwiqHEpr42Yh2vV6fP6kToPkp282ao/SFeWVeicy6MWucmpdvbTCQYTHtaAugCi41QOplAhsJ+maDHd9Gi3J2vL+BrK7vqh2UZMkigBKxKYDWBgVMzg0YbJwtFEJkdmGECoSg+aCumTWzuZ1OlmLpSy3gSN36ndV4suCz3FZ9j9Giq8bX23kmaC6JWfMlU+F8QShtJ8g+6YZI3FaAHd1D5R2qTGhat7QK7/pvbv7FON0AvLMVA1VxYaQ0u4T1HiMohYx/SVdkMa1eS3qVI0WGlNZo0QR2N9wBFinRq6ffLXbWmAFb+cyRgZ1AmR2CTbIGHf7zcnjlu+n0hh56huc6dtvX2FrYCz5WNij0t7XIHI0sAIOD20wKsf8KUMxaFovrIEhke+HAZ2sGZ9dhXxwbDYxGAJPBw3PtuHlbHTEcJQFWaxbZg41m+1nPnH5KnFw/ikatZu+kq59q8+LZdaoKbVz66C/vNh2H4ZnFYzvYiyfYhxhhYdFTauVGZqPePS9rBMZZVA0fAQG8R25dTpDf6z9FUDBSipWOSHnogjbuUEvMLV9ehFFkyQyKuJViIpS4Li94lHswhJbv8goz/eXZ2bcbUGfOwjnjVjPFr8Mxd4RYyIIpTcxD+RRszPzp8sSPG0Ma/IW2rMEsn8AfGnio8c3jL+ng409GTCg/jjU9IY2uiEOjBEEOQKp8IFMcXzvX9TEQqb5ZnGAke2Aqz8uSpH/nBPSU6cNU5SZ4Y6smuK+RoVH3xi0x2vO2wRYhMGKbuT80OI/r9KpsUVE/zARncTfXCSNEh/oxCg9ysbAd4459FfiP63InvqYqJ1mjq/oGa6LqvBJYtpmw7LRroB7vHt9CyqCP568mf8VNHO59LGhf+9C8vrN5QyZ+2vUQHOwAP6MjYwmgkBu6SuAEB26Kpne3mld53XKWxFnAKDC0t9gm2tOiGNdwIFdtTUc531Dquwz79dtG25wdR8qNx6+cfwxbvK6TuYeB+Z6qVcoZkfBm0Y8hZ0gyXa3a4NEFM1c+AuCEhpYogxzSUSXFqWDIcHCStilzjPsvQazPcOYGiSXYrddFTjQdpdn40/6+hb7ybJvofxuSOSgD/S96rSmsTiPdWP1N5QT+huQ53E4RSQmPcsJCU/zTfZFquzU38n04XIg53BTizoQhxCa+l0sqMTjkhMH6MIC6tRkdLG4guE9puvwy718ZAGbpEdrskUTG7Xjlm1wLrVRTvjd0EEWq/70W4qCR0Zb17HOqi1yDONY6yMOme69lGPr4MLkQDuB0n+EqbNOGir7j+3cCn8xlbhnWuUxA1gOI7tmpiZYSARSg67M4vwU2dOAJfwDUCQMP463A9U+qPYVR6hAoGaVm+vmSW1r5KigLFAGAdKhegMnACY8W0imYD3QPja//Iggr11PgDoAlglYDNmN66+ehLHGRadZdORe3WzJrAJXYjZUwoy5InSlhRxtQHeoCJJbLcngOZdMG1/WP4Az2w0sHghq9VOlFBX13EPLCZxuFYq6uigjO+bxFViSdB0cr4UtlWoyYz/NwxJV/hypeagmoDG52oG5smvBp70D66QjMt6gp12WH2N8MYg+ppVYqaX3wM5km++3nirTDD4a4KGUWDdJ/JL28f0a7tG7Ih657mIcqaD2/ToCihYaziW4CjecDX5ReOEmsIwWrr0c2PUveH73AedkzZnvHDs/FU1OWdj1fTb7FulYKslU6UqeOSjq3fQv2DhcFv8yO0kpss6E5fo0cHaeeaHuwGREpW7xE81x8FEd3WDUdxw8i8PmJISAPB6Qxsa84TIGdeJN5/lKhn8BY0kjV2GIlo75wiqRGRVGTlS1Gmqqc1PddKEi8lVgJ0mHvu6VQyOx7864ZhCNPll/dwFGO9m9DW1RkLzeoJfec0h9bxcPiMREjcfVnP7WD/v6rhhCBJX7efdqm4zHDUBykbxfYnxGRowLkTbgaLFVB7/o8b+WSxJDFBsIpcvHPqKnzQbWh99CRh21VLqiKn7FaJQAkof/L0Lnb2Fr5d8Ec2MoxL0SJp01RRG7LXIpo8wVbK6vVPEXI2k9b3IJXibY2BY8CLqt6Yihn24XWuFbDcNOVU8zelIV83bQbttfMLBzqIlKSoUtdmQ5figy3yNBkedKDSDOWe2lS43Fw7N67YCfR+gbuq4OVueYiPiCV5nSXLd8aybaG3N2lfPu/a9dk+wGB+H591sefcBfK+1L07hOcoPsYCiFf2HYo8YRWUAykP4GBytbq7+Kyf7EAYN51AEt29fgbH03hi3OjZc1SdpYfn5yK9SzjIkngLVAK4SlpLIl9/zhh46tHeIjnwEnCDA//5MeDpWH4Zqp0vM4WMNi3o0zr8UO+DTABgTaUJfxGgqX4X6F5rxkIkNdncYj32rcxSZHXehQBmKVtT9Ez0ozhcUZOCuAyQtBYbso+aOxQTlSJvPGPLIsQHb55JyOiXvFnizHAxmbrSHPpEDpavhVMr25sNVxjm7Hdyupps3sKlOSuQdcTQT8QguLcXzCWngAi0r23gSlgviz9MOAmE4WlKFZQOkn4ap2O+gZxk7OgSh9wBtfhQGr5+kAoOIkkflOmeh9HWN6APTbCXGM3B2Tenok8/Wx+Z4OSIOSIDo+8+RV9SGrPRQMr/qkEutsTsOpW4xJW5oeERUwbnfO7hrgpB5XgieRNwza+PIwk7P9TUQ5jQ1bxfclgpX2NcxYoSurPupH1kJ8esdXHheIH0Fz0IKbeFVnwiGBm5px09Y6KKLd++Z2rJmPBWHQabFqfLaCqHFliBBuMJC7Mz05E68Jf9QelW+glKmOaqgZbYCnzJmKm3pEy5YtDvZ+rzEfMOgrhGyMXcxFll+kqNjOGhXSNZ6BVWKuT5Bq0qCmgubFONxxy/BTXPVUtgosuWoGMf+7QR1XNSogUTmM4pZ6+5CrwdTEdgnc3gIGL7gkTWlZy/pelS74PDaxTU4O+ISOHHoEg+8DgeRnKohHKPYBWeqpw8QDqxv4apZoJ1Ty+0aEkE0uzsKl0XaSwKYAQjcec+GtvdC9hwQaZCjAPIdX958wWk+nJCYvLJBeWqRElvZIJBZXt38K7hMEzLrNWAlb5sM/7ANbrkxiJIGfQ56Mv8bcDXo5IHoftRVvL5Kxf+qcH18ExxCS4mD+L+8/Tr0nyUjlw32h5QcL6WufAGVMKU0eKwxgbq8iDyEnkqCxXEa+2fAeNHbUN4xoTw6QM1t5/0xmms7gVXPT+d6bL2Mqf27rWO2kYjpQgM9frnOPXzqmgMG82WrNrenaM37c18QGbhtw8a+apifmuXh+FTUVcfgZK1mKE4WPtIthB5C2te6q668P5Ebnh96IMRwMv+roPox7r8Vs4aDkTzW0oL7oyUXv/Yg+9ZU+zkBFujXFLPBerOKWT/SmMFAUnGvoCrvlo0cU06Qas6OV2sVPzdMK4P5jXYubx/WL1wpwb59K+9FTL02lY9Rcmp7yzle5eJsC8pHo3CQClUAJxl6SeZdtnv8fzTQs96UWMeYlSw7okZnrch3OJKtEpKzGlK2ZJvYJoT6aJWTfo8D70IhuW5MrYv9s8UZcOriEAudOG5AVpitiaKELTTZ0DER4LtS66N+niwBPftmChvzXdidJo7wNI7/epLvxSzq7IsShC8wuhsXfYPTEnJvRTpglkZPuVgDLIAavLrm0W++3K1elOzSq640yqZBTQaGxqVDg8MazAOwLr7tiLwFKq1nNbjkBSevItYpJvLa2SDWthSFtPyi5um1Cp/H64I0nVNULM994BvtqXreAmDzQnnkXcs9anK6rcCTeYiRnM6X33cme1JCBmk5Z7w9xjiNG42q4ZSPbfZXLvwy86+1p2IGJI6HMA/KHgQN4pkURtmr1oAn9mls51J3ITcATY8UxDnFQyzfJHnDAG1suLYI+1q0g3VWOyn2vTI/kMz2sM43I4uEXWMQCZxpioQTLh0jPgHPuczw+JQPIVwLpJWfPqLZ7gJE4Z559jcTENQuTdM3NRu/kf/2mSZfqHSoe6u/sR2C6Jfc+2kYxS8xICMjpswfjHILtU71k39YbQ91WbrhR4zm7rW0hFbdTvLLQkDlWgBwFHVAjevCwX4BOhkBdHJSQeoCR+0rd0cKIz/405nuMH0eRo7q8Jfk1DxWPHaVl7GK8AfqUapji/M3l+6E0YUGTqz623MhwDd+0ZUad4Z4wQ86YS/tsBXFPJJQ43nV4UHcVXVFr9p5T+8ct8l+hKlcCGWjVzexxrK9HA05dFVdFN+gf523Y0Ctai6RNr6Q+lIYNlX5/GBmg2VOvTvkxfMtO++mc5lC+qoIq7pcnbRXofBsTUsdNxwNYSr1pr4Zz2Aug0UeAQrW2WSQyAcWB2NHSKrCgnB9b6ZaHhCpbrMBxxV8vjBxWCJgnEZu0ueyUm+hi6A+Ibsfo6L72QB0+LSPN+QHm6YEAbmCLagbPdssuKZK3R5GjblXmyXsuKVFvLJjjam8le9FZSzBXuFYteVIXE1iAsmwZAhlqEaqU7D04gXi2Z6KRhuhK8rriDgy2usB+5Rjl58PvnXcxwj1kQHyfxWa99XKPD8Isw6+7YF6fr2J1aiuSFLo78e7DuUOLOEh+PDX8hfV++PcjnokGAIMIwL5IjuzHv3xT6P2CQcP6iawnkQ/5O6vOp+8OfCvPJ/+UDLO4j5YwgO/xKQ3Mi8tYFYemI1rytIEd449mwo8NAfFA05rQm1LtzDc+Iq3jwcaAWobFqiKAaPpsszsa11aF2je9RR7jDJJEcscDTIIaV+SMxG6R2PmNXkj8gCHSoX+/lH+uZhdUCsZi4fjEu5fMPbhKh5Q5X+COOhv+ZXHaE+XbYrtAVfb9BpIC017ELqw7Ktd6AzP4tnIBnuvH81qCXYAZxc1yBd6+XMHky3WR5akJ7327YywBFHw+sKHWvFL/q3Cu3QuwZrcNeUGTTWE/gcEdQAGwKmnETzU5VAvbcHATka4q9E5280NvbgYn+HqySnfjy0Yje/7eVDon+5FahfG/hi0RLsa/2fPt2ymSEyqsLSfi65o4a08St8uXmDcDnvwWQEfTQMuwqfnLxC0T9jzYgBI2woZVxgGy1OOSn1KyqjT5iBahaoDNhzR1MO2rc8CkX3gM4ADWfhwehVtVtg7ZSFa/PXn5D8Fd6hBhDYOhunA6U+M0Jl7nYKAUbG7uwk0bVBkV2OcHN0GUC+R54NcorV9pOOJagkCGcgpjiX8+d+BtaFvtzTg4zwD6pGqX5GK9HFBFEeLcA8eS26beNV1E03fE3jxtrbGKfTmXSpEtV8rRpawvF6sQHM1fymMAIgAB9+j1JkWHetoNlz9tvgH5HP+g55UXpfHx5rmSw7w1+5CHOFEURnz4vYCyF3Jv6zUsofCD59A0Kvp+WDV/ohGe3cRezgeroaKTTxLWMgkehEuuqC2xrEJ+tBYWmxkyqKnONVLDXvv3hJXs2eKsHsxCJtf5ZdcI9pkKaRlfcashK6RZNtTuUBCsr78AACcZklWq01JsiMkMZeZ/18cE0qscZK572dZCYhVRSEA54M9r5rm8NL3k8v1JttKGM+q1G0wGFFYeWWiKinjElw2fjX/UvRV1zfPfjKsXEAAAAAAAAA",
    "timemore-millab-m01": "data:image/webp;base64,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",
    "timemore-chestnut-x": "data:image/webp;base64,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"
  };
  function findGrinder(id){
    for (var i = 0; i < GRINDERS.length; i++)
      if (GRINDERS[i].id === id) return GRINDERS[i];
    return null;
  }
  function myGrinder(){
    return typeof state !== "undefined" && state ? findGrinder(state.grinder) : null;
  }
  /* Clicks always count from zero up to the number shown, and
     every number carries its unit: «22 نقرة» / "22 clicks". */
  function grinderSettingLabel(grinder){
    return t("grinderClicks", { n: grinder.setting });
  }
  function grinderVars(grinder){
    return { model: grinder.name, setting: grinderSettingLabel(grinder) };
  }
  var state = { grams: 20, mode: "hot", ratio: 15, sound: true, prePourAlert: true, glass: true, glassLevel: 70,
                grinder: "", grinderPromptDone: false,
                customEnabled: false, custom: null,
                cup: sanitizeCup(null), activeBeanId: null };
  if (savedState){
    if (savedState.grams != null && isFinite(Number(savedState.grams))) state.grams = Math.max(5, Math.min(100, Math.round(Number(savedState.grams) * 10) / 10));
    if (savedState.mode === "hot" || savedState.mode === "iced") state.mode = savedState.mode;
    if ([14,15,16].indexOf(Number(savedState.ratio)) >= 0) state.ratio = Number(savedState.ratio);
    if (typeof savedState.sound === "boolean") state.sound = savedState.sound;
    if (typeof savedState.prePourAlert === "boolean") state.prePourAlert = savedState.prePourAlert;
    if (findGrinder(savedState.grinder)) state.grinder = savedState.grinder;
    if (savedState.grinderPromptDone === true) state.grinderPromptDone = true;
    if (typeof savedState.glass === "boolean") state.glass = savedState.glass;
    if (isFinite(Number(savedState.glassLevel)))
      state.glassLevel = Math.max(0, Math.min(100, Math.round(Number(savedState.glassLevel))));
    state.custom = sanitizeCustom(savedState.custom);
    state.customEnabled = !!state.custom && !!savedState.customEnabled;
    if (savedState.theme === "dark" || savedState.theme === "light") themeChosen = true;
    state.cup = sanitizeCup(savedState.cup);
    if (typeof savedState.activeBeanId === "string") state.activeBeanId = savedState.activeBeanId;
  }
  /* Where the user left the app: current page, chosen bag, search text,
     scroll spot, half-typed inputs, open dialogs. Kept with the rest of
     the session state and in the backup file. */
  var uiState = savedState && savedState.ui && typeof savedState.ui === "object"
    && !Array.isArray(savedState.ui) ? savedState.ui : {};
  if (!uiState.scroll || typeof uiState.scroll !== "object") uiState.scroll = {};
  if (!uiState.drafts || typeof uiState.drafts !== "object") uiState.drafts = {};
  var initDone = false;
  // A custom recipe saved under the old naming called the bloom out
  // separately and numbered the pours after it from 1; renumber those
  // default names so the bloom is pour 1 there too. Names the user
  // typed themselves are left as they are.
  if (state.custom && state.custom.steps.length){
    var firstName = state.custom.steps[0].name;
    var migratedBloom = firstName === "الترطيب (Bloom)" ? "الصبة 1 (الترطيب)"
      : firstName === "Bloom" ? "Pour 1 (Bloom)" : null;
    if (migratedBloom){
      state.custom.steps[0].name = migratedBloom;
      state.custom.steps.slice(1).forEach(function(step){
        var m = /^الصبة (\d+)$/.exec(step.name || "");
        if (m) step.name = "الصبة " + (Number(m[1]) + 1);
        else if ((m = /^Pour (\d+)$/.exec(step.name || "")))
          step.name = "Pour " + (Number(m[1]) + 1);
      });
    }
  }
  function saveState(){
    try {
      var data = {
        lang: lang, langMode: langMode, onboarded: onboarded,
        grams: state.grams, mode: state.mode, ratio: state.ratio,
        sound: state.sound, prePourAlert: state.prePourAlert,
        glass: state.glass, glassLevel: state.glassLevel,
        grinder: state.grinder, grinderPromptDone: state.grinderPromptDone,
        customEnabled: state.customEnabled,
        custom: state.custom, cup: state.cup, activeBeanId: state.activeBeanId,
        ui: {
          page: (typeof currentPage !== "undefined" && currentPage)
            ? currentPage : (uiState.page || "home"),
          selectedBeanId: (typeof selectedBeanId !== "undefined")
            ? selectedBeanId : (uiState.selectedBeanId || null),
          beanDetailOpen: (typeof beanDetailOpen !== "undefined")
            ? !!beanDetailOpen : !!uiState.beanDetailOpen,
          beanCaptureOpen: (typeof beanCaptureOpen !== "undefined")
            ? !!beanCaptureOpen : !!uiState.beanCaptureOpen,
          beansSearch: document.getElementById("beans-search")
            ? document.getElementById("beans-search").value
            : (uiState.beansSearch || ""),
          brewModeOpen: (typeof brewModeOpen !== "undefined")
            ? !!brewModeOpen : !!uiState.brewModeOpen,
          scroll: uiState.scroll || {},
          drafts: uiState.drafts || {},
          beanForm: uiState.beanForm || null,
          prep: uiState.prep || null,
          onboardIndex: (typeof onboardIndex !== "undefined")
            ? onboardIndex : (uiState.onboardIndex || 0)
        }
      };
      // Only persist a theme the user actually picked. Saving the
      // device-derived theme would stop the page following the device
      // after the first visit.
      if (themeChosen) data.theme = document.documentElement.dataset.theme;
      memoryStore.setItem("rashfa-v1", JSON.stringify(data));
    } catch(e){}
  }
  var recipe = null; // computed steps etc.

  var $ = function(id){ return document.getElementById(id); };
  var gramsInput = $("grams"), gramsRange = $("grams-range");

  function fmtTime(sec){
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec/60), s = sec%60;
    return m + ":" + (s<10?"0":"") + s;
  }
  // Auto recipes finish in the usual window (2:45-3:00); custom ones at one time.
  function finishLabel(){
    return recipe.finishFrom && recipe.finishFrom < recipe.finish
      ? fmtTime(recipe.finishFrom) + " – " + fmtTime(recipe.finish)
      : fmtTime(recipe.finish);
  }
  // "1:15" -> 75, "75" -> 75, invalid -> null
  function parseTime(text){
    text = String(text == null ? "" : text).trim();
    var m = text.match(/^(\d+)\s*[:.]\s*(\d{1,2})$/);
    if (m) return Number(m[2]) < 60 ? Number(m[1])*60 + Number(m[2]) : null;
    if (/^\d+$/.test(text)) return Number(text);
    return null;
  }
  function escapeHtml(text){
    return String(text == null ? "" : text)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }
  function clampNum(v, min, max, fallback){
    v = Number(v);
    if (!isFinite(v)) return fallback;
    return Math.max(min, Math.min(max, v));
  }

  /* ---------- recipe math ----------
     total water = grams x ratio
     iced: half hot water for brewing, half ice in the server
     3 pours in total, the way Hassan brews: the bloom (pour 1 =
     3 x grams) is poured BEFORE pressing start, then everything
     runs automatically on approximate, realistic timing — no
     confirmation buttons. 0:00-0:45 blooming, pour 2 at 0:45,
     pour 3 at about 1:30 (before the water fully dries off the
     coffee), drawdown from 2:00, and the brew ends on its own
     at 3:00; drawdown usually finishes between 2:45 and 3:00.
     The rest of the hot water is split equally over pours 2/3. */
  function computeAuto(){
    var g = state.grams, ratio = state.ratio;
    var total = Math.round(g * ratio);
    var hot = state.mode === "iced" ? Math.round(total/2) : total;
    var ice = total - hot;

    var bloom = Math.min(Math.round(g*3), hot);
    var remaining = hot - bloom;
    var nPours = remaining <= 0 ? 0 : 2;

    var steps = [];
    steps.push({ name:t("bloomName"), amount:bloom, at:0, hint:t("bloomHint"),
                 bloom:true, prePour:true });
    var poured = bloom;
    for (var i=0;i<nPours;i++){
      var isLast = i === nPours-1;
      var amt = isLast ? hot - poured : Math.round(remaining/nPours);
      poured += amt;
      steps.push({
        name: t("pourN", { n: i+2 }),
        amount: amt,
        at: 45 + i*45,
        hint: isLast ? t("lastHint") : t("pourHint"),
        guide: isLast && i > 0   // pour 3: ~1:30, before it dries off
      });
    }
    var finish = 180;      // 3:00 — the brew ends automatically here
    var finishFrom = 165;  // 2:45 — drawdown usually ends from here
    var drawdownAt = steps.length >= 3 ? 120 : 90;  // last pour done, let it drip
    return { total:total, hot:hot, ice:ice, steps:steps, finish:finish,
             finishFrom:finishFrom, drawdownAt:drawdownAt, bloomFlow:true,
             custom:false, grams:g, name:null, temp:null, grind:"", notes:"" };
  }

  /* ---------- custom recipe ----------
     Everything comes from the user's own inputs; the schedule
     and the timer then run on exactly these steps.            */
  function computeCustom(){
    var c = state.custom;
    var steps = c.steps.map(function(s, i){
      var nm = s.name || t("defaultPour");
      return { name: nm,
               amount: Math.max(0, Math.round(s.amount) || 0),
               at: Math.max(0, Math.round(s.at) || 0),
               hint: "",
               bloom: i === 0 && /bloom|ترطيب/i.test(nm) };
    }).sort(function(a,b){ return a.at - b.at; });
    if (!steps.length) steps = [{ name:t("pourN", { n: 1 }), amount:c.hot, at:0, hint:"" }];
    var lastAt = steps[steps.length-1].at;
    var finish = Math.max(c.finish || 0, lastAt + 15);
    return { total: c.hot + c.ice, hot: c.hot, ice: c.ice, steps: steps,
             finish: finish, finishFrom: null, drawdownAt: null, bloomFlow:false,
             custom: true, grams: c.grams,
             name: c.name, temp: c.temp, grind: c.grind, notes: c.notes };
  }

  function compute(){
    return (state.customEnabled && state.custom) ? computeCustom() : computeAuto();
  }

  function render(preserveTimer){
    var timerSnapshot = null;
    if (preserveTimer && typeof timer !== "undefined" && timer){
      if (timer.running) timer.elapsed = (Date.now() - timer.startAt) / 1000;
      timerSnapshot = { running: timer.running, elapsed: timer.elapsed,
                        done: timer.done, lastStep: timer.lastStep,
                        started: timer.started, warned: timer.warned,
                        phase: timer.phase, totalTime: timer.totalTime,
                        prevElapsed: timer.prevElapsed };
    }
    recipe = compute();
    var g = recipe.grams;

    $("result-title").textContent = recipe.custom
      ? t("resultCustom", { name: recipe.name || t("myRecipe"), g: g })
      : t("resultAuto", { g: g, mode: state.mode === "iced" ? t("modeIced") : t("modeHot") });
    $("stat-total").textContent = recipe.total;
    $("stat-hot").textContent = recipe.hot;
    $("stat-ice").textContent = recipe.ice;
    $("stat-ice-box").hidden = recipe.ice <= 0;
    // Hot: total already is the hot water, so show bloom/temp instead of repeating it.
    $("stat-hot-box").hidden = recipe.ice <= 0;
    var extraBox = $("stat-extra-box");
    if (recipe.ice <= 0){
      extraBox.hidden = false;
      if (recipe.custom && recipe.temp){
        $("stat-extra").textContent = recipe.temp;
        $("stat-extra-unit").textContent = "°";
        $("stat-extra-label").textContent = t("waterTempLabel");
      } else {
        $("stat-extra").textContent = recipe.steps[0].amount;
        $("stat-extra-unit").textContent = t("ml");
        $("stat-extra-label").textContent = t("bloomAmountLabel");
      }
    } else {
      extraBox.hidden = true;
    }
    // The bloom counts as pour 1, so the total includes it.
    $("stat-pours").textContent = recipe.steps.length;
    $("stat-pours-label").textContent = t("pourCountLabel");
    $("stat-time").textContent = finishLabel();
    $("stat-time").parentElement.classList.toggle("time-range",
      !!(recipe.finishFrom && recipe.finishFrom < recipe.finish));

    var f;
    if (recipe.custom){
      f = t("formulaCustom", { g: g, hot: recipe.hot });
      if (recipe.ice > 0) f += t("formulaCustomIce", { ice: recipe.ice });
      if (recipe.temp) f += t("formulaCustomTemp", { temp: recipe.temp });
    } else {
      f = t("formulaAuto", { g: g, ratio: state.ratio, total: recipe.total });
      if (state.mode === "iced") f += t("formulaAutoIce", { hot: recipe.hot, ice: recipe.ice });
    }
    $("formula").innerHTML = f;

    var ol = $("steps");
    ol.innerHTML = "";
    var cumulative = 0;
    recipe.steps.forEach(function(step, idx){
      cumulative += step.amount;
      var li = document.createElement("li");
      li.className = "step";
      li.dataset.at = step.at;
      var badge = '<div class="badge">' + (idx + 1) + '</div>';
      li.innerHTML =
        badge +
        '<div class="what"><b>' + escapeHtml(t("stepLine", { name: step.name, amt: step.amount })) + '</b>' +
        (step.hint ? '<span>' + escapeHtml(step.hint) + '</span>' : '') + '</div>' +
        '<div class="when"><div class="t">' +
        (step.prePour ? escapeHtml(t("scheduleBeforeStart"))
          : (step.guide ? "~" : "") + fmtTime(step.at)) + '</div>' +
        '<div class="scale">' + escapeHtml(t("scaleLine", { cum: cumulative })) + '</div></div>';
      ol.appendChild(li);
    });
    var li = document.createElement("li");
    li.className = "step";
    li.dataset.at = recipe.finish;
    li.dataset.finish = "1";
    var finishHint = recipe.ice > 0 ? t("finishIce") : t("finishHot");
    if (recipe.bloomFlow && recipe.finishFrom){
      finishHint = t("finishAutoHint", { from: fmtTime(recipe.finishFrom),
                                           to: fmtTime(recipe.finish) }) +
                   " — " + finishHint;
    } else if (recipe.finishFrom && recipe.finishFrom < recipe.finish){
      finishHint = t("finishRange", { from: fmtTime(recipe.finishFrom),
                                      to: fmtTime(recipe.finish) }) +
                   " — " + finishHint;
    }
    li.innerHTML =
      '<div class="badge">✓</div>' +
      '<div class="what"><b>' + escapeHtml(t("finishTitle")) + '</b>' +
      '<span>' + escapeHtml(finishHint) + '</span></div>' +
      '<div class="when"><div class="t">' + finishLabel() + '</div>' +
      '<div class="scale">' + escapeHtml(t("approx")) + '</div></div>';
    ol.appendChild(li);

    var note = $("ice-note");
    if (recipe.ice > 0){
      note.textContent = t("iceNote", { ice: recipe.ice });
      note.classList.add("show");
    } else {
      note.classList.remove("show");
    }
    var customNote = $("custom-note");
    if (recipe.custom && recipe.notes){
      customNote.textContent = t("customNote", { notes: recipe.notes });
      customNote.classList.add("show");
    } else {
      customNote.classList.remove("show");
    }
    $("tip-temp").textContent = recipe.custom && recipe.temp
      ? t("tipTempCustom", { temp: recipe.temp })
      : recipe.ice > 0 ? t("tipTempIced") : t("tipTempHot");
    var grindTip = $("tip-grind");
    if (!recipe.custom){
      var grinder = myGrinder();
      grindTip.textContent = grinder
        ? t("tipGrindGrinder", grinderVars(grinder))
        : t("tipGrindAuto");
      grindTip.hidden = false;
    } else if (recipe.grind){
      grindTip.textContent = t("tipGrind", { grind: recipe.grind });
      grindTip.hidden = false;
    } else {
      grindTip.hidden = true;
    }
    if (state.custom) updateCustomCheck();

    // preset chips
    document.querySelectorAll("#presets .chip").forEach(function(chip){
      chip.setAttribute("aria-pressed", Number(chip.dataset.grams)===state.grams ? "true":"false");
    });

    resetTimer();
    if (timerSnapshot){
      timer.elapsed = Math.min(timerSnapshot.elapsed, recipe.finish);
      timer.done = timerSnapshot.done;
      timer.lastStep = timerSnapshot.lastStep;
      timer.started = timerSnapshot.started;
      timer.warned = timerSnapshot.warned || {};
      timer.phase = recipe.bloomFlow ? timerSnapshot.phase : null;
      timer.totalTime = timerSnapshot.totalTime;
      timer.prevElapsed = timerSnapshot.prevElapsed || timer.elapsed;
      if (timer.done){
        startBtn.textContent = t("restart");
        resetBtn.disabled = false;
      } else if (timerSnapshot.running){
        timer.running = true;
        timer.startAt = Date.now() - timer.elapsed * 1000;
        startBtn.textContent = t("pause");
        resetBtn.disabled = false;
        requestWakeLock();
        timer.raf = setTimeout(tick, 200);
      } else if (timer.elapsed > 0 || timer.started){
        startBtn.textContent = t("resume");
        resetBtn.disabled = false;
      }
      paintTimer();
      if (typeof saveBrewState === "function") saveBrewState();
    }
    if (typeof updateBrewContext === "function") updateBrewContext();
    if (typeof paintSettings === "function") paintSettings();
    saveState();
  }

  /* ---------- controls ---------- */
  function setGrams(v, fromInput){
    v = Math.round(Number(v) * 10) / 10;
    if (!isFinite(v)) return;
    v = Math.max(5, Math.min(100, v));
    state.grams = v;
    if (!fromInput){ gramsInput.value = v; delete uiState.drafts.grams; }
    gramsRange.value = Math.max(10, Math.min(50, v));
    render();
  }
  gramsInput.addEventListener("input", function(){ setGrams(gramsInput.value, true); });
  gramsInput.addEventListener("blur", function(){
    gramsInput.value = state.grams;
    delete uiState.drafts.grams;
  });
  gramsRange.addEventListener("input", function(){ setGrams(gramsRange.value, false); });
  document.querySelectorAll("#presets .chip").forEach(function(chip){
    chip.addEventListener("click", function(){ setGrams(chip.dataset.grams, false); });
  });
  document.querySelectorAll("#mode-segmented button").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.mode = btn.dataset.mode;
      state.cup.mode = state.mode;
      paintMode();
      render();
    });
  });
  document.querySelectorAll(".ratio-row button").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.ratio = Number(btn.dataset.ratio);
      paintRatio();
      render();
    });
  });

  /* ---------- custom recipe editor ---------- */
  function copyAutoToCustom(){
    var auto = computeAuto();
    state.custom = {
      name: t("myRecipe"),
      grams: auto.grams,
      hot: auto.hot,
      ice: auto.ice,
      temp: auto.ice > 0 ? 93 : 92,
      grind: t("grindMediumFine"),
      finish: auto.finish,
      notes: "",
      steps: auto.steps.map(function(s){
        return { name: s.name, amount: s.amount, at: s.at };
      })
    };
  }

  function fillCustomForm(){
    var c = state.custom;
    if (!c) return;
    if (initDone) Object.keys(uiState.drafts).forEach(function(key){
      if (key.indexOf("c-") === 0 || key.indexOf("pour-") === 0)
        delete uiState.drafts[key];
    });
    $("c-name").value = c.name;
    $("c-grams").value = c.grams;
    $("c-temp").value = c.temp == null ? "" : c.temp;
    $("c-hot").value = c.hot;
    $("c-ice").value = c.ice;
    $("c-grind").value = c.grind;
    $("c-finish").value = fmtTime(c.finish);
    $("c-notes").value = c.notes;
    renderPourRows();
  }

  function ensureCustomFinish(){
    var c = state.custom;
    if (!c || !c.steps.length) return;
    var lastAt = c.steps.reduce(function(max, step){ return Math.max(max, step.at || 0); }, 0);
    c.finish = Math.max(c.finish || 0, lastAt + 15);
    var finishInput = $("c-finish");
    if (finishInput && document.activeElement !== finishInput)
      finishInput.value = fmtTime(c.finish);
  }

  function renderPourRows(){
    var box = $("custom-pours");
    box.innerHTML = "";
    state.custom.steps.forEach(function(step, idx){
      var row = document.createElement("div");
      row.className = "pour-row";
      row.innerHTML =
        '<input class="mini-input pour-name" type="text" autocomplete="off">' +
        '<input class="mini-input pour-amount" type="number" inputmode="numeric" min="0" max="3000" step="5">' +
        '<input class="mini-input pour-time" type="text" inputmode="numeric" placeholder="0:40">' +
        '<button type="button" class="pour-del">×</button>';
      var nameInput = row.querySelector(".pour-name");
      var amountInput = row.querySelector(".pour-amount");
      var timeInput = row.querySelector(".pour-time");
      nameInput.value = step.name;
      amountInput.value = step.amount;
      timeInput.value = fmtTime(step.at);
      nameInput.setAttribute("aria-label", t("pourNameAria", { n: idx+1 }));
      amountInput.setAttribute("aria-label", t("pourAmountAria", { n: idx+1 }));
      timeInput.setAttribute("aria-label", t("pourTimeAria", { n: idx+1 }));
      row.querySelector(".pour-del").setAttribute("aria-label", t("pourDelAria", { n: idx+1 }));
      row.querySelector(".pour-del").disabled = state.custom.steps.length <= 1;

      nameInput.addEventListener("input", function(){
        step.name = nameInput.value;
        render(true);
      });
      amountInput.addEventListener("input", function(){
        if (amountInput.value.trim() === "") return;
        step.amount = Math.round(clampNum(amountInput.value, 0, 3000, step.amount));
        render();
      });
      amountInput.addEventListener("blur", function(){
        amountInput.value = step.amount;
      });
      timeInput.addEventListener("change", function(){
        var parsed = parseTime(timeInput.value);
        if (parsed !== null) step.at = Math.min(parsed, 3600);
        timeInput.value = fmtTime(step.at);
        ensureCustomFinish();
        render();
      });
      row.querySelector(".pour-del").addEventListener("click", function(){
        if (state.custom.steps.length <= 1) return;
        state.custom.steps.splice(idx, 1);
        ensureCustomFinish();
        renderPourRows();
        render();
      });
      box.appendChild(row);
    });
  }

  function updateCustomCheck(){
    var c = state.custom;
    if (!c) return;
    var sum = c.steps.reduce(function(a,s){ return a + (Math.round(s.amount) || 0); }, 0);
    var diff = c.hot - sum;
    var check = $("c-check");
    if (diff === 0){
      check.textContent = t("checkOk", { sum: sum });
      check.className = "custom-check ok";
    } else if (diff > 0){
      check.textContent = t("checkUnder", { sum: sum, diff: diff, hot: c.hot });
      check.className = "custom-check warn";
    } else {
      check.textContent = t("checkOver", { sum: sum, diff: -diff, hot: c.hot });
      check.className = "custom-check warn";
    }
    $("c-fix-sum").hidden = diff === 0;
    var total = c.hot + c.ice;
    var ratioText = c.grams > 0
      ? t("derivedRatio", { ratio: Math.round(total / c.grams * 10) / 10 }) : "";
    $("c-derived").innerHTML = t("derived", { total: total }) + ratioText;
  }

  function bindCustomField(id, apply, preserveTimer){
    $(id).addEventListener("input", function(){
      if (!state.custom) return;
      apply(this.value);
      render(!!preserveTimer);
    });
  }
  function bindCustomNumber(id, apply, read){
    var input = $(id);
    input.addEventListener("input", function(){
      if (!state.custom || input.value.trim() === "") return;
      apply(input.value);
      render();
    });
    input.addEventListener("blur", function(){
      if (!state.custom) return;
      var value = read();
      input.value = value == null ? "" : value;
    });
  }
  bindCustomField("c-name",  function(v){ state.custom.name = v; }, true);
  bindCustomField("c-grind", function(v){ state.custom.grind = v; }, true);
  bindCustomField("c-notes", function(v){ state.custom.notes = v; }, true);
  bindCustomNumber("c-grams",
    function(v){ state.custom.grams = clampNum(v, 1, 200, state.custom.grams); },
    function(){ return state.custom.grams; });
  bindCustomNumber("c-temp",
    function(v){ state.custom.temp = Math.round(clampNum(v, 70, 100, state.custom.temp || 93)); },
    function(){ return state.custom.temp; });
  bindCustomNumber("c-hot",
    function(v){ state.custom.hot = Math.round(clampNum(v, 0, 3000, state.custom.hot)); },
    function(){ return state.custom.hot; });
  bindCustomNumber("c-ice",
    function(v){ state.custom.ice = Math.round(clampNum(v, 0, 3000, state.custom.ice)); },
    function(){ return state.custom.ice; });
  $("c-finish").addEventListener("change", function(){
    if (!state.custom) return;
    var parsed = parseTime(this.value);
    if (parsed !== null) state.custom.finish = Math.min(Math.max(parsed, 30), 3600);
    ensureCustomFinish();
    this.value = fmtTime(state.custom.finish);
    render();
  });

  $("c-add-pour").addEventListener("click", function(){
    if (!state.custom) return;
    var steps = state.custom.steps;
    var lastAt = steps.reduce(function(max, step){ return Math.max(max, step.at || 0); }, 0);
    var usedNumbers = {};
    steps.forEach(function(step){
      var m = /^(?:الصبة|Pour) (\d+)(?:\s|\(|$)/.exec(step.name || "");
      if (m) usedNumbers[Number(m[1])] = true;
    });
    var nextNumber = 1;
    while (usedNumbers[nextNumber]) nextNumber++;
    steps.push({
      name: t("pourN", { n: nextNumber }),
      amount: 50,
      at: Math.min(3600, lastAt + 30)
    });
    ensureCustomFinish();
    renderPourRows();
    render();
    var amounts = document.querySelectorAll("#custom-pours .pour-amount");
    if (amounts.length) amounts[amounts.length - 1].focus();
  });

  $("c-copy-auto").addEventListener("click", function(){
    copyAutoToCustom();
    fillCustomForm();
    render();
  });

  $("c-fix-sum").addEventListener("click", function(){
    var c = state.custom;
    if (!c || !c.steps.length) return;
    var sum = c.steps.reduce(function(a,s){ return a + (Math.round(s.amount) || 0); }, 0);
    var diff = c.hot - sum;
    // Work from the chronologically last pour backwards. Adding goes
    // on that pour; subtracting continues to earlier pours when the
    // last one alone cannot absorb the excess, so this always settles.
    var ordered = c.steps.map(function(step, i){ return { step: step, i: i }; })
      .sort(function(a,b){ return (b.step.at - a.step.at) || (b.i - a.i); });
    if (diff > 0){
      ordered[0].step.amount = Math.round(ordered[0].step.amount) + diff;
    } else {
      var excess = -diff;
      ordered.forEach(function(item){
        if (!excess) return;
        var amount = Math.round(item.step.amount) || 0;
        var take = Math.min(amount, excess);
        item.step.amount = amount - take;
        excess -= take;
      });
    }
    renderPourRows();
    render();
  });

  function setSource(custom){
    state.customEnabled = custom;
    document.querySelectorAll("#source-segmented button").forEach(function(b){
      b.setAttribute("aria-pressed", (b.dataset.source === "custom") === custom ? "true" : "false");
    });
    if (custom && !state.custom){
      copyAutoToCustom();
      fillCustomForm();
    }
    $("custom-fields").hidden = !custom;
    $("auto-fields").hidden = custom;
    render();
  }
  document.querySelectorAll("#source-segmented button").forEach(function(btn){
    btn.addEventListener("click", function(){
      var custom = btn.dataset.source === "custom";
      setSource(custom);
      showPage(custom ? "recipes" : "home");
    });
  });

  /* ---------- about: hidden until opened ---------- */
  var aboutSection = $("about"), aboutToggle = $("about-toggle"), aboutBody = $("about-body");
  function setAbout(open){
    aboutBody.hidden = !open;
    aboutToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function scrollToSection(el){
    var reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }
  aboutToggle.addEventListener("click", function(){ setAbout(aboutBody.hidden); });
  // The "About" links open the section, then scroll to it.
  if (window.location.hash === "#about") setAbout(true);

  /* ---------- timer ---------- */
  var timer = { running:false, started:false, startAt:0, elapsed:0, raf:0, lastStep:-1, done:false,
                warned:{}, prevElapsed:0,
                /* auto-recipe flow: bloom -> pour2 -> pour3 -> drawdown,
                   derived from elapsed time alone (bloomPhaseAt), so it
                   advances by itself and survives pause/restore exactly */
                phase:null, totalTime:null };
  var clockEl = $("timer-clock"), statusEl = $("timer-status"),
      nextEl = $("timer-next"), progressEl = $("timer-progress"),
      startBtn = $("timer-start"), resetBtn = $("timer-reset");
  var brewModeOpen = false;
  var audioCtx = null;

  /* ---------- brew session state ----------
     A brew in progress is kept on this device (wall-clock start
     stamp + recipe state), so backgrounding the page does not lose
     the timer's place. */
  var BREW_STORE_KEY = "rashfa-brew-v1";
  var pendingRestore = null;
  var restoredBrew = false;
  var lastBrewSaveSecond = -1;
  var pendingAgainBeanId = null;
  function clearSavedBrew(){
    try { memoryStore.removeItem(BREW_STORE_KEY); } catch(e){}
  }
  function saveBrewState(){
    if (!recipe || (!timer.started && !timer.done)) return;
    try {
      memoryStore.setItem(BREW_STORE_KEY, JSON.stringify({
        v: 1, savedAt: Date.now(),
        running: timer.running, started: timer.started, done: timer.done,
        startAt: timer.startAt,
        elapsed: timer.running
          ? Math.max(0, (Date.now() - timer.startAt) / 1000) : timer.elapsed,
        lastStep: timer.lastStep,
        phase: timer.phase, totalTime: timer.totalTime,
        brewModeOpen: !!brewModeOpen,
        sessionId: (typeof brewRating !== "undefined" && brewRating)
          ? brewRating.sessionId : null,
        beanId: (typeof brewRating !== "undefined" && brewRating)
          ? brewRating.beanId : null,
        taste: (typeof brewRating !== "undefined" && brewRating)
          ? brewRating.taste : null,
        drain: (typeof brewRating !== "undefined" && brewRating)
          ? brewRating.drain : null,
        savedBrewId: (typeof brewRating !== "undefined" && brewRating)
          ? brewRating.savedBrewId : null,
        state: { grams: state.grams, mode: state.mode, ratio: state.ratio,
                 customEnabled: state.customEnabled, custom: state.custom,
                 activeBeanId: state.activeBeanId, cup: state.cup }
      }));
    } catch(e){}
  }
  function prepareRestoredBrew(){
    var data = null;
    try { data = JSON.parse(memoryStore.getItem(BREW_STORE_KEY) || "null"); }
    catch(e){}
    if (!data || data.v !== 1 || (!data.started && !data.done) ||
        !data.state || typeof data.state !== "object" ||
        !isFinite(Number(data.savedAt)) ||
        Date.now() - Number(data.savedAt) > 12 * 60 * 60 * 1000 ||
        Number(data.savedAt) - Date.now() > 5 * 60 * 1000){
      if (data) clearSavedBrew();
      return false;
    }
    var st = data.state;
    if (st.grams != null && isFinite(Number(st.grams)))
      state.grams = Math.max(5, Math.min(100, Math.round(Number(st.grams) * 10) / 10));
    if (st.mode === "hot" || st.mode === "iced") state.mode = st.mode;
    if ([14,15,16].indexOf(Number(st.ratio)) >= 0) state.ratio = Number(st.ratio);
    state.custom = sanitizeCustom(st.custom);
    state.customEnabled = !!state.custom && !!st.customEnabled;
    if (typeof st.activeBeanId === "string" || st.activeBeanId === null)
      state.activeBeanId = st.activeBeanId;
    state.cup = sanitizeCup(st.cup);
    pendingRestore = data;
    return true;
  }
  function activateRestoredBrew(){
    if (!pendingRestore || !recipe) return;
    var data = pendingRestore;
    pendingRestore = null;
    var startAt = Number(data.startAt);
    if (!isFinite(startAt) || startAt <= 0)
      startAt = Number(data.savedAt) - (Number(data.elapsed) || 0) * 1000;
    var elapsed = data.done
      ? (isFinite(Number(data.totalTime)) && Number(data.totalTime) > 0
          ? Number(data.totalTime) : recipe.finish)
      : data.running ? (Date.now() - startAt) / 1000
      : Math.max(0, Number(data.elapsed) || 0);
    if (!isFinite(elapsed) || elapsed < 0) elapsed = 0;
    /* Every flow ends by itself at its finish time: a brew left
       running past 3:00 (or saved by the old confirm-button flow)
       comes back finished, ready for the taste rating. */
    var done = !!data.done || elapsed >= recipe.finish;
    if (done && !data.done) elapsed = recipe.finish;
    timer.started = true;
    timer.done = done;
    timer.running = !!data.running && !done;
    timer.elapsed = elapsed;
    timer.totalTime = done ? elapsed : null;
    timer.phase = recipe.bloomFlow && !done ? bloomPhaseAt(elapsed) : null;
    timer.startAt = Date.now() - elapsed * 1000;
    /* Steps that passed while away are marked, not replayed: no late
       beeps or flashes for pours already gone. */
    timer.lastStep = stepIndexAt(elapsed);
    timer.prevElapsed = elapsed;
    timer.warned = {};
    recipe.steps.forEach(function(step, i){
      if (elapsed >= step.at - 5) timer.warned[i] = true;
    });
    brewRating = {
      sessionId: typeof data.sessionId === "string" && data.sessionId
        ? data.sessionId : "brew-" + Math.round(startAt),
      taste: ["sour","balanced","bitter"].indexOf(data.taste) >= 0
        ? data.taste : null,
      drain: ["fast","balanced","muddy"].indexOf(data.drain) >= 0
        ? data.drain : null,
      savedBrewId: typeof data.savedBrewId === "string" ? data.savedBrewId : null,
      beanId: typeof data.beanId === "string" ? data.beanId : state.activeBeanId,
      recipe: done && typeof currentRecipeSnapshot === "function"
        ? currentRecipeSnapshot() : null
    };
    restoredBrew = true;
    /* A brew that finished while away (or before this update) is
       recorded in the history now, taste or no taste. */
    if (done && typeof recordFinishedBrew === "function") recordFinishedBrew();
    startBtn.textContent = done ? t("restart")
      : timer.running ? t("pause") : t("resume");
    resetBtn.disabled = false;
    paintTimer();
    saveBrewState();
    if (timer.running){
      requestWakeLock();
      timer.raf = setTimeout(tick, 200);
    }
    /* A fresh open lands on the home page, so the big brew screen
       does not reopen by itself: a running or paused brew stays in
       the brew bar there (clock, next pour, pause, expand), ticking
       on uninterrupted, and tapping it returns here full-screen. */
  }
  /* Visual pour/finish cue: shows even when sound is off. */
  function flashBrew(kind){
    var el = $("bm-flash");
    if (el){
      el.classList.remove("flash-on", "flash-finish");
      void el.offsetWidth;
      if (kind === "finish") el.classList.add("flash-finish");
      el.classList.add("flash-on");
      clearTimeout(el._flashTimer);
      el._flashTimer = setTimeout(function(){
        el.classList.remove("flash-on", "flash-finish");
      }, kind === "finish" ? 1700 : 1000);
    }
    if (typeof brewBar !== "undefined" && brewBar){
      brewBar.classList.add("flash-on");
      clearTimeout(brewBar._flashTimer);
      brewBar._flashTimer = setTimeout(function(){
        brewBar.classList.remove("flash-on");
      }, kind === "finish" ? 1700 : 1000);
    }
  }

  /* ---------- sound ----------
     On iPhone the old code only created an AudioContext on the start tap
     and played nothing, so iOS kept audio suspended and the finish beeps
     never sounded. Now the tap itself plays a real (short, soft) tone,
     which unlocks audio for the rest of the brew. The beeps are small
     generated WAV files played through one reused <audio> element —
     media-element playback is the most reliable channel in iOS Safari
     and in-app webviews — with Web Audio as a fallback if play() is
     refused. A screen wake lock keeps the phone awake while brewing so
     the timer is not frozen by the lock screen. */
  var beepAudio = null;
  var beepUrls = {};
  var beepToken = 0;

  function makeBeepUrl(times, freq, toneSec, gapSec, amp){
    var rate = 22050;
    var frames = Math.ceil((times*toneSec + (times-1)*gapSec + 0.05) * rate);
    var buffer = new ArrayBuffer(44 + frames*2);
    var view = new DataView(buffer);
    function writeText(offset, text){
      for (var i=0;i<text.length;i++) view.setUint8(offset+i, text.charCodeAt(i));
    }
    writeText(0,"RIFF"); view.setUint32(4, 36+frames*2, true);
    writeText(8,"WAVE"); writeText(12,"fmt ");
    view.setUint32(16,16,true); view.setUint16(20,1,true); view.setUint16(22,1,true);
    view.setUint32(24,rate,true); view.setUint32(28,rate*2,true);
    view.setUint16(32,2,true); view.setUint16(34,16,true);
    writeText(36,"data"); view.setUint32(40, frames*2, true);
    for (var n=0;n<frames;n++){
      var tSec = n/rate, cycle = toneSec+gapSec;
      var idx = Math.floor(tSec/cycle), local = tSec - idx*cycle, sample = 0;
      if (idx < times && local < toneSec){
        var fade = Math.min(1, local/0.015, (toneSec-local)/0.03);
        if (fade < 0) fade = 0;
        var wave = Math.sin(2*Math.PI*freq*local) + 0.35*Math.sin(4*Math.PI*freq*local);
        sample = amp * fade * wave / 1.35;
      }
      view.setInt16(44+n*2, Math.max(-1, Math.min(1, sample))*32767, true);
    }
    return URL.createObjectURL(new Blob([buffer], { type:"audio/wav" }));
  }

  function beepUrl(kind){
    if (!beepUrls[kind]){
      if (kind === "finish") beepUrls[kind] = makeBeepUrl(3, 1046, 0.34, 0.16, 0.9);
      else if (kind === "start") beepUrls[kind] = makeBeepUrl(1, 660, 0.16, 0, 0.45);
      /* soft single tone 5s before a pour; clearer double tone at pour time */
      else if (kind === "warn") beepUrls[kind] = makeBeepUrl(1, 587, 0.15, 0, 0.28);
      else if (kind === "step") beepUrls[kind] = makeBeepUrl(2, 880, 0.17, 0.09, 0.82);
      else beepUrls[kind] = makeBeepUrl(1, 880, 0.24, 0, 0.75);
    }
    return beepUrls[kind];
  }

  function ensureAudioCtx(){
    try{
      if (!audioCtx){
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state !== "running"){
        var p = audioCtx.resume();
        if (p && p.catch) p.catch(function(){});
      }
      return audioCtx;
    }catch(e){ return null; }
  }

  /* Runs inside the user's tap: starts a real (silent) buffer so iOS
     marks the context as user-activated, and prepares the beep element. */
  function unlockAudio(){
    var ctx = ensureAudioCtx();
    if (ctx){
      try{
        var src = ctx.createBufferSource();
        src.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
        src.connect(ctx.destination);
        src.start(0);
      }catch(e){}
    }
    if (!beepAudio){
      try{ beepAudio = new Audio(); beepAudio.preload = "auto"; }catch(e){}
    }
  }

  /* Resuming after a pause has no start tone, so unlock the beep element
     with a muted play inside the tap instead. */
  function unlockBeepElement(){
    if (!beepAudio) return;
    var token = ++beepToken;
    try{
      beepAudio.muted = true;
      beepAudio.src = beepUrl("start");
      var p = beepAudio.play();
      var settle = function(){
        if (token !== beepToken) return;
        try{ beepAudio.pause(); beepAudio.currentTime = 0; }catch(e){}
        beepAudio.muted = false;
      };
      if (p && p.then) p.then(settle, function(){
        if (token === beepToken) beepAudio.muted = false;
      });
      else settle();
    }catch(e){ if (token === beepToken) beepAudio.muted = false; }
  }

  function beepWebAudio(times, kind){
    var ctx = ensureAudioCtx();
    if (!ctx) return;
    var scheduled = false;
    function schedule(){
      if (scheduled) return;
      scheduled = true;
      try{
        var freq = kind === "start" ? 660 : kind === "warn" ? 587
                 : kind === "finish" ? 1046 : 880;
        var tone = kind === "finish" ? 0.34 : kind === "start" ? 0.16
                 : kind === "warn" ? 0.15 : kind === "step" ? 0.17 : 0.24;
        var gap = kind === "step" ? 0.09 : 0.16;
        var peak = kind === "finish" ? 0.5 : kind === "start" ? 0.22
                 : kind === "warn" ? 0.14 : kind === "step" ? 0.46 : 0.38;
        for (var i=0;i<times;i++){
          var o = ctx.createOscillator(), gain = ctx.createGain();
          o.type = "triangle"; o.frequency.value = freq;
          var at = ctx.currentTime + 0.03 + i*(tone+gap);
          gain.gain.setValueAtTime(0.0001, at);
          gain.gain.exponentialRampToValueAtTime(peak, at+0.02);
          gain.gain.setValueAtTime(peak, Math.max(at+0.02, at+tone-0.05));
          gain.gain.exponentialRampToValueAtTime(0.0001, at+tone);
          o.connect(gain); gain.connect(ctx.destination);
          o.start(at); o.stop(at+tone+0.05);
        }
      }catch(e){}
    }
    if (ctx.state === "running") schedule();
    else{
      var p = null;
      try{ p = ctx.resume(); }catch(e){}
      if (p && p.then){ p.then(schedule, schedule); setTimeout(schedule, 350); }
      else schedule();
    }
  }

  function playBeep(kind){
    /* The gentle pre-pour cue — "warn", five seconds before a pour —
       has its own settings toggle: the vibration still happens when
       sound is off, and the soft tone respects the sound setting.
       Every other cue keeps following the sound setting as before. */
    var gentle = kind === "warn";
    if (gentle && !state.prePourAlert) return;
    if (!gentle && !state.sound) return;
    if (navigator.vibrate){
      try{ navigator.vibrate(kind === "finish" ? [160,90,160,90,160]
                            : gentle ? 40 : 120); }catch(e){}
    }
    if (!state.sound) return;
    var times = kind === "finish" ? 3 : kind === "step" ? 2 : 1;
    if (beepAudio){
      try{
        beepToken++;
        beepAudio.muted = false;
        var url = beepUrl(kind);
        if (beepAudio.src !== url) beepAudio.src = url;
        beepAudio.currentTime = 0;
        var p = beepAudio.play();
        if (p && p.catch) p.catch(function(){ beepWebAudio(times, kind); });
        return;
      }catch(e){}
    }
    beepWebAudio(times, kind);
  }

  /* Keep the screen awake while brewing; if the user still leaves and
     comes back, catch the timer up at once (and beep if a step or the
     finish passed meanwhile). */
  var wakeLock = null;
  var wakeLockPending = false;
  function requestWakeLock(){
    if (!navigator.wakeLock || wakeLock || wakeLockPending) return;
    wakeLockPending = true;
    try{
      navigator.wakeLock.request("screen").then(function(lock){
        wakeLockPending = false;
        wakeLock = lock;
        lock.addEventListener("release", function(){
          if (wakeLock === lock) wakeLock = null;
        });
        if (!timer.running) releaseWakeLock();
      }).catch(function(){ wakeLockPending = false; });
    }catch(e){ wakeLockPending = false; }
  }
  function releaseWakeLock(){
    if (!wakeLock) return;
    var lock = wakeLock; wakeLock = null;
    try{
      var p = lock.release();
      if (p && p.catch) p.catch(function(){});
    }catch(e){}
  }
  function resumeBrewVisibility(){
    if (document.visibilityState !== "visible" || !timer.running) return;
    requestWakeLock();
    ensureAudioCtx();
    tick();
  }
  document.addEventListener("visibilitychange", function(){
    if (document.visibilityState === "hidden"){ saveBrewState(); return; }
    resumeBrewVisibility();
  });
  window.addEventListener("pageshow", resumeBrewVisibility);
  window.addEventListener("focus", resumeBrewVisibility);
  window.addEventListener("pagehide", saveBrewState);
  window.addEventListener("beforeunload", saveBrewState);

  function stepIndexAt(elapsed){
    var idx = -1;
    recipe.steps.forEach(function(s,i){ if (elapsed >= s.at) idx = i; });
    return idx;
  }

  /* ---------- automatic brew flow helpers (auto recipe) ----------
     Bloom is poured before start; pressing start counts 45s of
     blooming, pour 2 is cued at 0:45, pour 3 at about 1:30
     (before the water fully dries off the coffee), drawdown
     from 2:00, and the brew ends by itself at 3:00 (drawdown
     usually finishes 2:45-3:00). No confirmation buttons: the
     phase is a pure function of elapsed time, so pause, resume,
     minimize and restore all land in exactly the right phase. */
  function isBloomFlow(){ return !!(recipe && recipe.bloomFlow); }
  function bloomPhaseAt(elapsed){
    if (elapsed < 45) return "bloom";
    if (recipe.steps[2] && elapsed < 90) return "pour2";
    if (recipe.steps[2] && elapsed < recipe.drawdownAt) return "pour3";
    if (!recipe.steps[2] && recipe.steps[1] &&
        elapsed < recipe.drawdownAt) return "pour2";
    return "drawdown";
  }
  function phaseStepIndex(){
    if (!isBloomFlow() || !timer.started) return stepIndexAt(timer.elapsed);
    var phase = timer.phase || bloomPhaseAt(timer.elapsed);
    return phase === "bloom" ? 0
      : phase === "pour2" ? Math.min(1, recipe.steps.length - 1)
      : phase === "pour3" ? Math.min(2, recipe.steps.length - 1)
      : recipe.steps.length; /* drawdown: the finish row */
  }
  function cumThrough(idx){
    return recipe.steps.slice(0, idx + 1)
      .reduce(function(a, st){ return a + st.amount; }, 0);
  }

  function paintTimer(){
    var elapsed = timer.elapsed;
    if (isBloomFlow() && timer.started && !timer.done)
      timer.phase = bloomPhaseAt(elapsed);
    clockEl.textContent = fmtTime(elapsed);
    progressEl.style.width = Math.min(100, elapsed/recipe.finish*100) + "%";

    var idx = isBloomFlow() && timer.started
      ? phaseStepIndex() : stepIndexAt(elapsed);
    var items = document.querySelectorAll("#steps .step");
    items.forEach(function(li, i){
      li.classList.toggle("active",
        timer.started && !timer.done && i === idx);
      li.classList.toggle("done", timer.done || (idx >= 0 && i < idx));
    });

    if (timer.done){
      statusEl.textContent = t("timerDone") +
        (timer.totalTime != null
          ? " — " + t("totalTimeDone", { time: fmtTime(timer.totalTime) })
          : "");
      nextEl.textContent = "";
    } else if (!timer.started && elapsed === 0){
      if (isBloomFlow()){
        statusEl.textContent = t("timerReadyBloom",
          { amt: recipe.steps[0].amount });
        nextEl.textContent = recipe.steps[1]
          ? t("readyBloomNext", { name: recipe.steps[1].name,
              amt: recipe.steps[1].amount, at: fmtTime(recipe.steps[1].at) })
          : "";
      } else {
        statusEl.textContent = t("timerReady");
        nextEl.textContent = t("timerFirst",
          { name: recipe.steps[0].name, amt: recipe.steps[0].amount });
      }
    } else if (isBloomFlow()){
      var left45 = Math.max(0, Math.ceil(45 - elapsed));
      if (timer.phase === "bloom"){
        statusEl.textContent = t("timerBloomStatus", { s: left45 });
        nextEl.textContent = recipe.steps[1]
          ? t("barNext", { name: recipe.steps[1].name,
              at: fmtTime(recipe.steps[1].at), s: left45 }) : "";
      } else if (timer.phase === "pour2" && recipe.steps[1]){
        statusEl.textContent = t("timerStep", { name: recipe.steps[1].name,
          amt: recipe.steps[1].amount, cum: cumThrough(1) });
        nextEl.textContent = recipe.steps[2]
          ? t("nextPourBeforeDry", { name: recipe.steps[2].name,
              amt: recipe.steps[2].amount, at: fmtTime(recipe.steps[2].at) })
          : t("nextDrawdownGuide", { from: fmtTime(recipe.finishFrom),
              to: fmtTime(recipe.finish) });
      } else if (timer.phase === "pour3" && recipe.steps[2]){
        statusEl.textContent = t("timerPourBeforeDry",
          { name: recipe.steps[2].name, amt: recipe.steps[2].amount,
            cum: cumThrough(2) });
        nextEl.textContent = t("nextDrawdownGuide",
          { from: fmtTime(recipe.finishFrom), to: fmtTime(recipe.finish) });
      } else {
        statusEl.textContent = t("timerDrawdownAuto",
          { to: fmtTime(recipe.finish) });
        nextEl.textContent = t("drawdownGuide",
          { from: fmtTime(recipe.finishFrom), to: fmtTime(recipe.finish) });
      }
    } else if (idx < 0){
      statusEl.textContent = t("timerReady");
      nextEl.textContent = recipe.steps.length
        ? t("barNext", { name: recipe.steps[0].name, at: fmtTime(recipe.steps[0].at),
                         s: Math.max(0, Math.ceil(recipe.steps[0].at - elapsed)) })
        : "";
    } else {
      var step = recipe.steps[idx];
      var cumulative = cumThrough(idx);
      statusEl.textContent = t("timerStep", { name: step.name, amt: step.amount, cum: cumulative });
      var next = recipe.steps[idx+1];
      if (next){
        nextEl.textContent = t("barNext", { name: next.name, at: fmtTime(next.at),
                                            s: Math.max(0, Math.ceil(next.at - elapsed)) });
      } else {
        nextEl.textContent = recipe.finishFrom && recipe.finishFrom < recipe.finish
          ? t("timerDrawdownRange", { from: fmtTime(recipe.finishFrom),
                                      to: fmtTime(recipe.finish) })
          : t("timerDrawdown", { s: Math.max(0, Math.ceil(recipe.finish - elapsed)) });
      }
    }
    paintBrewBar(idx);
    paintBrewMode(idx);
  }

  var brewBar = $("brew-bar"), brewBarClock = $("brew-bar-clock"),
      brewBarNext = $("brew-bar-next"), brewBarPause = $("brew-bar-pause");
  /* Icon-first pause/resume: swap the glyph and the small label
     under it (never textContent, which would wipe the icon), and
     keep the accessible name matching the action on offer. */
  function paintPauseButton(btn, allowStart){
    if (!btn) return;
    var label = timer.running ? t("pause")
      : timer.started || !allowStart ? t("resume") : t("start");
    btn.dataset.state = timer.running ? "running"
      : timer.started ? "paused" : "ready";
    var labelEl = btn.querySelector(".brew-action-label");
    if (labelEl) labelEl.textContent = label;
    btn.setAttribute("aria-label", label);
  }
  function paintBrewBar(idx){
    var show = !timer.done && (timer.running || timer.started) && !brewModeOpen;
    brewBar.classList.toggle("show", show);
    brewBar.setAttribute("aria-hidden", show ? "false" : "true");
    if ("inert" in brewBar) brewBar.inert = !show;
    document.body.classList.toggle("brewing", show);
    paintPauseButton(brewBarPause, false);
    if (!show) return;
    brewBarClock.textContent = fmtTime(timer.elapsed);
    if (isBloomFlow()){
      if (timer.phase === "bloom" && recipe.steps[1]){
        brewBarNext.textContent = t("barBloom", { name: recipe.steps[1].name,
          at: fmtTime(recipe.steps[1].at),
          s: Math.max(0, Math.ceil(45 - timer.elapsed)) });
      } else if (timer.phase === "pour2" && recipe.steps[1]){
        brewBarNext.textContent = t("barPourNow",
          { name: recipe.steps[1].name, cum: cumThrough(1) });
      } else if (timer.phase === "pour3" && recipe.steps[2]){
        brewBarNext.textContent = t("barPourBeforeDry",
          { name: recipe.steps[2].name, cum: cumThrough(2) });
      } else {
        brewBarNext.textContent = t("barDrawdownAuto",
          { from: fmtTime(recipe.finishFrom), to: fmtTime(recipe.finish) });
      }
      return;
    }
    var next = recipe.steps[idx + 1];
    if (idx < 0 && recipe.steps.length) next = recipe.steps[0];
    brewBarNext.textContent = next
      ? t("barNext", { name: next.name, at: fmtTime(next.at),
                       s: Math.max(0, Math.ceil(next.at - timer.elapsed)) })
      : recipe.finishFrom && recipe.finishFrom < recipe.finish
        ? t("barDrawdownRange", { from: fmtTime(recipe.finishFrom),
                                  to: fmtTime(recipe.finish) })
        : t("barDrawdown", { at: fmtTime(recipe.finish) });
  }
  brewBarPause.addEventListener("click", function(){ toggleTimer(); });
  /* Mini-player pattern: tapping the minimized bar (its clock, the
     next-pour line, or the expand button) returns to the full-screen
     brew mode exactly where the timer left off — no restart, no
     lost step. Minimizing again lands back on this same page. */
  var brewBarExpand = $("brew-bar-expand");
  brewBarExpand.addEventListener("click", function(){ openBrewMode(this); });
  brewBarNext.addEventListener("click", function(){ openBrewMode(brewBarExpand); });
  brewBarClock.addEventListener("click", function(){ openBrewMode(brewBarExpand); });
  $("brew-bar-stop").addEventListener("click", function(){ resetTimer(); });

  /* ---------- full-screen brew mode + quick taste rating ----------
     The overlay mirrors the same timer/recipe the page uses, so a
     saved bean recipe, a cup-step recipe, and a custom recipe all
     brew identically here. Minimizing returns to the page while the
     timer (and the sticky brew bar) keeps going. */
  var brewModeEl = $("brew-mode"), bmContext = $("bm-context"),
      bmStepCount = $("bm-step-count"), bmClock = $("bm-clock"), bmOf = $("bm-of"),
      bmCurrent = $("bm-current"), bmInstruction = $("bm-instruction"),
      bmScaleLabel = $("bm-scale-label"),
      bmScaleCard = $("bm-scale-card"), bmPaceNow = $("bm-pace-now"),
      bmPaceTarget = $("bm-pace-target"), bmPaceFill = $("bm-pace-fill"),
      bmPhase = $("bm-phase"),
      bmFlowCurrent = $("bm-flow-current"),
      bmFlowCurrentDetail = $("bm-flow-current-detail"),
      bmFlowNext = $("bm-flow-next"),
      bmFlowNextDetail = $("bm-flow-next-detail"),
      bmNext = $("bm-next"),
      bmNextCount = $("bm-next-count"), bmNextSeconds = $("bm-next-seconds"),
      bmProgress = $("bm-progress"), bmProgressFill = $("bm-progress-fill"),
      bmMarkers = $("bm-markers"), bmPauseBtn = $("bm-pause"), bmEndBtn = $("bm-end"),
      bmBrewView = $("bm-brew-view"), bmRatingView = $("bm-rating-view"),
      bmBrewActions = $("bm-brew-actions"), bmRatingActions = $("bm-rating-actions"),
      bmRatingSummary = $("bm-rating-summary"), bmSuggestion = $("bm-suggestion"),
      bmRatingStatus = $("bm-rating-status"), bmLive = $("bm-live"),
      bmDial = $("bm-dial"), bmRingSegments = $("bm-ring-segments"),
      bmRingMarkers = $("bm-ring-markers"), bmRingHead = $("bm-ring-head"),
      bmRingHeadGlow = $("bm-ring-head-glow"), bmRingHeadDot = $("bm-ring-head-dot");
  var brewModeOpener = null;
  var bmMarkerSignature = "";
  var bmLastAnnounced = null;
  var brewRating = { sessionId:null, taste:null, drain:null, strength:null, savedBrewId:null, beanId:null, recipe:null };
  var ratingSaving = false;

  function resetBrewRating(captureBean){
    brewRating = { sessionId:null, taste:null, drain:null, strength:null, savedBrewId:null,
                   beanId: captureBean ? state.activeBeanId : null, recipe:null };
    paintRating();
  }
  function cumulativeAt(idx){
    return recipe.steps.slice(0, idx + 1).reduce(function(a,s){ return a + s.amount; }, 0);
  }
  function brewModeBean(){
    var id = (timer.started || timer.done) && brewRating.beanId
      ? brewRating.beanId : state.activeBeanId;
    return id && typeof findBean === "function" ? findBean(id) : null;
  }
  function buildBrewMarkers(){
    var signature = lang + "|" + recipe.finish + "|" +
      (recipe.bloomFlow ? "bloom" + recipe.drawdownAt + "|" : "") +
      recipe.steps.map(function(s){ return s.at + ":" + s.name; }).join(",");
    if (signature === bmMarkerSignature) return;
    bmMarkerSignature = signature;
    /* pours, then (auto recipe) the drawdown moment, then finish */
    var items = recipe.steps.map(function(step, i){
      return { kind:"step", index:i, at:step.at, content:String(i + 1),
               label:(step.guide ? "~" : "") + fmtTime(step.at),
               title:step.name + " · " +
                 (step.prePour ? t("scheduleBeforeStart")
                   : (step.guide ? "~" : "") + fmtTime(step.at)) };
    });
    if (recipe.bloomFlow && recipe.drawdownAt &&
        recipe.drawdownAt < recipe.finish){
      items.push({ kind:"drawdown", index:-1, at:recipe.drawdownAt,
                   content:"↓", label:fmtTime(recipe.drawdownAt),
                   title:t("brewModeDrawdownStep") + " · " +
                     fmtTime(recipe.drawdownAt) });
    }
    items.push({ kind:"finish", index:-1, at:recipe.finish, content:"✓",
                 label:fmtTime(recipe.finish),
                 title:t("finishTitle") + " · " + finishLabel() });
    var markerPositions = items.map(function(item){
      return item.at / recipe.finish * 100;
    });
    var crowded = items.length > 6 || markerPositions.some(function(pos, i){
      return i > 0 && pos - markerPositions[i - 1] < 11;
    });
    bmProgress.classList.toggle("many", crowded);
    bmMarkers.innerHTML = "";
    items.forEach(function(item){
      var marker = document.createElement("span");
      marker.className = "brew-mode-marker";
      marker.dataset.kind = item.kind;
      marker.dataset.index = item.index;
      marker.style.insetInlineStart =
        Math.min(100, Math.max(0, item.at / recipe.finish * 100)) + "%";
      marker.setAttribute("aria-hidden", "true");
      marker.title = item.title;
      marker.innerHTML = item.content +
        '<span class="brew-mode-marker-label">' + item.label + "</span>";
      bmMarkers.appendChild(marker);
    });
  }
  /* Interactive ring around the clock: one arc per phase between
     pour moments, a dot at each pour, and a glowing head at the
     tip. Painted from the same elapsed the clock shows, so pause,
     resume, minimize and expand never make it jump. While the brew
     screen is open and running, a rAF loop feeds it live elapsed
     for a smooth fill; reduced motion keeps the stepped 200ms
     timer paints instead. */
  var bmRingSignature = "", bmRingParts = [], bmRingMarkerParts = [],
      bmRingRaf = 0;
  var BM_RING_R = 88;
  function bmRingPoint(frac){
    var angle = (frac * 360 - 90) * Math.PI / 180;
    return [100 + BM_RING_R * Math.cos(angle),
            100 + BM_RING_R * Math.sin(angle)];
  }
  function bmRingArc(fromFrac, toFrac){
    var gap = 2 / 360;
    var a = fromFrac + gap, b = toFrac - gap;
    if (b <= a){ a = fromFrac; b = toFrac; }
    var p1 = bmRingPoint(a), p2 = bmRingPoint(b);
    return "M " + p1[0].toFixed(2) + " " + p1[1].toFixed(2) +
      " A " + BM_RING_R + " " + BM_RING_R + " 0 " +
      (b - a > 0.5 ? 1 : 0) + " 1 " +
      p2[0].toFixed(2) + " " + p2[1].toFixed(2);
  }
  function buildBrewRing(){
    if (!bmRingSegments || !recipe || !recipe.finish) return;
    var signature = recipe.finish + "|" + (recipe.drawdownAt || "") +
      "|" + (recipe.finishFrom || "") + "|" +
      recipe.steps.map(function(s){ return s.at; }).join(",");
    if (signature === bmRingSignature) return;
    bmRingSignature = signature;
    bmRingSegments.innerHTML = "";
    bmRingMarkers.innerHTML = "";
    bmRingParts = [];
    bmRingMarkerParts = [];
    /* one arc per phase: each pour, the drawdown, and the usual
       finish window (2:45-3:00) in its own colour */
    var boundSet = [0];
    recipe.steps.forEach(function(s){ boundSet.push(s.at); });
    if (recipe.drawdownAt) boundSet.push(recipe.drawdownAt);
    if (recipe.finishFrom) boundSet.push(recipe.finishFrom);
    var bounds = boundSet
      .map(function(at){ return Math.min(recipe.finish, Math.max(0, at)); })
      .filter(function(at, i, arr){
        return at < recipe.finish && arr.indexOf(at) === i;
      })
      .sort(function(a, b){ return a - b; });
    bounds.push(recipe.finish);
    var svgNs = "http://www.w3.org/2000/svg";
    for (var i = 0; i < bounds.length - 1; i++){
      var start = bounds[i], end = bounds[i + 1];
      if (end <= start) continue;
      var d = bmRingArc(start / recipe.finish, end / recipe.finish);
      var stageClass = " s" + ((i % 6) + 1);
      var track = document.createElementNS(svgNs, "path");
      track.setAttribute("class", "bm-ring-seg-track" + stageClass);
      track.setAttribute("d", d);
      var fill = document.createElementNS(svgNs, "path");
      fill.setAttribute("class", "bm-ring-seg-fill" + stageClass);
      fill.setAttribute("d", d);
      fill.setAttribute("pathLength", "100");
      fill.setAttribute("stroke-dasharray", "0 100");
      bmRingSegments.appendChild(track);
      bmRingSegments.appendChild(fill);
      bmRingParts.push({ start:start, end:end, track:track, fill:fill });
    }
    /* a dot at every moment: pours (bigger), drawdown and the
       finish-window opening (smaller), finish at the top; each
       dot wears the colour of the phase it starts */
    var moments = [];
    recipe.steps.forEach(function(step){
      if (step.at > 0 && step.at < recipe.finish)
        moments.push({ at:step.at, r:5.5 });
    });
    if (recipe.drawdownAt && recipe.drawdownAt < recipe.finish)
      moments.push({ at:recipe.drawdownAt, r:4.5 });
    if (recipe.finishFrom && recipe.finishFrom < recipe.finish)
      moments.push({ at:recipe.finishFrom, r:4.5 });
    moments.forEach(function(moment){
      var p = bmRingPoint(moment.at / recipe.finish);
      var segIndex = Math.max(0, bounds.indexOf(moment.at));
      var marker = document.createElementNS(svgNs, "circle");
      marker.setAttribute("class",
        "bm-ring-marker s" + ((segIndex % 6) + 1));
      marker.setAttribute("cx", p[0].toFixed(2));
      marker.setAttribute("cy", p[1].toFixed(2));
      marker.setAttribute("r", moment.r);
      bmRingMarkers.appendChild(marker);
      bmRingMarkerParts.push({ at:moment.at, el:marker, r:moment.r });
    });
    var top = bmRingPoint(0);
    var finishMarker = document.createElementNS(svgNs, "circle");
    finishMarker.setAttribute("class",
      "bm-ring-marker s" + (((bounds.length - 2) % 6) + 1));
    finishMarker.setAttribute("cx", top[0].toFixed(2));
    finishMarker.setAttribute("cy", top[1].toFixed(2));
    finishMarker.setAttribute("r", "5.5");
    bmRingMarkers.appendChild(finishMarker);
    bmRingMarkerParts.push({ at:recipe.finish, el:finishMarker, r:5.5 });
  }
  function paintBrewRing(elapsed){
    if (!bmDial || !recipe || !recipe.finish) return;
    buildBrewRing();
    var e = Math.min(recipe.finish, Math.max(0, elapsed));
    var currentStage = 1;
    bmRingParts.forEach(function(part, partIndex){
      var f = part.end > part.start
        ? Math.min(1, Math.max(0, (e - part.start) / (part.end - part.start)))
        : 0;
      part.fill.setAttribute("stroke-dasharray",
        (f * 100).toFixed(2) + " 100");
      var isCurrent = e >= part.start && e < part.end;
      if (isCurrent) currentStage = (partIndex % 6) + 1;
      part.track.classList.toggle("current",
        timer.started && !timer.done && isCurrent);
    });
    if (timer.done && bmRingParts.length)
      currentStage = ((bmRingParts.length - 1) % 6) + 1;
    /* one stage colour drives the ring head, halo, scale card and
       progress fill, so the whole screen shifts with each pour */
    if (brewModeEl) brewModeEl.style.setProperty(
      "--bm-stage", "var(--stage-" + currentStage + ")");
    var nextAt = null;
    if (isBloomFlow() && timer.started && !timer.done){
      var phase = timer.phase || bloomPhaseAt(e);
      nextAt = phase === "bloom" ? 45
        : phase === "pour2" ? 90
        : phase === "pour3" ? recipe.drawdownAt : recipe.finish;
    } else {
      recipe.steps.forEach(function(s){
        if (nextAt === null && s.at > e) nextAt = s.at;
      });
      if (nextAt === null && e < recipe.finish) nextAt = recipe.finish;
    }
    bmRingMarkerParts.forEach(function(m){
      m.el.classList.toggle("passed",
        (timer.started || timer.done) && e >= m.at);
      var isNext = timer.running && m.at === nextAt;
      m.el.classList.toggle("next", isNext);
      m.el.classList.toggle("soon", isNext && m.at - e <= 5);
      m.el.setAttribute("r", isNext ? (m.r || 5.5) + 2 : (m.r || 5.5));
    });
    var showHead = timer.started && !timer.done && e > 0 &&
      e < recipe.finish;
    bmRingHead.style.opacity = showHead ? "1" : "0";
    if (showHead){
      var p = bmRingPoint(e / recipe.finish);
      bmRingHeadGlow.setAttribute("cx", p[0].toFixed(2));
      bmRingHeadGlow.setAttribute("cy", p[1].toFixed(2));
      bmRingHeadDot.setAttribute("cx", p[0].toFixed(2));
      bmRingHeadDot.setAttribute("cy", p[1].toFixed(2));
    }
    bmDial.dataset.state = timer.done ? "done"
      : timer.running ? "running"
      : timer.started ? "paused" : "ready";
  }
  function bmRingLoop(){
    bmRingRaf = 0;
    if (!brewModeOpen || !timer.running || !recipe) return;
    var live = (Date.now() - timer.startAt) / 1000;
    if (live < recipe.finish){
      paintBrewRing(live);
      paintPace(live);
    }
    if (brewModeOpen && timer.running)
      bmRingRaf = requestAnimationFrame(bmRingLoop);
  }
  function syncBrewRingMotion(){
    var reduce = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (brewModeOpen && timer.running && !reduce && !bmRingRaf){
      bmRingRaf = requestAnimationFrame(bmRingLoop);
    } else if ((!brewModeOpen || !timer.running || reduce) && bmRingRaf){
      cancelAnimationFrame(bmRingRaf);
      bmRingRaf = 0;
    }
  }
  /* ---------- pour pace guide ----------
     The gram counter is a simulation by time, never a measurement:
     each pour gets a window starting at its cue, sized at about
     5 g/s (clamped so small and large pours stay readable), and
     the number rises at a steady rate from the previous scale
     total to this pour's target. The brewer matches their real
     scale against it — scale behind the number means pour faster,
     ahead means ease off. It is a pure function of elapsed time,
     so pause, minimize, restore and language switches all land
     on exactly the right value, and after the window it simply
     holds at the target through the wait and drawdown. */
  var bmPace = { from:0, to:0, start:null, dur:0, holdLabel:"", ariaKey:"" };
  function paceDuration(amount, windowEnd, startAt){
    var dur = Math.max(10, Math.min(28, amount / 5));
    if (windowEnd != null && startAt != null)
      dur = Math.min(dur, Math.max(6, windowEnd - startAt - 2));
    return dur;
  }
  function setPaceTarget(from, to, startAt, dur, holdLabel){
    if (!bmPace) bmPace = { from:0, to:0, start:null, dur:0, holdLabel:"", ariaKey:"" };
    bmPace.from = from; bmPace.to = to;
    bmPace.start = startAt; bmPace.dur = dur || 0;
    bmPace.holdLabel = holdLabel || "";
    var ariaKey = lang + "|" + to;
    if (ariaKey !== bmPace.ariaKey){
      bmPace.ariaKey = ariaKey;
      if (bmScaleCard)
        bmScaleCard.setAttribute("aria-label", t("paceAria", { cum: to }));
    }
  }
  function paintPace(elapsed){
    if (!bmPaceNow || !recipe || !bmPace) return;
    var from = bmPace.from, to = bmPace.to, value, frac;
    var pouring = bmPace.start != null && bmPace.dur > 0 &&
      timer.started && !timer.done &&
      elapsed >= bmPace.start && elapsed < bmPace.start + bmPace.dur;
    if (bmPace.start == null){
      /* before the cue (bloom poured by hand, then start pressed):
         the guide rests at the previous total, target ahead */
      value = from;
      frac = to > from ? 0 : 1;
    } else if (elapsed <= bmPace.start){
      value = from; frac = 0;
    } else if (bmPace.dur > 0 && elapsed < bmPace.start + bmPace.dur){
      frac = (elapsed - bmPace.start) / bmPace.dur;
      value = from + (to - from) * frac;
    } else {
      value = to; frac = 1;
    }
    bmPaceNow.textContent = Math.round(value);
    bmPaceTarget.textContent = "/ " + to + " " + t("brewModeGram");
    bmPaceFill.style.width =
      Math.min(100, Math.max(0, frac * 100)).toFixed(1) + "%";
    bmScaleLabel.textContent = pouring
      ? t("paceGuide") : bmPace.holdLabel;
  }
  /* Short phase name for inside the ring and the flow card, plus
     the current/next pair with their times and gram targets.
     Derived from the same phase/step the rest of the screen uses,
     so the card can never disagree with the ring or the cue. */
  function paintFlowCard(idx){
    if (!bmPhase || !recipe || !recipe.steps.length) return;
    var total = recipe.steps.length;
    var gram = t("brewModeGram");
    var amtAt = function(step){
      return (step.guide ? "~" : "") + fmtTime(step.at) +
        " • " + step.amount + gram;
    };
    var phaseName, curDetail, nextName, nextDetail;
    if (isBloomFlow() && !timer.started){
      phaseName = t("phaseBloom");
      curDetail = t("scheduleBeforeStart") + " • " +
        t("flowUntil", { cum: cumulativeAt(0) });
      if (recipe.steps[1]){
        nextName = recipe.steps[1].name;
        nextDetail = amtAt(recipe.steps[1]);
      } else {
        nextName = t("phaseDrawdown");
        nextDetail = finishLabel();
      }
    } else if (isBloomFlow() && timer.phase === "bloom"){
      phaseName = t("phaseBloom");
      curDetail = t("flowUntil", { cum: cumulativeAt(0) }) +
        " • " + fmtTime(45);
      if (recipe.steps[1]){
        nextName = recipe.steps[1].name;
        nextDetail = amtAt(recipe.steps[1]);
      } else {
        nextName = t("phaseDrawdown");
        nextDetail = finishLabel();
      }
    } else if (isBloomFlow() && timer.phase === "pour2" && recipe.steps[1]){
      phaseName = recipe.steps[1].name;
      curDetail = fmtTime(recipe.steps[1].at) + " • " +
        t("flowUntil", { cum: cumulativeAt(1) });
      if (recipe.steps[2]){
        nextName = recipe.steps[2].name;
        nextDetail = amtAt(recipe.steps[2]);
      } else {
        nextName = t("phaseDrawdown");
        nextDetail = fmtTime(recipe.drawdownAt) + " • " + finishLabel();
      }
    } else if (isBloomFlow() && timer.phase === "pour3" && recipe.steps[2]){
      phaseName = recipe.steps[2].name;
      curDetail = "~" + fmtTime(recipe.steps[2].at) + " • " +
        t("flowUntil", { cum: cumulativeAt(2) });
      nextName = t("phaseDrawdown");
      nextDetail = fmtTime(recipe.drawdownAt) + " • " + finishLabel();
    } else if (isBloomFlow()){
      phaseName = t("phaseDrawdown");
      curDetail = t("flowUntil", { cum: cumulativeAt(total - 1) });
      nextName = t("flowFinish");
      nextDetail = finishLabel();
    } else if (idx < 0){
      phaseName = t("phaseReady");
      curDetail = amtAt(recipe.steps[0]);
      nextName = recipe.steps[0].name;
      nextDetail = t("flowUntil", { cum: cumulativeAt(0) });
    } else if (idx < total - 1 || !timer.started){
      phaseName = recipe.steps[idx].name;
      curDetail = fmtTime(recipe.steps[idx].at) + " • " +
        t("flowUntil", { cum: cumulativeAt(idx) });
      if (recipe.steps[idx + 1]){
        nextName = recipe.steps[idx + 1].name;
        nextDetail = amtAt(recipe.steps[idx + 1]);
      } else {
        nextName = t("flowFinish");
        nextDetail = fmtTime(recipe.finish);
      }
    } else {
      phaseName = t("phaseDrawdown");
      curDetail = t("flowUntil", { cum: cumulativeAt(total - 1) });
      nextName = t("flowFinish");
      nextDetail = fmtTime(recipe.finish);
    }
    bmPhase.textContent = phaseName;
    bmFlowCurrent.textContent = phaseName;
    bmFlowCurrentDetail.textContent = curDetail;
    bmFlowNext.textContent = nextName;
    bmFlowNextDetail.textContent = nextDetail;
  }
  function paintBrewMode(idx){
    if (!brewModeEl || !recipe || !recipe.steps.length) return;
    var elapsed = timer.elapsed;
    var bean = brewModeBean();
    /* once done, the summary card below carries the bean and recipe,
       so the top bar keeps only its title and stops repeating them */
    bmContext.innerHTML = timer.done
      ? escapeHtml(t("brewModeTitle"))
      : escapeHtml(bean ? t("brewContextBean", { name: bean.name })
                        : t("brewModeTitle")) +
        "<small>" + escapeHtml(t("brewModeContextRecipe", {
          g: recipe.grams, total: recipe.total,
          mode: recipe.ice > 0 ? t("modeIced") : t("modeHot")
        })) + "</small>";
    bmClock.textContent = fmtTime(elapsed);
    var ofParts = t("brewModeOf", { finish: "\u0001" }).split("\u0001");
    bmOf.innerHTML = escapeHtml(ofParts[0]) +
      '<span class="num" dir="ltr">' +
      escapeHtml(finishLabel()) + "</span>" +
      escapeHtml(ofParts[1] || "");
    /* paused shows only on the Resume button (and the resting ring) —
       no standalone label taking a row and squeezing the dial */
    brewModeEl.dataset.brewState = timer.done ? "done"
      : timer.running ? "running" : timer.started ? "paused" : "ready";
    var bmRestored = $("bm-restored");
    if (bmRestored) bmRestored.hidden = !restoredBrew;
    paintPauseButton(bmPauseBtn, true);
    bmEndBtn.disabled = !timer.started;
    bmBrewView.hidden = timer.done;
    bmRatingView.hidden = !timer.done;
    bmBrewActions.hidden = timer.done;
    bmRatingActions.hidden = !timer.done;
    bmNext.hidden = timer.done;
    bmProgress.parentElement.hidden = timer.done;

    var total = recipe.steps.length;
    var nextStep = null, nextAt = null, nextIsPour = false;
    var nextTextOverride = null, hideNextCount = false, announceNext = "";
    if (timer.done){
      paintRating();
    } else if (isBloomFlow() && !timer.started){
      var bloomStep = recipe.steps[0];
      bmStepCount.textContent = t("readyBloomStep");
      bmCurrent.textContent = bloomStep.name;
      bmInstruction.textContent = t("bloomReadyHint", { amt: bloomStep.amount });
      setPaceTarget(0, cumulativeAt(0), null, 0, t("brewModeScaleFirst"));
      nextTextOverride = recipe.steps[1]
        ? t("readyBloomNext", { name: recipe.steps[1].name,
            amt: recipe.steps[1].amount, at: fmtTime(recipe.steps[1].at) })
        : t("nextDrawdownGuide", { from: fmtTime(recipe.finishFrom),
            to: fmtTime(recipe.finish) });
      hideNextCount = true;
    } else if (isBloomFlow() && timer.phase === "bloom"){
      bmStepCount.textContent = t("bloomDoneStep", { total: total });
      bmCurrent.textContent = t("bloomWaiting");
      bmInstruction.textContent = t("bloomWaitHint",
        { s: Math.max(0, Math.ceil(45 - elapsed)) });
      setPaceTarget(cumulativeAt(0), cumulativeAt(0), 0, 0, t("scaleNow"));
      nextStep = recipe.steps[1] || null;
      nextAt = nextStep ? nextStep.at : recipe.finish;
      nextIsPour = !!nextStep;
      if (!nextStep) nextTextOverride = t("nextDrawdownGuide",
        { from: fmtTime(recipe.finishFrom), to: fmtTime(recipe.finish) });
    } else if (isBloomFlow() && timer.phase === "pour2" && recipe.steps[1]){
      var step2 = recipe.steps[1];
      bmStepCount.textContent = t("brewModePourOf", { n: 2, total: total });
      bmCurrent.textContent = step2.name;
      bmInstruction.textContent = t("pourNowHint", { amt: step2.amount });
      setPaceTarget(cumulativeAt(0), cumulativeAt(1), step2.at,
        paceDuration(step2.amount,
          recipe.steps[2] ? recipe.steps[2].at : recipe.drawdownAt,
          step2.at),
        t("brewModeScaleReach"));
      if (recipe.steps[2]){
        nextTextOverride = t("nextPourBeforeDry", { name: recipe.steps[2].name,
          amt: recipe.steps[2].amount, at: fmtTime(recipe.steps[2].at) });
        nextAt = recipe.steps[2].at;
        nextIsPour = true;
      } else {
        nextTextOverride = t("nextDrawdownGuide",
          { from: fmtTime(recipe.finishFrom), to: fmtTime(recipe.finish) });
        nextAt = recipe.drawdownAt;
      }
    } else if (isBloomFlow() && timer.phase === "pour3" && recipe.steps[2]){
      var step3 = recipe.steps[2];
      bmStepCount.textContent = t("brewModePourOf", { n: 3, total: total });
      bmCurrent.textContent = step3.name;
      bmInstruction.textContent = t("pourBeforeDryHint", { amt: step3.amount });
      setPaceTarget(cumulativeAt(1), cumulativeAt(2), step3.at,
        paceDuration(step3.amount, recipe.drawdownAt, step3.at),
        t("brewModeScaleReach"));
      nextTextOverride = t("nextDrawdownGuide",
        { from: fmtTime(recipe.finishFrom), to: fmtTime(recipe.finish) });
      nextAt = recipe.drawdownAt;
    } else if (isBloomFlow()){
      bmStepCount.textContent = t("brewModeDrawdownStep");
      bmCurrent.textContent = t("brewModeDrawdown");
      bmInstruction.textContent = t("drawdownHint",
          { to: fmtTime(recipe.finish) }) +
        (recipe.ice > 0 ? " — " + t("finishIce") : "");
      setPaceTarget(cumulativeAt(total - 1), cumulativeAt(total - 1),
        recipe.drawdownAt, 0, t("brewModeScaleFinal"));
      nextTextOverride = t("drawdownGuide",
        { from: fmtTime(recipe.finishFrom), to: fmtTime(recipe.finish) });
      nextAt = recipe.finish;
    } else if (idx < 0){
      var first = recipe.steps[0];
      bmStepCount.textContent = t("brewModeReadyStep", { total: total });
      bmCurrent.textContent = first.name;
      bmInstruction.textContent = timer.started
        ? t("brewModePourSoon", { s: Math.max(0, Math.ceil(first.at - elapsed)) })
        : t("timerReady");
      setPaceTarget(0, cumulativeAt(0), null, 0, t("brewModeScaleFirst"));
      nextStep = first; nextAt = first.at; nextIsPour = true;
    } else if (idx < total - 1 || !timer.started){
      var step = recipe.steps[idx];
      bmStepCount.textContent = t("brewModePourOf", { n: idx + 1, total: total });
      bmCurrent.textContent = step.name;
      bmInstruction.textContent = t("brewModePourNow", { amt: step.amount }) +
        (step.hint ? " — " + step.hint : "");
      setPaceTarget(idx > 0 ? cumulativeAt(idx - 1) : 0,
        cumulativeAt(idx), step.at,
        paceDuration(step.amount,
          recipe.steps[idx + 1] ? recipe.steps[idx + 1].at : recipe.finish,
          step.at),
        t("brewModeScaleReach"));
      nextStep = recipe.steps[idx + 1] || null;
      nextAt = nextStep ? nextStep.at : recipe.finish;
      nextIsPour = !!nextStep;
    } else {
      bmStepCount.textContent = t("brewModeDrawdownStep");
      bmCurrent.textContent = t("finishTitle");
      bmInstruction.textContent = t("brewModeDrawdown") +
        (recipe.ice > 0 ? " — " + t("finishIce") : "");
      setPaceTarget(cumulativeAt(total - 1), cumulativeAt(total - 1),
        recipe.steps[total - 1].at, 0, t("brewModeScaleFinal"));
      nextAt = recipe.finish;
    }

    if (!timer.done){
      var secondsLeft = nextAt == null ? 0
        : Math.max(0, Math.ceil(nextAt - elapsed));
      announceNext = nextTextOverride != null ? nextTextOverride
        : nextIsPour
        ? t("brewModeNextPour", { name: nextStep.name, amt: nextStep.amount,
                                  at: fmtTime(nextStep.at) })
        : recipe.finishFrom && recipe.finishFrom < recipe.finish
          ? t("brewModeNextFinishRange", { from: fmtTime(recipe.finishFrom),
                                           to: fmtTime(recipe.finish) })
          : t("brewModeNextFinish", { at: fmtTime(recipe.finish) });
      bmNextCount.hidden = !timer.started || hideNextCount;
      bmNextSeconds.textContent = secondsLeft;
      bmNext.classList.toggle("soon",
        timer.running && secondsLeft <= 5 && secondsLeft > 0 &&
        (nextIsPour || isBloomFlow()));
    }

    if (!timer.done){
      paintFlowCard(idx);
      paintPace(elapsed);
    }
    buildBrewMarkers();
    bmProgressFill.style.width =
      Math.min(100, Math.max(0, elapsed / recipe.finish * 100)) + "%";
    bmProgress.setAttribute("aria-valuemax", recipe.finish);
    bmProgress.setAttribute("aria-valuenow", Math.floor(Math.min(elapsed, recipe.finish)));
    bmProgress.setAttribute("aria-valuetext", fmtTime(elapsed) + " / " + finishLabel());
    paintBrewRing(elapsed);
    syncBrewRingMotion();
    Array.prototype.forEach.call(bmMarkers.children, function(marker){
      var kind = marker.dataset.kind;
      var index = Number(marker.dataset.index);
      var current = false, done = timer.done;
      if (!timer.done && timer.started){
        if (isBloomFlow()){
          current = kind === "step" ? index === idx
            : kind === "drawdown" && timer.phase === "drawdown";
          done = kind === "step" && index < idx;
        } else {
          current = kind === "finish" ? idx === total - 1
            : index === Math.max(idx, 0);
          done = kind !== "finish" && index < idx;
        }
      }
      marker.classList.toggle("current", current);
      marker.classList.toggle("done", done);
    });

    if (brewModeOpen && timer.started){
      var announceKey = timer.done ? "done"
        : isBloomFlow() ? "phase:" + timer.phase : String(idx);
      if (announceKey !== bmLastAnnounced){
        bmLastAnnounced = announceKey;
        bmLive.textContent = statusEl.textContent +
          (timer.done ? " " + t("ratingAsk") : " " + announceNext);
      }
    }
  }
  /* Hassan's rules. Taste drives the water temperature first:
     high temperature or a fine grind makes bitterness, low
     temperature or a coarse grind makes sourness, and the water
     stays within 90-93°C — so a sour brew first suggests hotter
     water (+2°, capped at 93°) and only at the ceiling a slightly
     finer grind; a bitter brew suggests cooler water (-2°,
     floored at 90°) and only at the floor a slightly coarser
     grind. The drain result drives the grind directly: water
     that drained fast means the grind was too coarse (go one
     step finer), a muddy layer with slow drawdown means it was
     too fine (go one step coarser) — the drain is direct
     evidence, so at the temperature limit it decides the grind
     direction. Best grind is always close to sugar grains, and
     with a grinder chosen the grind line carries that grinder's
     starting number, one step finer or coarser from it. A
     suggestion only — the recipe is never changed automatically. */
  var TEMP_MIN = 90, TEMP_MAX = 93;
  /* ONE suggestion only, so the user knows what helped: the drain
     result moves the grind first (fast = finer, muddy = coarser);
     only with a balanced drain does taste move the water inside
     90-93 (at the limit, the grind instead); strength is separate
     from extraction and only speaks when both are balanced. */
  function brewSuggestionText(taste, drain, temp, prep, strength){
    var current = isFinite(Number(temp)) && Number(temp) > 0
      ? Math.round(Number(temp)) : 92;
    var prefix = prep ? "prepTip" : "rating";
    var grinder = myGrinder();
    var grindSuffix = function(direction){
      return grinder
        ? " " + t(direction === "finer" ? "grinderFiner" : "grinderCoarser",
                  grinderVars(grinder))
        : "";
    };
    if (drain === "fast" || drain === "muddy"){
      var direction = drain === "fast" ? "finer" : "coarser";
      return t(prefix + (drain === "fast" ? "DrainFast" : "DrainMuddy"))
        + grindSuffix(direction);
    }
    if (taste === "sour"){
      if (current < TEMP_MAX)
        return t(prefix + "SourTemp", { from: current,
          to: Math.max(TEMP_MIN, Math.min(TEMP_MAX, current + 2)) });
      return t(prefix + "SourGrind") + grindSuffix("finer");
    }
    if (taste === "bitter"){
      if (current > TEMP_MIN)
        return t(prefix + "BitterTemp", { from: current,
          to: Math.max(TEMP_MIN, Math.min(TEMP_MAX, current - 2)) });
      return t(prefix + "BitterGrind") + grindSuffix("coarser");
    }
    if (strength === "light") return t(prefix + "StrengthLight");
    if (strength === "heavy") return t(prefix + "StrengthHeavy");
    return "";
  }
  function paintRating(){
    if (!bmRatingSummary) return;
    var bean = brewRating.beanId && typeof findBean === "function"
      ? findBean(brewRating.beanId) : null;
    var snapshot = brewRating.recipe ||
      (recipe && typeof currentRecipeSnapshot === "function"
        ? currentRecipeSnapshot() : null);
    if (snapshot){
      var iced = snapshot.mode === "iced" || snapshot.ice > 0;
      var cell = function(label, value, sub, cls){
        return '<div class="brew-mode-summary-cell' + (cls ? " " + cls : "") +
          '"><dt>' + escapeHtml(label) + "</dt><dd>" + value +
          (sub ? "<small>" + escapeHtml(sub) + "</small>" : "") +
          "</dd></div>";
      };
      var cells =
        cell(t("summaryAmount"),
             escapeHtml(t("summaryGrams", { g: snapshot.grams }))) +
        cell(t("summaryWater"),
             escapeHtml(t("summaryWaterMl", { total: snapshot.total })),
             iced ? t("summaryWaterSplit",
                      { hot: snapshot.hot, ice: snapshot.ice }) : "");
      var hasRange = snapshot.finishFrom &&
        snapshot.finishFrom < snapshot.finish;
      cells += cell(t("summaryType"),
                    escapeHtml(iced ? t("summaryIced") : t("summaryHot")),
                    "", (iced ? "is-iced" : "") +
                      (!hasRange && !snapshot.ratio ? " wide" : ""));
      if (hasRange)
        cells += cell(t("summaryFinishRange"),
          '<span dir="ltr">' + fmtTime(snapshot.finishFrom) +
          " – " + fmtTime(snapshot.finish) + "</span>");
      else if (snapshot.ratio)
        cells += cell(t("summaryRatio"),
          '<span dir="ltr">1:' + escapeHtml(snapshot.ratio) + "</span>");
      bmRatingSummary.innerHTML =
        '<div class="brew-mode-summary-head"><span>' +
          escapeHtml(bean ? t("summaryBean") : t("summaryRecipe")) +
          "</span><b>" +
          escapeHtml(bean ? bean.name
            : t(snapshot.source === "custom"
                ? "summaryCustomRecipe" : "summaryAutoRecipe")) +
          '</b></div><dl class="brew-mode-summary-grid">' + cells + "</dl>" +
        (timer.totalTime == null ? ""
          : '<div class="brew-mode-summary-total"><span>' +
            escapeHtml(t("summaryTotal")) + "</span><b>" +
            fmtTime(timer.totalTime) + "</b></div>");
      bmRatingSummary.hidden = false;
    } else {
      bmRatingSummary.innerHTML = "";
      bmRatingSummary.hidden = true;
    }
    document.querySelectorAll("[data-rating-taste]").forEach(function(btn){
      btn.setAttribute("aria-pressed",
        btn.dataset.ratingTaste === brewRating.taste ? "true" : "false");
    });
    document.querySelectorAll("[data-rating-drain]").forEach(function(btn){
      btn.setAttribute("aria-pressed",
        btn.dataset.ratingDrain === brewRating.drain ? "true" : "false");
    });
    document.querySelectorAll("[data-rating-strength]").forEach(function(btn){
      btn.setAttribute("aria-pressed",
        btn.dataset.ratingStrength === brewRating.strength ? "true" : "false");
    });
    var suggestion = brewSuggestionText(brewRating.taste, brewRating.drain,
      snapshot ? snapshot.temp : null, false, brewRating.strength);
    bmSuggestion.textContent = suggestion
      || (brewRating.taste === "balanced" || brewRating.drain === "balanced"
        ? t("ratingBalancedTip") : "");
    bmRatingStatus.textContent = brewRating.savedBrewId && bean
      ? t("ratingSaved", { name: bean.name })
      : brewRating.savedBrewId ? t("ratingNoBean") : "";
  }
  function saveRating(taste){
    brewRating.taste = taste;
    saveRatingResult();
  }
  function saveDrain(drain){
    brewRating.drain = drain;
    saveRatingResult();
  }
  function saveStrength(strength){
    brewRating.strength = strength;
    saveRatingResult();
  }
  function saveRatingResult(){
    /* The brew is recorded in the history either way; with a bag it is
       also linked into that bag's own history. */
    var entry = typeof recordFinishedBrew === "function"
      ? recordFinishedBrew() : null;
    paintRating();
    saveBrewState();
    if (!entry || !lastHistorySaveOk)
      bmRatingStatus.textContent = t("ratingSaveError");
  }
  function openBrewMode(opener){
    if (!brewModeOpen){
      brewModeOpener = opener || document.activeElement;
      brewModeEl.hidden = false;
      brewModeOpen = true;
      document.body.classList.add("brew-mode-open");
      statusEl.removeAttribute("aria-live");
      bmLastAnnounced = null;
    }
    if (recipe) paintTimer();
    if (typeof saveBrewState === "function") saveBrewState();
    saveState();
    var focusTarget = timer.done ? $("bm-rating-title") : bmPauseBtn;
    try { focusTarget.focus({ preventScroll: true }); }
    catch(e){ focusTarget.focus(); }
  }
  function closeBrewMode(restoreFocus){
    if (!brewModeOpen) return;
    brewModeEl.hidden = true;
    brewModeOpen = false;
    syncBrewRingMotion();
    document.body.classList.remove("brew-mode-open");
    statusEl.setAttribute("aria-live", "polite");
    bmLastAnnounced = null;
    if (recipe) paintTimer();
    if (restoreFocus && brewModeOpener && document.contains(brewModeOpener)){
      try { brewModeOpener.focus({ preventScroll: true }); }
      catch(e){ brewModeOpener.focus(); }
    }
    brewModeOpener = null;
    if (typeof saveBrewState === "function") saveBrewState();
    saveState();
  }
  $("brew-mode-open").addEventListener("click", function(){ openBrewMode(this); });
  $("bm-minimize").addEventListener("click", function(){ closeBrewMode(true); });
  bmPauseBtn.addEventListener("click", function(){
    if (isFreshStart()) openPrep(this); else toggleTimer();
  });
  bmEndBtn.addEventListener("click", function(){
    closeBrewMode(false);
    resetTimer();
    resetBrewRating(false);
    startBtn.focus();
  });
  $("bm-again").addEventListener("click", function(){
    pendingAgainBeanId = brewRating.beanId;
    if (isFreshStart()) openPrep(this);
    else toggleTimer();
  });
  $("bm-close-rating").addEventListener("click", function(){ closeBrewMode(true); });
  document.querySelectorAll("[data-rating-taste]").forEach(function(btn){
    btn.addEventListener("click", function(){ saveRating(btn.dataset.ratingTaste); });
  });
  document.querySelectorAll("[data-rating-drain]").forEach(function(btn){
    btn.addEventListener("click", function(){ saveDrain(btn.dataset.ratingDrain); });
  });
  document.querySelectorAll("[data-rating-strength]").forEach(function(btn){
    btn.addEventListener("click", function(){ saveStrength(btn.dataset.ratingStrength); });
  });
  brewModeEl.addEventListener("keydown", function(event){
    if (event.key === "Escape"){
      event.preventDefault();
      closeBrewMode(true);
      return;
    }
    if (event.key !== "Tab") return;
    var focusable = Array.prototype.filter.call(
      brewModeEl.querySelectorAll("button:not([disabled])"),
      function(el){ return el.getClientRects().length > 0; });
    if (!focusable.length) return;
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first){
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last){
      event.preventDefault(); first.focus();
    }
  });

  function finishBrew(){
    /* automatic end: exactly the finish time (3:00 for the auto
       recipe), even if the tab woke up a little late */
    timer.elapsed = recipe.finish;
    timer.totalTime = timer.elapsed;
    timer.running = false;
    timer.done = true;
    timer.phase = null;
    clearTimeout(timer.raf);
    startBtn.textContent = t("restart");
    releaseWakeLock();
    playBeep("finish");
    flashBrew("finish");
    brewRating.recipe = currentRecipeSnapshot();
    /* Record the finished brew in the history right away, even if the
       taste rating is never tapped and no bag was chosen. */
    if (typeof recordFinishedBrew === "function") recordFinishedBrew();
    paintTimer();
    saveBrewState();
    /* Bring the quick taste rating up, even if brew mode was
       minimized — unless another dialog is in the way. */
    if (!document.querySelector("dialog[open]")) openBrewMode(startBtn);
  }
  function tick(){
    if (!timer.running) return;
    clearTimeout(timer.raf);
    timer.elapsed = (Date.now() - timer.startAt)/1000;
    var idx = stepIndexAt(timer.elapsed);
    var prev = timer.prevElapsed;
    /* Soft warning 5 seconds before each timed pour (0:45 and
       about 1:30 in the auto recipe), clearer tone at pour time
       below. Crossing-based, so pausing/resuming or returning to
       the tab never replays a cue out of turn. */
    var warnIdx = idx + 1;
    if (warnIdx < recipe.steps.length){
      var warnStep = recipe.steps[warnIdx];
      if (warnStep.at > 6 && !timer.warned[warnIdx] &&
          prev < warnStep.at - 5 &&
          timer.elapsed >= warnStep.at - 5 && timer.elapsed < warnStep.at){
        timer.warned[warnIdx] = true;
        playBeep("warn");
      }
    }
    /* Gentle cues at the automatic transitions that are not pours:
       drawdown begins (2:00) and the usual finish window opens
       (2:45). The finish itself (3:00) gets the finish tone. */
    if (isBloomFlow() && timer.elapsed < recipe.finish){
      if (prev < recipe.drawdownAt && timer.elapsed >= recipe.drawdownAt){
        playBeep("warn");
        flashBrew("step");
      } else if (recipe.finishFrom &&
                 prev < recipe.finishFrom &&
                 timer.elapsed >= recipe.finishFrom){
        playBeep("warn");
        flashBrew("step");
      }
    }
    if (timer.elapsed < recipe.finish && idx !== timer.lastStep && idx >= 0){
      if (timer.lastStep >= 0 || timer.elapsed > 1){
        playBeep("step");
        flashBrew("step");
      }
      timer.lastStep = idx;
    }
    timer.prevElapsed = timer.elapsed;
    if (timer.elapsed >= recipe.finish){
      finishBrew();
      return;
    }
    paintTimer();
    if (Math.floor(timer.elapsed) !== lastBrewSaveSecond){
      lastBrewSaveSecond = Math.floor(timer.elapsed);
      saveBrewState();
    }
    timer.raf = setTimeout(tick, 200);
  }

  function resetTimer(){
    clearTimeout(timer.raf);
    releaseWakeLock();
    timer.running = false; timer.started = false; timer.elapsed = 0; timer.lastStep = -1; timer.done = false;
    timer.warned = {}; timer.prevElapsed = 0;
    timer.phase = null; timer.totalTime = null;
    restoredBrew = false;
    lastBrewSaveSecond = -1;
    clearSavedBrew();
    startBtn.textContent = t("start");
    resetBtn.disabled = true;
    if (recipe) paintTimer();
  }

  function isFreshStart(){
    return !timer.running && (timer.done || (!timer.started && timer.elapsed === 0));
  }
  function toggleTimer(){
    if (timer.done){ resetTimer(); }
    if (timer.running){
      timer.elapsed = Math.min(recipe.finish,
        (Date.now() - timer.startAt) / 1000);
      timer.prevElapsed = timer.elapsed;
      timer.running = false;
      clearTimeout(timer.raf);
      releaseWakeLock();
      startBtn.textContent = t("resume");
      paintTimer();
      saveBrewState();
    } else {
      /* Play a real tone inside this tap so iOS unlocks audio for the
         step and finish beeps; on resume, unlock silently instead. */
      var fresh = timer.elapsed === 0;
      if (fresh){
        timer.warned = {};
        timer.totalTime = null;
        /* Bloom was poured before this tap: start the 45s count. */
        timer.phase = isBloomFlow() ? "bloom" : null;
        timer.lastStep = isBloomFlow() ? 0 : -1;
        timer.prevElapsed = 0;
        restoredBrew = false;
        resetBrewRating(true);
        brewRating.sessionId = beanId();
        if (pendingAgainBeanId) brewRating.beanId = pendingAgainBeanId;
        pendingAgainBeanId = null;
      } else {
        timer.prevElapsed = timer.elapsed;
      }
      unlockAudio();
      if (state.sound){
        if (fresh) playBeep("start");
        else unlockBeepElement();
      }
      timer.running = true;
      timer.started = true;
      timer.startAt = Date.now() - timer.elapsed*1000;
      startBtn.textContent = t("pause");
      resetBtn.disabled = false;
      requestWakeLock();
      paintTimer();
      saveBrewState();
      timer.raf = setTimeout(tick, 200);
      /* Starting a brew opens the full-screen brew mode; resuming a
         minimized brew stays where the user left it. */
      if (fresh) openBrewMode(startBtn);
    }
  }
  startBtn.addEventListener("click", function(){
    if (isFreshStart()) openPrep(this);
    else toggleTimer();
  });

  /* ---------- quick prep checklist ----------
     Before a fresh brew only: rinse the filter, ice in the server
     (iced only, with the amount), tare the scale. Every item is a
     big one-thumb toggle, and both start buttons work without
     ticking anything — the list never blocks the brew. */
  var prepEl = $("prep-checklist"), prepOpener = null;
  /* Set when the grinder is picked from inside this prep opening,
     so the row stays to show its starting number once; the next
     prep opening is back to the calm checklist only. */
  var prepGrinderJustChosen = false;
  /* Dismissed for one specific last rating; a newer rating of the
     same bag earns a fresh line next time. Session only. */
  var prepTipDismissedFor = null;
  function paintPrepTip(){
    var box = $("prep-tip");
    if (!box) return;
    var beanIdForTip = pendingAgainBeanId || state.activeBeanId;
    var bean = beanIdForTip && typeof findBean === "function"
      ? findBean(beanIdForTip) : null;
    var last = bean && bean.brews
      ? bean.brews.filter(function(brew){
          return !!brew.taste || !!brew.drain || !!brew.strength;
        })[0] : null;
    /* One calm line from the last result of this bag — taste
       drives the water temperature, the drain drives the grind
       (see brewSuggestionText). A suggestion only — the recipe
       is never changed for you. */
    if (!bean || !last){ box.hidden = true; return; }
    var text = brewSuggestionText(last.taste, last.drain,
      (last.recipe && last.recipe.temp)
        || (recipe && recipe.temp)
        || (bean.recipe && bean.recipe.temp), true, last.strength);
    if (!text){ box.hidden = true; return; }
    var key = bean.id + ":" + last.id + ":" + last.taste + ":" + last.drain + ":" + last.strength;
    if (prepTipDismissedFor === key){ box.hidden = true; return; }
    box.dataset.tipKey = key;
    $("prep-tip-text").textContent = text;
    box.hidden = false;
  }
  $("prep-grinder-later").addEventListener("click", function(){
    state.grinderPromptDone = true;
    saveState();
    paintPrep();
    $("prep-start").focus();
  });
  $("prep-tip-dismiss").addEventListener("click", function(){
    var box = $("prep-tip");
    prepTipDismissedFor = box.dataset.tipKey || null;
    box.hidden = true;
    $("prep-start").focus();
  });
  function paintPrep(){
    if (!recipe) return;
    var iceItem = $("prep-ice");
    iceItem.hidden = recipe.ice <= 0;
    $("prep-ice-label").textContent = t("prepIce", { ice: recipe.ice });
    var bloomBox = $("prep-bloom");
    if (bloomBox){
      bloomBox.hidden = !recipe.bloomFlow;
      $("prep-bloom-label").textContent = recipe.bloomFlow
        ? t("prepBloom", { amt: recipe.steps[0].amount }) : "";
    }
    $("prep-start").textContent = recipe.bloomFlow
      ? t("prepBloomStart") : t("prepStart");
    /* No skipping past the bloom: the start tap means it is poured. */
    $("prep-skip").hidden = !!recipe.bloomFlow;
    /* First brew with no grinder chosen yet: the picker appears
       here, once, skippable — it never blocks the brew. */
    var grinderBox = $("prep-grinder");
    if (grinderBox)
      grinderBox.hidden = !prepGrinderJustChosen
        && (!!state.grinder || !!state.grinderPromptDone);
    paintPrepTip();
  }
  function openPrep(opener, options){
    prepGrinderJustChosen = false;
    prepOpener = opener || document.activeElement;
    paintPrep();
    /* Ticks survive a refresh: the checklist no longer reopens by
       itself (a fresh open lands home), so seed from the saved
       ticks whenever it opens again. Closing it clears them. */
    var checked = uiState.prep && Array.isArray(uiState.prep.checked)
      ? uiState.prep.checked : [];
    prepEl.querySelectorAll(".prep-item").forEach(function(item, i){
      item.setAttribute("aria-pressed",
        checked.indexOf(i) >= 0 ? "true" : "false");
    });
    uiState.prep = { open:true, checked:checked.slice() };
    saveState();
    prepEl.hidden = false;
    document.body.classList.add("prep-open");
    try { $("prep-title").focus({ preventScroll: true }); }
    catch(e){ $("prep-title").focus(); }
  }
  function closePrep(restoreFocus){
    if (prepEl.hidden) return;
    uiState.prep = { open:false, checked:[] };
    saveState();
    prepEl.hidden = true;
    document.body.classList.remove("prep-open");
    if (restoreFocus && prepOpener && document.contains(prepOpener)){
      try { prepOpener.focus({ preventScroll: true }); }
      catch(e){ prepOpener.focus(); }
    }
    prepOpener = null;
  }
  function confirmPrep(){
    closePrep(false);
    toggleTimer();
  }
  prepEl.querySelectorAll(".prep-item").forEach(function(item, i){
    item.addEventListener("click", function(){
      var on = item.getAttribute("aria-pressed") !== "true";
      item.setAttribute("aria-pressed", on ? "true" : "false");
      var checked = uiState.prep && uiState.prep.checked
        ? uiState.prep.checked.slice() : [];
      var at = checked.indexOf(i);
      if (on && at < 0) checked.push(i);
      if (!on && at >= 0) checked.splice(at, 1);
      uiState.prep = { open:true, checked:checked };
      saveState();
    });
  });
  $("prep-start").addEventListener("click", confirmPrep);
  $("prep-skip").addEventListener("click", confirmPrep);
  $("prep-cancel").addEventListener("click", function(){
    pendingAgainBeanId = null;
    closePrep(true);
  });
  prepEl.addEventListener("click", function(event){
    if (event.target === prepEl){
      pendingAgainBeanId = null;
      closePrep(true);
    }
  });
  prepEl.addEventListener("keydown", function(event){
    if (event.key === "Escape"){
      event.preventDefault();
      pendingAgainBeanId = null;
      closePrep(true);
      return;
    }
    if (event.key !== "Tab") return;
    var focusable = Array.prototype.filter.call(
      prepEl.querySelectorAll("button:not([hidden])"),
      function(el){ return el.getClientRects().length > 0; });
    if (!focusable.length) return;
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first){
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last){
      event.preventDefault(); first.focus();
    }
  });
  resetBtn.addEventListener("click", function(){
    resetTimer();
    resetBrewRating(false);
  });

  $("start-brew").addEventListener("click", function(){
    showPage("brew");
    if (timer.running || timer.done) openBrewMode(this);
    else {
      var wasStarted = timer.started;
      startBtn.click();
      if (wasStarted) openBrewMode(this);
    }
  });

  $("copy-recipe").addEventListener("click", function(){
    var btn = this, cumulative = 0, lines = [t("copyTitle")];
    lines.push(t("copyCoffee", { g: recipe.grams }));
    lines.push(t("copyTotal", { total: recipe.total }));
    if (recipe.ice > 0){
      lines.push(t("copyHot", { hot: recipe.hot }));
      lines.push(t("copyIce", { ice: recipe.ice }));
    }
    if (recipe.custom && recipe.temp) lines.push(t("copyTemp", { temp: recipe.temp }));
    recipe.steps.forEach(function(step){
      cumulative += step.amount;
      if (recipe.bloomFlow && step.prePour){
        lines.push(t("copyBloom", { name: step.name,
                                    amt: step.amount, cum: cumulative }));
      } else if (recipe.bloomFlow && step.guide){
        lines.push(t("copyPourBeforeDry", { at: fmtTime(step.at),
          name: step.name, amt: step.amount, cum: cumulative }));
      } else {
        lines.push(t("copyStep", { at: fmtTime(step.at), name: step.name,
                                   amt: step.amount, cum: cumulative }));
      }
    });
    lines.push(recipe.bloomFlow && recipe.finishFrom
      ? t("copyFinishAuto", { from: fmtTime(recipe.finishFrom),
                                to: fmtTime(recipe.finish) })
      : recipe.finishFrom && recipe.finishFrom < recipe.finish
      ? t("copyFinishRange", { from: fmtTime(recipe.finishFrom),
                               to: fmtTime(recipe.finish) })
      : t("copyFinish", { at: fmtTime(recipe.finish) }));
    if (recipe.custom && recipe.notes) lines.push(t("customNote", { notes: recipe.notes }));
    var text = lines.join("\n");
    function feedback(key){
      var label = btn.querySelector("[data-btn-label]") || btn;
      label.textContent = t(key);
      clearTimeout(btn._copyFeedbackTimer);
      btn._copyFeedbackTimer = setTimeout(function(){
        label.textContent = t("copyRecipe");
      }, 2000);
    }
    function done(){ feedback("copied"); }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    } else fallback();
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var copied = false;
      try { copied = document.execCommand("copy"); } catch(e){}
      document.body.removeChild(ta);
      feedback(copied ? "copied" : "copyFailed");
    }
  });

  function paintGlass(){
    document.documentElement.dataset.glass = state.glass ? "on" : "off";
    document.documentElement.style.setProperty("--glass-amt", String(state.glassLevel / 100));
    document.querySelectorAll("[data-glass-toggle]").forEach(function(btn){
      btn.setAttribute("aria-pressed", state.glass ? "true" : "false");
      btn.textContent = state.glass ? t("glassOn") : t("glassOff");
    });
    document.querySelectorAll("[data-glass-level]").forEach(function(input){
      if (Number(input.value) !== state.glassLevel) input.value = state.glassLevel;
      input.disabled = !state.glass;
      input.setAttribute("aria-valuetext", state.glassLevel + "%");
      var row = input.closest(".glass-level-row");
      if (row) row.classList.toggle("is-off", !state.glass);
    });
    document.querySelectorAll("[data-glass-level-value]").forEach(function(out){
      out.textContent = state.glassLevel + "%";
    });
  }
  document.querySelectorAll("[data-glass-toggle]").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.glass = !state.glass;
      paintGlass();
      saveState();
    });
  });
  document.querySelectorAll("[data-glass-level]").forEach(function(input){
    input.addEventListener("input", function(){
      state.glassLevel = Math.max(0, Math.min(100, Math.round(Number(input.value) || 0)));
      paintGlass();
      saveState();
    });
  });
  paintGlass();

  var soundBtn = $("sound-toggle");
  function paintSound(){
    soundBtn.setAttribute("aria-pressed", state.sound ? "true" : "false");
    (soundBtn.querySelector("[data-sound-label]") || soundBtn).textContent = state.sound ? t("soundOn") : t("soundOff");
    document.querySelectorAll("[data-sound-toggle]").forEach(function(btn){
      btn.setAttribute("aria-pressed", state.sound ? "true" : "false");
      btn.textContent = state.sound ? t("soundOnShort") : t("soundOffShort");
    });
  }
  soundBtn.addEventListener("click", function(){
    state.sound = !state.sound;
    paintSound();
    saveState();
    /* Turning sound on plays one beep right away: it confirms the sound
       works and unlocks audio inside this tap. */
    if (state.sound){ unlockAudio(); playBeep("step"); }
  });
  function paintPrePour(){
    document.querySelectorAll("[data-prepour-toggle]").forEach(function(btn){
      btn.setAttribute("aria-pressed", state.prePourAlert ? "true" : "false");
      btn.textContent = state.prePourAlert ? t("soundOnShort") : t("soundOffShort");
    });
  }
  document.querySelectorAll("[data-prepour-toggle]").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.prePourAlert = !state.prePourAlert;
      paintPrePour();
      saveState();
      /* Turning it on gives one gentle sample right away. */
      if (state.prePourAlert){ unlockAudio(); playBeep("warn"); }
    });
  });
  paintPrePour();

  /* ---------- bean library ----------
     Photos, details, linked recipes, and brew history live on this
     device (localStorage + IndexedDB) and in the user's backup file. They are
     never uploaded or synced. */
  var beans = [];
  var beansLoaded = false;
  var editingBeanId = null;
  var selectedBeanId = uiState.selectedBeanId || state.activeBeanId || null;
  var beanDetailOpen = !!uiState.beanDetailOpen;
  /* «صوّر كيس البن» stays hidden until «كيس جديد» / «أضف كيس» is pressed. */
  var beanCaptureOpen = !!uiState.beanCaptureOpen;
  var beanPhotoData = "";
  var beanDbPromise = null;
  var beansImportReplace = false;

  function beanId(){
    return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
  }
  function sanitizeBeanRecipe(raw){
    if (!raw || typeof raw !== "object" || !Array.isArray(raw.steps)) return null;
    var steps = raw.steps.filter(function(step){
      return step && typeof step === "object";
    }).map(function(step, i){
      return {
        name: typeof step.name === "string" && step.name ? step.name : t("pourN", { n: i + 1 }),
        amount: Math.round(clampNum(step.amount, 0, 3000, 0)),
        at: Math.round(clampNum(step.at, 0, 3600, i * 45))
      };
    });
    if (!steps.length) return null;
    var lastAt = steps.reduce(function(max, step){ return Math.max(max, step.at); }, 0);
    return {
      name: typeof raw.name === "string" ? raw.name : "",
      source: raw.source === "auto" ? "auto" : "custom",
      lang: raw.lang === "en" ? "en" : "ar",
      grams: clampNum(raw.grams, 1, 200, 20),
      total: Math.round(clampNum(raw.total, 0, 6000, 0)),
      hot: Math.round(clampNum(raw.hot, 0, 3000, 0)),
      ice: Math.round(clampNum(raw.ice, 0, 3000, 0)),
      ratio: isFinite(Number(raw.ratio)) ? Number(raw.ratio) : null,
      mode: raw.mode === "iced" ? "iced" : "hot",
      temp: raw.temp == null ? null : Math.round(clampNum(raw.temp, 70, 100, 93)),
      grind: typeof raw.grind === "string" ? raw.grind : "",
      finish: Math.max(Math.round(clampNum(raw.finish, 30, 3600, lastAt + 45)), lastAt + 15),
      finishFrom: raw.finishFrom == null ? null : Math.round(clampNum(raw.finishFrom, 0, 3600, 0)),
      steps: steps,
      savedAt: Number(raw.savedAt) || Date.now()
    };
  }
  function sanitizeBean(raw){
    if (!raw || typeof raw !== "object" || typeof raw.name !== "string" || !raw.name.trim()) return null;
    var brews = Array.isArray(raw.brews) ? raw.brews.filter(function(brew){
      return brew && typeof brew === "object";
    }).map(function(brew){
      return {
        id: typeof brew.id === "string" ? brew.id : beanId(),
        date: Number(brew.date) || Date.now(),
        taste: ["sour", "balanced", "bitter"].indexOf(brew.taste) >= 0 ? brew.taste : null,
        drain: ["fast", "balanced", "muddy"].indexOf(brew.drain) >= 0 ? brew.drain : null,
        strength: ["light", "balanced", "heavy"].indexOf(brew.strength) >= 0 ? brew.strength : null,
        title: typeof brew.title === "string" ? brew.title : "",
        favorite: brew.favorite === true,
        note: typeof brew.note === "string" ? brew.note : "",
        totalTime: isFinite(Number(brew.totalTime)) && Number(brew.totalTime) > 0
          ? Number(brew.totalTime) : null,
        recipe: sanitizeBeanRecipe(brew.recipe)
      };
    }).sort(function(a,b){ return b.date - a.date; }) : [];
    return {
      id: typeof raw.id === "string" && raw.id ? raw.id : beanId(),
      name: raw.name.trim(),
      roastery: typeof raw.roastery === "string" ? raw.roastery : "",
      origin: typeof raw.origin === "string" ? raw.origin : "",
      roastDate: typeof raw.roastDate === "string" ? raw.roastDate : "",
      openedDate: typeof raw.openedDate === "string" ? raw.openedDate : "",
      flavorNotes: typeof raw.flavorNotes === "string" ? raw.flavorNotes : "",
      process: typeof raw.process === "string" ? raw.process : "",
      weight: typeof raw.weight === "string" ? raw.weight : "",
      /* manual correction to the automatic remaining-grams count
         (coffee used outside the app); 0 = purely automatic */
      remainingAdjust: isFinite(Number(raw.remainingAdjust))
        ? Math.max(-5000, Math.min(5000, Math.round(Number(raw.remainingAdjust)))) : 0,
      cupProfile: raw.cupProfile ? sanitizeCup(raw.cupProfile) : null,
      notes: typeof raw.notes === "string" ? raw.notes : "",
      photo: typeof raw.photo === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(raw.photo) ? raw.photo : "",
      recipe: sanitizeBeanRecipe(raw.recipe),
      brews: brews,
      createdAt: Number(raw.createdAt) || Date.now(),
      updatedAt: Number(raw.updatedAt) || Date.now(),
      lastBrewedAt: brews.length ? brews[0].date : (Number(raw.lastBrewedAt) || null)
    };
  }
  function openBeanDb(){
    if (beanDbPromise) return beanDbPromise;
    beanDbPromise = new Promise(function(resolve, reject){
      if (!window.indexedDB) { reject(new Error("IndexedDB unavailable")); return; }
      var request = indexedDB.open("rashfa-bean-library", 1);
      request.onupgradeneeded = function(){
        var db = request.result;
        if (!db.objectStoreNames.contains("beans"))
          db.createObjectStore("beans", { keyPath: "id" });
      };
      request.onsuccess = function(){ resolve(request.result); };
      request.onerror = function(){ reject(request.error); };
      request.onblocked = function(){ reject(new Error("IndexedDB blocked")); };
    });
    return beanDbPromise;
  }
  function readBeansFromMemory(){
    try {
      var parsed = JSON.parse(memoryStore.getItem("rashfa-beans-v1") || "[]");
      return Array.isArray(parsed) ? parsed.map(sanitizeBean).filter(Boolean) : [];
    } catch(e){ return []; }
  }
  /* Bags may exist in more than one store on this device: IndexedDB,
     the localStorage copy, or a key from an older version. Merge them
     all
     (union of brew history per bag) instead of letting one copy shadow
     the others. */
  function mergeBeanLists(primary, secondary){
    var byId = {}, order = [];
    function add(bean){
      var existing = byId[bean.id];
      if (!existing){ byId[bean.id] = bean; order.push(bean.id); return; }
      var newer = (bean.updatedAt || 0) >= (existing.updatedAt || 0)
        ? bean : existing;
      var older = newer === bean ? existing : bean;
      var brewsById = {};
      older.brews.forEach(function(brew){ brewsById[brew.id] = brew; });
      newer.brews.forEach(function(brew){
        var cur = brewsById[brew.id];
        if (!cur){ brewsById[brew.id] = brew; return; }
        if (!brew.taste && cur.taste) brew.taste = cur.taste;
        if (!brew.drain && cur.drain) brew.drain = cur.drain;
        if (!brew.strength && cur.strength) brew.strength = cur.strength;
        if (!brew.title && cur.title) brew.title = cur.title;
        if (!brew.note && cur.note) brew.note = cur.note;
        if (!brew.recipe && cur.recipe) brew.recipe = cur.recipe;
        if (!brew.totalTime && cur.totalTime) brew.totalTime = cur.totalTime;
        brewsById[brew.id] = brew;
      });
      newer.brews = Object.keys(brewsById).map(function(k){
        return brewsById[k];
      }).sort(function(a,b){ return b.date - a.date; });
      if (!newer.photo && older.photo) newer.photo = older.photo;
      if (!newer.recipe && older.recipe) newer.recipe = older.recipe;
      if (!newer.cupProfile && older.cupProfile)
        newer.cupProfile = older.cupProfile;
      newer.lastBrewedAt = newer.brews.length ? newer.brews[0].date
        : (newer.lastBrewedAt || older.lastBrewedAt || null);
      byId[bean.id] = newer;
    }
    (secondary || []).forEach(add);
    (primary || []).forEach(add);
    return order.map(function(id){ return byId[id]; });
  }
  function loadBeans(){
    var replace = beansImportReplace;
    beansImportReplace = false;
    var local = mergeBeanLists(readBeansFromMemory(), legacyStoredData().beans);
    if (replace){
      /* Importing a backup replaces the bags on this device: do not
         merge the old IndexedDB rows back in; persistBeans below
         overwrites them with the imported list. */
      beans = local;
      return persistBeans().catch(function(){}).then(function(){
        beansLoaded = true;
        renderBeans();
        syncBrewHistory();
        return beans;
      });
    }
    return openBeanDb().then(function(db){
      return new Promise(function(resolve, reject){
        var tx = db.transaction("beans", "readonly");
        var request = tx.objectStore("beans").getAll();
        request.onsuccess = function(){ resolve(request.result || []); };
        request.onerror = function(){ reject(request.error); };
      });
    }).then(function(rows){
      beans = mergeBeanLists(rows.map(sanitizeBean).filter(Boolean), local);
      return persistBeans().catch(function(){});
    }).catch(function(){
      beans = local;
    }).then(function(){
      beansLoaded = true;
      renderBeans();
      syncBrewHistory();
      return beans;
    });
  }
  function persistBeans(){
    /* Synchronous localStorage copy first (best effort: photos may
       exceed its quota), then IndexedDB as the roomy primary store.
       Succeeds if either store accepted the bags. */
    var localOk = false;
    try {
      memoryStore.setItem("rashfa-beans-v1", JSON.stringify(beans));
      localOk = true;
    } catch(e){}
    return openBeanDb().then(function(db){
      return new Promise(function(resolve, reject){
        var tx = db.transaction("beans", "readwrite");
        var store = tx.objectStore("beans");
        store.clear();
        beans.forEach(function(bean){ store.put(bean); });
        tx.oncomplete = function(){ resolve(); };
        tx.onerror = function(){ reject(tx.error); };
        tx.onabort = function(){ reject(tx.error); };
      });
    }).catch(function(err){
      if (!localOk) throw err;
    });
  }
  /* ---------- brew history ----------
     Every finished brew is recorded here (rashfa-brews-v1), linked to
     its coffee bag when one was chosen, and shown on the My Recipes
     page. Entries that only exist inside a bag, under an older key,
     or in a finished-but-unrated brew are recovered into this list. */
  var BREWS_KEY = "rashfa-brews-v1";
  var brewHistory = [];
  var lastHistorySaveOk = true;
  function sanitizeBrewEntry(raw){
    if (!raw || typeof raw !== "object") return null;
    var date = Number(raw.date) || Number(raw.savedAt) || 0;
    if (!date) return null;
    return {
      id: typeof raw.id === "string" && raw.id ? raw.id
        : "brew-" + Math.round(date),
      date: date,
      beanId: typeof raw.beanId === "string" ? raw.beanId : null,
      beanName: typeof raw.beanName === "string" ? raw.beanName : "",
      taste: ["sour","balanced","bitter"].indexOf(raw.taste) >= 0
        ? raw.taste : null,
      drain: ["fast","balanced","muddy"].indexOf(raw.drain) >= 0
        ? raw.drain : null,
      strength: ["light","balanced","heavy"].indexOf(raw.strength) >= 0
        ? raw.strength : null,
      title: typeof raw.title === "string" ? raw.title : "",
      favorite: raw.favorite === true,
      note: typeof raw.note === "string" ? raw.note : "",
      totalTime: isFinite(Number(raw.totalTime)) && Number(raw.totalTime) > 0
        ? Number(raw.totalTime) : null,
      recipe: sanitizeBeanRecipe(raw.recipe)
    };
  }
  function loadBrewHistory(){
    try {
      var parsed = JSON.parse(memoryStore.getItem(BREWS_KEY) || "[]");
      brewHistory = Array.isArray(parsed)
        ? parsed.map(sanitizeBrewEntry).filter(Boolean) : [];
    } catch(e){ brewHistory = []; }
    return brewHistory;
  }
  function persistBrewHistory(){
    try {
      memoryStore.setItem(BREWS_KEY, JSON.stringify(brewHistory));
      lastHistorySaveOk = true;
    } catch(e){ lastHistorySaveOk = false; }
    return lastHistorySaveOk;
  }
  /* An imported backup from an older version may hold bags or brews
     under different rashfa* keys. Read them all, delete none. */
  function legacyStoredData(){
    var beansFound = [], brewsFound = [];
    var known = { "rashfa-v1":1, "rashfa-beans-v1":1, "rashfa-brew-v1":1,
                  "rashfa-brews-v1":1, "rashfa-install-dismissed":1,
                  "rashfa-low-alert-dismissed":1,
                  "rashfa-draft-photo":1 };
    function collect(node, depth){
      if (!node || depth > 3) return;
      if (Array.isArray(node)){
        node.forEach(function(item){ collect(item, depth + 1); });
        return;
      }
      if (typeof node !== "object") return;
      if (Array.isArray(node.brews) && typeof node.name === "string"){
        var bean = sanitizeBean(node);
        if (bean) beansFound.push(bean);
        return;
      }
      if ((node.date || node.savedAt) && (node.taste || node.recipe)){
        var entry = sanitizeBrewEntry(node);
        if (entry) brewsFound.push(entry);
        return;
      }
      ["beans","brews","history","brewHistory","entries"].forEach(function(k){
        if (Array.isArray(node[k])) collect(node[k], depth + 1);
      });
    }
    try {
      for (var i = 0; i < memoryStore.length; i++){
        var key = memoryStore.key(i);
        if (!key || known[key]
            || key.toLowerCase().indexOf("rashfa") < 0) continue;
        var parsed = null;
        try { parsed = JSON.parse(memoryStore.getItem(key) || "null"); }
        catch(e){ continue; }
        collect(parsed, 0);
      }
    } catch(e){}
    return { beans: beansFound, brews: brewsFound };
  }
  function mergeBrewEntries(lists){
    var byId = {};
    lists.forEach(function(list){
      (list || []).forEach(function(entry){
        if (!entry) return;
        var cur = byId[entry.id];
        if (!cur){ byId[entry.id] = entry; return; }
        if (!cur.taste && entry.taste) cur.taste = entry.taste;
        if (!cur.drain && entry.drain) cur.drain = entry.drain;
        if (!cur.strength && entry.strength) cur.strength = entry.strength;
        if (!cur.title && entry.title) cur.title = entry.title;
        if (entry.favorite) cur.favorite = true;
        if (!cur.note && entry.note) cur.note = entry.note;
        if (!cur.recipe && entry.recipe) cur.recipe = entry.recipe;
        if (!cur.beanId && entry.beanId) cur.beanId = entry.beanId;
        if (!cur.beanName && entry.beanName) cur.beanName = entry.beanName;
        if (!cur.totalTime && entry.totalTime)
          cur.totalTime = entry.totalTime;
      });
    });
    return Object.keys(byId).map(function(k){ return byId[k]; })
      .sort(function(a,b){ return b.date - a.date; });
  }
  function syncEntryToBean(entry, bean, skipPersist){
    var existing = bean.brews.filter(function(b){
      return b.id === entry.id;
    })[0];
    var changed = false;
    if (existing){
      /* The history entry is authoritative (edits, favorite toggles);
         gaps were already filled from the bag copy during the merge,
         so overwriting here cannot lose older data. */
      var fields = {
        date: entry.date,
        taste: entry.taste || null,
        drain: entry.drain || null,
        strength: entry.strength || null,
        title: entry.title || "",
        favorite: entry.favorite === true,
        note: entry.note || "",
        totalTime: entry.totalTime || null,
        recipe: entry.recipe || existing.recipe || null
      };
      Object.keys(fields).forEach(function(k){
        if (existing[k] !== fields[k]){ existing[k] = fields[k]; changed = true; }
      });
    } else {
      bean.brews.unshift({ id: entry.id, date: entry.date,
        taste: entry.taste || null, drain: entry.drain || null,
        strength: entry.strength || null,
        title: entry.title || "",
        favorite: entry.favorite === true, note: entry.note || "",
        totalTime: entry.totalTime || null,
        recipe: entry.recipe || null });
      changed = true;
    }
    if (changed){
      bean.brews.sort(function(a,b){ return b.date - a.date; });
      bean.lastBrewedAt = bean.brews.length ? bean.brews[0].date : null;
      if (!skipPersist)
        persistBeans().then(function(){ renderBeans(); })
          .catch(function(){});
    }
    return changed;
  }
  function syncBrewHistory(){
    var fromBeans = [];
    beans.forEach(function(bean){
      bean.brews.forEach(function(brew){
        fromBeans.push({ id: brew.id, date: brew.date, beanId: bean.id,
          beanName: bean.name, taste: brew.taste || null,
          drain: brew.drain || null, strength: brew.strength || null,
          title: brew.title || "", favorite: brew.favorite === true,
          note: brew.note || "", totalTime: brew.totalTime || null,
          recipe: brew.recipe || null });
      });
    });
    /* A finished brew saved by the timer but never rated/recorded
       (older versions only kept it here for 12 hours). */
    var fromTimer = [];
    try {
      var saved = JSON.parse(memoryStore.getItem("rashfa-brew-v1") || "null");
      if (saved && saved.done && (saved.taste || saved.savedBrewId)){
        var recovered = sanitizeBrewEntry({
          id: saved.savedBrewId || saved.sessionId
            || ("brew-" + Math.round(Number(saved.startAt) || saved.savedAt)),
          date: Number(saved.savedAt) || Date.now(),
          beanId: saved.beanId || null,
          taste: saved.taste || null,
          drain: saved.drain || null,
          totalTime: saved.totalTime || null,
          recipe: null
        });
        if (recovered) fromTimer.push(recovered);
      }
    } catch(e){}
    brewHistory = mergeBrewEntries([brewHistory, fromBeans,
      legacyStoredData().brews, fromTimer]);
    var beansChanged = false;
    brewHistory.forEach(function(entry){
      if (!entry.beanId) return;
      var bean = findBean(entry.beanId);
      if (!bean) return;
      if (!entry.beanName) entry.beanName = bean.name;
      if (syncEntryToBean(entry, bean, true)) beansChanged = true;
    });
    persistBrewHistory();
    if (beansChanged && beansLoaded){
      persistBeans().then(function(){ renderBeans(); })
        .catch(function(){});
    }
    renderHistory();
  }
  function recordFinishedBrew(){
    if (typeof brewRating === "undefined" || !brewRating) return null;
    var id = brewRating.sessionId || brewRating.savedBrewId
      || ("brew-" + Date.now().toString(36));
    brewRating.sessionId = id;
    var bean = brewRating.beanId ? findBean(brewRating.beanId) : null;
    var snapshot = brewRating.recipe
      || (recipe ? currentRecipeSnapshot() : null);
    var existing = brewHistory.filter(function(e){
      return e.id === id;
    })[0];
    var entry = existing || {
      id: id, date: Date.now(),
      beanId: brewRating.beanId || null,
      beanName: bean ? bean.name : "",
      taste: brewRating.taste || null, drain: brewRating.drain || null,
      strength: brewRating.strength || null,
      title: "", favorite: false, note: "",
      totalTime: timer.totalTime || null, recipe: snapshot
    };
    if (existing){
      if (brewRating.taste) existing.taste = brewRating.taste;
      if (brewRating.drain) existing.drain = brewRating.drain;
      if (brewRating.strength) existing.strength = brewRating.strength;
      if (snapshot && !existing.recipe) existing.recipe = snapshot;
      if (timer.totalTime) existing.totalTime = timer.totalTime;
      if (bean){ existing.beanId = bean.id; existing.beanName = bean.name; }
    } else {
      brewHistory.unshift(entry);
      brewHistory.sort(function(a,b){ return b.date - a.date; });
    }
    brewRating.savedBrewId = id;
    persistBrewHistory();
    if (bean) syncEntryToBean(entry, bean, false);
    renderHistory();
    return entry;
  }
  /* One finished brew as a tidy card: title + taste badge, clear date,
     a labelled info grid (coffee, water, type, finish, total time) and
     the pours as a small table (pour, time, amount, scale target) so
     numbers never wrap or flip inside a long RTL line. Shared by the
     brew-history list and each bean bag's own history. */
  function brewEntryHtml(entry, opts){
    opts = opts || {};
    var recipeData = entry.recipe || null;
    var iced = !!(recipeData
      && (recipeData.mode === "iced" || recipeData.ice > 0));
    var badge = '<span class="history-taste is-'
      + (entry.taste || "none") + '">'
      + escapeHtml(tasteLabel(entry.taste)) + "</span>"
      + (entry.drain
        ? '<span class="history-taste is-drain-' + entry.drain + '">'
          + escapeHtml(drainLabel(entry.drain)) + "</span>"
        : "")
      + (entry.strength === "light" || entry.strength === "heavy"
        ? '<span class="history-taste is-strength-' + entry.strength + '">'
          + escapeHtml(t(entry.strength === "light"
              ? "strengthLabelLight" : "strengthLabelHeavy")) + "</span>"
        : "");
    var dateText = escapeHtml(formatBeanDate(entry.date, true));
    var titleBlock = opts.title
      ? '<div class="history-entry-title">'
        + (opts.label ? "<small>" + escapeHtml(opts.label) + "</small>" : "")
        + "<b>" + escapeHtml(opts.title) + "</b></div>"
      : '<div class="history-entry-title">'
        + (entry.title ? "<b>" + escapeHtml(entry.title) + "</b>"
            + '<small>' + dateText + "</small>"
          : '<b class="is-date">' + dateText + "</b>")
        + "</div>";
    var dateHtml = opts.title
      ? '<p class="history-date">'
        + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
        + "<span>" + dateText + "</span></p>"
      : "";
    var grid = "";
    if (recipeData){
      var cell = function(label, value, sub, cls){
        return '<div class="history-cell' + (cls ? " " + cls : "")
          + '"><dt>' + escapeHtml(label) + "</dt><dd>" + value
          + (sub ? "<small>" + escapeHtml(sub) + "</small>" : "")
          + "</dd></div>";
      };
      var hasRange = recipeData.finishFrom
        && recipeData.finishFrom < recipeData.finish;
      grid = '<dl class="history-grid">'
        + cell(t("summaryAmount"),
            escapeHtml(t("summaryGrams", { g: recipeData.grams })))
        + cell(t("summaryWater"),
            escapeHtml(t("summaryWaterMl", { total: recipeData.total })),
            iced ? t("summaryWaterSplit",
                     { hot: recipeData.hot, ice: recipeData.ice }) : "")
        + cell(t("summaryType"),
            escapeHtml(iced ? t("summaryIced") : t("summaryHot")),
            "", iced ? "is-iced" : "")
        + cell(hasRange ? t("summaryFinishRange") : t("summaryFinish"),
            '<span dir="ltr">' + escapeHtml(beanRecipeFinish(recipeData))
            + "</span>")
        + "</dl>";
    }
    var total = entry.totalTime
      ? '<div class="history-total"><span>'
        + escapeHtml(t("summaryTotal")) + "</span><b>"
        + fmtTime(entry.totalTime) + "</b></div>"
      : "";
    var pours = "";
    if (recipeData && recipeData.steps && recipeData.steps.length){
      var scale = 0;
      var rows = recipeData.steps.map(function(step, index){
        scale += Number(step.amount) || 0;
        var name = translateDefaultName(step.name || "",
          recipeData.lang || lang, lang)
          || (t("historyPourCol") + " " + (index + 1));
        return "<tr><td>" + escapeHtml(name) + "</td>"
          + '<td><span dir="ltr">' + fmtTime(step.at) + "</span></td>"
          + "<td><bdi>" + escapeHtml(step.amount) + " "
          + escapeHtml(t("ml")) + "</bdi></td>"
          + '<td class="history-scale"><bdi>' + escapeHtml(scale) + " "
          + escapeHtml(t("ml")) + "</bdi></td></tr>";
      }).join("");
      pours = '<h3 class="history-pours-title">'
        + escapeHtml(t("historyPours")) + "</h3>"
        + '<div class="history-pours-wrap"><table class="history-pours">'
        + "<thead><tr><th>" + escapeHtml(t("historyPourCol")) + "</th>"
        + "<th>" + escapeHtml(t("historyPourTime")) + "</th>"
        + "<th>" + escapeHtml(t("historyPourAmount")) + "</th>"
        + "<th>" + escapeHtml(t("historyPourScale")) + "</th></tr></thead>"
        + "<tbody>" + rows + "</tbody></table></div>";
    }
    var editIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';
    var starIcon = '<svg viewBox="0 0 24 24" fill="' + (entry.favorite ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>';
    var trashIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/></svg>';
    var xIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    var favLabel = t(entry.favorite
      ? "entryFavoriteRemoveAria" : "entryFavoriteAddAria");
    /* Icon-only buttons: no visible words, the name lives in
       aria-label (and title for desktop hover). */
    var actionBtn = function(cls, action, icon, label, extra){
      return '<button type="button" class="' + cls + '" data-entry-action="'
        + action + '" data-entry-id="' + escapeHtml(entry.id) + '"'
        + ' aria-label="' + escapeHtml(label) + '"'
        + ' title="' + escapeHtml(label) + '"'
        + (extra || "") + ">" + icon + "</button>";
    };
    /* Swipe feedback panels (visual only, never tapped, icon
       only): a full swipe right adds to Favorites, a full swipe
       left opens the delete confirmation. Edit is not a swipe
       action — it stays on the top-corner icon cluster. */
    var swipePanels =
      '<div class="swipe-actions is-left" aria-hidden="true">'
      + '<div class="swipe-action is-favorite'
      + (entry.favorite ? " is-on" : "") + '">' + starIcon
      + '</div></div><div class="swipe-actions is-right" aria-hidden="true">'
      + '<div class="swipe-action is-delete">' + trashIcon
      + "</div></div>";
    /* Top-corner cluster: star, pencil, then the circular X at
       the extreme corner (last in DOM = corner side in RTL
       and LTR alike). */
    var visibleActions =
      '<div class="entry-actions" role="group" aria-label="'
      + escapeHtml(t("entryActionsAria")) + '">'
      + actionBtn("entry-action is-favorite", "favorite", starIcon,
          favLabel, ' aria-pressed="' + (entry.favorite ? "true" : "false") + '"')
      + actionBtn("entry-action is-edit", "edit", editIcon,
          t("entryEditAria"))
      + actionBtn("entry-action is-delete", "delete", xIcon,
          t("entryDeleteAria"))
      + "</div>";
    /* Direct brew button: prepares this card's exact recipe (and its
       coffee bag, when it has one) and opens the brew screen ready —
       the timer itself only starts from the bloom/prep step there.
       Cards with no saved recipe have nothing to follow, so no button. */
    var brewIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/></svg>';
    var brewBtn = recipeData
      ? '<button type="button" class="btn primary entry-brew-btn"'
        + ' data-entry-action="brew" data-entry-id="'
        + escapeHtml(entry.id) + '" aria-label="'
        + escapeHtml(t("entryBrewAria", {
            title: opts.title || entryDisplayTitle(entry) })) + '">'
        + brewIcon + "<span>" + escapeHtml(t("entryBrew"))
        + "</span></button>"
      : "";
    return '<li class="history-entry swipe-item" data-entry-id="'
      + escapeHtml(entry.id) + '">' + swipePanels
      + '<div class="swipe-content">'
      + '<div class="history-entry-head">' + titleBlock + visibleActions
      + '</div><div class="history-entry-meta">' + dateHtml + badge + "</div>"
      + grid + total + pours
      + (entry.note ? '<p class="history-note">'
          + escapeHtml(entry.note) + "</p>" : "")
      + brewBtn
      + (opts.bean ? '<button type="button" class="history-open" '
          + 'data-history-bean="' + escapeHtml(opts.bean.id) + '">'
          + escapeHtml(t("historyOpenBean")) + "</button>" : "")
      + "</div></li>";
  }
  function entryCardHtml(entry){
    var bean = entry.beanId ? findBean(entry.beanId) : null;
    var beanName = entry.beanName || (bean ? bean.name : "");
    var title = entry.title || beanName
      || (entry.recipe && entry.recipe.name)
      || (entry.recipe
        ? t(entry.recipe.source === "custom"
            ? "summaryCustomRecipe" : "summaryAutoRecipe")
        : t("historyNoBean"));
    return brewEntryHtml(entry, {
      title: title,
      label: entry.title ? t("summaryRecipe")
        : beanName ? t("summaryBean")
        : entry.recipe ? t("summaryRecipe") : "",
      bean: bean
    });
  }
  function renderHistory(){
    var box = $("history-list");
    if (!box) return;
    var visible = brewHistory.filter(function(entry){
      return !(typeof isPendingDelete === "function"
        && isPendingDelete(entry.id));
    });
    var favorites = visible.filter(function(entry){ return entry.favorite; });
    /* the drawer's «المفضلة» item always carries the live counter */
    var drawerCount = $("drawer-favorites-count");
    if (drawerCount) drawerCount.textContent = String(favorites.length);
    var drawerFavLink = $("drawer-favorites-link");
    if (drawerFavLink)
      drawerFavLink.setAttribute("aria-label",
        t("favoritesDrawerAria", { n: favorites.length }));
    var favBox = $("favorites-list");
    if (favBox){
      var favCount = $("favorites-count");
      if (favCount) favCount.textContent = favorites.length
        ? t("favoritesCount", { n: favorites.length }) : "";
      favBox.innerHTML = favorites.length
        ? '<ul class="bean-history-list history-list favorites-list">'
          + favorites.map(entryCardHtml).join("") + "</ul>"
        : '<p class="history-empty">' + escapeHtml(t("favoritesEmpty")) + "</p>";
    }
    var count = $("history-count");
    if (count) count.textContent = visible.length
      ? t("historyCount", { n: visible.length }) : "";
    if (!visible.length){
      box.innerHTML = '<p class="history-empty">'
        + escapeHtml(t("historyEmpty")) + "</p>";
      return;
    }
    box.innerHTML = '<ul class="bean-history-list history-list">'
      + visible.map(entryCardHtml).join("") + "</ul>";
  }
  /* ---------- entry actions: swipe, edit, favorite, delete ----------
     A full swipe right adds the entry to Favorites at once; a
     full swipe left opens the delete confirmation at once — same
     physical directions in RTL and LTR, no second tap. Edit is
     only on the top-corner icon cluster of each entry, which also
     keeps Favorite/Delete for anyone who does not swipe and is
     the keyboard/AT path (the swipe panels are aria-hidden
     feedback only). Delete asks for confirmation first, then
     runs a 5-second countdown toast with Undo; the entry is only
     removed when it expires. */
  var pendingDeletes = {}; // entry id -> { entry, title, beanId, endsAt, timer, el }
  var editingEntryId = null;
  var deletingEntryId = null;
  var suppressEntryClickUntil = 0;

  function isPendingDelete(id){ return !!pendingDeletes[id]; }
  function findEntry(id){
    return brewHistory.filter(function(e){ return e.id === id; })[0] || null;
  }
  function entryDisplayTitle(entry){
    if (!entry) return "";
    if (entry.title) return entry.title;
    var bean = entry.beanId ? findBean(entry.beanId) : null;
    if (entry.beanName) return entry.beanName;
    if (bean) return bean.name;
    if (entry.recipe && entry.recipe.name) return entry.recipe.name;
    if (entry.recipe)
      return t(entry.recipe.source === "custom"
        ? "summaryCustomRecipe" : "summaryAutoRecipe");
    return t("historyNoBean");
  }
  function persistEntryChange(entry){
    persistBrewHistory();
    if (entry && entry.beanId){
      var bean = findBean(entry.beanId);
      if (bean && syncEntryToBean(entry, bean, true)){
        bean.updatedAt = Date.now();
        persistBeans().then(function(){ renderBeans(); })
          .catch(function(){});
      }
    }
    renderHistory();
    renderBeans();
  }

  /* ----- toasts ----- */
  function showToast(message){
    var stack = $("toast-stack");
    if (!stack) return null;
    var el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    var text = document.createElement("span");
    text.className = "toast-text";
    text.textContent = message;
    el.appendChild(text);
    stack.appendChild(el);
    setTimeout(function(){
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2800);
    return el;
  }

  /* ----- favorite ----- */
  function toggleEntryFavorite(entry){
    entry.favorite = !entry.favorite;
    persistEntryChange(entry);
    showToast(t(entry.favorite ? "entryAddedFavorite" : "entryRemovedFavorite",
      { title: entryDisplayTitle(entry) }));
  }
  /* Full swipe right only ever adds — swiping an entry that is
     already a favorite keeps it there (removing stays on the
     visible Favorite button). */
  function addEntryFavorite(entry){
    if (entry.favorite){
      showToast(t("entryAlreadyFavorite",
        { title: entryDisplayTitle(entry) }));
      return;
    }
    entry.favorite = true;
    persistEntryChange(entry);
    showToast(t("entryAddedFavorite",
      { title: entryDisplayTitle(entry) }));
  }

  /* ----- brew this recipe, straight from the card -----
     Prepares the card's exact coffee amount, water, hot/iced type,
     and pours — plus its coffee bag when it has one (no bag means
     the brew is captured without one, never under a stale bag) —
     then opens the full-screen brew ready at 0:00. The timer does
     not start here: for the auto recipe the ready screen shows the
     bloom pour first, and the count only begins from the usual
     prep/bloom step. A brew already in progress is never discarded
     silently; it opens instead, with a note to finish it first. */
  function brewEntryRecipe(entry){
    var data = entry && entry.recipe;
    if (!data || !data.steps || !data.steps.length) return;
    if (timer.started && !timer.done){
      showToast(t("entryBrewBusy"));
      openBrewMode(startBtn);
      return;
    }
    var bean = entry.beanId ? findBean(entry.beanId) : null;
    /* An untouched auto recipe goes back through the auto flow, so
       the bloom-first timing (pour, then start the 45s count) is
       exactly as it was. If the entry was edited so its pours or
       water no longer match the auto math, it is applied as a
       custom recipe instead, keeping every pour as shown. */
    var useAuto = false;
    if (data.source === "auto" && [14, 15, 16].indexOf(data.ratio) >= 0
        && data.grams >= 5 && data.grams <= 100){
      var prev = { grams: state.grams, mode: state.mode,
                   ratio: state.ratio };
      state.grams = Math.round(data.grams * 10) / 10;
      state.mode = data.mode === "iced" ? "iced" : "hot";
      state.ratio = data.ratio;
      var auto = computeAuto();
      useAuto = auto.total === data.total && auto.hot === data.hot
        && auto.ice === data.ice && auto.finish === data.finish
        && auto.steps.length === data.steps.length
        && auto.steps.every(function(step, i){
             var saved = data.steps[i];
             return step.amount === saved.amount && step.at === saved.at
               && step.name === translateDefaultName(saved.name,
                    data.lang || lang, lang);
           });
      if (!useAuto){
        state.grams = prev.grams;
        state.mode = prev.mode;
        state.ratio = prev.ratio;
      }
    }
    if (useAuto){
      setSource(false);
    } else {
      state.grams = Math.max(5, Math.min(100,
        Math.round(data.grams * 10) / 10));
      state.mode = data.ice > 0 ? "iced" : "hot";
      if ([14, 15, 16].indexOf(data.ratio) >= 0) state.ratio = data.ratio;
      state.custom = {
        name: entry.title || data.name || (bean ? bean.name : ""),
        grams: data.grams,
        hot: data.hot,
        ice: data.ice,
        temp: data.temp,
        grind: translateDefaultName(data.grind, data.lang || lang, lang),
        finish: data.finish,
        notes: entry.note || "",
        steps: data.steps.map(function(step){
          return {
            name: translateDefaultName(step.name, data.lang || lang, lang),
            amount: step.amount,
            at: step.at
          };
        })
      };
      fillCustomForm();
      setSource(true);
    }
    gramsInput.value = state.grams;
    gramsRange.value = Math.max(10, Math.min(50, state.grams));
    paintMode();
    paintRatio();
    state.cup.mode = state.mode;
    state.activeBeanId = bean ? bean.id : null;
    selectedBeanId = bean ? bean.id : null;
    pendingAgainBeanId = null;
    resetBrewRating(false);
    updateBrewContext();
    saveState();
    showPage("brew", { keepSource: true });
    openBrewMode(startBtn);
  }
  /* A bag's own history card carries the same entry id; if the
     history list has not merged it yet, build the entry from the
     bag so its brew button still works. */
  function findBeanBrewEntry(id){
    var found = null;
    (typeof beans !== "undefined" ? beans : []).forEach(function(bean){
      if (found) return;
      (bean.brews || []).forEach(function(brew){
        if (!found && brew.id === id)
          found = { id: brew.id, beanId: bean.id, beanName: bean.name,
                    title: brew.title || "", note: brew.note || "",
                    recipe: brew.recipe || null };
      });
    });
    return found;
  }

  /* ----- delete: confirm dialog, then 5s undo countdown ----- */
  function openDeleteConfirm(entry){
    deletingEntryId = entry.id;
    $("entry-delete-text").textContent =
      t("entryDeleteConfirm", { title: entryDisplayTitle(entry) });
    var dialog = $("entry-delete-dialog");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    setTimeout(function(){ $("entry-delete-cancel").focus(); }, 50);
  }
  function closeDeleteConfirm(){
    deletingEntryId = null;
    var dialog = $("entry-delete-dialog");
    if (dialog.open && typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }
  function startPendingDelete(entry){
    if (!entry || pendingDeletes[entry.id]) return;
    var title = entryDisplayTitle(entry);
    var stack = $("toast-stack");
    var el = document.createElement("div");
    el.className = "toast is-delete";
    el.setAttribute("role", "status");
    var sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = t("entryDeletePending", { title: title });
    var text = document.createElement("span");
    text.className = "toast-text";
    text.setAttribute("aria-hidden", "true");
    var undo = document.createElement("button");
    undo.type = "button";
    undo.className = "toast-undo";
    undo.textContent = t("entryUndo");
    var progress = document.createElement("span");
    progress.className = "toast-progress";
    progress.setAttribute("aria-hidden", "true");
    el.appendChild(sr);
    el.appendChild(text);
    el.appendChild(undo);
    el.appendChild(progress);
    if (stack) stack.appendChild(el);
    var pending = {
      entry: entry, title: title, beanId: entry.beanId || null,
      endsAt: Date.now() + 5000, el: el, timer: null, lastSecond: -1
    };
    pendingDeletes[entry.id] = pending;
    undo.addEventListener("click", function(){
      undoPendingDelete(entry.id);
    });
    function tick(){
      var remaining = pending.endsAt - Date.now();
      if (remaining <= 0){ finalizePendingDelete(entry.id); return; }
      var seconds = Math.ceil(remaining / 1000);
      if (seconds !== pending.lastSecond){
        pending.lastSecond = seconds;
        text.textContent = t("entryDeleteCountdown",
          { title: title, seconds: seconds });
        undo.textContent = t("entryUndo");
      }
      progress.style.transform =
        "scaleX(" + Math.max(0, remaining / 5000) + ")";
    }
    tick();
    pending.timer = setInterval(tick, 100);
    /* Hide it everywhere right away; the record is untouched until the
       countdown expires, so Undo (or a refresh) brings it back. */
    renderHistory();
    renderBeans();
    undo.focus();
  }
  function clearPendingToast(pending){
    if (pending.timer) clearInterval(pending.timer);
    if (pending.el && pending.el.parentNode)
      pending.el.parentNode.removeChild(pending.el);
  }
  function undoPendingDelete(id){
    var pending = pendingDeletes[id];
    if (!pending) return;
    clearPendingToast(pending);
    delete pendingDeletes[id];
    renderHistory();
    renderBeans();
    showToast(t("entryDeleteUndone", { title: pending.title }));
  }
  function finalizePendingDelete(id){
    var pending = pendingDeletes[id];
    if (!pending) return;
    clearPendingToast(pending);
    delete pendingDeletes[id];
    brewHistory = brewHistory.filter(function(e){ return e.id !== id; });
    var beansChanged = false;
    beans.forEach(function(bean){
      var before = bean.brews.length;
      bean.brews = bean.brews.filter(function(b){ return b.id !== id; });
      if (bean.brews.length !== before){
        beansChanged = true;
        bean.lastBrewedAt = bean.brews.length ? bean.brews[0].date : null;
        bean.updatedAt = Date.now();
      }
    });
    persistBrewHistory();
    renderHistory();
    renderBeans();
    if (beansChanged)
      persistBeans().then(function(){ renderBeans(); }).catch(function(){});
    showToast(t("entryDeleted", { title: pending.title }));
  }
  function cancelAllPendingDeletes(){
    Object.keys(pendingDeletes).forEach(function(id){
      clearPendingToast(pendingDeletes[id]);
      delete pendingDeletes[id];
    });
    var stack = $("toast-stack");
    if (stack) stack.innerHTML = "";
  }
  function cancelPendingDeletesForBean(beanId){
    Object.keys(pendingDeletes).forEach(function(id){
      if (pendingDeletes[id].beanId === beanId){
        clearPendingToast(pendingDeletes[id]);
        delete pendingDeletes[id];
      }
    });
  }
  $("entry-delete-yes").addEventListener("click", function(){
    var entry = deletingEntryId ? findEntry(deletingEntryId) : null;
    closeDeleteConfirm();
    if (entry) startPendingDelete(entry);
  });
  $("entry-delete-cancel").addEventListener("click", closeDeleteConfirm);
  $("entry-delete-close").addEventListener("click", closeDeleteConfirm);
  $("entry-delete-dialog").addEventListener("click", function(event){
    if (event.target === this) closeDeleteConfirm();
  });

  /* ----- edit dialog ----- */
  function entryPourRowHtml(step){
    return '<div class="pour-row" data-entry-pour>'
      + '<input class="mini-input" data-pour-name type="text" autocomplete="off"'
      + ' aria-label="' + escapeHtml(t("poursHeadName")) + '" value="'
      + escapeHtml(step.name || "") + '">'
      + '<input class="mini-input" data-pour-amount type="number" inputmode="numeric"'
      + ' min="0" max="3000" step="1" aria-label="'
      + escapeHtml(t("poursHeadAmount")) + '" value="'
      + escapeHtml(step.amount) + '">'
      + '<input class="mini-input pour-time" data-pour-at type="text" inputmode="numeric"'
      + ' dir="ltr" aria-label="' + escapeHtml(t("poursHeadTime")) + '" value="'
      + fmtTime(step.at) + '">'
      + '<button type="button" class="pour-del" data-entry-pour-del'
      + ' aria-label="' + escapeHtml(t("entryDelete")) + '">×</button></div>';
  }
  function paintEntryPourDeleteButtons(){
    var rows = $("entry-pours").querySelectorAll("[data-entry-pour]");
    rows.forEach(function(row){
      row.querySelector("[data-entry-pour-del]").disabled = rows.length <= 1;
    });
  }
  function toDatetimeLocalValue(ts){
    var d = new Date(ts);
    if (isNaN(d.getTime())) d = new Date();
    function pad(n){ return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate())
      + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function openEntryEdit(entry){
    editingEntryId = entry.id;
    $("entry-title").value = entry.title
      || (!entry.beanName && entry.recipe && entry.recipe.name) || "";
    $("entry-title").placeholder = entryDisplayTitle(entry);
    $("entry-date").value = toDatetimeLocalValue(entry.date);
    $("entry-taste").value = entry.taste || "";
    $("entry-drain").value = entry.drain || "";
    $("entry-strength").value = entry.strength || "";
    $("entry-total").value = entry.totalTime ? fmtTime(entry.totalTime) : "";
    $("entry-note").value = entry.note || "";
    $("entry-favorite").checked = entry.favorite === true;
    var recipeData = entry.recipe || null;
    $("entry-recipe-box").hidden = !recipeData;
    if (recipeData){
      $("entry-grams").value = recipeData.grams;
      $("entry-temp").value = recipeData.temp == null ? "" : recipeData.temp;
      $("entry-hot").value = recipeData.hot;
      $("entry-ice").value = recipeData.ice;
      $("entry-grind").value = recipeData.grind || "";
      $("entry-finish").value = fmtTime(recipeData.finish);
      $("entry-pours").innerHTML = recipeData.steps.map(entryPourRowHtml).join("");
      paintEntryPourDeleteButtons();
    }
    $("entry-form-error").textContent = "";
    var dialog = $("entry-edit-dialog");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    setTimeout(function(){ $("entry-title").focus(); }, 50);
  }
  function closeEntryEdit(){
    editingEntryId = null;
    var dialog = $("entry-edit-dialog");
    if (dialog.open && typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }
  $("entry-edit-close").addEventListener("click", closeEntryEdit);
  $("entry-edit-cancel").addEventListener("click", closeEntryEdit);
  $("entry-edit-dialog").addEventListener("click", function(event){
    if (event.target === this) closeEntryEdit();
  });
  $("entry-add-pour").addEventListener("click", function(){
    var rows = $("entry-pours").querySelectorAll("[data-entry-pour]");
    var lastAt = 0;
    if (rows.length){
      var parsed = parseTime(rows[rows.length - 1]
        .querySelector("[data-pour-at]").value);
      if (parsed != null) lastAt = parsed;
    }
    var wrap = document.createElement("div");
    wrap.innerHTML = entryPourRowHtml({
      name: t("pourN", { n: rows.length + 1 }), amount: 0, at: lastAt + 45
    });
    $("entry-pours").appendChild(wrap.firstChild);
    paintEntryPourDeleteButtons();
  });
  $("entry-pours").addEventListener("click", function(event){
    var del = event.target.closest("[data-entry-pour-del]");
    if (!del || del.disabled) return;
    var row = del.closest("[data-entry-pour]");
    if (row) row.parentNode.removeChild(row);
    paintEntryPourDeleteButtons();
  });
  $("entry-edit-form").addEventListener("submit", function(event){
    event.preventDefault();
    var entry = editingEntryId ? findEntry(editingEntryId) : null;
    if (!entry){ closeEntryEdit(); return; }
    var error = $("entry-form-error");
    var totalText = $("entry-total").value.trim();
    var totalTime = totalText ? parseTime(totalText) : null;
    if (totalText && (totalTime == null || totalTime <= 0)){
      error.textContent = t("entryEditError");
      return;
    }
    var newRecipe = entry.recipe || null;
    if (entry.recipe){
      var grams = Number($("entry-grams").value);
      var hot = Number($("entry-hot").value);
      var ice = Number($("entry-ice").value);
      var tempText = $("entry-temp").value.trim();
      var temp = tempText ? Number(tempText) : null;
      var finish = parseTime($("entry-finish").value);
      var steps = [];
      var stepsOk = true;
      $("entry-pours").querySelectorAll("[data-entry-pour]")
        .forEach(function(row, index){
          var amount = Number(row.querySelector("[data-pour-amount]").value);
          var at = parseTime(row.querySelector("[data-pour-at]").value);
          if (!isFinite(amount) || amount < 0 || at == null) stepsOk = false;
          steps.push({
            name: row.querySelector("[data-pour-name]").value.trim()
              || t("pourN", { n: index + 1 }),
            amount: Math.round(amount) || 0,
            at: at == null ? index * 45 : at
          });
        });
      if (!(grams > 0) || !isFinite(hot) || hot < 0
          || !isFinite(ice) || ice < 0
          || (temp != null && (!isFinite(temp) || temp < 70 || temp > 100))
          || finish == null || finish <= 0 || !steps.length || !stepsOk){
        error.textContent = t("entryEditError");
        return;
      }
      steps.sort(function(a, b){ return a.at - b.at; });
      newRecipe = sanitizeBeanRecipe({
        name: $("entry-title").value.trim(),
        source: entry.recipe.source,
        lang: entry.recipe.lang || lang,
        grams: grams,
        total: Math.round(hot) + Math.round(ice),
        hot: Math.round(hot),
        ice: Math.round(ice),
        ratio: grams > 0
          ? Math.round((hot + ice) / grams * 10) / 10 : null,
        mode: ice > 0 ? "iced" : "hot",
        temp: temp == null ? null : Math.round(temp),
        grind: $("entry-grind").value.trim(),
        finish: finish,
        finishFrom: entry.recipe.finishFrom
          && entry.recipe.finishFrom < finish
          ? entry.recipe.finishFrom : null,
        steps: steps,
        savedAt: Date.now()
      });
      if (!newRecipe){
        error.textContent = t("entryEditError");
        return;
      }
    }
    var dateValue = $("entry-date").value;
    var parsedDate = dateValue ? new Date(dateValue).getTime() : NaN;
    entry.title = $("entry-title").value.trim();
    if (isFinite(parsedDate) && parsedDate > 0) entry.date = parsedDate;
    entry.taste = ["sour", "balanced", "bitter"]
      .indexOf($("entry-taste").value) >= 0 ? $("entry-taste").value : null;
    entry.drain = ["fast", "balanced", "muddy"]
      .indexOf($("entry-drain").value) >= 0 ? $("entry-drain").value : null;
    entry.strength = ["light", "balanced", "heavy"]
      .indexOf($("entry-strength").value) >= 0 ? $("entry-strength").value : null;
    entry.totalTime = totalTime;
    entry.note = $("entry-note").value.trim();
    entry.favorite = $("entry-favorite").checked;
    entry.recipe = newRecipe;
    brewHistory.sort(function(a, b){ return b.date - a.date; });
    var title = entryDisplayTitle(entry);
    closeEntryEdit();
    persistEntryChange(entry);
    showToast(t("entrySaved", { title: title }));
  });

  /* ----- swipe gesture (pointer events; vertical scroll stays native) -----
     Full swipe right = add to Favorites immediately on release.
     Full swipe left = open the delete confirmation immediately
     on release (then the usual confirm + 5-second undo countdown).
     A short swipe just slides back. Only the panel for the
     current direction is shown, sized to the revealed strip, and
     the card itself turns opaque while swiping, so no action
     ever ghosts faintly through the card. */
  var swipeState = null;
  var SWIPE_COMMIT = 84;   // px of travel that arms the action
  var SWIPE_SOFT_CAP = 150; // resistance starts past here
  function paintSwipe(item, offset, keepDirection){
    var content = item.querySelector(".swipe-content");
    if (!content) return;
    content.style.transform = offset
      ? "translateX(" + offset + "px)" : "";
    if (offset > 0){
      item.classList.add("is-swipe-right");
      item.classList.remove("is-swipe-left");
    } else if (offset < 0){
      item.classList.add("is-swipe-left");
      item.classList.remove("is-swipe-right");
    } else if (!keepDirection){
      item.classList.remove("is-swipe-right", "is-swipe-left");
    }
    item.classList.toggle("is-armed", Math.abs(offset) >= SWIPE_COMMIT);
    var leftPanel = item.querySelector(".swipe-actions.is-left");
    var rightPanel = item.querySelector(".swipe-actions.is-right");
    if (leftPanel)
      leftPanel.style.width = offset > 0 ? offset + "px" : "0px";
    if (rightPanel)
      rightPanel.style.width = offset < 0 ? (-offset) + "px" : "0px";
  }
  function closeSwipe(item){
    if (!item) return;
    if (item._swipeClearTimer) clearTimeout(item._swipeClearTimer);
    paintSwipe(item, 0, true);
    /* Keep the direction class (and the opaque card) until the
       slide-back finishes, then reset the panels completely. */
    item._swipeClearTimer = setTimeout(function(){
      item._swipeClearTimer = null;
      item.classList.remove("is-swipe-right", "is-swipe-left", "is-armed");
      item.querySelectorAll(".swipe-actions").forEach(function(panel){
        panel.style.width = "";
      });
    }, 340);
  }
  function closeAllSwipes(except){
    document.querySelectorAll(
      ".swipe-item.is-swipe-right, .swipe-item.is-swipe-left"
    ).forEach(function(item){
      if (item !== except) closeSwipe(item);
    });
  }
  document.addEventListener("pointerdown", function(event){
    if (event.button != null && event.button > 0) return;
    if (event.target.closest(".swipe-actions, .entry-dialog, .toast-stack"))
      return;
    var content = event.target.closest(".swipe-content");
    if (!content){ closeAllSwipes(null); return; }
    if (event.target.closest("button, a, input, textarea, select, label"))
      return;
    var item = content.closest(".swipe-item");
    if (!item) return;
    closeAllSwipes(item);
    if (item._swipeClearTimer){
      clearTimeout(item._swipeClearTimer);
      item._swipeClearTimer = null;
    }
    swipeState = {
      pointerId: event.pointerId,
      item: item,
      content: content,
      startX: event.clientX,
      startY: event.clientY,
      offset: 0,
      axis: null,
      moved: false,
      lastX: event.clientX,
      lastT: Date.now(),
      velocity: 0
    };
  });
  document.addEventListener("pointermove", function(event){
    var st = swipeState;
    if (!st || event.pointerId !== st.pointerId) return;
    var dx = event.clientX - st.startX;
    var dy = event.clientY - st.startY;
    if (!st.axis){
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      /* Clearly vertical: hand the gesture back to page scrolling. */
      if (Math.abs(dy) > Math.abs(dx) * 1.15){ swipeState = null; return; }
      st.axis = "x";
      st.item.classList.add("is-swiping");
      try { st.content.setPointerCapture(event.pointerId); } catch(e){}
    }
    event.preventDefault();
    st.moved = true;
    var now = Date.now();
    if (now > st.lastT){
      st.velocity = (event.clientX - st.lastX) / (now - st.lastT);
      st.lastX = event.clientX;
      st.lastT = now;
    }
    var offset = dx;
    if (Math.abs(dx) > SWIPE_SOFT_CAP)
      offset = Math.sign(dx)
        * (SWIPE_SOFT_CAP + (Math.abs(dx) - SWIPE_SOFT_CAP) * 0.25);
    st.offset = offset;
    paintSwipe(st.item, offset);
  }, { passive: false });
  function endSwipe(event, cancelled){
    var st = swipeState;
    if (!st || event.pointerId !== st.pointerId) return;
    swipeState = null;
    st.item.classList.remove("is-swiping");
    if (st.axis !== "x") return;
    suppressEntryClickUntil = Date.now() + 350;
    var entry = findEntry(st.item.dataset.entryId);
    /* A fast move followed by holding still is not a flick. */
    if (Date.now() - st.lastT > 120) st.velocity = 0;
    var fullRight = !cancelled && (st.offset >= SWIPE_COMMIT
      || (st.velocity > 0.6 && st.offset >= 44));
    var fullLeft = !cancelled && (st.offset <= -SWIPE_COMMIT
      || (st.velocity < -0.6 && st.offset <= -44));
    closeSwipe(st.item);
    if (!entry) return;
    /* The action fires on release of a full swipe — no extra tap.
       Favorite adds straight away; delete opens its confirmation
       (confirming then starts the 5-second undo countdown). */
    if (fullRight) addEntryFavorite(entry);
    else if (fullLeft) openDeleteConfirm(entry);
  }
  document.addEventListener("pointerup", function(event){
    endSwipe(event, false);
  });
  document.addEventListener("pointercancel", function(event){
    endSwipe(event, true);
  });
  document.addEventListener("keydown", function(event){
    if (event.key === "Escape") closeAllSwipes(null);
  });
  window.addEventListener("resize", function(){ closeAllSwipes(null); });

  /* ----- entry action buttons (top-corner icon cluster) ----- */
  document.addEventListener("click", function(event){
    if (Date.now() < suppressEntryClickUntil
        && event.target.closest(".swipe-content")){
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    var beanBtn = event.target.closest("[data-history-bean]");
    if (beanBtn){
      selectedBeanId = beanBtn.dataset.historyBean;
      state.activeBeanId = selectedBeanId;
      beanDetailOpen = true;
      renderBeans();
      showPage("beans");
      saveState();
      return;
    }
    var btn = event.target.closest("[data-entry-action]");
    if (!btn) return;
    var action = btn.dataset.entryAction;
    var entry = findEntry(btn.dataset.entryId)
      || (action === "brew" ? findBeanBrewEntry(btn.dataset.entryId) : null);
    if (!entry) return;
    var item = btn.closest(".swipe-item");
    if (item) closeSwipe(item);
    if (action === "brew") brewEntryRecipe(entry);
    else if (action === "edit") openEntryEdit(entry);
    else if (action === "favorite") toggleEntryFavorite(entry);
    else if (action === "delete") openDeleteConfirm(entry);
  }, true);
  function setBeansStatus(message, isError){
    var el = $("beans-status");
    el.textContent = message || "";
    el.classList.toggle("error", !!isError);
  }
  function currentRecipeSnapshot(){
    if (!recipe) recipe = compute();
    return {
      name: recipe.name || "",
      source: state.customEnabled ? "custom" : "auto",
      lang: lang,
      grams: recipe.grams,
      total: recipe.total,
      hot: recipe.hot,
      ice: recipe.ice,
      ratio: state.customEnabled
        ? (recipe.grams > 0 ? Math.round(recipe.total / recipe.grams * 10) / 10 : null)
        : state.ratio,
      mode: recipe.ice > 0 ? "iced" : "hot",
      temp: recipe.temp || (recipe.ice > 0 ? 93 : 92),
      grind: recipe.grind || t("grindMediumFine"),
      finish: recipe.finish,
      finishFrom: recipe.finishFrom || null,
      steps: recipe.steps.map(function(step){
        return { name: step.name, amount: step.amount, at: step.at };
      }),
      savedAt: Date.now()
    };
  }
  function beanRecipeFinish(recipeData){
    return recipeData.finishFrom && recipeData.finishFrom < recipeData.finish
      ? fmtTime(recipeData.finishFrom) + " – " + fmtTime(recipeData.finish)
      : fmtTime(recipeData.finish);
  }
  function beanRecipeSummary(recipeData){
    if (!recipeData) return "";
    return t("beanRecipeSummary", {
      g: recipeData.grams,
      total: recipeData.total,
      mode: recipeData.mode === "iced" ? t("modeIced") : t("modeHot"),
      finish: beanRecipeFinish(recipeData)
    });
  }
  function beanRecipeDetails(recipeData){
    if (!recipeData) return "";
    return t("beanRecipeDetails", {
      hot: recipeData.hot,
      ice: recipeData.ice > 0 ? t("beanRecipeIce", { ice: recipeData.ice }) : "",
      temp: recipeData.temp || 93,
      grind: translateDefaultName(recipeData.grind || t("grindMediumFine"), recipeData.lang || lang, lang)
    });
  }
  function beanPoursSummary(recipeData){
    if (!recipeData) return "";
    return t("beanPoursSummary", {
      pours: recipeData.steps.map(function(step){
        return fmtTime(step.at) + " · " + step.amount + " " + t("ml");
      }).join("  |  ")
    });
  }
  function formatBeanDate(value, withTime){
    var date = typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? new Date(value + "T12:00:00") : new Date(value);
    if (isNaN(date.getTime())) return "";
    try {
      return new Intl.DateTimeFormat(lang === "ar" ? "ar-OM" : "en-GB", withTime
        ? { dateStyle: "medium", timeStyle: "short" }
        : { dateStyle: "medium" }).format(date);
    } catch(e){ return date.toLocaleDateString(); }
  }
  function tasteLabel(taste){
    return taste === "sour" ? t("tasteSour")
      : taste === "bitter" ? t("tasteBitter")
      : taste === "balanced" ? t("tasteBalanced") : t("tasteNone");
  }
  function drainLabel(drain){
    return drain === "fast" ? t("drainLabelFast")
      : drain === "muddy" ? t("drainLabelMuddy")
      : drain === "balanced" ? t("drainLabelBalanced") : "";
  }
  /* Bag weight is free text ("250 جرام", "250 g", "1 كجم", "12 oz");
     read the grams back out of it. No readable weight, no remaining
     count — the bag simply shows its weight as before. */
  function parseBagWeightGrams(weight){
    if (!weight) return null;
    var text = String(weight)
      .replace(/[٠-٩]/g, function(d){ return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
      .replace(/[۰-۹]/g, function(d){ return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); });
    var m = text.match(/(\d+(?:[.,]\d+)?)\s*(kg|kgs|kilograms?|oz|ounces?|g|grams?|gr|كجم|كيلو(?:جرام|غرام)?|جرام|غرام|غ)?/i);
    if (!m) return null;
    var value = Number(m[1].replace(",", "."));
    var unit = (m[2] || "").toLowerCase();
    var grams = /kg|kilo|كجم|كيلو/.test(unit) ? value * 1000
      : /oz|ounce/.test(unit) ? value * 28.35
      : (!unit && value <= 2 ? value * 1000 : value);
    grams = Math.round(grams);
    return grams >= 20 && grams <= 10000 ? grams : null;
  }
  /* Remaining beans, automatically: bag weight minus the grams of
     every finished brew recorded for this bag (each brew is stored
     once, so nothing is double-counted), plus any manual adjustment.
     Approximate by nature — coffee used outside the app is invisible
     until the user adjusts the number on the bag. */
  function beanRemaining(bean){
    var bag = parseBagWeightGrams(bean && bean.weight);
    if (!bag) return null;
    var used = (bean.brews || []).reduce(function(sum, brew){
      var g = brew && brew.recipe ? Number(brew.recipe.grams) : NaN;
      return sum + (isFinite(g) && g > 0 ? g : 0);
    }, 0);
    var raw = bag - used + (Number(bean.remainingAdjust) || 0);
    var remaining = Math.max(0, Math.round(raw));
    var typical = bean.recipe && Number(bean.recipe.grams) > 0
      ? Number(bean.recipe.grams)
      : bean.brews && bean.brews[0] && bean.brews[0].recipe
        && Number(bean.brews[0].recipe.grams) > 0
        ? Number(bean.brews[0].recipe.grams)
        : state.grams;
    if (!isFinite(typical) || typical <= 0) typical = 20;
    var brewsLeft = Math.floor(remaining / typical);
    return { bag: bag, used: Math.round(used), raw: raw,
             remaining: remaining, brewsLeft: brewsLeft,
             low: remaining > 0 && (brewsLeft <= 2 || remaining <= 40),
             empty: remaining <= 0 };
  }
  function beanRemainingText(bean){
    var r = beanRemaining(bean);
    if (!r) return "";
    return t("beanRemaining", { g: r.remaining, n: r.brewsLeft });
  }
  /* Low/empty stock as a notification card: ⚠️ in a soft amber
     circle on the side, bold title, detail line under it. Never
     on the normal remaining line. The title already says it, so
     the mark is decorative for screen readers. */
  function beanLowAlertHtml(bean){
    var r = beanRemaining(bean);
    if (!r || !(r.low || r.empty)) return "";
    var title = t(r.empty ? "beanEmptyTitle" : "beanLowTitle");
    var detail = r.empty
      ? t("beanEmptyDetail", { g: r.remaining })
      : beanRemainingText(bean);
    return '<span class="low-alert" role="status">' +
      '<span class="low-alert-icon" aria-hidden="true">⚠️</span>' +
      '<span class="low-alert-copy">' +
      '<b class="low-alert-title">' + escapeHtml(title) + '</b>' +
      '<span class="low-alert-detail">' + escapeHtml(detail) + '</span>' +
      '</span></span>';
  }
  function beanRemainingHtml(bean){
    var r = beanRemaining(bean);
    return r && (r.low || r.empty)
      ? beanLowAlertHtml(bean)
      : escapeHtml(beanRemainingText(bean));
  }
  /* The same low-stock notification at the top of the home page,
     so it is the first thing seen on entry. One card per low bag,
     emptiest first. Tapping a card opens the bags page on that
     bag; × hides that bag's card at its current level — it comes
     back if the bag drops further, and a different bag running
     low always gets its own card. The dismissal lives in the
     session store, so it travels with the backup file like the
     bags themselves. A bag back above the low line forgets its
     dismissal, so running low again later alerts afresh. */
  var LOW_ALERT_DISMISSED_KEY = "rashfa-low-alert-dismissed";
  function lowAlertDismissed(){
    try {
      var parsed = JSON.parse(
        memoryStore.getItem(LOW_ALERT_DISMISSED_KEY) || "{}");
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed : {};
    } catch(e){ return {}; }
  }
  function saveLowAlertDismissed(map){
    try {
      memoryStore.setItem(LOW_ALERT_DISMISSED_KEY, JSON.stringify(map));
    } catch(e){}
  }
  function paintHomeLowAlerts(){
    var box = $("home-low-alerts");
    if (!box) return;
    if (!beansLoaded){
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    var dismissed = lowAlertDismissed();
    var pruned = false;
    var alerts = [];
    beans.forEach(function(bean){
      var r = beanRemaining(bean);
      if (!r || !(r.low || r.empty)){
        if (Object.prototype.hasOwnProperty.call(dismissed, bean.id)){
          delete dismissed[bean.id];
          pruned = true;
        }
        return;
      }
      var dismissedAt = Number(dismissed[bean.id]);
      if (isFinite(dismissedAt) && r.remaining >= dismissedAt) return;
      alerts.push({ bean: bean, r: r });
    });
    Object.keys(dismissed).forEach(function(id){
      if (!findBean(id)){ delete dismissed[id]; pruned = true; }
    });
    if (pruned) saveLowAlertDismissed(dismissed);
    alerts.sort(function(a, b){ return a.r.remaining - b.r.remaining; });
    box.innerHTML = alerts.map(function(alert){
      var bean = alert.bean, r = alert.r;
      var title = t(r.empty ? "beanEmptyHomeTitle" : "beanLowHomeTitle",
        { name: bean.name });
      var detail = r.empty
        ? t("beanEmptyDetail", { g: r.remaining })
        : beanRemainingText(bean);
      return '<div class="home-low-alert" role="status">' +
        '<button type="button" class="home-low-alert-open" ' +
        'data-low-alert-open="' + escapeHtml(bean.id) + '" aria-label="' +
        escapeHtml(t("beanLowOpen", { name: bean.name })) + '">' +
        '<span class="low-alert-icon" aria-hidden="true">⚠️</span>' +
        '<span class="low-alert-copy">' +
        '<b class="low-alert-title">' + escapeHtml(title) + '</b>' +
        '<span class="low-alert-detail">' + escapeHtml(detail) + '</span>' +
        '</span>' +
        '<span class="home-low-alert-chevron" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="m14.5 5.5-6 6.5 6 6.5"/></svg></span>' +
        '</button>' +
        '<button type="button" class="home-low-alert-dismiss" ' +
        'data-low-alert-dismiss="' + escapeHtml(bean.id) + '" aria-label="' +
        escapeHtml(t("beanLowDismiss")) + '">×</button>' +
        '</div>';
    }).join("");
    box.hidden = !alerts.length;
    if (typeof paintNotices === "function") paintNotices();
  }
  (function(){
    var box = $("home-low-alerts");
    if (!box) return;
    box.addEventListener("click", function(event){
      var dismissBtn = event.target.closest("[data-low-alert-dismiss]");
      if (dismissBtn){
        var bean = findBean(dismissBtn.dataset.lowAlertDismiss);
        var r = bean && beanRemaining(bean);
        if (bean && r){
          var dismissed = lowAlertDismissed();
          dismissed[bean.id] = r.remaining;
          saveLowAlertDismissed(dismissed);
        }
        paintHomeLowAlerts();
        return;
      }
      var openBtn = event.target.closest("[data-low-alert-open]");
      if (openBtn){
        var target = findBean(openBtn.dataset.lowAlertOpen);
        if (target){
          selectedBeanId = target.id;
          beanDetailOpen = true;
          var search = $("beans-search");
          if (search) search.value = "";
          renderBeans();
        }
        showPage("beans");
      }
    });
  })();
  function beanCardHtml(bean){
    var lastBrew = bean.brews && bean.brews[0];
    var meta = "";
    if (bean.origin) meta += '<span class="bean-chip">' + escapeHtml(bean.origin) + '</span>';
    if (bean.roastDate) meta += '<span class="bean-chip">' +
      escapeHtml(t("beanRoastedOn", { date: formatBeanDate(bean.roastDate, false) })) + '</span>';
    var roastDays = beanRoastDays(bean);
    if (roastDays != null) meta += '<span class="bean-chip">' +
      escapeHtml(roastDays === 0 ? t("beanRoastToday")
        : t("beanRoastDays", { n: roastDays })) + '</span>';
    if (bean.openedDate) meta += '<span class="bean-chip">' +
      escapeHtml(t("beanOpenedOn", { date: formatBeanDate(bean.openedDate, false) })) + '</span>';
    if (bean.flavorNotes) meta += '<span class="bean-chip">' + escapeHtml(bean.flavorNotes) + '</span>';
    if (bean.process) meta += '<span class="bean-chip">' + escapeHtml(bean.process) + '</span>';
    if (bean.weight) meta += '<span class="bean-chip">' + escapeHtml(bean.weight) + '</span>';
    var photo = bean.photo
      ? '<img src="' + bean.photo + '" alt="' + escapeHtml(bean.name) + '">'
      : '<div class="bean-photo-placeholder"><div>' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l1 18H5z"/><path d="M6 3l1.2 4h9.6L18 3"/><path d="M12 10c-2 0-3.2 1.7-3.2 3.7S10 17.5 12 17.5s3.2-1.7 3.2-3.8S14 10 12 10z"/></svg>' +
        '<span>' + escapeHtml(t("beanNoPhoto")) + '</span></div></div>';
    var recipeHtml = bean.recipe
      ? '<div class="bean-recipe"><b>' + escapeHtml(t("beanRecipeTitle")) + ':</b> ' +
        escapeHtml(beanRecipeSummary(bean.recipe)) + '<br>' +
        escapeHtml(beanRecipeDetails(bean.recipe)) +
        '<div class="bean-pours">' + escapeHtml(beanPoursSummary(bean.recipe)) + '</div></div>'
      : '<div class="bean-recipe">' + escapeHtml(t("beanNoRecipe")) + '</div>';
    var rem = beanRemaining(bean);
    var remLow = !!(rem && (rem.low || rem.empty));
    var remainingHtml = rem
      ? '<div class="bean-remaining' + (remLow ? ' is-low' : '') + '">' +
        '<div class="bean-remaining-head"><b>' + escapeHtml(t("beanRemainingTitle")) + '</b>' +
        (remLow ? '' : '<span>' + beanRemainingHtml(bean) + '</span>') + '</div>' +
        (remLow ? beanLowAlertHtml(bean) : '') +
        '<p>' + escapeHtml(t("beanRemainingAdjustHint")) + '</p>' +
        '<div class="bean-remaining-controls">' +
        '<button type="button" class="btn" data-bean-action="remaining-minus" aria-label="−20">−20</button>' +
        '<label class="bean-remaining-input"><span>' + escapeHtml(t("beanRemainingLabel")) + '</span>' +
        '<input type="number" min="0" step="1" inputmode="numeric" data-remaining-input value="' + rem.remaining + '"></label>' +
        '<button type="button" class="btn" data-bean-action="remaining-plus" aria-label="+20">+20</button>' +
        '<button type="button" class="btn primary" data-bean-action="remaining-save">' +
        escapeHtml(t("beanRemainingAdjust")) + '</button>' +
        '</div></div>'
      : '';
    var visibleBrews = bean.brews.filter(function(brew){
      return !(typeof isPendingDelete === "function" && isPendingDelete(brew.id));
    });
    var history = visibleBrews.length
      ? '<ul class="bean-history-list">' + visibleBrews.map(function(brew){
          return brewEntryHtml(brew, {});
        }).join("") + '</ul>'
      : '<p class="bean-last">' + escapeHtml(t("beanHistoryEmpty")) + '</p>';
    return '<article class="bean-card" data-bean-card="' + escapeHtml(bean.id) + '">' +
      '<div class="bean-photo">' + photo +
      (lastBrew && lastBrew.taste ? '<span class="bean-taste-badge">' + escapeHtml(tasteLabel(lastBrew.taste)) + '</span>' : '') +
      '</div><div class="bean-body">' +
      '<div class="bean-detail-head"><div class="bean-detail-heading">' +
      '<h3 class="bean-title" tabindex="-1">' + escapeHtml(bean.name) + '</h3>' +
      (bean.roastery ? '<p class="bean-roastery">' + escapeHtml(bean.roastery) + '</p>' : '') +
      '</div><button type="button" class="bean-detail-close" data-bean-action="close-detail" aria-label="' +
      escapeHtml(t("close")) + '">×</button></div>' +
      (meta ? '<div class="bean-meta">' + meta + '</div>' : '') +
      (bean.notes ? '<p class="bean-notes">' + escapeHtml(bean.notes) + '</p>' : '') +
      recipeHtml +
      beanBestHtml(bean) +
      remainingHtml +
      '<p class="bean-last">' + escapeHtml(lastBrew
        ? t("beanLastBrew", { date: formatBeanDate(lastBrew.date, true) })
        : t("beanNeverBrewed")) + '</p>' +
      '<div class="bean-actions bean-actions-main">' +
      (bean.recipe ? '<button type="button" class="btn primary" data-bean-action="use">' + escapeHtml(t("beanUseRecipe")) + '</button>' : '') +
      '<button type="button" class="btn" data-bean-action="save-current">' + escapeHtml(t("beanSaveCurrent")) + '</button>' +
      '<button type="button" class="btn" data-bean-action="log">' + escapeHtml(t("beanLogBrew")) + '</button>' +
      '<button type="button" class="btn" data-bean-action="history" aria-expanded="true">' + escapeHtml(t("beanHistory"))
        + (bean.brews.length ? " (" + bean.brews.length + ")" : "") + '</button>' +
      '<button type="button" class="btn" data-bean-action="edit">' + escapeHtml(t("beanEdit")) + '</button>' +
      '<button type="button" class="btn danger" data-bean-action="delete">' + escapeHtml(t("beanDelete")) + '</button>' +
      '</div>' +
      '<div class="bean-log" data-bean-log hidden><h3>' + escapeHtml(t("beanLogBrew")) + '</h3>' +
      '<div class="taste-row" role="group" aria-label="' + escapeHtml(t("beanTaste")) + '">' +
      ["sour", "balanced", "bitter"].map(function(taste){
        return '<button type="button" data-taste="' + taste + '" aria-pressed="' +
          (taste === "balanced" ? "true" : "false") + '">' + escapeHtml(tasteLabel(taste)) + '</button>';
      }).join("") + '</div>' +
      '<textarea class="mini-input" data-brew-note placeholder="' + escapeHtml(t("beanBrewNotePh")) + '"></textarea>' +
      '<div class="bean-actions bean-actions-pair">' +
      '<button type="button" class="btn primary" data-bean-action="save-brew">' + escapeHtml(t("beanSaveBrew")) + '</button>' +
      '<button type="button" class="btn" data-bean-action="cancel-log">' + escapeHtml(t("cancel")) + '</button>' +
      '</div></div>' +
      '<div class="bean-history" data-bean-history><h3>' + escapeHtml(t("beanHistory")) + '</h3>' + history + '</div>' +
      '<div class="bean-delete-confirm" data-bean-delete hidden><p class="bean-last">' +
      escapeHtml(t("beanDeleteConfirm", { name: bean.name })) + '</p>' +
      '<div class="bean-actions bean-actions-pair">' +
      '<button type="button" class="btn danger" data-bean-action="confirm-delete">' + escapeHtml(t("beanDeleteYes")) + '</button>' +
      '<button type="button" class="btn" data-bean-action="cancel-delete">' + escapeHtml(t("cancel")) + '</button>' +
      '</div></div>' +
      '</div></article>';
  }
  /* Days since roast, as plain information — no freshness verdict. */
  function beanRoastDays(bean){
    if (!bean || !bean.roastDate) return null;
    var roast = new Date(bean.roastDate + "T00:00:00");
    if (isNaN(roast.getTime())) return null;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var days = Math.round((today - roast) / 86400000);
    return days >= 0 && days <= 3650 ? days : null;
  }
  function beanRoastLabel(bean){
    if (!bean.roastDate) return t("beanNoRoastDate");
    var label = t("beanRoastedOn",
      { date: formatBeanDate(bean.roastDate, false) });
    var days = beanRoastDays(bean);
    if (days != null)
      label += " • " + (days === 0 ? t("beanRoastToday")
        : t("beanRoastDays", { n: days }));
    return label;
  }
  /* Best setting for this bag: the highest-rated recorded brew
     (balanced taste first, then balanced drain, then favorite),
     with its exact recipe one tap away. */
  function beanBestBrew(bean){
    var candidates = (bean.brews || []).filter(function(brew){
      return brew.recipe && (brew.taste === "balanced" || brew.favorite);
    });
    if (!candidates.length) return null;
    function score(brew){
      return (brew.taste === "balanced" ? 4 : 0)
        + (brew.drain === "balanced" ? 2 : 0)
        + (brew.strength === "balanced" ? 1 : 0)
        + (brew.favorite ? 2 : 0);
    }
    return candidates.slice().sort(function(a, b){
      return score(b) - score(a) || b.date - a.date;
    })[0];
  }
  function beanBestHtml(bean){
    var best = beanBestBrew(bean);
    if (!best) return "";
    return '<div class="bean-best"><b>' + escapeHtml(t("beanBestTitle"))
      + '</b><p>' + escapeHtml(t("beanBestDetail", {
          date: formatBeanDate(best.date, false),
          summary: beanRecipeSummary(best.recipe) + " • "
            + beanRecipeDetails(best.recipe)
        })) + '</p>'
      + '<button type="button" class="btn primary" data-bean-action="use-best">'
      + escapeHtml(t("beanBestUse")) + '</button></div>';
  }
  function shelfCardHtml(bean){
    var lastBrew = bean.brews && bean.brews[0];
    var thumb = bean.photo
      ? '<img src="' + bean.photo + '" alt="">'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l1 18H5z"/><path d="M6 3l1.2 4h9.6L18 3"/><path d="M12 10c-2 0-3.2 1.7-3.2 3.7S10 17.5 12 17.5s3.2-1.7 3.2-3.8S14 10 12 10z"/></svg>';
    var open = bean.id === selectedBeanId && beanDetailOpen;
    return '<button type="button" class="shelf-card" data-shelf-bean="' + escapeHtml(bean.id) +
      '" aria-pressed="' + (bean.id === selectedBeanId ? "true" : "false") +
      '" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="beans-detail">' +
      '<span class="shelf-thumb">' + thumb + '</span>' +
      '<span class="shelf-copy"><b>' + escapeHtml(bean.name) + '</b><span>' +
      escapeHtml(beanRoastLabel(bean)) + '</span>' +
      (beanRemaining(bean)
        ? '<span class="shelf-remaining' +
          (beanRemaining(bean).low || beanRemaining(bean).empty ? ' is-low' : '') +
          '">' + beanRemainingHtml(bean) + '</span>'
        : '') +
      '</span>' +
      (lastBrew && lastBrew.taste ? '<span class="shelf-taste">' + escapeHtml(tasteLabel(lastBrew.taste)) + '</span>' : '') +
      '</button>';
  }
  function cropCardHtml(bean){
    var open = bean.id === selectedBeanId && beanDetailOpen;
    var label = String(bean.name || "").trim().split(/\s+/).slice(0, 2).join(" ").slice(0, 18);
    var visual = bean.photo
      ? '<img class="crop-photo" src="' + bean.photo + '" alt="">'
      : '<span class="crop-bag" aria-hidden="true"><span class="crop-bag-label">' +
        escapeHtml(label) + '<i></i></span></span>';
    return '<article class="crop-card' + (bean.id === selectedBeanId ? ' is-selected' : '') + '">' +
      '<button type="button" class="crop-open" data-crop-bean="' + escapeHtml(bean.id) +
      '" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="beans-detail">' +
      '<span class="crop-roast"><i aria-hidden="true"></i>' + escapeHtml(beanRoastLabel(bean)) + '</span>' +
      '<span class="crop-visual">' + visual + '</span>' +
      '<span class="crop-name">' + escapeHtml(bean.name) + '</span>' +
      '<span class="crop-origin">' + escapeHtml(bean.origin || bean.roastery || t("beanOriginUnknown")) + '</span>' +
      '<span class="crop-divider" aria-hidden="true"></span>' +
      '<span class="crop-weight">' + escapeHtml(bean.weight || t("beanWeightUnknown")) + '</span>' +
      (beanRemaining(bean)
        ? '<span class="crop-remaining' +
          (beanRemaining(bean).low || beanRemaining(bean).empty ? ' is-low' : '') +
          '">' + beanRemainingHtml(bean) + '</span>'
        : '') +
      '</button>' +
      '<button type="button" class="crop-brew" data-crop-brew="' + escapeHtml(bean.id) +
      '" aria-label="' + escapeHtml(t("beanBrewFromAria", { name: bean.name })) + '">' +
      escapeHtml(t("beanBrewFrom")) + '</button></article>';
  }
  function beansCropsCountText(n){
    if (!n) return t("beansCropsNone");
    if (n === 1) return t("beansCropsOne");
    if (n === 2) return t("beansCropsTwo", { n: n });
    if (n <= 10) return t("beansCropsFew", { n: n });
    return t("beansCropsMany", { n: n });
  }
  function renderBeans(){
    var grid = $("beans-grid"), products = $("beans-products"),
        empty = $("beans-empty"), detail = $("beans-detail");
    if (!grid || !products || !empty || !detail) return;
    if (!beansLoaded){
      grid.innerHTML = "";
      products.innerHTML = "";
      detail.innerHTML = "";
      empty.hidden = true;
      $("beans-count").textContent = "";
      $("beans-crops-count").textContent = "";
      $("beans-next").disabled = true;
      paintHomeLowAlerts();
      return;
    }
    var query = ($("beans-search").value || "").trim().toLowerCase();
    var visible = beans.slice().sort(function(a,b){
      return (b.lastBrewedAt || 0) - (a.lastBrewedAt || 0) || b.updatedAt - a.updatedAt;
    }).filter(function(bean){
      if (!query) return true;
      return [bean.name, bean.roastery, bean.origin, bean.flavorNotes, bean.process, bean.weight]
        .join(" ").toLowerCase().indexOf(query) >= 0;
    });
    if (!visible.some(function(bean){ return bean.id === selectedBeanId; })){
      selectedBeanId = visible.length ? visible[0].id : null;
      if (query) beanDetailOpen = false;
    }
    var selected = selectedBeanId ? findBean(selectedBeanId) : null;
    $("beans-count").textContent = t("beansAll", { n: beans.length });
    $("beans-crops-count").textContent = beansCropsCountText(beans.length);
    empty.hidden = beans.length > 0;
    grid.innerHTML = visible.map(shelfCardHtml).join("") +
      '<button type="button" class="shelf-new" id="bean-add-shelf" aria-expanded="' +
      (beanCaptureOpen ? "true" : "false") + '" aria-controls="bean-capture-card"><span>' +
      escapeHtml(t("beanNewBag")) + '</span><span class="plus" aria-hidden="true">+</span></button>';
    products.innerHTML = visible.length
      ? visible.map(cropCardHtml).join("")
      : (beans.length
        ? '<div class="beans-empty beans-no-results"><p>' + escapeHtml(t("beansNoResults")) + '</p></div>'
        : "");
    detail.innerHTML = selected && beanDetailOpen ? beanCardHtml(selected) : "";
    detail.hidden = !(selected && beanDetailOpen);
    $("beans-next").disabled = !selected;
    paintHomeLowAlerts();
    if (typeof paintCup === "function") paintCup();
    var dialog = $("bean-dialog");
    if (dialog && dialog.open){
      $("bean-form-title").textContent = editingBeanId ? t("beanEditTitle") : t("beanAddTitle");
      $("bean-current-recipe").textContent =
        t("beanCurrentRecipe", { summary: beanRecipeSummary(currentRecipeSnapshot()) });
    }
  }
  function toggleBeanDetail(id){
    if (selectedBeanId === id && beanDetailOpen){
      beanDetailOpen = false;
      renderBeans();
      saveState();
      return;
    }
    selectedBeanId = id;
    beanDetailOpen = true;
    renderBeans();
    saveState();
    var detail = $("beans-detail");
    if (detail && !detail.hidden){
      var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      detail.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }
  function findBean(id){
    return beans.filter(function(bean){ return bean.id === id; })[0] || null;
  }
  function saveBeansAndRender(message){
    return persistBeans().then(function(){
      renderBeans();
      setBeansStatus(message || "", false);
    }).catch(function(){
      renderBeans();
      setBeansStatus(t("beanSaveError"), true);
      throw new Error("bean save failed");
    });
  }
  function setBeanPhotoPreview(){
    /* Keep the chosen photo with the form draft on this device.
       Separate key: a big photo must never block the rest of the state. */
    if (uiState.beanForm && uiState.beanForm.open){
      try {
        if (beanPhotoData)
          memoryStore.setItem("rashfa-draft-photo", beanPhotoData);
        else memoryStore.removeItem("rashfa-draft-photo");
      } catch(e){}
    }
    var preview = $("bean-photo-preview");
    preview.innerHTML = beanPhotoData
      ? '<img src="' + beanPhotoData + '" alt="">'
      : '<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l1 18H5z"/><path d="M6 3l1.2 4h9.6L18 3"/><path d="M12 10c-2 0-3.2 1.7-3.2 3.7S10 17.5 12 17.5s3.2-1.7 3.2-3.8S14 10 12 10z"/></svg><div>' +
        escapeHtml(t("beanNoPhoto")) + '</div></div>';
    $("bean-remove-photo").hidden = !beanPhotoData;
  }
  var BEAN_FORM_FIELDS = ["bean-name","bean-roastery","bean-origin",
    "bean-process","bean-roast-date","bean-opened-date","bean-weight","bean-flavor",
    "bean-notes","bean-link-recipe"];
  function openBeanForm(bean, preset, options){
    preset = preset || {};
    editingBeanId = bean ? bean.id : null;
    /* A form left open across a refresh is not reopened by itself
       (a fresh open lands home); its half-typed draft waits and is
       resumed here when the same form is opened again. A fresh
       photo scan starts a new bag instead of resuming the draft. */
    var savedForm = uiState.beanForm;
    var resumeDraft = !!(savedForm && savedForm.open
      && (savedForm.editingId || null) === editingBeanId
      && !preset.photo);
    uiState.beanForm = { open:true, editingId:editingBeanId };
    if (!resumeDraft){
      BEAN_FORM_FIELDS.forEach(function(id){ delete uiState.drafts[id]; });
      try { memoryStore.removeItem("rashfa-draft-photo"); } catch(e){}
    }
    beanPhotoData = bean ? bean.photo : (preset.photo || "");
    $("bean-form-title").textContent = bean ? t("beanEditTitle") : t("beanAddTitle");
    $("bean-name").value = bean ? bean.name : (preset.name || "");
    $("bean-roastery").value = bean ? bean.roastery : "";
    $("bean-origin").value = bean ? bean.origin : "";
    $("bean-roast-date").value = bean ? bean.roastDate : "";
    $("bean-opened-date").value = bean ? (bean.openedDate || "") : "";
    $("bean-flavor").value = bean ? bean.flavorNotes : "";
    $("bean-process").value = bean ? (bean.process || "") : "";
    $("bean-weight").value = bean ? (bean.weight || "") : "";
    $("bean-notes").value = bean ? bean.notes : "";
    resetOcrState();
    $("bean-photo").value = "";
    $("bean-link-recipe").checked = !bean;
    $("bean-form-error").textContent = "";
    $("bean-current-recipe").textContent =
      t("beanCurrentRecipe", { summary: beanRecipeSummary(currentRecipeSnapshot()) });
    if (resumeDraft){
      var drafts = uiState.drafts || {};
      BEAN_FORM_FIELDS.forEach(function(id){
        if (drafts[id] == null) return;
        if (id === "bean-link-recipe")
          $("bean-link-recipe").checked = drafts[id] === "1";
        else $(id).value = drafts[id];
      });
      try {
        var draftPhoto = memoryStore.getItem("rashfa-draft-photo");
        if (draftPhoto) beanPhotoData = draftPhoto;
      } catch(e){}
    }
    setBeanPhotoPreview();
    var dialog = $("bean-dialog");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    saveState();
    setTimeout(function(){ $("bean-name").focus(); }, 50);
  }
  function closeBeanForm(){
    uiState.beanForm = { open:false, editingId:null };
    BEAN_FORM_FIELDS.forEach(function(id){ delete uiState.drafts[id]; });
    try { memoryStore.removeItem("rashfa-draft-photo"); } catch(e){}
    saveState();
    var dialog = $("bean-dialog");
    if (dialog.open && typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }
  function compressBeanPhoto(file){
    return new Promise(function(resolve, reject){
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function(){
        try {
          var maxSide = 900;
          var scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#fffaf2";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        } catch(e){
          URL.revokeObjectURL(url);
          reject(e);
        }
      };
      img.onerror = function(){
        URL.revokeObjectURL(url);
        reject(new Error("photo decode failed"));
      };
      img.src = url;
    });
  }
  function applyBeanRecipe(bean, recipeOverride){
    var data = recipeOverride || bean.recipe;
    if (!data) return;
    if (data.source === "auto" && [14,15,16].indexOf(data.ratio) >= 0){
      state.grams = Math.max(5, Math.min(100, Math.round(data.grams * 10) / 10));
      state.mode = data.mode;
      state.ratio = data.ratio;
      gramsInput.value = state.grams;
      gramsRange.value = Math.max(10, Math.min(50, state.grams));
      document.querySelectorAll("#mode-segmented button").forEach(function(b){
        b.setAttribute("aria-pressed", b.dataset.mode === state.mode ? "true" : "false");
      });
      document.querySelectorAll(".ratio-row button").forEach(function(b){
        b.setAttribute("aria-pressed", Number(b.dataset.ratio) === state.ratio ? "true" : "false");
      });
      setSource(false);
    } else {
      state.custom = {
        name: bean.name,
        grams: data.grams,
        hot: data.hot,
        ice: data.ice,
        temp: data.temp,
        grind: translateDefaultName(data.grind, data.lang || lang, lang),
        finish: data.finish,
        notes: bean.notes || "",
        steps: data.steps.map(function(step){
          return {
            name: translateDefaultName(step.name, data.lang || lang, lang),
            amount: step.amount,
            at: step.at
          };
        })
      };
      fillCustomForm();
      setSource(true);
    }
    state.activeBeanId = bean.id;
    selectedBeanId = bean.id;
    if (bean.cupProfile) state.cup = sanitizeCup(bean.cupProfile);
    setBeansStatus(t("beanRecipeApplied", { name: bean.name }), false);
    saveState();
    showPage("brew");
  }

  function paintBeanCapture(){
    var card = $("bean-capture-card");
    if (!card) return;
    card.hidden = !beanCaptureOpen;
    var expanded = beanCaptureOpen ? "true" : "false";
    var add = $("bean-add-crop");
    if (add) add.setAttribute("aria-expanded", expanded);
    var shelfNew = $("bean-add-shelf");
    if (shelfNew) shelfNew.setAttribute("aria-expanded", expanded);
  }
  function setBeanCaptureOpen(open, options){
    beanCaptureOpen = !!open;
    paintBeanCapture();
    saveState();
    if (!beanCaptureOpen || (options && options.scroll === false)) return;
    var card = $("bean-capture-card");
    if (!card) return;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    var title = $("bean-capture-title");
    if (title) title.focus({ preventScroll: true });
  }
  function openBeanCapture(){ setBeanCaptureOpen(true); }
  function closeBeanCapture(){
    setBeanCaptureOpen(false);
    var add = $("bean-add-crop");
    if (!add) return;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    add.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    add.focus({ preventScroll: true });
  }
  paintBeanCapture();
  function openManualBeanForm(){
    openBeanForm(null, { name: ($("beans-search").value || "").trim() });
  }
  $("bean-manual-add").addEventListener("click", openManualBeanForm);
  $("bean-add-crop").addEventListener("click", openBeanCapture);
  $("bean-capture-close").addEventListener("click", closeBeanCapture);
  $("beans-search").addEventListener("input", function(){
    beanDetailOpen = false;
    renderBeans();
    saveState();
  });
  $("beans-search").addEventListener("keydown", function(event){
    if (event.key === "Enter"){
      event.preventDefault();
      openManualBeanForm();
    }
  });
  $("beans-grid").addEventListener("click", function(event){
    if (event.target.closest("#bean-add-shelf")){
      openBeanCapture();
      return;
    }
    var shelfCard = event.target.closest("[data-shelf-bean]");
    if (!shelfCard) return;
    toggleBeanDetail(shelfCard.dataset.shelfBean);
  });
  $("beans-products").addEventListener("click", function(event){
    var brewBtn = event.target.closest("[data-crop-brew]");
    if (brewBtn){
      var bean = findBean(brewBtn.dataset.cropBrew);
      if (!bean) return;
      selectedBeanId = bean.id;
      state.activeBeanId = bean.id;
      if (bean.recipe) applyBeanRecipe(bean);
      else openCupPage(bean);
      saveState();
      return;
    }
    var cropCard = event.target.closest("[data-crop-bean]");
    if (cropCard) toggleBeanDetail(cropCard.dataset.cropBean);
  });
  document.querySelectorAll("[data-bean-step]").forEach(function(button){
    button.addEventListener("click", function(){
      var step = button.dataset.beanStep;
      if (step === "method" || step === "dripper") showPage("home");
      else if (step === "coffee") showPage("beans");
      else if (step === "cup") openCupPage();
    });
  });
  $("beans-back").addEventListener("click", function(){ showPage("home"); });
  $("beans-next").addEventListener("click", function(){ openCupPage(); });
  $("mobile-capture").addEventListener("click", function(){
    showPage("beans");
    openBeanCapture();
    setTimeout(function(){ $("bean-capture-photo").click(); }, 60);
  });
  var mobileSettingsToggle = $("mobile-settings-toggle");
  mobileSettingsToggle.addEventListener("click", function(){ openDrawer(); });
  function setMobileNavCurrent(name){
    document.querySelectorAll("[data-mobile-nav]").forEach(function(item){
      if (item.dataset.mobileNav === name) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
  }
  $("bean-close").addEventListener("click", closeBeanForm);
  /* Esc closes the dialog natively: remember it is closed so a refresh
     does not reopen it (the typed draft stays for the restore path
     only if the form was still open). */
  $("bean-dialog").addEventListener("close", function(){
    if (uiState.beanForm && uiState.beanForm.open){
      uiState.beanForm = { open:false, editingId:null };
      saveState();
    }
  });
  $("bean-cancel").addEventListener("click", closeBeanForm);
  $("bean-dialog").addEventListener("click", function(event){
    if (event.target === this) closeBeanForm();
  });
  $("bean-remove-photo").addEventListener("click", function(){
    beanPhotoData = "";
    $("bean-photo").value = "";
    setBeanPhotoPreview();
    resetOcrState();
  });
  function handleBeanPhotoInput(input, openAfter){
    var file = input.files && input.files[0];
    if (!file) return;
    $("bean-form-error").textContent = "";
    compressBeanPhoto(file).then(function(dataUrl){
      input.value = "";
      if (openAfter) openBeanForm(null, { photo: dataUrl });
      else {
        beanPhotoData = dataUrl;
        setBeanPhotoPreview();
      }
      runBeanOcr(file);
    }).catch(function(){
      input.value = "";
      if (openAfter) setBeansStatus(t("beanPhotoError"), true);
      else $("bean-form-error").textContent = t("beanPhotoError");
    });
  }
  $("bean-photo").addEventListener("change", function(){ handleBeanPhotoInput(this, false); });
  $("ocr-retake").addEventListener("click", function(){ $("bean-photo").click(); });
  $("bean-capture-photo").addEventListener("change", function(){ handleBeanPhotoInput(this, true); });
  $("bean-upload-photo").addEventListener("change", function(){ handleBeanPhotoInput(this, true); });
  $("bean-form").addEventListener("submit", function(event){
    event.preventDefault();
    var name = $("bean-name").value.trim();
    if (!name){
      $("bean-form-error").textContent = t("beanNameRequired");
      $("bean-name").focus();
      return;
    }
    var existing = editingBeanId ? findBean(editingBeanId) : null;
    var now = Date.now();
    var weight = $("bean-weight").value.trim();
    var bean = {
      id: existing ? existing.id : beanId(),
      name: name,
      roastery: $("bean-roastery").value.trim(),
      origin: $("bean-origin").value.trim(),
      roastDate: $("bean-roast-date").value,
      openedDate: $("bean-opened-date").value,
      flavorNotes: $("bean-flavor").value.trim(),
      process: $("bean-process").value.trim(),
      weight: weight,
      /* a new bag weight restarts the automatic count from scratch */
      remainingAdjust: existing && existing.weight === weight
        ? (Number(existing.remainingAdjust) || 0) : 0,
      cupProfile: existing ? (existing.cupProfile || null) : null,
      notes: $("bean-notes").value.trim(),
      photo: beanPhotoData,
      recipe: $("bean-link-recipe").checked
        ? currentRecipeSnapshot() : (existing ? existing.recipe : null),
      brews: existing ? existing.brews : [],
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
      lastBrewedAt: existing ? existing.lastBrewedAt : null
    };
    if (existing) beans[beans.indexOf(existing)] = bean;
    else beans.unshift(bean);
    selectedBeanId = bean.id;
    state.activeBeanId = bean.id;
    beanDetailOpen = !!existing;
    saveBeansAndRender(t(existing ? "beanUpdated" : "beanSaved", { name: name }))
      .then(function(){
        if (!existing) setBeanCaptureOpen(false, { scroll: false });
        closeBeanForm();
        if (!existing) openCupPage(bean);
        else showPage("beans");
      })
      .catch(function(){
        $("bean-form-error").textContent = t("beanSaveError");
      });
  });
  $("beans-detail").addEventListener("click", function(event){
    var tasteButton = event.target.closest("[data-taste]");
    if (tasteButton){
      var tasteRow = tasteButton.closest(".taste-row");
      tasteRow.querySelectorAll("[data-taste]").forEach(function(button){
        button.setAttribute("aria-pressed", button === tasteButton ? "true" : "false");
      });
      return;
    }
    var button = event.target.closest("[data-bean-action]");
    if (!button) return;
    var card = button.closest("[data-bean-card]");
    var bean = card ? findBean(card.dataset.beanCard) : null;
    if (!bean) return;
    var action = button.dataset.beanAction;
    if (action === "close-detail"){
      beanDetailOpen = false;
      renderBeans();
      saveState();
    }
    else if (action === "remaining-minus" || action === "remaining-plus"){
      var remInput = card.querySelector("[data-remaining-input]");
      if (remInput)
        remInput.value = Math.max(0, (Number(remInput.value) || 0) +
          (action === "remaining-plus" ? 20 : -20));
    } else if (action === "remaining-save"){
      var saveInput = card.querySelector("[data-remaining-input]");
      var current = beanRemaining(bean);
      if (saveInput && current){
        var desired = Math.max(0, Math.round(Number(saveInput.value) || 0));
        bean.remainingAdjust = Math.round(
          (Number(bean.remainingAdjust) || 0) + (desired - current.raw));
        bean.updatedAt = Date.now();
        saveBeansAndRender(t("beanRemainingSaved", { name: bean.name }))
          .catch(function(){});
      }
    }
    else if (action === "use") applyBeanRecipe(bean);
    else if (action === "use-best"){
      var best = beanBestBrew(bean);
      if (best) applyBeanRecipe(bean, best.recipe);
    }
    else if (action === "edit") openBeanForm(bean);
    else if (action === "save-current"){
      bean.recipe = currentRecipeSnapshot();
      bean.updatedAt = Date.now();
      saveBeansAndRender(t("beanRecipeSaved", { name: bean.name })).catch(function(){});
    } else if (action === "log"){
      card.querySelector("[data-bean-log]").hidden = false;
      card.querySelector("[data-brew-note]").focus();
    } else if (action === "cancel-log"){
      card.querySelector("[data-bean-log]").hidden = true;
    } else if (action === "history"){
      var history = card.querySelector("[data-bean-history]");
      history.hidden = !history.hidden;
      button.setAttribute("aria-expanded", history.hidden ? "false" : "true");
    } else if (action === "delete"){
      card.querySelector("[data-bean-delete]").hidden = false;
    } else if (action === "cancel-delete"){
      card.querySelector("[data-bean-delete]").hidden = true;
    } else if (action === "confirm-delete"){
      if (typeof cancelPendingDeletesForBean === "function")
        cancelPendingDeletesForBean(bean.id);
      beanDetailOpen = false;
      beans = beans.filter(function(item){ return item.id !== bean.id; });
      brewHistory = brewHistory.filter(function(entry){
        return entry.beanId !== bean.id;
      });
      persistBrewHistory();
      renderHistory();
      saveBeansAndRender(t("beanDeleted", { name: bean.name })).catch(function(){});
    } else if (action === "save-brew"){
      var selected = card.querySelector('[data-taste][aria-pressed="true"]');
      var brew = {
        id: beanId(),
        date: Date.now(),
        taste: selected ? selected.dataset.taste : "balanced",
        title: "", favorite: false,
        note: card.querySelector("[data-brew-note]").value.trim(),
        recipe: currentRecipeSnapshot()
      };
      bean.brews.unshift(brew);
      bean.lastBrewedAt = brew.date;
      bean.updatedAt = brew.date;
      brewHistory.unshift({ id: brew.id, date: brew.date, beanId: bean.id,
        beanName: bean.name, taste: brew.taste, title: "", favorite: false,
        note: brew.note, totalTime: null, recipe: brew.recipe });
      persistBrewHistory();
      renderHistory();
      saveBeansAndRender(t("beanBrewSaved", { name: bean.name })).catch(function(){});
    }
  });


  /* ---------- separate pages + hamburger drawer + settings ---------- */
  var PAGES = ["home","grinder","beans","cup","brew","recipes","favorites","about","settings"];
  /* Every fresh open or refresh starts on the home page, wherever
     the last session left off. */
  var currentPage = "home";
  var lastDrawerFocus = null;
  function pageTitleKey(page){
    return { home:"navCalc", grinder:"settingsGrinder", beans:"navBeans", cup:"navCup", brew:"navBrew",
             recipes:"navMyRecipes", favorites:"favoritesTitle",
             about:"navAbout", settings:"settingsTitle" }[page] || "navCalc";
  }
  function paintMode(){
    document.querySelectorAll("#mode-segmented button").forEach(function(b){
      b.setAttribute("aria-pressed", b.dataset.mode === state.mode ? "true" : "false");
    });
  }
  function paintRatio(){
    document.querySelectorAll(".ratio-row button").forEach(function(b){
      b.setAttribute("aria-pressed", Number(b.dataset.ratio) === state.ratio ? "true" : "false");
    });
    document.querySelectorAll("[data-setting-ratio]").forEach(function(b){
      b.setAttribute("aria-pressed", Number(b.dataset.settingRatio) === state.ratio ? "true" : "false");
    });
  }
  var grinderModalId = "", grinderModalTrigger = null;
  function paintGrinderModal(){
    var dialog = $("grinder-dialog"), g = findGrinder(grinderModalId);
    if (!dialog || !g) return;
    var img = $("grinder-modal-img");
    img.src = GRINDER_IMAGES[g.id] || "";
    img.alt = g.name;
    $("grinder-modal-name").textContent = g.name;
    $("grinder-modal-setting").textContent =
      t("grinderCardStart", { setting: grinderSettingLabel(g) });
    var selected = state.grinder === g.id;
    var status = $("grinder-modal-status");
    status.textContent = selected ? t("grinderModalSelected") : "";
    status.classList.toggle("show", selected);
    $("grinder-modal-select").textContent =
      t(selected ? "grinderModalDeselect" : "grinderModalSelect");
  }
  function openGrinderModal(id, trigger){
    var dialog = $("grinder-dialog");
    if (!dialog || !findGrinder(id)) return;
    grinderModalId = id;
    grinderModalTrigger = trigger || null;
    paintGrinderModal();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    $("grinder-modal-close").focus();
  }
  function closeGrinderModal(){
    var dialog = $("grinder-dialog");
    if (!dialog) return;
    if (dialog.open && typeof dialog.close === "function") dialog.close();
    else { dialog.removeAttribute("open"); restoreGrinderFocus(); }
  }
  function restoreGrinderFocus(){
    if (grinderModalTrigger && document.contains(grinderModalTrigger))
      grinderModalTrigger.focus();
    grinderModalTrigger = null;
  }
  function paintGrinder(){
    document.querySelectorAll("[data-grinder-select]").forEach(function(select){
      if (select.options.length === 1){
        GRINDERS.forEach(function(grinder){
          var option = document.createElement("option");
          option.value = grinder.id;
          option.textContent = grinder.name;
          select.appendChild(option);
        });
      }
      select.value = state.grinder || "";
    });
    var grinder = myGrinder();
    document.querySelectorAll("[data-grinder-note]").forEach(function(note){
      note.textContent = grinder
        ? t("settingsGrinderStart", grinderVars(grinder))
        : "";
    });
    var cards = document.getElementById("grinder-cards");
    if (cards){
      if (!cards.children.length){
        GRINDERS.forEach(function(g){
          var card = document.createElement("button");
          card.type = "button";
          card.className = "grinder-card";
          card.dataset.grinderCard = g.id;
          card.setAttribute("aria-pressed", "false");
          card.setAttribute("aria-haspopup", "dialog");
          var img = document.createElement("img");
          img.src = GRINDER_IMAGES[g.id] || "";
          img.alt = g.name;
          img.loading = "lazy";
          img.decoding = "async";
          var check = document.createElement("span");
          check.className = "grinder-card-check";
          check.setAttribute("aria-hidden", "true");
          check.textContent = "\u2713";
          var body = document.createElement("span");
          body.className = "grinder-card-body";
          var name = document.createElement("span");
          name.className = "grinder-card-name";
          name.textContent = g.name;
          var setting = document.createElement("span");
          setting.className = "grinder-card-setting";
          body.appendChild(name);
          body.appendChild(setting);
          card.appendChild(img);
          card.appendChild(check);
          card.appendChild(body);
          cards.appendChild(card);
        });
        cards.addEventListener("click", function(e){
          var card = e.target.closest("[data-grinder-card]");
          if (!card) return;
          /* Tapping a grinder enlarges it in a modal window over the
             page; choosing happens inside, X/backdrop/Esc just closes
             and leaves the page (and the choice) exactly as it was. */
          openGrinderModal(card.dataset.grinderCard, card);
        });
      }
      cards.querySelectorAll("[data-grinder-card]").forEach(function(card){
        var g = findGrinder(card.dataset.grinderCard);
        card.setAttribute("aria-pressed",
          state.grinder === card.dataset.grinderCard ? "true" : "false");
        var setting = card.querySelector(".grinder-card-setting");
        if (setting && g){
          setting.textContent = t("grinderCardStart", { setting: grinderSettingLabel(g) });
          card.setAttribute("aria-label", t("grinderCardAria",
            { model: g.name, setting: grinderSettingLabel(g) }));
        }
      });
    }
    var dialog = $("grinder-dialog");
    if (dialog && dialog.open) paintGrinderModal();
  }
  /* grinder modal controls: X, backdrop tap and Esc (native) close
     without changing anything; the button chooses/deselects. */
  (function(){
    var dialog = $("grinder-dialog");
    if (!dialog) return;
    $("grinder-modal-close").addEventListener("click", closeGrinderModal);
    dialog.addEventListener("click", function(event){
      if (event.target === dialog) closeGrinderModal();
    });
    dialog.addEventListener("close", restoreGrinderFocus);
    $("grinder-modal-select").addEventListener("click", function(){
      if (!findGrinder(grinderModalId)) return;
      state.grinder = state.grinder === grinderModalId ? "" : grinderModalId;
      paintGrinder();
      saveState();
      render(true);
      if (typeof paintPrep === "function") paintPrep();
      if (typeof paintRating === "function") paintRating();
      closeGrinderModal();
    });
  })();
  function paintSettings(){
    paintRatio();
    if (typeof paintGrinder === "function") paintGrinder();
    paintMode();
    if (typeof paintSound === "function" && typeof soundBtn !== "undefined" && soundBtn) paintSound();
    if (typeof paintPrePour === "function") paintPrePour();
    if (typeof paintGlass === "function") paintGlass();
    var title = $("header-page-title");
    if (title) title.textContent = t(pageTitleKey(currentPage));
    if (typeof paintBackupMeta === "function") paintBackupMeta();
  }
  function showPage(page, options){
    options = options || {};
    if (PAGES.indexOf(page) < 0) page = "home";
    currentPage = page;
    document.body.dataset.page = page;
    if (page === "recipes" && !state.customEnabled && !options.keepSource) setSource(true);
    if (page === "home" && state.customEnabled && !options.keepSource) setSource(false);
    if (page === "about") setAbout(true);
    document.querySelectorAll("[data-page-link]").forEach(function(el){
      if (el.dataset.pageLink === page) el.setAttribute("aria-current", "page");
      else if (el.closest(".drawer-nav") || el.closest(".mobile-nav")) el.removeAttribute("aria-current");
    });
    var mobileName = page === "home" ? "home" : page === "beans" || page === "cup" ? "beans"
      : page === "recipes" ? "recipes" : page === "settings" ? "settings" : "";
    if (typeof setMobileNavCurrent === "function") setMobileNavCurrent(mobileName);
    paintSettings();
    if (page === "cup") paintCup();
    if (page === "brew") updateBrewContext();
    if (!options.keepHash){
      try { history.replaceState(null, "", "#" + page); } catch(e){}
    }
    if (!options.keepScroll){
      try { window.scrollTo({ top: 0, behavior: "instant" }); }
      catch(e){ window.scrollTo(0, 0); }
      var main = document.querySelector(".wrap");
      if (main){
        main.classList.remove("page-enter");
        void main.offsetWidth;
        main.classList.add("page-enter");
      }
    }
    closeDrawer(true);
    /* The page is still remembered with the session state, but a
       fresh open always lands home regardless of it. */
    uiState.page = page;
    saveState();
  }
  function pageFromHash(){
    var hash = (window.location.hash || "").replace(/^#/, "");
    var legacy = { calculator:"home", schedule:"brew", timer:"brew" };
    return legacy[hash] || (PAGES.indexOf(hash) >= 0 ? hash : null);
  }
  document.querySelectorAll("[data-page-link]").forEach(function(el){
    el.addEventListener("click", function(event){
      event.preventDefault();
      var page = el.dataset.pageLink;
      if (page === "cup") openCupPage();
      else showPage(page);
    });
  });
  window.addEventListener("hashchange", function(){
    var page = pageFromHash();
    if (page && page !== currentPage){
      if (page === "cup") openCupPage();
      else showPage(page, { keepHash:true });
    }
  });

  var drawer = $("app-drawer"), drawerOverlay = $("drawer-overlay"), menuButton = $("menu-button");
  function openDrawer(){
    lastDrawerFocus = document.activeElement;
    drawer.classList.add("show");
    drawer.setAttribute("aria-hidden", "false");
    if ("inert" in drawer) drawer.inert = false;
    drawerOverlay.hidden = false;
    requestAnimationFrame(function(){ drawerOverlay.classList.add("show"); });
    menuButton.setAttribute("aria-expanded", "true");
    mobileSettingsToggle.setAttribute("aria-expanded", "true");
    setMobileNavCurrent("settings");
    paintSettings();
    setTimeout(function(){ $("drawer-close").focus(); }, 60);
  }
  function closeDrawer(silent){
    if (!drawer.classList.contains("show")) return;
    drawer.classList.remove("show");
    drawer.setAttribute("aria-hidden", "true");
    if ("inert" in drawer) drawer.inert = true;
    drawerOverlay.classList.remove("show");
    setTimeout(function(){ drawerOverlay.hidden = true; }, 260);
    menuButton.setAttribute("aria-expanded", "false");
    mobileSettingsToggle.setAttribute("aria-expanded", "false");
    if (!silent && lastDrawerFocus && lastDrawerFocus.focus) lastDrawerFocus.focus();
  }
  menuButton.addEventListener("click", openDrawer);
  $("drawer-close").addEventListener("click", function(){ closeDrawer(); });
  drawerOverlay.addEventListener("click", function(){ closeDrawer(); });
  document.addEventListener("keydown", function(event){
    if (event.key === "Escape" && drawer.classList.contains("show")) closeDrawer();
  });
  document.querySelectorAll("[data-theme-toggle]").forEach(function(btn){
    btn.addEventListener("click", function(){ themeBtn.click(); });
  });
  document.querySelectorAll("[data-sound-toggle]").forEach(function(btn){
    btn.addEventListener("click", function(){ soundBtn.click(); });
  });
  document.querySelectorAll("[data-setting-ratio]").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.ratio = Number(btn.dataset.settingRatio);
      paintRatio();
      render();
      paintCup();
    });
  });
  document.querySelectorAll("[data-grinder-select]").forEach(function(select){
    select.addEventListener("change", function(){
      state.grinder = findGrinder(select.value) ? select.value : "";
      if (state.grinder && prepEl && !prepEl.hidden)
        prepGrinderJustChosen = true;
      paintGrinder();
      saveState();
      /* refresh the grind tip and any visible suggestion in place,
         without disturbing a running timer */
      render(true);
      if (typeof paintPrep === "function") paintPrep();
      if (typeof paintRating === "function") paintRating();
    });
  });
  paintGrinder();
  document.querySelectorAll("[data-clear-data]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var box = btn.closest("section").querySelector("[data-clear-confirm]");
      if (box) box.hidden = false;
    });
  });
  document.querySelectorAll("[data-clear-cancel]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var box = btn.closest("[data-clear-confirm]");
      if (box) box.hidden = true;
    });
  });
  document.querySelectorAll("[data-clear-yes]").forEach(function(btn){
    btn.addEventListener("click", function(){
      if (typeof cancelAllPendingDeletes === "function")
        cancelAllPendingDeletes();
      beans = [];
      brewHistory = [];
      uiState = { scroll:{}, drafts:{} };
      selectedBeanId = null;
      beanDetailOpen = false;
      beanCaptureOpen = false;
      paintBeanCapture();
      langMode = "auto";
      onboarded = false;
      state.grams = 20; state.mode = "hot"; state.ratio = 15; state.sound = true;
      state.prePourAlert = true;
      state.grinder = ""; state.grinderPromptDone = false;
      state.customEnabled = false; state.custom = null;
      state.cup = sanitizeCup(null); state.activeBeanId = null;
      gramsInput.value = 20; gramsRange.value = 20;
      $("custom-fields").hidden = true;
      $("auto-fields").hidden = false;
      document.querySelectorAll("#source-segmented button").forEach(function(b){
        b.setAttribute("aria-pressed", b.dataset.source === "auto" ? "true" : "false");
      });
      try {
        var keys = [];
        for (var i = 0; i < memoryStore.length; i++)
          keys.push(memoryStore.key(i));
        keys.forEach(function(key){
          if (key && key.toLowerCase().indexOf("rashfa") >= 0)
            memoryStore.removeItem(key);
        });
      } catch(e){}
      if (deviceLang() !== lang) applyLanguage(deviceLang());
      persistBeans().catch(function(){}).then(function(){
        renderBeans();
        renderHistory();
        render();
        paintCup();
        try { memoryStore.removeItem("rashfa-v1"); } catch(e){}
        document.querySelectorAll("[data-clear-confirm]").forEach(function(box){ box.hidden = true; });
        document.querySelectorAll("[data-clear-status]").forEach(function(el){
          el.textContent = t("clearDataDone");
        });
        showPage("settings");
        if (typeof paintInstall === "function") paintInstall();
      });
    });
  });

  /* ---------- backup file (export / import) ----------
     Data protection first: one file holds everything (bags with
     photos, brew history and favorites, recipe, settings, my
     grinder) with a format version and export date inside it.
     Settings shows when the last backup was made; a calm reminder
     appears on the home page when data has no backup outside the
     app, grew since the last one, or the last one is a week old.
     Import always previews first: merge adds without deleting,
     replace swaps everything after auto-downloading a backup of
     the current data. */
  var APP_VERSION = "2027.1.3";
  var BACKUP_META_KEY = "rashfa-backup-meta";
  var pendingImport = null;
  var updateAvailableVersion = null;
  var updateDismissedVersion = null;
  function backupMeta(){
    try {
      var parsed = JSON.parse(memoryStore.getItem(BACKUP_META_KEY) || "{}");
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed : {};
    } catch(e){ return {}; }
  }
  function saveBackupMeta(meta){
    try { memoryStore.setItem(BACKUP_META_KEY, JSON.stringify(meta)); }
    catch(e){}
  }
  function dataCounts(){
    return {
      bags: beans.length,
      brews: brewHistory.length,
      photos: beans.filter(function(b){ return !!b.photo; }).length,
      favorites: brewHistory.filter(function(e){ return e.favorite; }).length
    };
  }
  function backupSignature(counts){
    return counts.bags + ":" + counts.brews + ":" + counts.photos
      + ":" + counts.favorites;
  }
  function formatBytes(bytes){
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
    return (Math.round(bytes / 104857.6) / 10) + " MB";
  }
  function daysSince(ts){
    var then = new Date(ts), now = new Date();
    var a = new Date(then.getFullYear(), then.getMonth(), then.getDate());
    var b = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((b - a) / 86400000);
  }
  function paintBackupMeta(){
    var meta = backupMeta();
    var counts = dataCounts();
    var lastText;
    if (!meta.lastExportAt) lastText = t("backupLastNever");
    else {
      var days = daysSince(meta.lastExportAt);
      var date = formatBeanDate(meta.lastExportAt, false);
      lastText = days <= 0 ? t("backupLastToday", { date: date })
        : days === 1 ? t("backupLastYesterday", { date: date })
        : t("backupLastDays", { n: days, date: date });
    }
    document.querySelectorAll("[data-backup-last]").forEach(function(el){
      el.textContent = lastText;
    });
    var size = 0;
    try { size = JSON.stringify(memoryStore.dump()).length; } catch(e){}
    document.querySelectorAll("[data-backup-size]").forEach(function(el){
      el.textContent = t("backupSize", { size: formatBytes(size),
        bags: counts.bags, brews: counts.brews });
    });
    document.querySelectorAll("[data-app-version]").forEach(function(el){
      el.textContent = t("appVersion", { version: APP_VERSION });
    });
  }
  function setBackupStatus(key, vars, isError){
    document.querySelectorAll("[data-backup-status]").forEach(function(el){
      el.textContent = key ? t(key, vars) : "";
      el.classList.toggle("error", !!isError);
    });
  }
  function downloadBackupFile(){
    saveState();
    persistBrewHistory();
    persistBeans().catch(function(){});
    var counts = dataCounts();
    var meta = backupMeta();
    meta.lastExportAt = Date.now();
    meta.lastExportSignature = backupSignature(counts);
    delete meta.dismissedSignature;
    saveBackupMeta(meta);
    var data = memoryStore.dump();
    data["rashfa-beans-v1"] = JSON.stringify(beans);
    data["rashfa-brews-v1"] = JSON.stringify(brewHistory);
    delete data["rashfa-brew-v1"]; /* a running timer is not backup data */
    delete data["rashfa-install-dismissed"];
    var payload = {
      app: "rashfa", version: 2, formatVersion: 2,
      appVersion: APP_VERSION,
      exportedAt: new Date(meta.lastExportAt).toISOString(),
      counts: counts,
      data: data
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)],
      { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    var day = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = "rashfa-backup-" + day + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
    paintBackupMeta();
    paintNotices();
    return payload;
  }
  function exportBackup(){
    downloadBackupFile();
    setBackupStatus("backupExported", null, false);
  }
  /* Calm home notices: backup reminder + update card. Neither ever
     appears over a running brew; the update card also waits while
     the prep checklist is open. */
  function brewInProgress(){
    return (typeof timer !== "undefined" && timer && timer.running)
      || !($("prep-checklist") && $("prep-checklist").hidden);
  }
  function noticeIcon(kind){
    var path = kind === "update"
      ? '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>'
      : '<path d="M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6z"/><path d="m9 12 2 2 4-4"/>';
    return '<span class="notice-icon" aria-hidden="true">'
      + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
      + 'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'
      + path + "</svg></span>";
  }
  function paintNotices(){
    var box = $("home-notices");
    if (!box) return;
    var cards = [];
    var counts = dataCounts();
    var meta = backupMeta();
    var signature = backupSignature(counts);
    var hasData = counts.bags > 0 || counts.brews > 0;
    var reminder = null;
    if (hasData && meta.dismissedSignature !== signature){
      if (!meta.lastExportAt)
        reminder = t("backupReminderNew",
          { bags: counts.bags, brews: counts.brews });
      else if (meta.lastExportSignature !== signature)
        reminder = t("backupReminderStale",
          { date: formatBeanDate(meta.lastExportAt, false) });
      else if (daysSince(meta.lastExportAt) >= 7)
        reminder = t("backupReminderOld",
          { n: daysSince(meta.lastExportAt) });
    }
    if (reminder){
      cards.push('<div class="notice-card" role="status">'
        + noticeIcon("backup")
        + '<div class="notice-copy"><b class="notice-title">'
        + escapeHtml(t("backupReminderTitle")) + '</b>'
        + '<span class="notice-detail">' + escapeHtml(reminder) + '</span>'
        + '<div class="notice-actions"><button type="button" '
        + 'class="btn primary" data-notice-backup>'
        + escapeHtml(t("backupExport")) + "</button></div></div>"
        + '<button type="button" class="notice-dismiss" '
        + 'data-notice-backup-dismiss aria-label="'
        + escapeHtml(t("backupReminderDismiss")) + '">×</button></div>');
    }
    if (updateAvailableVersion
        && updateAvailableVersion !== updateDismissedVersion
        && !brewInProgress()){
      var unsaved = hasData && (!meta.lastExportAt
        || meta.lastExportSignature !== signature);
      cards.push('<div class="notice-card" role="status">'
        + noticeIcon("update")
        + '<div class="notice-copy"><b class="notice-title">'
        + escapeHtml(t("updateTitle")) + '</b>'
        + '<span class="notice-detail">'
        + escapeHtml(t("updateDetail", { version: updateAvailableVersion }))
        + '</span><div class="notice-actions">'
        + '<button type="button" class="btn primary" data-notice-update>'
        + escapeHtml(t(unsaved ? "updateBackupFirst" : "updateNow"))
        + '</button><button type="button" class="btn" '
        + 'data-notice-update-later>' + escapeHtml(t("updateLater"))
        + "</button></div></div>"
        + '<button type="button" class="notice-dismiss" '
        + 'data-notice-update-dismiss aria-label="'
        + escapeHtml(t("updateDismiss")) + '">×</button></div>');
    }
    box.innerHTML = cards.join("");
    box.hidden = !cards.length;
  }
  (function(){
    var box = $("home-notices");
    if (!box) return;
    box.addEventListener("click", function(event){
      if (event.target.closest("[data-notice-backup]")){
        exportBackup();
        return;
      }
      if (event.target.closest("[data-notice-backup-dismiss]")){
        var meta = backupMeta();
        meta.dismissedSignature = backupSignature(dataCounts());
        saveBackupMeta(meta);
        paintNotices();
        return;
      }
      if (event.target.closest("[data-notice-update]")){
        if (brewInProgress()){ paintNotices(); return; }
        var counts = dataCounts();
        var meta2 = backupMeta();
        var unsaved = (counts.bags > 0 || counts.brews > 0)
          && (!meta2.lastExportAt
            || meta2.lastExportSignature !== backupSignature(counts));
        if (unsaved) downloadBackupFile();
        setTimeout(function(){ window.location.reload(); },
          unsaved ? 900 : 50);
        return;
      }
      if (event.target.closest("[data-notice-update-later]")
          || event.target.closest("[data-notice-update-dismiss]")){
        updateDismissedVersion = updateAvailableVersion;
        paintNotices();
      }
    });
  })();
  /* Update check: read this page's own version marker fresh (no
     cache) on open and on returning to the foreground. Silent on
     any failure — offline or sandboxed simply means no card. */
  function versionIsNewer(candidate, current){
    var a = String(candidate).split("."), b = String(current).split(".");
    for (var i = 0; i < Math.max(a.length, b.length); i++){
      var x = Number(a[i]) || 0, y = Number(b[i]) || 0;
      if (x !== y) return x > y;
    }
    return false;
  }
  function checkForUpdate(){
    if (!window.fetch || !/^https?:$/.test(window.location.protocol))
      return;
    fetch("index.html?rashfa-update-check=" + Date.now(), { cache: "no-store" })
      .then(function(res){ return res.ok ? res.text() : null; })
      .then(function(html){
        if (!html) return;
        var m = html.match(/name="rashfa-version" content="([^"]+)"/);
        if (m && versionIsNewer(m[1], APP_VERSION)){
          updateAvailableVersion = m[1];
          paintNotices();
        }
      }).catch(function(){});
  }
  document.addEventListener("visibilitychange", function(){
    if (!document.hidden){ checkForUpdate(); paintNotices(); }
  });
  function applyImportedState(raw){
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return;
    if (raw.langMode === "ar" || raw.langMode === "en" || raw.langMode === "auto")
      langMode = raw.langMode;
    onboarded = raw.onboarded === true;
    if (raw.grams != null && isFinite(Number(raw.grams)))
      state.grams = Math.max(5, Math.min(100, Math.round(Number(raw.grams) * 10) / 10));
    if (raw.mode === "hot" || raw.mode === "iced") state.mode = raw.mode;
    if ([14,15,16].indexOf(Number(raw.ratio)) >= 0) state.ratio = Number(raw.ratio);
    if (typeof raw.sound === "boolean") state.sound = raw.sound;
    if (typeof raw.prePourAlert === "boolean") state.prePourAlert = raw.prePourAlert;
    state.grinder = findGrinder(raw.grinder) ? raw.grinder : "";
    state.grinderPromptDone = raw.grinderPromptDone === true;
    if (typeof raw.glass === "boolean") state.glass = raw.glass;
    if (isFinite(Number(raw.glassLevel)))
      state.glassLevel = Math.max(0, Math.min(100, Math.round(Number(raw.glassLevel))));
    state.custom = sanitizeCustom(raw.custom);
    state.customEnabled = !!state.custom && !!raw.customEnabled;
    state.cup = sanitizeCup(raw.cup);
    state.activeBeanId = typeof raw.activeBeanId === "string" ? raw.activeBeanId : null;
    if (raw.ui && typeof raw.ui === "object" && !Array.isArray(raw.ui)){
      uiState = raw.ui;
      if (!uiState.scroll || typeof uiState.scroll !== "object") uiState.scroll = {};
      if (!uiState.drafts || typeof uiState.drafts !== "object") uiState.drafts = {};
    }
    if (raw.theme === "dark" || raw.theme === "light"){
      themeChosen = true;
      applyTheme(raw.theme);
    }
    gramsInput.value = state.grams;
    gramsRange.value = Math.max(10, Math.min(50, state.grams));
    if (state.custom) fillCustomForm();
    document.querySelectorAll("#source-segmented button").forEach(function(b){
      b.setAttribute("aria-pressed", (b.dataset.source === "custom") === state.customEnabled ? "true" : "false");
    });
    $("custom-fields").hidden = !state.customEnabled;
    $("auto-fields").hidden = state.customEnabled;
  }
  function parseBackupFile(parsed){
    var data = parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed.data && typeof parsed.data === "object" && !Array.isArray(parsed.data)
          ? parsed.data : parsed)
      : null;
    if (!data) return null;
    var clean = {};
    Object.keys(data).forEach(function(k){
      if (k.toLowerCase().indexOf("rashfa") !== 0) return;
      if (typeof data[k] === "string") clean[k] = data[k];
      else if (data[k] && typeof data[k] === "object")
        clean[k] = JSON.stringify(data[k]);
    });
    if (!Object.keys(clean).length) return null;
    function parseList(key, sanitize){
      try {
        var list = JSON.parse(clean[key] || "[]");
        return Array.isArray(list) ? list.map(sanitize).filter(Boolean) : [];
      } catch(e){ return []; }
    }
    var importedBeans = parseList("rashfa-beans-v1", sanitizeBean);
    var importedBrews = parseList("rashfa-brews-v1", sanitizeBrewEntry);
    /* brews that only live inside bags still count */
    var seen = {};
    importedBrews.forEach(function(e){ seen[e.id] = true; });
    importedBeans.forEach(function(bean){
      bean.brews.forEach(function(brew){
        if (!seen[brew.id]){
          seen[brew.id] = true;
          importedBrews.push({ id: brew.id, date: brew.date,
            beanId: bean.id, beanName: bean.name,
            taste: brew.taste, drain: brew.drain,
            strength: brew.strength || null, title: brew.title,
            favorite: brew.favorite, note: brew.note,
            totalTime: brew.totalTime, recipe: brew.recipe });
        }
      });
    });
    return {
      clean: clean,
      exportedAt: parsed.exportedAt || null,
      beans: importedBeans,
      brews: importedBrews,
      counts: {
        bags: importedBeans.length,
        brews: importedBrews.length,
        photos: importedBeans.filter(function(b){ return !!b.photo; }).length,
        favorites: importedBrews.filter(function(e){ return e.favorite; }).length
      }
    };
  }
  function refreshAfterImport(statusKey){
    loadBeans().then(function(){
      selectedBeanId = state.activeBeanId && findBean(state.activeBeanId)
        ? state.activeBeanId : (beans.length ? beans[0].id : null);
      beanDetailOpen = false;
      renderBeans();
      renderHistory();
      paintCup();
      updateBrewContext();
      applyLanguage(resolvedLang());
      saveState();
      paintBackupMeta();
      paintNotices();
      var counts = dataCounts();
      setBackupStatus(statusKey,
        { bags: counts.bags, brews: counts.brews }, false);
    });
  }
  function closeImportPreview(){
    pendingImport = null;
    var dialog = $("import-preview-dialog");
    if (dialog.open && typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }
  function openImportPreview(imp){
    pendingImport = imp;
    $("import-preview-sub").textContent = imp.exportedAt
      ? t("importPreviewSub",
          { date: formatBeanDate(imp.exportedAt, true) })
      : t("importPreviewSubNoDate");
    var cell = function(labelKey, value){
      return "<div><dt>" + escapeHtml(t(labelKey)) + "</dt><dd>"
        + value + "</dd></div>";
    };
    $("import-preview-counts").innerHTML =
      cell("importCountBags", imp.counts.bags)
      + cell("importCountBrews", imp.counts.brews)
      + cell("importCountPhotos", imp.counts.photos)
      + cell("importCountFavorites", imp.counts.favorites);
    var dialog = $("import-preview-dialog");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    setTimeout(function(){ $("import-merge").focus(); }, 50);
  }
  function importBackup(file){
    if (!file) return;
    var reader = new FileReader();
    reader.onerror = function(){ setBackupStatus("backupImportError", null, true); };
    reader.onload = function(){
      var parsed = null;
      try { parsed = JSON.parse(String(reader.result || "")); } catch(e){}
      var imp = parseBackupFile(parsed);
      if (!imp){
        setBackupStatus("backupImportError", null, true);
        return;
      }
      openImportPreview(imp);
    };
    reader.readAsText(file);
  }
  $("import-preview-close").addEventListener("click", closeImportPreview);
  $("import-cancel").addEventListener("click", closeImportPreview);
  $("import-preview-dialog").addEventListener("click", function(event){
    if (event.target === this) closeImportPreview();
  });
  $("import-merge").addEventListener("click", function(){
    var imp = pendingImport;
    closeImportPreview();
    if (!imp) return;
    /* merge: union of bags and brews, current settings untouched;
       a grinder from the file only fills an empty choice */
    beans = mergeBeanLists(beans, imp.beans);
    brewHistory = mergeBrewEntries([brewHistory, imp.brews]);
    try {
      var rawState = JSON.parse(imp.clean["rashfa-v1"] || "null");
      if (rawState){
        if (!state.grinder && findGrinder(rawState.grinder))
          state.grinder = rawState.grinder;
        if (!state.activeBeanId && rawState.activeBeanId
            && findBean(rawState.activeBeanId))
          state.activeBeanId = rawState.activeBeanId;
      }
    } catch(e){}
    editingBeanId = null;
    beanPhotoData = "";
    persistBeans().catch(function(){});
    persistBrewHistory();
    syncBrewHistory();
    refreshAfterImport("backupMerged");
  });
  $("import-replace").addEventListener("click", function(){
    var imp = pendingImport;
    closeImportPreview();
    if (!imp) return;
    var counts = dataCounts();
    var hadData = counts.bags > 0 || counts.brews > 0;
    if (hadData) downloadBackupFile(); /* safety copy first */
    memoryStore.load(imp.clean);
    beansImportReplace = true;
    editingBeanId = null;
    beanPhotoData = "";
    var importedState = null;
    try { importedState = JSON.parse(memoryStore.getItem("rashfa-v1") || "null"); }
    catch(e){}
    applyImportedState(importedState);
    loadBrewHistory();
    /* the file's export date is the last backup we know of */
    var meta = backupMeta();
    if (imp.exportedAt && !isNaN(new Date(imp.exportedAt).getTime()))
      meta.lastExportAt = new Date(imp.exportedAt).getTime();
    delete meta.dismissedSignature;
    saveBackupMeta(meta);
    refreshAfterImport(hadData ? "backupReplaced" : "backupImported");
  });
  document.querySelectorAll("[data-backup-export]").forEach(function(btn){
    btn.addEventListener("click", exportBackup);
  });
  document.querySelectorAll("[data-backup-import]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var box = btn.closest("section");
      var input = box ? box.querySelector("[data-backup-file]") : null;
      if (input) input.click();
    });
  });
  document.querySelectorAll("[data-backup-file]").forEach(function(input){
    input.addEventListener("change", function(){
      var file = input.files && input.files[0];
      input.value = "";
      importBackup(file);
    });
  });

  /* ---------- cup step ---------- */
  var TASTE_RATIO = { fruity:16, balanced:15, sweet:15, chocolatey:14,
                      floral:16, bright:16, full:14, light:16 };
  function tasteProfileLabel(taste){
    return t({ fruity:"tasteFruity", balanced:"tasteBalancedProfile", sweet:"tasteSweet",
               chocolatey:"tasteChocolatey", floral:"tasteFloral", bright:"tasteBright",
               full:"tasteFull", light:"tasteLightProfile" }[taste] || "tasteBalancedProfile");
  }
  function cupRatio(){ return TASTE_RATIO[state.cup.taste] || state.ratio || 15; }
  function syncCupFromCurrent(){
    var total = recipe ? recipe.total : Math.round(state.grams * state.ratio);
    state.cup.totalMl = Math.max(75, Math.min(1000, total || 250));
    state.cup.grams = Math.round(state.grams * 10) / 10;
    state.cup.mode = state.mode;
  }
  function openCupPage(bean){
    bean = bean || (selectedBeanId ? findBean(selectedBeanId) : null);
    if (bean){
      selectedBeanId = bean.id;
      state.activeBeanId = bean.id;
      if (bean.cupProfile) state.cup = sanitizeCup(bean.cupProfile);
      else if (bean.recipe){
        state.cup = sanitizeCup({
          unit: state.cup.unit, totalMl: bean.recipe.total || 250,
          grams: bean.recipe.grams || 20, mode: bean.recipe.mode || "hot",
          taste: state.cup.taste
        });
      } else syncCupFromCurrent();
    } else if (!state.activeBeanId) {
      syncCupFromCurrent();
    }
    showPage("cup");
    paintCup();
  }
  function cupNumbers(){
    var ratio = cupRatio(), cup = state.cup;
    if (cup.unit === "g"){
      cup.grams = Math.max(5, Math.min(100, Math.round(cup.grams * 10) / 10));
      cup.totalMl = Math.round(cup.grams * ratio);
    } else {
      cup.totalMl = Math.max(75, Math.min(1000, Math.round(cup.totalMl)));
      cup.grams = Math.round(cup.totalMl / ratio * 10) / 10;
    }
    var hot = cup.mode === "iced" ? Math.round(cup.totalMl / 2) : cup.totalMl;
    return { ratio:ratio, total:cup.totalMl, grams:cup.grams, hot:hot, ice:cup.totalMl - hot };
  }
  function paintCup(){
    var amount = $("cup-amount");
    if (!amount) return;
    var cup = state.cup, n = cupNumbers();
    var bean = selectedBeanId ? findBean(selectedBeanId)
      : state.activeBeanId ? findBean(state.activeBeanId) : null;
    $("cup-step-bean").textContent = bean ? bean.name : "—";
    $("cup-bean-line").textContent = bean
      ? t("cupWithBean", { name: bean.name }) : t("cupNoBean");
    document.querySelectorAll("[data-cup-unit]").forEach(function(btn){
      btn.setAttribute("aria-pressed", btn.dataset.cupUnit === cup.unit ? "true" : "false");
    });
    if (document.activeElement !== amount)
      amount.value = cup.unit === "g" ? n.grams : n.total;
    amount.step = cup.unit === "g" ? "0.5" : "10";
    amount.min = cup.unit === "g" ? "5" : "75";
    amount.max = cup.unit === "g" ? "100" : "1000";
    $("cup-amount-unit").textContent = cup.unit === "g" ? t("gramUnit") : t("ml");
    var derived = cup.unit === "g"
      ? t("cupDerivedG", { total:n.total, g:n.grams })
      : t("cupDerivedMl", { total:n.total, g:n.grams });
    if (cup.mode === "iced") derived += t("cupSplitIced", { hot:n.hot, ice:n.ice });
    $("cup-derived").innerHTML = derived;
    document.querySelectorAll("[data-cup-mode]").forEach(function(btn){
      btn.setAttribute("aria-pressed", btn.dataset.cupMode === cup.mode ? "true" : "false");
    });
    document.querySelectorAll("[data-cup-taste]").forEach(function(btn){
      btn.setAttribute("aria-pressed", btn.dataset.cupTaste === cup.taste ? "true" : "false");
    });
    $("cup-ratio-note").innerHTML =
      t("cupRatioNote", { taste:tasteProfileLabel(cup.taste), ratio:n.ratio });
    var fill = $("cup-fill"), steam = $("cup-steam");
    if (fill){
      var level = Math.max(.18, Math.min(.92, n.total / 500));
      var height = Math.round(112 * level);
      fill.setAttribute("y", String(134 - height));
      fill.setAttribute("height", String(height));
      fill.setAttribute("fill", cup.mode === "iced" ? "#8a5a33" : "#7a4320");
    }
    if (steam) steam.style.display = cup.mode === "iced" ? "none" : "";
  }
  function setCupAmount(value){
    value = Number(value);
    if (!isFinite(value)) return;
    if (state.cup.unit === "g") state.cup.grams = Math.max(5, Math.min(100, Math.round(value * 10) / 10));
    else state.cup.totalMl = Math.max(75, Math.min(1000, Math.round(value)));
    paintCup();
    saveState();
  }
  document.querySelectorAll("[data-cup-unit]").forEach(function(btn){
    btn.addEventListener("click", function(){
      cupNumbers();
      delete uiState.drafts["cup-amount"];
      state.cup.unit = btn.dataset.cupUnit;
      paintCup();
      saveState();
    });
  });
  $("cup-minus").addEventListener("click", function(){
    delete uiState.drafts["cup-amount"];
    setCupAmount(Number($("cup-amount").value) - (state.cup.unit === "g" ? 1 : 10));
  });
  $("cup-plus").addEventListener("click", function(){
    delete uiState.drafts["cup-amount"];
    setCupAmount(Number($("cup-amount").value) + (state.cup.unit === "g" ? 1 : 10));
  });
  $("cup-amount").addEventListener("input", function(){ setCupAmount(this.value); });
  $("cup-amount").addEventListener("blur", paintCup);
  document.querySelectorAll("[data-cup-mode]").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.cup.mode = btn.dataset.cupMode;
      paintCup();
      saveState();
    });
  });
  document.querySelectorAll("[data-cup-taste]").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.cup.taste = btn.dataset.cupTaste;
      paintCup();
      saveState();
    });
  });
  $("cup-back").addEventListener("click", function(){ showPage("beans"); });
  $("cup-brew").addEventListener("click", function(){
    var n = cupNumbers();
    state.grams = n.grams;
    state.mode = state.cup.mode;
    state.ratio = n.ratio;
    gramsInput.value = state.grams;
    gramsRange.value = Math.max(10, Math.min(50, Math.round(state.grams)));
    paintMode();
    paintRatio();
    setSource(false);
    var bean = selectedBeanId ? findBean(selectedBeanId)
      : state.activeBeanId ? findBean(state.activeBeanId) : null;
    if (bean){
      state.activeBeanId = bean.id;
      bean.cupProfile = sanitizeCup(state.cup);
      bean.recipe = currentRecipeSnapshot();
      bean.updatedAt = Date.now();
      saveBeansAndRender(t("beanRecipeSaved", { name: bean.name })).catch(function(){});
    }
    saveState();
    updateBrewContext();
    showPage("brew");
  });
  function updateBrewContext(){
    var box = $("brew-context");
    if (!box) return;
    var bean = state.activeBeanId ? findBean(state.activeBeanId)
      : selectedBeanId ? findBean(selectedBeanId) : null;
    if (!bean && currentPage !== "brew"){ box.className = "brew-context"; box.innerHTML = ""; return; }
    var current = recipe || compute();
    var ratio = current.grams > 0 ? Math.round(current.total / current.grams * 10) / 10 : state.ratio;
    box.className = "brew-context show";
    box.innerHTML = "<b>" + escapeHtml(bean ? t("brewContextBean", { name: bean.name }) : t("navBrew")) + "</b> " +
      "<span>" + escapeHtml(t("brewContextCup", {
        size:current.total, mode:current.ice > 0 ? t("cupIced") : t("cupHot"),
        taste:tasteProfileLabel(state.cup.taste), ratio:ratio
      })) + "</span>";
  }

  /* ---------- on-device bag OCR ----------
     The photo never leaves the browser. Native TextDetector is tried
     first where available; otherwise Tesseract.js (Arabic + English)
     is lazy-loaded and runs in a worker on this device. Only the OCR
     library/language files download, on first use. */
  var ocrToken = 0;
  var ocrScriptPromise = null;
  var OCR_FIELDS = {
    name:"bean-name", roastery:"bean-roastery", origin:"bean-origin",
    process:"bean-process", roastDate:"bean-roast-date",
    weight:"bean-weight", flavorNotes:"bean-flavor"
  };
  function resetOcrState(){
    ocrToken++;
    var box = $("ocr-status");
    if (box) box.hidden = true;
    var raw = $("ocr-raw");
    if (raw) raw.hidden = true;
    var retake = $("ocr-retake");
    if (retake) retake.hidden = true;
    document.querySelectorAll("[data-ocr-field]").forEach(function(field){
      field.classList.remove("ocr-auto", "ocr-missing", "ocr-uncertain");
    });
    document.querySelectorAll("[data-ocr-badge]").forEach(function(badge){
      badge.className = "ocr-badge";
      badge.textContent = "";
    });
    Object.keys(OCR_FIELDS).forEach(function(key){
      var input = $(OCR_FIELDS[key]);
      if (input) delete input.dataset.userEdited;
    });
  }
  Object.keys(OCR_FIELDS).forEach(function(key){
    var input = $(OCR_FIELDS[key]);
    if (input) input.addEventListener("input", function(){ input.dataset.userEdited = "1"; });
  });
  function setOcrStatus(kind, title, text, progress){
    var box = $("ocr-status");
    box.hidden = false;
    $("ocr-status-title").textContent = title || "";
    $("ocr-status-text").textContent = text || "";
    var barWrap = $("ocr-progress"), bar = $("ocr-progress-bar");
    if (kind === "reading"){
      barWrap.hidden = false;
      bar.style.width = Math.max(4, Math.min(100, progress || 4)) + "%";
    } else {
      barWrap.hidden = true;
      bar.style.width = "0";
    }
  }
  function normalizeOcrDigits(text){
    return String(text || "")
      .replace(/[٠-٩]/g, function(d){ return "٠١٢٣٤٥٦٧٨٩".indexOf(d); })
      .replace(/[۰-۹]/g, function(d){ return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); });
  }
  function cleanOcrLine(line){
    return normalizeOcrDigits(line).replace(/[|•·_~^]+/g, " ")
      .replace(/\s+/g, " ").replace(/^[\s\-–—:;,.،]+|[\s\-–—:;,.،]+$/g, "").trim();
  }
  // Loose Arabic matching: hamza/taa-marbuta/alef-maqsura variants and
  // diacritics on bag labels should not stop a keyword from matching.
  function normalizeArMatch(text){
    return normalizeOcrDigits(text || "").toLowerCase()
      .replace(/[ً-ٰٟـ]/g, "")
      .replace(/[إأآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي");
  }
  function ocrLetterCount(text){
    var m = String(text || "").match(/[A-Za-zÀ-ÖØ-öø-ÿ\u0600-\u06FF]/g);
    return m ? m.length : 0;
  }
  // A line worth trusting as words: mostly letters, few symbols, and
  // not read with very low confidence. This is what rejects readings
  // like "% 2s = 1" instead of putting them in the bean-name field.
  function ocrLineIsWords(text, confidence){
    var compact = String(text || "").replace(/\s+/g, "");
    if (!compact) return false;
    var letters = ocrLetterCount(compact);
    var digits = (compact.match(/\d/g) || []).length;
    var symbols = compact.length - letters - digits;
    if (letters < 3) return false;
    if (letters / compact.length < 0.5) return false;
    if (symbols > Math.max(2, letters / 2)) return false;
    if (confidence && confidence > 0 && confidence < 35) return false;
    return true;
  }
  function titleCaseOcr(text){
    if (!/[A-Za-z]/.test(text) || /[a-z]/.test(text)) return text;
    return text.toLowerCase().replace(/\b[a-z]/g, function(c){ return c.toUpperCase(); });
  }
  function parseOcrDate(text){
    var months = { jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12,
      january:1,february:2,march:3,april:4,june:6,july:7,august:8,september:9,october:10,november:11,december:12,
      "يناير":1,"فبراير":2,"مارس":3,"أبريل":4,"ابريل":4,"مايو":5,"يونيو":6,"يوليو":7,"أغسطس":8,"اغسطس":8,"سبتمبر":9,"أكتوبر":10,"اكتوبر":10,"نوفمبر":11,"ديسمبر":12 };
    function valid(y,m,d){
      y = Number(y); m = Number(m); d = Number(d);
      if (y < 100) y += 2000;
      if (y < 2015 || y > new Date().getFullYear() + 1 || m < 1 || m > 12 || d < 1 || d > 31) return "";
      var dt = new Date(y, m - 1, d);
      if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return "";
      return y + "-" + String(m).padStart(2,"0") + "-" + String(d).padStart(2,"0");
    }
    var m;
    if ((m = text.match(/\b(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})\b/))) return valid(m[1],m[2],m[3]);
    if ((m = text.match(/\b(\d{1,2})[-/.](\d{1,2})[-/.](20\d{2}|\d{2})\b/))){
      var a = Number(m[1]), b = Number(m[2]);
      // Bag labels here use day/month/year; only swap when day-first is impossible.
      return b > 12 ? valid(m[3],a,b) : valid(m[3],b,a);
    }
    var lower = text.toLowerCase();
    var monthPattern = Object.keys(months).join("|");
    var re1 = new RegExp("\\b(\\d{1,2})\\s+(" + monthPattern + ")\\.?\\s+(20\\d{2})\\b", "i");
    if ((m = lower.match(re1))) return valid(m[3], months[m[2].toLowerCase()], m[1]);
    var re2 = new RegExp("\\b(" + monthPattern + ")\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?[, ]+(20\\d{2})\\b", "i");
    if ((m = lower.match(re2))) return valid(m[3], months[m[1].toLowerCase()], m[2]);
    var re3 = new RegExp("\\b(" + monthPattern + ")\\.?\\s+(20\\d{2})\\b", "i");
    if ((m = lower.match(re3))) return valid(m[2], months[m[1].toLowerCase()], 1);
    if ((m = text.match(/\b(0?[1-9]|1[0-2])[-/.](20\d{2})\b/))) return valid(m[2], m[1], 1);
    return "";
  }
  function extractBeanInfo(rawText, ocrLines){
    var text = normalizeOcrDigits(rawText || "");
    var allLines = (ocrLines && ocrLines.length ? ocrLines : text.split(/\r?\n/))
      .map(function(line, idx){
        if (typeof line === "string") return { text:cleanOcrLine(line), height:0, confidence:0, idx:idx };
        return { text:cleanOcrLine(line.text || ""),
                 height:line.bbox ? Math.max(0, line.bbox.y1 - line.bbox.y0) : (line.height || 0),
                 confidence:Number(line.confidence) || 0, idx:idx };
      }).filter(function(line){ return line.text.length >= 2; });
    // Word-like lines only for names/notes; dates and weights are
    // pulled from every line by their own patterns below.
    var lines = allLines.filter(function(l){ return ocrLineIsWords(l.text, l.confidence); });
    var joined = lines.map(function(l){ return l.text; }).join("\n");
    var joinedNorm = normalizeArMatch(joined);
    var lower = joined.toLowerCase();
    var out = {};

    // Dictionary matching helpers. A known coffee word is evidence
    // by itself, so process/flavour scans below run over every OCR
    // line — including short or low-confidence small print that the
    // word-like filter above rejects — while symbol garbage such as
    // "% 2s = 1" still matches nothing. One wrong letter is allowed
    // (مجففة read as محففة, natural as naturai); short words like
    // dry/wet must match exactly.
    function ocrTokens(text){
      return normalizeArMatch(text).split(/[^a-z0-9\u0600-\u06FF]+/)
        .filter(function(tok){ return tok.length >= 2; });
    }
    function editDistance(a, b){
      if (Math.abs(a.length - b.length) > 1) return 2;
      var prev = [], i, j;
      for (j=0;j<=b.length;j++) prev[j] = j;
      for (i=1;i<=a.length;i++){
        var cur = [i];
        for (j=1;j<=b.length;j++)
          cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1,
                            prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
        prev = cur;
      }
      return prev[b.length];
    }
    function tokenMatchesWord(token, word, strictFlavour){
      var w = normalizeArMatch(word);
      if (token === w) return true;
      // Arabic prefixes glue onto the word: وخوخ، الياسمين، والمغسولة.
      if (/[\u0600-\u06FF]/.test(w)){
        var bare = token.replace(/^وال/, "").replace(/^ال/, "").replace(/^و/, "");
        w = w.replace(/^ال/, "");
        if (bare === w) return true;
        token = bare;
      }
      // Common OCR digit-for-letter swaps inside a word.
      var fixed = token.replace(/0/g, "o").replace(/1/g, "l")
        .replace(/5/g, "s").replace(/rn/g, "m");
      if (fixed === w) return true;
      // Flavour words match strictly when short: "space" (as in the
      // café name Space Coffee) is one letter from "spice" and
      // "date" from "dates", so a one-letter fuzzy match on a
      // five-letter flavour invents notes that are not on the bag.
      var minFuzzy = /[\u0600-\u06FF]/.test(w) ? 4 : (strictFlavour ? 6 : 5);
      return w.length >= minFuzzy && editDistance(fixed, w) <= 1;
    }
    function textHasWord(text, word, strictFlavour){
      var w = normalizeArMatch(word);
      if (w.indexOf(" ") >= 0)
        return normalizeArMatch(text).indexOf(w) >= 0;
      var tokens = ocrTokens(text);
      for (var i=0;i<tokens.length;i++){
        if (tokenMatchesWord(tokens[i], w, strictFlavour)) return true;
        // A word split in two by OCR ("natur al") still counts.
        if (i + 1 < tokens.length &&
            tokenMatchesWord(tokens[i] + tokens[i + 1], w, strictFlavour)) return true;
      }
      return false;
    }
    function textHasAnyWord(text, words){
      for (var i=0;i<words.length;i++)
        if (textHasWord(text, words[i])) return true;
      return false;
    }
    // A café/roastery brand line ("Space Coffee", "محمصة سبيس",
    // "كوفي سبيس", "Space Café"). Brand classification wins over
    // flavour notes and bean name: such a line goes to the roastery
    // field and never into الإيحاءات, which are flavours only
    // (فواكه، عسل، شوكولاتة…).
    function isBrandLine(text){
      return /\bcoffee\b|\bcafe\b|café|roastery|roasters|roasted by|قهوه|كوفي|محمصه|محمصات|كافيه|مقهي/
        .test(normalizeArMatch(text));
    }

    // Values of a labelled field, in reading order: after the label
    // on the same line, before it (RTL labels often OCR in reverse
    // order), or on the next line when the label stands alone.
    // Every label line yields a candidate, so one unreadable label
    // does not hide a readable one further down the bag.
    var nextLabelRe = /\b(roastery|roasted by|origin|process|tasting notes?|flavou?r|notes?|profile|roast(?:ed)?(?: date)?|net weight|weight)\b|المحمصه|المنشا|المعالجه|ايحاءات|نكهات|الطعم|تاريخ التحميص|التحميص|الوزن/i;
    function labelledCandidates(labelRe){
      var found = [];
      for (var i=0;i<allLines.length;i++){
        var line = allLines[i];
        if (!labelRe.test(line.text) &&
            !labelRe.test(normalizeArMatch(line.text))) continue;
        var after = line.text
          .replace(new RegExp("^.*?(" + labelRe.source + ")\\s*[:\\-–—،,]?\\s*", "i"), "").trim();
        if (after === line.text) after = "";
        var before = line.text
          .replace(new RegExp("\\s*[:\\-–—،,]?\\s*(" + labelRe.source + ").*$", "i"), "").trim();
        if (before === line.text) before = "";
        var sameLine = [];
        [after, before].forEach(function(value){
          var cut = value.search(nextLabelRe);
          if (cut > 0) value = value.slice(0, cut).trim();
          value = value.replace(/^[\s:\-–—،,]+|[\s:\-–—،,]+$/g, "").trim();
          // A leftover article ("ال" from النكهات) is not a value.
          if (value.length >= 2 &&
              !/^(ال|the|a|an|of)$/i.test(normalizeArMatch(value)))
            sameLine.push(value);
        });
        sameLine.forEach(function(value){
          found.push({ value:value, idx:line.idx, confidence:line.confidence });
        });
        if (!sameLine.length){
          var next = allLines[i + 1];
          if (next && !nextLabelRe.test(normalizeArMatch(next.text)))
            found.push({ value:next.text, idx:next.idx, confidence:next.confidence });
        }
      }
      return found;
    }
    function labelledValue(labelRe){
      var candidates = labelledCandidates(labelRe);
      for (var i=0;i<candidates.length;i++){
        var c = candidates[i];
        if (ocrLineIsWords(c.value, c.confidence)) return c.value;
      }
      return "";
    }

    // Roast date: prefer a labelled date (same or next line); ignore
    // expiry/best-before lines.
    var dateLines = allLines.filter(function(l){
      return !/expiry|expire|best before|use by|انتهاء|صلاحيه|يفضل قبل/i.test(normalizeArMatch(l.text));
    });
    for (var di=0; di<dateLines.length && !out.roastDate; di++){
      if (/roast|تحميص/i.test(normalizeArMatch(dateLines[di].text))){
        var labelled = parseOcrDate(dateLines[di].text) ||
          (dateLines[di + 1] ? parseOcrDate(dateLines[di + 1].text) : "");
        if (labelled) out.roastDate = labelled;
      }
    }
    if (!out.roastDate){
      for (var dj=0; dj<dateLines.length; dj++){
        var d = parseOcrDate(dateLines[dj].text);
        if (d){ out.roastDate = d; break; }
      }
    }

    // Weight: plausible bag sizes, prefer net-weight labels.
    var weightMatches = [];
    allLines.forEach(function(l){
      var re = /(\d+(?:[.,]\d+)?)\s*(kg|kgs|kilograms?|oz|ounces?|g|grams?|gr|كجم|كيلو(?:جرام|غرام)?|جرام|غرام|غ)(?![A-Za-z])/gi, m;
      while ((m = re.exec(l.text))){
        var value = Number(m[1].replace(",", "."));
        var unit = m[2].toLowerCase();
        var grams = /kg|kilo|كجم|كيلو/.test(unit) ? value * 1000
          : /oz|ounce/.test(unit) ? value * 28.35 : value;
        if (grams >= 50 && grams <= 5000)
          weightMatches.push({ grams:Math.round(grams),
            labelled:/net|weight|الوزن|وزن/i.test(normalizeArMatch(l.text)) });
      }
    });
    weightMatches.sort(function(a,b){ return (b.labelled - a.labelled) || (a.grams - b.grams); });
    if (weightMatches.length)
      out.weight = weightMatches[0].grams >= 1000
        ? (weightMatches[0].grams / 1000) + (lang === "ar" ? " كجم" : " kg")
        : weightMatches[0].grams + (lang === "ar" ? " جرام" : " g");

    // Flavour dictionary first: the process scan uses it to avoid
    // reading "honey" in a tasting-notes line as a honey process.
    var flavourWords = ["jasmine","peach","honey","chocolate","cocoa","caramel","citrus","lemon","orange",
      "berry","berries","blueberry","strawberry","raspberry","blackberry","vanilla","hazelnut","almond","apple","grape",
      "mango","apricot","plum","cherry","floral","flowers","rose","bergamot","pineapple","melon","fig","dates","spice","spices",
      "nutty","nuts","black tea","stone fruit","tropical","passion fruit","papaya","guava","lychee","molasses",
      "brown sugar","toffee","walnut","cinnamon","cardamom","lavender","hibiscus","tamarind","raisin","pear","kiwi",
      "grapefruit","lime","mandarin","nectarine","blackcurrant","redcurrant","cranberry","pomegranate","coconut",
      "biscuit","butter","cream","milk chocolate","dark chocolate","white chocolate","sugarcane","panela","maple","yuzu",
      "ياسمين","خوخ","عسل","شوكولاتة","كاكاو","كراميل","حمضيات","ليمون","برتقال","توت","فانيليا","بندق",
      "لوز","تفاح","عنب","مانجو","مشمش","برقوق","كرز","زهري","زهور","ورد","أناناس","بطيخ","تين","تمر","مكسرات",
      "شاي أسود","برغموت","فواكه","بابايا","جوافة","ليتشي","قرفة","هيل","خزامى","كركديه","زبيب","سكر بني",
      "كمثرى","كيوي","جريب فروت","لايم","يوسفي","نكتارين","رمان","جوز الهند","بسكويت","زبدة","كريمة","قصب السكر","قيقب","بهارات",
      "فراولة","فستق","جوز","يوزو","زهر"];
    function flavourMatches(line){
      // Brand words are not flavours, and must not fuzzy-match one
      // either ("coffee" is one letter from "toffee").
      var scrubbed = String(line || "")
        .replace(/\b(coffee|cafe|café|roastery|roasters)\b/gi, " ")
        .replace(/قهوة|قهوه|كوفي|محمصة|محمصه|كافيه|مقهى|مقهي/g, " ");
      return flavourWords.filter(function(w){ return textHasWord(scrubbed, w, true); });
    }
    var flavourLabelRe = /tasting notes?|flavou?r(?:\s*(?:notes?|profile))?|cup profile|in the cup|notes?|الإيحاءات|الايحاءات|إيحاءات|ايحاءات|إيحاء|ايحاء|نكهات|نكهة|ملاحظات التذوق|وصف الطعم|الطعم|مذاق/i;
    function isFlavourLine(text){
      return flavourLabelRe.test(text) ||
        flavourLabelRe.test(normalizeArMatch(text)) ||
        flavourMatches(text).length >= 2;
    }

    // Process: labelled value first, then a standalone process word
    // on its own line, then keywords anywhere except tasting-notes
    // lines (where "honey" is a flavour, not a process). Synonyms
    // cover how bags actually print it, with or without a label.
    var processes = [
      { value: lang === "ar" ? "لاهوائية" : "Anaerobic",
        words: ["anaerobic", "لاهوائية", "لاهوائي"] },
      { value: lang === "ar" ? "نقع كربوني" : "Carbonic maceration",
        words: ["carbonic maceration", "carbonic", "كربونية", "كربوني"] },
      { value: lang === "ar" ? "تقشير رطب" : "Wet-hulled",
        words: ["wet hulled", "wet-hulled", "giling basah", "تقشير رطب"] },
      { value: lang === "ar" ? "نصف مغسولة" : "Semi-washed",
        words: ["semi washed", "semi-washed", "نصف مغسولة", "نصف مغسول"] },
      { value: lang === "ar" ? "عسلية" : "Honey",
        words: ["honey process", "honey", "عسلية", "عسلي"] },
      { value: lang === "ar" ? "مغسولة" : "Washed",
        words: ["washed", "wet process", "wet", "مغسولة", "مغسول"] },
      { value: lang === "ar" ? "مجففة" : "Dried",
        words: ["sun dried", "sun-dried", "dried", "dry",
                "مجففة", "مجفف", "تجفيف", "جافة", "جاف"] },
      { value: lang === "ar" ? "طبيعية" : "Natural",
        words: ["pulped natural", "natural", "طبيعية", "طبيعي"] },
      { value: lang === "ar" ? "مخمرة" : "Fermented",
        words: ["fermented", "fermentation", "تخمير", "مخمرة", "مخمر"] }
    ];
    function matchProcess(haystack){
      for (var i=0;i<processes.length;i++)
        if (textHasAnyWord(haystack, processes[i].words)) return processes[i].value;
      return "";
    }
    // "Anaerobic honey" / «عسلية لاهوائية» keeps both halves.
    function matchProcessList(haystack){
      var hits = [];
      processes.forEach(function(p, i){
        if (textHasAnyWord(haystack, p.words)) hits.push(i);
      });
      // Semi-washed / wet-hulled already contain the washed idea.
      if (hits.indexOf(2) >= 0 || hits.indexOf(3) >= 0)
        hits = hits.filter(function(i){ return i !== 5; });
      return hits.slice(0, 2).map(function(i){ return processes[i].value; }).join(" ");
    }
    var processLabelRe = /process(?:ing)?(?:\s*method)?|المعالجة|معالجة|طريقة المعالجة/i;
    var processCandidates = labelledCandidates(processLabelRe);
    for (var pci=0; pci<processCandidates.length && !out.process; pci++){
      var pc = processCandidates[pci];
      if (isBrandLine(pc.value)) continue;
      out.process = matchProcessList(pc.value) ||
        (ocrLineIsWords(pc.value, 0) && pc.value.length <= 40 ? titleCaseOcr(pc.value) : "");
      if (!out.process) delete out.process;
    }
    if (!out.process){
      var standalone = allLines.filter(function(l, li){
        var prev = allLines[li - 1];
        var afterFlavourLabel = prev &&
          (flavourLabelRe.test(prev.text) ||
           flavourLabelRe.test(normalizeArMatch(prev.text)));
        return ocrTokens(l.text).length <= 4 && matchProcess(l.text) &&
               !isFlavourLine(l.text) && !afterFlavourLabel && !isBrandLine(l.text);
      })[0];
      if (standalone) out.process = matchProcessList(standalone.text);
    }
    if (!out.process){
      var processText = allLines.filter(function(l){
        return !isFlavourLine(l.text) && !isBrandLine(l.text);
      }).map(function(l){ return l.text; }).join("\n");
      out.process = matchProcess(processText) || undefined;
      if (!out.process) delete out.process;
    }

    // Origin: country (+ region when present), matched loosely in
    // Arabic and English; a labelled value is the fallback.
    var origins = [
      ["Ethiopia","إثيوبيا",["Guji","Yirgacheffe","Sidamo","Hambela","Shakiso","Limu","Jimma","قوجي","غوجي","يرغاتشيف","يرقاتشيف","سيدامو","هامبيلا","شاكيسو","ليم"]],
      ["Colombia","كولومبيا",["Huila","Narino","Nariño","Antioquia","Cauca","ويلا","نارينيو"]],
      ["Brazil","البرازيل",["Cerrado","Mogiana","Sul de Minas","سيرادو"]],
      ["Kenya","كينيا",["Nyeri","Kirinyaga","Kiambu","نيري"]],
      ["Rwanda","رواندا",[]],["Burundi","بوروندي",[]],
      ["Yemen","اليمن",["Haraz","حراز","مطر"]],
      ["Guatemala","غواتيمالا",["Antigua","Huehuetenango","أنتيغوا"]],
      ["Costa Rica","كوستاريكا",["Tarrazu","Tarrazú","تارازو"]],
      ["Panama","بنما",["Boquete","بوكيتي"]],
      ["Indonesia","إندونيسيا",["Sumatra","Java","Gayo","سومطرة","جاوة","غايو"]],
      ["Honduras","هندوراس",[]],["Peru","بيرو",[]],["Mexico","المكسيك",[]],
      ["India","الهند",[]],["Vietnam","فيتنام",[]],["Uganda","أوغندا",[]],
      ["Tanzania","تنزانيا",[]],["El Salvador","السلفادور",[]],
      ["Nicaragua","نيكاراغوا",[]],["Bolivia","بوليفيا",[]],["Ecuador","الإكوادور",[]],
      ["Saudi Arabia","السعودية",["Jazan","جازان","خولاني"]],["Oman","عُمان",[]]
    ];
    var originLabelledText = labelledValue(/origin|country|بلد المنش[اأ]|المنش[اأ]|منش[اأ]/i);
    var originScope = originLabelledText || joined;
    for (var oi=0; oi<origins.length; oi++){
      var countryEn = origins[oi][0], countryAr = origins[oi][1], regions = origins[oi][2];
      // Whole-word matching: substring matching reads the region
      // ليم (Limu) inside اليمن/ليمون and invents an origin.
      var region = regions.filter(function(r){
        return textHasWord(originScope, r);
      })[0];
      if (textHasWord(originScope, countryEn) ||
          textHasWord(originScope, countryAr) || region){
        var country = lang === "ar" ? countryAr : countryEn;
        out.origin = region && normalizeArMatch(region) !== normalizeArMatch(country)
          ? country + " — " + titleCaseOcr(region) : country;
        break;
      }
    }
    if (!out.origin && originLabelledText && originLabelledText.length <= 48 &&
        !isBrandLine(originLabelledText))
      out.origin = titleCaseOcr(originLabelledText);

    // Roastery/café brand FIRST, before flavour notes and bean
    // name, so brand classification wins: "roasted by X", a brand
    // line naming a roastery/café ("Copper Roastery", "محمصة كوبر",
    // "Space Café", "كوفي سبيس"), a lone label with the name under
    // it, or a brand line with Coffee/قهوة ("Space Coffee"). Such
    // a line is the café/roastery name, never tasting notes.
    function brandSegment(text){
      var m = String(text || "").match(
        /[A-Za-zÀ-ÖØ-öø-ÿ][\w'’-]*(?:\s+[A-Za-zÀ-ÖØ-öø-ÿ][\w'’-]*)*\s+(?:Coffee|Café|Cafe|Roastery|Roasters)(?:\s+(?:Coffee|Café|Cafe|Roastery|Roasters))*\b/i);
      if (m) return m[0].trim();
      m = String(text || "").match(
        /(?:محمصة|محمصه|كافيه|مقهى|مقهي|كوفي)\s+[\u0600-\u06FF]+(?:\s+[\u0600-\u06FF]+)?/);
      if (m) return m[0].trim();
      m = String(text || "").match(
        /[\u0600-\u06FF]+(?:\s+[\u0600-\u06FF]+)?\s+(?:قهوة|قهوه|كوفي|كافيه)\b/);
      return m ? m[0].trim() : "";
    }
    var roasteryBy = labelledValue(/roasted by|roastery\s*:|cafe\s*:|café\s*:|المحمص[ةه]\s*:|محمص[ةه]\s*:|الكافيه\s*:|كافيه\s*:|المقهى\s*:|مقهى\s*:/i);
    if (roasteryBy && roasteryBy.length <= 60 && !isFlavourLine(roasteryBy))
      out.roastery = titleCaseOcr(roasteryBy);
    if (!out.roastery){
      var brandLine = lines.filter(function(l){
        var norm = normalizeArMatch(l.text);
        return /roastery|roasters|محمصه|كافيه|مقهي|\bcafe\b|café|كوفي/.test(norm) &&
               ocrLetterCount(l.text) >= 5 && l.text.length <= 60 &&
               !/^(roastery|roasters|cafe|café|المحمصه|محمصه|الكافيه|كافيه|المقهي|مقهي|كوفي)$/.test(norm.trim()) &&
               !/tasting|flavou?r|notes|ايحاءات|نكهات/.test(norm);
      })[0];
      if (brandLine)
        out.roastery = titleCaseOcr(brandSegment(brandLine.text) ||
          brandLine.text.replace(/^roasted by\s+/i, "")
            .replace(/^(roastery|cafe|café)\s*:\s*/i, ""));
    }
    if (!out.roastery){
      var loneLabel = lines.filter(function(l){
        return /^(roastery|roasters|cafe|café|المحمصه|محمصه|الكافيه|كافيه|المقهي|مقهي)$/
          .test(normalizeArMatch(l.text).trim());
      })[0];
      if (loneLabel){
        var after = lines[lines.indexOf(loneLabel) + 1];
        if (after && after.text.length <= 60 && !isFlavourLine(after.text) &&
            flavourMatches(after.text).length < 2)
          out.roastery = titleCaseOcr(after.text);
      }
    }
    if (!out.roastery){
      for (var bli=0; bli<lines.length && !out.roastery; bli++){
        var bl = lines[bli], blNorm = normalizeArMatch(bl.text);
        if (!isBrandLine(bl.text)) continue;
        if (/specialty|مختصه|whole bean|beans|حبوب|freshly|ground|مطحون/.test(blNorm)) continue;
        if (/^(coffee|bean) name|اسم البن|اسم المحصول/.test(blNorm)) continue;
        var segment = brandSegment(bl.text);
        var candidate = segment ||
          (bl.text.length <= 42 &&
           !/tasting|flavou?r|notes|ايحاءات|نكهات|process|معالجه|origin|منشا|net weight|الوزن|تاريخ/.test(blNorm)
             ? bl.text : "");
        if (!candidate || ocrLetterCount(candidate) < 7) continue;
        if (/specialty|مختصه|whole bean|beans|حبوب/.test(normalizeArMatch(candidate))) continue;
        if (flavourMatches(candidate).length >= 2 &&
            !/roastery|roasters|محمصه|كافيه|مقهي|\bcafe\b|café/.test(normalizeArMatch(candidate)))
          continue;
        if (out.origin &&
            normalizeArMatch(candidate).indexOf(normalizeArMatch(out.origin.split(" — ")[0])) >= 0)
          continue;
        out.roastery = titleCaseOcr(candidate);
      }
    }

    // Flavour notes (الإيحاءات): flavours only — فواكه، عسل،
    // شوكولاتة، ياسمين… Labelled value (same line, reversed RTL
    // order, or the line below — joined with a wrapped
    // continuation), else any line naming known notes, even
    // without a label and even at low OCR confidence. A café/
    // roastery brand value is rejected here even under a notes
    // label, and with no real flavours the field stays empty for
    // the user ("أضفها بنفسك") instead of taking the café name.
    // A lone "honey/عسل" that already explained the process is
    // not also claimed as the flavour notes.
    function cleanFlavourValue(value){
      var cleaned = String(value || "")
        .replace(new RegExp("^.*?(" + flavourLabelRe.source + ")\\s*[:\\-–—،,]?\\s*", "i"), "")
        .replace(/\s+/g, " ").replace(/^[\s:\-–—،,+/&]+|[\s:\-–—،,+/&]+$/g, "")
        .replace(/^(of|من)\s+/i, "").trim();
      return cleaned;
    }
    function acceptFlavour(value, labelled){
      var cleaned = cleanFlavourValue(value);
      if (cleaned.length < 3 || cleaned.length > 110) return "";
      var matched = flavourMatches(cleaned);
      // Brand values never enter الإيحاءات: a café/roastery name
      // ("Space Coffee", "محمصة سبيس") or the roastery already
      // claimed is rejected even under an explicit notes label.
      // If real flavours share the line, keep only those flavours.
      if (isBrandLine(cleaned) ||
          (out.roastery &&
           normalizeArMatch(cleaned).indexOf(normalizeArMatch(out.roastery)) >= 0))
        return matched.length >= 2
          ? matched.join(lang === "ar" ? "، " : ", ") : "";
      if (matched.length >= 1 && ocrLineIsWords(cleaned, 0))
        return titleCaseOcr(cleaned);
      if (matched.length >= 2)
        return matched.join(lang === "ar" ? "، " : ", ");
      // Explicit label (إيحاءات/نكهات/notes/tasting notes/flavour):
      // an unknown flavour list, or a short unknown flavour, is
      // accepted — but not a process, origin, date or weight that
      // layout order dropped under the label.
      if (labelled && ocrLineIsWords(cleaned, 0) && cleaned.length <= 90 &&
          /[،,/+&]/.test(cleaned))
        return titleCaseOcr(cleaned);
      var cleanedNorm = normalizeArMatch(cleaned);
      var looksLikeOrigin = origins.some(function(o){
        return cleanedNorm.indexOf(normalizeArMatch(o[0])) >= 0 ||
               cleanedNorm.indexOf(normalizeArMatch(o[1])) >= 0 ||
               o[2].some(function(r){
                 return cleanedNorm.indexOf(normalizeArMatch(r)) >= 0;
               });
      });
      if (labelled && ocrLineIsWords(cleaned, 0) && cleaned.length <= 60 &&
          ocrTokens(cleaned).length <= 5 && !matchProcess(cleaned) &&
          !parseOcrDate(cleaned) && !looksLikeOrigin &&
          !/\d+\s*(kg|g|grams?|oz|جرام|غرام|كجم)\b/i.test(cleaned))
        return titleCaseOcr(cleaned);
      return "";
    }
    var notesCandidates = labelledCandidates(flavourLabelRe);
    for (var nci=0; nci<notesCandidates.length && !out.flavorNotes; nci++){
      var nc = notesCandidates[nci];
      var continuation = allLines.filter(function(l){ return l.idx === nc.idx + 1; })[0];
      // (Line cleaning strips a trailing comma, so a short flavour
      // line right under the notes value is the wrap signal.)
      var wraps = continuation && flavourMatches(continuation.text).length >= 1 &&
        !isBrandLine(continuation.text) &&
        !nextLabelRe.test(normalizeArMatch(continuation.text)) &&
        ocrTokens(continuation.text).length <= 6;
      // Notes often wrap: "jasmine, peach," then "honey" below.
      // A brand value under the label never joins the notes.
      out.flavorNotes = isBrandLine(nc.value) && wraps
        ? acceptFlavour(continuation.text, true)
        : acceptFlavour(wraps ? nc.value + " " + continuation.text : nc.value, true);
      if (!out.flavorNotes && continuation &&
          flavourMatches(continuation.text).length >= 1 &&
          !isBrandLine(continuation.text) &&
          !nextLabelRe.test(normalizeArMatch(continuation.text)))
        // The labelled value itself was rejected (e.g. the café
        // name sat under the notes label in reading order); the
        // real flavours on the next line still count on their own.
        out.flavorNotes = isBrandLine(nc.value)
          ? acceptFlavour(continuation.text, true)
          : acceptFlavour(nc.value + " " + continuation.text, true);
      if (!out.flavorNotes) delete out.flavorNotes;
    }
    if (!out.flavorNotes){
      for (var fli=0; fli<allLines.length && !out.flavorNotes; fli++){
        var fl = allLines[fli];
        var matchedHere = flavourMatches(fl.text);
        var listLike = /[،,/+&]/.test(fl.text) && fl.text.length <= 90;
        if (matchedHere.length >= 2 || (matchedHere.length === 1 && listLike)){
          var onlyProcessHoney = matchedHere.length === 1 &&
            /^(honey|عسل)$/i.test(normalizeArMatch(matchedHere[0])) &&
            out.process && matchProcess(fl.text) === out.process &&
            ocrTokens(fl.text).length <= 3;
          if (!onlyProcessHoney) out.flavorNotes = acceptFlavour(fl.text);
          if (!out.flavorNotes) delete out.flavorNotes;
        }
      }
    }
    if (!out.flavorNotes){
      // Notes split across two short lines, neither convincing alone.
      for (var pai=0; pai+1<allLines.length && !out.flavorNotes; pai++){
        var pairText = allLines[pai].text + " " + allLines[pai + 1].text;
        if (flavourMatches(pairText).length >= 3 &&
            !nextLabelRe.test(normalizeArMatch(allLines[pai + 1].text)))
          out.flavorNotes = acceptFlavour(pairText);
        if (!out.flavorNotes) delete out.flavorNotes;
      }
    }

    // Bean name: labelled, else the strongest remaining line.
    // Symbol/digit-heavy or low-confidence lines never qualify.
    var nameLabelled = labelledValue(/coffee name|bean name|اسم البن|اسم المحصول|المحصول/i);
    if (nameLabelled && nameLabelled.length <= 52 && isBrandLine(nameLabelled) &&
        !out.roastery)
      out.roastery = titleCaseOcr(brandSegment(nameLabelled) || nameLabelled);
    else if (nameLabelled && nameLabelled.length <= 52 &&
             !isBrandLine(nameLabelled) &&
             flavourMatches(nameLabelled).length < 2 &&
             !(out.roastery &&
               normalizeArMatch(nameLabelled).indexOf(normalizeArMatch(out.roastery)) >= 0))
      out.name = titleCaseOcr(nameLabelled);
    if (!out.name){
      var generic = /^(coffee|specialty coffee|whole bean( coffee)?|beans?|v60|espresso|filter( coffee)?|roast|roasted|origin|process|washed|natural|honey|anaerobic|net weight|weight|قهوه|بن|حبوب كامله|قهوه مختصه|حبوب قهوه|مختصه|تحميص|المنشا|المعالجه|الوزن|المحمصه)$/;
      var maxHeight = lines.reduce(function(m,l){ return Math.max(m, l.height); }, 0);
      function nameScore(l, textLine, idx){
        var norm = normalizeArMatch(textLine);
        var letters = ocrLetterCount(textLine);
        var compact = textLine.replace(/\s+/g, "");
        if (textLine.length < 3 || textLine.length > 52) return -100;
        if (letters < 4 || letters / compact.length < 0.62) return -100;
        if ((compact.match(/\d/g) || []).length > letters / 3) return -100;
        if (l.confidence && l.confidence > 0 && l.confidence < 40) return -100;
        if (generic.test(norm.trim())) return -100;
        // Brand and flavour lines are not the bean name.
        if (isBrandLine(textLine)) return -100;
        if (flavourMatches(textLine).length >= 2) return -100;
        if (/[،,]/.test(textLine) && flavourMatches(textLine).length >= 1) return -100;
        if (/roastery|roasters|محمصه|tasting|flavou?r|notes|profile|ايحاءات|نكهات|الطعم|مذاق|net weight|الوزن|expiry|صلاحيه|process|معالجه|\borigin\b|منشا/.test(norm)) return -100;
        if (parseOcrDate(textLine)) return -100;
        if (/\d+\s*(kg|g|grams?|oz|جرام|غرام|كجم)\b/i.test(textLine)) return -100;
        if (out.roastery && norm.indexOf(normalizeArMatch(out.roastery)) >= 0) return -100;
        if (out.flavorNotes && norm.indexOf(normalizeArMatch(out.flavorNotes)) >= 0) return -100;
        if (out.origin && norm === normalizeArMatch(out.origin.split(" — ")[0])) return -100;
        // A lone country is the origin, not the bean name, in
        // either language; a short line naming the process is
        // the process, not the name either.
        if (ocrTokens(textLine).length === 1 && origins.some(function(o){
              return norm === normalizeArMatch(o[0]) ||
                     norm.replace(/^ال/, "") === normalizeArMatch(o[1]).replace(/^ال/, "");
            })) return -100;
        if (matchProcess(textLine) && ocrTokens(textLine).length <= 4) return -100;
        var score = 0;
        if (maxHeight > 0) score += (l.height / maxHeight) * 30;
        score += l.confidence > 0 ? l.confidence / 4 : 12;
        score += Math.max(0, 10 - idx);
        var words = textLine.split(/\s+/).length;
        if (words >= 2 && words <= 4) score += 6;
        if (/^[A-Z][A-Z ]+$/.test(textLine)) score += 5;
        if (out.origin && norm.indexOf(normalizeArMatch(out.origin.split(" — ")[0])) >= 0) score += 14;
        if (matchProcess(textLine)) score -= 20;
        return score;
      }
      var candidates = [];
      lines.forEach(function(l, idx){
        var single = nameScore(l, l.text, idx);
        if (single > 18) candidates.push({ text:l.text, score:single });
        var next = lines[idx + 1];
        if (next && next.idx === l.idx + 1){
          var pairText = l.text + " " + next.text;
          var pairLine = { height:Math.max(l.height, next.height),
                           confidence:Math.min(l.confidence || 60, next.confidence || 60) };
          var pair = nameScore(pairLine, pairText, idx) - 4;
          if (pair > 18) candidates.push({ text:pairText, score:pair });
        }
      });
      candidates.sort(function(a,b){ return b.score - a.score; });
      if (candidates.length) out.name = titleCaseOcr(candidates[0].text);
    }

    // Final guard: no field gets symbol-heavy or tiny garbage,
    // one value lives in one field only, and the roastery/café
    // name never also appears as the bean name or the notes.
    ["name","roastery","origin","process","flavorNotes"].forEach(function(key){
      if (out[key] && !ocrLineIsWords(out[key], 0)) delete out[key];
    });
    if (out.flavorNotes && isBrandLine(out.flavorNotes))
      out.flavorNotes = flavourMatches(out.flavorNotes).length >= 2
        ? flavourMatches(out.flavorNotes).join(lang === "ar" ? "، " : ", ")
        : undefined;
    if (out.flavorNotes && out.roastery &&
        normalizeArMatch(out.flavorNotes).indexOf(normalizeArMatch(out.roastery)) >= 0)
      delete out.flavorNotes;
    if (out.name && out.roastery &&
        normalizeArMatch(out.name).indexOf(normalizeArMatch(out.roastery)) >= 0)
      delete out.name;
    var seenValues = {};
    ["roastery","origin","process","name","flavorNotes"].forEach(function(key){
      if (!out[key]) return;
      var seenKey = normalizeArMatch(out[key]).trim();
      if (seenValues[seenKey]) delete out[key];
      else seenValues[seenKey] = key;
    });
    if (!out.flavorNotes) delete out.flavorNotes;
    /* Blank over wrong: notes must carry at least one known
       flavour word (never the roastery/café name), the weight
       must read as a plausible bag weight, and the roast date
       must be a plausible past date. */
    if (out.flavorNotes && !flavourMatches(out.flavorNotes).length)
      delete out.flavorNotes;
    if (out.weight && !parseBagWeightGrams(out.weight))
      delete out.weight;
    if (out.roastDate){
      var roastTime = new Date(out.roastDate + "T00:00:00").getTime();
      if (isNaN(roastTime) || roastTime > Date.now() + 86400000
          || roastTime < Date.now() - 3 * 365 * 86400000)
        delete out.roastDate;
    }
    return out;
  }
  function applyOcrFields(info, rawText, uncertain){
    uncertain = uncertain || {};
    var found = 0;
    Object.keys(OCR_FIELDS).forEach(function(key){
      var input = $(OCR_FIELDS[key]);
      var field = document.querySelector('[data-ocr-field="' + key + '"]');
      var badge = document.querySelector('[data-ocr-badge="' + key + '"]');
      var value = info[key] || "";
      var filledByOcr = false;
      if (value && input && !input.dataset.userEdited && !input.value.trim()){
        input.value = value;
        filledByOcr = true;
        found++;
      } else if (value && input && input.value.trim() === value) {
        filledByOcr = true;
        found++;
      }
      var isUncertain = filledByOcr && !!uncertain[key];
      if (field) field.classList.toggle("ocr-auto", filledByOcr && !isUncertain);
      if (field) field.classList.toggle("ocr-uncertain", isUncertain);
      if (field) field.classList.toggle("ocr-missing", !filledByOcr && !(input && input.value.trim()));
      if (badge){
        if (isUncertain){
          badge.className = "ocr-badge show uncertain";
          badge.textContent = t("ocrUncertainBadge");
        } else if (filledByOcr){
          badge.className = "ocr-badge show auto";
          badge.textContent = t("ocrAutoBadge");
        } else if (!(input && input.value.trim())){
          badge.className = "ocr-badge show missing";
          badge.textContent = t("ocrMissingBadge");
        } else {
          badge.className = "ocr-badge";
          badge.textContent = "";
        }
      }
    });
    if (rawText && rawText.trim()){
      $("ocr-raw").hidden = false;
      $("ocr-raw-text").textContent = rawText.trim();
    }
    return found;
  }
  function loadTesseract(){
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (ocrScriptPromise) return ocrScriptPromise;
    ocrScriptPromise = new Promise(function(resolve, reject){
      var script = document.createElement("script");
      script.src = "https://unpkg.com/tesseract.js@5.1.1/dist/tesseract.min.js";
      script.async = true;
      script.onload = function(){
        if (window.Tesseract) resolve(window.Tesseract);
        else reject(new Error("Tesseract unavailable"));
      };
      script.onerror = function(){ ocrScriptPromise = null; reject(new Error("Tesseract load failed")); };
      document.head.appendChild(script);
    });
    return ocrScriptPromise;
  }
  // Load the photo honouring its EXIF orientation, so a sideways
  // phone photo is read upright.
  function loadOcrImage(file){
    if (window.createImageBitmap){
      return createImageBitmap(file, { imageOrientation: "from-image" })
        .catch(function(){ return createImageBitmap(file); })
        .then(function(bitmap){
          return { source:bitmap, width:bitmap.width, height:bitmap.height,
                   close:function(){ if (bitmap.close) bitmap.close(); } };
        })
        .catch(function(){ return loadOcrImageViaImg(file); });
    }
    return loadOcrImageViaImg(file);
  }
  function loadOcrImageViaImg(file){
    return new Promise(function(resolve, reject){
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function(){
        resolve({ source:img, width:img.naturalWidth, height:img.naturalHeight,
                  close:function(){ URL.revokeObjectURL(url); } });
      };
      img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error("image load failed")); };
      img.src = url;
    });
  }
  // One prepared copy of the photo for OCR: enlarged, greyscale with
  // stretched contrast, or adaptive-threshold black/white (and its
  // inverse, for light text on a dark bag). All on this device.
  function makeOcrVariant(image, mode, rotate){
    var longSide = Math.max(image.width, image.height);
    var scale = Math.min(2.5, Math.max(0.4, 2200 / longSide));
    var w = Math.max(1, Math.round(image.width * scale));
    var h = Math.max(1, Math.round(image.height * scale));
    var canvas = document.createElement("canvas");
    canvas.width = rotate ? h : w;
    canvas.height = rotate ? w : h;
    var ctx = canvas.getContext("2d", { willReadFrequently:true });
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (rotate){
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(rotate * Math.PI / 180);
      ctx.drawImage(image.source, -w / 2, -h / 2, w, h);
    } else {
      ctx.drawImage(image.source, 0, 0, w, h);
    }
    var cw = canvas.width, ch = canvas.height;
    var data = ctx.getImageData(0, 0, cw, ch);
    var px = data.data, n = cw * ch;
    var gray = new Uint8ClampedArray(n);
    var hist = new Array(256).fill(0);
    for (var i=0;i<n;i++){
      var g = (px[i*4] * 0.299 + px[i*4+1] * 0.587 + px[i*4+2] * 0.114) | 0;
      gray[i] = g; hist[g]++;
    }
    var out = new Uint8ClampedArray(n);
    if (mode === "contrast"){
      var lo = 0, hi = 255, acc = 0;
      for (var a=0;a<256;a++){ acc += hist[a]; if (acc >= n * 0.02){ lo = a; break; } }
      acc = 0;
      for (var b=255;b>=0;b--){ acc += hist[b]; if (acc >= n * 0.02){ hi = b; break; } }
      var range = Math.max(1, hi - lo);
      for (var c=0;c<n;c++) out[c] = (gray[c] - lo) * 255 / range;
    } else {
      // Adaptive threshold via an integral image: each pixel is
      // compared with its neighbourhood, so uneven light and a
      // dark bag with light print both separate from the background.
      var integral = new Float64Array((cw + 1) * (ch + 1));
      for (var y=0;y<ch;y++){
        var rowSum = 0;
        for (var x=0;x<cw;x++){
          rowSum += gray[y*cw + x];
          integral[(y+1)*(cw+1) + x + 1] = integral[y*(cw+1) + x + 1] + rowSum;
        }
      }
      var r = Math.max(12, Math.round(Math.min(cw, ch) / 48));
      var invert = mode === "threshold-invert";
      for (var yy=0;yy<ch;yy++){
        var y0 = Math.max(0, yy - r), y1 = Math.min(ch, yy + r + 1);
        for (var xx=0;xx<cw;xx++){
          var x0 = Math.max(0, xx - r), x1 = Math.min(cw, xx + r + 1);
          var sum = integral[y1*(cw+1)+x1] - integral[y0*(cw+1)+x1] -
                    integral[y1*(cw+1)+x0] + integral[y0*(cw+1)+x0];
          var mean = sum / ((x1 - x0) * (y1 - y0));
          var dark = gray[yy*cw + xx] < mean - 10;
          out[yy*cw + xx] = (dark !== invert) ? 0 : 255;
        }
      }
    }
    for (var j=0;j<n;j++){
      px[j*4] = px[j*4+1] = px[j*4+2] = out[j];
      px[j*4+3] = 255;
    }
    ctx.putImageData(data, 0, 0);
    return new Promise(function(resolve){
      if (canvas.toBlob) canvas.toBlob(function(blob){ resolve(blob || canvas.toDataURL("image/png")); }, "image/png");
      else resolve(canvas.toDataURL("image/png"));
    });
  }
  // Merge the lines from every OCR pass, keeping the most confident
  // copy of each line and dropping near-duplicates.
  function mergeOcrResults(results){
    var merged = [];
    function keyOf(text){
      return normalizeArMatch(text).replace(/[^a-z0-9\u0600-\u06FF]+/g, "");
    }
    results.forEach(function(result){
      if (!result) return;
      var lines = result.lines && result.lines.length ? result.lines
        : String(result.text || "").split(/\r?\n/).map(function(t){ return { text:t, confidence:0 }; });
      lines.forEach(function(line){
        var text = cleanOcrLine(line.text || "");
        if (text.length < 2) return;
        var entry = { text:text, confidence:Number(line.confidence) || 0,
                      bbox:line.bbox || null,
                      height:line.bbox ? Math.max(0, line.bbox.y1 - line.bbox.y0) : (line.height || 0) };
        var key = keyOf(text);
        if (!key) return;
        for (var i=0;i<merged.length;i++){
          var otherKey = keyOf(merged[i].text);
          var similar = otherKey === key ||
            (key.length >= 6 && otherKey.length >= 6 &&
             (key.indexOf(otherKey) >= 0 || otherKey.indexOf(key) >= 0) &&
             Math.min(key.length, otherKey.length) / Math.max(key.length, otherKey.length) > 0.72);
          if (similar){
            // Keep the fuller reading unless it is much less
            // confident: the longer copy is often the one carrying
            // the process or tasting-notes words.
            if (entry.confidence > merged[i].confidence + 20 ||
                (entry.text.length > merged[i].text.length &&
                 entry.confidence >= merged[i].confidence - 20))
              merged[i] = entry;
            return;
          }
        }
        merged.push(entry);
      });
    });
    return { lines:merged, text:merged.map(function(l){ return l.text; }).join("\n") };
  }
  // Process and tasting notes are usually the smallest print on the
  // bag, so extra passes keep running until both are found instead
  // of stopping once the big print (name, origin, weight) is read.
  function ocrNeedsMorePasses(merged){
    var info = extractBeanInfo(merged.text, merged.lines);
    return !(info.process && info.flavorNotes) ||
      Object.keys(info).length < 5;
  }
  function runBeanOcr(file){
    var token = ++ocrToken;
    setOcrStatus("reading", t("ocrReadingTitle"), t("ocrReadingText"), 4);
    var results = [];
    var nativeAttempt = Promise.resolve(null);
    if (window.TextDetector && window.createImageBitmap){
      nativeAttempt = createImageBitmap(file, { imageOrientation: "from-image" })
        .catch(function(){ return createImageBitmap(file); })
        .then(function(bitmap){
          return new TextDetector().detect(bitmap).then(function(blocks){
            if (bitmap.close) bitmap.close();
            var lines = (blocks || []).map(function(b){
              var box = b.boundingBox || {};
              return { text:b.rawValue || "", confidence:0, height:box.height || 0 };
            }).filter(function(l){ return l.text.trim().length >= 2; });
            return lines.length ? { text:lines.map(function(l){ return l.text; }).join("\n"), lines:lines } : null;
          });
        }).catch(function(){ return null; });
    }
    var tesseractAttempt = loadOcrImage(file).then(function(image){
      return loadTesseract().then(function(Tesseract){
        var worker = null;
        var passIndex = 0;
        function progress(message){
          if (token !== ocrToken) return;
          if (message && typeof message.progress === "number"){
            var overall = Math.round(((passIndex + message.progress) / 3) * 100);
            setOcrStatus("reading", t("ocrReadingTitle"),
              t("ocrReadingProgress", { n: Math.min(99, overall) }), Math.max(4, overall));
          }
        }
        var options = {
          workerPath: "https://unpkg.com/tesseract.js@5.1.1/dist/worker.min.js",
          corePath: "https://unpkg.com/tesseract.js-core@5.1.1",
          langPath: "https://tessdata.projectnaptha.com/4.0.0_fast",
          cacheMethod: "none",
          logger: progress
        };
        function recognize(imageData, psm){
          if (worker && worker.setParameters)
            return worker.setParameters({ tessedit_pageseg_mode: String(psm) })
              .then(function(){ return worker.recognize(imageData); });
          return Tesseract.recognize(imageData, "ara+eng", options);
        }
        function pass(mode, psm, rotate){
          if (token !== ocrToken) return Promise.resolve(null);
          return makeOcrVariant(image, mode, rotate).then(function(variant){
            return recognize(variant, psm);
          }).then(function(result){
            passIndex++;
            var entry = { text:result.data.text || "", lines:result.data.lines || null };
            results.push(entry);
            return entry;
          }).catch(function(){ passIndex++; return null; });
        }
        var setup = Tesseract.createWorker
          ? Tesseract.createWorker("ara+eng", 1, options).then(function(w){ worker = w; })
              .catch(function(){ worker = null; })
          : Promise.resolve();
        return setup
          .then(function(){ return pass("contrast", 6, 0); })
          .then(function(){ return pass("threshold", 11, 0); })
          .then(function(){
            // Light print on a dark bag needs the inverted copy;
            // skip it only when process and notes are already read.
            if (!ocrNeedsMorePasses(mergeOcrResults(results))) return null;
            return pass("threshold-invert", 11, 0);
          })
          .then(function(){
            // Still missing fields: the label may be sideways.
            if (!ocrNeedsMorePasses(mergeOcrResults(results))) return null;
            return pass("contrast", 11, 90);
          })
          .then(function(){
            if (worker && worker.terminate) return worker.terminate().catch(function(){});
          })
          .then(function(){ image.close(); });
      });
    });
    Promise.all([
      nativeAttempt.then(function(r){ if (r) results.unshift(r); }).catch(function(){}),
      tesseractAttempt.catch(function(){})
    ]).then(function(){
      if (token !== ocrToken) return;
      var merged = mergeOcrResults(results);
      if (!merged.lines.length) throw new Error("no ocr result");
      var info = extractBeanInfo(merged.text, merged.lines);
      /* Review confidence: a field only one pass found (when
         several ran) is marked uncertain for the user's eye;
         agreement across passes reads as confident. */
      var uncertain = {};
      if (results.length > 1){
        var votes = {};
        results.forEach(function(result){
          if (!result) return;
          var perPass = extractBeanInfo(result.text || "",
            result.lines || []);
          Object.keys(perPass).forEach(function(key){
            votes[key] = (votes[key] || 0) + 1;
          });
        });
        Object.keys(info).forEach(function(key){
          if ((votes[key] || 0) < 2) uncertain[key] = true;
        });
      }
      var found = applyOcrFields(info, merged.text, uncertain);
      var retake = $("ocr-retake");
      if (retake) retake.hidden = false;
      if (found > 0)
        setOcrStatus("done", t("ocrDoneTitle"), t("ocrDoneText", { n: found }));
      else
        setOcrStatus("weak", t("ocrWeakTitle"), t("ocrWeakText"));
    }).catch(function(){
      if (token !== ocrToken) return;
      applyOcrFields({}, "");
      var retake = $("ocr-retake");
      if (retake) retake.hidden = false;
      setOcrStatus("failed", t("ocrFailedTitle"), t("ocrFailedText"));
    });
  }

  /* ---------- language switching ---------- */
  // Default names copied into a custom recipe follow the language;
  // anything the user typed themselves is left untouched.
  var DEFAULT_NAMES = [
    ["وصفتي الخاصة", "My recipe"],
    ["الصبة 1 (الترطيب)", "Pour 1 (Bloom)"],
    ["الصبة الأولى", "First pour"],
    ["صبة", "Pour"],
    ["متوسطة مائلة للناعم", "medium-fine"],
    ["مثل حبيبات السكر", "like sugar grains"]
  ];
  function translateDefaultName(name, from, to){
    if (!name || from === to) return name;
    for (var i=0;i<DEFAULT_NAMES.length;i++){
      var pair = DEFAULT_NAMES[i];
      if (from === "ar" && name === pair[0]) return pair[1];
      if (from === "en" && name === pair[1]) return pair[0];
    }
    var m;
    if (from === "ar" && (m = name.match(/^الصبة (\d+)$/))) return "Pour " + m[1];
    if (from === "en" && (m = name.match(/^Pour (\d+)$/))) return "الصبة " + m[1];
    return name;
  }

  /* ---------- install Rashfa as an app (PWA) ----------
     Chrome/Android: capture the browser's own install prompt and offer
     it from our buttons. iPhone: no such prompt exists, so the buttons
     open simple Safari steps (Share -> Add to Home Screen -> Add).
     Once Rashfa runs from the home-screen icon (standalone), the banner
     disappears and the drawer/settings buttons say it is installed. */
  var deferredInstallPrompt = null;
  var installJustDone = false;
  function isStandaloneApp(){
    return installJustDone
      || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)
      || (window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches)
      || window.navigator.standalone === true;
  }
  function isFramedApp(){
    // Inside the Muse app (or any host shell) Rashfa runs in a frame;
    // "Add to Home Screen" there captures the host (M icon + sign-in),
    // never Rashfa, so the install copy must say so plainly.
    try { return window.top !== window.self; } catch(e){ return true; }
  }
  function isIosDevice(){
    var ua = navigator.userAgent || "";
    return /iPhone|iPad|iPod/.test(ua)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function installBannerDismissed(){
    try { return memoryStore.getItem("rashfa-install-dismissed") === "1"; }
    catch(e){ return false; }
  }
  function paintInstall(){
    var installed = isStandaloneApp();
    var ios = isIosDevice();
    document.querySelectorAll("[data-install-banner]").forEach(function(banner){
      banner.hidden = installed || installBannerDismissed();
    });
    document.querySelectorAll("[data-install-block]").forEach(function(block){
      var btn = block.querySelector("[data-install-btn]");
      var label = block.querySelector("[data-install-btn-label]");
      var status = block.querySelector("[data-install-status]");
      var steps = block.querySelector("[data-install-steps]");
      var iosSteps = block.querySelector("[data-install-steps-ios]");
      var androidSteps = block.querySelector("[data-install-steps-android]");
      var note = block.querySelector("[data-install-note]");
      if (!btn || !label) return;
      if (iosSteps) iosSteps.hidden = !ios;
      if (androidSteps) androidSteps.hidden = ios;
      if (note){
        note.hidden = !ios;
        note.textContent = ios ? t("installIosNote") : "";
      }
      if (installed){
        btn.disabled = true;
        btn.removeAttribute("aria-expanded");
        label.textContent = t("installInstalled");
        if (status) status.textContent = t("installInstalledText");
        if (steps) steps.hidden = true;
      } else if (deferredInstallPrompt){
        btn.disabled = false;
        label.textContent = t("installBtn");
        if (status) status.textContent = t("installReady");
      } else {
        btn.disabled = false;
        label.textContent = t("installBtnSteps");
        if (status) status.textContent = isFramedApp() ? t("installFramedHint")
          : (ios ? t("installIosHint") : t("installAndroidHint"));
      }
    });
  }
  window.addEventListener("beforeinstallprompt", function(event){
    event.preventDefault();
    deferredInstallPrompt = event;
    paintInstall();
  });
  window.addEventListener("appinstalled", function(){
    installJustDone = true;
    deferredInstallPrompt = null;
    paintInstall();
  });
  if (window.matchMedia){
    var standaloneQuery = window.matchMedia("(display-mode: standalone)");
    var onStandaloneChange = function(){ paintInstall(); };
    if (standaloneQuery.addEventListener) standaloneQuery.addEventListener("change", onStandaloneChange);
    else if (standaloneQuery.addListener) standaloneQuery.addListener(onStandaloneChange);
  }
  document.querySelectorAll("[data-install-btn]").forEach(function(btn){
    btn.addEventListener("click", function(){
      if (isStandaloneApp()) return;
      if (deferredInstallPrompt){
        var promptEvent = deferredInstallPrompt;
        deferredInstallPrompt = null;
        promptEvent["prompt"](); // BeforeInstallPromptEvent, not a dialog
        if (promptEvent.userChoice && promptEvent.userChoice.then){
          promptEvent.userChoice.then(function(choice){
            if (choice && choice.outcome === "accepted") installJustDone = true;
            paintInstall();
          }).catch(function(){ paintInstall(); });
        } else {
          paintInstall();
        }
        return;
      }
      var block = btn.closest("[data-install-block]");
      var steps = block ? block.querySelector("[data-install-steps]") : null;
      if (steps){
        steps.hidden = !steps.hidden;
        btn.setAttribute("aria-expanded", steps.hidden ? "false" : "true");
        if (!steps.hidden && steps.scrollIntoView){
          steps.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      }
    });
  });
  document.querySelectorAll("[data-install-dismiss]").forEach(function(btn){
    btn.addEventListener("click", function(){
      try { memoryStore.setItem("rashfa-install-dismissed", "1"); } catch(e){}
      paintInstall();
    });
  });
  paintInstall();

  /* Service worker (GitHub Pages copy): network-first so a new
     version is never masked by a stale cache, with the last loaded
     copy as an offline fallback. Registered from the page's own
     folder; failure is quiet and install still works without it. */
  if ("serviceWorker" in navigator
      && (location.protocol === "https:" || location.hostname === "localhost")){
    navigator.serviceWorker.register("sw.js").catch(function(){});
  }
  function applyLanguage(next){
    if (state.custom){
      state.custom.name = translateDefaultName(state.custom.name, lang, next);
      state.custom.grind = translateDefaultName(state.custom.grind, lang, next);
      state.custom.steps.forEach(function(s){
        s.name = translateDefaultName(s.name, lang, next);
      });
    }
    lang = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.title = t("docTitle");
    // The wordmark logo stays Arabic (رَشفة) in both languages; in English,
    // "Rashfa" shows beside it via CSS keyed on the html lang attribute.

    document.querySelectorAll("[data-i18n]").forEach(function(el){
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function(el){
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function(el){
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el){
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-lang]").forEach(function(btn){
      btn.setAttribute("aria-pressed", btn.dataset.lang === langMode ? "true" : "false");
    });
    applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    paintSound();
    if (state.custom) fillCustomForm();

    // Re-render in the new language without losing a running timer.
    render(true);
    setBeansStatus("", false);
    renderBeans();
    if (typeof renderHistory === "function") renderHistory();
    paintCup();
    paintSettings();
    updateBrewContext();
    paintInstall();
    if (typeof paintOnboard === "function") paintOnboard();
    if (typeof paintPrep === "function") paintPrep();
    if (typeof paintRating === "function") paintRating();
    document.querySelectorAll(".ocr-badge.auto").forEach(function(badge){
      badge.textContent = t("ocrAutoBadge");
    });
    document.querySelectorAll(".ocr-badge.missing").forEach(function(badge){
      badge.textContent = t("ocrMissingBadge");
    });
    document.querySelectorAll(".ocr-badge.uncertain").forEach(function(badge){
      badge.textContent = t("ocrUncertainBadge");
    });
    if (typeof paintBackupMeta === "function") paintBackupMeta();
    if (typeof paintNotices === "function") paintNotices();
  }

  document.querySelectorAll("[data-lang]").forEach(function(btn){
    btn.addEventListener("click", function(){
      langMode = btn.dataset.lang;
      applyLanguage(resolvedLang());
      saveState();
    });
  });
  // In "device language" mode, follow the phone if its language changes.
  window.addEventListener("languagechange", function(){
    if (langMode === "auto" && deviceLang() !== lang) applyLanguage(deviceLang());
  });

  /* ---------- onboarding: three screens, first visit only ----------
     Language buttons reuse [data-lang] above, so they stay in sync
     with settings; theme adds the "device" choice the toggle lacks
     (themeChosen=false means follow the phone, as on first load). */
  var onboardEl = $("onboarding"), onboardTrack = $("onboard-track");
  var onboardSlides = Array.prototype.slice.call(
    document.querySelectorAll("[data-onboard-slide]"));
  var onboardDots = Array.prototype.slice.call(
    document.querySelectorAll("[data-onboard-dot]"));
  var onboardIndex = 0, onboardReturnFocus = null;
  function deviceTheme(){
    return window.matchMedia
      && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark" : "light";
  }
  function paintOnboardTheme(){
    var mode = themeChosen ? document.documentElement.dataset.theme : "device";
    document.querySelectorAll("[data-onboard-theme]").forEach(function(btn){
      btn.setAttribute("aria-pressed",
        btn.dataset.onboardTheme === mode ? "true" : "false");
    });
  }
  function paintOnboard(){
    if (!onboardEl || !onboardSlides.length) return;
    onboardTrack.style.transform =
      "translateX(" + (-onboardIndex * 100) + "%)";
    onboardSlides.forEach(function(slide, i){
      var active = i === onboardIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
      if ("inert" in slide) slide.inert = !active;
    });
    onboardDots.forEach(function(dot, i){
      dot.setAttribute("aria-current", i === onboardIndex ? "true" : "false");
      dot.setAttribute("aria-label",
        t("onboardStep", { n: i + 1, total: onboardSlides.length }));
    });
    $("onboard-count").textContent =
      t("onboardStep", { n: onboardIndex + 1, total: onboardSlides.length });
    var liveTitle = onboardSlides[onboardIndex].querySelector("h2");
    var liveText = t("onboardStep",
        { n: onboardIndex + 1, total: onboardSlides.length })
      + (liveTitle ? " — " + liveTitle.textContent.trim() : "");
    if ($("onboard-live").textContent !== liveText)
      $("onboard-live").textContent = liveText;
    $("onboard-back").hidden = onboardIndex === 0;
    $("onboard-next-label").textContent =
      onboardIndex === onboardSlides.length - 1
        ? t("onboardStart") : t("onboardNext");
    paintOnboardTheme();
  }
  function goOnboard(index, focusHeading){
    onboardIndex = Math.max(0, Math.min(onboardSlides.length - 1, index));
    onboardSlides.forEach(function(slide){
      var art = slide.querySelector(".onboard-art");
      if (art){
        art.style.removeProperty("--art-rx");
        art.style.removeProperty("--art-ry");
      }
    });
    paintOnboard();
    uiState.onboardIndex = onboardIndex;
    if (initDone) saveState();
    var title = onboardSlides[onboardIndex].querySelector("h2");
    $("onboard-live").textContent =
      t("onboardStep", { n: onboardIndex + 1, total: onboardSlides.length })
      + (title ? " — " + title.textContent.trim() : "");
    if (focusHeading && title) title.focus({ preventScroll: true });
  }
  function openOnboarding(restoreSlide){
    onboardReturnFocus = document.activeElement;
    onboardEl.hidden = false;
    document.body.classList.add("onboard-open");
    goOnboard(restoreSlide
      ? Math.max(0, Math.min(onboardSlides.length - 1,
          Number(uiState.onboardIndex) || 0)) : 0, true);
  }
  function closeOnboarding(goHome){
    onboarded = true;
    saveState();
    onboardEl.hidden = true;
    document.body.classList.remove("onboard-open");
    document.documentElement.classList.remove("onboard-pending");
    if (goHome) showPage("home");
    if (onboardReturnFocus && onboardReturnFocus.focus
        && document.contains(onboardReturnFocus)
        && onboardReturnFocus !== document.body)
      onboardReturnFocus.focus();
    onboardReturnFocus = null;
  }
  $("onboard-next").addEventListener("click", function(){
    if (onboardIndex === onboardSlides.length - 1) closeOnboarding(true);
    else goOnboard(onboardIndex + 1, false);
  });
  $("onboard-back").addEventListener("click", function(){
    goOnboard(onboardIndex - 1, false);
    if (onboardIndex === 0) $("onboard-next").focus();
  });
  $("onboard-skip").addEventListener("click", function(){
    closeOnboarding(false);
  });
  onboardDots.forEach(function(dot){
    dot.addEventListener("click", function(){
      goOnboard(Number(dot.dataset.onboardDot), false);
    });
  });
  document.querySelectorAll("[data-onboard-theme]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var mode = btn.dataset.onboardTheme;
      if (mode === "device"){
        themeChosen = false;
        applyTheme(deviceTheme());
      } else {
        themeChosen = true;
        applyTheme(mode);
      }
      saveState();
      paintOnboardTheme();
    });
  });
  document.querySelectorAll("[data-onboard-replay]").forEach(function(btn){
    btn.addEventListener("click", function(){ openOnboarding(false); });
  });
  onboardEl.addEventListener("keydown", function(event){
    if (event.key === "Escape"){ closeOnboarding(false); return; }
    var forward = document.documentElement.dir === "rtl"
      ? "ArrowLeft" : "ArrowRight";
    var backward = document.documentElement.dir === "rtl"
      ? "ArrowRight" : "ArrowLeft";
    if (event.key === forward
        && onboardIndex < onboardSlides.length - 1)
      goOnboard(onboardIndex + 1, false);
    else if (event.key === backward && onboardIndex > 0)
      goOnboard(onboardIndex - 1, false);
    else if (event.key === "Tab"){
      var focusable = Array.prototype.slice.call(
        onboardEl.querySelectorAll("button:not([hidden])"))
        .filter(function(el){
          return !el.closest("[inert]") && el.offsetParent !== null;
        });
      if (!focusable.length) return;
      var first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first){
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last){
        event.preventDefault(); first.focus();
      }
    }
  });
  /* The artwork leans gently toward the finger/cursor: hovering or
     touching the disc tilts it a few degrees, and dragging to swipe
     between screens leans it with the drag. Transform-only, rAF-
     throttled, and fully off under prefers-reduced-motion. */
  (function(){
    var viewport = $("onboard-viewport");
    if (!viewport || !window.PointerEvent) return;
    var reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)");
    var dragX = null, frame = 0, pending = null;
    function activeArt(){
      var slide = onboardSlides[onboardIndex];
      return slide ? slide.querySelector(".onboard-art") : null;
    }
    function applyTilt(rx, ry){
      pending = [rx, ry];
      if (frame) return;
      frame = requestAnimationFrame(function(){
        frame = 0;
        var art = activeArt();
        if (!art || !pending) return;
        art.style.setProperty("--art-rx", pending[0].toFixed(2) + "deg");
        art.style.setProperty("--art-ry", pending[1].toFixed(2) + "deg");
        pending = null;
      });
    }
    function resetTilt(){
      onboardSlides.forEach(function(slide){
        var art = slide.querySelector(".onboard-art");
        if (art){
          art.style.removeProperty("--art-rx");
          art.style.removeProperty("--art-ry");
        }
      });
    }
    viewport.addEventListener("pointerdown", function(event){
      if (reduceMotion && reduceMotion.matches) return;
      dragX = event.target.closest && event.target.closest("button")
        ? null : event.clientX;
    }, { passive: true });
    viewport.addEventListener("pointermove", function(event){
      if (reduceMotion && reduceMotion.matches) return;
      var art = activeArt();
      if (!art) return;
      if (dragX != null && event.buttons){
        /* swiping between screens: lean with the drag, max ~4deg */
        var lean = Math.max(-4, Math.min(4, (event.clientX - dragX) / 26));
        applyTilt(0, lean);
        return;
      }
      if (event.pointerType !== "mouse") return;
      var rect = art.getBoundingClientRect();
      var pad = 28;
      if (event.clientX < rect.left - pad || event.clientX > rect.right + pad ||
          event.clientY < rect.top - pad || event.clientY > rect.bottom + pad){
        resetTilt();
        return;
      }
      var nx = (event.clientX - rect.left) / rect.width - .5;
      var ny = (event.clientY - rect.top) / rect.height - .5;
      applyTilt(-ny * 7, nx * 9);
    }, { passive: true });
    ["pointerup","pointercancel","pointerleave"].forEach(function(name){
      viewport.addEventListener(name, function(){
        dragX = null;
        resetTilt();
      }, { passive: true });
    });
  })();
  var onboardTouchX = null, onboardTouchY = null;
  $("onboard-viewport").addEventListener("touchstart", function(event){
    var touch = event.changedTouches[0];
    onboardTouchX = touch.clientX; onboardTouchY = touch.clientY;
  }, { passive: true });
  $("onboard-viewport").addEventListener("touchend", function(event){
    if (onboardTouchX == null) return;
    var touch = event.changedTouches[0];
    var dx = touch.clientX - onboardTouchX;
    var dy = touch.clientY - onboardTouchY;
    onboardTouchX = onboardTouchY = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (dx < 0 && onboardIndex < onboardSlides.length - 1)
      goOnboard(onboardIndex + 1, false);
    else if (dx > 0 && onboardIndex > 0)
      goOnboard(onboardIndex - 1, false);
  }, { passive: true });

  /* ---------- refresh-proof UI state ----------
     Half-typed inputs are saved as they change, so a refresh keeps
     the data exactly as it was left — only the landing page resets
     to home. */
  var DRAFT_IDS = { "grams":1, "cup-amount":1, "beans-search":1,
    "c-name":1, "c-grams":1, "c-temp":1, "c-hot":1, "c-ice":1,
    "c-grind":1, "c-finish":1, "c-notes":1,
    "bean-name":1, "bean-roastery":1, "bean-origin":1, "bean-process":1,
    "bean-roast-date":1, "bean-weight":1, "bean-flavor":1,
    "bean-notes":1 };
  var uiSaveTimer = 0;
  function scheduleUiSave(){
    clearTimeout(uiSaveTimer);
    uiSaveTimer = setTimeout(saveState, 200);
  }
  function draftKeyFor(el){
    if (!el) return null;
    if (el.id && DRAFT_IDS[el.id]) return el.id;
    if (el.closest && el.closest("#custom-pours")){
      var rows = Array.prototype.slice.call(
        document.querySelectorAll("#custom-pours .pour-row"));
      var cls = el.classList.contains("pour-name") ? "pour-name"
        : el.classList.contains("pour-amount") ? "pour-amount"
        : "pour-time";
      return "pour-" + rows.indexOf(el.closest(".pour-row")) + "-" + cls;
    }
    return null;
  }
  document.addEventListener("input", function(event){
    var key = draftKeyFor(event.target);
    if (!key) return;
    uiState.drafts[key] = event.target.value;
    scheduleUiSave();
  });
  document.addEventListener("change", function(event){
    var el = event.target;
    if (el && el.id === "bean-link-recipe"){
      uiState.drafts["bean-link-recipe"] = el.checked ? "1" : "0";
      scheduleUiSave();
    }
  });
  /* When a field normalizes itself on blur, the draft follows it so a
     stale half-typed value never comes back after refresh. */
  document.addEventListener("focusout", function(event){
    var key = draftKeyFor(event.target);
    if (key && uiState.drafts[key] !== event.target.value){
      uiState.drafts[key] = event.target.value;
      scheduleUiSave();
    }
  });
  window.addEventListener("scroll", function(){
    if (!initDone) return;
    uiState.scroll[currentPage] = Math.round(window.scrollY);
    scheduleUiSave();
  }, { passive:true });
  window.addEventListener("pagehide", function(){ saveState(); });
  function restoreDrafts(){
    var drafts = uiState.drafts || {};
    Object.keys(drafts).forEach(function(key){
      if (key.indexOf("pour-") === 0){
        var parts = key.split("-");
        var rows = document.querySelectorAll("#custom-pours .pour-row");
        var row = rows[Number(parts[1])];
        if (row){
          var input = row.querySelector("." + parts.slice(2).join("-"));
          if (input) input.value = drafts[key];
        }
        return;
      }
      if (key.indexOf("bean-") === 0) return; /* restored with the form */
      var el = document.getElementById(key);
      if (el && "value" in el) el.value = drafts[key];
    });
  }
  document.getElementById("footer-year").textContent = new Date().getFullYear();
  // Recover any brew history first (including a finished brew the
  // timer store is about to expire), then restore the timer itself.
  loadBrewHistory();
  syncBrewHistory();
  // A brew left running/paused/finished on this device takes over the
  // recipe state, so the restored timer matches its own pours.
  prepareRestoredBrew();
  // Restore the saved settings from this device.
  gramsInput.value = state.grams;
  gramsRange.value = Math.max(10, Math.min(50, state.grams));
  document.querySelectorAll("#mode-segmented button").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.mode === state.mode ? "true" : "false");
  });
  document.querySelectorAll(".ratio-row button").forEach(function(b){
    b.setAttribute("aria-pressed", Number(b.dataset.ratio) === state.ratio ? "true" : "false");
  });
  if (state.custom) fillCustomForm();
  document.querySelectorAll("#source-segmented button").forEach(function(b){
    b.setAttribute("aria-pressed", (b.dataset.source === "custom") === state.customEnabled ? "true" : "false");
  });
  $("custom-fields").hidden = !state.customEnabled;
  $("auto-fields").hidden = state.customEnabled;
  selectedBeanId = uiState.selectedBeanId || state.activeBeanId;
  if (uiState.beansSearch) $("beans-search").value = uiState.beansSearch;
  applyLanguage(resolvedLang());
  paintMode();
  paintRatio();
  paintCup();
  paintSettings();
  /* Landing page: every fresh open or refresh starts at the top of
     the home page once the splash lifts, wherever the last session
     left off (saved page, URL hash, scroll spot, open checklist or
     bean form none of them pull the landing elsewhere). Only the
     landing resets: beans, settings, drafts, history, and a brew
     in progress are restored exactly as they were, and keepSource
     leaves the chosen recipe (auto or custom) untouched. */
  try { history.scrollRestoration = "manual"; } catch(e){}
  showPage("home", { keepSource: true });
  restoreDrafts();
  // First visit on this device: the intro opens once, after the
  // splash lifts so the two never stack; afterwards it stays
  // replayable from Settings ("Show the intro again").
  document.documentElement.classList.remove("onboard-pending");
  if (!onboarded){
    var splashEl = document.getElementById("splash");
    if (!splashEl || splashEl.hidden) openOnboarding(true);
    else document.addEventListener("rashfa-splash-done", function(){
      if (!onboarded && !timer.running) openOnboarding(true);
    }, { once: true });
  }
  activateRestoredBrew();
  /* The splash plays, then lifts to the home page — except while a
     brew timer is running: then it is dismissed instantly so it
     never covers a live pour cue, and the timer keeps ticking
     uninterrupted in the brew bar on the home page. A paused or
     finished brew waits out the splash like everything else; its
     state is preserved either way. */
  if (timer.running && window.__rashfaDismissSplash)
    window.__rashfaDismissSplash(true);
  loadBeans().then(function(){
    if (uiState.selectedBeanId && findBean(uiState.selectedBeanId))
      selectedBeanId = uiState.selectedBeanId;
    else if (state.activeBeanId && findBean(state.activeBeanId))
      selectedBeanId = state.activeBeanId;
    renderBeans();
    paintCup();
    restoreDrafts();
    updateBrewContext();
    if (timer.started || timer.done) paintTimer();
  });
  paintBackupMeta();
  paintNotices();
  checkForUpdate();
  initDone = true;
})();
