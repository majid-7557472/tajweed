/* =========================================================
   TAJWEED SITE — APP LOGIC
   1) i18n text        2) makharij regions       3) letters data
   4) lessons data      5) benefits data          6) quiz data
   7) audio player      8) render functions       9) nav/theme/events
   ========================================================= */

/* ---------- 1. STATIC UI TEXT (3 languages) ---------- */
const I18N = {
  en: {
    siteName:"Tajweed", navHome:"Home", navLetters:"Makharij", navRules:"Rules", navQuran:"Qur'an", navBenefits:"Benefits", navQuiz:"Quiz",
    quranTitle:"Read &amp; Listen to the Qur'an", quranSub:"Every Surah, with real recitation audio (Sheikh Mishary Alafasy) for every verse — practice the makharij and rules you just learned on the real thing.",
    quranSearchPh:"Search a Surah by name or number...", backToSurahs:"All Surahs",
    quranLoading:"Loading from the Qur'an library…", quranError:"Could not reach the Qur'an library right now. Please check your internet connection and try again.",
    playSurah:"Play Surah", pauseSurah:"Pause", versesLabel:"verses",
    heroEyebrow:"اقْرَأْ — Read, and Read Correctly",
    heroTitle:"Learn to Recite the Qur'an the Way It Was Revealed",
    heroSub:"Tajweed is the science of pronouncing every Arabic letter from its correct point of articulation, with its correct rules. Learn it here through short lessons, real examples, and audio — in English, Urdu, or Arabic.",
    heroCta:"Start Learning", heroCtaSecondary:"Explore the Rules",
    whyTitle:"Why Tajweed Matters",
    why1Title:"Meaning Can Change", why1Body:"A single mispronounced letter in the Qur'an can shift the meaning of a word entirely. Tajweed protects the text from being altered through the tongue.",
    why2Title:"A Preserved Tradition", why2Body:"The Qur'an has been recited letter-for-letter, generation after generation, since it was revealed. Tajweed is how that chain of correct recitation continues.",
    why3Title:"A Command, Not a Suggestion", why3Body:"Allah says in the Qur'an: \"and recite the Qur'an with measured recitation\" (73:4). Reciting beautifully and correctly is part of honoring the revelation itself.",
    downsideTitle:"What Happens Without Tajweed?",
    downside1:"Letters get blurred together, so words start to sound like other words.",
    downside2:"The rhythm and stretching (madd) of the recitation is lost.",
    downside3:"Meaning can shift by accident — sometimes seriously.",
    downside4:"The reciter misses out on the extra reward promised for careful, correct recitation.",
    ctaTitle:"Ready to begin?", ctaBody:"Start with the makharij, move on to the lessons, and practice with the quiz. A little every day is enough.",
    lettersTitle:"Makharij &amp; The Arabic Letters", lettersSub:"Every letter is produced from one exact point (makhraj) in five regions of the mouth and throat. Explore each region below, then open any letter to hear it and see roughly where it is articulated.",
    lettersGridTitle:"All 29 Letters",
    lettersSearchPh:"Search a letter, sound, or name...",
    rulesTitle:"Rules of Tajweed — Lesson by Lesson", rulesSub:"Twelve short lessons covering Noon Sakin & Tanween, Meem Sakin, Madd, Qalqalah and Ghunnah. Tap a lesson to open it.",
    backToLessons:"All Lessons",
    benefitsTitle:"Benefits of Learning Tajweed", benefitsSub:"A short reminder of why this effort is worth it.",
    hadith1:"\"The one who is skilled in the Qur'an is with the noble, righteous angels, and the one who recites the Qur'an while finding it difficult, struggling with it, will have a double reward.\" (Bukhari & Muslim)",
    quizTitle:"Practice Quiz", quizSub:"Test what you've learned. Your score won't be saved anywhere — just for you.",
    footerText:"Built to help every believer recite the Qur'an with care.",
    footerNote:"Letter audio on the Makharij page is real recordings bundled with this site (works fully offline). Lesson examples and Qur'an audio use your browser's speech engine or a live internet stream where noted.",
    contactLabel:"Questions or feedback? Get in touch:",
    playAudio:"Listen", makhrajLabel:"Point of articulation", exampleLabel:"Example",
    catNoon:"A. Noon Sakinah & Tanween", catMeem:"B. Meem Sakinah Rules", catMadd:"C. Madd (Elongation)", catQalqalah:"D. Qalqalah", catGhunnah:"E. Ghunnah",
    lettersInvolved:"Letters involved",
    quizNext:"Next", quizPrev:"Back", quizFinish:"See Result", quizRestart:"Try Again",
    quizScoreText:"You scored", quizOf:"out of",
    navReadQuran:"Read Qur'an (PDF)",
    readQuranTitle:"Read Qur'an — Full Mushaf (PDF)",
    readQuranSub:"The complete Qur'an, Juz by Juz (Para 1–30), in the classic printed mushaf layout — pick 15-line or 16-line, then open or download any Juz to read on-screen or save for offline reading.",
    readQuranPickLayout:"Choose a layout:",
    readQuran16:"16-Line Mushaf",
    readQuran15:"15-Line Mushaf (Hafezi)",
    readQuranJuzLabel:"Juz (Para)",
    readQuranView:"View",
    readQuranDownload:"Save",
    readQuranFullTitle:"Full Qur'an — single file",
    readQuranFullBody:"All 30 Juz of the 16-line mushaf in one PDF (large file, ~442 MB) — best for saving once and reading fully offline afterwards.",
    readQuranNote:"These PDFs are hosted by their original publishers/uploaders, not by this site, so opening or saving one needs an internet connection at that moment. Once saved to your device, they open completely offline afterwards, like any other PDF."
  },
  ur: {
    siteName:"تجوید", navHome:"ہوم", navLetters:"مخارج", navRules:"قواعد", navQuran:"قرآن", navBenefits:"فوائد", navQuiz:"کوئز",
    quranTitle:"قرآن پڑھیں اور سنیں", quranSub:"ہر سورت، ہر آیت کی اصل تلاوت آڈیو (شیخ مشاری العفاسی) کے ساتھ — جو مخارج اور قواعد ابھی سیکھے، انہیں اصل تلاوت پر آزمائیں۔",
    quranSearchPh:"سورت کا نام یا نمبر تلاش کریں...", backToSurahs:"تمام سورتیں",
    quranLoading:"قرآن لائبریری سے لوڈ ہو رہا ہے…", quranError:"ابھی قرآن لائبریری تک رسائی نہیں ہو سکی۔ براہ کرم انٹرنیٹ کنکشن چیک کر کے دوبارہ کوشش کریں۔",
    playSurah:"سورت سنیں", pauseSurah:"روکیں", versesLabel:"آیات",
    heroEyebrow:"اقْرَأْ — پڑھو، اور صحیح پڑھو",
    heroTitle:"قرآن کو اسی طرح پڑھنا سیکھیں جیسے یہ نازل ہوا",
    heroSub:"تجوید ہر عربی حرف کو اس کے صحیح مخرج اور صحیح قواعد کے ساتھ ادا کرنے کا علم ہے۔ یہاں مختصر lessons، حقیقی مثالوں اور آڈیو کے ذریعے سیکھیں — انگریزی، اردو یا عربی میں۔",
    heroCta:"سیکھنا شروع کریں", heroCtaSecondary:"قواعد دیکھیں",
    whyTitle:"تجوید کیوں ضروری ہے؟",
    why1Title:"معنی بدل سکتا ہے", why1Body:"قرآن میں ایک غلط حرف پورے لفظ کا معنی بدل سکتا ہے۔ تجوید زبان کی غلطی سے متن کو محفوظ رکھتی ہے۔",
    why2Title:"محفوظ روایت", why2Body:"قرآن نسل در نسل حرف بہ حرف اسی طرح پڑھا جاتا رہا ہے جیسے نازل ہوا۔ تجوید اسی صحیح تلاوت کی زنجیر کو جاری رکھتی ہے۔",
    why3Title:"حکم ہے، مشورہ نہیں", why3Body:"اللہ تعالیٰ فرماتے ہیں: \"اور قرآن کو ٹھہر ٹھہر کر پڑھو\" (٧٣:٤)۔ خوبصورت اور صحیح تلاوت کرنا نزول کی عزت کا حصہ ہے۔",
    downsideTitle:"تجوید کے بغیر کیا ہوتا ہے؟",
    downside1:"حروف ایک دوسرے میں گڈمڈ ہو جاتے ہیں اور الفاظ دوسرے الفاظ جیسے سنائی دیتے ہیں۔",
    downside2:"تلاوت کی لَے اور مدّ (کھینچاؤ) ختم ہو جاتی ہے۔",
    downside3:"معنی غلطی سے بدل سکتا ہے — کبھی کبھار سنجیدگی سے۔",
    downside4:"قاری صحیح تلاوت پر ملنے والے اضافی ثواب سے محروم رہ جاتا ہے۔",
    ctaTitle:"شروع کرنے کے لیے تیار ہیں؟", ctaBody:"مخارج سے شروع کریں، پھر lessons کی طرف بڑھیں، اور کوئز سے مشق کریں۔ روزانہ تھوڑا سا کافی ہے۔",
    lettersTitle:"مخارج اور عربی حروف", lettersSub:"ہر حرف منہ اور حلق کے پانچ حصوں میں سے ایک صحیح مخرج سے ادا ہوتا ہے۔ نیچے ہر حصہ دیکھیں، پھر کسی بھی حرف کو کھول کر سنیں اور دیکھیں کہ یہ تقریباً کہاں سے ادا ہوتا ہے۔",
    lettersGridTitle:"تمام ٢٩ حروف",
    lettersSearchPh:"حرف، آواز یا نام تلاش کریں...",
    rulesTitle:"تجوید کے قواعد — سبق بہ سبق", rulesSub:"بارہ مختصر lessons جن میں نون ساکن و تنوین، میم ساکن، مدّ، قلقلہ اور غنہ شامل ہیں۔ کسی lesson پر ٹیپ کریں۔",
    backToLessons:"تمام Lessons",
    benefitsTitle:"تجوید سیکھنے کے فوائد", benefitsSub:"اس محنت کی قدر کی ایک مختصر یاد دہانی۔",
    hadith1:"\"جو شخص قرآن میں ماہر ہے وہ معزز، نیک لکھنے والے فرشتوں کے ساتھ ہے، اور جو شخص قرآن پڑھتے ہوئے اٹکتا ہے اور اسے مشکل محسوس ہوتی ہے، اس کے لیے دوہرا اجر ہے۔\" (بخاری و مسلم)",
    quizTitle:"مشقی کوئز", quizSub:"جو کچھ آپ نے سیکھا اسے آزمائیں۔ آپ کا سکور کہیں محفوظ نہیں ہوگا — صرف آپ کے لیے ہے۔",
    footerText:"ہر مومن کو قرآن احتیاط سے پڑھنے میں مدد دینے کے لیے بنایا گیا۔",
    footerNote:"مخارج والے صفحے پر حروف کی آڈیو اصل ریکارڈنگ ہے جو اسی ویب سائٹ کے ساتھ شامل ہے (مکمل طور پر آف لائن کام کرتی ہے)۔ Lesson کی مثالیں اور قرآن کی آڈیو براؤزر کی speech engine یا لائیو انٹرنیٹ سے چلتی ہیں۔",
    contactLabel:"سوال یا رائے دینی ہو؟ رابطہ کریں:",
    playAudio:"سنیں", makhrajLabel:"مخرج", exampleLabel:"مثال",
    catNoon:"الف: نون ساکن و تنوین", catMeem:"ب: میم ساکن کے قواعد", catMadd:"ج: مدّ (کھینچاؤ)", catQalqalah:"د: قلقلہ", catGhunnah:"ہ: غنہ",
    lettersInvolved:"شامل حروف",
    quizNext:"اگلا", quizPrev:"پیچھے", quizFinish:"نتیجہ دیکھیں", quizRestart:"دوبارہ کوشش کریں",
    quizScoreText:"آپ کا سکور", quizOf:"میں سے",
    navReadQuran:"قرآن پڑھیں (PDF)",
    readQuranTitle:"قرآن پڑھیں — مکمل مصحف (PDF)",
    readQuranSub:"مکمل قرآن، پارہ بہ پارہ (١ سے ٣٠ تک)، روایتی چھپے ہوئے مصحف کی شکل میں — ١٥ لائن یا ١٦ لائن منتخب کریں، پھر کسی بھی پارے کو کھول کر پڑھیں یا آف لائن پڑھنے کے لیے محفوظ کریں۔",
    readQuranPickLayout:"لے آؤٹ منتخب کریں:",
    readQuran16:"١٦ لائن مصحف",
    readQuran15:"١٥ لائن مصحف (حافظی)",
    readQuranJuzLabel:"پارہ",
    readQuranView:"دیکھیں",
    readQuranDownload:"محفوظ کریں",
    readQuranFullTitle:"مکمل قرآن — ایک ہی فائل میں",
    readQuranFullBody:"١٦ لائن مصحف کے تمام ٣٠ پارے ایک ہی PDF میں (بڑی فائل، تقریباً ٤٤٢ MB) — ایک بار محفوظ کر کے مکمل آف لائن پڑھنے کے لیے بہترین۔",
    readQuranNote:"یہ PDF فائلیں ان کے اصل ناشرین/اپ لوڈ کرنے والوں کے پاس محفوظ ہیں، اس سائٹ پر نہیں، اس لیے کھولنے یا محفوظ کرنے کے وقت انٹرنیٹ درکار ہوگا۔ ایک بار ڈیوائس میں محفوظ ہونے کے بعد یہ بالکل آف لائن، کسی بھی عام PDF کی طرح کھلتی ہیں۔"
  },
  ar: {
    siteName:"تجويد", navHome:"الرئيسية", navLetters:"المخارج", navRules:"الأحكام", navQuran:"القرآن", navBenefits:"الفوائد", navQuiz:"اختبار",
    quranTitle:"اقرأ واستمع إلى القرآن", quranSub:"كل سورة، بصوت تلاوة حقيقي (الشيخ مشاري العفاسي) لكل آية — طبّق المخارج والأحكام التي تعلّمتها للتو على التلاوة الفعلية.",
    quranSearchPh:"ابحث عن سورة بالاسم أو الرقم...", backToSurahs:"كل السور",
    quranLoading:"جارٍ التحميل من مكتبة القرآن…", quranError:"تعذّر الوصول إلى مكتبة القرآن الآن. يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.",
    playSurah:"استمع للسورة", pauseSurah:"إيقاف", versesLabel:"آيات",
    heroEyebrow:"اقْرَأْ — اقرأ، واقرأ بشكل صحيح",
    heroTitle:"تعلّم تلاوة القرآن كما نزل",
    heroSub:"التجويد هو علم نطق كل حرف عربي من مخرجه الصحيح مع أحكامه الصحيحة. تعلّمه هنا عبر دروس قصيرة وأمثلة حقيقية وصوت — بالإنجليزية أو الأردية أو العربية.",
    heroCta:"ابدأ التعلم", heroCtaSecondary:"استكشف الأحكام",
    whyTitle:"لماذا التجويد مهم؟",
    why1Title:"قد يتغيّر المعنى", why1Body:"حرف واحد يُنطق خطأً في القرآن قد يغيّر معنى الكلمة بأكملها. التجويد يحمي النص من تغيير اللسان له.",
    why2Title:"تراث محفوظ", why2Body:"تُتلى آيات القرآن حرفًا حرفًا جيلًا بعد جيل منذ نزوله. التجويد هو استمرار سلسلة التلاوة الصحيحة هذه.",
    why3Title:"أمرٌ، لا اقتراح", why3Body:"يقول الله تعالى: \"وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا\" (٧٣:٤). التلاوة الجميلة الصحيحة جزء من تعظيم الوحي نفسه.",
    downsideTitle:"ماذا يحدث بدون التجويد؟",
    downside1:"تختلط الحروف ببعضها فتشبه الكلمات كلمات أخرى.",
    downside2:"يضيع إيقاع التلاوة والمدّ فيها.",
    downside3:"قد يتغيّر المعنى عن غير قصد — أحيانًا بشكل خطير.",
    downside4:"يفوّت القارئ الأجر الإضافي الموعود للتلاوة الدقيقة الصحيحة.",
    ctaTitle:"جاهز للبدء؟", ctaBody:"ابدأ بالمخارج، ثم انتقل إلى الدروس، وتدرّب بالاختبار. القليل كل يوم يكفي.",
    lettersTitle:"المخارج والحروف العربية", lettersSub:"يخرج كل حرف من نقطة دقيقة واحدة (مخرج) ضمن خمس مناطق في الفم والحلق. استكشف كل منطقة أدناه، ثم افتح أي حرف لتسمعه وترى تقريبًا من أين يُنطق.",
    lettersGridTitle:"الحروف الـ٢٩ كاملة",
    lettersSearchPh:"ابحث عن حرف أو صوت أو اسم...",
    rulesTitle:"أحكام التجويد — درسًا درسًا", rulesSub:"اثنا عشر درسًا قصيرًا تغطي النون الساكنة والتنوين، والميم الساكنة، والمدّ، والقلقلة، والغنة. اضغط على أي درس لفتحه.",
    backToLessons:"كل الدروس",
    benefitsTitle:"فوائد تعلّم التجويد", benefitsSub:"تذكير موجز بقيمة هذا الجهد.",
    hadith1:"\"الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ، وَالَّذِي يَقْرَأُ الْقُرْآنَ وَيَتَتَعْتَعُ فِيهِ وَهُوَ عَلَيْهِ شَاقٌّ لَهُ أَجْرَانِ\" (رواه البخاري ومسلم)",
    quizTitle:"اختبار تدريبي", quizSub:"اختبر ما تعلّمته. نتيجتك لن تُحفظ في أي مكان — هي لك فقط.",
    footerText:"صُمم لمساعدة كل مؤمن على تلاوة القرآن بعناية.",
    footerNote:"صوت الحروف في صفحة المخارج تسجيلات حقيقية مرفقة مع هذا الموقع (تعمل بلا إنترنت تمامًا). أمثلة الدروس وصوت القرآن تستخدم محرك النطق في متصفحك أو بثًا مباشرًا من الإنترنت.",
    contactLabel:"أسئلة أو ملاحظات؟ تواصل معنا:",
    playAudio:"استمع", makhrajLabel:"المخرج", exampleLabel:"مثال",
    catNoon:"أ. النون الساكنة والتنوين", catMeem:"ب. أحكام الميم الساكنة", catMadd:"ج. المدّ", catQalqalah:"د. القلقلة", catGhunnah:"هـ. الغنة",
    lettersInvolved:"الحروف المعنية",
    quizNext:"التالي", quizPrev:"رجوع", quizFinish:"عرض النتيجة", quizRestart:"حاول مرة أخرى",
    quizScoreText:"نتيجتك", quizOf:"من",
    navReadQuran:"اقرأ القرآن (PDF)",
    readQuranTitle:"اقرأ القرآن — المصحف كاملًا (PDF)",
    readQuranSub:"القرآن كاملًا، جزءًا جزءًا (١ إلى ٣٠)، بتنسيق المصحف المطبوع التقليدي — اختر ١٥ أو ١٦ سطرًا، ثم افتح أي جزء لقراءته أو احفظه للقراءة دون اتصال.",
    readQuranPickLayout:"اختر التنسيق:",
    readQuran16:"مصحف ١٦ سطرًا",
    readQuran15:"مصحف ١٥ سطرًا (حافظي)",
    readQuranJuzLabel:"الجزء",
    readQuranView:"عرض",
    readQuranDownload:"حفظ",
    readQuranFullTitle:"القرآن كاملًا — ملف واحد",
    readQuranFullBody:"جميع الأجزاء الثلاثين لمصحف ١٦ سطرًا في ملف PDF واحد (ملف كبير، حوالي ٤٤٢ ميغابايت) — الأفضل لحفظه مرة واحدة والقراءة لاحقًا دون اتصال بالكامل.",
    readQuranNote:"هذه الملفات مستضافة لدى ناشريها/رافعيها الأصليين وليس على هذا الموقع، لذا يلزم اتصال بالإنترنت لحظة الفتح أو الحفظ. بعد حفظها على جهازك، تُفتح لاحقًا دون اتصال تمامًا كأي ملف PDF آخر."
  }
};

