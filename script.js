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
    navAdhkar:"Kalimas & Duas", adhkarTitle:"Kalimas, Duas & Tasbeeh", adhkarSub:"The Six Kalimas, everyday Masnoon duas, and a digital tasbeeh counter.",
    tabKalimas:"Six Kalimas", tabDuas:"Duas", tabTasbeeh:"Tasbeeh Counter", tasbeehTarget:"Target:", tasbeehReset:"Reset",
    tasbeehCustomPh:"Type your own dhikr...", tasbeehHistory:"History", tasbeehNoHistory:"No history yet — your finished counts will appear here after you tap Reset.",
    adhkarShortcutSub:"Six Kalimas, everyday duas, and a tasbeeh counter",
    quranTitle:"Read &amp; Listen to the Qur'an", quranSub:"Every Surah, with real recitation audio (Sheikh Mishary Alafasy) for every verse — practice the makharij and rules you just learned on the real thing.",
    quranSearchPh:"Search a Surah by name or number...", backToSurahs:"All Surahs",
    quranLoading:"Loading from the Qur'an library…", quranError:"Could not reach the Qur'an library right now. Please check your internet connection and try again.",
    playSurah:"Play Surah", pauseSurah:"Pause", versesLabel:"verses",
    quranModeSurah:"By Surah", quranModeJuz:"By Juz (Para)", backToJuzs:"All Juz",
    juzLabel:"Juz", juzAudioFallbackNote:"Ayah-by-ayah audio for this reciter isn't available in Para (Juz) view, so Mishary Alafasy's audio is used here instead. Switch to Surah view to hear this reciter.",
    twToggle:"Tajweed Colours", fontSmaller:"Smaller text", fontLarger:"Larger text", speedLabel:"Speed",
    repeatLabel:"Repeat Ayah", downloadOffline:"Download Offline", downloading:"Downloading", downloaded:"Downloaded for offline",
    twLegend:{ madd:"Madd (elongation)", ghunnah:"Ghunnah / Idgham", ikhfa:"Ikhfa", iqlab:"Iqlab", qalqalah:"Qalqalah", silent:"Silent / Hamzat Wasl" },
    bookmarkAdd:"Bookmark this ayah", bookmarkRemove:"Remove bookmark", myBookmarks:"My Bookmarks", noBookmarks:"No bookmarks yet. Tap the ⭐ on any ayah to save it here.",
    searchQuranBtn:"Search inside the Qur'an text", searchQuranPh:"Search a word or phrase in Arabic or translation...",
    searchQuranResults:"results", searchQuranNone:"No matches found.", searchQuranSearching:"Searching the Qur'an…",
    aiPracticeTitle:"AI Pronunciation Practice", aiPracticeSub:"Pick a letter, listen to the reference, then record yourself — we'll check how closely your speech matches.",
    aiPickLabel:"Practice", aiRandomBtn:"🎲 Random Letter", aiListenBtn:"🔊 Listen", aiRecordBtn:"🎙️ Record My Voice", aiListeningBtn:"🎙️ Listening…",
    aiNoSpeechSupport:"Your browser doesn't support speech recognition — try Chrome or Edge on desktop or Android.",
    aiYouSaid:"You said", aiScoreExcellent:"Excellent match! 🎉", aiScoreGood:"Good — close, keep practicing.", aiScoreTryAgain:"Not quite — try again, listen closely to the reference first.",
    aiAttempts:"Attempts", aiBestScore:"Best score", aiDisclaimer:"This checks word recognition, not full articulation quality — it's a helpful practice aid, not a tajweed judge.",
    weakSpotsTitle:"Your Weak Spots — Practice These", weakSpotsEmpty:"No weak spots tracked yet — take the quiz or try AI Practice a few times and we'll spot patterns here.", weakSpotsMissed:"missed",
    khatamPlannerBtn:"Khatam Planner", khatamPlannerTitle:"Khatam Planner", khatamSub:"Spread the whole Qur'an evenly across the days you choose — a 30-day plan gives the classic 1-Juz-a-day Ramadan schedule.",
    khatamDays:"days", khatamCustom:"Custom...", khatamCustomPh:"e.g. 12", khatamCreate:"Create Plan", khatamCompleted:"days completed", khatamReset:"Reset Plan", khatamRead:"Read",
    compareTitle:"Record & Compare", compareReference:"Reference", compareYou:"You", compareRefUnavailable:"Reference waveform unavailable for this reciter — you can still record and compare pacing by listening.",
    compareMicDenied:"Microphone access was denied.", compareRecorded:"Recorded — compare the waveforms above.",
    compareSlower:"You recited slower than the reference", compareFaster:"You recited faster than the reference", compareGoodPace:"Good pacing — close to the reference!",
    gregorianLabel:"Gregorian", hijriLabel:"Hijri",
    quranModePickLabel:"Browse by:", readQuranSurahInJuzNote:"opens the Juz PDF containing this Surah",
    dashboardTitle:"Your Progress", dashDaysActive:"Days active", dashBookmarks:"Bookmarks", dashKhatamProgress:"Khatam progress",
    dashAiAttempts:"AI Practice tries", dashAiAvg:"AI Practice avg", dashWeakSpots:"Tracked weak spots",
    backupTitle:"Backup", backupSub:"Your progress is saved only in this browser. Export it to keep a copy, or import a previous backup to restore everything.",
    exportBtn:"Export My Data", importBtn:"Import Backup", importSuccess:"Backup restored successfully.", importError:"Couldn't read that file — please choose a valid backup JSON file.",
    ayahOfDayTitle:"Ayah of the Day", aodOpen:"Open in Reader", aodShare:"Share", aodCopied:"Copied!",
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
    navAdhkar:"کلمے اور دعائیں", adhkarTitle:"چھ کلمے، دعائیں اور تسبیح", adhkarSub:"چھ کلمے، روزمرہ کی مسنون دعائیں، اور ڈیجیٹل تسبیح کاؤنٹر۔",
    tabKalimas:"چھ کلمے", tabDuas:"دعائیں", tabTasbeeh:"تسبیح کاؤنٹر", tasbeehTarget:"ہدف:", tasbeehReset:"ری سیٹ",
    tasbeehCustomPh:"اپنا ذکر لکھیں...", tasbeehHistory:"تاریخ", tasbeehNoHistory:"ابھی کوئی تاریخ نہیں — ری سیٹ دبانے کے بعد آپ کی مکمل گنتی یہاں نظر آئے گی۔",
    adhkarShortcutSub:"چھ کلمے، روزمرہ دعائیں، اور تسبیح کاؤنٹر",
    quranTitle:"قرآن پڑھیں اور سنیں", quranSub:"ہر سورت، ہر آیت کی اصل تلاوت آڈیو (شیخ مشاری العفاسی) کے ساتھ — جو مخارج اور قواعد ابھی سیکھے، انہیں اصل تلاوت پر آزمائیں۔",
    quranSearchPh:"سورت کا نام یا نمبر تلاش کریں...", backToSurahs:"تمام سورتیں",
    quranLoading:"قرآن لائبریری سے لوڈ ہو رہا ہے…", quranError:"ابھی قرآن لائبریری تک رسائی نہیں ہو سکی۔ براہ کرم انٹرنیٹ کنکشن چیک کر کے دوبارہ کوشش کریں۔",
    playSurah:"سورت سنیں", pauseSurah:"روکیں", versesLabel:"آیات",
    quranModeSurah:"سورت کے حساب سے", quranModeJuz:"پارے کے حساب سے", backToJuzs:"تمام پارے",
    juzLabel:"پارہ", juzAudioFallbackNote:"اس قاری کی آیت بہ آیت آڈیو پارہ ویو میں دستیاب نہیں، اس لیے یہاں مشاری العفاسی کی آڈیو چلائی جا رہی ہے۔ اس قاری کو سننے کے لیے سورت ویو پر جائیں۔",
    twToggle:"تجوید رنگ", fontSmaller:"چھوٹا فونٹ", fontLarger:"بڑا فونٹ", speedLabel:"رفتار",
    repeatLabel:"آیت دہرائیں", downloadOffline:"آف لائن ڈاؤن لوڈ", downloading:"ڈاؤن لوڈ ہو رہا ہے", downloaded:"آف لائن کے لیے محفوظ ہو گیا",
    twLegend:{ madd:"مد (کھینچاؤ)", ghunnah:"غنہ / ادغام", ikhfa:"اخفا", iqlab:"اقلاب", qalqalah:"قلقلہ", silent:"خاموش / ہمزۃ الوصل" },
    bookmarkAdd:"یہ آیت محفوظ کریں", bookmarkRemove:"بک مارک ہٹائیں", myBookmarks:"میری محفوظ آیات", noBookmarks:"ابھی کوئی آیت محفوظ نہیں۔ کسی بھی آیت پر ⭐ دبا کر یہاں محفوظ کریں۔",
    searchQuranBtn:"قرآن کے متن میں تلاش کریں", searchQuranPh:"عربی یا ترجمہ میں لفظ یا فقرہ تلاش کریں...",
    searchQuranResults:"نتائج", searchQuranNone:"کوئی نتیجہ نہیں ملا۔", searchQuranSearching:"قرآن میں تلاش ہو رہی ہے…",
    aiPracticeTitle:"AI تلفظ مشق", aiPracticeSub:"ایک حرف منتخب کریں، نمونہ سنیں، پھر اپنی آواز ریکارڈ کریں — ہم چیک کریں گے کہ آپ کی آواز کتنی درست ہے۔",
    aiPickLabel:"مشق", aiRandomBtn:"🎲 بے ترتیب حرف", aiListenBtn:"🔊 سنیں", aiRecordBtn:"🎙️ اپنی آواز ریکارڈ کریں", aiListeningBtn:"🎙️ سن رہا ہے…",
    aiNoSpeechSupport:"آپ کا براؤزر اسپیچ ریکگنیشن سپورٹ نہیں کرتا — ڈیسک ٹاپ یا اینڈرائیڈ پر Chrome یا Edge آزمائیں۔",
    aiYouSaid:"آپ نے کہا", aiScoreExcellent:"بہترین! 🎉", aiScoreGood:"اچھا — قریب ہے، مشق جاری رکھیں۔", aiScoreTryAgain:"بالکل درست نہیں — دوبارہ کوشش کریں، پہلے نمونہ غور سے سنیں۔",
    aiAttempts:"کوششیں", aiBestScore:"بہترین اسکور", aiDisclaimer:"یہ لفظ کی پہچان چیک کرتا ہے، مکمل تلفظ کی کوالٹی نہیں — یہ مشق میں مددگار ہے، تجوید کا فیصلہ کن نہیں۔",
    weakSpotsTitle:"آپ کے کمزور نکات — انہیں مشق کریں", weakSpotsEmpty:"ابھی کوئی کمزور نکتہ ریکارڈ نہیں ہوا — کوئز دیں یا AI پریکٹس چند بار آزمائیں، ہم یہاں پیٹرن دکھائیں گے۔", weakSpotsMissed:"غلط",
    khatamPlannerBtn:"ختم پلانر", khatamPlannerTitle:"ختم پلانر", khatamSub:"پورے قرآن کو اپنی پسند کے دنوں میں برابر تقسیم کریں — 30 دن کا پلان روایتی رمضان شیڈول (روزانہ 1 پارہ) دیتا ہے۔",
    khatamDays:"دن", khatamCustom:"اپنی مرضی سے...", khatamCustomPh:"مثلاً 12", khatamCreate:"پلان بنائیں", khatamCompleted:"دن مکمل", khatamReset:"پلان دوبارہ شروع کریں", khatamRead:"پڑھیں",
    compareTitle:"ریکارڈ کریں اور موازنہ کریں", compareReference:"نمونہ", compareYou:"آپ", compareRefUnavailable:"اس قاری کا نمونہ ویو فارم دستیاب نہیں — آپ پھر بھی ریکارڈ کر کے سن کر رفتار موازنہ کر سکتے ہیں۔",
    compareMicDenied:"مائیکروفون تک رسائی نہیں ملی۔", compareRecorded:"ریکارڈ ہو گیا — اوپر ویو فارم موازنہ کریں۔",
    compareSlower:"آپ نمونے سے سست پڑھ رہے تھے", compareFaster:"آپ نمونے سے تیز پڑھ رہے تھے", compareGoodPace:"اچھی رفتار — نمونے کے قریب!",
    gregorianLabel:"عیسوی تاریخ", hijriLabel:"ہجری تاریخ",
    quranModePickLabel:"دیکھنے کا طریقہ:", readQuranSurahInJuzNote:"اس سورت پر مشتمل پارے کی PDF کھلے گی",
    dashboardTitle:"آپ کی پیش رفت", dashDaysActive:"فعال دن", dashBookmarks:"محفوظ آیات", dashKhatamProgress:"ختم کی پیش رفت",
    dashAiAttempts:"AI پریکٹس کوششیں", dashAiAvg:"AI پریکٹس اوسط", dashWeakSpots:"کمزور نکات",
    backupTitle:"بیک اپ", backupSub:"آپ کی پیش رفت صرف اسی براؤزر میں محفوظ ہے۔ ایک کاپی رکھنے کے لیے ایکسپورٹ کریں، یا پرانا بیک اپ درآمد کر کے سب کچھ واپس لائیں۔",
    exportBtn:"میرا ڈیٹا ایکسپورٹ کریں", importBtn:"بیک اپ درآمد کریں", importSuccess:"بیک اپ کامیابی سے بحال ہو گیا۔", importError:"یہ فائل نہیں پڑھی جا سکی — درست بیک اپ JSON فائل منتخب کریں۔",
    ayahOfDayTitle:"آج کی آیت", aodOpen:"ریڈر میں کھولیں", aodShare:"شیئر کریں", aodCopied:"کاپی ہو گیا!",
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
    navAdhkar:"الكلمات والأدعية", adhkarTitle:"الكلمات الست، الأدعية والتسبيح", adhkarSub:"الكلمات الست، الأدعية المأثورة اليومية، وعداد تسبيح رقمي.",
    tabKalimas:"الكلمات الست", tabDuas:"الأدعية", tabTasbeeh:"عداد التسبيح", tasbeehTarget:"الهدف:", tasbeehReset:"إعادة تعيين",
    tasbeehCustomPh:"اكتب ذكرك الخاص...", tasbeehHistory:"السجل", tasbeehNoHistory:"لا يوجد سجل بعد — ستظهر أعدادك المكتملة هنا بعد الضغط على إعادة التعيين.",
    adhkarShortcutSub:"الكلمات الست، الأدعية اليومية، وعداد التسبيح",
    quranTitle:"اقرأ واستمع إلى القرآن", quranSub:"كل سورة، بصوت تلاوة حقيقي (الشيخ مشاري العفاسي) لكل آية — طبّق المخارج والأحكام التي تعلّمتها للتو على التلاوة الفعلية.",
    quranSearchPh:"ابحث عن سورة بالاسم أو الرقم...", backToSurahs:"كل السور",
    quranLoading:"جارٍ التحميل من مكتبة القرآن…", quranError:"تعذّر الوصول إلى مكتبة القرآن الآن. يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.",
    playSurah:"استمع للسورة", pauseSurah:"إيقاف", versesLabel:"آيات",
    quranModeSurah:"حسب السورة", quranModeJuz:"حسب الجزء", backToJuzs:"كل الأجزاء",
    juzLabel:"الجزء", juzAudioFallbackNote:"صوت الآية بالآية لهذا القارئ غير متوفر في عرض الأجزاء، لذلك يُستخدم هنا صوت مشاري العفاسي بدلاً منه. للاستماع لهذا القارئ انتقل إلى عرض السور.",
    twToggle:"ألوان التجويد", fontSmaller:"خط أصغر", fontLarger:"خط أكبر", speedLabel:"السرعة",
    repeatLabel:"تكرار الآية", downloadOffline:"تنزيل للعمل بلا إنترنت", downloading:"جارٍ التنزيل", downloaded:"تم الحفظ للعمل بلا إنترنت",
    twLegend:{ madd:"المد", ghunnah:"الغنة / الإدغام", ikhfa:"الإخفاء", iqlab:"الإقلاب", qalqalah:"القلقلة", silent:"ساكن / همزة الوصل" },
    bookmarkAdd:"احفظ هذه الآية", bookmarkRemove:"إزالة الحفظ", myBookmarks:"آياتي المحفوظة", noBookmarks:"لا توجد آيات محفوظة بعد. اضغط ⭐ على أي آية لحفظها هنا.",
    searchQuranBtn:"ابحث داخل نص القرآن", searchQuranPh:"ابحث عن كلمة أو عبارة بالعربية أو الترجمة...",
    searchQuranResults:"نتيجة", searchQuranNone:"لم يتم العثور على نتائج.", searchQuranSearching:"جارٍ البحث في القرآن…",
    aiPracticeTitle:"تدريب النطق بالذكاء الاصطناعي", aiPracticeSub:"اختر حرفًا، استمع للنموذج، ثم سجّل صوتك — سنتحقق من مدى تطابق نطقك.",
    aiPickLabel:"التدريب", aiRandomBtn:"🎲 حرف عشوائي", aiListenBtn:"🔊 استمع", aiRecordBtn:"🎙️ سجّل صوتي", aiListeningBtn:"🎙️ يستمع…",
    aiNoSpeechSupport:"متصفحك لا يدعم التعرف على الصوت — جرّب Chrome أو Edge على سطح المكتب أو أندرويد.",
    aiYouSaid:"قلت", aiScoreExcellent:"ممتاز! 🎉", aiScoreGood:"جيد — قريب، واصل التدريب.", aiScoreTryAgain:"ليس تمامًا — حاول مرة أخرى، استمع للنموذج جيدًا أولاً.",
    aiAttempts:"المحاولات", aiBestScore:"أفضل نتيجة", aiDisclaimer:"هذا يتحقق من التعرف على الكلمة، وليس جودة النطق الكاملة — أداة تدريب مساعدة وليست حَكَمًا في التجويد.",
    weakSpotsTitle:"نقاط ضعفك — تدرّب عليها", weakSpotsEmpty:"لا توجد نقاط ضعف مسجّلة بعد — أجرِ الاختبار أو جرّب تدريب النطق عدة مرات وسنكتشف الأنماط هنا.", weakSpotsMissed:"أخطأت",
    khatamPlannerBtn:"مخطط الختمة", khatamPlannerTitle:"مخطط الختمة", khatamSub:"وزّع القرآن كاملاً بالتساوي على عدد الأيام الذي تختاره — خطة 30 يومًا تعطي الجدول الرمضاني التقليدي (جزء واحد يوميًا).",
    khatamDays:"أيام", khatamCustom:"مخصص...", khatamCustomPh:"مثلاً 12", khatamCreate:"إنشاء الخطة", khatamCompleted:"أيام مكتملة", khatamReset:"إعادة تعيين الخطة", khatamRead:"اقرأ",
    compareTitle:"سجّل وقارن", compareReference:"النموذج", compareYou:"أنت", compareRefUnavailable:"شكل الموجة المرجعي غير متاح لهذا القارئ — يمكنك التسجيل والمقارنة سماعيًا.",
    compareMicDenied:"تم رفض الوصول إلى الميكروفون.", compareRecorded:"تم التسجيل — قارن الموجتين أعلاه.",
    compareSlower:"قرأت أبطأ من النموذج", compareFaster:"قرأت أسرع من النموذج", compareGoodPace:"إيقاع جيد — قريب من النموذج!",
    gregorianLabel:"التاريخ الميلادي", hijriLabel:"التاريخ الهجري",
    quranModePickLabel:"تصفّح حسب:", readQuranSurahInJuzNote:"يفتح ملف PDF للجزء الذي يحتوي هذه السورة",
    dashboardTitle:"تقدّمك", dashDaysActive:"أيام النشاط", dashBookmarks:"الآيات المحفوظة", dashKhatamProgress:"تقدّم الختمة",
    dashAiAttempts:"محاولات تدريب النطق", dashAiAvg:"متوسط تدريب النطق", dashWeakSpots:"نقاط الضعف المسجّلة",
    backupTitle:"نسخة احتياطية", backupSub:"تقدّمك محفوظ في هذا المتصفح فقط. صدّره للاحتفاظ بنسخة، أو استورد نسخة سابقة لاستعادة كل شيء.",
    exportBtn:"تصدير بياناتي", importBtn:"استيراد نسخة احتياطية", importSuccess:"تمت استعادة النسخة الاحتياطية بنجاح.", importError:"تعذّرت قراءة الملف — اختر ملف JSON صالحًا للنسخة الاحتياطية.",
    ayahOfDayTitle:"آية اليوم", aodOpen:"افتح في القارئ", aodShare:"مشاركة", aodCopied:"تم النسخ!",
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

