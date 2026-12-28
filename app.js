
  // Start in the device's mode; the toggle button overrides it for this visit.
  (function(){
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem("rashfa-v1") || "null"); } catch(e){}
    var dark = saved && saved.theme ? saved.theme === "dark"
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    // Language: a manual choice (langMode "ar"/"en") wins; otherwise
    // ("auto", or no recorded choice yet) follow the phone's language.
    var deviceLang = ((navigator.languages && navigator.languages[0]) || navigator.language || "")
      .toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
    var startLang = saved && (saved.langMode === "ar" || saved.langMode === "en")
      ? saved.langMode : deviceLang;
    document.documentElement.lang = startLang;
    document.documentElement.dir = startLang === "ar" ? "rtl" : "ltr";
    // First visit: show the onboarding before the app paints, so the
    // home page never flashes underneath it. The main script clears
    // this class as soon as it takes over the overlay.
    if (!saved || saved.onboarded !== true){
      document.documentElement.classList.add("onboard-pending");
      // Watchdog: if the main script never runs (failed load), never
      // leave the app hidden behind a dead overlay — reveal it so
      // touch and scrolling keep working. The main script still
      // opens the onboarding itself when it does run.
      setTimeout(function(){
        if (!document.documentElement.classList.contains("onboard-pending"))
          return;
        document.documentElement.classList.remove("onboard-pending");
        var el = document.getElementById("onboarding");
        if (el) el.hidden = true;
        document.body.classList.remove("onboard-open");
      }, 6000);
    }
  })();