/* ---------- 2. MAKHARIJ REGIONS ---------- */
/* Classical breakdown into 5 regions (17 precise points live inside them) */
const REGIONS = [
  {key:"halq", num:1, letters:"ء ه ع ح غ خ",
   name:{en:"Throat (Halq)", ur:"حلق", ar:"الحلق"},
   desc:{en:"Six letters, produced in three zones from the deepest part of the throat to the point nearest the mouth.",
         ur:"چھ حروف، حلق کے سب سے گہرے حصے سے لے کر منہ کے قریب ترین نقطے تک تین زونز میں ادا ہوتے ہیں۔",
         ar:"ستة حروف تخرج من ثلاث مناطق، من أقصى الحلق إلى أقربه من الفم."}},
  {key:"lisan", num:2, letters:"ق ك ج ش ي ض ل ن ر ط د ت ظ ذ ث ص ز س",
   name:{en:"Tongue (Lisan)", ur:"زبان", ar:"اللسان"},
   desc:{en:"The largest region — eighteen letters, shaped by different parts of the tongue touching different points from the uvula to the front teeth.",
         ur:"سب سے بڑا حصہ — اٹھارہ حروف، زبان کے مختلف حصے حلق کے آخر سے لے کر اگلے دانتوں تک مختلف نقاط سے لگتے ہیں۔",
         ar:"أكبر منطقة — ثمانية عشر حرفًا، تتشكل من ملامسة أجزاء مختلفة من اللسان لنقاط تمتد من اللهاة إلى الثنايا."}},
  {key:"shafatan", num:3, letters:"ف ب م و",
   name:{en:"Lips (Shafatan)", ur:"ہونٹ", ar:"الشفتان"},
   desc:{en:"Four letters, shaped either by the lips alone or by the lower lip meeting the upper front teeth.",
         ur:"چار حروف، یا تو صرف ہونٹوں سے یا نچلے ہونٹ کے اوپری اگلے دانتوں سے ملنے سے ادا ہوتے ہیں۔",
         ar:"أربعة حروف، تتشكل بالشفتين وحدهما أو بالشفة السفلى مع الثنايا العليا."}},
  {key:"khaishum", num:4, letters:"غنّہ",
   name:{en:"Nasal Cavity (Khaishum)", ur:"خیشوم (ناک)", ar:"الخيشوم"},
   desc:{en:"Not a letter itself — the nasal resonance (ghunnah) that rides along with certain occurrences of ن and م.",
         ur:"یہ خود کوئی حرف نہیں — یہ وہ ناک کی گونج (غنہ) ہے جو ن اور م کی بعض حالتوں میں شامل ہوتی ہے۔",
         ar:"ليس حرفًا بذاته — بل هو صدى الغنة الأنفية الذي يرافق بعض حالات النون والميم."}},
  {key:"jawf", num:5, letters:"ا و ي",
   name:{en:"Oral Cavity (Jawf)", ur:"جوف (خالی منہ)", ar:"الجوف"},
   desc:{en:"The empty space of the mouth itself — where the three madd letters stretch a vowel sound with no contact at all.",
         ur:"منہ کی خالی جگہ — جہاں تین مدّ کے حروف بغیر کسی رابطے کے آواز کو کھینچتے ہیں۔",
         ar:"الفراغ داخل الفم نفسه — حيث تُمدّ حروف المدّ الثلاثة الصوت من غير أي تلامس."}}
];

/* Standard huroof-e-tahaji order (ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ء).
   The LETTERS array below is deliberately grouped by makhraj region instead (so the
   "Explore by region" section reads in a logical near-to-far order) — this lookup
   table is only used to re-sort the "All Letters" grid back into the familiar order. */
const HIJAA_ORDER = ["ا","ب","ت","ث","ج","ح","خ","د","ذ","ر","ز","س","ش","ص","ض","ط","ظ","ع","غ","ف","ق","ك","ل","م","ن","ه","و","ي","ء"];

/* ---------- 3. LETTERS DATA (29 letters, 17-point makhraj system) ---------- */
/* x,y = position of the dot on the simplified mouth-profile diagram.
   snd  = real local mp3 in audio/letters/ (bundled with the site, works fully offline).
   Audio source: awahids/belajar-ngaji (MIT licence) — see audio/letters/CREDITS.txt */