/* ---------- Advanced AI Pronunciation Practice ----------
   Picks a letter (or its example word), lets the learner listen to a
   reference, then records their voice with the Web Speech API and scores
   how closely the recognised transcript matches the target — using a
   normalized (tashkeel/alef-variant-stripped) Levenshtein similarity. This
   checks WORD RECOGNITION, not full articulation quality, so the UI is
   upfront about that rather than overclaiming "tajweed accuracy". */
function normalizeArabic(str){
  if(!str) return '';
  return str
    .replace(/[\u064B-\u0652\u0670\u0653-\u065F]/g, '') // strip tashkeel/diacritics
    .replace(/[إأآا]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\u0621-\u064A ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
function levenshtein(a, b){
  const m = a.length, n = b.length;
  if(m===0) return n;
  if(n===0) return m;
  const dp = Array.from({length:m+1}, (_,i)=> [i, ...Array(n).fill(0)]);
  for(let j=0;j<=n;j++) dp[0][j] = j;
  for(let i=1;i<=m;i++){
    for(let j=1;j<=n;j++){
      dp[i][j] = a[i-1]===b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
    }
  }
  return dp[m][n];
}
function similarityScore(target, heard){
  const a = normalizeArabic(target), b = normalizeArabic(heard);
  if(!a || !b) return 0;
  const dist = levenshtein(a, b);
  return Math.max(0, Math.round((1 - dist / Math.max(a.length, b.length)) * 100));
}

function getAiStats(){
  try{ return JSON.parse(localStorage.getItem('tajweed_ai_stats') || '{}'); }catch(e){ return {}; }
}
function saveAiStats(stats){
  try{ localStorage.setItem('tajweed_ai_stats', JSON.stringify(stats)); }catch(e){ /* ignore */ }
}

let aiCurrentLetterIdx = 0;
let aiCurrentMode = 'letter'; // 'letter' | 'word'

function renderAiPracticeCard(){
  const card = document.getElementById('aiPracticeCard');
  if(!card) return;
  const letter = LETTERS[aiCurrentLetterIdx];
  const stats = getAiStats()[letter.ar + ':' + aiCurrentMode] || {attempts:0, best:0};
  const target = aiCurrentMode === 'letter' ? letter.ar : letter.ex;

  card.innerHTML = `
    <h3 style="color:var(--gold-soft); font-size:1.2rem; margin-bottom:4px;">${t('aiPracticeTitle')}</h3>
    <p class="ai-practice-sub">${t('aiPracticeSub')}</p>
    <div class="ai-practice-row">
      <select class="ai-select" id="aiLetterSelect">
        ${LETTERS.map((l,i)=>`<option value="${i}" ${i===aiCurrentLetterIdx?'selected':''}>${l.ar} — ${l.tl}</option>`).join('')}
      </select>
      <select class="ai-select" id="aiModeSelect" style="max-width:140px;">
        <option value="letter" ${aiCurrentMode==='letter'?'selected':''}>${letter.ar}</option>
        <option value="word" ${aiCurrentMode==='word'?'selected':''}>${letter.ex}</option>
      </select>
      <button class="ai-action-btn" id="aiRandomBtn">${t('aiRandomBtn')}</button>
    </div>
    <div class="ai-target-display">
      <div class="ai-target-letter">${target}</div>
      ${aiCurrentMode==='word' ? `<div class="ai-target-tl">${letter.tl}</div>` : `<div class="ai-target-word">${letter.ex}</div><div class="ai-target-tl">${letter.tl}</div>`}
    </div>
    <div class="ai-action-row">
      <button class="ai-action-btn" id="aiListenBtn">${t('aiListenBtn')}</button>
      <button class="ai-action-btn" id="aiRecordBtn">${t('aiRecordBtn')}</button>
    </div>
    <div class="ai-result-box" id="aiResultBox"></div>
    <div class="ai-stats-row">
      <div>${t('aiAttempts')}<b id="aiAttemptsStat">${stats.attempts}</b></div>
      <div>${t('aiBestScore')}<b id="aiBestStat">${stats.best}%</b></div>
    </div>
    <div class="ai-disclaimer">${t('aiDisclaimer')}</div>
  `;

  document.getElementById('aiLetterSelect').addEventListener('change', (e)=>{
    aiCurrentLetterIdx = Number(e.target.value);
    renderAiPracticeCard();
  });
  document.getElementById('aiModeSelect').addEventListener('change', (e)=>{
    aiCurrentMode = e.target.value;
    renderAiPracticeCard();
  });
  document.getElementById('aiRandomBtn').addEventListener('click', ()=>{
    aiCurrentLetterIdx = Math.floor(Math.random() * LETTERS.length);
    renderAiPracticeCard();
  });
  document.getElementById('aiListenBtn').addEventListener('click', ()=>{
    new Audio(letter.snd).play().catch(()=>{});
  });
  document.getElementById('aiRecordBtn').addEventListener('click', ()=> startAiRecording(letter, target));
}

function startAiRecording(letter, target){
  const resultBox = document.getElementById('aiResultBox');
  const recordBtn = document.getElementById('aiRecordBtn');
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SpeechRecognition){
    resultBox.innerHTML = `<div class="ai-result-feedback score-low">${t('aiNoSpeechSupport')}</div>`;
    return;
  }
  const rec = new SpeechRecognition();
  rec.lang = 'ar-SA';
  recordBtn.textContent = t('aiListeningBtn');
  recordBtn.classList.add('recording');
  rec.start();

  rec.onresult = (e)=>{
    recordBtn.textContent = t('aiRecordBtn');
    recordBtn.classList.remove('recording');
    const heard = e.results[0][0].transcript;
    const score = similarityScore(target, heard);

    const key = letter.ar + ':' + aiCurrentMode;
    const stats = getAiStats();
    const cur = stats[key] || {attempts:0, best:0};
    cur.attempts += 1;
    cur.best = Math.max(cur.best, score);
    stats[key] = cur;
    saveAiStats(stats);
    document.getElementById('aiAttemptsStat').textContent = cur.attempts;
    document.getElementById('aiBestStat').textContent = cur.best + '%';
    renderWeakSpotsPanel();

    const feedbackClass = score >= 75 ? 'score-good' : score >= 45 ? 'score-mid' : 'score-low';
    const feedbackText = score >= 75 ? t('aiScoreExcellent') : score >= 45 ? t('aiScoreGood') : t('aiScoreTryAgain');
    resultBox.innerHTML = `
      <div class="ai-result-transcript">${t('aiYouSaid')}: ${heard}</div>
      <div class="ai-result-feedback ${feedbackClass}">${feedbackText} (${score}%)</div>`;
  };
  rec.onerror = ()=>{
    recordBtn.textContent = t('aiRecordBtn');
    recordBtn.classList.remove('recording');
    resultBox.innerHTML = `<div class="ai-result-feedback score-low">${t('aiNoSpeechSupport')}</div>`;
  };
}

function initAiPracticeCard(){
  aiCurrentLetterIdx = 0;
  aiCurrentMode = 'letter';
  renderAiPracticeCard();
  renderWeakSpotsPanel();
}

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
  {rule:"iqlab", q:{en:"Noon Sakinah followed by ب follows which rule?", ur:"نون ساکن کے بعد ب آئے تو کون سا قاعدہ لاگو ہوتا ہے؟", ar:"إذا جاء بعد النون الساكنة حرف الباء، فما الحكم؟"},
   options:{en:["Izhar","Idgham","Iqlab","Ikhfa"], ur:["اظہار","ادغام","اقلاب","اخفاء"], ar:["الإظهار","الإدغام","الإقلاب","الإخفاء"]}, correct:2},
  {rule:"izhar", q:{en:"Which letters cause Izhar (clear noon) when following Noon Sakinah?", ur:"نون ساکن کے بعد کون سے حروف اظہار کا سبب بنتے ہیں؟", ar:"ما الحروف التي توجب الإظهار بعد النون الساكنة؟"},
   options:{en:["The six throat letters","ي ر م ل و ن","Only ب","All letters"], ur:["چھ حلقی حروف","ي ر م ل و ن","صرف ب","تمام حروف"], ar:["حروف الحلق الستة","ي ر م ل و ن","الباء فقط","جميع الحروف"]}, correct:0},
  {rule:"meem-makhraj", q:{en:"Where is the letter م (Meem) articulated?", ur:"حرف م کہاں سے ادا ہوتا ہے؟", ar:"من أين يخرج حرف الميم؟"},
   options:{en:["Throat","Lips","Tongue tip","Nose only"], ur:["حلق","ہونٹ","زبان کی نوک","صرف ناک"], ar:["الحلق","الشفتان","طرف اللسان","الأنف فقط"]}, correct:1},
  {rule:"madd", q:{en:"How many counts is Madd Lazim always held for?", ur:"مدِ لازم ہمیشہ کتنی حرکتوں تک کھینچا جاتا ہے؟", ar:"كم حركة يُمدّ المدّ اللازم دائمًا؟"},
   options:{en:["2","4","5","6"], ur:["٢","٤","٥","٦"], ar:["٢","٤","٥","٦"]}, correct:3},
  {rule:"qalqalah", q:{en:"Which five letters produce Qalqalah?", ur:"کون سے پانچ حروف قلقلہ پیدا کرتے ہیں؟", ar:"ما الحروف الخمسة التي تُحدث القلقلة؟"},
   options:{en:["ق ط ب ج د","ا و ي","ي ر م ل و ن","ء ه ع ح غ خ"], ur:["ق ط ب ج د","ا و ي","ي ر م ل و ن","ء ه ع ح غ خ"], ar:["ق ط ب ج د","ا و ي","ي ر م ل و ن","ء ه ع ح غ خ"]}, correct:0},
  {rule:"idgham-shafawi", q:{en:"A silent Meem before another Meem follows which rule?", ur:"ساکن میم کے بعد دوسرا میم آئے تو کون سا قاعدہ لاگو ہوتا ہے؟", ar:"الميم الساكنة قبل ميم أخرى، ما حكمها؟"},
   options:{en:["Ikhfa Shafawi","Idgham Shafawi","Izhar Shafawi","Iqlab"], ur:["اخفائے شفوی","ادغامِ شفوی","اظہارِ شفوی","اقلاب"], ar:["الإخفاء الشفوي","الإدغام الشفوي","الإظهار الشفوي","الإقلاب"]}, correct:1},
  {rule:"ghunnah", q:{en:"Ghunnah is required, at minimum, whenever which letters carry a shaddah?", ur:"غنہ کم از کم کن حروف پر شدّ ہونے کی صورت میں لازم ہے؟", ar:"متى تجب الغنة على الأقل من الحروف؟"},
   options:{en:["ن and م","ل and ر","ب and ف","ط and د"], ur:["ن اور م","ل اور ر","ب اور ف","ط اور د"], ar:["النون والميم","اللام والراء","الباء والفاء","الطاء والدال"]}, correct:0}
];

/* ---------- Weak-spot tracker ----------
   Remembers, across sessions, which tajweed rules (from quiz mistakes) and
   which letters (from low AI Practice scores) the learner struggles with
   most — so we can surface a personalized "practice these" list and let
   the quiz ask about weak rules more often. */
function getWeakSpots(){
  try{ return JSON.parse(localStorage.getItem('tajweed_weak_spots') || '{}'); }catch(e){ return {}; }
}
function saveWeakSpots(ws){
  try{ localStorage.setItem('tajweed_weak_spots', JSON.stringify(ws)); }catch(e){ /* ignore */ }
}
function recordQuizAnswer(rule, wasCorrect){
  const ws = getWeakSpots();
  const cur = ws[rule] || {wrong:0, total:0};
  cur.total += 1;
  if(!wasCorrect) cur.wrong += 1;
  ws[rule] = cur;
  saveWeakSpots(ws);
}
/* Returns rule keys sorted worst-first (highest wrong-ratio, needs >=1 attempt) */
function getWeakestRules(limit){
  const ws = getWeakSpots();
  return Object.keys(ws)
    .filter(k=> ws[k].total > 0)
    .map(k=> ({rule:k, ratio: ws[k].wrong / ws[k].total, ...ws[k]}))
    .sort((a,b)=> b.ratio - a.ratio || b.wrong - a.wrong)
    .slice(0, limit || 5);
}
/* Returns letters (from LETTERS) whose best AI Practice score is still weak */
function getWeakestLetters(limit){
  const stats = getAiStats();
  const items = Object.keys(stats)
    .map(k=>{
      const [ar, mode] = k.split(':');
      return { ar, mode, ...stats[k] };
    })
    .filter(it=> it.attempts > 0 && it.best < 70)
    .sort((a,b)=> a.best - b.best)
    .slice(0, limit || 5);
  return items.map(it=> ({ ...it, letter: LETTERS.find(l=>l.ar===it.ar) })).filter(it=>it.letter);
}