;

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
      cGrindPh: "مثال: متوسطة ناعمة",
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
      sessionNote: "وصفتك وإعداداتك محفوظة على هذا الجهاز، وتبقى حتى بعد إغلاق الصفحة.",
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
      grindMediumFine: "متوسطة مائلة للناعم",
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
      tipTempIced: "حرارة الماء: 93–96° مئوية — الماء الأسخن يعوّض برودة الثلج ويستخلص النكهة كاملة.",
      tipTempHot: "حرارة الماء: 92–96° مئوية (بعد الغليان انتظر نصف دقيقة تقريبًا).",
      tipGrind: "درجة الطحنة: {grind}.",
      tipGrindAuto: "درجة الطحنة: متوسطة مائلة للناعم.",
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
      brewModeScaleFinal: "المجموع النهائي على الميزان",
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
      prepBloom: "حط القهوة في القمع، واصبب صبة الترطيب {amt}غ على كل البن، ثم اضغط «ابدأ التحضير» ليبدأ عدّ 45 ثانية عشان البن يترطب صح.",
      prepBloomStart: "ابدأ عدّ 45 ثانية ترطيب",
      scheduleBeforeStart: "قبل البدء",
      readyBloomStep: "استعد — الترطيب أولًا",
      readyBloomNext: "بعد البدء: عدّ 45 ثانية ترطيب، ثم {name} — {amt}غ عند {at}",
      timerReadyBloom: "حط القهوة في القمع واصبب صبة الترطيب {amt} مل، ثم اضغط ابدأ التحضير",
      bloomDoneStep: "الصبة 1 من {total} — الترطيب تم ✓",
      bloomWaiting: "الترطيب — خلي البن يترطب",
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
      brewModeContextRecipe: "{g} جرام بُن • {mode} • {total} مل",
      ratingAsk: "كيف الطعم؟",
      ratingAgain: "حضّر مرة ثانية",
      ratingSourTip: "اقتراح للمرة الجاية: طحنة أنعم شوي أو ماء أسخن درجتين — جرّبه إن حبيت، ما نفرضه عليك.",
      ratingBalancedTip: "ممتاز — نفس الوصفة ضبطت معك، خلك عليها المرة الجاية.",
      ratingBitterTip: "اقتراح للمرة الجاية: طحنة أخشن شوي أو ماء أبرد درجتين — جرّبه إن حبيت، ما نفرضه عليك.",
      ratingSaved: "انحفظ التقييم مع «{name}» ووصفة هذا الكوب.",
      ratingNoBean: "ما انحفظ التقييم — ما اخترت كيس بن لهذا الكوب. اختر كيسك من أكياس البن عشان ينحفظ معه.",
      ratingSaveError: "تعذّر حفظ التقييم على هذا الجهاز.",
      navBeans: "أكياس البن",
      beansTitle: "أكياس البن",
      beansIntro: "صوّر كيس البن واحفظ اسمه وتفاصيله والوصفة التي ضبطت معه، عشان ترجع له بعد فترة وتعرف كيف حضّرته آخر مرة.",
      beansPrivacyTitle: "خاص على جهازك:",
      beansPrivacy: "الصور والتفاصيل وسجل التحضيرات محفوظة في متصفح هذا الجهاز فقط، ولا تُرفع إلى خادم ولا تتزامن بين الأجهزة. قراءة الصورة تتم داخل المتصفح؛ أول مرة تُحمّل أداة القراءة وملفات اللغة فقط، ولا تُرسل صورتك. إذا مسحت بيانات المتصفح ستنحذف.",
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
      beansShelfTitle: "رفّك",
      beansAll: "الكل {n}",
      beanNewBag: "كيس جديد",
      beanNoRoastDate: "بدون تاريخ تحميص",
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
      beansEmptyTitle: "ما عندك أكياس محفوظة بعد",
      beansEmptyText: "أضف أول كيس بن بصورته واسمه، واربطه بالوصفة الحالية أو عدّل الوصفة لاحقًا من بطاقته.",
      beansNoResults: "لا توجد أكياس مطابقة لبحثك.",
      beanFormIntro: "الصورة والتفاصيل تبقى على هذا الجهاز فقط.",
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
      beanSaved: "تم حفظ «{name}» على هذا الجهاز.",
      beanUpdated: "تم تحديث «{name}».",
      beanDeleted: "تم حذف «{name}» من هذا الجهاز.",
      beanStorageError: "تعذّر الحفظ على هذا الجهاز. قد تكون مساحة المتصفح ممتلئة؛ جرّب صورة أصغر أو احذف كيسًا قديمًا.",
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
      beanHistoryEmpty: "لا توجد تحضيرات مسجلة بعد.",
      beanEdit: "تعديل",
      beanDelete: "حذف",
      beanDeleteConfirm: "تحذف «{name}» وصورته وسجل تحضيراته من هذا الجهاز؟",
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
      installDrawerTitle: "تطبيق رَشفة",
      installBannerTitle: "ثبّت رَشفة على شاشتك",
      installBannerText: "خلّ رَشفة تطبيقًا على شاشة تلفونك: أيقونة ذهبية تفتحها بضغطة، بملء الشاشة، ووصفاتك وأكياسك على جهازك.",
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
      installIosNote: "ملاحظة: التطبيق المثبّت على آيفون له مساحة حفظه الخاصة على الجهاز، فأكياسك ووصفاتك المحفوظة في سفاري تبقى في سفاري، وتبدأ في التطبيق من جديد.",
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
      settingsIntro: "اللغة والمظهر والصوت والنسبة الافتراضية وبياناتك المحفوظة على هذا الجهاز.",
      settingsGeneral: "عام",
      settingsBrew: "التحضير",
      settingsSound: "التنبيه الصوتي",
      onboardAria: "التعريف برَشفة",
      onboardSkip: "تخطي",
      onboardNext: "التالي",
      onboardBack: "السابق",
      onboardStart: "ابدأ التحضير",
      onboardStep: "{n} من {total}",
      onboard1Text: "حاسبة V60 تحسب لك الماء والصبات والتوقيت بدقة.",
      onboard2Title: "صوّر كيس البن",
      onboard2Text: "نقرأ معلومات الكيس تلقائيًا ونحفظ وصفتك مع كل بن، عشان ترجع لها متى ما بغيت.",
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
      settingsData: "بياناتك على الجهاز",
      settingsDataText: "أكياس البن والصور والوصفات والإعدادات محفوظة في متصفح هذا الجهاز فقط. قراءة صورة الكيس تتم داخل المتصفح ولا تُرفع الصورة إلى خادم.",
      clearData: "مسح البيانات المحفوظة",
      clearDataConfirm: "سيتم حذف أكياس البن وصورها وسجل التحضيرات ووصفتك وإعداداتك من هذا الجهاز. لا يمكن التراجع.",
      clearDataYes: "نعم، امسح كل شيء",
      clearDataDone: "تم مسح البيانات المحفوظة على هذا الجهاز.",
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
      cGrindPh: "e.g. medium-fine",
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
      sessionNote: "Your recipe and settings are saved on this device and stay after you close the page.",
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
      grindMediumFine: "medium-fine",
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
      tipTempIced: "Water temperature: 93–96°C — hotter water makes up for the ice and extracts the full flavor.",
      tipTempHot: "Water temperature: 92–96°C (after boiling, wait about half a minute).",
      tipGrind: "Grind size: {grind}.",
      tipGrindAuto: "Grind size: medium-fine.",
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
      brewModeScaleFinal: "Final total on the scale",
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
      prepBloom: "Put the coffee in the dripper and pour the {amt} g bloom over all of it, then tap “Start brewing” to begin the 45-second bloom count.",
      prepBloomStart: "Start the 45s bloom count",
      scheduleBeforeStart: "Before start",
      readyBloomStep: "Get ready — bloom first",
      readyBloomNext: "After start: a 45-second bloom count, then {name} — {amt} g at {at}",
      timerReadyBloom: "Put the coffee in the dripper, pour the {amt} ml bloom, then tap Start brewing",
      bloomDoneStep: "Pour 1 of {total} — bloom done ✓",
      bloomWaiting: "Blooming — let the coffee soak",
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
      brewModeContextRecipe: "{g} g coffee • {mode} • {total} ml",
      ratingAsk: "How does it taste?",
      ratingAgain: "Brew again",
      ratingSourTip: "For next time, try a slightly finer grind or water a couple of degrees hotter — only if you like; nothing is forced.",
      ratingBalancedTip: "Lovely — this recipe worked. Keep it the same next time.",
      ratingBitterTip: "For next time, try a slightly coarser grind or water a couple of degrees cooler — only if you like; nothing is forced.",
      ratingSaved: "Saved with “{name}” and this cup's recipe.",
      ratingNoBean: "Not saved — no coffee bag was chosen for this cup. Pick your bag in Bean library to save ratings with it.",
      ratingSaveError: "The rating could not be saved on this device.",
      navBeans: "Bean library",
      beansTitle: "Bean library",
      beansIntro: "Photograph each coffee bag and save its name, details, and the recipe that worked with it, so you can come back later and brew it the same way.",
      beansPrivacyTitle: "Private on your device:",
      beansPrivacy: "Photos, details, and brew history are stored only in this device's browser. They are not uploaded to a server or synced between devices. Photo reading runs in the browser; the first time only the reading tool and language files download, never your photo. Clearing browser data will delete them.",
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
      beansShelfTitle: "Your shelf",
      beansAll: "All {n}",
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
      beansEmptyTitle: "No coffee bags saved yet",
      beansEmptyText: "Add your first bag with its photo and name, link the current recipe, or update its recipe later from its card.",
      beansNoResults: "No coffee bags match your search.",
      beanFormIntro: "The photo and details stay on this device only.",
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
      beanDeleted: "“{name}” was deleted from this device.",
      beanStorageError: "Could not save on this device. Browser storage may be full; try a smaller photo or delete an old bag.",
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
      beanHistoryEmpty: "No brews logged yet.",
      beanEdit: "Edit",
      beanDelete: "Delete",
      beanDeleteConfirm: "Delete “{name}”, its photo, and its brew history from this device?",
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
      installDrawerTitle: "The Rashfa app",
      installBannerTitle: "Install Rashfa on your home screen",
      installBannerText: "Keep Rashfa as an app on your phone: a golden icon you open with one tap, full-screen, with your recipes and bags on your device.",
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
      installIosNote: "Note: on iPhone the installed app has its own storage on the device, so bags and recipes saved in Safari stay in Safari and you start fresh in the app.",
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
      settingsIntro: "Language, appearance, sound, default ratio, and your data saved on this device.",
      settingsGeneral: "General",
      settingsBrew: "Brewing",
      settingsSound: "Sound alerts",
      onboardAria: "Meet Rashfa",
      onboardSkip: "Skip",
      onboardNext: "Next",
      onboardBack: "Back",
      onboardStart: "Start brewing",
      onboardStep: "{n} of {total}",
      onboard1Text: "A V60 calculator that works out your water, pours, and timing precisely.",
      onboard2Title: "Snap your bean bag",
      onboard2Text: "We read the bag's details automatically and save your recipe with each coffee, so you can come back to it anytime.",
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
      settingsData: "Your data on this device",
      settingsDataText: "Coffee bags, photos, recipes, and settings are stored only in this device's browser. Bag-photo reading happens in the browser; the photo is not uploaded to a server.",
      clearData: "Clear saved data",
      clearDataConfirm: "This deletes your coffee bags, photos, brew history, recipe, and settings from this device. This cannot be undone.",
      clearDataYes: "Yes, clear everything",
      clearDataDone: "Saved data on this device was cleared.",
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

  var savedState = null;
  try { savedState = JSON.parse(localStorage.getItem("rashfa-v1") || "null"); } catch(e){}
  if (!savedState || typeof savedState !== "object" || Array.isArray(savedState)) savedState = null;
  if (savedState && (savedState.langMode === "ar" || savedState.langMode === "en" || savedState.langMode === "auto"))
    langMode = savedState.langMode;
  // The three-screen intro shows on the first visit only; finishing
  // or skipping it saves this flag on the device.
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
  var state = { grams: 20, mode: "hot", ratio: 15, sound: true,
                customEnabled: false, custom: null,
                cup: sanitizeCup(null), activeBeanId: null };
  if (savedState){
    if (savedState.grams != null && isFinite(Number(savedState.grams))) state.grams = Math.max(5, Math.min(100, Math.round(Number(savedState.grams) * 10) / 10));
    if (savedState.mode === "hot" || savedState.mode === "iced") state.mode = savedState.mode;
    if ([14,15,16].indexOf(Number(savedState.ratio)) >= 0) state.ratio = Number(savedState.ratio);
    if (typeof savedState.sound === "boolean") state.sound = savedState.sound;
    state.custom = sanitizeCustom(savedState.custom);
    state.customEnabled = !!state.custom && !!savedState.customEnabled;
    if (savedState.theme === "dark" || savedState.theme === "light") themeChosen = true;
    state.cup = sanitizeCup(savedState.cup);
    if (typeof savedState.activeBeanId === "string") state.activeBeanId = savedState.activeBeanId;
  }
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
        sound: state.sound, customEnabled: state.customEnabled,
        custom: state.custom, cup: state.cup, activeBeanId: state.activeBeanId
      };
      // Only persist a theme the user actually picked. Saving the
      // device-derived theme would stop the page following the device
      // after the first visit.
      if (themeChosen) data.theme = document.documentElement.dataset.theme;
      localStorage.setItem("rashfa-v1", JSON.stringify(data));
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
      grindTip.textContent = t("tipGrindAuto");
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
    if (!fromInput) gramsInput.value = v;
    gramsRange.value = Math.max(10, Math.min(50, v));
    render();
  }
  gramsInput.addEventListener("input", function(){ setGrams(gramsInput.value, true); });
  gramsInput.addEventListener("blur", function(){ gramsInput.value = state.grams; });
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
      temp: auto.ice > 0 ? 94 : 93,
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

  /* ---------- brew persistence ----------
     A brew in progress survives closing, refreshing, or backgrounding
     the page: the wall-clock start stamp (Date.now() - startAt) and
     the recipe state are kept on this device, so on return the timer
     is exactly where real time left it — including finished. */
  var BREW_STORE_KEY = "rashfa-brew-v1";
  var pendingRestore = null;
  var restoredBrew = false;
  var lastBrewSaveSecond = -1;
  var pendingAgainBeanId = null;
  function clearSavedBrew(){
    try { localStorage.removeItem(BREW_STORE_KEY); } catch(e){}
  }
  function saveBrewState(){
    if (!recipe || (!timer.started && !timer.done)) return;
    try {
      localStorage.setItem(BREW_STORE_KEY, JSON.stringify({
        v: 1, savedAt: Date.now(),
        running: timer.running, started: timer.started, done: timer.done,
        startAt: timer.startAt,
        elapsed: timer.running
          ? Math.max(0, (Date.now() - timer.startAt) / 1000) : timer.elapsed,
        lastStep: timer.lastStep,
        phase: timer.phase, totalTime: timer.totalTime,
        beanId: (typeof brewRating !== "undefined" && brewRating)
          ? brewRating.beanId : null,
        taste: (typeof brewRating !== "undefined" && brewRating)
          ? brewRating.taste : null,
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
    try { data = JSON.parse(localStorage.getItem(BREW_STORE_KEY) || "null"); }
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
      taste: ["sour","balanced","bitter"].indexOf(data.taste) >= 0
        ? data.taste : null,
      savedBrewId: typeof data.savedBrewId === "string" ? data.savedBrewId : null,
      beanId: typeof data.beanId === "string" ? data.beanId : state.activeBeanId,
      recipe: done && typeof currentRecipeSnapshot === "function"
        ? currentRecipeSnapshot() : null
    };
    restoredBrew = true;
    startBtn.textContent = done ? t("restart")
      : timer.running ? t("pause") : t("resume");
    resetBtn.disabled = false;
    paintTimer();
    saveBrewState();
    if (timer.running){
      requestWakeLock();
      timer.raf = setTimeout(tick, 200);
    }
    if (onboarded) openBrewMode(startBtn);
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
    if (!state.sound) return;
    if (navigator.vibrate){
      try{ navigator.vibrate(kind === "finish" ? [160,90,160,90,160]
                            : kind === "warn" ? 40 : 120); }catch(e){}
    }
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
      bmPaused = $("bm-paused"), bmScaleLabel = $("bm-scale-label"),
      bmScale = $("bm-scale"), bmNext = $("bm-next"), bmNextText = $("bm-next-text"),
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
  var brewRating = { taste:null, savedBrewId:null, beanId:null, recipe:null };
  var ratingSaving = false;

  function resetBrewRating(captureBean){
    brewRating = { taste:null, savedBrewId:null,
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
    if (live < recipe.finish) paintBrewRing(live);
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
  function paintBrewMode(idx){
    if (!brewModeEl || !recipe || !recipe.steps.length) return;
    var elapsed = timer.elapsed;
    var bean = brewModeBean();
    bmContext.innerHTML = escapeHtml(bean ? t("brewContextBean", { name: bean.name })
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
    bmPaused.hidden = !(timer.started && !timer.running && !timer.done);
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
    var nextTextOverride = null, hideNextCount = false;
    if (timer.done){
      paintRating();
    } else if (isBloomFlow() && !timer.started){
      var bloomStep = recipe.steps[0];
      bmStepCount.textContent = t("readyBloomStep");
      bmCurrent.textContent = bloomStep.name;
      bmInstruction.textContent = t("prepBloom", { amt: bloomStep.amount });
      bmScaleLabel.textContent = t("brewModeScaleFirst");
      bmScale.innerHTML = cumulativeAt(0) + " <small>" + escapeHtml(t("brewModeGram")) + "</small>";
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
      bmScaleLabel.textContent = t("scaleNow");
      bmScale.innerHTML = cumulativeAt(0) + " <small>" + escapeHtml(t("brewModeGram")) + "</small>";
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
      bmScaleLabel.textContent = t("brewModeScaleReach");
      bmScale.innerHTML = cumulativeAt(1) + " <small>" + escapeHtml(t("brewModeGram")) + "</small>";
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
      bmScaleLabel.textContent = t("brewModeScaleReach");
      bmScale.innerHTML = cumulativeAt(2) + " <small>" + escapeHtml(t("brewModeGram")) + "</small>";
      nextTextOverride = t("nextDrawdownGuide",
        { from: fmtTime(recipe.finishFrom), to: fmtTime(recipe.finish) });
      nextAt = recipe.drawdownAt;
    } else if (isBloomFlow()){
      bmStepCount.textContent = t("brewModeDrawdownStep");
      bmCurrent.textContent = t("brewModeDrawdown");
      bmInstruction.textContent = t("drawdownHint",
          { to: fmtTime(recipe.finish) }) +
        (recipe.ice > 0 ? " — " + t("finishIce") : "");
      bmScaleLabel.textContent = t("brewModeScaleFinal");
      bmScale.innerHTML = cumulativeAt(total - 1) + " <small>" + escapeHtml(t("brewModeGram")) + "</small>";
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
      bmScaleLabel.textContent = t("brewModeScaleFirst");
      bmScale.innerHTML = cumulativeAt(0) + " <small>" + escapeHtml(t("brewModeGram")) + "</small>";
      nextStep = first; nextAt = first.at; nextIsPour = true;
    } else if (idx < total - 1 || !timer.started){
      var step = recipe.steps[idx];
      bmStepCount.textContent = t("brewModePourOf", { n: idx + 1, total: total });
      bmCurrent.textContent = step.name;
      bmInstruction.textContent = t("brewModePourNow", { amt: step.amount }) +
        (step.hint ? " — " + step.hint : "");
      bmScaleLabel.textContent = t("brewModeScaleReach");
      bmScale.innerHTML = cumulativeAt(idx) + " <small>" + escapeHtml(t("brewModeGram")) + "</small>";
      nextStep = recipe.steps[idx + 1] || null;
      nextAt = nextStep ? nextStep.at : recipe.finish;
      nextIsPour = !!nextStep;
    } else {
      bmStepCount.textContent = t("brewModeDrawdownStep");
      bmCurrent.textContent = t("finishTitle");
      bmInstruction.textContent = t("brewModeDrawdown") +
        (recipe.ice > 0 ? " — " + t("finishIce") : "");
      bmScaleLabel.textContent = t("brewModeScaleFinal");
      bmScale.innerHTML = cumulativeAt(total - 1) + " <small>" + escapeHtml(t("brewModeGram")) + "</small>";
      nextAt = recipe.finish;
    }

    if (!timer.done){
      var secondsLeft = nextAt == null ? 0
        : Math.max(0, Math.ceil(nextAt - elapsed));
      bmNextText.textContent = nextTextOverride != null ? nextTextOverride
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
          (timer.done ? " " + t("ratingAsk") : " " + bmNextText.textContent);
      }
    }
  }
  function paintRating(){
    if (!bmRatingSummary) return;
    var bean = brewRating.beanId && typeof findBean === "function"
      ? findBean(brewRating.beanId) : null;
    var snapshot = brewRating.recipe ||
      (recipe && typeof currentRecipeSnapshot === "function"
        ? currentRecipeSnapshot() : null);
    var summary = snapshot && typeof beanRecipeSummary === "function"
      ? beanRecipeSummary(snapshot) : "";
    bmRatingSummary.textContent = bean
      ? bean.name + (summary ? " • " + summary : "") : summary;
    var ratingTotal = $("bm-rating-total");
    if (ratingTotal){
      ratingTotal.hidden = timer.totalTime == null;
      ratingTotal.textContent = timer.totalTime == null ? ""
        : t("totalTimeDone", { time: fmtTime(timer.totalTime) });
    }
    document.querySelectorAll("[data-rating-taste]").forEach(function(btn){
      btn.setAttribute("aria-pressed",
        btn.dataset.ratingTaste === brewRating.taste ? "true" : "false");
    });
    bmSuggestion.textContent = brewRating.taste === "sour" ? t("ratingSourTip")
      : brewRating.taste === "bitter" ? t("ratingBitterTip")
      : brewRating.taste === "balanced" ? t("ratingBalancedTip") : "";
    bmRatingStatus.textContent = brewRating.savedBrewId && bean
      ? t("ratingSaved", { name: bean.name })
      : brewRating.taste && !bean ? t("ratingNoBean") : "";
  }
  function saveRating(taste){
    if (ratingSaving) return;
    brewRating.taste = taste;
    paintRating();
    saveBrewState();
    var bean = brewRating.beanId ? findBean(brewRating.beanId) : null;
    if (!bean) return;
    var snapshot = brewRating.recipe || currentRecipeSnapshot();
    var existing = brewRating.savedBrewId
      ? bean.brews.filter(function(b){ return b.id === brewRating.savedBrewId; })[0]
      : null;
    var previousTaste = existing ? existing.taste : null;
    var previousLast = bean.lastBrewedAt, previousUpdated = bean.updatedAt;
    var brew = existing || { id: beanId(), date: Date.now(), taste: taste,
                             note: "", recipe: snapshot };
    if (existing) existing.taste = taste;
    else bean.brews.unshift(brew);
    bean.lastBrewedAt = brew.date;
    bean.updatedAt = Date.now();
    ratingSaving = true;
    saveBeansAndRender(t("beanBrewSaved", { name: bean.name })).then(function(){
      ratingSaving = false;
      brewRating.savedBrewId = brew.id;
      paintRating();
      saveBrewState();
    }).catch(function(){
      ratingSaving = false;
      if (existing) existing.taste = previousTaste;
      else bean.brews = bean.brews.filter(function(b){ return b.id !== brew.id; });
      bean.lastBrewedAt = previousLast;
      bean.updatedAt = previousUpdated;
      renderBeans();
      paintRating();
      bmRatingStatus.textContent = t("ratingSaveError");
    });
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
  }
  function openPrep(opener){
    prepOpener = opener || document.activeElement;
    paintPrep();
    prepEl.querySelectorAll(".prep-item").forEach(function(item){
      item.setAttribute("aria-pressed", "false");
    });
    prepEl.hidden = false;
    document.body.classList.add("prep-open");
    try { $("prep-title").focus({ preventScroll: true }); }
    catch(e){ $("prep-title").focus(); }
  }
  function closePrep(restoreFocus){
    if (prepEl.hidden) return;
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
  prepEl.querySelectorAll(".prep-item").forEach(function(item){
    item.addEventListener("click", function(){
      item.setAttribute("aria-pressed",
        item.getAttribute("aria-pressed") === "true" ? "false" : "true");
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

  /* ---------- bean library ----------
     Photos, details, linked recipes, and brew history live only in
     this browser (IndexedDB, with localStorage as a fallback). They
     are never uploaded or synced. */
  var beans = [];
  var beansLoaded = false;
  var editingBeanId = null;
  var selectedBeanId = null;
  var beanPhotoData = "";
  var beanDbPromise = null;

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
        taste: ["sour", "balanced", "bitter"].indexOf(brew.taste) >= 0 ? brew.taste : "balanced",
        note: typeof brew.note === "string" ? brew.note : "",
        recipe: sanitizeBeanRecipe(brew.recipe)
      };
    }).sort(function(a,b){ return b.date - a.date; }) : [];
    return {
      id: typeof raw.id === "string" && raw.id ? raw.id : beanId(),
      name: raw.name.trim(),
      roastery: typeof raw.roastery === "string" ? raw.roastery : "",
      origin: typeof raw.origin === "string" ? raw.origin : "",
      roastDate: typeof raw.roastDate === "string" ? raw.roastDate : "",
      flavorNotes: typeof raw.flavorNotes === "string" ? raw.flavorNotes : "",
      process: typeof raw.process === "string" ? raw.process : "",
      weight: typeof raw.weight === "string" ? raw.weight : "",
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
  function readBeansFromLocal(){
    try {
      var parsed = JSON.parse(localStorage.getItem("rashfa-beans-v1") || "[]");
      return Array.isArray(parsed) ? parsed.map(sanitizeBean).filter(Boolean) : [];
    } catch(e){ return []; }
  }
  function loadBeans(){
    return openBeanDb().then(function(db){
      return new Promise(function(resolve, reject){
        var tx = db.transaction("beans", "readonly");
        var request = tx.objectStore("beans").getAll();
        request.onsuccess = function(){ resolve(request.result || []); };
        request.onerror = function(){ reject(request.error); };
      });
    }).then(function(rows){
      beans = rows.map(sanitizeBean).filter(Boolean);
      if (!beans.length){
        var localBeans = readBeansFromLocal();
        if (localBeans.length){
          beans = localBeans;
          return persistBeans().then(function(){
            try { localStorage.removeItem("rashfa-beans-v1"); } catch(e){}
          });
        }
      }
    }).catch(function(){
      beans = readBeansFromLocal();
    }).then(function(){
      beansLoaded = true;
      renderBeans();
    });
  }
  function persistBeans(){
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
    }).catch(function(){
      localStorage.setItem("rashfa-beans-v1", JSON.stringify(beans));
    });
  }
  function setBeansStatus(message, isError){
    var el = $("beans-status");
    el.textContent = message || "";
    el.classList.toggle("error", !!isError);
  }
  function currentRecipeSnapshot(){
    if (!recipe) recipe = compute();
    return {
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
      temp: recipe.temp || (recipe.ice > 0 ? 94 : 93),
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
      : taste === "bitter" ? t("tasteBitter") : t("tasteBalanced");
  }
  function beanCardHtml(bean){
    var lastBrew = bean.brews && bean.brews[0];
    var meta = "";
    if (bean.origin) meta += '<span class="bean-chip">' + escapeHtml(bean.origin) + '</span>';
    if (bean.roastDate) meta += '<span class="bean-chip">' +
      escapeHtml(t("beanRoastedOn", { date: formatBeanDate(bean.roastDate, false) })) + '</span>';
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
    var history = bean.brews.length
      ? '<ul class="bean-history-list">' + bean.brews.slice(0, 8).map(function(brew){
          return '<li><div class="bean-history-top"><span>' +
            escapeHtml(formatBeanDate(brew.date, true)) + '</span><span>' +
            escapeHtml(tasteLabel(brew.taste)) + '</span></div>' +
            (brew.recipe ? '<p>' + escapeHtml(beanRecipeSummary(brew.recipe)) + '<br>' +
              escapeHtml(beanPoursSummary(brew.recipe)) + '</p>' : '') +
            (brew.note ? '<p>' + escapeHtml(brew.note) + '</p>' : '') + '</li>';
        }).join("") + '</ul>'
      : '<p class="bean-last">' + escapeHtml(t("beanHistoryEmpty")) + '</p>';
    return '<article class="bean-card" data-bean-card="' + escapeHtml(bean.id) + '">' +
      '<div class="bean-photo">' + photo +
      (lastBrew ? '<span class="bean-taste-badge">' + escapeHtml(tasteLabel(lastBrew.taste)) + '</span>' : '') +
      '</div><div class="bean-body">' +
      '<h3 class="bean-title">' + escapeHtml(bean.name) + '</h3>' +
      (bean.roastery ? '<p class="bean-roastery">' + escapeHtml(bean.roastery) + '</p>' : '') +
      (meta ? '<div class="bean-meta">' + meta + '</div>' : '') +
      (bean.notes ? '<p class="bean-notes">' + escapeHtml(bean.notes) + '</p>' : '') +
      recipeHtml +
      '<p class="bean-last">' + escapeHtml(lastBrew
        ? t("beanLastBrew", { date: formatBeanDate(lastBrew.date, true) })
        : t("beanNeverBrewed")) + '</p>' +
      '<div class="bean-actions">' +
      (bean.recipe ? '<button type="button" class="btn primary" data-bean-action="use">' + escapeHtml(t("beanUseRecipe")) + '</button>' : '') +
      '<button type="button" class="btn" data-bean-action="save-current">' + escapeHtml(t("beanSaveCurrent")) + '</button>' +
      '<button type="button" class="btn" data-bean-action="log">' + escapeHtml(t("beanLogBrew")) + '</button>' +
      '<button type="button" class="btn" data-bean-action="history">' + escapeHtml(t("beanHistory")) + '</button>' +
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
      '<div class="bean-actions" style="margin-top:10px">' +
      '<button type="button" class="btn primary" data-bean-action="save-brew">' + escapeHtml(t("beanSaveBrew")) + '</button>' +
      '<button type="button" class="btn" data-bean-action="cancel-log">' + escapeHtml(t("cancel")) + '</button>' +
      '</div></div>' +
      '<div class="bean-history" data-bean-history hidden><h3>' + escapeHtml(t("beanHistory")) + '</h3>' + history + '</div>' +
      '<div class="bean-delete-confirm" data-bean-delete hidden><p class="bean-last">' +
      escapeHtml(t("beanDeleteConfirm", { name: bean.name })) + '</p>' +
      '<div class="bean-actions" style="margin-top:10px">' +
      '<button type="button" class="btn danger" data-bean-action="confirm-delete">' + escapeHtml(t("beanDeleteYes")) + '</button>' +
      '<button type="button" class="btn" data-bean-action="cancel-delete">' + escapeHtml(t("cancel")) + '</button>' +
      '</div></div>' +
      '</div></article>';
  }
  function shelfCardHtml(bean){
    var lastBrew = bean.brews && bean.brews[0];
    var thumb = bean.photo
      ? '<img src="' + bean.photo + '" alt="">'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l1 18H5z"/><path d="M6 3l1.2 4h9.6L18 3"/><path d="M12 10c-2 0-3.2 1.7-3.2 3.7S10 17.5 12 17.5s3.2-1.7 3.2-3.8S14 10 12 10z"/></svg>';
    return '<button type="button" class="shelf-card" data-shelf-bean="' + escapeHtml(bean.id) +
      '" aria-pressed="' + (bean.id === selectedBeanId ? "true" : "false") + '">' +
      '<span class="shelf-thumb">' + thumb + '</span>' +
      '<span class="shelf-copy"><b>' + escapeHtml(bean.name) + '</b><span>' +
      escapeHtml(bean.roastDate
        ? t("beanRoastedOn", { date: formatBeanDate(bean.roastDate, false) })
        : t("beanNoRoastDate")) + '</span></span>' +
      (lastBrew ? '<span class="shelf-taste">' + escapeHtml(tasteLabel(lastBrew.taste)) + '</span>' : '') +
      '</button>';
  }
  function renderBeans(){
    var grid = $("beans-grid"), empty = $("beans-empty"), detail = $("beans-detail");
    if (!grid || !empty || !detail) return;
    if (!beansLoaded){
      grid.innerHTML = "";
      detail.innerHTML = "";
      empty.hidden = true;
      $("beans-count").textContent = "";
      $("beans-next").disabled = true;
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
    if (!visible.some(function(bean){ return bean.id === selectedBeanId; }))
      selectedBeanId = visible.length ? visible[0].id : null;
    var selected = selectedBeanId ? findBean(selectedBeanId) : null;
    $("beans-count").textContent = t("beansAll", { n: beans.length });
    empty.hidden = beans.length > 0;
    grid.innerHTML = visible.map(shelfCardHtml).join("") +
      '<button type="button" class="shelf-new" id="bean-add-shelf"><span class="plus" aria-hidden="true">+</span><span>' +
      escapeHtml(t("beanNewBag")) + '</span></button>' +
      (beans.length && !visible.length
        ? '<div class="beans-empty"><p>' + escapeHtml(t("beansNoResults")) + '</p></div>' : "");
    detail.innerHTML = selected ? beanCardHtml(selected) : "";
    $("beans-next").disabled = !selected;
    if (typeof paintCup === "function") paintCup();
    var dialog = $("bean-dialog");
    if (dialog && dialog.open){
      $("bean-form-title").textContent = editingBeanId ? t("beanEditTitle") : t("beanAddTitle");
      $("bean-current-recipe").textContent =
        t("beanCurrentRecipe", { summary: beanRecipeSummary(currentRecipeSnapshot()) });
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
      setBeansStatus(t("beanStorageError"), true);
      throw new Error("bean storage failed");
    });
  }
  function setBeanPhotoPreview(){
    var preview = $("bean-photo-preview");
    preview.innerHTML = beanPhotoData
      ? '<img src="' + beanPhotoData + '" alt="">'
      : '<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l1 18H5z"/><path d="M6 3l1.2 4h9.6L18 3"/><path d="M12 10c-2 0-3.2 1.7-3.2 3.7S10 17.5 12 17.5s3.2-1.7 3.2-3.8S14 10 12 10z"/></svg><div>' +
        escapeHtml(t("beanNoPhoto")) + '</div></div>';
    $("bean-remove-photo").hidden = !beanPhotoData;
  }
  function openBeanForm(bean, preset){
    preset = preset || {};
    editingBeanId = bean ? bean.id : null;
    beanPhotoData = bean ? bean.photo : (preset.photo || "");
    $("bean-form-title").textContent = bean ? t("beanEditTitle") : t("beanAddTitle");
    $("bean-name").value = bean ? bean.name : (preset.name || "");
    $("bean-roastery").value = bean ? bean.roastery : "";
    $("bean-origin").value = bean ? bean.origin : "";
    $("bean-roast-date").value = bean ? bean.roastDate : "";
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
    setBeanPhotoPreview();
    var dialog = $("bean-dialog");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    setTimeout(function(){ $("bean-name").focus(); }, 50);
  }
  function closeBeanForm(){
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
  function applyBeanRecipe(bean){
    var data = bean.recipe;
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

  function openManualBeanForm(){
    openBeanForm(null, { name: ($("beans-search").value || "").trim() });
  }
  $("bean-manual-add").addEventListener("click", openManualBeanForm);
  $("beans-search").addEventListener("input", renderBeans);
  $("beans-search").addEventListener("keydown", function(event){
    if (event.key === "Enter"){
      event.preventDefault();
      openManualBeanForm();
    }
  });
  $("beans-grid").addEventListener("click", function(event){
    if (event.target.closest("#bean-add-shelf")){
      openBeanForm(null);
      return;
    }
    var shelfCard = event.target.closest("[data-shelf-bean]");
    if (!shelfCard) return;
    selectedBeanId = shelfCard.dataset.shelfBean;
    renderBeans();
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
    var bean = {
      id: existing ? existing.id : beanId(),
      name: name,
      roastery: $("bean-roastery").value.trim(),
      origin: $("bean-origin").value.trim(),
      roastDate: $("bean-roast-date").value,
      flavorNotes: $("bean-flavor").value.trim(),
      process: $("bean-process").value.trim(),
      weight: $("bean-weight").value.trim(),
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
    saveBeansAndRender(t(existing ? "beanUpdated" : "beanSaved", { name: name }))
      .then(function(){
        closeBeanForm();
        if (!existing) openCupPage(bean);
        else showPage("beans");
      })
      .catch(function(){
        $("bean-form-error").textContent = t("beanStorageError");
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
    if (action === "use") applyBeanRecipe(bean);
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
    } else if (action === "delete"){
      card.querySelector("[data-bean-delete]").hidden = false;
    } else if (action === "cancel-delete"){
      card.querySelector("[data-bean-delete]").hidden = true;
    } else if (action === "confirm-delete"){
      beans = beans.filter(function(item){ return item.id !== bean.id; });
      saveBeansAndRender(t("beanDeleted", { name: bean.name })).catch(function(){});
    } else if (action === "save-brew"){
      var selected = card.querySelector('[data-taste][aria-pressed="true"]');
      var brew = {
        id: beanId(),
        date: Date.now(),
        taste: selected ? selected.dataset.taste : "balanced",
        note: card.querySelector("[data-brew-note]").value.trim(),
        recipe: currentRecipeSnapshot()
      };
      bean.brews.unshift(brew);
      bean.lastBrewedAt = brew.date;
      bean.updatedAt = brew.date;
      saveBeansAndRender(t("beanBrewSaved", { name: bean.name })).catch(function(){});
    }
  });


  /* ---------- separate pages + hamburger drawer + settings ---------- */
  var PAGES = ["home","beans","cup","brew","recipes","about","settings"];
  var currentPage = "home";
  var lastDrawerFocus = null;
  function pageTitleKey(page){
    return { home:"navCalc", beans:"navBeans", cup:"navCup", brew:"navBrew",
             recipes:"navMyRecipes", about:"navAbout", settings:"settingsTitle" }[page] || "navCalc";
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
  function paintSettings(){
    paintRatio();
    paintMode();
    if (typeof paintSound === "function" && typeof soundBtn !== "undefined" && soundBtn) paintSound();
    var title = $("header-page-title");
    if (title) title.textContent = t(pageTitleKey(currentPage));
  }
  function showPage(page, options){
    options = options || {};
    if (PAGES.indexOf(page) < 0) page = "home";
    currentPage = page;
    document.body.dataset.page = page;
    if (page === "recipes" && !state.customEnabled) setSource(true);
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
      beans = [];
      selectedBeanId = null;
      langMode = "auto";
      onboarded = false; // cleared device = first visit again next time
      state.grams = 20; state.mode = "hot"; state.ratio = 15; state.sound = true;
      state.customEnabled = false; state.custom = null;
      state.cup = sanitizeCup(null); state.activeBeanId = null;
      gramsInput.value = 20; gramsRange.value = 20;
      $("custom-fields").hidden = true;
      $("auto-fields").hidden = false;
      document.querySelectorAll("#source-segmented button").forEach(function(b){
        b.setAttribute("aria-pressed", b.dataset.source === "auto" ? "true" : "false");
      });
      try {
        localStorage.removeItem("rashfa-v1");
        localStorage.removeItem("rashfa-beans-v1");
        localStorage.removeItem("rashfa-brew-v1");
        localStorage.removeItem("rashfa-install-dismissed");
      } catch(e){}
      if (deviceLang() !== lang) applyLanguage(deviceLang());
      persistBeans().catch(function(){}).then(function(){
        renderBeans();
        render();
        paintCup();
        try { localStorage.removeItem("rashfa-v1"); } catch(e){}
        document.querySelectorAll("[data-clear-confirm]").forEach(function(box){ box.hidden = true; });
        document.querySelectorAll("[data-clear-status]").forEach(function(el){
          el.textContent = t("clearDataDone");
        });
        showPage("settings");
        if (typeof paintInstall === "function") paintInstall();
      });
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
      state.cup.unit = btn.dataset.cupUnit;
      paintCup();
      saveState();
    });
  });
  $("cup-minus").addEventListener("click", function(){
    setCupAmount(Number($("cup-amount").value) - (state.cup.unit === "g" ? 1 : 10));
  });
  $("cup-plus").addEventListener("click", function(){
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
    document.querySelectorAll("[data-ocr-field]").forEach(function(field){
      field.classList.remove("ocr-auto", "ocr-missing");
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
    return out;
  }
  function applyOcrFields(info, rawText){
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
      if (field) field.classList.toggle("ocr-auto", filledByOcr);
      if (field) field.classList.toggle("ocr-missing", !filledByOcr && !(input && input.value.trim()));
      if (badge){
        if (filledByOcr){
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
      var found = applyOcrFields(info, merged.text);
      if (found > 0)
        setOcrStatus("done", t("ocrDoneTitle"), t("ocrDoneText", { n: found }));
      else
        setOcrStatus("weak", t("ocrWeakTitle"), t("ocrWeakText"));
    }).catch(function(){
      if (token !== ocrToken) return;
      applyOcrFields({}, "");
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
    ["متوسطة مائلة للناعم", "medium-fine"]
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
    try { return localStorage.getItem("rashfa-install-dismissed") === "1"; }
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
      try { localStorage.setItem("rashfa-install-dismissed", "1"); } catch(e){}
      paintInstall();
    });
  });
  // Ask for the widest service-worker scope the host allows (the page's
  // own folder). If the host only allows assets/, registration of the
  // wide scope is refused and we fall back quietly; the installed app
  // then loads from the network like the site, with no offline promise.
  if ("serviceWorker" in navigator
      && (location.protocol === "https:" || location.hostname === "localhost")){
    navigator.serviceWorker.register("data:application/javascript;base64,LyogUmFzaGZhIHNlcnZpY2Ugd29ya2VyLgogICBUaGUgcGFnZSBhc2tzIGZvciB0aGUgd2lkZXN0IHNjb3BlIHRoZSBob3N0IGFsbG93cy4gSWYgdGhlIGhvc3Qgb25seQogICBhbGxvd3MgdGhlIGFzc2V0cy8gc2NvcGUsIHRoaXMgd29ya2VyIHNpbXBseSBuZXZlciBjb250cm9scyB0aGUgcGFnZQogICBhbmQgdGhlIGluc3RhbGxlZCBhcHAgbG9hZHMgZnJvbSB0aGUgbmV0d29yayBsaWtlIHRoZSBzaXRlIGRvZXMuCiAgIElmIHRoZSB3aWRlciBzY29wZSBpcyBhbGxvd2VkLCBuYXZpZ2F0aW9ucyBzdGF5IG5ldHdvcmstZmlyc3QgKHNvIGEKICAgbmV3IHZlcnNpb24gaXMgbmV2ZXIgbWFza2VkIGJ5IGEgc3RhbGUgY2FjaGUpIHdpdGggdGhlIGxhc3QgbG9hZGVkCiAgIHBhZ2UgYXMgYW4gb2ZmbGluZSBmYWxsYmFjaywgYW5kIHN0YXRpYyBhc3NldHMgYXJlIHJlZnJlc2hlZCBpbiB0aGUKICAgYmFja2dyb3VuZC4gKi8KdmFyIENBQ0hFID0gInJhc2hmYS1jYWNoZS12MyI7CnZhciBDT1JFID0gWwogICIuLi8iLAogICJtYW5pZmVzdC5qc29uIiwKICAiaWNvbnMvaWNvbi0xOTIucG5nIiwKICAiaWNvbnMvaWNvbi01MTIucG5nIiwKICAiaWNvbnMvYXBwbGUtdG91Y2gtaWNvbi0xODAucG5nIiwKICAiZm9udHMvcmVlbS1rdWZpLWFyYWJpYy53b2ZmMiIsCiAgImZvbnRzL2libS1wbGV4LXNhbnMtYXJhYmljLTQwMC1hcmFiaWMud29mZjIiLAogICJmb250cy9pYm0tcGxleC1zYW5zLWFyYWJpYy03MDAtYXJhYmljLndvZmYyIgpdOwoKc2VsZi5hZGRFdmVudExpc3RlbmVyKCJpbnN0YWxsIiwgZnVuY3Rpb24gKGV2ZW50KSB7CiAgZXZlbnQud2FpdFVudGlsKAogICAgY2FjaGVzLm9wZW4oQ0FDSEUpLnRoZW4oZnVuY3Rpb24gKGNhY2hlKSB7CiAgICAgIHJldHVybiBQcm9taXNlLmFsbChDT1JFLm1hcChmdW5jdGlvbiAodXJsKSB7CiAgICAgICAgcmV0dXJuIGNhY2hlLmFkZCh1cmwpLmNhdGNoKGZ1bmN0aW9uICgpIHsgLyogb3B0aW9uYWwgKi8gfSk7CiAgICAgIH0pKTsKICAgIH0pLnRoZW4oZnVuY3Rpb24gKCkgeyByZXR1cm4gc2VsZi5za2lwV2FpdGluZygpOyB9KQogICk7Cn0pOwoKc2VsZi5hZGRFdmVudExpc3RlbmVyKCJhY3RpdmF0ZSIsIGZ1bmN0aW9uIChldmVudCkgewogIGV2ZW50LndhaXRVbnRpbCgKICAgIGNhY2hlcy5rZXlzKCkudGhlbihmdW5jdGlvbiAoa2V5cykgewogICAgICByZXR1cm4gUHJvbWlzZS5hbGwoa2V5cy5tYXAoZnVuY3Rpb24gKGtleSkgewogICAgICAgIHJldHVybiBrZXkgPT09IENBQ0hFID8gbnVsbCA6IGNhY2hlcy5kZWxldGUoa2V5KTsKICAgICAgfSkpOwogICAgfSkudGhlbihmdW5jdGlvbiAoKSB7IHJldHVybiBzZWxmLmNsaWVudHMuY2xhaW0oKTsgfSkKICApOwp9KTsKCnNlbGYuYWRkRXZlbnRMaXN0ZW5lcigiZmV0Y2giLCBmdW5jdGlvbiAoZXZlbnQpIHsKICB2YXIgcmVxdWVzdCA9IGV2ZW50LnJlcXVlc3Q7CiAgaWYgKHJlcXVlc3QubWV0aG9kICE9PSAiR0VUIikgcmV0dXJuOwogIHZhciB1cmwgPSBuZXcgVVJMKHJlcXVlc3QudXJsKTsKICBpZiAodXJsLm9yaWdpbiAhPT0gc2VsZi5sb2NhdGlvbi5vcmlnaW4pIHJldHVybjsKCiAgaWYgKHJlcXVlc3QubW9kZSA9PT0gIm5hdmlnYXRlIikgewogICAgZXZlbnQucmVzcG9uZFdpdGgoCiAgICAgIGZldGNoKHJlcXVlc3QpLnRoZW4oZnVuY3Rpb24gKHJlc3BvbnNlKSB7CiAgICAgICAgdmFyIGNvcHkgPSByZXNwb25zZS5jbG9uZSgpOwogICAgICAgIGNhY2hlcy5vcGVuKENBQ0hFKS50aGVuKGZ1bmN0aW9uIChjYWNoZSkgeyBjYWNoZS5wdXQoIi4uLyIsIGNvcHkpOyB9KTsKICAgICAgICByZXR1cm4gcmVzcG9uc2U7CiAgICAgIH0pLmNhdGNoKGZ1bmN0aW9uICgpIHsKICAgICAgICByZXR1cm4gY2FjaGVzLm1hdGNoKCIuLi8iLCB7IGlnbm9yZVNlYXJjaDogdHJ1ZSB9KTsKICAgICAgfSkKICAgICk7CiAgICByZXR1cm47CiAgfQoKICBldmVudC5yZXNwb25kV2l0aCgKICAgIGNhY2hlcy5tYXRjaChyZXF1ZXN0LCB7IGlnbm9yZVNlYXJjaDogdHJ1ZSB9KS50aGVuKGZ1bmN0aW9uIChjYWNoZWQpIHsKICAgICAgdmFyIG5ldHdvcmsgPSBmZXRjaChyZXF1ZXN0KS50aGVuKGZ1bmN0aW9uIChyZXNwb25zZSkgewogICAgICAgIGlmIChyZXNwb25zZSAmJiByZXNwb25zZS5vaykgewogICAgICAgICAgdmFyIGNvcHkgPSByZXNwb25zZS5jbG9uZSgpOwogICAgICAgICAgY2FjaGVzLm9wZW4oQ0FDSEUpLnRoZW4oZnVuY3Rpb24gKGNhY2hlKSB7IGNhY2hlLnB1dChyZXF1ZXN0LCBjb3B5KTsgfSk7CiAgICAgICAgfQogICAgICAgIHJldHVybiByZXNwb25zZTsKICAgICAgfSkuY2F0Y2goZnVuY3Rpb24gKCkgeyByZXR1cm4gY2FjaGVkOyB9KTsKICAgICAgcmV0dXJuIGNhY2hlZCB8fCBuZXR3b3JrOwogICAgfSkKICApOwp9KTsK", { scope: "./" })
      .catch(function(){
        return navigator.serviceWorker.register("data:application/javascript;base64,LyogUmFzaGZhIHNlcnZpY2Ugd29ya2VyLgogICBUaGUgcGFnZSBhc2tzIGZvciB0aGUgd2lkZXN0IHNjb3BlIHRoZSBob3N0IGFsbG93cy4gSWYgdGhlIGhvc3Qgb25seQogICBhbGxvd3MgdGhlIGFzc2V0cy8gc2NvcGUsIHRoaXMgd29ya2VyIHNpbXBseSBuZXZlciBjb250cm9scyB0aGUgcGFnZQogICBhbmQgdGhlIGluc3RhbGxlZCBhcHAgbG9hZHMgZnJvbSB0aGUgbmV0d29yayBsaWtlIHRoZSBzaXRlIGRvZXMuCiAgIElmIHRoZSB3aWRlciBzY29wZSBpcyBhbGxvd2VkLCBuYXZpZ2F0aW9ucyBzdGF5IG5ldHdvcmstZmlyc3QgKHNvIGEKICAgbmV3IHZlcnNpb24gaXMgbmV2ZXIgbWFza2VkIGJ5IGEgc3RhbGUgY2FjaGUpIHdpdGggdGhlIGxhc3QgbG9hZGVkCiAgIHBhZ2UgYXMgYW4gb2ZmbGluZSBmYWxsYmFjaywgYW5kIHN0YXRpYyBhc3NldHMgYXJlIHJlZnJlc2hlZCBpbiB0aGUKICAgYmFja2dyb3VuZC4gKi8KdmFyIENBQ0hFID0gInJhc2hmYS1jYWNoZS12MyI7CnZhciBDT1JFID0gWwogICIuLi8iLAogICJtYW5pZmVzdC5qc29uIiwKICAiaWNvbnMvaWNvbi0xOTIucG5nIiwKICAiaWNvbnMvaWNvbi01MTIucG5nIiwKICAiaWNvbnMvYXBwbGUtdG91Y2gtaWNvbi0xODAucG5nIiwKICAiZm9udHMvcmVlbS1rdWZpLWFyYWJpYy53b2ZmMiIsCiAgImZvbnRzL2libS1wbGV4LXNhbnMtYXJhYmljLTQwMC1hcmFiaWMud29mZjIiLAogICJmb250cy9pYm0tcGxleC1zYW5zLWFyYWJpYy03MDAtYXJhYmljLndvZmYyIgpdOwoKc2VsZi5hZGRFdmVudExpc3RlbmVyKCJpbnN0YWxsIiwgZnVuY3Rpb24gKGV2ZW50KSB7CiAgZXZlbnQud2FpdFVudGlsKAogICAgY2FjaGVzLm9wZW4oQ0FDSEUpLnRoZW4oZnVuY3Rpb24gKGNhY2hlKSB7CiAgICAgIHJldHVybiBQcm9taXNlLmFsbChDT1JFLm1hcChmdW5jdGlvbiAodXJsKSB7CiAgICAgICAgcmV0dXJuIGNhY2hlLmFkZCh1cmwpLmNhdGNoKGZ1bmN0aW9uICgpIHsgLyogb3B0aW9uYWwgKi8gfSk7CiAgICAgIH0pKTsKICAgIH0pLnRoZW4oZnVuY3Rpb24gKCkgeyByZXR1cm4gc2VsZi5za2lwV2FpdGluZygpOyB9KQogICk7Cn0pOwoKc2VsZi5hZGRFdmVudExpc3RlbmVyKCJhY3RpdmF0ZSIsIGZ1bmN0aW9uIChldmVudCkgewogIGV2ZW50LndhaXRVbnRpbCgKICAgIGNhY2hlcy5rZXlzKCkudGhlbihmdW5jdGlvbiAoa2V5cykgewogICAgICByZXR1cm4gUHJvbWlzZS5hbGwoa2V5cy5tYXAoZnVuY3Rpb24gKGtleSkgewogICAgICAgIHJldHVybiBrZXkgPT09IENBQ0hFID8gbnVsbCA6IGNhY2hlcy5kZWxldGUoa2V5KTsKICAgICAgfSkpOwogICAgfSkudGhlbihmdW5jdGlvbiAoKSB7IHJldHVybiBzZWxmLmNsaWVudHMuY2xhaW0oKTsgfSkKICApOwp9KTsKCnNlbGYuYWRkRXZlbnRMaXN0ZW5lcigiZmV0Y2giLCBmdW5jdGlvbiAoZXZlbnQpIHsKICB2YXIgcmVxdWVzdCA9IGV2ZW50LnJlcXVlc3Q7CiAgaWYgKHJlcXVlc3QubWV0aG9kICE9PSAiR0VUIikgcmV0dXJuOwogIHZhciB1cmwgPSBuZXcgVVJMKHJlcXVlc3QudXJsKTsKICBpZiAodXJsLm9yaWdpbiAhPT0gc2VsZi5sb2NhdGlvbi5vcmlnaW4pIHJldHVybjsKCiAgaWYgKHJlcXVlc3QubW9kZSA9PT0gIm5hdmlnYXRlIikgewogICAgZXZlbnQucmVzcG9uZFdpdGgoCiAgICAgIGZldGNoKHJlcXVlc3QpLnRoZW4oZnVuY3Rpb24gKHJlc3BvbnNlKSB7CiAgICAgICAgdmFyIGNvcHkgPSByZXNwb25zZS5jbG9uZSgpOwogICAgICAgIGNhY2hlcy5vcGVuKENBQ0hFKS50aGVuKGZ1bmN0aW9uIChjYWNoZSkgeyBjYWNoZS5wdXQoIi4uLyIsIGNvcHkpOyB9KTsKICAgICAgICByZXR1cm4gcmVzcG9uc2U7CiAgICAgIH0pLmNhdGNoKGZ1bmN0aW9uICgpIHsKICAgICAgICByZXR1cm4gY2FjaGVzLm1hdGNoKCIuLi8iLCB7IGlnbm9yZVNlYXJjaDogdHJ1ZSB9KTsKICAgICAgfSkKICAgICk7CiAgICByZXR1cm47CiAgfQoKICBldmVudC5yZXNwb25kV2l0aCgKICAgIGNhY2hlcy5tYXRjaChyZXF1ZXN0LCB7IGlnbm9yZVNlYXJjaDogdHJ1ZSB9KS50aGVuKGZ1bmN0aW9uIChjYWNoZWQpIHsKICAgICAgdmFyIG5ldHdvcmsgPSBmZXRjaChyZXF1ZXN0KS50aGVuKGZ1bmN0aW9uIChyZXNwb25zZSkgewogICAgICAgIGlmIChyZXNwb25zZSAmJiByZXNwb25zZS5vaykgewogICAgICAgICAgdmFyIGNvcHkgPSByZXNwb25zZS5jbG9uZSgpOwogICAgICAgICAgY2FjaGVzLm9wZW4oQ0FDSEUpLnRoZW4oZnVuY3Rpb24gKGNhY2hlKSB7IGNhY2hlLnB1dChyZXF1ZXN0LCBjb3B5KTsgfSk7CiAgICAgICAgfQogICAgICAgIHJldHVybiByZXNwb25zZTsKICAgICAgfSkuY2F0Y2goZnVuY3Rpb24gKCkgeyByZXR1cm4gY2FjaGVkOyB9KTsKICAgICAgcmV0dXJuIGNhY2hlZCB8fCBuZXR3b3JrOwogICAgfSkKICApOwp9KTsK");
      })
      .catch(function(){ /* install still works without a worker */ });
  }
  paintInstall();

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
    paintOnboard();
    var title = onboardSlides[onboardIndex].querySelector("h2");
    $("onboard-live").textContent =
      t("onboardStep", { n: onboardIndex + 1, total: onboardSlides.length })
      + (title ? " — " + title.textContent.trim() : "");
    if (focusHeading && title) title.focus({ preventScroll: true });
  }
  function openOnboarding(){
    onboardReturnFocus = document.activeElement;
    onboardEl.hidden = false;
    document.body.classList.add("onboard-open");
    goOnboard(0, true);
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
    btn.addEventListener("click", openOnboarding);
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

  document.getElementById("footer-year").textContent = new Date().getFullYear();
  // A brew left running/paused/finished on this device takes over the
  // recipe state, so the restored timer matches its own pours.
  prepareRestoredBrew();
  // Restore last settings saved on this device.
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
  selectedBeanId = state.activeBeanId;
  applyLanguage(resolvedLang());
  paintMode();
  paintRatio();
  paintCup();
  paintSettings();
  var initialPage = pageFromHash() || (state.customEnabled ? "recipes" : "home");
  if (initialPage === "cup") openCupPage();
  else showPage(initialPage, { keepHash: !!pageFromHash(), keepSource: true, keepScroll: true });
  // First visit: the intro opens over the app (the head script kept
  // the app hidden until now so nothing flashes underneath).
  document.documentElement.classList.remove("onboard-pending");
  if (!onboarded) openOnboarding();
  activateRestoredBrew();
  loadBeans().then(function(){
    if (state.activeBeanId && findBean(state.activeBeanId)) selectedBeanId = state.activeBeanId;
    renderBeans();
    paintCup();
    updateBrewContext();
    if (timer.started || timer.done) paintTimer();
  });
})();