const LETTERS = [
  {ar:"ء", snd:"audio/letters/hamzah.mp3", tl:"Hamza", region:"halq", mkh:"halq-aqsa", x:95,y:58, ex:"أَحَد", exMeaning:{en:"One (Ahad)", ur:"ایک (اَحَد)", ar:"واحد"},
   desc:{en:"A glottal catch from the very deepest point of the throat.", ur:"حلق کے سب سے گہرے نقطے سے نکلنے والی آواز۔", ar:"صوت حنجري من أقصى نقطة في الحلق."}},
  {ar:"ه", snd:"audio/letters/ha_light.mp3", tl:"Ha (light)", region:"halq", mkh:"halq-aqsa", x:96,y:62, ex:"هُدَى", exMeaning:{en:"Guidance (Huda)", ur:"ہدایت (ہُدیٰ)", ar:"هدى"},
   desc:{en:"A light breath, also from the deepest point of the throat, just softer than hamza.", ur:"حلق کے سب سے گہرے نقطے سے ہلکی سانس، ہمزہ سے نرم۔", ar:"نفس خفيف من أقصى الحلق، أرق من الهمزة."}},
  {ar:"ع", snd:"audio/letters/ain.mp3", tl:"Ain", region:"halq", mkh:"halq-wasat", x:88,y:50, ex:"عِلْم", exMeaning:{en:"Knowledge (Ilm)", ur:"علم", ar:"علم"},
   desc:{en:"A tight, pressed sound from the middle of the throat.", ur:"حلق کے درمیان سے دبی ہوئی آواز۔", ar:"صوت مضغوط من وسط الحلق."}},
  {ar:"ح", snd:"audio/letters/ha_heavy.mp3", tl:"Ha (heavy)", region:"halq", mkh:"halq-wasat", x:87,y:53, ex:"حَمْد", exMeaning:{en:"Praise (Hamd)", ur:"تعریف (حَمد)", ar:"حمد"},
   desc:{en:"A breathy sound, also from the middle of the throat, softer than ain.", ur:"حلق کے درمیان سے سانس والی آواز، عین سے نرم۔", ar:"صوت من وسط الحلق، أرق من العين."}},
  {ar:"غ", snd:"audio/letters/ghoin.mp3", tl:"Ghain", region:"halq", mkh:"halq-adna", x:80,y:42, ex:"غَفُور", exMeaning:{en:"Forgiving (Ghafoor)", ur:"بخشنے والا (غفور)", ar:"غفور"},
   desc:{en:"A soft gargling sound from the point of the throat nearest the mouth.", ur:"حلق کے اس نقطے سے نرم غرغراہٹ جو منہ کے قریب ہے۔", ar:"غرغرة خفيفة من أدنى الحلق."}},
  {ar:"خ", snd:"audio/letters/kho.mp3", tl:"Kha", mkh:"halq-adna", region:"halq", x:79,y:45, ex:"خُبْز", exMeaning:{en:"Bread (Khubz)", ur:"روٹی (خُبز)", ar:"خبز"},
   desc:{en:"A raspy sound, also from nearest the mouth, sharper than ghain.", ur:"منہ کے قریب سے کھنچی ہوئی آواز، غین سے تیز۔", ar:"صوت احتكاكي من أدنى الحلق، أخشن من الغين."}},
  {ar:"ق", snd:"audio/letters/qof.mp3", tl:"Qaf", mkh:"lahawi-1", region:"lisan", x:68,y:22, ex:"قَلْب", exMeaning:{en:"Heart (Qalb)", ur:"دل (قلب)", ar:"قلب"},
   desc:{en:"The very base of the tongue near the uvula touching the roof of the mouth.", ur:"زبان کی جڑ، لہات کے قریب، تالو کو چھوتی ہے۔", ar:"أقصى اللسان قرب اللهاة يلامس سقف الفم."}},
  {ar:"ك", snd:"audio/letters/kaf.mp3", tl:"Kaf", mkh:"lahawi-2", region:"lisan", x:60,y:20, ex:"كِتَاب", exMeaning:{en:"Book (Kitaab)", ur:"کتاب", ar:"كتاب"},
   desc:{en:"Slightly forward of qaf — the back of the tongue against the roof of the mouth.", ur:"قاف سے تھوڑا آگے — زبان کا پچھلا حصہ تالو سے لگتا ہے۔", ar:"أمام مخرج القاف قليلًا — أقصى اللسان مع سقف الفم."}},
  {ar:"ج", snd:"audio/letters/jim.mp3", tl:"Jeem", mkh:"shajari", region:"lisan", x:46,y:30, ex:"جَنَّة", exMeaning:{en:"Paradise (Jannah)", ur:"جنت (جنّہ)", ar:"جنة"},
   desc:{en:"The middle of the tongue rises to touch the middle of the roof of the mouth.", ur:"زبان کا درمیانی حصہ تالو کے وسط سے لگتا ہے۔", ar:"وسط اللسان يلامس وسط سقف الفم."}},
  {ar:"ش", snd:"audio/letters/syin.mp3", tl:"Sheen", mkh:"shajari", region:"lisan", x:44,y:32, ex:"شَمْس", exMeaning:{en:"Sun (Shams)", ur:"سورج (شمس)", ar:"شمس"},
   desc:{en:"Same central point as jeem, produced with the tongue spread wider.", ur:"جیم جیسا مرکزی نقطہ، زبان کھلی ہوئی حالت میں۔", ar:"نفس مخرج الجيم مع انبساط اللسان أكثر."}},
  {ar:"ي", snd:"audio/letters/ya.mp3", tl:"Ya", mkh:"shajari", region:"lisan", x:47,y:29, ex:"يَوْم", exMeaning:{en:"Day (Yawm)", ur:"دن (یوم)", ar:"يوم"},
   desc:{en:"Also from the middle of the tongue against the roof of the mouth, as a consonant.", ur:"بطور صامت، زبان کا درمیانی حصہ تالو سے، جیم/شین جیسا۔", ar:"من وسط اللسان مع سقف الفم أيضًا عند كونها ساكنة متحركًا ما قبلها."}},
  {ar:"ض", snd:"audio/letters/dhod.mp3", tl:"Dad (heavy)", mkh:"haafi", region:"lisan", x:36,y:42, ex:"ضُحَى", exMeaning:{en:"Forenoon (Duha)", ur:"چاشت کا وقت", ar:"الضحى"},
   desc:{en:"Unique to Arabic — one or both edges of the tongue press against the upper molars.", ur:"عربی کا منفرد حرف — زبان کا کنارہ اوپری داڑھوں سے لگتا ہے۔", ar:"يخرج من حافة اللسان مع الأضراس العليا، وهو فريد في العربية."}},
  {ar:"ل", snd:"audio/letters/lam.mp3", tl:"Lam", mkh:"tarfi-1", region:"lisan", x:24,y:38, ex:"لَيْل", exMeaning:{en:"Night (Layl)", ur:"رات", ar:"ليل"},
   desc:{en:"The tip and edges of the tongue touch the gum ridge behind the front teeth.", ur:"زبان کی نوک اور کنارے اگلے دانتوں کے پیچھے مسوڑھوں سے لگتے ہیں۔", ar:"طرف اللسان وحافتاه مع لثة الثنايا."}},
  {ar:"ن", snd:"audio/letters/nun.mp3", tl:"Noon", mkh:"tarfi-2", region:"lisan", x:26,y:37, ex:"نُور", exMeaning:{en:"Light (Noor)", ur:"روشنی (نور)", ar:"نور"},
   desc:{en:"A touch closer to the teeth than lam, released with a nasal resonance.", ur:"لام سے تھوڑا دانتوں کے قریب، ناک کی گونج کے ساتھ۔", ar:"أقرب إلى الثنايا قليلًا من اللام، مع غنة أنفية."}},
  {ar:"ر", snd:"audio/letters/ro.mp3", tl:"Ra", mkh:"tarfi-3", region:"lisan", x:22,y:40, ex:"رَحْمَة", exMeaning:{en:"Mercy (Rahmah)", ur:"رحمت", ar:"رحمة"},
   desc:{en:"Very close to noon's point, with a light rolled tap of the tongue tip.", ur:"نون کے قریب، زبان کی نوک کی ہلکی سی لرزتی حرکت کے ساتھ۔", ar:"قريب من مخرج النون، مع تكرار خفيف لطرف اللسان."}},
  {ar:"ط", snd:"audio/letters/tho.mp3", tl:"Ta (heavy)", mkh:"niteyah", region:"lisan", x:18,y:53, ex:"طَعَام", exMeaning:{en:"Food (Ta'aam)", ur:"کھانا (طعام)", ar:"طعام"},
   desc:{en:"Tongue tip touches the base (gum-side) of the two front teeth, heavy and emphatic.", ur:"زبان کی نوک اگلے دو دانتوں کی جڑ سے لگتی ہے، بھاری آواز میں۔", ar:"طرف اللسان مع أصول الثنايا العليا، بتفخيم."}},
  {ar:"د", snd:"audio/letters/dal.mp3", tl:"Dal", mkh:"niteyah", region:"lisan", x:17,y:52, ex:"دِين", exMeaning:{en:"Religion (Deen)", ur:"دین", ar:"دين"},
   desc:{en:"Same point as ta (heavy), light instead of emphatic.", ur:"طاء جیسا نقطہ، لیکن ہلکی آواز میں۔", ar:"نفس مخرج الطاء لكن بترقيق."}},
  {ar:"ت", snd:"audio/letters/ta.mp3", tl:"Ta (light)", mkh:"niteyah", region:"lisan", x:16,y:51, ex:"تَمْر", exMeaning:{en:"Dates (Tamr)", ur:"کھجور (تَمر)", ar:"تمر"},
   desc:{en:"Same point again, the lightest and most breath-forward of the three.", ur:"وہی نقطہ، تینوں میں سب سے ہلکی آواز۔", ar:"نفس المخرج، وهو الأخف والأكثر همسًا من الثلاثة."}},
  {ar:"ظ", snd:"audio/letters/dhzo.mp3", tl:"Dha (heavy)", mkh:"lisawiyah", region:"lisan", x:14,y:50, ex:"ظُلْم", exMeaning:{en:"Injustice (Dhulm)", ur:"ظلم", ar:"ظلم"},
   desc:{en:"Tongue tip lightly between the teeth, heavy and emphatic.", ur:"زبان کی نوک دانتوں کے درمیان، بھاری آواز میں۔", ar:"طرف اللسان بين الثنايا، بتفخيم."}},
  {ar:"ذ", snd:"audio/letters/dzal.mp3", tl:"Dhal", mkh:"lisawiyah", region:"lisan", x:14,y:49, ex:"ذِكْر", exMeaning:{en:"Remembrance (Dhikr)", ur:"ذکر", ar:"ذكر"},
   desc:{en:"Same interdental point as dha, light instead of emphatic.", ur:"ظاء جیسا نقطہ، لیکن ہلکی آواز میں۔", ar:"نفس مخرج الظاء لكن بترقيق."}},
  {ar:"ث", snd:"audio/letters/tsa.mp3", tl:"Tha", mkh:"lisawiyah", region:"lisan", x:13,y:48, ex:"ثَوْب", exMeaning:{en:"Garment (Thawb)", ur:"لباس (ثَوب)", ar:"ثوب"},
   desc:{en:"Same point again, the lightest of the three interdental letters.", ur:"وہی نقطہ، تینوں میں سب سے ہلکی آواز۔", ar:"نفس المخرج، وهو الأخف بينها."}},
  {ar:"ص", snd:"audio/letters/shod.mp3", tl:"Sad (heavy)", mkh:"asaliyah", region:"lisan", x:17,y:58, ex:"صَبْر", exMeaning:{en:"Patience (Sabr)", ur:"صبر", ar:"صبر"},
   desc:{en:"Tongue tip near the gap between the upper and lower front teeth, heavy and whistled.", ur:"زبان کی نوک اوپری اور نچلے دانتوں کے درمیان، بھاری اور سیٹی جیسی آواز۔", ar:"طرف اللسان قرب الثنايا العليا والسفلى، بتفخيم وصفير."}},
  {ar:"ز", snd:"audio/letters/zay.mp3", tl:"Zay", mkh:"asaliyah", region:"lisan", x:16,y:59, ex:"زَيْتُون", exMeaning:{en:"Olive (Zaytoon)", ur:"زیتون", ar:"زيتون"},
   desc:{en:"Same whistling point as sad, light and buzzing.", ur:"صاد جیسا نقطہ، ہلکی بھنبھناتی آواز۔", ar:"نفس مخرج الصاد، بترقيق وأزيز."}},
  {ar:"س", snd:"audio/letters/sin.mp3", tl:"Seen", mkh:"asaliyah", region:"lisan", x:15,y:60, ex:"سَلَام", exMeaning:{en:"Peace (Salaam)", ur:"سلام", ar:"سلام"},
   desc:{en:"Same point once more — the plain hissing 's' of the group.", ur:"وہی نقطہ — اس گروپ کی عام سسکاری والی آواز۔", ar:"نفس المخرج — الصفير المعتاد لهذه المجموعة."}},
  {ar:"ف", snd:"audio/letters/fa.mp3", tl:"Fa", mkh:"shafawi-1", region:"shafatan", x:6,y:66, ex:"فَجْر", exMeaning:{en:"Dawn (Fajr)", ur:"صبح صادق (فجر)", ar:"فجر"},
   desc:{en:"The inner edge of the upper front teeth touches the inside of the lower lip.", ur:"اوپری اگلے دانتوں کا اندرونی کنارہ نچلے ہونٹ کے اندر سے لگتا ہے۔", ar:"تلامس أطراف الثنايا العليا باطن الشفة السفلى."}},
  {ar:"ب", snd:"audio/letters/ba.mp3", tl:"Ba", mkh:"shafawi-2", region:"shafatan", x:5,y:72, ex:"بَيْت", exMeaning:{en:"House (Bayt)", ur:"گھر (بَیت)", ar:"منزل"},
   desc:{en:"The inner parts of both lips press together.", ur:"دونوں ہونٹوں کے اندرونی حصے آپس میں دباتے ہیں۔", ar:"ينطبق باطنا الشفتين معًا."}},
  {ar:"م", snd:"audio/letters/mim.mp3", tl:"Meem", mkh:"shafawi-3", region:"shafatan", x:4,y:76, ex:"مَاء", exMeaning:{en:"Water (Ma')", ur:"پانی (ماء)", ar:"ماء"},
   desc:{en:"The outer parts of both lips press together, released with a nasal hum.", ur:"دونوں ہونٹوں کے بیرونی حصے دباتے ہیں، ناک کی گونج کے ساتھ۔", ar:"ينطبق ظاهرا الشفتين مع غنة أنفية."}},
  {ar:"و", snd:"audio/letters/waw.mp3", tl:"Waw", mkh:"shafawi-4", region:"shafatan", x:7,y:64, ex:"وَرْد", exMeaning:{en:"Roses (Ward)", ur:"گلاب", ar:"ورد"},
   desc:{en:"Both lips round forward without fully closing, as a consonant.", ur:"بطور صامت، دونوں ہونٹ گول ہو کر آگے آتے ہیں، مکمل بند نہیں ہوتے۔", ar:"تستدير الشفتان للأمام دون انطباق كامل، عند كونها متحركة."}},
  {ar:"ا", snd:"audio/letters/alif.mp3", tl:"Alif", mkh:"jawf", region:"jawf", x:50,y:14, ex:"قَالَ", exMeaning:{en:"He said (Qaala)", ur:"اس نے کہا (قال)", ar:"قال"},
   desc:{en:"No contact at all — the sound simply flows through the open cavity of the mouth, stretching the vowel before it. و and ي share this same 'empty' quality when they act as madd letters.", ur:"کوئی رابطہ نہیں — آواز منہ کی خالی جگہ سے گزرتی ہے اور پہلے حرف کی حرکت کو کھینچتی ہے۔ مدّ کے وقت و اور ي بھی یہی خاصیت رکھتے ہیں۔", ar:"لا تلامس إطلاقًا — يمر الصوت عبر فراغ الفم فيمدّ الحركة التي قبله. تشترك الواو والياء في هذه الصفة عند كونهما حرفي مدّ."}}
];