const QUIZ_RULE_LABELS = {
  iqlab:{en:"Iqlab", ur:"اقلاب", ar:"الإقلاب"},
  izhar:{en:"Izhar", ur:"اظہار", ar:"الإظهار"},
  "meem-makhraj":{en:"Meem's Makhraj", ur:"میم کا مخرج", ar:"مخرج الميم"},
  madd:{en:"Madd", ur:"مد", ar:"المدّ"},
  qalqalah:{en:"Qalqalah", ur:"قلقلہ", ar:"القلقلة"},
  "idgham-shafawi":{en:"Idgham Shafawi", ur:"ادغامِ شفوی", ar:"الإدغام الشفوي"},
  ghunnah:{en:"Ghunnah", ur:"غنہ", ar:"الغنة"}
};

/* ---------- Six Kalimas ---------- */
const KALIMAS = [
  { n:1, name:{en:"Kalima Tayyibah", ur:"کلمہ طیبہ", ar:"الكلمة الطيبة"},
    ar:"لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَّسُوْلُ اللّٰهِ",
    tl:"Lā ilāha illallāhu Muhammadur Rasūlullāh",
    translation:{
      en:"There is none worthy of worship except Allah; Muhammad is the Messenger of Allah.",
      ur:"اللہ کے سوا کوئی معبود نہیں، محمد (ﷺ) اللہ کے رسول ہیں۔",
      ar:"لا معبود بحق إلا الله، ومحمد رسول الله." } },
  { n:2, name:{en:"Kalima Shahadat", ur:"کلمہ شہادت", ar:"كلمة الشهادة"},
    ar:"أَشْهَدُ أَنْ لَّا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ",
    tl:"Ash-hadu al-lā ilāha illallāhu wahdahū lā sharīka lahū wa ash-hadu anna Muhammadan 'abduhū wa rasūluhū",
    translation:{
      en:"I bear witness that there is none worthy of worship except Allah, alone, without partner, and I bear witness that Muhammad is His servant and Messenger.",
      ur:"میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ محمد (ﷺ) اس کے بندے اور رسول ہیں۔",
      ar:"أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمدًا عبده ورسوله." } },
  { n:3, name:{en:"Kalima Tamjeed", ur:"کلمہ تمجید", ar:"كلمة التمجيد"},
    ar:"سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيْمِ",
    tl:"Subhānallāhi wal-hamdu lillāhi wa lā ilāha illallāhu wallāhu akbar, wa lā hawla wa lā quwwata illā billāhil 'Aliyyil 'Azīm",
    translation:{
      en:"Glory be to Allah, and all praise is for Allah, and there is none worthy of worship except Allah, and Allah is the Greatest, and there is no power nor strength except with Allah, the Most High, the Most Great.",
      ur:"اللہ پاک ہے، اور تمام تعریفیں اللہ کے لیے ہیں، اور اللہ کے سوا کوئی معبود نہیں، اور اللہ سب سے بڑا ہے، اور نیکی کی طاقت اور گناہ سے بچنے کی قوت نہیں مگر اللہ کی مدد سے، جو بلند و بالا اور عظمت والا ہے۔",
      ar:"سبحان الله والحمد لله ولا إله إلا الله والله أكبر، ولا حول ولا قوة إلا بالله العلي العظيم." } },
  { n:4, name:{en:"Kalima Tauheed", ur:"کلمہ توحید", ar:"كلمة التوحيد"},
    ar:"لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيٖ وَيُمِيْتُ وَهُوَ حَيٌّ لَّا يَمُوْتُ أَبَدًا أَبَدًا ذُوالْجَلَالِ وَالْإِكْرَامِ بِيَدِهِ الْخَيْرُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ",
    tl:"Lā ilāha illallāhu wahdahū lā sharīka lah, lahul mulku wa lahul hamdu yuhyī wa yumītu wa huwa hayyul lā yamūtu abadan abadā, dhul jalāli wal ikrām, biyadihil khayru wa huwa 'alā kulli shay'in qadīr",
    translation:{
      en:"There is none worthy of worship except Allah, alone, without partner. His is the dominion and His is all praise. He gives life and causes death, and He is Living and never dies, forever and ever. Full of Majesty and Honour. In His hand is all good, and He has power over all things.",
      ur:"اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، بادشاہی اسی کی ہے اور تعریف اسی کی ہے، وہ زندگی دیتا ہے اور موت دیتا ہے، اور وہ زندہ ہے، کبھی نہیں مرے گا، وہ بزرگی اور عزت والا ہے، بھلائی اسی کے ہاتھ میں ہے، اور وہ ہر چیز پر قادر ہے۔",
      ar:"لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، يحيي ويميت وهو حي لا يموت أبدًا أبدًا، ذو الجلال والإكرام، بيده الخير وهو على كل شيء قدير." } },
  { n:5, name:{en:"Kalima Astighfar", ur:"کلمہ استغفار", ar:"كلمة الاستغفار"},
    ar:"أَسْتَغْفِرُ اللّٰهَ رَبِّيْ مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهُ عَمَدًا أَوْ خَطَأً سِرًّا أَوْ عَلَانِيَةً وَأَتُوْبُ إِلَيْهِ مِنَ الذَّنْبِ الَّذِيْ أَعْلَمُ وَمِنَ الذَّنْبِ الَّذِيْ لَا أَعْلَمُ إِنَّكَ أَنْتَ عَلَّامُ الْغُيُوْبِ وَسَتَّارُ الْعُيُوْبِ وَغَفَّارُ الذُّنُوْبِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيْمِ",
    tl:"Astaghfirullāha Rabbī min kulli dhanbin adhnabtuhū 'amadan aw khata'an sirran aw 'alāniyatan wa atūbu ilayhi minadh dhanbil ladhī a'lamu wa minadh dhanbil ladhī lā a'lam, innaka anta 'Allāmul ghuyūbi wa Sattārul 'uyūbi wa Ghaffārudh dhunūbi wa lā hawla wa lā quwwata illā billāhil 'Aliyyil 'Azīm",
    translation:{
      en:"I seek forgiveness from Allah, my Lord, for every sin I committed, intentionally or unintentionally, secretly or openly, and I turn to Him in repentance from the sin I know and the sin I do not know. Indeed You are the Knower of the unseen, the Concealer of faults, and the Forgiver of sins, and there is no power nor strength except with Allah, the Most High, the Most Great.",
      ur:"میں اپنے رب اللہ سے ہر اس گناہ کی معافی مانگتا ہوں جو مجھ سے جان بوجھ کر یا انجانے میں، پوشیدہ یا ظاہر ہوا، اور میں اس گناہ سے بھی توبہ کرتا ہوں جسے میں جانتا ہوں اور جسے نہیں جانتا۔ بیشک تو غیبوں کا جاننے والا، عیبوں کا چھپانے والا اور گناہوں کا بخشنے والا ہے، اور نیکی کی طاقت اور گناہ سے بچنے کی قوت نہیں مگر اللہ کی مدد سے، جو بلند و بالا اور عظمت والا ہے۔",
      ar:"أستغفر الله ربي من كل ذنب أذنبته عمدًا أو خطأً سرًّا أو علانية، وأتوب إليه من الذنب الذي أعلم ومن الذنب الذي لا أعلم، إنك أنت علام الغيوب وستار العيوب وغفار الذنوب، ولا حول ولا قوة إلا بالله العلي العظيم." } },
  { n:6, name:{en:"Kalima Radd-e-Kufr", ur:"کلمہ رد کفر", ar:"كلمة رد الكفر"},
    ar:"اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَأَنَا أَعْلَمُ بِهٖ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهٖ، تُبْتُ عَنْهُ وَتَبَرَّأْتُ مِنَ الْكُفْرِ وَالشِّرْكِ وَالْكِذْبِ وَالْغِيْبَةِ وَالْبِدْعَةِ وَالنَّمِيْمَةِ وَالْفَوَاحِشِ وَالْبُهْتَانِ وَالْمَعَاصِيْ كُلِّهَا، وَأَسْلَمْتُ وَأَقُوْلُ لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَّسُوْلُ اللّٰهِ",
    tl:"Allāhumma innī a'ūdhu bika min an ushrika bika shay'an wa ana a'lamu bihī, wa astaghfiruka limā lā a'lamu bihī, tubtu 'anhu wa tabarra'tu minal kufri wash shirki wal kidhbi wal ghībati wal bid'ati wan namīmati wal fawāhishi wal buhtāni wal ma'āsī kullihā, wa aslamtu wa aqūlu lā ilāha illallāhu Muhammadur Rasūlullāh",
    translation:{
      en:"O Allah, I seek refuge in You from knowingly associating anything with You, and I seek Your forgiveness for what I do not know. I repent from it and disown disbelief, polytheism, lying, backbiting, innovation, tale-carrying, indecency, slander, and all sins. I submit, and I declare there is none worthy of worship except Allah; Muhammad is the Messenger of Allah.",
      ur:"اے اللہ! میں تیری پناہ مانگتا ہوں اس بات سے کہ میں جانتے بوجھتے تیرے ساتھ کسی کو شریک ٹھہراؤں، اور جو میں نہیں جانتا اس کی بھی معافی مانگتا ہوں، میں نے اس سے توبہ کی اور کفر، شرک، جھوٹ، غیبت، بدعت، چغلی، بے حیائی، بہتان اور تمام گناہوں سے بیزاری اختیار کی، میں اسلام لایا اور کہتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، محمد (ﷺ) اللہ کے رسول ہیں۔",
      ar:"اللهم إني أعوذ بك من أن أشرك بك شيئًا وأنا أعلم به، وأستغفرك لما لا أعلم به، تبت عنه وتبرأت من الكفر والشرك والكذب والغيبة والبدعة والنميمة والفواحش والبهتان والمعاصي كلها، وأسلمت وأقول لا إله إلا الله محمد رسول الله." } }
];

/* ---------- Masnoon (Sunnah) Duas — everyday occasions ---------- */
const DUAS = [
  { occasion:{en:"Before eating", ur:"کھانے سے پہلے", ar:"قبل الأكل"},
    ar:"بِسْمِ اللّٰهِ", tl:"Bismillāh",
    translation:{en:"In the name of Allah.", ur:"اللہ کے نام سے۔", ar:"باسم الله." } },
  { occasion:{en:"After eating", ur:"کھانے کے بعد", ar:"بعد الأكل"},
    ar:"اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنِيْ هٰذَا وَرَزَقَنِيْهِ مِنْ غَيْرِ حَوْلٍ مِّنِّيْ وَلَا قُوَّةٍ",
    tl:"Alhamdu lillāhil ladhī at'amanī hādhā wa razaqanīhi min ghayri hawlin minnī wa lā quwwah",
    translation:{en:"All praise is for Allah who fed me this and provided it for me without any power or ability on my part.",
      ur:"تمام تعریفیں اللہ کے لیے ہیں جس نے مجھے یہ کھلایا اور میری کسی طاقت اور قوت کے بغیر مجھے یہ عطا کیا۔",
      ar:"الحمد لله الذي أطعمني هذا ورزقنيه من غير حول مني ولا قوة." } },
  { occasion:{en:"Before sleeping", ur:"سونے سے پہلے", ar:"قبل النوم"},
    ar:"بِاسْمِكَ اللّٰهُمَّ أَمُوْتُ وَأَحْيَا", tl:"Bismika Allāhumma amūtu wa ahyā",
    translation:{en:"In Your name, O Allah, I die and I live.", ur:"اے اللہ! تیرے نام سے میں مرتا اور جیتا ہوں۔", ar:"باسمك اللهم أموت وأحيا." } },
  { occasion:{en:"Upon waking up", ur:"نیند سے جاگ کر", ar:"عند الاستيقاظ"},
    ar:"اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ",
    tl:"Alhamdu lillāhil ladhī ahyānā ba'da mā amātanā wa ilayhin nushūr",
    translation:{en:"All praise is for Allah who gave us life after having given us death, and to Him is the return.",
      ur:"تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں موت کے بعد زندگی دی، اور اسی کی طرف لوٹ کر جانا ہے۔",
      ar:"الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور." } },
  { occasion:{en:"Entering the home", ur:"گھر میں داخل ہوتے وقت", ar:"عند دخول المنزل"},
    ar:"اللّٰهُمَّ إِنِّيْ أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ، بِسْمِ اللّٰهِ وَلَجْنَا وَبِسْمِ اللّٰهِ خَرَجْنَا وَعَلَى اللّٰهِ رَبِّنَا تَوَكَّلْنَا",
    tl:"Allāhumma innī as'aluka khayral mawliji wa khayral makhraji, bismillāhi walajnā wa bismillāhi kharajnā wa 'alallāhi Rabbinā tawakkalnā",
    translation:{en:"O Allah, I ask You for the best entrance and the best exit; in the name of Allah we enter and in the name of Allah we leave, and upon Allah, our Lord, we place our trust.",
      ur:"اے اللہ! میں تجھ سے بہترین داخلے اور بہترین نکلنے کا سوال کرتا ہوں، اللہ کے نام سے ہم داخل ہوئے اور اللہ کے نام سے نکلے، اور اپنے رب اللہ ہی پر بھروسہ کیا۔",
      ar:"اللهم إني أسألك خير المولج وخير المخرج، بسم الله ولجنا وبسم الله خرجنا وعلى الله ربنا توكلنا." } },
  { occasion:{en:"Leaving the home", ur:"گھر سے نکلتے وقت", ar:"عند الخروج من المنزل"},
    ar:"بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ",
    tl:"Bismillāhi tawakkaltu 'alallāhi wa lā hawla wa lā quwwata illā billāh",
    translation:{en:"In the name of Allah, I place my trust in Allah, and there is no power nor strength except with Allah.",
      ur:"اللہ کے نام سے، میں نے اللہ پر بھروسہ کیا، اور نیکی کی طاقت اور گناہ سے بچنے کی قوت نہیں مگر اللہ کی مدد سے۔",
      ar:"بسم الله توكلت على الله ولا حول ولا قوة إلا بالله." } },
  { occasion:{en:"Entering the masjid", ur:"مسجد میں داخل ہوتے وقت", ar:"عند دخول المسجد"},
    ar:"اللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ", tl:"Allāhummaftah lī abwāba rahmatik",
    translation:{en:"O Allah, open the doors of Your mercy for me.", ur:"اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔", ar:"اللهم افتح لي أبواب رحمتك." } },
  { occasion:{en:"Leaving the masjid", ur:"مسجد سے نکلتے وقت", ar:"عند الخروج من المسجد"},
    ar:"اللّٰهُمَّ إِنِّيْ أَسْأَلُكَ مِنْ فَضْلِكَ", tl:"Allāhumma innī as'aluka min fadlik",
    translation:{en:"O Allah, I ask You from Your bounty.", ur:"اے اللہ! میں تجھ سے تیرے فضل کا سوال کرتا ہوں۔", ar:"اللهم إني أسألك من فضلك." } },
  { occasion:{en:"Before wudu", ur:"وضو سے پہلے", ar:"قبل الوضوء"},
    ar:"بِسْمِ اللّٰهِ", tl:"Bismillāh",
    translation:{en:"In the name of Allah.", ur:"اللہ کے نام سے۔", ar:"باسم الله." } },
  { occasion:{en:"After wudu", ur:"وضو کے بعد", ar:"بعد الوضوء"},
    ar:"أَشْهَدُ أَنْ لَّا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ، اللّٰهُمَّ اجْعَلْنِيْ مِنَ التَّوَّابِيْنَ وَاجْعَلْنِيْ مِنَ الْمُتَطَهِّرِيْنَ",
    tl:"Ash-hadu al-lā ilāha illallāhu wahdahū lā sharīka lahū wa ash-hadu anna Muhammadan 'abduhū wa rasūluhū, Allāhummaj'alnī minat tawwābīna waj'alnī minal mutatahhirīn",
    translation:{en:"I bear witness that there is none worthy of worship except Allah, alone, without partner, and that Muhammad is His servant and Messenger. O Allah, make me among those who repent often and among those who purify themselves.",
      ur:"میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اور محمد (ﷺ) اس کے بندے اور رسول ہیں، اے اللہ! مجھے بہت توبہ کرنے والوں اور خوب پاک رہنے والوں میں شامل فرما۔",
      ar:"أشهد أن لا إله إلا الله وحده لا شريك له وأشهد أن محمدًا عبده ورسوله، اللهم اجعلني من التوابين واجعلني من المتطهرين." } },
  { occasion:{en:"When travelling", ur:"سفر کے دوران", ar:"عند السفر"},
    ar:"سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهٗ مُقْرِنِيْنَ وَإِنَّا إِلٰى رَبِّنَا لَمُنْقَلِبُوْنَ",
    tl:"Subhānal ladhī sakhkhara lanā hādhā wa mā kunnā lahū muqrinīna wa innā ilā Rabbinā lamunqalibūn",
    translation:{en:"Glory be to Him who has subjected this to us, and we could not have done it ourselves. And indeed, to our Lord we will return.",
      ur:"پاک ہے وہ ذات جس نے اس سواری کو ہمارے قابو میں دیا، ورنہ ہم اسے قابو میں نہیں لا سکتے تھے، اور بیشک ہمیں اپنے رب کی طرف ہی لوٹ کر جانا ہے۔",
      ar:"سبحان الذي سخر لنا هذا وما كنا له مقرنين وإنا إلى ربنا لمنقلبون." } },
  { occasion:{en:"Entering the toilet", ur:"بیت الخلاء میں داخل ہوتے وقت", ar:"عند دخول الخلاء"},
    ar:"اللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ", tl:"Allāhumma innī a'ūdhu bika minal khubthi wal khabā'ith",
    translation:{en:"O Allah, I seek refuge in You from male and female devils.", ur:"اے اللہ! میں خبیث جنوں اور جنیوں (شریر شیاطین) سے تیری پناہ مانگتا ہوں۔", ar:"اللهم إني أعوذ بك من الخبث والخبائث." } },
  { occasion:{en:"Leaving the toilet", ur:"بیت الخلاء سے نکلتے وقت", ar:"عند الخروج من الخلاء"},
    ar:"غُفْرَانَكَ", tl:"Ghufrānak",
    translation:{en:"I seek Your forgiveness.", ur:"(اے اللہ) میں تیری بخشش چاہتا ہوں۔", ar:"غفرانك." } },
  { occasion:{en:"For parents", ur:"والدین کے لیے", ar:"للوالدين"},
    ar:"رَبِّ ارْحَمْهُمَا كَمَا رَبَّيٰنِيْ صَغِيْرًا", tl:"Rabbir hamhumā kamā rabbayānī saghīrā",
    translation:{en:"My Lord, have mercy upon them as they raised me when I was small.", ur:"اے میرے رب! ان دونوں پر رحم فرما جیسا کہ انہوں نے مجھے بچپن میں پالا۔", ar:"رب ارحمهما كما ربياني صغيرا." } },
  { occasion:{en:"In times of distress", ur:"پریشانی کے وقت", ar:"عند الكرب"},
    ar:"حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيْلُ", tl:"Hasbunallāhu wa ni'mal Wakīl",
    translation:{en:"Allah is sufficient for us, and He is the best Disposer of affairs.", ur:"ہمارے لیے اللہ کافی ہے اور وہ بہترین کارساز ہے۔", ar:"حسبنا الله ونعم الوكيل." } }
];