const MAKHRAJ_LABELS = {
  "halq-aqsa":{en:"Throat — deepest point", ur:"حلق — سب سے گہرا نقطہ", ar:"أقصى الحلق"},
  "halq-wasat":{en:"Throat — middle point", ur:"حلق — درمیانی نقطہ", ar:"وسط الحلق"},
  "halq-adna":{en:"Throat — nearest the mouth", ur:"حلق — منہ کے قریب ترین", ar:"أدنى الحلق"},
  "lahawi-1":{en:"Tongue base — near the uvula", ur:"زبان کی جڑ — لہات کے قریب", ar:"أقصى اللسان مع اللهاة"},
  "lahawi-2":{en:"Tongue base — forward of qaf", ur:"زبان کی جڑ — قاف سے آگے", ar:"أقصى اللسان أمام مخرج القاف"},
  "shajari":{en:"Mid-tongue — against the palate", ur:"زبان کا وسط — تالو کے ساتھ", ar:"وسط اللسان مع الحنك"},
  "haafi":{en:"Tongue edge — against the molars", ur:"زبان کا کنارہ — داڑھوں کے ساتھ", ar:"حافة اللسان مع الأضراس"},
  "tarfi-1":{en:"Tongue tip/edge — gum ridge", ur:"زبان کی نوک/کنارہ — مسوڑھے", ar:"طرف اللسان وحافتاه مع اللثة"},
  "tarfi-2":{en:"Tongue tip — closer to the teeth", ur:"زبان کی نوک — دانتوں کے قریب", ar:"طرف اللسان أقرب إلى الثنايا"},
  "tarfi-3":{en:"Tongue tip — near noon's point", ur:"زبان کی نوک — نون کے قریب", ar:"طرف اللسان قرب مخرج النون"},
  "niteyah":{en:"Tongue tip — base of front teeth", ur:"زبان کی نوک — اگلے دانتوں کی جڑ", ar:"طرف اللسان مع أصول الثنايا"},
  "lisawiyah":{en:"Tongue tip — between the teeth", ur:"زبان کی نوک — دانتوں کے درمیان", ar:"طرف اللسان بين الثنايا"},
  "asaliyah":{en:"Tongue tip — between upper & lower teeth", ur:"زبان کی نوک — اوپری و نچلے دانتوں کے درمیان", ar:"طرف اللسان بين الثنايا العليا والسفلى"},
  "shafawi-1":{en:"Teeth & lip — upper teeth on lower lip", ur:"دانت و ہونٹ — اوپری دانت نچلے ہونٹ پر", ar:"الثنايا العليا مع الشفة السفلى"},
  "shafawi-2":{en:"Lips — inner edges together", ur:"ہونٹ — اندرونی کنارے ملتے ہیں", ar:"باطنا الشفتين معًا"},
  "shafawi-3":{en:"Lips — outer edges together, nasal", ur:"ہونٹ — بیرونی کنارے ملتے ہیں، ناک سے", ar:"ظاهرا الشفتين معًا مع غنة"},
  "shafawi-4":{en:"Lips — rounded, not closed", ur:"ہونٹ — گول، بند نہیں", ar:"استدارة الشفتين دون انطباق"},
  "jawf":{en:"Open mouth cavity — no contact", ur:"منہ کی خالی جگہ — کوئی رابطہ نہیں", ar:"فراغ الفم — بلا تلامس"}
};

/* ---------- 4. LESSONS DATA (Rules, organised like numbered lectures) ---------- */
const LESSONS = [
  {n:1, cat:"catNoon", key:"izhar", name:{en:"Izhar (Clear Pronunciation)", ur:"اظہار (واضح ادائیگی)", ar:"الإظهار"}, arabicName:"إِظْهَار",
   letters:"ء ه ع ح غ خ",
   body:{en:"When Noon Sakinah (ن with no vowel) or Tanween is followed by one of the six throat letters, it is pronounced clearly, with no nasal blending into the next letter.",
         ur:"جب نون ساکن یا تنوین کے بعد چھ حلقی حروف میں سے کوئی حرف آئے تو نون کو واضح اور صاف ادا کیا جاتا ہے، اگلے حرف میں ملائے بغیر۔",
         ar:"إذا جاء بعد النون الساكنة أو التنوين حرف من حروف الحلق الستة، تُنطق النون واضحة من غير أن تختلط بالحرف التالي."},
   examples:["مَنْ آمَنَ","يَنْهَوْنَ","سَمِيعٌ عَلِيمٌ"], snd:["audio/rules/izhar-0.mp3","audio/rules/izhar-1.mp3","audio/rules/izhar-2.mp3"]},
  {n:2, cat:"catNoon", key:"idgham", name:{en:"Idgham (Merging)", ur:"ادغام (ملانا)", ar:"الإدغام"}, arabicName:"إِدْغَام",
   letters:"ي ر م ل و ن",
   body:{en:"When Noon Sakinah or Tanween is followed by one of these six letters, the noon sound merges into it. With ي ن م و the merge keeps a nasal hum (ghunnah); with ل ر it merges completely, with no hum.",
         ur:"جب نون ساکن یا تنوین کے بعد ان چھ حروف میں سے کوئی آئے تو نون کی آواز اس میں مل جاتی ہے۔ ي ن م و کے ساتھ غنے کے ساتھ ملتی ہے، ل ر کے ساتھ بغیر غنہ کے۔",
         ar:"إذا جاء بعد النون الساكنة أو التنوين حرف من هذه الستة، تُدغم النون فيه. مع ي ن م و تكون بغنة، ومع ل ر بلا غنة."},
   examples:["مَنْ يَقُولُ","مِنْ رَبِّهِمْ","هُدًى لِلْمُتَّقِينَ"], snd:["audio/rules/idgham-0.mp3","audio/rules/idgham-1.mp3","audio/rules/idgham-2.mp3"]},
  {n:3, cat:"catNoon", key:"iqlab", name:{en:"Iqlab (Conversion)", ur:"اقلاب (تبدیلی)", ar:"الإقلاب"}, arabicName:"إِقْلَاب",
   letters:"ب",
   body:{en:"When Noon Sakinah or Tanween is followed by the letter ب, the noon is converted into a light meem sound, pronounced with the lips closed and a nasal hum.",
         ur:"جب نون ساکن یا تنوین کے بعد ب آئے تو نون کی آواز ہلکی میم میں بدل جاتی ہے، ہونٹ بند کر کے غنے کے ساتھ ادا کی جاتی ہے۔",
         ar:"إذا جاء بعد النون الساكنة أو التنوين حرف الباء، تُقلب النون ميمًا مخفاة تُنطق بغنة مع إطباق الشفتين."},
   examples:["مِنْ بَعْدِ","سَمِيعٌ بَصِيرٌ","أَنبَتْنَا"], snd:["audio/rules/iqlab-0.mp3","audio/rules/iqlab-1.mp3","audio/rules/iqlab-2.mp3"]},
  {n:4, cat:"catNoon", key:"ikhfa", name:{en:"Ikhfa (Concealment)", ur:"اخفاء (چھپانا)", ar:"الإخفاء"}, arabicName:"إِخْفَاء",
   letters:"ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",
   body:{en:"When Noon Sakinah or Tanween is followed by any of the remaining fifteen letters, the noon is pronounced neither fully clear nor fully merged — a hidden nasal sound between the two, tongue near (not touching) the next letter's point.",
         ur:"جب نون ساکن یا تنوین کے بعد باقی پندرہ حروف میں سے کوئی آئے تو نون کو نہ مکمل واضح نہ مکمل مدغم پڑھا جاتا ہے بلکہ ایک چھپی ہوئی غنے والی آواز میں پڑھا جاتا ہے۔",
         ar:"إذا جاء بعد النون الساكنة أو التنوين أحد الحروف الخمسة عشر الباقية، تُخفى النون بصوت بين الإظهار والإدغام مع غنة."},
   examples:["مِنْ ثَمَرَةٍ","أَنتُمْ","رِيحٌ صَرْصَرٌ"], snd:["audio/rules/ikhfa-0.mp3","audio/rules/ikhfa-1.mp3","audio/rules/ikhfa-2.mp3"]},

  {n:5, cat:"catMeem", key:"ikhfa-shafawi", name:{en:"Ikhfa Shafawi", ur:"اخفائے شفوی", ar:"الإخفاء الشفوي"}, arabicName:"إِخْفَاء شَفَوِي",
   letters:"ب",
   body:{en:"A silent Meem (م with no vowel) followed by ب is hidden, pronounced with the lips lightly closed and a nasal hum, without fully clapping shut.",
         ur:"ساکن میم کے بعد ب آئے تو اسے چھپا کر پڑھا جاتا ہے، ہونٹ ہلکے سے بند کر کے غنے کے ساتھ، مکمل زور سے بند کیے بغیر۔",
         ar:"الميم الساكنة قبل الباء تُخفى، بإطباق خفيف للشفتين مع غنة، دون انطباق كامل مسموع."},
   examples:["تَرْمِيهِم بِحِجَارَةٍ","هُم بِهَا"], snd:["audio/rules/ikhfa-shafawi-0.mp3","audio/rules/ikhfa-shafawi-1.mp3"]},
  {n:6, cat:"catMeem", key:"idgham-shafawi", name:{en:"Idgham Shafawi", ur:"ادغامِ شفوی", ar:"الإدغام الشفوي"}, arabicName:"إِدْغَام شَفَوِي",
   letters:"م",
   body:{en:"A silent Meem followed by another م merges completely into it, held for a moment with a nasal hum — also called Idgham Mithlain.",
         ur:"ساکن میم کے بعد دوسرا میم آئے تو یہ اس میں مکمل مل جاتا ہے، غنے کے ساتھ تھوڑا ٹھہر کر — اسے ادغامِ مثلین بھی کہتے ہیں۔",
         ar:"الميم الساكنة قبل ميم أخرى تُدغم فيها إدغامًا كاملًا مع غنة، ويسمى إدغام المثلين."},
   examples:["لَهُم مَّا يَتَّقُونَ","كَمْ مِّن فِئَةٍ"], snd:["audio/rules/idgham-shafawi-0.mp3","audio/rules/idgham-shafawi-1.mp3"]},
  {n:7, cat:"catMeem", key:"izhar-shafawi", name:{en:"Izhar Shafawi", ur:"اظہارِ شفوی", ar:"الإظهار الشفوي"}, arabicName:"إِظْهَار شَفَوِي",
   letters:"باقی 24 حروف / remaining 24 letters",
   body:{en:"A silent Meem followed by any letter other than ب or م is pronounced clearly with the lips closed, and no extra nasal emphasis — the default case.",
         ur:"ساکن میم کے بعد ب یا م کے علاوہ کوئی بھی حرف آئے تو اسے واضح طور پر ہونٹ بند کر کے پڑھا جاتا ہے، بغیر اضافی غنے کے — یہ عام حالت ہے۔",
         ar:"الميم الساكنة قبل أي حرف غير الباء والميم تُظهر بوضوح مع إطباق الشفتين، من غير غنة زائدة — وهي الحالة الأصل."},
   examples:["أَنْعَمْتَ عَلَيْهِمْ","لَهُمْ فِيهَا"], snd:["audio/rules/izhar-shafawi-0.mp3","audio/rules/izhar-shafawi-1.mp3"]},

  {n:8, cat:"catMadd", key:"madd-asli", name:{en:"Madd Asli (Natural Madd)", ur:"مدِ اصلی", ar:"المدّ الأصلي"}, arabicName:"مَدّ أَصْلِي",
   letters:"ا و ي",
   body:{en:"The basic elongation of a vowel using ا و ي, held for two counts, with no hamza or sukoon following the madd letter. This is the foundation every other madd builds on.",
         ur:"ا و ي کے ذریعے آواز کا بنیادی کھینچاؤ، دو حرکتوں تک، جب مدّ کے حرف کے بعد کوئی ہمزہ یا سکون نہ ہو۔ باقی تمام مدّ اسی پر مبنی ہیں۔",
         ar:"إطالة أساسية للحركة بحروف المد الثلاثة، تُمدّ حركتين، حين لا يليها همز أو سكون. وهو أساس كل أنواع المدّ الأخرى."},
   examples:["قَالَ","نُوحِيهَا","قِيلَ"], snd:["audio/rules/madd-asli-0.mp3","audio/rules/madd-asli-1.mp3","audio/rules/madd-asli-2.mp3"]},
  {n:9, cat:"catMadd", key:"madd-farI", name:{en:"Madd Far'i (Secondary Madd)", ur:"مدِ فرعی", ar:"المدّ الفرعي"}, arabicName:"مَدّ فَرْعِي",
   letters:"ا و ي + ء",
   body:{en:"An extended madd caused by a hamza appearing before or after the madd letter (e.g. Madd Muttasil, Madd Munfasil). Depending on the type, it is held for four or five counts.",
         ur:"وہ کھینچاؤ جو مدّ کے حرف سے پہلے یا بعد ہمزہ آنے کی وجہ سے بڑھ جاتا ہے (جیسے مدِ متصل، مدِ منفصل)۔ قسم کے مطابق چار یا پانچ حرکتوں تک۔",
         ar:"مدّ يزيد بسبب همزة قبل حرف المدّ أو بعده (كالمدّ المتصل والمنفصل)، ويُمدّ أربع أو خمس حركات حسب نوعه."},
   examples:["جَاءَ","السَّمَاءِ","قُرْآن"], snd:["audio/rules/madd-farI-0.mp3","audio/rules/madd-farI-1.mp3","audio/rules/madd-farI-2.mp3"]},
  {n:10, cat:"catMadd", key:"madd-lazim", name:{en:"Madd Lazim (Obligatory Madd)", ur:"مدِ لازم", ar:"المدّ اللازم"}, arabicName:"مَدّ لَازِم",
   letters:"ا و ي + سكون ثابت",
   body:{en:"The strongest madd: a madd letter followed by a permanent sukoon or a shaddah within the same word. It is always held for six counts, with no variation.",
         ur:"سب سے مضبوط مدّ: مدّ کے حرف کے بعد اسی لفظ میں مستقل سکون یا شدّ آ جائے۔ ہمیشہ چھ حرکتوں تک کھینچا جاتا ہے۔",
         ar:"أقوى أنواع المدّ: يليه سكون ثابت أو تشديد في الكلمة نفسها، ويُمدّ دائمًا ست حركات من غير تفاوت."},
   examples:["الْحَاقَّة","الضَّالِّينَ","دَابَّة"], snd:["audio/rules/madd-lazim-0.mp3","audio/rules/madd-lazim-1.mp3","audio/rules/madd-lazim-2.mp3"]},

  {n:11, cat:"catQalqalah", key:"qalqalah", name:{en:"Qalqalah (Echoing Bounce)", ur:"قلقلہ (اچھلتی آواز)", ar:"القلقلة"}, arabicName:"قَلْقَلَة",
   letters:"ق ط ب ج د",
   body:{en:"Five letters — remembered by the phrase 'Qutb Jad' — produce a small echoing bounce whenever they occur sakin, most noticeably when stopping on them at the end of a word.",
         ur:"پانچ حروف — 'قطب جد' کے لفظ سے یاد رکھے جاتے ہیں — جب بھی ساکن آئیں تو ایک ہلکی اچھلتی ہوئی آواز پیدا کرتے ہیں، خاص طور پر لفظ کے آخر پر وقف کرتے وقت۔",
         ar:"خمسة حروف يجمعها لفظ 'قُطْبُ جَدٍّ'، تُحدث صوتًا مرتدًا خفيفًا كلما وردت ساكنة، ويظهر أوضح ما يكون عند الوقف عليها."},
   examples:["يَجْعَلُونَ","اقْتَرَبَ","الْفَلَقِ"], snd:["audio/rules/qalqalah-0.mp3","audio/rules/qalqalah-1.mp3","audio/rules/qalqalah-2.mp3"]},

  {n:12, cat:"catGhunnah", key:"ghunnah", name:{en:"Ghunnah (Nasal Hum)", ur:"غنہ (ناک کی گونج)", ar:"الغنة"}, arabicName:"غُنَّة",
   letters:"نّ مّ",
   body:{en:"A nasal humming quality, held for two counts, that must accompany every occurrence of a shaddah (doubled) ن or م — the clearest form of ghunnah in the Qur'an.",
         ur:"ایک ناک کی گونج جو دو حرکتوں تک قائم رہتی ہے، اور مشدّد ن یا م کی ہر صورت میں لازمی طور پر شامل ہوتی ہے — قرآن میں غنے کی سب سے واضح شکل۔",
         ar:"صفة أنفية تُمدّ حركتين، ولا بد أن تصاحب كل نون أو ميم مشدّدة — وهي أوضح صور الغنة في القرآن."},
   examples:["إِنَّ","ثُمَّ","مِمَّا"], snd:["audio/rules/ghunnah-0.mp3","audio/rules/ghunnah-1.mp3","audio/rules/ghunnah-2.mp3"]}
];

/* ---------- 5. BENEFITS DATA ---------- */
const BENEFITS = [
  {en:"Recite the Qur'an the way it was revealed, without distorting its meaning.",
   ur:"قرآن کو اسی طرح پڑھنا جیسے یہ نازل ہوا، بغیر معنی بگاڑے۔",
   ar:"تلاوة القرآن كما نزل دون تحريف لمعناه."},
  {en:"Earn extra reward — the Prophet ﷺ taught that careful, effortful recitation is rewarded doubly.",
   ur:"اضافی ثواب حاصل کرنا — نبی ﷺ نے سکھایا کہ محنت سے کی گئی تلاوت پر دوہرا اجر ملتا ہے۔",
   ar:"نيل أجر إضافي — علّم النبي ﷺ أن التلاوة بجهد وعناية تُثاب مضاعفة."},
  {en:"Protect yourself from common recitation mistakes that change meaning.",
   ur:"عام تلاوتی غلطیوں سے بچنا جو معنی بدل دیتی ہیں۔",
   ar:"الوقاية من الأخطاء الشائعة في التلاوة التي تغيّر المعنى."},
  {en:"Build a stronger connection with the Qur'an through slow, mindful reading.",
   ur:"دھیمی اور توجہ والی تلاوت سے قرآن کے ساتھ گہرا تعلق پیدا کرنا۔",
   ar:"بناء صلة أعمق بالقرآن من خلال قراءة هادئة متأنية."},
  {en:"Follow the example of the Prophet ﷺ and the earliest generations, who recited with tajweed by nature.",
   ur:"نبی ﷺ اور ابتدائی نسلوں کی پیروی کرنا جو فطری طور پر تجوید کے ساتھ پڑھتے تھے۔",
   ar:"الاقتداء بالنبي ﷺ والسلف الذين كانوا يتلون بالتجويد سليقة."},
  {en:"Gain confidence to lead prayer, teach others, or simply recite in front of family.",
   ur:"نماز پڑھانے، دوسروں کو سکھانے، یا خاندان کے سامنے پڑھنے کا اعتماد حاصل کرنا۔",
   ar:"اكتساب الثقة لإمامة الصلاة أو تعليم الآخرين أو التلاوة أمام الأسرة."}
];

/* ---------- 5b. READ QUR'AN — JUZ-WISE MUSHAF PDFs ----------
   Real, direct links to freely-shared Mushaf PDFs, verified before adding here.
   16-line set: individually hosted per-Juz by "Tanzil One" (Darussalam 16-line
   mushaf). 15-line set: the "Saudi 15 Lines Hafezi" set shared via Google Drive
   by quranweb.net. Neither is hosted on this site — the visitor's own browser
   opens/downloads directly from these sources, same as the live Qur'an audio. */