function renderWeakSpotsPanel(){
  const panel = document.getElementById('weakSpotsPanel');
  if(!panel) return;
  const weakRules = getWeakestRules(4);
  const weakLetters = getWeakestLetters(4);
  if(!weakRules.length && !weakLetters.length){
    panel.innerHTML = `<div class="weakspot-title">${t('weakSpotsTitle')}</div><div class="bookmarks-empty">${t('weakSpotsEmpty')}</div>`;
    return;
  }
  panel.innerHTML = `<div class="weakspot-title">${t('weakSpotsTitle')}</div>
    <div class="weakspot-chips">
      ${weakRules.map(r=>`<button class="weakspot-chip" data-goto-rule="${r.rule}">${(QUIZ_RULE_LABELS[r.rule]||{})[currentLang]||r.rule} · ${Math.round(r.ratio*100)}% ${t('weakSpotsMissed')}</button>`).join('')}
      ${weakLetters.map(l=>`<button class="weakspot-chip" data-goto-letter="${l.ar}">${l.letter.ar} ${l.letter.tl} · ${l.best}%</button>`).join('')}
    </div>`;
  panel.querySelectorAll('[data-goto-rule]').forEach(btn=>{
    btn.addEventListener('click', ()=> gotoPage('rules'));
  });
  panel.querySelectorAll('[data-goto-letter]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const idx = LETTERS.findIndex(l=>l.ar===btn.dataset.gotoLetter);
      if(idx>=0){ aiCurrentLetterIdx = idx; aiCurrentMode='letter'; renderAiPracticeCard();
        document.getElementById('aiPracticeCard').scrollIntoView({behavior:'smooth', block:'center'}); }
    });
  });
}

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
      if(playerEl && playerEl.closest('#ayahList, #juzAyahList')) audioTag.playbackRate = readerSpeed;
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
  renderDateWidget();
  renderAyahOfDay();
  renderDashboard();
  if(document.getElementById('page-adhkar').classList.contains('active')) renderAdhkarPage();
  document.getElementById('lessonDetailWrap').style.display = 'none';
  document.getElementById('lessonListWrap').style.display = '';
  renderBenefits();
  renderQuiz();
  renderReadQuran();
  renderQuranModeToggle();
  if(document.getElementById('aiPracticeCard')) renderAiPracticeCard();
  if(document.getElementById('weakSpotsPanel')) renderWeakSpotsPanel();
  if(surahListCache){ renderSurahGrid(document.getElementById('surahSearch').value); }
  if(quranBrowseMode==='juz' && document.getElementById('quranJuzGrid').innerHTML.trim()){ renderJuzGrid(); }
  if(currentOpenSurah && document.getElementById('page-quran').classList.contains('active')){ openSurah(currentOpenSurah); }
  if(currentOpenJuz && document.getElementById('page-quran').classList.contains('active')){ openJuz(currentOpenJuz); }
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


function updateProgressUI() {
  const lastSurah = localStorage.getItem('tajweed_lastSurah');
  const pb = document.getElementById('progressBox');
  if(lastSurah && pb) {
    pb.style.display = 'inline-block';
    document.getElementById('lastReadSurahName').textContent = lastSurah;
    document.getElementById('resumeBtn').onclick = () => {
      quranBrowseMode = 'surah';
      gotoPage('quran');
      const lastAyah = parseInt(localStorage.getItem('tajweed_lastAyah'));
      openSurah(parseInt(localStorage.getItem('tajweed_lastSurahNum')), lastAyah || null);
    };
  }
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

/* ---------- Surah → Juz mapping (for "Read Qur'an by Surah") ----------
   The Read Qur'an PDFs are only published Juz-by-Juz, not per-surah — so
   "by Surah" mode looks up which Juz a surah begins in and opens that PDF.
   Rather than hand-type a 114-row surah→juz table (easy to get subtly
   wrong), we fetch the Qur'an API's own Juz boundary list once and compute
   it, so it's always correct. */
let juzBoundariesCache = null;
async function getJuzBoundaries(){
  if(juzBoundariesCache) return juzBoundariesCache;
  const data = await fetchJSON(`${QURAN_API}/meta`);
  juzBoundariesCache = data.juzs.references; // [{surah, ayah}, ...] index 0 = Juz 1
  return juzBoundariesCache;
}
function findJuzForSurah(surahNumber, refs){
  let juz = 1;
  for(let i=0;i<refs.length;i++){
    const r = refs[i];
    if(r.surah < surahNumber || (r.surah === surahNumber && r.ayah <= 1)) juz = i+1;
    else break;
  }
  return juz;
}

let readQuranMode = 'juz'; // 'juz' | 'surah'

function renderReadQuran(){
  const modeWrap = document.getElementById('readQuranModeToggle');
  modeWrap.innerHTML = `
    <button class="layout-btn ${readQuranMode==='juz'?'active':''}" data-mode="juz">${t('quranModeJuz')}</button>
    <button class="layout-btn ${readQuranMode==='surah'?'active':''}" data-mode="surah">${t('quranModeSurah')}</button>
  `;
  modeWrap.querySelectorAll('.layout-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      readQuranMode = btn.dataset.mode;
      document.getElementById('juzPdfGridWrap').style.display = readQuranMode==='juz' ? '' : 'none';
      document.getElementById('surahPdfGridWrap').style.display = readQuranMode==='surah' ? '' : 'none';
      renderReadQuran();
      if(readQuranMode==='surah') renderReadQuranSurahGrid();
    });
  });

  const layoutWrap = document.getElementById('readQuranLayoutToggle');
  layoutWrap.innerHTML = `
    <button class="layout-btn ${readQuranLayout==='16'?'active':''}" data-layout="16">${t('readQuran16')}</button>
    <button class="layout-btn ${readQuranLayout==='15'?'active':''}" data-layout="15">${t('readQuran15')}</button>
  `;
  layoutWrap.querySelectorAll('.layout-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      readQuranLayout = btn.dataset.layout;
      renderReadQuran();
      if(readQuranMode==='surah') renderReadQuranSurahGrid();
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

async function renderReadQuranSurahGrid(filter){
  const grid = document.getElementById('surahPdfGrid');
  if(!surahListCache){
    grid.innerHTML = `<div class="quran-status">${t('quranLoading')}</div>`;
    try{ surahListCache = await fetchJSON(`${QURAN_API}/surah`); }
    catch(e){ grid.innerHTML = `<div class="quran-status error">${t('quranError')}</div>`; return; }
  }
  const q = (filter||'').trim().toLowerCase();
  const list = surahListCache.filter(s=> !q || s.englishName.toLowerCase().includes(q) || s.name.includes(q) || String(s.number)===q);
  grid.innerHTML = list.map(s=>`
    <button class="surah-card" data-n="${s.number}">
      <span class="surah-num">${s.number}</span>
      <span>
        <div class="surah-name-ar">${s.name}</div>
        <div class="surah-name-en">${s.englishName}</div>
      </span>
    </button>`).join('');
  grid.querySelectorAll('.surah-card').forEach(card=>{
    card.addEventListener('click', async ()=>{
      const num = Number(card.dataset.n);
      const surah = surahListCache.find(s=>s.number===num);
      try{
        const refs = await getJuzBoundaries();
        const juzNum = findJuzForSurah(num, refs);
        const j = JUZ_PDF.find(jj=>jj.n===juzNum);
        const url = readQuranLayout === '16' ? j.u16 : j.u15;
        openPdfModal(`${surah.englishName} — ${t('readQuranJuzLabel')} ${juzNum} (${t('readQuranSurahInJuzNote')})`, url);
      }catch(e){
        alert(t('quranError'));
      }
    });
  });
}


function updateProgressUI() {
  const lastSurah = localStorage.getItem('tajweed_lastSurah');
  const pb = document.getElementById('progressBox');
  if(lastSurah && pb) {
    pb.style.display = 'inline-block';
    document.getElementById('lastReadSurahName').textContent = lastSurah;
    document.getElementById('resumeBtn').onclick = () => {
      quranBrowseMode = 'surah';
      gotoPage('quran');
      const lastAyah = parseInt(localStorage.getItem('tajweed_lastAyah'));
      openSurah(parseInt(localStorage.getItem('tajweed_lastSurahNum')), lastAyah || null);
    };
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('pdfModalClose').addEventListener('click', closePdfModal);
  document.getElementById('pdfModal').addEventListener('click', (e)=>{
    if(e.target.id === 'pdfModal') closePdfModal();
  });
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closePdfModal();
  });
  const rqSearch = document.getElementById('readQuranSurahSearch');
  if(rqSearch) rqSearch.addEventListener('input', (e)=> renderReadQuranSurahGrid(e.target.value));
});

/* ---- Quiz ---- */
let quizOrder = [];
function buildAdaptiveQuizOrder(){
  const weakRules = new Set(getWeakestRules(10).filter(r=>r.ratio>0).map(r=>r.rule));
  const weak = [], rest = [];
  QUIZ.forEach((q,i)=> (weakRules.has(q.rule) ? weak : rest).push(i));
  // Weak-rule questions repeat once more (spaced-repetition-lite) and come first.
  return [...weak, ...weak, ...rest];
}

function renderQuiz(){
  quizOrder = buildAdaptiveQuizOrder();
  quizState = { index:0, answers:new Array(quizOrder.length).fill(null) };
  drawQuizQuestion();
}