const JUZ_PDF = [
  {n:1,  ar:"آلم",           u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-1.pdf",  u15:"https://drive.google.com/file/d/1Z2L6u7gQ_4X76w6xi6ObAJuKnElUY-zp/view?usp=drive_link"},
  {n:2,  ar:"سيقول",         u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-2.pdf",  u15:"https://drive.google.com/file/d/13xVxEZN0-RuIAMaTtHj2l5XBVdWTQoZ-/view?usp=drive_link"},
  {n:3,  ar:"تلك الرسل",     u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-3.pdf",  u15:"https://drive.google.com/file/d/1LnljikvqKQ_cD6AxUEZnvbBDO6MeX-7R/view?usp=drive_link"},
  {n:4,  ar:"لن تنالوا",     u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-4.pdf",  u15:"https://drive.google.com/file/d/1Px20C_CX-zgEg2PCqDMSxDYNqNT7HUox/view?usp=drive_link"},
  {n:5,  ar:"والمحصنات",     u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-5.pdf",  u15:"https://drive.google.com/file/d/1iB81sqyzoa5rpc09EBK_u5dHywfsmYta/view?usp=drive_link"},
  {n:6,  ar:"لا يحب الله",   u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-6.pdf",  u15:"https://drive.google.com/file/d/1G_oDKdepP5rLG-YaeXKDCQkfTU48Jzn7/view?usp=sharing"},
  {n:7,  ar:"وإذا سمعوا",    u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-7.pdf",  u15:"https://drive.google.com/file/d/1BN6gROBkOiENHM4Ce0jkfnZuntdfJMUD/view?usp=sharing"},
  {n:8,  ar:"ولو أننا",      u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-8.pdf",  u15:"https://drive.google.com/file/d/1zmcE3Jmh7Nf6svVTxMdaQGg3YWXbWP-r/view?usp=sharing"},
  {n:9,  ar:"قال الملأ",     u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-9.pdf",  u15:"https://drive.google.com/file/d/1ngphyfN3vBEsE3ka5MNCNR-m36GFo3Tf/view?usp=sharing"},
  {n:10, ar:"واعلموا",       u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-10.pdf", u15:"https://drive.google.com/file/d/1GSdAiIhYd0-09LuBNshrUOkF2hqSG3zX/view?usp=sharing"},
  {n:11, ar:"يعتذرون",       u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-11.pdf", u15:"https://drive.google.com/file/d/1iEPHwWH65LvckMoUajT2XtZ6vIfLbjkS/view?usp=drive_link"},
  {n:12, ar:"ومامن دابة",    u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-12.pdf", u15:"https://drive.google.com/file/d/1bGiKPL7TaCaR-ebuZxgzTf3pt6EdPzCT/view?usp=drive_link"},
  {n:13, ar:"وما أبرئ",      u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-13.pdf", u15:"https://drive.google.com/file/d/1OIcAaMWQe0CMLwoaGc9afpLKGoS2Ek6z/view?usp=drive_link"},
  {n:14, ar:"ربما",          u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-14.pdf", u15:"https://drive.google.com/file/d/1jZuGmwPvD8pXLTDjHPp4dL-UEgjEMR-p/view?usp=drive_link"},
  {n:15, ar:"سبحٰن الذیٓ",   u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/02/quran-juz-para-15.pdf", u15:"https://drive.google.com/file/d/10lzof7XI8B0P8qDT4b6IZ0MDKH_dMLMh/view?usp=drive_link"},
  {n:16, ar:"قال ألم",       u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-16.pdf", u15:"https://drive.google.com/file/d/1DsndmCAktNDGgilDREQPHHNnkYZiWbS9/view?usp=sharing"},
  {n:17, ar:"اقترب للناس",   u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-17.pdf", u15:"https://drive.google.com/file/d/1mYwObjKCrktR86sLvpi5exTg_2yDOFUy/view?usp=sharing"},
  {n:18, ar:"قد أفلح",       u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-18.pdf", u15:"https://drive.google.com/file/d/1NPJW4cJteJCcLPUxRP9-wpIj17A5v1pf/view?usp=sharing"},
  {n:19, ar:"وقال الذين",    u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-19.pdf", u15:"https://drive.google.com/file/d/1P_LIwcu9mKABkbFnhPYVK7rGr58DLqTX/view?usp=sharing"},
  {n:20, ar:"امن خلق",       u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-20.pdf", u15:"https://drive.google.com/file/d/1BdOpmMXYihiOD5pC11DXJn3G5nIdY8cg/view?usp=sharing"},
  {n:21, ar:"اتل مآ اوحی",   u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-21.pdf", u15:"https://drive.google.com/file/d/1wsiCieBp75iJWn58cBeRXcbDegcJ5fta/view?usp=sharing"},
  {n:22, ar:"ومن يقنت",      u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-22.pdf", u15:"https://drive.google.com/file/d/1w7UArbmPM9KhG-1mtaVD1GBJF_oOkDm5/view?usp=sharing"},
  {n:23, ar:"ومالی",         u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/02/quran-juz-para-23.pdf", u15:"https://drive.google.com/file/d/1yGDoxIbeBhrI55_qnjx2PoWWa4C_5y84/view?usp=sharing"},
  {n:24, ar:"فمن أظلم",      u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-24.pdf", u15:"https://drive.google.com/file/d/1qXQxQ2yIw81f6GY6L2Q3rrSTYKHzVY1v/view?usp=sharing"},
  {n:25, ar:"إليه يرد",      u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-25.pdf", u15:"https://drive.google.com/file/d/1AVsXzCY3G2WTKHTXQi9LR3yllRMC4W3W/view?usp=sharing"},
  {n:26, ar:"حـم",           u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-26.pdf", u15:"https://drive.google.com/file/d/1pviQ6_4I-kjMRNSOZNF2WN1kacC75Gtj/view?usp=sharing"},
  {n:27, ar:"قال فما خطبكم", u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-27.pdf", u15:"https://drive.google.com/file/d/1ee5P0PgX5bV_VB8TYNizLteyFhwTJFV1/view?usp=sharing"},
  {n:28, ar:"قد سمع اللہ",   u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-28.pdf", u15:"https://drive.google.com/file/d/1Ff4HVAEs1yoBO3mnlYGlRG97pIZ2L6jR/view?usp=sharing"},
  {n:29, ar:"تبٰرک الذی",    u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-29.pdf", u15:"https://drive.google.com/file/d/13-04c95uzc4e7AwkJNX7B4lPwosON5zD/view?usp=sharing"},
  {n:30, ar:"عمّ",           u16:"https://tanzilone.wordpress.com/wp-content/uploads/2022/01/quran-juz-para-30.pdf", u15:"https://drive.google.com/file/d/1E_Z9BIqOjPb2ylPSwCf18943xCZYFXAw/view?usp=sharing"}
];
const JUZ_PDF_FULL_16LINE = "https://archive.org/download/16-line-quran-with-large-font-size/16-line-quran-with-large-font-size.pdf";

/* ---------- 6. QUIZ DATA ---------- */
const QUIZ = [
  {q:{en:"Noon Sakinah followed by ب follows which rule?", ur:"نون ساکن کے بعد ب آئے تو کون سا قاعدہ لاگو ہوتا ہے؟", ar:"إذا جاء بعد النون الساكنة حرف الباء، فما الحكم؟"},
   options:{en:["Izhar","Idgham","Iqlab","Ikhfa"], ur:["اظہار","ادغام","اقلاب","اخفاء"], ar:["الإظهار","الإدغام","الإقلاب","الإخفاء"]}, correct:2},
  {q:{en:"Which letters cause Izhar (clear noon) when following Noon Sakinah?", ur:"نون ساکن کے بعد کون سے حروف اظہار کا سبب بنتے ہیں؟", ar:"ما الحروف التي توجب الإظهار بعد النون الساكنة؟"},
   options:{en:["The six throat letters","ي ر م ل و ن","Only ب","All letters"], ur:["چھ حلقی حروف","ي ر م ل و ن","صرف ب","تمام حروف"], ar:["حروف الحلق الستة","ي ر م ل و ن","الباء فقط","جميع الحروف"]}, correct:0},
  {q:{en:"Where is the letter م (Meem) articulated?", ur:"حرف م کہاں سے ادا ہوتا ہے؟", ar:"من أين يخرج حرف الميم؟"},
   options:{en:["Throat","Lips","Tongue tip","Nose only"], ur:["حلق","ہونٹ","زبان کی نوک","صرف ناک"], ar:["الحلق","الشفتان","طرف اللسان","الأنف فقط"]}, correct:1},
  {q:{en:"How many counts is Madd Lazim always held for?", ur:"مدِ لازم ہمیشہ کتنی حرکتوں تک کھینچا جاتا ہے؟", ar:"كم حركة يُمدّ المدّ اللازم دائمًا؟"},
   options:{en:["2","4","5","6"], ur:["٢","٤","٥","٦"], ar:["٢","٤","٥","٦"]}, correct:3},
  {q:{en:"Which five letters produce Qalqalah?", ur:"کون سے پانچ حروف قلقلہ پیدا کرتے ہیں؟", ar:"ما الحروف الخمسة التي تُحدث القلقلة؟"},
   options:{en:["ق ط ب ج د","ا و ي","ي ر م ل و ن","ء ه ع ح غ خ"], ur:["ق ط ب ج د","ا و ي","ي ر م ل و ن","ء ه ع ح غ خ"], ar:["ق ط ب ج د","ا و ي","ي ر م ل و ن","ء ه ع ح غ خ"]}, correct:0},
  {q:{en:"A silent Meem before another Meem follows which rule?", ur:"ساکن میم کے بعد دوسرا میم آئے تو کون سا قاعدہ لاگو ہوتا ہے؟", ar:"الميم الساكنة قبل ميم أخرى، ما حكمها؟"},
   options:{en:["Ikhfa Shafawi","Idgham Shafawi","Izhar Shafawi","Iqlab"], ur:["اخفائے شفوی","ادغامِ شفوی","اظہارِ شفوی","اقلاب"], ar:["الإخفاء الشفوي","الإدغام الشفوي","الإظهار الشفوي","الإقلاب"]}, correct:1},
  {q:{en:"Ghunnah is required, at minimum, whenever which letters carry a shaddah?", ur:"غنہ کم از کم کن حروف پر شدّ ہونے کی صورت میں لازم ہے؟", ar:"متى تجب الغنة على الأقل من الحروف؟"},
   options:{en:["ن and م","ل and ر","ب and ف","ط and د"], ur:["ن اور م","ل اور ر","ب اور ف","ط اور د"], ar:["النون والميم","اللام والراء","الباء والفاء","الطاء والدال"]}, correct:0}
];

/* ========================================================
   7. AUDIO PLAYER
   Works today via the browser's speech engine. To switch to
   real recordings later: add `audioSrc: "audio/xyz.mp3"` on
   any letter / lesson example object above — playAudio() will
   automatically use an <audio> element instead of speech.
   ======================================================== */
let currentUtterance = null;
let cachedVoices = [];

/* Voice lists load asynchronously in most browsers — if we only look them up
   inside the click handler, `getVoices()` is often still empty the first time
   someone presses play. Priming it once on load (and again once 'voiceschanged'
   fires) means a real Arabic voice — if the device has one — is ready
   synchronously by the time it's needed, without ever awaiting inside the
   click handler (some browsers, notably iOS Safari, silently refuse to speak
   if speak() isn't called synchronously within the click gesture). */
function primeVoices(){
  cachedVoices = window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = ()=>{ cachedVoices = window.speechSynthesis.getVoices(); };
}

function playAudio(text, btnEl, audioSrc){
  const playerEl = btnEl.closest('.audio-player');

  if(audioSrc){
    // ---- REAL AUDIO FILE PATH (ready for future mp3s) ----
    let audioTag = btnEl._audioTag;
    if(!audioTag){
      audioTag = new Audio(audioSrc);
      btnEl._audioTag = audioTag;
      audioTag.addEventListener('ended', ()=> setPlayerState(playerEl, false));
      // If the mp3 can't be loaded (wrong path, file missing, no connection for a
      // remote src, etc.) don't leave the button dead — fall back to speech so
      // there's always some sound.
      audioTag.addEventListener('error', ()=>{
        console.warn('Audio file failed to load, falling back to speech engine:', audioSrc);
        btnEl._audioTag = null;
        setPlayerState(playerEl, false);
        playAudio(text, btnEl, null);
      }, { once:true });
    }
    if(audioTag.paused){
      audioTag.play().catch(()=>{ /* handled by the 'error' listener above */ });
      setPlayerState(playerEl, true);
    }
    else { audioTag.pause(); setPlayerState(playerEl, false); }
    return;
  }

  // ---- SPEECH-SYNTHESIS FALLBACK (works right now, no files needed) ----
  if(!('speechSynthesis' in window)){ alert('Speech is not supported in this browser.'); return; }
  if(window.speechSynthesis.speaking){
    window.speechSynthesis.cancel();
    setPlayerState(playerEl, false);
    if(currentUtterance && currentUtterance._btn === btnEl) { currentUtterance = null; return; }
  }
  const voices = cachedVoices.length ? cachedVoices : window.speechSynthesis.getVoices();
  const arabicVoice = voices.find(v=> v.lang && v.lang.toLowerCase().startsWith('ar'));
  if(!arabicVoice) console.warn('No Arabic voice found on this device for text-to-speech — playback will use the default system voice and may not sound right. Installing an Arabic voice in the device/OS settings will fix this.');
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ar-SA';
  if(arabicVoice) u.voice = arabicVoice;
  u.rate = 0.68;
  u._btn = btnEl;
  currentUtterance = u;
  u.onstart = ()=> setPlayerState(playerEl, true);
  u.onend = ()=> setPlayerState(playerEl, false);
  u.onerror = ()=> setPlayerState(playerEl, false);
  window.speechSynthesis.speak(u);
}

function setPlayerState(playerEl, playing){
  if(!playerEl) return;
  playerEl.classList.toggle('playing', playing);
  const icon = playerEl.querySelector('.play-toggle');
  if(icon) icon.innerHTML = playing ? pauseIconSvg() : playIconSvg();
}

function playIconSvg(){ return `<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M8 5v14l11-7Z"/></svg>`; }
function pauseIconSvg(){ return `<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>`; }

function audioPlayerHTML(text, label, audioSrc){
  return `<span class="audio-player" data-say="${text}" ${audioSrc ? `data-audio-src="${audioSrc}"` : ''}>
    <button type="button" class="play-toggle">${playIconSvg()}</button>
    <span class="wave"><span></span><span></span><span></span><span></span></span>
    <span>${label}</span>
  </span>`;
}

function wireAudioPlayers(scopeEl){
  scopeEl.querySelectorAll('.audio-player').forEach(player=>{
    const btn = player.querySelector('.play-toggle');
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      playAudio(player.dataset.say, btn, player.dataset.audioSrc || null);
    });
  });
}

/* ========================================================
   8. APP STATE + RENDER LOGIC
   ======================================================== */
let currentLang = localStorage.getItem('tajweed_lang') || 'en';
let activeRegionFilter = 'all';
let quizState = { index:0, answers:new Array(QUIZ.length).fill(null) };

function t(key){ return I18N[currentLang][key] || I18N.en[key] || key; }

function applyLanguage(lang){
  currentLang = lang;
  localStorage.setItem('tajweed_lang', lang);

  const html = document.getElementById('htmlRoot');
  html.lang = lang;
  html.dir = (lang === 'ur' || lang === 'ar') ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    el.innerHTML = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  document.querySelectorAll('.lang-btn').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  renderRegions();
  renderRegionFilters();
  renderLetters();
  renderLessonList();
  document.getElementById('lessonDetailWrap').style.display = 'none';
  document.getElementById('lessonListWrap').style.display = '';
  renderBenefits();
  renderQuiz();
  renderReadQuran();
  if(surahListCache){ renderSurahGrid(document.getElementById('surahSearch').value); }
  if(currentOpenSurah && document.getElementById('page-quran').classList.contains('active')){ openSurah(currentOpenSurah); }
}

/* ---- Makharij regions ---- */
function renderRegions(){
  const grid = document.getElementById('regionGrid');
  grid.innerHTML = REGIONS.map(r=>`
    <div class="region-card ${activeRegionFilter===r.key?'active':''}" data-region="${r.key}">
      <div class="region-num">0${r.num}</div>
      <div class="region-arabic">${r.key==='khaishum' ? 'خيشوم' : (r.key==='jawf' ? 'جوف' : (r.key==='halq' ? 'حلق' : (r.key==='lisan'?'لسان':'شفتان')))}</div>
      <div class="region-name">${r.name[currentLang]}</div>
      <div class="region-desc">${r.desc[currentLang]}</div>
      <span class="region-count">${r.letters}</span>
    </div>`).join('');

  grid.querySelectorAll('.region-card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const key = card.dataset.region;
      activeRegionFilter = (activeRegionFilter === key) ? 'all' : key;
      renderRegions();
      renderRegionFilters();
      renderLetters(document.getElementById('letterSearch').value);
    });
  });
}

function renderRegionFilters(){
  const wrap = document.getElementById('regionFilters');
  const allLabel = {en:"All Letters", ur:"تمام حروف", ar:"كل الحروف"}[currentLang];
  wrap.innerHTML = `<button class="region-filter-btn ${activeRegionFilter==='all'?'active':''}" data-region="all">${allLabel}</button>` +
    REGIONS.filter(r=>r.key!=='khaishum').map(r=>`<button class="region-filter-btn ${activeRegionFilter===r.key?'active':''}" data-region="${r.key}">${r.name[currentLang]}</button>`).join('');
  wrap.querySelectorAll('.region-filter-btn').forEach(b=>{
    b.addEventListener('click', ()=>{
      activeRegionFilter = b.dataset.region;
      renderRegions();
      renderRegionFilters();
      renderLetters(document.getElementById('letterSearch').value);
    });
  });
}

/* ---- Letters ---- */
function renderLetters(filter=''){
  const grid = document.getElementById('lettersGrid');
  const f = filter.trim().toLowerCase();
  grid.innerHTML = LETTERS
    .filter(L => activeRegionFilter==='all' || L.region===activeRegionFilter)
    .filter(L => !f || L.tl.toLowerCase().includes(f) || L.ar.includes(f) || (L.exMeaning[currentLang]||'').toLowerCase().includes(f))
    .slice()
    .sort((a,b)=> activeRegionFilter==='all' ? HIJAA_ORDER.indexOf(a.ar) - HIJAA_ORDER.indexOf(b.ar) : 0)
    .map((L, idx)=>{
      const label = MAKHRAJ_LABELS[L.mkh][currentLang];
      return `
      <div class="letter-card" data-idx="${idx}" data-region="${L.region}">
        <div class="letter-glyph">${L.ar}</div>
        <div class="letter-name">${L.tl}</div>
        <div class="letter-example">${L.exMeaning[currentLang]}</div>
        <div class="makhraj-diagram">${mouthSvg()}<span class="makhraj-dot" style="left:${L.x}%; top:${L.y}%"></span></div>
        <div class="makhraj-label">${label}</div>
        ${audioPlayerHTML(L.ar, t('playAudio'), L.snd)}
        <div class="letter-detail">
          <p>${L.desc[currentLang]}</p>
          <p style="margin-top:8px"><strong>${t('exampleLabel')}:</strong> <span style="font-family:var(--font-arabic-quran);font-size:1.2rem">${L.ex}</span> — ${L.exMeaning[currentLang]}</p>
        </div>
      </div>`;
    }).join('');

  grid.querySelectorAll('.letter-card').forEach(card=>{
    card.addEventListener('click', (e)=>{
      if(e.target.closest('.audio-player')) return;
      card.classList.toggle('open');
    });
  });
  wireAudioPlayers(grid);
}

function mouthSvg(){
  return `<svg viewBox="0 0 100 70" width="100" height="70" style="position:absolute;inset:0;opacity:0.35">
    <path d="M2,55 Q2,10 40,6 Q75,2 96,30 Q98,45 88,55 Q70,66 45,64 Q15,64 2,55 Z"
      fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M10,50 Q45,60 85,42" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>
  </svg>`;
}

/* ---- Lessons (Rules) ---- */
const CAT_CLASS = {catNoon:"cat-noon", catMeem:"cat-meem", catMadd:"cat-madd", catQalqalah:"cat-qalqalah", catGhunnah:"cat-ghunnah"};

function renderLessonList(){
  const list = document.getElementById('lessonList');
  const cats = ["catNoon","catMeem","catMadd","catQalqalah","catGhunnah"];
  list.innerHTML = cats.map(cat=>{
    const items = LESSONS.filter(l=>l.cat===cat);
    return `
    <div class="lesson-category">
      <h2 class="lesson-category-title">${t(cat)}</h2>
      <div class="lesson-cards">
        ${items.map(l=>`
          <button class="lesson-card" data-n="${l.n}">
            <span class="lesson-number ${CAT_CLASS[cat]}">${String(l.n).padStart(2,'0')}</span>
            <span>
              <div class="lesson-card-name">${l.name[currentLang]}</div>
              <div class="lesson-card-arabic">${l.arabicName}</div>
            </span>
          </button>`).join('')}
      </div>
    </div>`;
  }).join('');

  list.querySelectorAll('.lesson-card').forEach(card=>{
    card.addEventListener('click', ()=> openLesson(Number(card.dataset.n)));
  });
}

function openLesson(n){
  const lesson = LESSONS.find(l=>l.n===n);
  if(!lesson) return;
  document.getElementById('lessonListWrap').style.display = 'none';
  const detailWrap = document.getElementById('lessonDetailWrap');
  detailWrap.style.display = '';

  const detail = document.getElementById('lessonDetail');
  detail.innerHTML = `
    <div class="lesson-detail-header">
      <span class="lesson-detail-badge ${CAT_CLASS[lesson.cat]}">${String(lesson.n).padStart(2,'0')}</span>
      <div>
        <div class="lesson-detail-title">${lesson.name[currentLang]}</div>
        <div class="lesson-detail-arabic">${lesson.arabicName}</div>
      </div>
      ${audioPlayerHTML(lesson.examples[0], t('playAudio'), lesson.snd && lesson.snd[0])}
    </div>
    <div class="lesson-detail-body">
      <p>${lesson.body[currentLang]}</p>
      <div class="lesson-examples-title" style="margin-top:16px;margin-bottom:6px">${t('lettersInvolved')}</div>
      <div class="lesson-letters-row">
        ${lesson.letters.split(' ').filter(x=>x.trim() && /[\u0600-\u06FF]/.test(x)).map(ch=>`<span class="lesson-letter-chip">${ch}</span>`).join('') || `<span style="color:var(--text-mid);font-size:0.9rem">${lesson.letters}</span>`}
      </div>
    </div>
    <div class="lesson-examples-title">${t('exampleLabel')}s</div>
    ${lesson.examples.map((ex,i)=>`
      <div class="lesson-example-row">
        <span class="lesson-example-arabic">${ex}</span>
        ${audioPlayerHTML(ex, t('playAudio'), lesson.snd && lesson.snd[i])}
      </div>`).join('')}
  `;
  wireAudioPlayers(detail);
  window.scrollTo({top:0, behavior:'smooth'});
  updateGlobalBackBtn();
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('backToLessons').addEventListener('click', ()=>{
    document.getElementById('lessonDetailWrap').style.display = 'none';
    document.getElementById('lessonListWrap').style.display = '';
    updateGlobalBackBtn();
  });
});

/* ---- Benefits ---- */
function renderBenefits(){
  const list = document.getElementById('benefitsList');
  list.innerHTML = BENEFITS.map((b, i)=>`
    <div class="benefit-item">
      <div class="benefit-num">${String(i+1).padStart(2,'0')}</div>
      <div><p>${b[currentLang]}</p></div>
    </div>`).join('');
}

/* ---- Read Qur'an (PDF Mushaf) page ---- */
let readQuranLayout = '16'; // '16' or '15'

/* Turn a Google Drive "view" link into a Drive file ID */
function driveIdFromUrl(url){
  const m = url.match(/\/file\/d\/([^/]+)/);
  return m ? m[1] : null;
}

/* Build a URL that can actually be shown inside an <iframe> (in-page preview),
   regardless of whether the host would normally force a download. */
function buildPdfEmbedUrl(url){
  const driveId = driveIdFromUrl(url);
  if(driveId) return `https://drive.google.com/file/d/${driveId}/preview`;
  return `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;
}

/* Build a URL that triggers an actual file download rather than a preview. */
function buildPdfDownloadUrl(url){
  const driveId = driveIdFromUrl(url);
  if(driveId) return `https://drive.google.com/uc?export=download&id=${driveId}`;
  return url;
}

function openPdfModal(title, url){
  document.getElementById('pdfModalTitle').textContent = title;
  document.getElementById('pdfModalFrame').src = buildPdfEmbedUrl(url);
  document.getElementById('pdfModalDownload').href = buildPdfDownloadUrl(url);
  const modal = document.getElementById('pdfModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}
function closePdfModal(){
  const modal = document.getElementById('pdfModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.getElementById('pdfModalFrame').src = ''; // stop loading/playing
}

function renderReadQuran(){
  const layoutWrap = document.getElementById('readQuranLayoutToggle');
  layoutWrap.innerHTML = `
    <button class="layout-btn ${readQuranLayout==='16'?'active':''}" data-layout="16">${t('readQuran16')}</button>
    <button class="layout-btn ${readQuranLayout==='15'?'active':''}" data-layout="15">${t('readQuran15')}</button>
  `;
  layoutWrap.querySelectorAll('.layout-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      readQuranLayout = btn.dataset.layout;
      renderReadQuran();
    });
  });

  const grid = document.getElementById('juzPdfGrid');
  grid.innerHTML = JUZ_PDF.map((j, idx)=>{
    return `
    <div class="juz-card">
      <div class="juz-card-num">${j.n}</div>
      <div class="juz-card-name">${j.ar}</div>
      <div class="juz-card-actions">
        <button type="button" class="juz-card-btn view" data-idx="${idx}">${t('readQuranView')}</button>
        <a class="juz-card-btn download" data-idx="${idx}" target="_blank" rel="noopener">${t('readQuranDownload')}</a>
      </div>
    </div>`;
  }).join('');

  grid.querySelectorAll('.juz-card-btn.view').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const j = JUZ_PDF[Number(btn.dataset.idx)];
      const url = readQuranLayout === '16' ? j.u16 : j.u15;
      openPdfModal(`${t('readQuranJuzLabel')} ${j.n} — ${j.ar}`, url);
    });
  });
  grid.querySelectorAll('a.juz-card-btn.download').forEach(a=>{
    const j = JUZ_PDF[Number(a.dataset.idx)];
    const url = readQuranLayout === '16' ? j.u16 : j.u15;
    a.href = buildPdfDownloadUrl(url);
  });

  const fullWrap = document.getElementById('juzPdfFull');
  fullWrap.innerHTML = readQuranLayout === '16' ? `
    <div class="juz-full-card">
      <h3>${t('readQuranFullTitle')}</h3>
      <p>${t('readQuranFullBody')}</p>
      <a class="btn btn-primary" href="${JUZ_PDF_FULL_16LINE}" target="_blank" rel="noopener">${t('readQuranDownload')}</a>
    </div>` : '';
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('pdfModalClose').addEventListener('click', closePdfModal);
  document.getElementById('pdfModal').addEventListener('click', (e)=>{
    if(e.target.id === 'pdfModal') closePdfModal();
  });
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closePdfModal();
  });
});

/* ---- Quiz ---- */
function renderQuiz(){
  quizState = { index:0, answers:new Array(QUIZ.length).fill(null) };
  drawQuizQuestion();
}

function drawQuizQuestion(){
  const container = document.getElementById('quizContainer');
  if(quizState.index >= QUIZ.length){ drawQuizResult(); return; }
  const item = QUIZ[quizState.index];
  const chosen = quizState.answers[quizState.index];

  container.innerHTML = `
    <div class="quiz-progress">${quizState.index+1} / ${QUIZ.length}</div>
    <div class="quiz-question">
      <h3>${item.q[currentLang]}</h3>
      <div class="quiz-options">
        ${item.options[currentLang].map((opt,i)=>{
          let cls='quiz-option';
          if(chosen!==null){
            if(i===item.correct) cls+=' correct';
            else if(i===chosen) cls+=' wrong';
          }
          return `<button class="${cls}" data-i="${i}">${opt}</button>`;
        }).join('')}
      </div>
      <div class="quiz-nav">
        <button class="btn btn-ghost" id="quizPrevBtn" ${quizState.index===0?'disabled':''}>${t('quizPrev')}</button>
        <button class="btn btn-primary" id="quizNextBtn" ${chosen===null?'disabled':''}>${quizState.index===QUIZ.length-1? t('quizFinish') : t('quizNext')}</button>
      </div>
    </div>`;

  container.querySelectorAll('.quiz-option').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      if(quizState.answers[quizState.index]!==null) return;
      quizState.answers[quizState.index] = Number(btn.dataset.i);
      drawQuizQuestion();
    });
  });
  container.querySelector('#quizPrevBtn').addEventListener('click', ()=>{
    quizState.index = Math.max(0, quizState.index-1);
    drawQuizQuestion();
  });
  container.querySelector('#quizNextBtn').addEventListener('click', ()=>{
    quizState.index++;
    drawQuizQuestion();
  });
}

function drawQuizResult(){
  const container = document.getElementById('quizContainer');
  const score = quizState.answers.reduce((acc,a,i)=> acc + (a===QUIZ[i].correct?1:0), 0);
  container.innerHTML = `
    <div class="quiz-result">
      <h2>${t('quizScoreText')}: ${score} ${t('quizOf')} ${QUIZ.length}</h2>
      <button class="btn btn-primary" id="quizRestartBtn">${t('quizRestart')}</button>
    </div>`;
  container.querySelector('#quizRestartBtn').addEventListener('click', renderQuiz);
}

/* ========================================================
   9. QUR'AN MODULE
   Live text + real recitation audio from the free alquran.cloud
   API (Sheikh Mishary Alafasy for audio). Runs in the visitor's
   browser at request time — needs an internet connection there.
   ======================================================== */
const QURAN_API = "https://api.alquran.cloud/v1";
const TRANSLATION_EDITION = { en:"en.sahih", ur:"ur.jalandhry", ar:null };

/* The alquran.cloud translation editions prepend the Bismillah to ayah 1 of every
   surah except At-Tawbah (9) — but not every edition's data has it translated into
   that edition's own language (the Urdu edition in particular sometimes leaves it
   in English). Rather than trust that, we strip whatever the API sent for the
   basmala and show our own correctly-localized line instead. */
const BISMILLAH_AR = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
const BISMILLAH_TEXT = {
  en: "In the name of Allah, the Most Gracious, the Most Merciful.",
  ur: "شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔",
  ar: BISMILLAH_AR
};
const BISMILLAH_STRIP_PATTERNS = [
  /^بِسْمِ\s*اللَّهِ\s*الرَّحْمَٰنِ\s*الرَّحِيمِ\s*/,
  /^بسم\s*الله\s*الرحمن\s*الرحيم\s*/,
  /^In the name of Allah,?\s*(the\s*)?(Entirely|Most)\s*Merciful,?\s*(the\s*)?(Especially|Most)\s*Merciful\.?\s*/i,
  /^In the name of Allah, the Beneficent, the Merciful\.?\s*/i,
  /^In the name of Allah, the Compassionate, the Merciful\.?\s*/i,
  /^شروع اللہ کے نام سے[^۔]*۔?\s*/
];
function stripBismillah(txt){
  if(!txt) return txt;
  let out = txt;
  BISMILLAH_STRIP_PATTERNS.forEach(re => { out = out.replace(re, ''); });
  return out.trim();
}

/* The per-ayah recitation mp3s streamed from the CDN are not consistent about
   whether they include a recited Bismillah before ayah 1 — some do, some don't,
   depending on how that file was originally recorded/cut. Instead of depending
   on that, we always play this one verified clip (ayah #1 of the whole Qur'an,
   i.e. Al-Fatiha's Bismillah, same reciter/CDN as everything else here) right
   before ayah 1 of any surah that should open with it. */
const BISMILLAH_AUDIO_URL = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3";
function needsBismillahAudioBefore(ayahIndex, surahNumber){
  return ayahIndex === 0 && surahNumber !== 9 && surahNumber !== 1;
}

let surahListCache = null;
let currentOpenSurah = null;
let quranPlayer = { audioEl:null, queue:[], idx:0, rows:[] };

async function fetchJSON(url){
  const res = await fetch(url);
  if(!res.ok) throw new Error('Network response was not ok');
  const json = await res.json();
  if(json.code && json.code !== 200) throw new Error('API error');
  return json.data;
}

function ensureSurahList(){
  const status = document.getElementById('surahStatus');
  if(surahListCache){ renderSurahGrid(); return; }
  status.textContent = t('quranLoading');
  status.className = 'quran-status';
  fetchJSON(`${QURAN_API}/surah`)
    .then(data=>{ surahListCache = data; status.textContent=''; renderSurahGrid(); })
    .catch(()=>{ status.textContent = t('quranError'); status.className = 'quran-status error'; });
}

function renderSurahGrid(filter=''){
  if(!surahListCache) return;
  const grid = document.getElementById('surahGrid');
  const f = filter.trim().toLowerCase();
  grid.innerHTML = surahListCache
    .filter(s => !f || s.englishName.toLowerCase().includes(f) || s.name.includes(f) || String(s.number).includes(f))
    .map(s=>`
      <button class="surah-card" data-n="${s.number}">
        <span class="surah-num">${s.number}</span>
        <span>
          <div class="surah-name-ar">${s.name}</div>
          <div class="surah-name-en">${s.englishName} · ${s.numberOfAyahs} ${t('versesLabel')}</div>
        </span>
      </button>`).join('');
  grid.querySelectorAll('.surah-card').forEach(card=>{
    card.addEventListener('click', ()=> openSurah(Number(card.dataset.n)));
  });
}

async function openSurah(number){
  currentOpenSurah = number;
  document.getElementById('surahListWrap').style.display = 'none';
  const detailWrap = document.getElementById('surahDetailWrap');
  detailWrap.style.display = '';
  stopSurahAudio();
  updateGlobalBackBtn();

  const header = document.getElementById('surahDetailHeader');
  const status = document.getElementById('surahStatus2');
  const ayahListEl = document.getElementById('ayahList');
  header.innerHTML = '';
  ayahListEl.innerHTML = '';
  status.textContent = t('quranLoading');
  status.className = 'quran-status';

  try{
    const arData = await fetchJSON(`${QURAN_API}/surah/${number}/ar.alafasy`);
    const edition = TRANSLATION_EDITION[currentLang];
    const trData = edition ? await fetchJSON(`${QURAN_API}/surah/${number}/${edition}`) : null;

    status.textContent = '';
    header.innerHTML = `
      <div class="surah-header-card">
        <div>
          <h2>${arData.name}</h2>
          <p>${arData.englishName} — ${arData.numberOfAyahs} ${t('versesLabel')}</p>
        </div>
        <button class="play-surah-btn" id="playSurahBtn">${playIconSvg()} <span>${t('playSurah')}</span></button>
      </div>`;

    quranPlayer.queue = arData.ayahs.map(a=>a.audio);
    quranPlayer.rows = [];

    ayahListEl.innerHTML = arData.ayahs.map((a, i)=>{
      let arabicText = a.text;
      let translation = trData ? trData.ayahs[i].text : '';
      let bismillahBlock = '';

      if(i === 0 && number !== 9){
        arabicText = stripBismillah(arabicText);
        translation = stripBismillah(translation);
        bismillahBlock = `<div class="bismillah-block">
          <div class="bismillah-ar">${BISMILLAH_AR}</div>
          ${currentLang !== 'ar' ? `<div class="bismillah-tr">${BISMILLAH_TEXT[currentLang]}</div>` : ''}
        </div>`;
      }

      return `
      <div class="ayah-row" data-i="${i}">
        ${bismillahBlock}
        <div class="ayah-row-top">
          <span class="ayah-num-badge">${a.numberInSurah}</span>
          ${audioPlayerHTML(a.text, t('playAudio'))}
        </div>
        ${arabicText ? `<div class="ayah-arabic">${arabicText}</div>` : ''}
        ${translation ? `<div class="ayah-translation">${translation}</div>` : ''}
      </div>`;
    }).join('');

    // Wire per-ayah players to use the REAL mp3 straight from the API
    ayahListEl.querySelectorAll('.ayah-row').forEach((row, i)=>{
      quranPlayer.rows.push(row);
      const player = row.querySelector('.audio-player');
      player.dataset.audioSrc = arData.ayahs[i].audio;
      const btn = player.querySelector('.play-toggle');
      // Replace generic wiring with one that also updates the sequential queue position
      const newBtn = btn.cloneNode(true);
      btn.replaceWith(newBtn);
      newBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        quranPlayer.idx = i;
        if(needsBismillahAudioBefore(i, number)){
          playAyahWithLeadIn(newBtn, arData.ayahs[i].text, arData.ayahs[i].audio);
        } else {
          playAudio(arData.ayahs[i].text, newBtn, arData.ayahs[i].audio);
        }
      });
    });

    document.getElementById('playSurahBtn').addEventListener('click', toggleSurahPlayback);

  }catch(err){
    status.textContent = t('quranError');
    status.className = 'quran-status error';
  }
}

function playAyahWithLeadIn(btnEl, text, audioSrc){
  const playerEl = btnEl.closest('.audio-player');
  if(btnEl._bismillahLead && !btnEl._bismillahLead.paused){
    btnEl._bismillahLead.pause();
    setPlayerState(playerEl, false);
    return;
  }
  if(btnEl._audioTag && !btnEl._audioTag.paused){
    btnEl._audioTag.pause();
    setPlayerState(playerEl, false);
    return;
  }
  const lead = new Audio(BISMILLAH_AUDIO_URL);
  btnEl._bismillahLead = lead;
  const startAyah = ()=> playAudio(text, btnEl, audioSrc);
  lead.addEventListener('ended', startAyah, { once:true });
  lead.addEventListener('error', startAyah, { once:true });
  setPlayerState(playerEl, true);
  lead.play().catch(startAyah);
}

function toggleSurahPlayback(){
  if(quranPlayer.audioEl && !quranPlayer.audioEl.paused){
    stopSurahAudio();
    return;
  }
  quranPlayer.idx = 0;
  playSurahFrom(quranPlayer.idx);
}

function playSurahFrom(i){
  if(i >= quranPlayer.queue.length){ stopSurahAudio(); return; }
  stopSurahAudioElementOnly();
  quranPlayer.rows.forEach(r=> r.classList.remove('active-ayah'));
  const row = quranPlayer.rows[i];
  if(row){ row.classList.add('active-ayah'); row.scrollIntoView({behavior:'smooth', block:'center'}); }

  const startAyah = ()=>{
    const audioEl = new Audio(quranPlayer.queue[i]);
    quranPlayer.audioEl = audioEl;
    audioEl.addEventListener('ended', ()=>{ quranPlayer.idx = i+1; playSurahFrom(quranPlayer.idx); });
    audioEl.play();
    updatePlaySurahBtn(true);
  };

  if(needsBismillahAudioBefore(i, currentOpenSurah)){
    const lead = new Audio(BISMILLAH_AUDIO_URL);
    quranPlayer.audioEl = lead;
    lead.addEventListener('ended', startAyah, { once:true });
    lead.addEventListener('error', startAyah, { once:true });
    lead.play().catch(startAyah);
    updatePlaySurahBtn(true);
  } else {
    startAyah();
  }
}

function stopSurahAudioElementOnly(){
  if(quranPlayer.audioEl){ quranPlayer.audioEl.pause(); quranPlayer.audioEl = null; }
}
function stopSurahAudio(){
  stopSurahAudioElementOnly();
  quranPlayer.rows.forEach(r=> r.classList.remove('active-ayah'));
  updatePlaySurahBtn(false);
}
function updatePlaySurahBtn(playing){
  const btn = document.getElementById('playSurahBtn');
  if(!btn) return;
  btn.innerHTML = playing ? `${pauseIconSvg()} <span>${t('pauseSurah')}</span>` : `${playIconSvg()} <span>${t('playSurah')}</span>`;
}

/* ========================================================
   10. NAVIGATION / THEME / GLOBAL EVENTS
   ======================================================== */
function gotoPage(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+page).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b=> b.classList.toggle('active', b.dataset.page===page));
  window.scrollTo({top:0, behavior:'smooth'});
  document.getElementById('mainNav').classList.remove('open');

  if(page === 'quran'){ ensureSurahList(); }
  else { stopSurahAudio(); }
  updateGlobalBackBtn();
}

/* ---- Global "Back" button, shown next to the theme toggle ----
   Works as a single contextual back action: closes whichever detail
   view is open (a lesson, or a surah's ayah list), or otherwise
   returns to the Home page. Handy for anyone deep in a reading view
   who doesn't want to scroll back up to the inline "All Lessons" /
   "All Surahs" links. */
function updateGlobalBackBtn(){
  const btn = document.getElementById('globalBackBtn');
  if(!btn) return;
  const lessonDetailOpen = document.getElementById('lessonDetailWrap').style.display !== 'none';
  const surahDetailOpen = document.getElementById('surahDetailWrap').style.display !== 'none';
  const onHome = document.getElementById('page-home').classList.contains('active');
  btn.style.display = (lessonDetailOpen || surahDetailOpen || !onHome) ? '' : 'none';
}

function goBack(){
  const lessonDetailWrap = document.getElementById('lessonDetailWrap');
  const surahDetailWrap = document.getElementById('surahDetailWrap');
  if(lessonDetailWrap.style.display !== 'none'){
    document.getElementById('backToLessons').click();
  } else if(surahDetailWrap.style.display !== 'none'){
    document.getElementById('backToSurahs').click();
  } else {
    gotoPage('home');
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  if('speechSynthesis' in window) primeVoices();

  // Nav buttons
  document.querySelectorAll('.nav-btn').forEach(b=> b.addEventListener('click', ()=> gotoPage(b.dataset.page)));
  document.querySelectorAll('[data-goto]').forEach(b=> b.addEventListener('click', ()=> gotoPage(b.dataset.goto)));

  // Language switch
  document.querySelectorAll('.lang-btn').forEach(b=> b.addEventListener('click', ()=> applyLanguage(b.dataset.lang)));

  // Hamburger
  document.getElementById('hamburger').addEventListener('click', ()=>{
    document.getElementById('mainNav').classList.toggle('open');
  });

  // Dark mode
  const themeToggle = document.getElementById('themeToggle');
  if(localStorage.getItem('tajweed_theme') === 'dark'){ document.body.classList.add('dark'); }
  themeToggle.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
    localStorage.setItem('tajweed_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  });

  // Search
  document.getElementById('letterSearch').addEventListener('input', (e)=> renderLetters(e.target.value));
  document.getElementById('surahSearch').addEventListener('input', (e)=> renderSurahGrid(e.target.value));

  // Qur'an: back to surah list
  document.getElementById('backToSurahs').addEventListener('click', ()=>{
    stopSurahAudio();
    currentOpenSurah = null;
    document.getElementById('surahDetailWrap').style.display = 'none';
    document.getElementById('surahListWrap').style.display = '';
    updateGlobalBackBtn();
  });

  // Global back button (next to the theme toggle)
  document.getElementById('globalBackBtn').addEventListener('click', goBack);

  // Initial render
  applyLanguage(currentLang);
  document.querySelectorAll('.lang-btn').forEach(b=> b.classList.toggle('active', b.dataset.lang===currentLang));
  updateGlobalBackBtn();
});