function drawQuizQuestion(){
  const container = document.getElementById('quizContainer');
  if(quizState.index >= quizOrder.length){ drawQuizResult(); return; }
  const item = QUIZ[quizOrder[quizState.index]];
  const chosen = quizState.answers[quizState.index];

  container.innerHTML = `
    <div class="quiz-progress">${quizState.index+1} / ${quizOrder.length}</div>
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
        <button class="btn btn-primary" id="quizNextBtn" ${chosen===null?'disabled':''}>${quizState.index===quizOrder.length-1? t('quizFinish') : t('quizNext')}</button>
      </div>
    </div>`;

  container.querySelectorAll('.quiz-option').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      if(quizState.answers[quizState.index]!==null) return;
      const chosenIdx = Number(btn.dataset.i);
      quizState.answers[quizState.index] = chosenIdx;
      recordQuizAnswer(item.rule, chosenIdx === item.correct);
      renderWeakSpotsPanel();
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
  const score = quizState.answers.reduce((acc,a,i)=> acc + (a===QUIZ[quizOrder[i]].correct?1:0), 0);
  container.innerHTML = `
    <div class="quiz-result">
      <h2>${t('quizScoreText')}: ${score} ${t('quizOf')} ${quizOrder.length}</h2>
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

/* ---------- mp3quran.net reciter resolver ----------
   Arkani isn't on the alquran.cloud per-ayah CDN, so full-surah audio
   streams from mp3quran.net instead. mp3quran.net occasionally moves
   reciters between servers, which is exactly what broke this before (a
   server number baked into the code went stale). Instead of guessing a
   server number, we ask mp3quran.net's own public API which server
   currently hosts a given reciter, and cache the answer for a month. If
   the lookup itself fails (offline, API down), we still fall back to the
   last-known server number so playback degrades gracefully. */
let mp3QuranRecitersCache = null;
async function getMp3QuranReciters(){
  if(mp3QuranRecitersCache) return mp3QuranRecitersCache;
  try{
    const cached = localStorage.getItem('tajweed_mp3quran_reciters');
    const cachedAt = Number(localStorage.getItem('tajweed_mp3quran_reciters_at') || 0);
    if(cached && (Date.now() - cachedAt < 30*24*60*60*1000)){
      mp3QuranRecitersCache = JSON.parse(cached);
      return mp3QuranRecitersCache;
    }
  }catch(e){ /* ignore corrupt cache */ }
  const res = await fetch('https://www.mp3quran.net/api/v3/reciters?language=eng&rewaya=1');
  const data = await res.json();
  mp3QuranRecitersCache = data.reciters || [];
  try{
    localStorage.setItem('tajweed_mp3quran_reciters', JSON.stringify(mp3QuranRecitersCache));
    localStorage.setItem('tajweed_mp3quran_reciters_at', String(Date.now()));
  }catch(e){ /* storage full/unavailable — cache just won't persist */ }
  return mp3QuranRecitersCache;
}
async function resolveMp3QuranServer(nameFragment, fallbackServer){
  try{
    const reciters = await getMp3QuranReciters();
    const r = reciters.find(x => x.name && x.name.toLowerCase().includes(nameFragment));
    if(r && r.moshaf && r.moshaf.length){
      const m = r.moshaf.find(mm=>mm.surah_total===114) || r.moshaf[0];
      if(m && m.server) return m.server;
    }
  }catch(e){ /* network hiccup — use the backup server below */ }
  return fallbackServer;
}

const TAJWEED_EDITION = 'quran-tajweed';

/* ---------- Tajweed colour-coding parser ----------
   alquran.cloud's "quran-tajweed" edition returns Arabic text with rule
   markers like "[h:9421[ٱ]" embedded in it. Each two-letter-after-'['
   code names a tajweed rule; this walks the same code table alquran.cloud's
   own tooling documents, turning each marker into a coloured <span>.
   Order matters: the specific codes must be replaced before the generic
   leftover "[" / "]" cleanup at the end. */
function parseTajweedText(raw){
  if(!raw) return '';
  return raw
    .replace(/\[h/g, '<span class="tw-ham_wasl" title="Hamzat Wasl">')
    .replace(/\[s/g, '<span class="tw-slnt" title="Silent">')
    .replace(/\[l/g, '<span class="tw-slnt" title="Lam Shamsiyyah">')
    .replace(/\[n/g, '<span class="tw-madda_normal" title="Normal Prolongation — 2 vowels">')
    .replace(/\[p/g, '<span class="tw-madda_permissible" title="Permissible Prolongation — 2, 4 or 6 vowels">')
    .replace(/\[m/g, '<span class="tw-madda_necessary" title="Necessary Prolongation — 6 vowels">')
    .replace(/\[q/g, '<span class="tw-qlq" title="Qalqalah">')
    .replace(/\[o/g, '<span class="tw-madda_obligatory" title="Obligatory Prolongation — 4-5 vowels">')
    .replace(/\[c/g, '<span class="tw-ikhf_shfw" title="Ikhfa Shafawi (with Meem)">')
    .replace(/\[f/g, '<span class="tw-ikhf" title="Ikhfa">')
    .replace(/\[w/g, '<span class="tw-idghm_shfw" title="Idgham Shafawi (with Meem)">')
    .replace(/\[i/g, '<span class="tw-iqlb" title="Iqlab">')
    .replace(/\[a/g, '<span class="tw-idgh_ghn" title="Idgham with Ghunnah">')
    .replace(/\[u/g, '<span class="tw-idgh_w_ghn" title="Idgham without Ghunnah">')
    .replace(/\[d/g, '<span class="tw-idgh_mus" title="Idgham Mutajanisayn">')
    .replace(/\[b/g, '<span class="tw-idgh_mus" title="Idgham Mutaqaribayn">')
    .replace(/\[g/g, '<span class="tw-ghn" title="Ghunnah — 2 vowels">')
    .replace(/:\d+\[/g, '">')
    .replace(/\[/g, '">')
    .replace(/\]/g, '</span>');
}

function tajweedLegendHTML(){
  const L = t('twLegend');
  return `<div class="tajweed-legend">
    <span><i class="dot tw-dot-madd"></i>${L.madd}</span>
    <span><i class="dot tw-dot-ghunnah"></i>${L.ghunnah}</span>
    <span><i class="dot tw-dot-ikhfa"></i>${L.ikhfa}</span>
    <span><i class="dot tw-dot-iqlab"></i>${L.iqlab}</span>
    <span><i class="dot tw-dot-qalqalah"></i>${L.qalqalah}</span>
    <span><i class="dot tw-dot-silent"></i>${L.silent}</span>
  </div>`;
}

/* ---------- Shared reading toolbar (Tajweed colours / font size / speed / repeat / offline) ----------
   Rendered inside both the Surah and Juz detail headers. */
function readingToolbarHTML(){
  return `
  <div class="reading-toolbar">
    <button class="rt-btn ${tajweedColorMode?'active':''}" id="rtTajweedToggle" title="${t('twToggle')}">🎨 <span>${t('twToggle')}</span></button>
    <div class="rt-group">
      <button class="rt-icon-btn" id="rtFontMinus" title="${t('fontSmaller')}">A−</button>
      <button class="rt-icon-btn" id="rtFontPlus" title="${t('fontLarger')}">A+</button>
    </div>
    <select id="rtSpeed" class="rt-select" title="${t('speedLabel')}">
      ${[0.75,1,1.25,1.5,2].map(s=>`<option value="${s}" ${readerSpeed===s?'selected':''}>${s}×</option>`).join('')}
    </select>
    <button class="rt-btn ${readerRepeatOn?'active':''}" id="rtRepeatToggle" title="${t('repeatLabel')}">🔁 <span>${t('repeatLabel')}</span></button>
    <button class="rt-btn" id="rtDownloadBtn" title="${t('downloadOffline')}">⬇ <span>${t('downloadOffline')}</span></button>
  </div>
  ${tajweedColorMode ? tajweedLegendHTML() : ''}`;
}

function wireReadingToolbar(){
  const tw = document.getElementById('rtTajweedToggle');
  if(tw) tw.addEventListener('click', ()=>{
    tajweedColorMode = !tajweedColorMode;
    localStorage.setItem('tajweed_colorMode', tajweedColorMode ? '1':'0');
    if(currentOpenSurah) openSurah(currentOpenSurah);
    else if(currentOpenJuz) openJuz(currentOpenJuz);
  });
  const fm = document.getElementById('rtFontMinus');
  const fp = document.getElementById('rtFontPlus');
  if(fm) fm.addEventListener('click', ()=>{
    readerFontScale = Math.max(0.8, Math.round((readerFontScale - 0.1)*10)/10);
    localStorage.setItem('tajweed_fontScale', String(readerFontScale));
    applyReaderFontScale();
  });
  if(fp) fp.addEventListener('click', ()=>{
    readerFontScale = Math.min(1.8, Math.round((readerFontScale + 0.1)*10)/10);
    localStorage.setItem('tajweed_fontScale', String(readerFontScale));
    applyReaderFontScale();
  });
  const speedSel = document.getElementById('rtSpeed');
  if(speedSel) speedSel.addEventListener('change', (e)=>{
    readerSpeed = Number(e.target.value);
    localStorage.setItem('tajweed_speed', String(readerSpeed));
    if(quranPlayer.audioEl) quranPlayer.audioEl.playbackRate = readerSpeed;
  });
  const rpt = document.getElementById('rtRepeatToggle');
  if(rpt) rpt.addEventListener('click', ()=>{
    readerRepeatOn = !readerRepeatOn;
    localStorage.setItem('tajweed_repeat', readerRepeatOn ? '1':'0');
    rpt.classList.toggle('active', readerRepeatOn);
  });
  const dl = document.getElementById('rtDownloadBtn');
  if(dl) dl.addEventListener('click', ()=> downloadSurahForOffline(dl));
}

/* Fetches every ayah audio URL in quranPlayer.queue so the service worker's
   cache-first media cache picks them up — after this the surah/juz plays
   with zero internet even if the user never listened to it start-to-finish. */
async function downloadSurahForOffline(btn){
  const urls = quranPlayer.queue.filter(Boolean);
  if(!urls.length) return;
  const originalHTML = btn.innerHTML;
  let done = 0;
  const batchSize = 5;
  for(let i=0; i<urls.length; i+=batchSize){
    const batch = urls.slice(i, i+batchSize);
    await Promise.allSettled(batch.map(u=> fetch(u).catch(()=>{})));
    done += batch.length;
    btn.innerHTML = `⬇ <span>${t('downloading')} ${Math.min(done, urls.length)}/${urls.length}</span>`;
  }
  btn.innerHTML = `✅ <span>${t('downloaded')}</span>`;
  setTimeout(()=>{ btn.innerHTML = originalHTML; }, 3000);
}

/* ---------- Bookmarks panel ---------- */
function renderBookmarksPanel(){
  const panel = document.getElementById('bookmarksPanel');
  if(!panel) return;
  const bm = getBookmarks();
  const items = Object.values(bm).sort((a,b)=> b.at - a.at);
  if(!items.length){
    panel.innerHTML = `<div class="bookmarks-panel-title">${t('myBookmarks')}</div><div class="bookmarks-empty">${t('noBookmarks')}</div>`;
    return;
  }
  panel.innerHTML = `<div class="bookmarks-panel-title">${t('myBookmarks')}</div>` + items.map(it=>`
    <div class="bookmark-item" data-surah="${it.surah}" data-ayah="${it.ayah}">
      <span class="bookmark-item-name">⭐ ${it.name || ('Surah ' + it.surah)} — ${it.surah}:${it.ayah}</span>
      <button class="bookmark-item-remove" data-remove-surah="${it.surah}" data-remove-ayah="${it.ayah}" title="${t('bookmarkRemove')}">✕</button>
    </div>`).join('');

  panel.querySelectorAll('.bookmark-item').forEach(row=>{
    row.addEventListener('click', (e)=>{
      if(e.target.closest('.bookmark-item-remove')) return;
      panel.style.display = 'none';
      quranBrowseMode = 'surah';
      openSurah(Number(row.dataset.surah), Number(row.dataset.ayah));
    });
  });
  panel.querySelectorAll('.bookmark-item-remove').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      toggleBookmark(Number(btn.dataset.removeSurah), Number(btn.dataset.removeAyah));
      renderBookmarksPanel();
    });
  });
}

/* ---------- Quran-wide text search (Arabic + current translation) ---------- */
let quranSearchDebounce = null;
async function runQuranTextSearch(keyword){
  const resultsEl = document.getElementById('quranTextSearchResults');
  if(!resultsEl) return;
  if(!keyword || keyword.trim().length < 2){ resultsEl.innerHTML = ''; return; }
  resultsEl.innerHTML = `<div class="quran-status">${t('searchQuranSearching')}</div>`;
  try{
    const edition = TRANSLATION_EDITION[currentLang] || 'en.sahih';
    const data = await fetchJSON(`${QURAN_API}/search/${encodeURIComponent(keyword.trim())}/all/${edition}`);
    const matches = (data && data.matches) || [];
    if(!matches.length){
      resultsEl.innerHTML = `<div class="quran-status">${t('searchQuranNone')}</div>`;
      return;
    }
    resultsEl.innerHTML = `<div class="quran-status" style="text-align:start">${matches.length} ${t('searchQuranResults')}</div>` +
      matches.slice(0, 30).map(m=>`
        <div class="search-result-item" data-surah="${m.surah.number}" data-ayah="${m.numberInSurah}">
          <div class="search-result-ref">${m.surah.englishName} — ${m.surah.number}:${m.numberInSurah}</div>
          <div class="search-result-text">${m.text}</div>
        </div>`).join('');
    resultsEl.querySelectorAll('.search-result-item').forEach(item=>{
      item.addEventListener('click', ()=>{
        quranBrowseMode = 'surah';
        openSurah(Number(item.dataset.surah), Number(item.dataset.ayah));
        document.getElementById('quranTextSearchBox').style.display = 'none';
      });
    });
  }catch(err){
    resultsEl.innerHTML = `<div class="quran-status error">${t('quranError')}</div>`;
  }
}

/* ---------- Ramadan / Khatam Planner ----------
   Spreads all 30 Juz evenly across however many days the learner picks
   (a 30-day plan gives the classic 1-Juz-a-day Ramadan schedule; shorter
   or longer plans redistribute automatically), tracks day-by-day
   completion, and links each day straight into the Juz reader. */
function getKhatamPlan(){
  try{ return JSON.parse(localStorage.getItem('tajweed_khatam_plan') || 'null'); }catch(e){ return null; }
}
function saveKhatamPlan(plan){
  try{ localStorage.setItem('tajweed_khatam_plan', JSON.stringify(plan)); }catch(e){ /* ignore */ }
}
function distributeJuzAcrossDays(days){
  const buckets = Array.from({length: days}, ()=>[]);
  for(let j=1; j<=30; j++){
    const idx = Math.min(days-1, Math.floor((j-1) * days / 30));
    buckets[idx].push(j);
  }
  return buckets;
}
function createKhatamPlan(days, startDateISO){
  const plan = { days, startDate: startDateISO, juzByDay: distributeJuzAcrossDays(days), completed: {} };
  saveKhatamPlan(plan);
  return plan;
}

function renderKhatamPanel(){
  const panel = document.getElementById('khatamPanel');
  if(!panel) return;
  const plan = getKhatamPlan();

  if(!plan){
    const today = new Date().toISOString().slice(0,10);
    panel.innerHTML = `
      <div class="bookmarks-panel-title">${t('khatamPlannerTitle')}</div>
      <p class="khatam-sub">${t('khatamSub')}</p>
      <div class="khatam-setup-row">
        <select id="khatamDaysSelect" class="ai-select">
          ${[10,15,20,30,45,60].map(d=>`<option value="${d}" ${d===30?'selected':''}>${d} ${t('khatamDays')}</option>`).join('')}
          <option value="custom">${t('khatamCustom')}</option>
        </select>
        <input type="number" id="khatamCustomDays" class="ai-select" min="1" max="365" placeholder="${t('khatamCustomPh')}" style="display:none; width:110px;">
        <input type="date" id="khatamStartDate" class="ai-select" value="${today}">
        <button class="btn btn-primary" id="khatamCreateBtn">${t('khatamCreate')}</button>
      </div>`;
    document.getElementById('khatamDaysSelect').addEventListener('change', (e)=>{
      document.getElementById('khatamCustomDays').style.display = e.target.value === 'custom' ? '' : 'none';
    });
    document.getElementById('khatamCreateBtn').addEventListener('click', ()=>{
      const sel = document.getElementById('khatamDaysSelect').value;
      const days = sel === 'custom'
        ? Math.max(1, Math.min(365, Number(document.getElementById('khatamCustomDays').value) || 30))
        : Number(sel);
      const start = document.getElementById('khatamStartDate').value || today;
      createKhatamPlan(days, start);
      renderKhatamPanel();
    });
    return;
  }

  const doneCount = Object.values(plan.completed).filter(Boolean).length;
  const startDate = new Date(plan.startDate + 'T00:00:00');

  panel.innerHTML = `
    <div class="bookmarks-panel-title">${t('khatamPlannerTitle')}</div>
    <div class="khatam-progress-row">
      <div class="khatam-progress-bar"><div class="khatam-progress-fill" style="width:${Math.round(doneCount/plan.days*100)}%"></div></div>
      <span>${doneCount} / ${plan.days} ${t('khatamCompleted')}</span>
    </div>
    <div class="khatam-day-list">
      ${plan.juzByDay.map((juzList, i)=>{
        const d = new Date(startDate); d.setDate(d.getDate() + i);
        const dateStr = d.toLocaleDateString(currentLang==='ar'?'ar-EG':currentLang==='ur'?'ur-PK':'en-US', {month:'short', day:'numeric'});
        const done = !!plan.completed[i];
        return `<div class="khatam-day-row ${done?'done':''}">
          <label class="khatam-check"><input type="checkbox" data-day="${i}" ${done?'checked':''}> ${dateStr}</label>
          <span class="khatam-juz-list">${juzList.length ? juzList.map(j=>`${t('juzLabel')} ${j}`).join(', ') : '—'}</span>
          ${juzList.length ? `<button class="khatam-read-btn" data-juz="${juzList[0]}">${t('khatamRead')}</button>` : ''}
        </div>`;
      }).join('')}
    </div>
    <button class="quran-text-search-toggle" id="khatamResetBtn" style="margin-top:10px">${t('khatamReset')}</button>`;

  panel.querySelectorAll('[data-day]').forEach(cb=>{
    cb.addEventListener('change', (e)=>{
      const day = Number(e.target.dataset.day);
      plan.completed[day] = e.target.checked;
      saveKhatamPlan(plan);
      renderKhatamPanel();
    });
  });
  panel.querySelectorAll('.khatam-read-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      panel.style.display = 'none';
      quranBrowseMode = 'juz';
      openJuz(Number(btn.dataset.juz));
    });
  });
  const resetBtn = document.getElementById('khatamResetBtn');
  if(resetBtn) resetBtn.addEventListener('click', ()=>{
    saveKhatamPlan(null);
    localStorage.removeItem('tajweed_khatam_plan');
    renderKhatamPanel();
  });
}

/* ---------- Recite & Compare ----------
   Records the learner reciting an ayah, decodes both their recording and
   the reference reciter's audio into a small array of amplitude "peaks",
   and draws both as simple bar waveforms so the learner can visually see
   where their pacing/pauses differ from the reference — alongside a plain
   duration comparison. This is a rhythm/pacing aid, not a tajweed-rule
   checker: decoding cross-origin reference audio can fail depending on the
   host's CORS policy, so we degrade gracefully if it does. */
let sharedAudioCtx = null;
function getAudioCtx(){
  if(!sharedAudioCtx) sharedAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return sharedAudioCtx;
}
const peaksCache = new Map();
async function decodeAudioPeaks(url, numPoints){
  if(peaksCache.has(url)) return peaksCache.get(url);
  const res = await fetch(url);
  const arrBuf = await res.arrayBuffer();
  const audioBuf = await getAudioCtx().decodeAudioData(arrBuf);
  const raw = audioBuf.getChannelData(0);
  const blockSize = Math.floor(raw.length / numPoints) || 1;
  const peaks = [];
  for(let i=0; i<numPoints; i++){
    let max = 0;
    const start = i*blockSize;
    for(let j=start; j<start+blockSize && j<raw.length; j++){ max = Math.max(max, Math.abs(raw[j])); }
    peaks.push(max);
  }
  const result = { peaks, duration: audioBuf.duration };
  peaksCache.set(url, result);
  return result;
}
function drawPeaks(canvas, peaks, color){
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0,0,w,h);
  if(!peaks || !peaks.length) return;
  const barW = w / peaks.length;
  ctx.fillStyle = color;
  peaks.forEach((p,i)=>{
    const barH = Math.max(2, p * h);
    ctx.fillRect(i*barW, (h-barH)/2, Math.max(1, barW-1), barH);
  });
}

function buildComparePanel(){
  const div = document.createElement('div');
  div.className = 'compare-panel';
  div.innerHTML = `
    <div class="compare-row">
      <div class="compare-label">${t('compareReference')}</div>
      <canvas class="compare-canvas ref-canvas" width="280" height="44"></canvas>
    </div>
    <div class="compare-row">
      <div class="compare-label">${t('compareYou')}</div>
      <canvas class="compare-canvas my-canvas" width="280" height="44"></canvas>
    </div>
    <div class="compare-feedback"></div>
    <button class="ai-action-btn compare-record-btn">${t('aiRecordBtn')}</button>`;
  return div;
}

function wireRecordCompare(row, audioSrc){
  const btn = row.querySelector('.compare-toggle-btn');
  if(!btn) return;
  let panel = null;
  let stream = null, recorder = null, chunks = [];

  btn.addEventListener('click', async ()=>{
    if(!panel){
      panel = buildComparePanel();
      row.appendChild(panel);
      // Draw the reference waveform once, best-effort (may fail due to CORS on some hosts).
      try{
        const ref = await decodeAudioPeaks(audioSrc, 60);
        drawPeaks(panel.querySelector('.ref-canvas'), ref.peaks, '#D4AF37');
      }catch(e){
        panel.querySelector('.compare-feedback').textContent = t('compareRefUnavailable');
      }
      panel.querySelector('.compare-record-btn').addEventListener('click', async function(){
        const recBtn = this;
        if(recorder && recorder.state === 'recording'){
          recorder.stop();
          return;
        }
        try{
          stream = await navigator.mediaDevices.getUserMedia({audio:true});
        }catch(e){
          panel.querySelector('.compare-feedback').textContent = t('compareMicDenied');
          return;
        }
        chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e)=> chunks.push(e.data);
        recorder.onstop = async ()=>{
          recBtn.textContent = t('aiRecordBtn');
          recBtn.classList.remove('recording');
          stream.getTracks().forEach(tr=>tr.stop());
          const blob = new Blob(chunks, {type:'audio/webm'});
          try{
            const arrBuf = await blob.arrayBuffer();
            const audioBuf = await getAudioCtx().decodeAudioData(arrBuf);
            const raw = audioBuf.getChannelData(0);
            const numPoints = 60;
            const blockSize = Math.floor(raw.length / numPoints) || 1;
            const peaks = [];
            for(let i=0;i<numPoints;i++){
              let max=0; const start=i*blockSize;
              for(let j=start;j<start+blockSize && j<raw.length;j++){ max=Math.max(max, Math.abs(raw[j])); }
              peaks.push(max);
            }
            drawPeaks(panel.querySelector('.my-canvas'), peaks, '#2E7D32');
            const ref = peaksCache.get(audioSrc);
            const fb = panel.querySelector('.compare-feedback');
            if(ref){
              const diff = audioBuf.duration - ref.duration;
              const diffAbs = Math.abs(diff).toFixed(1);
              fb.textContent = diff > 0.4 ? `${t('compareSlower')} (+${diffAbs}s)` : diff < -0.4 ? `${t('compareFaster')} (-${diffAbs}s)` : t('compareGoodPace');
            } else {
              fb.textContent = t('compareRecorded');
            }
          }catch(e){
            panel.querySelector('.compare-feedback').textContent = t('compareRecorded');
          }
        };
        recorder.start();
        recBtn.textContent = t('aiListeningBtn');
        recBtn.classList.add('recording');
      });
    }
    panel.style.display = panel.style.display === 'none' ? '' : 'none';
  });
}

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
let currentQari = 'ar.alafasy';
let bismillahCache = {};

async function preloadBismillahUrl(qari) {
  if (bismillahCache[qari]) return;
  try {
    const res = await fetchJSON(`${QURAN_API}/surah/1/${qari}`);
    bismillahCache[qari] = res.ayahs[0].audio;
  } catch (e) {
    bismillahCache[qari] = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3";
  }
}
preloadBismillahUrl(currentQari);

function getBismillahAudio() {
  return bismillahCache[currentQari] || "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3";
}

function needsBismillahAudioBefore(ayahIndex, surahNumber){
  return ayahIndex === 0 && surahNumber !== 9 && surahNumber !== 1;
}

let surahListCache = null;
let currentOpenSurah = null;
let currentOpenJuz = null;
let quranBrowseMode = 'surah'; // 'surah' | 'juz'
let quranPlayer = { audioEl:null, queue:[], idx:0, rows:[], bismillahFlags:[] };

/* ---------- Reader preferences (Tajweed colours, font size, speed, repeat, bookmarks) ---------- */
let tajweedColorMode = localStorage.getItem('tajweed_colorMode') === '1';
let readerFontScale = Number(localStorage.getItem('tajweed_fontScale') || '1');
let readerSpeed = Number(localStorage.getItem('tajweed_speed') || '1');
let readerRepeatOn = localStorage.getItem('tajweed_repeat') === '1';

function getBookmarks(){
  try{ return JSON.parse(localStorage.getItem('tajweed_bookmarks') || '{}'); }catch(e){ return {}; }
}
function saveBookmarks(bm){
  try{ localStorage.setItem('tajweed_bookmarks', JSON.stringify(bm)); }catch(e){ /* storage unavailable */ }
}
function bookmarkKey(surahNum, ayahNum){ return `${surahNum}:${ayahNum}`; }
function isBookmarked(surahNum, ayahNum){ return !!getBookmarks()[bookmarkKey(surahNum, ayahNum)]; }
function toggleBookmark(surahNum, ayahNum, surahName){
  const bm = getBookmarks();
  const key = bookmarkKey(surahNum, ayahNum);
  if(bm[key]) delete bm[key];
  else bm[key] = { surah: surahNum, ayah: ayahNum, name: surahName || '', at: Date.now() };
  saveBookmarks(bm);
  return !!bm[key];
}

function applyReaderFontScale(){
  document.documentElement.style.setProperty('--ayah-font-scale', readerFontScale);
}
applyReaderFontScale();

/* ---------- Home page date widget (Gregorian + Hijri, always today) ----------
   Uses the browser's built-in Islamic (Umm al-Qura) calendar support via Intl,
   so no external date-conversion library or network call is needed — it's
   simply recomputed from the real current date every time the page/language
   is (re)rendered, so it's always accurate for "today" whenever it's opened.

   NOTE on accuracy: Umm al-Qura is a *calculated* calendar and can differ by
   a day (occasionally two) from the date announced by Pakistan's Ruet-e-Hilal
   Committee, since the committee's date depends on actual moon sighting and
   can't be computed by any algorithm in advance. HIJRI_OFFSET_DAYS below is a
   manual correction: whenever you notice the shown Hijri date doesn't match
   the committee's announced date, change this number (e.g. -1 to show one
   day earlier, +1 for one day later) and it will apply automatically to
   every day going forward until you adjust it again at the next month. */
const HIJRI_OFFSET_DAYS = -1;
function renderDateWidget(){
  const el = document.getElementById('dateWidget');
  if(!el) return;
  const now = new Date();
  const hijriBase = new Date(now.getTime() + HIJRI_OFFSET_DAYS*86400000);
  const locale = currentLang==='ar' ? 'ar-SA' : currentLang==='ur' ? 'ur-PK' : 'en-US';
  let gregStr, hijriStr;
  try{
    gregStr = new Intl.DateTimeFormat(locale, {weekday:'long', year:'numeric', month:'long', day:'numeric'}).format(now);
  }catch(e){
    gregStr = now.toDateString();
  }
  try{
    hijriStr = new Intl.DateTimeFormat(locale + '-u-ca-islamic-umalqura', {year:'numeric', month:'long', day:'numeric'}).format(hijriBase);
  }catch(e){
    try{ hijriStr = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {year:'numeric', month:'long', day:'numeric'}).format(hijriBase); }
    catch(e2){ hijriStr = ''; }
  }
  el.innerHTML = `
    <div class="date-widget-side">
      <span class="date-widget-label">${t('gregorianLabel')}</span>
      <span class="date-widget-value">${gregStr}</span>
    </div>
    <div class="date-widget-divider"></div>
    <div class="date-widget-side">
      <span class="date-widget-label">${t('hijriLabel')}</span>
      <span class="date-widget-value">${hijriStr}</span>
    </div>`;
}

/* ---------- Visit-day tracking (for the dashboard's "days active" stat) ---------- */
function recordVisitToday(){
  const today = new Date().toISOString().slice(0,10);
  let days = [];
  try{ days = JSON.parse(localStorage.getItem('tajweed_visit_days') || '[]'); }catch(e){ days = []; }
  if(!days.includes(today)){
    days.push(today);
    try{ localStorage.setItem('tajweed_visit_days', JSON.stringify(days)); }catch(e){ /* ignore */ }
  }
  return days;
}

/* ---------- Ayah of the Day ----------
   Picks the same ayah for everyone on a given calendar date (deterministic
   from the date, no server/account needed) by cycling through all 6236
   ayahs using days-since-epoch — so it's stable all day and changes
   automatically the next day this is opened. */
const QURAN_TOTAL_AYAHS = 6236;
async function renderAyahOfDay(){
  const card = document.getElementById('ayahOfDayCard');
  if(!card) return;
  const daysSinceEpoch = Math.floor(Date.now() / 86400000);
  const globalAyahNum = (daysSinceEpoch % QURAN_TOTAL_AYAHS) + 1;

  card.innerHTML = `<div class="quran-status">${t('quranLoading')}</div>`;
  try{
    const arData = await fetchJSON(`${QURAN_API}/ayah/${globalAyahNum}/quran-uthmani`);
    const edition = TRANSLATION_EDITION[currentLang];
    const trData = edition ? await fetchJSON(`${QURAN_API}/ayah/${globalAyahNum}/${edition}`) : null;

    card.innerHTML = `
      <div class="aod-label">🌟 ${t('ayahOfDayTitle')}</div>
      <div class="aod-arabic">${arData.text}</div>
      ${trData ? `<div class="aod-translation">${trData.text}</div>` : ''}
      <div class="aod-ref">${arData.surah.englishName} — ${arData.surah.number}:${arData.numberInSurah}</div>
      <div class="aod-actions">
        <button class="quran-text-search-toggle" id="aodOpenBtn">📖 ${t('aodOpen')}</button>
        <button class="quran-text-search-toggle" id="aodShareBtn">🔗 ${t('aodShare')}</button>
      </div>`;

    document.getElementById('aodOpenBtn').addEventListener('click', ()=>{
      quranBrowseMode = 'surah';
      gotoPage('quran');
      openSurah(arData.surah.number, arData.numberInSurah);
    });
    document.getElementById('aodShareBtn').addEventListener('click', async ()=>{
      const shareText = `${arData.text}\n${trData ? trData.text + '\n' : ''}(${arData.surah.englishName} ${arData.surah.number}:${arData.numberInSurah})`;
      if(navigator.share){
        try{ await navigator.share({text: shareText}); }catch(e){ /* user cancelled */ }
      } else {
        try{
          await navigator.clipboard.writeText(shareText);
          const btn = document.getElementById('aodShareBtn');
          const original = btn.textContent;
          btn.textContent = t('aodCopied');
          setTimeout(()=> btn.textContent = original, 2000);
        }catch(e){ /* clipboard unavailable */ }
      }
    });
  }catch(err){
    card.innerHTML = `<div class="quran-status error">${t('quranError')}</div>`;
  }
}

/* ---------- Kalimas / Duas / Tasbeeh page ---------- */
let adhkarTab = 'kalimas'; // 'kalimas' | 'duas' | 'tasbeeh'

function renderAdhkarPage(){
  const tabWrap = document.getElementById('adhkarTabToggle');
  if(!tabWrap) return;
  tabWrap.innerHTML = `
    <button class="layout-btn ${adhkarTab==='kalimas'?'active':''}" data-tab="kalimas">${t('tabKalimas')}</button>
    <button class="layout-btn ${adhkarTab==='duas'?'active':''}" data-tab="duas">${t('tabDuas')}</button>
    <button class="layout-btn ${adhkarTab==='tasbeeh'?'active':''}" data-tab="tasbeeh">${t('tabTasbeeh')}</button>
  `;
  tabWrap.querySelectorAll('.layout-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      adhkarTab = btn.dataset.tab;
      renderAdhkarPage();
    });
  });

  const content = document.getElementById('adhkarContent');
  if(adhkarTab === 'kalimas'){
    content.innerHTML = KALIMAS.map(k=>`
      <div class="kalima-card">
        <div class="kalima-card-head">
          <span class="kalima-num">${k.n}</span>
          <span class="kalima-name">${k.name[currentLang]}</span>
          ${audioPlayerHTML(k.ar, t('playAudio'))}
        </div>
        <div class="kalima-arabic">${k.ar}</div>
        <div class="kalima-translit">${k.tl}</div>
        <div class="kalima-translation">${k.translation[currentLang]}</div>
      </div>`).join('');
    wireAudioPlayers(content);
  } else if(adhkarTab === 'duas'){
    content.innerHTML = `<div class="dua-grid">` + DUAS.map(d=>`
      <div class="dua-card">
        <div class="dua-card-head">
          <span class="dua-occasion">${d.occasion[currentLang]}</span>
          ${audioPlayerHTML(d.ar, t('playAudio'))}
        </div>
        <div class="dua-arabic">${d.ar}</div>
        <div class="dua-translit">${d.tl}</div>
        <div class="dua-translation">${d.translation[currentLang]}</div>
      </div>`).join('') + `</div>`;
    wireAudioPlayers(content);
  } else {
    renderTasbeehCounter(content);
  }
}

/* ---------- Digital Tasbeeh Counter ---------- */
const TASBEEH_PHRASES = [
  { key:"subhanallah", ar:"سُبْحَانَ اللّٰهِ", label:{en:"SubhanAllah", ur:"سبحان اللہ", ar:"سبحان الله"} },
  { key:"alhamdulillah", ar:"اَلْحَمْدُ لِلّٰهِ", label:{en:"Alhamdulillah", ur:"الحمد للہ", ar:"الحمد لله"} },
  { key:"allahuakbar", ar:"اَللّٰهُ أَكْبَرُ", label:{en:"Allahu Akbar", ur:"اللہ اکبر", ar:"الله أكبر"} },
  { key:"lailaha", ar:"لَا إِلٰهَ إِلَّا اللّٰهُ", label:{en:"La ilaha illallah", ur:"لا الہٰ الا اللہ", ar:"لا إله إلا الله"} },
  { key:"astaghfirullah", ar:"أَسْتَغْفِرُ اللّٰهَ", label:{en:"Astaghfirullah", ur:"استغفر اللہ", ar:"أستغفر الله"} },
  { key:"custom", ar:"", label:{en:"Custom", ur:"اپنی مرضی سے", ar:"مخصص"} }
];

function getTasbeehState(){
  try{ return JSON.parse(localStorage.getItem('tajweed_tasbeeh') || '{}'); }catch(e){ return {}; }
}
function saveTasbeehState(state){
  try{ localStorage.setItem('tajweed_tasbeeh', JSON.stringify(state)); }catch(e){ /* ignore */ }
}
/* History log: array of {date, key, label, count} — one entry gets appended
   whenever a counter is reset with a non-zero count, so past totals aren't
   lost the moment someone starts a fresh round. */
function getTasbeehHistory(){
  try{ return JSON.parse(localStorage.getItem('tajweed_tasbeeh_history') || '[]'); }catch(e){ return []; }
}
function saveTasbeehHistory(hist){
  try{ localStorage.setItem('tajweed_tasbeeh_history', JSON.stringify(hist.slice(-100))); }catch(e){ /* ignore */ }
}

function renderTasbeehCounter(content){
  const state = getTasbeehState();
  const activeKey = state.activeKey || TASBEEH_PHRASES[0].key;
  const counts = state.counts || {};
  const targets = state.targets || {};
  const customLabels = state.customLabels || {};
  const count = counts[activeKey] || 0;
  const target = targets[activeKey] || 33;
  const phrase = TASBEEH_PHRASES.find(p=>p.key===activeKey);
  const isCustom = activeKey === 'custom';
  const customLabel = customLabels.custom || '';
  const history = getTasbeehHistory();

  content.innerHTML = `
    <div class="tasbeeh-widget">
      <div class="tasbeeh-select-row">
        ${TASBEEH_PHRASES.map(p=>`<button class="tasbeeh-chip ${p.key===activeKey?'active':''}" data-key="${p.key}">${p.label[currentLang]}</button>`).join('')}
      </div>
      ${isCustom
        ? `<input type="text" id="tasbeehCustomInput" class="ai-select" style="width:90%; text-align:center; font-family:var(--font-arabic-quran); font-size:1.1rem;" placeholder="${t('tasbeehCustomPh')}" value="${customLabel}">`
        : `<div class="tasbeeh-arabic">${phrase.ar}</div>`}
      <button class="tasbeeh-tap-btn" id="tasbeehTapBtn">
        <span class="tasbeeh-count">${count}</span>
        <span class="tasbeeh-target">/ ${target}</span>
      </button>
      <div class="tasbeeh-controls">
        <label class="tasbeeh-target-label">${t('tasbeehTarget')}
          <input type="number" id="tasbeehTargetInput" class="ai-select" value="${target}" min="1" max="10000" style="width:90px">
        </label>
        <button class="quran-text-search-toggle" id="tasbeehResetBtn">↺ ${t('tasbeehReset')}</button>
        <button class="quran-text-search-toggle" id="tasbeehHistoryBtn">📜 ${t('tasbeehHistory')}</button>
      </div>
      <div id="tasbeehHistoryPanel" style="display:none; margin-top:14px; text-align:start"></div>
    </div>`;

  content.querySelectorAll('.tasbeeh-chip').forEach(chip=>{
    chip.addEventListener('click', ()=>{
      const s = getTasbeehState();
      s.activeKey = chip.dataset.key;
      saveTasbeehState(s);
      renderTasbeehCounter(content);
    });
  });
  if(isCustom){
    document.getElementById('tasbeehCustomInput').addEventListener('change', (e)=>{
      const s = getTasbeehState();
      s.customLabels = s.customLabels || {};
      s.customLabels.custom = e.target.value.trim();
      saveTasbeehState(s);
    });
  }
  document.getElementById('tasbeehTapBtn').addEventListener('click', ()=>{
    const s = getTasbeehState();
    s.counts = s.counts || {};
    s.counts[activeKey] = (s.counts[activeKey] || 0) + 1;
    saveTasbeehState(s);
    const countEl = content.querySelector('.tasbeeh-count');
    countEl.textContent = s.counts[activeKey];
    if(s.counts[activeKey] % target === 0 && navigator.vibrate) navigator.vibrate(80);
  });
  document.getElementById('tasbeehTargetInput').addEventListener('change', (e)=>{
    const s = getTasbeehState();
    s.targets = s.targets || {};
    s.targets[activeKey] = Math.max(1, Number(e.target.value) || 33);
    saveTasbeehState(s);
    renderTasbeehCounter(content);
  });
  document.getElementById('tasbeehResetBtn').addEventListener('click', ()=>{
    const s = getTasbeehState();
    s.counts = s.counts || {};
    const finishedCount = s.counts[activeKey] || 0;
    if(finishedCount > 0){
      const hist = getTasbeehHistory();
      const labelText = isCustom ? (customLabel || t('tasbeehCustomPh')) : phrase.label[currentLang];
      hist.push({ date: new Date().toISOString().slice(0,10), key: activeKey, label: labelText, count: finishedCount });
      saveTasbeehHistory(hist);
    }
    s.counts[activeKey] = 0;
    saveTasbeehState(s);
    renderTasbeehCounter(content);
  });
  document.getElementById('tasbeehHistoryBtn').addEventListener('click', ()=>{
    const panel = document.getElementById('tasbeehHistoryPanel');
    const opening = panel.style.display === 'none';
    panel.style.display = opening ? '' : 'none';
    if(opening){
      const hist = getTasbeehHistory().slice().reverse();
      panel.innerHTML = hist.length
        ? hist.map(h=>`<div class="bookmark-item" style="cursor:default"><span class="bookmark-item-name">${h.date} — ${h.label}: <b>${h.count}</b></span></div>`).join('')
        : `<div class="bookmarks-empty">${t('tasbeehNoHistory')}</div>`;
    }
  });
}

/* ---------- Progress Dashboard + Data Backup ---------- */
const BACKUP_KEYS = [
  'tajweed_bookmarks','tajweed_khatam_plan','tajweed_ai_stats','tajweed_weak_spots',
  'tajweed_fontScale','tajweed_speed','tajweed_repeat','tajweed_colorMode',
  'tajweed_lastSurah','tajweed_lastSurahNum','tajweed_lastAyah','tajweed_visit_days','tajweed_theme',
  'tajweed_tasbeeh','tajweed_tasbeeh_history'
];

function renderDashboard(){
  const card = document.getElementById('dashboardCard');
  if(!card) return;
  const visitDays = recordVisitToday();
  const bookmarks = Object.keys(getBookmarks()).length;
  const plan = getKhatamPlan();
  const khatamPct = plan ? Math.round(Object.values(plan.completed).filter(Boolean).length / plan.days * 100) : null;
  const aiStats = getAiStats();
  const aiAttempts = Object.values(aiStats).reduce((s,v)=>s+v.attempts,0);
  const aiScores = Object.values(aiStats).filter(v=>v.attempts>0).map(v=>v.best);
  const aiAvg = aiScores.length ? Math.round(aiScores.reduce((a,b)=>a+b,0)/aiScores.length) : null;
  const weakCount = getWeakestRules(99).length + getWeakestLetters(99).length;

  card.innerHTML = `
    <div class="dashboard-header">
      <div class="dashboard-title">${t('dashboardTitle')}</div>
      <button class="quran-text-search-toggle" id="dashboardBackupBtn">💾 <span>${t('backupTitle')}</span></button>
    </div>
    <div class="dashboard-stats">
      <div class="dash-stat"><b>${visitDays.length}</b><span>${t('dashDaysActive')}</span></div>
      <div class="dash-stat"><b>${bookmarks}</b><span>${t('dashBookmarks')}</span></div>
      <div class="dash-stat"><b>${khatamPct!==null ? khatamPct+'%' : '—'}</b><span>${t('dashKhatamProgress')}</span></div>
      <div class="dash-stat"><b>${aiAttempts}</b><span>${t('dashAiAttempts')}</span></div>
      <div class="dash-stat"><b>${aiAvg!==null ? aiAvg+'%' : '—'}</b><span>${t('dashAiAvg')}</span></div>
      <div class="dash-stat"><b>${weakCount}</b><span>${t('dashWeakSpots')}</span></div>
    </div>
    <div id="backupPanel" style="display:none; margin-top:14px"></div>`;

  document.getElementById('dashboardBackupBtn').addEventListener('click', ()=>{
    const panel = document.getElementById('backupPanel');
    const opening = panel.style.display === 'none';
    panel.style.display = opening ? '' : 'none';
    if(opening) renderBackupPanel();
  });
}

function renderBackupPanel(){
  const panel = document.getElementById('backupPanel');
  panel.innerHTML = `
    <p class="khatam-sub">${t('backupSub')}</p>
    <div class="khatam-setup-row">
      <button class="btn btn-primary" id="exportDataBtn">📤 ${t('exportBtn')}</button>
      <button class="btn btn-ghost" id="importDataBtn">📥 ${t('importBtn')}</button>
      <input type="file" id="importDataFile" accept="application/json" style="display:none">
    </div>
    <div id="backupMsg" class="quran-status"></div>`;

  document.getElementById('exportDataBtn').addEventListener('click', ()=>{
    const data = {};
    BACKUP_KEYS.forEach(k=>{ const v = localStorage.getItem(k); if(v!==null) data[k] = v; });
    const blob = new Blob([JSON.stringify({exportedAt:new Date().toISOString(), data}, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tajweed-backup-${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  const fileInput = document.getElementById('importDataFile');
  document.getElementById('importDataBtn').addEventListener('click', ()=> fileInput.click());
  fileInput.addEventListener('change', (e)=>{
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = ()=>{
      try{
        const parsed = JSON.parse(reader.result);
        const data = parsed.data || parsed; // tolerate a raw key/value file too
        BACKUP_KEYS.forEach(k=>{ if(data[k] !== undefined) localStorage.setItem(k, data[k]); });
        document.getElementById('backupMsg').textContent = t('importSuccess');
        document.getElementById('backupMsg').className = 'quran-status';
        // Refresh anything currently visible that reads from these keys
        tajweedColorMode = localStorage.getItem('tajweed_colorMode') === '1';
        readerFontScale = Number(localStorage.getItem('tajweed_fontScale') || '1');
        readerSpeed = Number(localStorage.getItem('tajweed_speed') || '1');
        readerRepeatOn = localStorage.getItem('tajweed_repeat') === '1';
        applyReaderFontScale();
        renderDashboard();
        updateProgressUI();
      }catch(err){
        document.getElementById('backupMsg').textContent = t('importError');
        document.getElementById('backupMsg').className = 'quran-status error';
      }
    };
    reader.readAsText(file);
  });
}

/* Shows exactly one of the four Qur'an-page views (surah list/detail,
   juz list/detail) and hides the rest. Centralizes what used to be
   scattered display-toggling so the Surah/Juz browse modes can't leak
   into each other. */
function showQuranView(view){
  document.getElementById('surahListWrap').style.display = view==='surahList' ? '' : 'none';
  document.getElementById('surahDetailWrap').style.display = view==='surahDetail' ? '' : 'none';
  document.getElementById('juzListWrap').style.display = view==='juzList' ? '' : 'none';
  document.getElementById('juzDetailWrap').style.display = view==='juzDetail' ? '' : 'none';
  const searchWrap = document.getElementById('surahSearchWrap');
  if(searchWrap) searchWrap.style.display = (view==='surahList') ? '' : 'none';
  updateGlobalBackBtn();
}

function renderQuranModeToggle(){
  const wrap = document.getElementById('quranModeToggle');
  if(!wrap) return;
  wrap.innerHTML = `
    <button class="layout-btn ${quranBrowseMode==='surah'?'active':''}" data-mode="surah">${t('quranModeSurah')}</button>
    <button class="layout-btn ${quranBrowseMode==='juz'?'active':''}" data-mode="juz">${t('quranModeJuz')}</button>
  `;
  wrap.querySelectorAll('.layout-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      if(quranBrowseMode === btn.dataset.mode) return;
      quranBrowseMode = btn.dataset.mode;
      renderQuranModeToggle();
      stopSurahAudio();
      if(quranBrowseMode === 'surah'){
        currentOpenJuz = null;
        showQuranView('surahList');
        ensureSurahList();
      } else {
        currentOpenSurah = null;
        showQuranView('juzList');
        renderJuzGrid();
      }
    });
  });
}

function renderJuzGrid(){
  const grid = document.getElementById('quranJuzGrid');
  if(!grid) return;
  grid.innerHTML = JUZ_PDF.map(j=>`
    <button class="surah-card" data-n="${j.n}">
      <span class="surah-num">${j.n}</span>
      <span>
        <div class="surah-name-ar">${j.ar}</div>
        <div class="surah-name-en">${t('juzLabel')} ${j.n}</div>
      </span>
    </button>`).join('');
  grid.querySelectorAll('.surah-card').forEach(card=>{
    card.addEventListener('click', ()=> openJuz(Number(card.dataset.n)));
  });
}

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

async function openSurah(number, scrollToAyah){
  quranBrowseMode = 'surah';
  currentOpenSurah = number;
  currentOpenJuz = null;
  if(surahListCache) {
    const sName = surahListCache.find(s=>s.number===number).englishName;
    localStorage.setItem('tajweed_lastSurah', sName);
    localStorage.setItem('tajweed_lastSurahNum', number);
    updateProgressUI();
  }
  stopSurahAudio();
  renderQuranModeToggle();
  showQuranView('surahDetail');

  const header = document.getElementById('surahDetailHeader');
  const status = document.getElementById('surahStatus2');
  const ayahListEl = document.getElementById('ayahList');
  header.innerHTML = '';
  ayahListEl.innerHTML = '';
  status.textContent = t('quranLoading');
  status.className = 'quran-status';

  try{
    let arData;
    quranPlayer.isFallbackMode = false;
    
    // Check if the current Qari is supported by the API per ayah
    if (currentQari === 'ar.abdulwali') {
      throw new Error("API does not support Abdulwali per ayah.");
    }
    
    try {
      arData = await fetchJSON(`${QURAN_API}/surah/${number}/${currentQari}`);
    } catch(e) {
      throw new Error("Fallback needed.");
    }
    
    const edition = TRANSLATION_EDITION[currentLang];
    const trData = edition ? await fetchJSON(`${QURAN_API}/surah/${number}/${edition}`) : null;
    const twData = tajweedColorMode ? await fetchJSON(`${QURAN_API}/surah/${number}/${TAJWEED_EDITION}`).catch(()=>null) : null;

    status.textContent = '';
    const surahName = arData.englishName;
    header.innerHTML = `
      <div class="surah-header-card">
        <div>
          <h2>${arData.name}</h2>
          <p>${arData.englishName} — ${arData.numberOfAyahs} ${t('versesLabel')}</p>
        </div>
        <button class="play-surah-btn" id="playSurahBtn">${playIconSvg()} <span>${t('playSurah')}</span></button>
      </div>
      ${readingToolbarHTML()}`;

    quranPlayer.queue = arData.ayahs.map(a=>a.audio);
    quranPlayer.rows = [];
    quranPlayer.bismillahFlags = arData.ayahs.map((a,i)=> needsBismillahAudioBefore(i, number));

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
      const arabicHTML = (tajweedColorMode && twData) ? parseTajweedText(twData.ayahs[i].text) : arabicText;
      const bookmarked = isBookmarked(number, a.numberInSurah);

      return `
      <div class="ayah-row" data-i="${i}" data-ayah="${a.numberInSurah}">
        ${bismillahBlock}
        <div class="ayah-row-top">
          <span class="ayah-num-badge">${a.numberInSurah}</span>
          ${audioPlayerHTML(a.text, t('playAudio'))}
          <button class="bookmark-btn ${bookmarked?'active':''}" data-ayah="${a.numberInSurah}" title="${bookmarked?t('bookmarkRemove'):t('bookmarkAdd')}">${bookmarked?'⭐':'☆'}</button>
          <button class="compare-toggle-btn" title="${t('compareTitle')}">🎤</button>
        </div>
        ${arabicHTML ? `<div class="ayah-arabic${tajweedColorMode && twData ? ' tajweed-text':''}">${arabicHTML}</div>` : ''}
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
        localStorage.setItem('tajweed_lastAyah', arData.ayahs[i].numberInSurah);
        if(needsBismillahAudioBefore(i, number)){
          playAyahWithLeadIn(newBtn, arData.ayahs[i].text, arData.ayahs[i].audio);
        } else {
          playAudio(arData.ayahs[i].text, newBtn, arData.ayahs[i].audio);
        }
      });
      const bmBtn = row.querySelector('.bookmark-btn');
      bmBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        const on = toggleBookmark(number, arData.ayahs[i].numberInSurah, surahName);
        bmBtn.classList.toggle('active', on);
        bmBtn.textContent = on ? '⭐' : '☆';
        bmBtn.title = on ? t('bookmarkRemove') : t('bookmarkAdd');
      });
      wireRecordCompare(row, arData.ayahs[i].audio);
    });

    document.getElementById('playSurahBtn').addEventListener('click', toggleSurahPlayback);
    wireReadingToolbar();

    if(scrollToAyah){
      const targetRow = ayahListEl.querySelector(`.ayah-row[data-ayah="${scrollToAyah}"]`);
      if(targetRow){
        targetRow.scrollIntoView({behavior:'smooth', block:'center'});
        targetRow.classList.add('active-ayah');
        setTimeout(()=> targetRow.classList.remove('active-ayah'), 2500);
      }
    }

  }catch(err){
    // Fallback logic for reciters not on the alquran.cloud per-ayah CDN (currently just Arkani)
    try {
      const arData = await fetchJSON(`${QURAN_API}/surah/${number}/quran-uthmani`);
      const edition = TRANSLATION_EDITION[currentLang];
      const trData = edition ? await fetchJSON(`${QURAN_API}/surah/${number}/${edition}`) : null;
      
      const padded = String(number).padStart(3, '0');
      let fallbackAudio;
      if (currentQari === 'ar.abdulwali') {
        const server = await resolveMp3QuranServer('arkani', 'https://server6.mp3quran.net/arkani/');
        fallbackAudio = `${server}${padded}.mp3`;
      } else {
        fallbackAudio = `https://server8.mp3quran.net/afs/${padded}.mp3`;
      }
      
      quranPlayer.isFallbackMode = true;
      quranPlayer.fallbackUrl = fallbackAudio;
      
      status.textContent = '';
      header.innerHTML = `
        <div class="surah-header-card">
          <div>
            <h2>${arData.name}</h2>
            <p>${arData.englishName} — ${arData.numberOfAyahs} ${t('versesLabel')}</p>
          </div>
          <button class="play-surah-btn" id="playSurahBtn">${playIconSvg()} <span>${t('playSurah')}</span></button>
        </div>`;

      quranPlayer.queue = [];
      quranPlayer.rows = [];
      const ayahListEl = document.getElementById('ayahList');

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
            ${audioPlayerHTML(a.text, t('playAudio'), null)}
          </div>
          ${arabicText ? `<div class="ayah-arabic">${arabicText}</div>` : ''}
          ${translation ? `<div class="ayah-translation">${translation}</div>` : ''}
        </div>`;
      }).join('');
      
      const msg = document.createElement('div');
      msg.className = "quran-status";
      msg.style.color = "var(--gold)";
      msg.innerText = "Ayah-by-ayah audio is not available for this reciter. Click 'Play Surah' above to listen to the full Surah.";
      ayahListEl.prepend(msg);
      
      ayahListEl.querySelectorAll('.ayah-row').forEach((row, i)=>{
        quranPlayer.rows.push(row);
        const btn = row.querySelector('.play-toggle');
        btn.addEventListener('click', ()=>{ alert("Please click 'Play Surah' at the top to listen to this reciter."); });
      });

      document.getElementById('playSurahBtn').addEventListener('click', toggleSurahPlayback);
      
    } catch(fallbackErr) {
      status.textContent = t('quranError');
      status.className = 'quran-status error';
    }
  }
}

/* Opens a Juz (Para) for reading/listening — same idea as openSurah, but a Juz
   spans parts of several surahs, so each ayah carries its own surah info from
   the API and a small divider + Bismillah are shown whenever the surah changes. */
async function openJuz(number){
  quranBrowseMode = 'juz';
  currentOpenJuz = number;
  currentOpenSurah = null;
  stopSurahAudio();
  renderQuranModeToggle();
  showQuranView('juzDetail');

  const header = document.getElementById('juzDetailHeader');
  const status = document.getElementById('juzStatus2');
  const ayahListEl = document.getElementById('juzAyahList');
  header.innerHTML = '';
  ayahListEl.innerHTML = '';
  status.textContent = t('quranLoading');
  status.className = 'quran-status';

  // Arkani only publishes full-surah files (no per-ayah CDN audio), which doesn't
  // map cleanly onto a Juz that starts/ends mid-surah — so for Para (Juz)
  // listening specifically, fall back to Alafasy's verified per-ayah audio and
  // say so, rather than silently failing or serving the wrong ayah.
  const usingFallbackAudio = (currentQari === 'ar.abdulwali');
  const audioEdition = usingFallbackAudio ? 'ar.alafasy' : currentQari;

  try{
    const arData = await fetchJSON(`${QURAN_API}/juz/${number}/${audioEdition}`);
    const edition = TRANSLATION_EDITION[currentLang];
    const trData = edition ? await fetchJSON(`${QURAN_API}/juz/${number}/${edition}`) : null;
    const twData = tajweedColorMode ? await fetchJSON(`${QURAN_API}/juz/${number}/${TAJWEED_EDITION}`).catch(()=>null) : null;

    status.textContent = '';
    const juzName = (JUZ_PDF.find(j=>j.n===number) || {}).ar || '';
    header.innerHTML = `
      <div class="surah-header-card">
        <div>
          <h2>${t('juzLabel')} ${number}</h2>
          <p>${juzName}</p>
        </div>
        <button class="play-surah-btn" id="playSurahBtn">${playIconSvg()} <span>${t('playSurah')}</span></button>
      </div>
      ${usingFallbackAudio ? `<p class="quran-status" style="color:var(--gold)">${t('juzAudioFallbackNote')}</p>` : ''}
      ${readingToolbarHTML()}`;

    quranPlayer.queue = arData.ayahs.map(a=>a.audio);
    quranPlayer.rows = [];
    quranPlayer.bismillahFlags = arData.ayahs.map(a=> a.numberInSurah===1 && a.surah.number!==9 && a.surah.number!==1);

    let lastSurahNum = null;
    ayahListEl.innerHTML = arData.ayahs.map((a, i)=>{
      let arabicText = a.text;
      let translation = trData ? trData.ayahs[i].text : '';
      let bismillahBlock = '';
      let surahDivider = '';

      if(a.surah.number !== lastSurahNum){
        lastSurahNum = a.surah.number;
        surahDivider = `<div class="juz-surah-divider">${a.surah.name} — ${a.surah.englishName}</div>`;
      }
      if(a.numberInSurah === 1 && a.surah.number !== 9){
        arabicText = stripBismillah(arabicText);
        translation = stripBismillah(translation);
        bismillahBlock = `<div class="bismillah-block">
          <div class="bismillah-ar">${BISMILLAH_AR}</div>
          ${currentLang !== 'ar' ? `<div class="bismillah-tr">${BISMILLAH_TEXT[currentLang]}</div>` : ''}
        </div>`;
      }
      const arabicHTML = (tajweedColorMode && twData) ? parseTajweedText(twData.ayahs[i].text) : arabicText;
      const bookmarked = isBookmarked(a.surah.number, a.numberInSurah);

      return `
      <div class="ayah-row" data-i="${i}" data-surah="${a.surah.number}" data-ayah="${a.numberInSurah}">
        ${surahDivider}
        ${bismillahBlock}
        <div class="ayah-row-top">
          <span class="ayah-num-badge">${a.surah.number}:${a.numberInSurah}</span>
          ${audioPlayerHTML(a.text, t('playAudio'))}
          <button class="bookmark-btn ${bookmarked?'active':''}" title="${bookmarked?t('bookmarkRemove'):t('bookmarkAdd')}">${bookmarked?'⭐':'☆'}</button>
          <button class="compare-toggle-btn" title="${t('compareTitle')}">🎤</button>
        </div>
        ${arabicHTML ? `<div class="ayah-arabic${tajweedColorMode && twData ? ' tajweed-text':''}">${arabicHTML}</div>` : ''}
        ${translation ? `<div class="ayah-translation">${translation}</div>` : ''}
      </div>`;
    }).join('');

    ayahListEl.querySelectorAll('.ayah-row').forEach((row, i)=>{
      quranPlayer.rows.push(row);
      const player = row.querySelector('.audio-player');
      player.dataset.audioSrc = arData.ayahs[i].audio;
      const btn = player.querySelector('.play-toggle');
      const newBtn = btn.cloneNode(true);
      btn.replaceWith(newBtn);
      newBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        quranPlayer.idx = i;
        if(quranPlayer.bismillahFlags[i]){
          playAyahWithLeadIn(newBtn, arData.ayahs[i].text, arData.ayahs[i].audio);
        } else {
          playAudio(arData.ayahs[i].text, newBtn, arData.ayahs[i].audio);
        }
      });
      const bmBtn = row.querySelector('.bookmark-btn');
      bmBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        const a = arData.ayahs[i];
        const on = toggleBookmark(a.surah.number, a.numberInSurah, a.surah.englishName);
        bmBtn.classList.toggle('active', on);
        bmBtn.textContent = on ? '⭐' : '☆';
        bmBtn.title = on ? t('bookmarkRemove') : t('bookmarkAdd');
      });
      wireRecordCompare(row, arData.ayahs[i].audio);
    });

    document.getElementById('playSurahBtn').addEventListener('click', toggleSurahPlayback);
    wireReadingToolbar();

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
  const lead = new Audio(getBismillahAudio());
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
  if(quranPlayer.isFallbackMode) {
      if(!quranPlayer.audioEl) {
          quranPlayer.audioEl = new Audio(quranPlayer.fallbackUrl);
          quranPlayer.audioEl.onended = stopSurahAudio;
      }
      quranPlayer.audioEl.playbackRate = readerSpeed;
      quranPlayer.audioEl.play();
      updatePlaySurahBtn(true);
  } else {
      quranPlayer.idx = 0;
      playSurahFrom(quranPlayer.idx);
  }
}

function playSurahFrom(i){
  if(i >= quranPlayer.queue.length){ stopSurahAudio(); return; }
  stopSurahAudioElementOnly();
  quranPlayer.rows.forEach(r=> r.classList.remove('active-ayah'));
  const row = quranPlayer.rows[i];
  if(row){ row.classList.add('active-ayah'); row.scrollIntoView({behavior:'smooth', block:'center'}); }

  const startAyah = ()=>{
    const audioEl = new Audio(quranPlayer.queue[i]);
    audioEl.playbackRate = readerSpeed;
    quranPlayer.audioEl = audioEl;
    const ayahNum = row ? Number(row.dataset.ayah) : null;
    if(ayahNum) localStorage.setItem('tajweed_lastAyah', ayahNum);
    audioEl.addEventListener('ended', ()=>{
      if(readerRepeatOn){ playSurahFrom(i); }
      else { quranPlayer.idx = i+1; playSurahFrom(quranPlayer.idx); }
    });
    audioEl.play();
    updatePlaySurahBtn(true);
  };

  if(quranPlayer.bismillahFlags[i]){
    const lead = new Audio(getBismillahAudio());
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
  // Highlight the active nav button
  document.querySelectorAll('.nav-btn').forEach(b => {
    if(b.dataset.page === page) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });
  window.scrollTo({top:0, behavior:'smooth'});
  document.getElementById('mainNav').classList.remove('open');

  if(page === 'quran'){
    if(quranBrowseMode === 'juz'){
      renderJuzGrid();
      if(!currentOpenJuz) showQuranView('juzList');
    } else {
      ensureSurahList();
      if(!currentOpenSurah) showQuranView('surahList');
    }
  }
  else if(page === 'adhkar'){ renderAdhkarPage(); stopSurahAudio(); }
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
  const juzDetailOpen = document.getElementById('juzDetailWrap').style.display !== 'none';
  const onHome = document.getElementById('page-home').classList.contains('active');
  btn.style.display = (lessonDetailOpen || surahDetailOpen || juzDetailOpen || !onHome) ? '' : 'none';
}

function goBack(){
  const lessonDetailWrap = document.getElementById('lessonDetailWrap');
  const surahDetailWrap = document.getElementById('surahDetailWrap');
  const juzDetailWrap = document.getElementById('juzDetailWrap');
  if(lessonDetailWrap.style.display !== 'none'){
    document.getElementById('backToLessons').click();
  } else if(surahDetailWrap.style.display !== 'none'){
    document.getElementById('backToSurahs').click();
  } else if(juzDetailWrap.style.display !== 'none'){
    document.getElementById('backToJuzs').click();
  } else {
    gotoPage('home');
  }
}


function updateProgressUI() {
  const lastSurah = localStorage.getItem('tajweed_lastSurah');
  const pb = document.getElementById('progressBox');
  if(lastSurah && pb) {
    pb.style.display = 'inline-block';
    document.getElementById('lastReadSurahName').textContent = lastSurah;
    document.getElementById('resumeBtn').onclick = () => {
      quranBrowseMode = 'surah';
      gotoPage('quran');
      const lastAyah = parseInt(localStorage.getItem('tajweed_lastAyah'));
      openSurah(parseInt(localStorage.getItem('tajweed_lastSurahNum')), lastAyah || null);
    };
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  if('speechSynthesis' in window) primeVoices();

  updateProgressUI();

  // AI Practice Event
  initAiPracticeCard();

  // Qari Selection Event
  const qariSelect = document.getElementById('qariSelect');
  if(qariSelect){
    qariSelect.addEventListener('change', async (e) => {
      currentQari = e.target.value;
      await preloadBismillahUrl(currentQari);
      if (currentOpenSurah && document.getElementById('surahDetailWrap').style.display !== 'none') {
        openSurah(currentOpenSurah);
      }
      if (currentOpenJuz && document.getElementById('juzDetailWrap').style.display !== 'none') {
        openJuz(currentOpenJuz);
      }
    });
  }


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
    showQuranView('surahList');
  });

  // Qur'an: back to juz (para) list
  document.getElementById('backToJuzs').addEventListener('click', ()=>{
    stopSurahAudio();
    currentOpenJuz = null;
    showQuranView('juzList');
  });

  // Bookmarks panel
  document.getElementById('quranBookmarksToggleBtn').addEventListener('click', ()=>{
    const panel = document.getElementById('bookmarksPanel');
    const searchBox = document.getElementById('quranTextSearchBox');
    const khatamPanel = document.getElementById('khatamPanel');
    const opening = panel.style.display === 'none';
    panel.style.display = opening ? '' : 'none';
    if(opening){ searchBox.style.display = 'none'; khatamPanel.style.display = 'none'; renderBookmarksPanel(); }
  });

  // Quran-wide text search
  document.getElementById('quranSearchToggleBtn').addEventListener('click', ()=>{
    const box = document.getElementById('quranTextSearchBox');
    const panel = document.getElementById('bookmarksPanel');
    const khatamPanel = document.getElementById('khatamPanel');
    const opening = box.style.display === 'none';
    box.style.display = opening ? '' : 'none';
    if(opening){ panel.style.display = 'none'; khatamPanel.style.display = 'none'; document.getElementById('quranTextSearchInput').focus(); }
  });
  document.getElementById('quranTextSearchInput').addEventListener('input', (e)=>{
    clearTimeout(quranSearchDebounce);
    const val = e.target.value;
    quranSearchDebounce = setTimeout(()=> runQuranTextSearch(val), 500);
  });

  // Ramadan / Khatam planner
  document.getElementById('khatamToggleBtn').addEventListener('click', ()=>{
    const khatamPanel = document.getElementById('khatamPanel');
    const panel = document.getElementById('bookmarksPanel');
    const box = document.getElementById('quranTextSearchBox');
    const opening = khatamPanel.style.display === 'none';
    khatamPanel.style.display = opening ? '' : 'none';
    if(opening){ panel.style.display = 'none'; box.style.display = 'none'; renderKhatamPanel(); }
  });

  // Global back button (next to the theme toggle)
  document.getElementById('globalBackBtn').addEventListener('click', goBack);

  // Initial render
  applyLanguage(currentLang);
  document.querySelectorAll('.lang-btn').forEach(b=> b.classList.toggle('active', b.dataset.lang===currentLang));
  updateGlobalBackBtn();

  // Deep-link support (used by PWA home-screen shortcuts, e.g. index.html?page=quran)
  const params = new URLSearchParams(window.location.search);
  const targetPage = params.get('page');
  if(params.get('resume') === '1'){
    const lastAyah = parseInt(localStorage.getItem('tajweed_lastAyah'));
    const lastSurahNum = parseInt(localStorage.getItem('tajweed_lastSurahNum'));
    if(lastSurahNum){
      quranBrowseMode = 'surah';
      gotoPage('quran');
      openSurah(lastSurahNum, lastAyah || null);
    }
  } else if(targetPage){
    gotoPage(targetPage);
    if(targetPage === 'quran' && params.get('khatam') === '1'){
      setTimeout(()=> document.getElementById('khatamToggleBtn').click(), 50);
    }
  }
});
