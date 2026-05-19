import { useState, useEffect, useCallback, useMemo, useRef } from "react";

// ═══════════════════════════════════════════════════════════════
// SHALSHELETH v2.1 — שלשלת — THE UNBROKEN CHAIN
// Educational game: 5786 years of Jewish history
// Sources: Torah, Talmud, Midrash, Rambam, Rashi
// i18n: FR / EN / HE (RTL)
// ═══════════════════════════════════════════════════════════════

// ── AUTHENTIC QUOTES ON TRANSMISSION & KNOWLEDGE ────────────
const QUOTES = [
  {
    text: { fr: "« Moché a reçu la Torah du Sinaï et l'a transmise à Yehoshua, Yehoshua aux Anciens... »", en: '"Moses received the Torah at Sinai and transmitted it to Joshua, Joshua to the Elders..."', he: "״משה קיבל תורה מסיני ומסרה ליהושע, ויהושע לזקנים...״" },
    src: { fr: "— Pirkei Avot 1:1", en: "— Pirkei Avot 1:1", he: "— פרקי אבות א:א" },
  },
  {
    text: { fr: "« Tu les enseigneras à tes enfants et tu en parleras quand tu seras assis dans ta maison. »", en: '"You shall teach them diligently to your children, and speak of them when you sit in your house."', he: "״וְשִׁנַּנְתָּם לְבָנֶיךָ וְדִבַּרְתָּ בָּם בְּשִׁבְתְּךָ בְּבֵיתֶךָ.״" },
    src: { fr: "— Devarim 6:7", en: "— Deuteronomy 6:7", he: "— דברים ו:ז" },
  },
  {
    text: { fr: "« L'étude de la Torah équivaut à toutes les autres mitzvot réunies. »", en: '"Torah study is equivalent to all the other mitzvot combined."', he: "״תַּלְמוּד תּוֹרָה כְּנֶגֶד כֻּלָּם.״" },
    src: { fr: "— Mishna Péah 1:1", en: "— Mishnah Peah 1:1", he: "— משנה פאה א:א" },
  },
  {
    text: { fr: "« Fais-toi un maître, acquiers-toi un compagnon d'étude. »", en: '"Make yourself a teacher, and acquire for yourself a study companion."', he: "״עֲשֵׂה לְךָ רַב, וּקְנֵה לְךָ חָבֵר.״" },
    src: { fr: "— Pirkei Avot 1:6 (Yehoshua ben Perahya)", en: "— Pirkei Avot 1:6 (Yehoshua ben Perahya)", he: "— פרקי אבות א:ו (יהושע בן פרחיה)" },
  },
  {
    text: { fr: "« Ce n'est pas à toi d'achever l'ouvrage, mais tu n'es pas libre non plus de t'y soustraire. »", en: '"It is not upon you to finish the work, but neither are you free to desist from it."', he: "״לֹא עָלֶיךָ הַמְּלָאכָה לִגְמֹר, וְלֹא אַתָּה בֶן חוֹרִין לִבָּטֵל מִמֶּנָּה.״" },
    src: { fr: "— Pirkei Avot 2:16 (Rabbi Tarfon)", en: "— Pirkei Avot 2:16 (Rabbi Tarfon)", he: "— פרקי אבות ב:טז (רבי טרפון)" },
  },
  {
    text: { fr: "« Qui est sage ? Celui qui apprend de tout homme. »", en: '"Who is wise? One who learns from every person."', he: "״אֵיזֶהוּ חָכָם? הַלּוֹמֵד מִכָּל אָדָם.״" },
    src: { fr: "— Pirkei Avot 4:1 (Ben Zoma)", en: "— Pirkei Avot 4:1 (Ben Zoma)", he: "— פרקי אבות ד:א (בן זומא)" },
  },
  {
    text: { fr: "« Le monde repose sur trois piliers : la Torah, le service divin et les actes de bonté. »", en: '"The world stands on three things: Torah, divine service, and acts of lovingkindness."', he: "״עַל שְׁלוֹשָׁה דְבָרִים הָעוֹלָם עוֹמֵד: עַל הַתּוֹרָה וְעַל הָעֲבוֹדָה וְעַל גְּמִילוּת חֲסָדִים.״" },
    src: { fr: "— Pirkei Avot 1:2 (Shimon HaTsadik)", en: "— Pirkei Avot 1:2 (Shimon HaTzaddik)", he: "— פרקי אבות א:ב (שמעון הצדיק)" },
  },
  {
    text: { fr: "« Si les anciens te disent de démolir et les jeunes de construire, démolis — car la démolition des anciens est construction. »", en: '"If the elders tell you to demolish and the youth to build, demolish — for the demolition of elders is construction."', he: "״אִם יֹאמְרוּ לְךָ זְקֵנִים סְתוֹר, וִילָדִים בְּנֵה — סְתוֹר, שֶׁסְּתִירַת זְקֵנִים בִּנְיָן.״" },
    src: { fr: "— Talmud Meguilah 31b", en: "— Talmud Megillah 31b", he: "— תלמוד מגילה לא:" },
  },
  {
    text: { fr: "« Beaucoup ai-je appris de mes maîtres, davantage de mes compagnons, et de mes élèves plus que de tous. »", en: '"Much have I learned from my teachers, more from my companions, and from my students most of all."', he: "״הַרְבֵּה לָמַדְתִּי מֵרַבּוֹתַי, וּמֵחַבֵרַי יוֹתֵר מֵרַבּוֹתַי, וּמִתַּלְמִידַי יוֹתֵר מִכֻּלָּם.״" },
    src: { fr: "— Talmud Taanit 7a (Rabbi Hanina)", en: "— Talmud Taanit 7a (Rabbi Hanina)", he: "— תלמוד תענית ז. (רבי חנינא)" },
  },
  {
    text: { fr: "« La Torah n'est pas au ciel. Elle a été donnée pour être étudiée et interprétée par les hommes. »", en: '"The Torah is not in heaven. It was given to be studied and interpreted by human beings."', he: "״לֹא בַשָּׁמַיִם הִיא.״" },
    src: { fr: "— Devarim 30:12 • Talmud Bava Metzia 59b", en: "— Deuteronomy 30:12 • Talmud Bava Metzia 59b", he: "— דברים ל:יב • תלמוד בבא מציעא נט:" },
  },
];

// ── i18n SYSTEM ─────────────────────────────────────────────
const T = {
  fr: {
    dir: "ltr",
    title_hebrew: "שלשלת",
    title_latin: "Shalsheleth",
    subtitle: "La Chaîne Ininterrompue",
    subtitle2: "5786 ans d'histoire du peuple juif",
    verse: "« Moché a reçu la Torah du Sinaï et l'a transmise à Yehoshua, Yehoshua aux Anciens... »",
    verse_src: "— Pirkei Avot 1:1",
    start: "Commencer le voyage",
    sources_footer: "Sources : Torah • Talmud • Midrash • Rambam • Rashi",
    timeline: "Frise du Temps",
    collection: "Collection",
    collection_title: "Collection",
    tab_scrolls: "Textes sacrés",
    tab_figures: "Figures",
    back_timeline: "Retour à la frise",
    completed: "Terminé",
    unlock_hint: "Terminez l'ère pour débloquer",
    to_unlock: "À débloquer",
    dilemma_count: (i, t) => `${i}/${t}`,
    teaching: "Enseignement",
    verdict_good: "C'est la vérité !",
    verdict_ok: "Pas tout à fait... Voici ce qu'enseignent nos Sages :",
    next_dilemma: "Dilemme suivant",
    to_bet_midrash: "Vers le Beit Midrash",
    bet_midrash: "Beit Midrash",
    bet_midrash_sub: "Maison d'étude — Testez vos connaissances",
    correct: "Excellent !",
    incorrect: "Pas cette fois...",
    xp_gained: (n) => `+${n} XP`,
    see_summary: "Voir le résumé",
    era_complete: (name) => `${name} — Terminé !`,
    rank_label: "Rang",
    next_rank: (name, xp) => `Prochain : ${name} (${xp} XP)`,
    unlocked: "Débloqué",
    next_era: (name) => `Ère suivante : ${name}`,
    back: "Retour",
    order_chrono: "Classez dans l'ordre chronologique",
    match_title: "Associez chaque texte à son auteur",
    drag_hint: "Appuyez dans l'ordre correct (1er → dernier)",
    match_hint: "Sélectionnez un texte puis son auteur",
    reset: "Recommencer",
    validate: "Valider",
    your_order: "Votre ordre :",
    correct_order: "Ordre correct :",
    choose_lang: "Choisissez votre langue",
    stats: { torah: "Torah", emunah: "Emounah", kehila: "Kehila", zikaron: "Zikaron" },
    ranks: ["Talmid", "Ben Torah", "Haver", "Talmid Hakham", "Moreh", "Rav", "Gaon", "Tsadik"],
    loading: "Chargement...",
    home: "Accueil",
  },
  en: {
    dir: "ltr",
    title_hebrew: "שלשלת",
    title_latin: "Shalsheleth",
    subtitle: "The Unbroken Chain",
    subtitle2: "5,786 years of Jewish history",
    verse: '"Moses received the Torah at Sinai and transmitted it to Joshua, Joshua to the Elders..."',
    verse_src: "— Pirkei Avot 1:1",
    start: "Begin the journey",
    sources_footer: "Sources: Torah • Talmud • Midrash • Rambam • Rashi",
    timeline: "Timeline",
    collection: "Collection",
    collection_title: "Collection",
    tab_scrolls: "Sacred Texts",
    tab_figures: "Figures",
    back_timeline: "Back to timeline",
    completed: "Completed",
    unlock_hint: "Complete the era to unlock",
    to_unlock: "Locked",
    dilemma_count: (i, t) => `${i}/${t}`,
    teaching: "Teaching",
    verdict_good: "That is the truth!",
    verdict_ok: "Not quite... Here is what our Sages teach:",
    next_dilemma: "Next dilemma",
    to_bet_midrash: "Enter the Beit Midrash",
    bet_midrash: "Beit Midrash",
    bet_midrash_sub: "House of Study — Test your knowledge",
    correct: "Excellent!",
    incorrect: "Not this time...",
    xp_gained: (n) => `+${n} XP`,
    see_summary: "See summary",
    era_complete: (name) => `${name} — Complete!`,
    rank_label: "Rank",
    next_rank: (name, xp) => `Next: ${name} (${xp} XP)`,
    unlocked: "Unlocked",
    next_era: (name) => `Next era: ${name}`,
    back: "Back",
    order_chrono: "Put these in chronological order",
    match_title: "Match each text to its author",
    drag_hint: "Tap in correct order (1st → last)",
    match_hint: "Select a text, then its author",
    reset: "Reset",
    validate: "Validate",
    your_order: "Your order:",
    correct_order: "Correct order:",
    choose_lang: "Choose your language",
    stats: { torah: "Torah", emunah: "Emunah", kehila: "Kehilah", zikaron: "Zikaron" },
    ranks: ["Talmid", "Ben Torah", "Haver", "Talmid Hakham", "Moreh", "Rav", "Gaon", "Tzadik"],
    loading: "Loading...",
    home: "Home",
  },
  he: {
    dir: "rtl",
    title_hebrew: "שלשלת",
    title_latin: "Shalsheleth",
    subtitle: "השלשלת שלא נשברה",
    subtitle2: "5,786 שנות היסטוריה של עם ישראל",
    verse: "״משה קיבל תורה מסיני ומסרה ליהושע, ויהושע לזקנים...״",
    verse_src: "— פרקי אבות א:א",
    start: "להתחיל את המסע",
    sources_footer: "מקורות: תורה • תלמוד • מדרש • רמב״ם • רש״י",
    timeline: "ציר הזמן",
    collection: "אוסף",
    collection_title: "האוסף",
    tab_scrolls: "כתבי קודש",
    tab_figures: "דמויות",
    back_timeline: "חזרה לציר הזמן",
    completed: "הושלם",
    unlock_hint: "השלימו את התקופה כדי לפתוח",
    to_unlock: "נעול",
    dilemma_count: (i, t) => `${i}/${t}`,
    teaching: "לימוד",
    verdict_good: "!זו האמת",
    verdict_ok: "לא בדיוק... הנה מה שמלמדים חכמינו:",
    next_dilemma: "הדילמה הבאה",
    to_bet_midrash: "אל בית המדרש",
    bet_midrash: "בית המדרש",
    bet_midrash_sub: "בחנו את הידע שלכם",
    correct: "!מצוין",
    incorrect: "...לא הפעם",
    xp_gained: (n) => `+${n} XP`,
    see_summary: "לסיכום",
    era_complete: (name) => `${name} — הושלם!`,
    rank_label: "דרגה",
    next_rank: (name, xp) => `הבא: ${name} (${xp} XP)`,
    unlocked: "נפתח",
    next_era: (name) => `התקופה הבאה: ${name}`,
    back: "חזרה",
    order_chrono: "סדרו בסדר כרונולוגי",
    match_title: "התאימו כל טקסט למחברו",
    drag_hint: "לחצו בסדר הנכון (ראשון → אחרון)",
    match_hint: "בחרו טקסט ואז את מחברו",
    reset: "התחלה מחדש",
    validate: "אישור",
    your_order: ":הסדר שלכם",
    correct_order: ":הסדר הנכון",
    choose_lang: "בחרו שפה",
    stats: { torah: "תורה", emunah: "אמונה", kehila: "קהילה", zikaron: "זיכרון" },
    ranks: ["תלמיד", "בן תורה", "חבר", "תלמיד חכם", "מורה", "רב", "גאון", "צדיק"],
    loading: "...טוען",
    home: "דף הבית",
  },
};

// ── GITHUB IMAGE BASE URL (via jsDelivr CDN — CORS ok) ───────
const IMG = "https://cdn.jsdelivr.net/gh/Rick9245/shalsheleth-assets@main/";
const ERA_IMG = IMG + "eras/eras/";
const FIG_IMG = IMG + "figures/figures/";

// ── ERA DATA (multilingual) ─────────────────────────────────
const ERAS_DATA = [
  {
    id: "bereshit", hebrewName: "בראשית", period: "1 – 2238", color: "#C9A96E", icon: "🌍",
    image: ERA_IMG + "Bereshit.webp",
    name: { fr: "Bereshit", en: "Bereshit", he: "בראשית" },
    subtitle: { fr: "Création & Patriarches", en: "Creation & Patriarchs", he: "בריאה ואבות" },
    description: {
      fr: "De la Création du monde à l'alliance d'Avraham, la naissance d'un peuple choisi pour une mission universelle.",
      en: "From the Creation of the world to Abraham's covenant, the birth of a people chosen for a universal mission.",
      he: "מבריאת העולם ועד ברית אברהם, לידתו של עם שנבחר לשליחות אוניברסלית."
    },
    source: "Bereshit 1-50 • Midrash Rabba",
  },
  {
    id: "mitzrayim", hebrewName: "מצרים", period: "2238 – 2448", color: "#8B4513", icon: "⛓️",
    image: ERA_IMG + "Mitzrayim.webp",
    name: { fr: "Mitzrayim", en: "Mitzrayim", he: "מצרים" },
    subtitle: { fr: "Esclavage & Libération", en: "Slavery & Liberation", he: "עבדות וגאולה" },
    description: {
      fr: "210 ans en Égypte, l'esclavage, les Dix Plaies et la sortie miraculeuse — naissance d'une nation au Sinaï.",
      en: "210 years in Egypt, slavery, the Ten Plagues and the miraculous Exodus — a nation born at Sinai.",
      he: "210 שנים במצרים, עבדות, עשר מכות ויציאת מצרים — לידת האומה בסיני."
    },
    source: "Shemot 1-40 • Haggadah",
  },
  {
    id: "eretz", hebrewName: "ארץ", period: "2488 – 2884", color: "#6B8E23", icon: "⚔️",
    image: ERA_IMG + "Eretz.webp",
    name: { fr: "Eretz", en: "Eretz", he: "ארץ" },
    subtitle: { fr: "Conquête & Juges", en: "Conquest & Judges", he: "כיבוש ושופטים" },
    description: {
      fr: "L'entrée en Terre Promise sous Yehoshua, les cycles des Juges, et la lutte pour rester fidèles à l'Alliance.",
      en: "Entry into the Promised Land under Joshua, the cycles of the Judges, and the struggle to keep the Covenant.",
      he: "הכניסה לארץ המובטחת בהנהגת יהושע, תקופת השופטים והמאבק לשמור על הברית."
    },
    source: "Yehoshua • Shoftim • Ruth",
  },
  {
    id: "melakhim", hebrewName: "מלכים", period: "2884 – 3338", color: "#DAA520", icon: "👑",
    image: ERA_IMG + "Melakhim.webp",
    name: { fr: "Melakhim", en: "Melakhim", he: "מלכים" },
    subtitle: { fr: "Rois & Premier Temple", en: "Kings & First Temple", he: "מלכים ובית ראשון" },
    description: {
      fr: "De Shaoul à Shlomo et la gloire du Beth HaMikdash, puis la division et la chute des deux royaumes.",
      en: "From Saul to Solomon and the glory of the Temple, then the division and fall of both kingdoms.",
      he: "משאול ועד שלמה ותפארת בית המקדש, ואחר כך פילוג הממלכה ונפילתה."
    },
    source: "Shmuel I-II • Melakhim I-II",
  },
  {
    id: "galut_bavel", hebrewName: "גלות בבל", period: "3338 – 3408", color: "#4A4A6A", icon: "🏛️",
    image: ERA_IMG + "Galout_Bavel.webp",
    name: { fr: "Galout Bavel", en: "Babylonian Exile", he: "גלות בבל" },
    subtitle: { fr: "Exil à Babylone", en: "Exile in Babylon", he: "גלות בבבל" },
    description: {
      fr: "La destruction du Premier Temple par Nabuchodonosor. « Au bord des fleuves de Babylone, nous pleurions... »",
      en: "Destruction of the First Temple by Nebuchadnezzar. 'By the rivers of Babylon, we sat and wept...'",
      he: "חורבן בית המקדש הראשון בידי נבוכדנצר. ״על נהרות בבל שם ישבנו גם בכינו...״"
    },
    source: "Yirmiyahu • Eikha • Tehillim 137",
  },
  {
    id: "bayit_sheni", hebrewName: "בית שני", period: "3408 – 3830", color: "#B8860B", icon: "🕎",
    image: ERA_IMG + "Bayit_Sheni.webp",
    name: { fr: "Bayit Sheni", en: "Second Temple", he: "בית שני" },
    subtitle: { fr: "Second Temple", en: "Second Temple Era", he: "תקופת בית שני" },
    description: {
      fr: "Le retour de l'exil, les Hasmonéens et Hanouka, Hillel et Shammaï, puis la destruction par Rome en 70.",
      en: "Return from exile, the Hasmoneans and Hanukkah, Hillel and Shammai, then destruction by Rome in 70 CE.",
      he: "שיבת ציון, החשמונאים וחנוכה, הלל ושמאי, ולבסוף חורבן בית שני בידי רומא."
    },
    source: "Ezra • Nehemia • Talmud Shabbat 21b",
  },
  {
    id: "mishna_talmud", hebrewName: "משנה ותלמוד", period: "3830 – 4260", color: "#8B6914", icon: "📜",
    image: ERA_IMG + "Mishna_Talmud.webp",
    name: { fr: "Mishna & Talmud", en: "Mishnah & Talmud", he: "משנה ותלמוד" },
    subtitle: { fr: "Ère rabbinique", en: "Rabbinic Era", he: "התקופה הרבנית" },
    description: {
      fr: "Rabbi Yehuda HaNassi compile la Mishna, puis les Amoraïm créent le Talmud — la Torah Orale prend forme écrite.",
      en: "Rabbi Yehuda HaNassi compiles the Mishnah, then the Amoraim create the Talmud — the Oral Torah takes written form.",
      he: "רבי יהודה הנשיא עורך את המשנה, האמוראים יוצרים את התלמוד."
    },
    source: "Mishna • Talmud Bavli • Yerushalmi",
  },
  {
    id: "sefarad", hebrewName: "ספרד", period: "4260 – 4856", color: "#CD853F", icon: "✨",
    image: ERA_IMG + "Age_dOr.webp",
    name: { fr: "Âge d'Or", en: "Golden Age", he: "תור הזהב" },
    subtitle: { fr: "Séfarade & Ashkénaze", en: "Sephardic & Ashkenazi", he: "ספרד ואשכנז" },
    description: {
      fr: "L'âge d'or d'Espagne avec le Rambam, Rashi en France, la poésie de Yehouda HaLevi et le Kouzari.",
      en: "Spain's golden age with Rambam, Rashi in France, the poetry of Yehuda HaLevi and the Kuzari.",
      he: "תור הזהב בספרד עם הרמב״ם, רש״י בצרפת, שירת יהודה הלוי והכוזרי."
    },
    source: "Mishneh Torah • Rashi • Kuzari",
  },
  {
    id: "yemei_beinayim", hebrewName: "ימי הביניים", period: "4856 – 5252", color: "#696969", icon: "🔥",
    image: ERA_IMG + "Moyen_Age.webp",
    name: { fr: "Moyen Âge", en: "Middle Ages", he: "ימי הביניים" },
    subtitle: { fr: "Épreuves & Lumière", en: "Trials & Light", he: "ניסיונות ואור" },
    description: {
      fr: "Les Croisades, l'Expulsion d'Espagne (1492), le Shoulhan Aroukh, et l'émergence de la Kabbale avec le Zohar.",
      en: "The Crusades, the Expulsion from Spain (1492), the Shulchan Aruch, and the emergence of Kabbalah with the Zohar.",
      he: "מסעי הצלב, גירוש ספרד (1492), השולחן ערוך והתפתחות הקבלה עם הזוהר."
    },
    source: "Shulchan Aruch • Zohar",
  },
  {
    id: "hassidout", hebrewName: "חסידות", period: "5252 – 5660", color: "#2F4F4F", icon: "🕯️",
    image: ERA_IMG + "Hassidout.webp",
    name: { fr: "Hassidout", en: "Chassidut", he: "חסידות" },
    subtitle: { fr: "Renouveau & Haskala", en: "Revival & Enlightenment", he: "התחדשות והשכלה" },
    description: {
      fr: "Le Baal Shem Tov révolutionne la spiritualité, le Gaon de Vilna défend l'étude, la Haskala divise.",
      en: "The Baal Shem Tov revolutionizes spirituality, the Vilna Gaon defends scholarship, the Haskalah divides.",
      he: "הבעל שם טוב מחולל מהפכה רוחנית, הגאון מווילנא מגן על הלימוד."
    },
    source: "Tanya • Likutei Moharan",
  },
  {
    id: "shoah", hebrewName: "שואה", period: "5699 – 5705", color: "#1C1C1C", icon: "🕯️",
    image: ERA_IMG + "Shoah.webp",
    name: { fr: "Shoah", en: "Shoah", he: "שואה" },
    subtitle: { fr: "Destruction & Mémoire", en: "Destruction & Memory", he: "חורבן וזיכרון" },
    description: {
      fr: "Six millions de Juifs assassinés. Zakhor — Souviens-toi. Le devoir de mémoire comme commandement sacré.",
      en: "Six million Jews murdered. Zakhor — Remember. The duty of memory as a sacred commandment.",
      he: "שישה מיליון יהודים שנרצחו. זכור — חובת הזיכרון כמצווה קדושה."
    },
    source: "Yad Vashem • Témoignages",
  },
  {
    id: "tekumah", hebrewName: "תקומה", period: "5708 – 5786", color: "#0038B8", icon: "🇮🇱",
    image: ERA_IMG + "IL_Tekouma.webp",
    name: { fr: "Tekouma", en: "Tekumah", he: "תקומה" },
    subtitle: { fr: "Renaissance & Israël", en: "Rebirth & Israel", he: "תחייה וישראל" },
    description: {
      fr: "La création de l'État d'Israël, le retour des exilés, et le renouveau du peuple juif sur sa terre.",
      en: "The creation of the State of Israel, the return of the exiles, and the renewal of the Jewish people on their land.",
      he: "הקמת מדינת ישראל, שיבת הגלויות והתחדשות עם ישראל על אדמתו."
    },
    source: "Israel Declaration of Independence • Rav Kook",
  },
];

// ── DILEMMAS (multilingual — FR text + EN/HE variants) ──────

// Compact dilemma builders
const D = (fr, en, he, src, choices) => ({ text: { fr, en, he }, source: src, choices });
const C = (fr, en, he, fx, rfr, ren, rhe) => ({ text: { fr, en, he }, effects: fx, result: { fr: rfr, en: ren, he: rhe } });

const DILEMMAS = {
  bereshit: [
    D("Hachem propose à Avraham de quitter Haran pour une terre inconnue. « Lekh Lekha — Va pour toi ». Avraham a 75 ans.", "Hashem tells Abraham to leave Haran for an unknown land. 'Lekh Lekha — Go for yourself.' Abraham is 75.", "הקב״ה אומר לאברהם לעזוב את חרן. ״לך לך מארצך.״ אברהם בן 75.", "Bereshit 12:1 • Rashi", [
      C("Partir immédiatement avec Saraï et Lot", "Leave immediately with Sarai and Lot", "לצאת מיד עם שרי ולוט", {torah:5,emunah:15,kehila:-5,zikaron:5}, "Avraham obéit sans questionner — premier acte de Emounah pure. Rashi : « Va pour ton bien ».", "Abraham obeys without question — the first act of pure Emunah. Rashi: 'Go for your own good.'", "אברהם מציית ללא שאלות — מעשה האמונה הראשון. רש״י: ״להנאתך ולטובתך.״"),
      C("Demander des détails sur la terre promise", "Ask for details about the promised land", "לבקש פרטים על הארץ המובטחת", {torah:10,emunah:-5,kehila:5,zikaron:0}, "Hachem répond avec patience. Le Talmud (Berakhot 7a) enseigne que même Moché a posé des questions.", "Hashem answers patiently. The Talmud (Berakhot 7a) teaches that even Moses asked questions.", "הקב״ה עונה בסבלנות. התלמוד (ברכות ז.) מלמד שגם משה שאל שאלות."),
    ]),
    D("Avraham accueille trois voyageurs en plein midi, malgré sa douleur après la Brit Milah.", "Abraham welcomes three travelers at noon, despite pain after Brit Milah.", "אברהם מכניס שלושה אורחים בצהריים, למרות כאביו אחרי ברית המילה.", "Bereshit 18:1-8 • Shabbat 127a", [
      C("Se lever et courir vers eux malgré la douleur", "Rise and run toward them despite the pain", "לקום ולרוץ לקראתם למרות הכאב", {torah:5,emunah:5,kehila:20,zikaron:5}, "Le Talmud (Shabbat 127a) : « L'hospitalité est plus grande que recevoir la Shekhinah. »", "The Talmud (Shabbat 127a): 'Hospitality is greater than receiving the Divine Presence.'", "התלמוד (שבת קכ״ז.): ״גדולה הכנסת אורחים מהקבלת פני שכינה.״"),
      C("Demander à un serviteur de les accueillir", "Ask a servant to welcome them", "לבקש מעבד לקבל את פניהם", {torah:0,emunah:-5,kehila:5,zikaron:0}, "Choix raisonnable, mais le Rambam insiste sur l'hospitalité personnelle (Hilkhot Dé'ot 5:2).", "Reasonable, but the Rambam insists on personal hospitality (Hilkhot De'ot 5:2).", "סביר, אבל הרמב״ם מדגיש את הדוגמה האישית (הלכות דעות ה:ב)."),
    ]),
    D("Yaakov et Essav se disputent le droit d'aînesse. Essav rentre affamé. Yaakov cuisine des lentilles pour le deuil d'Avraham.", "Jacob and Esau dispute the birthright. Esau returns starving. Jacob cooks lentils mourning Abraham.", "יעקב ועשו מתווכחים על הבכורה. עשו חוזר רעב.", "Bereshit 25:29-34 • Midrash Rabba 63:14", [
      C("Proposer l'échange : lentilles contre droit d'aînesse", "Offer the trade: lentils for the birthright", "להציע עסקה: עדשים תמורת הבכורה", {torah:10,emunah:5,kehila:-5,zikaron:10}, "Yaakov reconnaît la valeur spirituelle. Le Midrash dit qu'Essav a méprisé la bénédiction.", "Jacob recognizes the spiritual value. The Midrash says Esau despised the blessing.", "יעקב מכיר בערך הרוחני. המדרש אומר שעשו ביזה את הברכה."),
      C("Partager le repas sans condition", "Share the meal without conditions", "לשתף את הארוחה ללא תנאי", {torah:-5,emunah:5,kehila:10,zikaron:-5}, "Geste fraternel, mais les lentilles étaient un repas de deuil — moment de réflexion sur l'héritage.", "Brotherly gesture, but the lentils were a mourning meal — time to reflect on inheritance.", "מחווה אחוותית, אבל העדשים היו סעודת אבל — זמן להרהר בירושה."),
    ]),
    D("Yossef, vendu par ses frères, est devenu vice-roi d'Égypte. Ses frères viennent sans le reconnaître.", "Joseph, sold by his brothers, became viceroy of Egypt. His brothers come without recognizing him.", "יוסף, שנמכר על ידי אחיו, הפך למשנה למלך. אחיו באים מבלי להכיר אותו.", "Bereshit 42-45 • Midrash Tanhuma", [
      C("Les mettre à l'épreuve pour voir leur téchouva", "Test them to see their teshuvah", "לנסות אותם לראות את תשובתם", {torah:15,emunah:5,kehila:5,zikaron:10}, "Quand Yehouda se sacrifie pour Binyamin — c'est la téchouva complète (Rambam, Hilkhot Téchouva 2:1).", "When Judah sacrifices himself for Benjamin — it's complete repentance (Rambam, Hilkhot Teshuvah 2:1).", "כשיהודה מוסר את עצמו למען בנימין — זו תשובה גמורה (רמב״ם, הלכות תשובה ב:א)."),
      C("Se dévoiler et pardonner immédiatement", "Reveal yourself and forgive immediately", "להתגלות ולסלוח מיד", {torah:0,emunah:10,kehila:10,zikaron:-5}, "Acte de compassion, mais sans le processus de téchouva, la guérison familiale serait incomplète.", "Compassionate, but without the repentance process, family healing would be incomplete.", "מעשה רחמים, אבל בלי תהליך תשובה, הריפוי המשפחתי היה חלקי."),
    ]),
    D("Noé construit l'Arche pendant 120 ans. Les gens se moquent. Devez-vous les convaincre de se repentir ?", "Noah builds the Ark for 120 years. People mock him. Should you convince them to repent?", "נח בונה את התיבה 120 שנה. אנשים לועגים. האם לשכנע אותם?", "Bereshit 6:13-22 • Sanhedrin 108a", [
      C("Convaincre les gens de se repentir", "Try to convince people to repent", "לנסות לשכנע אנשים לחזור בתשובה", {torah:5,emunah:10,kehila:15,zikaron:5}, "Rashi : les 120 ans étaient pour donner le temps de se repentir. Hachem espérait leur téchouva.", "Rashi: the 120 years were to give time to repent. Hashem hoped for their teshuvah.", "רש״י: 120 שנות הבנייה נועדו לתת זמן לתשובה. הקב״ה קיווה לתשובתם."),
      C("Se concentrer sur la construction de l'Arche", "Focus on building the Ark", "להתמקד בבניית התיבה", {torah:5,emunah:5,kehila:-10,zikaron:5}, "L'Arche est bâtie, mais le Zohar note qu'Avraham a prié pour Sodome — Noé n'a pas intercédé.", "The Ark is built, but the Zohar notes Abraham prayed for Sodom — Noah didn't intercede.", "התיבה נבנתה, אבל הזוהר מציין שאברהם התפלל על סדום — נח לא התפלל."),
    ]),
    D("Rivka est enceinte de jumeaux qui se battent en elle. Elle va consulter Hachem. Que faire de cette prophétie ?", "Rebecca is pregnant with twins fighting inside her. She consults Hashem. What to do with the prophecy?", "רבקה בהיריון עם תאומים שנלחמים בתוכה. היא הולכת לדרוש את ה׳.", "Bereshit 25:22-23 • Midrash Rabba 63:6", [
      C("Guider chaque enfant selon sa nature propre", "Guide each child according to his own nature", "להנחות כל ילד לפי טבעו", {torah:15,emunah:10,kehila:5,zikaron:10}, "Le Midrash enseigne : « Éduque l'enfant selon sa voie » (Mishlei 22:6). Essav aurait pu être redirigé.", "The Midrash teaches: 'Educate a child according to his way' (Proverbs 22:6). Esau could have been redirected.", "המדרש מלמד: ״חנוך לנער על פי דרכו״ (משלי כ״ב:ו). עשו היה יכול להיות מופנה מחדש."),
      C("Favoriser celui qui est destiné à l'étude", "Favor the one destined for study", "להעדיף את מי שמיועד ללימוד", {torah:5,emunah:-5,kehila:-10,zikaron:5}, "Le Midrash dit que négliger Essav fut une erreur. Rabbi Shimshon Raphael Hirsch : chaque âme mérite attention.", "The Midrash says neglecting Esau was a mistake. R. Shimshon Raphael Hirsch: every soul deserves attention.", "המדרש אומר שהזנחת עשו הייתה טעות. הרב הירש: כל נשמה ראויה לתשומת לב."),
    ]),
    D("Avraham doit sacrifier son fils Yitshak sur le Mont Moriah. C'est l'épreuve ultime de la Akéda.", "Abraham must sacrifice his son Isaac on Mount Moriah. This is the ultimate test — the Akeidah.", "אברהם צריך להעלות את בנו יצחק לעקידה בהר המוריה. זהו הניסיון האולטימטיבי.", "Bereshit 22 • Sanhedrin 89b", [
      C("Obéir avec foi absolue — Hachem pourvoira", "Obey with absolute faith — Hashem will provide", "לציית באמונה מוחלטת — ה׳ ידאג", {torah:10,emunah:20,kehila:0,zikaron:15}, "L'ange arrête sa main. La Akéda est le modèle de Messirat Nefesh — don total de soi à Hachem.", "The angel stops his hand. The Akeidah is the model of Messirat Nefesh — total self-surrender to Hashem.", "המלאך עוצר את ידו. העקידה היא הדגם של מסירות נפש — ויתור מוחלט לה׳."),
      C("Argumenter — Hachem a promis une descendance par Yitshak", "Argue — Hashem promised descendants through Isaac", "לטעון — ה׳ הבטיח צאצאים דרך יצחק", {torah:10,emunah:-5,kehila:5,zikaron:5}, "Argument logique valide. Mais le Midrash enseigne qu'Avraham avait compris que Hachem ne se contredit pas.", "A valid logical argument. But the Midrash teaches Abraham understood Hashem doesn't contradict Himself.", "טיעון לוגי תקף. אבל המדרש מלמד שאברהם הבין שה׳ לא סותר את עצמו."),
    ]),
    D("Lot est fait prisonnier à Sodome. Avraham doit décider s'il part en guerre pour le sauver.", "Lot is captured in Sodom. Abraham must decide whether to go to war to save him.", "לוט נלקח בשבי בסדום. אברהם צריך להחליט אם לצאת למלחמה.", "Bereshit 14 • Midrash Rabba 43:2", [
      C("Partir en guerre avec ses 318 serviteurs", "Go to war with his 318 servants", "לצאת למלחמה עם 318 עבדיו", {torah:5,emunah:10,kehila:15,zikaron:10}, "Avraham sauve Lot et refuse le butin du roi de Sodome. Le Midrash dit que les 318 c'était Eliézer seul (guématria).", "Abraham saves Lot and refuses Sodom's king's spoils. The Midrash says the 318 was Eliezer alone (gematria).", "אברהם מציל את לוט ומסרב לשלל מלך סדום. המדרש אומר ש-318 זה אליעזר לבדו (גימטריה)."),
      C("Prier pour Lot sans risquer sa vie", "Pray for Lot without risking his life", "להתפלל עבור לוט בלי לסכן את חייו", {torah:5,emunah:5,kehila:-5,zikaron:0}, "La prière est puissante, mais Avraham enseigne que parfois l'action est requise pour sauver un proche.", "Prayer is powerful, but Abraham teaches that sometimes action is needed to save a relative.", "התפילה חזקה, אבל אברהם מלמד שלפעמים נדרשת פעולה כדי להציל קרוב."),
    ]),
    D("Hachem veut détruire Sodome. Avraham négocie pour sauver la ville s'il y a des justes.", "Hashem wants to destroy Sodom. Abraham negotiates to save the city if there are righteous people.", "ה׳ רוצה להשמיד את סדום. אברהם מנהל משא ומתן להצלת העיר.", "Bereshit 18:23-33 • Midrash", [
      C("Plaider — « Le juge de toute la terre ne ferait-il pas justice ? »", "Plead — 'Shall not the Judge of all the earth do justice?'", "לטעון — ״השופט כל הארץ לא יעשה משפט?״", {torah:15,emunah:10,kehila:10,zikaron:10}, "Avraham négocie de 50 à 10 justes. C'est le premier plaidoyer pour la justice dans la Torah.", "Abraham negotiates from 50 to 10 righteous. This is the Torah's first plea for justice.", "אברהם מנהל משא ומתן מ-50 ל-10 צדיקים. זהו הטיעון הראשון למען צדק בתורה."),
      C("Accepter le décret divin sans questionner", "Accept the divine decree without questioning", "לקבל את הגזרה בלי לשאול", {torah:5,emunah:5,kehila:-10,zikaron:0}, "Accepter le décret est pieux, mais Hachem VOULAIT qu'Avraham plaide — c'est pourquoi Il lui a révélé Son plan.", "Accepting the decree is pious, but Hashem WANTED Abraham to plead — that's why He revealed His plan.", "קבלת הגזרה היא חסידות, אבל ה׳ רצה שאברהם יטען — לכן גילה לו את תוכניתו."),
    ]),
    D("Yaakov s'apprête à rencontrer Essav après 20 ans. Il a peur. Comment se préparer ?", "Jacob is about to meet Esau after 20 years. He's afraid. How to prepare?", "יעקב עומד לפגוש את עשו אחרי 20 שנה. הוא מפחד. איך להתכונן?", "Bereshit 32:4-22 • Rashi", [
      C("Triple stratégie : prière, cadeaux et préparation au combat", "Triple strategy: prayer, gifts, and preparing for battle", "אסטרטגיה משולשת: תפילה, מתנות והכנה למלחמה", {torah:15,emunah:10,kehila:10,zikaron:10}, "Rashi enseigne que Yaakov se prépara sur trois fronts — le modèle juif face au danger.", "Rashi teaches Jacob prepared on three fronts — the Jewish model for facing danger.", "רש״י מלמד שיעקב התכונן בשלושה חזיתות — המודל היהודי מול סכנה."),
      C("Fuir encore plus loin pour éviter la confrontation", "Flee further to avoid confrontation", "לברוח רחוק יותר כדי להימנע מעימות", {torah:0,emunah:-5,kehila:-5,zikaron:0}, "Fuir n'est pas une option — Hachem a dit à Yaakov de retourner en terre d'Israël.", "Fleeing isn't an option — Hashem told Jacob to return to the land of Israel.", "לברוח זה לא אפשרות — ה׳ אמר ליעקב לחזור לארץ ישראל."),
    ]),
    D("Yaakov lutte toute la nuit avec un ange mystérieux au gué du Yabbok.", "Jacob wrestles all night with a mysterious angel at the Jabbok ford.", "יעקב נאבק כל הלילה עם מלאך מסתורי במעבר יבוק.", "Bereshit 32:25-30 • Hullin 91a", [
      C("Lutter jusqu'à l'aube et exiger une bénédiction", "Fight until dawn and demand a blessing", "להילחם עד עלות השחר ולדרוש ברכה", {torah:10,emunah:15,kehila:5,zikaron:10}, "Yaakov reçoit le nom Yisrael — « celui qui lutte avec Dieu et les hommes et qui l'emporte ».", "Jacob receives the name Israel — 'one who struggles with God and men and prevails.'", "יעקב מקבל את השם ישראל — ״כי שרית עם אלוקים ועם אנשים ותוכל.״"),
      C("Abandonner le combat pour préserver ses forces", "Abandon the fight to preserve strength", "לוותר על הקרב כדי לשמור על כוחות", {torah:0,emunah:-5,kehila:0,zikaron:-5}, "Sans cette lutte, pas de nom Yisrael. Le peuple juif est défini par sa capacité à lutter et persévérer.", "Without this struggle, no name Israel. The Jewish people are defined by their ability to struggle and persevere.", "בלי מאבק זה, אין שם ישראל. עם ישראל מוגדר על ידי יכולתו להיאבק ולהתמיד."),
    ]),
    D("Yossef résiste à la femme de Potiphar qui tente de le séduire jour après jour.", "Joseph resists Potiphar's wife who tries to seduce him day after day.", "יוסף מתנגד לאשת פוטיפר שמנסה לפתות אותו יום אחר יום.", "Bereshit 39 • Sotah 36b", [
      C("Fuir en abandonnant son vêtement — résister coûte que coûte", "Flee leaving his garment behind — resist at all costs", "לברוח ולהשאיר את בגדו — להתנגד בכל מחיר", {torah:10,emunah:15,kehila:5,zikaron:15}, "Yossef est appelé « HaTsadik » pour cette résistance. Le Talmud dit qu'il a vu le visage de son père.", "Joseph is called 'HaTzaddik' for this resistance. The Talmud says he saw his father's face.", "יוסף נקרא ״הצדיק״ על התנגדות זו. התלמוד אומר שראה את דמות פני אביו."),
      C("Raisonner avec elle pour la convaincre d'arrêter", "Reason with her to convince her to stop", "לנסות לשכנע אותה להפסיק", {torah:5,emunah:0,kehila:0,zikaron:0}, "Yossef a essayé de raisonner mais elle persistait. Parfois la seule option est la fuite.", "Joseph tried to reason but she persisted. Sometimes the only option is to flee.", "יוסף ניסה לשכנע אבל היא התעקשה. לפעמים האפשרות היחידה היא לברוח."),
    ]),
    D("Hachem change le nom d'Avram en Avraham et de Saraï en Sarah. Pourquoi un changement de nom ?", "Hashem changes Avram's name to Abraham and Sarai's to Sarah. Why a name change?", "ה׳ משנה את שם אברם לאברהם ושרי לשרה. למה שינוי שם?", "Bereshit 17:5,15 • Berakhot 13a", [
      C("Le nom reflète la mission — père d'une multitude de nations", "The name reflects the mission — father of a multitude of nations", "השם משקף את השליחות — אב המון גויים", {torah:15,emunah:10,kehila:10,zikaron:5}, "Le Talmud (Berakhot 13a) : quiconque appelle Avraham « Avram » transgresse un commandement positif.", "The Talmud (Berakhot 13a): whoever calls Abraham 'Avram' violates a positive commandment.", "התלמוד (ברכות י״ג.): כל הקורא לאברהם ״אברם״ עובר על מצוות עשה."),
      C("C'est seulement symbolique, l'essentiel est dans les actes", "It's only symbolic, what matters is actions", "זה רק סמלי, העיקר במעשים", {torah:5,emunah:0,kehila:0,zikaron:0}, "Les noms ont un pouvoir réel dans la Torah. Le Arizal enseigne que le nom contient l'essence de l'âme.", "Names have real power in the Torah. The Arizal teaches that the name contains the soul's essence.", "לשמות יש כוח אמיתי בתורה. האריז״ל מלמד שהשם מכיל את מהות הנשמה."),
    ]),
  ],

  mitzrayim: [
    D("Les sages-femmes Shifra et Pouah reçoivent l'ordre de Pharaon de tuer les nouveau-nés hébreux.", "Midwives Shifra and Puah receive Pharaoh's order to kill Hebrew newborns.", "המיילדות שפרה ופועה מקבלות את פקודת פרעה להרוג תינוקות עבריים.", "Shemot 1:15-21 • Sotah 11b", [
      C("Désobéir secrètement et sauver les bébés", "Secretly disobey and save the babies", "לא לציית בסתר ולהציל את התינוקות", {torah:5,emunah:15,kehila:15,zikaron:10}, "Shifra et Pouah (Yokheved et Miriam) craignent Dieu plus que Pharaon. Hachem leur accorde des « maisons ».", "Shifra and Puah (Yocheved and Miriam) fear God more than Pharaoh. Hashem grants them 'houses.'", "שפרה ופועה (יוכבד ומרים) יראות ה׳ יותר מפרעה. ה׳ מעניק להן ״בתים.״"),
      C("Fuir l'Égypte pour éviter l'ordre", "Flee Egypt to avoid the order", "לברוח ממצרים", {torah:0,emunah:5,kehila:-10,zikaron:0}, "Fuir protège la conscience mais abandonne le peuple.", "Fleeing protects conscience but abandons the people.", "הבריחה מגינה על המצפון אבל נוטשת את העם."),
    ]),
    D("Face à la Mer Rouge, le peuple panique. L'armée égyptienne approche. Hachem dit : « Qu'ils avancent ! »", "At the Red Sea, the people panic. The Egyptian army approaches. Hashem says: 'Tell them to go forward!'", "מול ים סוף, העם בפאניקה. צבא מצרים מתקרב. ה׳ אומר: ״ויסעו!״", "Shemot 14:15 • Sotah 37a", [
      C("Avancer dans la mer comme Nahshon ben Aminadav", "Walk into the sea like Nahshon ben Aminadav", "ללכת אל הים כמו נחשון בן עמינדב", {torah:5,emunah:20,kehila:10,zikaron:15}, "Le Talmud (Sotah 37a) : Nahshon entra jusqu'aux narines — alors seulement la mer se fendit.", "The Talmud (Sotah 37a): Nahshon waded in up to his nostrils — only then the sea split.", "התלמוד (סוטה ל״ז.): נחשון נכנס עד שהמים הגיעו לאפו — ורק אז נקרע הים."),
      C("Organiser les tribus et prier ensemble", "Organize the tribes and pray together", "לארגן את השבטים ולהתפלל", {torah:10,emunah:5,kehila:5,zikaron:0}, "La prière a de la valeur, mais ici Hachem demande l'action. « Ce n'est pas le moment de prier ! »", "Prayer has value, but here Hashem demands action. 'This is not the time for prayer!'", "לתפילה יש ערך, אבל כאן ה׳ דורש מעשה. ״אין זה הזמן להתפלל!״"),
    ]),
    D("Au Sinaï, Hachem propose la Torah. Le peuple doit répondre.", "At Sinai, Hashem offers the Torah. The people must respond.", "בסיני, הקב״ה מציע את התורה. העם חייב לענות.", "Shemot 19:5-8 • Shabbat 88a", [
      C("« Naassé vénishma » — Nous ferons et nous comprendrons !", "'Naaseh v'Nishma' — We will do and understand!", "״נעשה ונשמע!״", {torah:20,emunah:15,kehila:10,zikaron:15}, "Le Talmud (Shabbat 88a) : 600 000 anges ont couronné chaque Juif. L'engagement précède la compréhension.", "The Talmud (Shabbat 88a): 600,000 angels crowned each Jew. Commitment precedes understanding.", "התלמוד (שבת פ״ח.): 600,000 מלאכים הכתירו כל יהודי. ההתחייבות קודמת להבנה."),
      C("Demander d'abord à lire la Torah", "Ask to read the Torah first", "לבקש לקרוא את התורה קודם", {torah:10,emunah:-10,kehila:0,zikaron:0}, "Les nations ont demandé « Qu'est-il écrit ? » et ont refusé. Israël a accepté par amour.", "The nations asked 'What's written?' and refused. Israel accepted out of love.", "האומות שאלו ״מה כתוב?״ וסירבו. ישראל קיבלו מאהבה."),
    ]),
    D("Moché tarde à descendre du Sinaï (40 jours). Le peuple demande un veau d'or. Vous êtes Aharon.", "Moses is late from Sinai (40 days). The people demand a golden calf. You are Aaron.", "משה מאחר מסיני (40 יום). העם דורש עגל זהב. אתם אהרן.", "Shemot 32 • Sanhedrin 7a", [
      C("Temporiser en demandant l'or des femmes", "Stall by asking for the women's gold", "לעכב על ידי בקשת זהב הנשים", {torah:-5,emunah:5,kehila:10,zikaron:10}, "Le Talmud défend Aharon : Hour fut tué pour s'être opposé. Les femmes refusèrent (Pirké de-Rabbi Eliézer 45).", "The Talmud defends Aaron: Hur was killed for opposing. The women refused (Pirkei de-Rabbi Eliezer 45).", "התלמוד מגן על אהרן: חור נהרג. הנשים סירבו (פרקי דרבי אליעזר מ״ה)."),
      C("S'opposer fermement au peuple", "Firmly oppose the people", "להתנגד בתוקף לעם", {torah:10,emunah:10,kehila:-15,zikaron:5}, "Courageux mais fatal — Hour a été tué. La Torah montre qu'il n'y a pas toujours de choix parfait.", "Brave but fatal — Hur was killed. The Torah shows there isn't always a perfect choice.", "אמיץ אבל קטלני — חור נהרג. התורה מראה שלא תמיד יש בחירה מושלמת."),
    ]),
    D("Les explorateurs (Méraglim) reviennent de Canaan. Dix sur douze rapportent que la terre est imprenable.", "The spies (Meraglim) return from Canaan. Ten of twelve report the land is unconquerable.", "המרגלים חוזרים מכנען. עשרה מתוך שנים עשר מדווחים שהארץ בלתי ניתנת לכיבוש.", "Bamidbar 13-14 • Sotah 35a", [
      C("Suivre Calev et Yehoshua : « Nous pouvons monter ! »", "Follow Caleb and Joshua: 'We can go up!'", "ללכת אחרי כלב ויהושע: ״עלה נעלה!״", {torah:10,emunah:20,kehila:5,zikaron:15}, "Calev et Yehoshua avaient confiance en Hachem. La génération du désert fut punie de 40 ans d'errance.", "Caleb and Joshua trusted in Hashem. The desert generation was punished with 40 years of wandering.", "כלב ויהושע בטחו בה׳. דור המדבר נענש ב-40 שנות נדודים."),
      C("Écouter la majorité : le danger est trop grand", "Listen to the majority: the danger is too great", "לשמוע לרוב: הסכנה גדולה מדי", {torah:0,emunah:-15,kehila:5,zikaron:-5}, "La majorité avait tort. Le Talmud enseigne que la majorité ne détermine pas la vérité spirituelle.", "The majority was wrong. The Talmud teaches that the majority doesn't determine spiritual truth.", "הרוב טעה. התלמוד מלמד שהרוב לא קובע את האמת הרוחנית."),
    ]),
    D("Korah se révolte contre Moché : « Toute la communauté est sainte ! Pourquoi t'élèves-tu au-dessus ? »", "Korah rebels against Moses: 'The whole community is holy! Why do you raise yourself above?'", "קורח מתמרד נגד משה: ״כל העדה כולם קדושים! מדוע תתנשאו?״", "Bamidbar 16 • Sanhedrin 110a", [
      C("Défendre l'autorité de Moché — choisie par Hachem", "Defend Moses' authority — chosen by Hashem", "להגן על סמכותו של משה — שנבחר על ידי ה׳", {torah:15,emunah:10,kehila:5,zikaron:10}, "La révolte de Korah était motivée par la jalousie. La Mishna (Avot 5:17) : dispute pas au nom du Ciel.", "Korah's revolt was motivated by jealousy. The Mishnah (Avot 5:17): a dispute not for the sake of Heaven.", "מרד קורח היה מונע מקנאה. המשנה (אבות ה:יז): מחלוקת שלא לשם שמים."),
      C("Écouter Korah — la démocratie est importante", "Listen to Korah — democracy matters", "לשמוע לקורח — דמוקרטיה חשובה", {torah:-5,emunah:-10,kehila:5,zikaron:-5}, "Korah utilisait un argument populiste. La terre s'ouvre et l'engloutit — signe divin clair.", "Korah used a populist argument. The earth opens and swallows him — a clear divine sign.", "קורח השתמש בטיעון פופוליסטי. האדמה נפתחה ובלעה אותו — אות אלוקי ברור."),
    ]),
    D("Miriam parle contre Moché au sujet de sa femme koushite. Hachem la frappe de tsaraat (lèpre).", "Miriam speaks against Moses about his Cushite wife. Hashem strikes her with tzaraat (leprosy).", "מרים מדברת נגד משה בעניין אשתו הכושית. ה׳ מכה אותה בצרעת.", "Bamidbar 12 • Sifrei", [
      C("Attendre et prier pour sa guérison comme Moché", "Wait and pray for her healing like Moses", "לחכות ולהתפלל לרפואתה כמו משה", {torah:10,emunah:10,kehila:15,zikaron:10}, "Moché prie : « Hachem, guéris-la ! » (El na refa na la). Le plus court prière de la Torah.", "Moses prays: 'Please, God, heal her!' (El na refa na la). The shortest prayer in the Torah.", "משה מתפלל: ״אל נא רפא נא לה!״ התפילה הקצרה ביותר בתורה."),
      C("Laisser la punition suivre son cours naturel", "Let the punishment run its natural course", "לתת לעונש לרוץ את מהלכו הטבעי", {torah:5,emunah:5,kehila:-10,zikaron:0}, "La punition enseigne la gravité du Lashon Hara (médisance). Mais Moché montre que prier pour autrui est essentiel.", "The punishment teaches the gravity of Lashon Hara (gossip). But Moses shows praying for others is essential.", "העונש מלמד את חומרת לשון הרע. אבל משה מראה שלהתפלל עבור אחרים הוא חיוני."),
    ]),
    D("Moché frappe le rocher au lieu de lui parler. Hachem le punit : il n'entrera pas en Terre d'Israël.", "Moses strikes the rock instead of speaking to it. Hashem punishes him: he won't enter the Land.", "משה מכה בסלע במקום לדבר אליו. ה׳ מעניש: הוא לא ייכנס לארץ.", "Bamidbar 20:7-13 • Rambam Shmoneh Perakim 4", [
      C("Accepter le décret avec humilité — même Moché fait des erreurs", "Accept the decree with humility — even Moses makes mistakes", "לקבל את הגזרה בענווה — גם משה טועה", {torah:15,emunah:10,kehila:5,zikaron:15}, "Le Rambam débat la nature exacte de la faute. Mais l'enseignement est clair : nul n'est au-dessus de la loi divine.", "The Rambam debates the exact nature of the sin. But the teaching is clear: none is above divine law.", "הרמב״ם דן במהות החטא. אבל הלימוד ברור: אף אחד לא מעל הדין האלוקי."),
      C("Plaider pour entrer malgré tout en Terre d'Israël", "Plead to enter the Land of Israel anyway", "לבקש להיכנס לארץ למרות הכל", {torah:5,emunah:5,kehila:0,zikaron:5}, "Moché a effectivement supplié 515 fois (Vaethanan). Hachem dit : « Assez ! Ne M'en parle plus. »", "Moses did plead 515 times (Vaetchanan). Hashem says: 'Enough! Don't speak to Me about this again.'", "משה אכן התחנן 515 פעם (ואתחנן). ה׳ אומר: ״רב לך! אל תוסף דבר אלי.״"),
    ]),
    D("Le peuple se plaint de la manne : « Nous nous souvenons du poisson en Égypte ! » Que répondez-vous ?", "The people complain about manna: 'We remember the fish in Egypt!' What do you answer?", "העם מתלונן על המן: ״זכרנו את הדגה במצרים!״ מה אתם עונים?", "Bamidbar 11:5 • Yoma 75a", [
      C("Enseigner la gratitude — la manne est un miracle quotidien", "Teach gratitude — the manna is a daily miracle", "ללמד הכרת הטוב — המן הוא נס יומיומי", {torah:15,emunah:10,kehila:10,zikaron:5}, "Le Talmud (Yoma 75a) : la manne avait le goût de tout ce qu'on désirait. La plainte révélait un manque de foi.", "The Talmud (Yoma 75a): the manna tasted like anything desired. The complaint revealed lack of faith.", "התלמוד (יומא ע״ה.): המן טעם ככל מה שרצו. התלונה חשפה חוסר אמונה."),
      C("Comprendre la frustration — la liberté est difficile", "Understand the frustration — freedom is hard", "להבין את התסכול — חירות זה קשה", {torah:5,emunah:0,kehila:10,zikaron:0}, "L'empathie est juste, mais le Midrash enseigne que la plainte masquait un rejet de la Torah.", "Empathy is fair, but the Midrash teaches the complaint masked a rejection of Torah.", "האמפתיה צודקת, אבל המדרש מלמד שהתלונה הסתירה דחייה של התורה."),
    ]),
  ],

  eretz: [
    D("Yehoshua envoie des espions à Jéricho. Rahav cache les espions.", "Joshua sends spies to Jericho. Rahab hides them.", "יהושע שולח מרגלים ליריחו. רחב מחביאה אותם.", "Yehoshua 2 • Meguilah 14b", [
      C("Lui faire confiance et honorer son aide", "Trust her and honor her help", "לסמוך עליה ולכבד את עזרתה", {torah:5,emunah:10,kehila:15,zikaron:5}, "Le Talmud : Rahav s'est convertie et a épousé Yehoshua. Des prophètes descendront d'elle !", "The Talmud: Rahab converted and married Joshua. Prophets would descend from her!", "התלמוד: רחב התגיירה ונישאה ליהושע. מצאצאיה יצאו נביאים!"),
      C("Se méfier — trouver une autre voie", "Be cautious — find another way", "לחשוד — למצוא דרך אחרת", {torah:5,emunah:-5,kehila:-5,zikaron:0}, "Prudence compréhensible, mais Hachem avait placé Rahav sur leur chemin.", "Understandable caution, but Hashem placed Rahab in their path.", "זהירות מובנת, אבל ה׳ שם את רחב בדרכם."),
    ]),
    D("Devorah la prophétesse juge Israël. Barak refuse de partir en guerre sans elle.", "Deborah the prophetess judges Israel. Barak refuses to go to war without her.", "דבורה הנביאה שופטת. ברק מסרב לצאת למלחמה בלעדיה.", "Shoftim 4-5 • Meguilah 14a", [
      C("Devorah accompagne et inspire l'armée", "Deborah accompanies and inspires the army", "דבורה מלווה ומעוררת השראה", {torah:5,emunah:10,kehila:15,zikaron:10}, "Devorah est l'une des 7 prophétesses (Meguilah 14a). Son Cantique est parmi les plus beaux de la Torah.", "Deborah is one of the 7 prophetesses (Meguilah 14a). Her Song is among the Torah's most beautiful.", "דבורה אחת מ-7 הנביאות. שירתה מהיפים ביותר בתורה."),
      C("Envoyer Barak seul avec la bénédiction divine", "Send Barak alone with divine blessing", "לשלוח את ברק לבדו עם ברכת ה׳", {torah:5,emunah:5,kehila:0,zikaron:0}, "Devorah prévient : « La gloire sera pour une femme. » Yaël accomplira la prophétie.", "Deborah warns: 'The glory will go to a woman.' Yael will fulfill the prophecy.", "דבורה מזהירה: ״התפארת תהיה לאישה.״ יעל תגשים את הנבואה."),
    ]),
    D("Gidéon doit affronter les Midyanites avec seulement 300 hommes contre des milliers.", "Gideon must face the Midianites with only 300 men against thousands.", "גדעון צריך להתמודד עם המדיינים עם 300 איש בלבד מול אלפים.", "Shoftim 7 • Berakhot 6b", [
      C("Faire confiance au plan d'Hachem avec les 300", "Trust Hashem's plan with the 300", "לבטוח בתוכנית ה׳ עם ה-300", {torah:5,emunah:20,kehila:10,zikaron:10}, "Hachem réduit l'armée pour que la victoire soit clairement divine. Les 300 utilisent des torches et des shofars.", "Hashem reduces the army so victory is clearly divine. The 300 use torches and shofars.", "ה׳ מצמצם את הצבא כדי שהניצחון יהיה בבירור אלוקי. ה-300 משתמשים בלפידים ושופרות."),
      C("Recruter plus de soldats en secret", "Secretly recruit more soldiers", "לגייס יותר חיילים בסתר", {torah:0,emunah:-10,kehila:5,zikaron:-5}, "Hachem a spécifiquement réduit les troupes. Ajouter des hommes contredirait l'ordre divin.", "Hashem specifically reduced the troops. Adding men would contradict the divine order.", "ה׳ צמצם במיוחד את הכוחות. להוסיף אנשים סותר את הצו האלוקי."),
    ]),
    D("Shimshon (Samson) possède une force surnaturelle. Les Philistins envoient Delilah pour découvrir son secret.", "Samson has supernatural strength. The Philistines send Delilah to discover his secret.", "שמשון בעל כוח על-טבעי. הפלשתים שולחים את דלילה לגלות את סודו.", "Shoftim 16 • Sotah 9b", [
      C("Garder le secret du nazir à tout prix", "Guard the Nazirite secret at all costs", "לשמור על סוד הנזיר בכל מחיר", {torah:10,emunah:15,kehila:5,zikaron:10}, "Le Talmud (Sotah 9b) : Shimshon a suivi ses yeux, il fut puni par ses yeux. La leçon est la discipline personnelle.", "The Talmud (Sotah 9b): Samson followed his eyes, he was punished through his eyes. The lesson is personal discipline.", "התלמוד (סוטה ט:): שמשון הלך אחרי עיניו, נענש בעיניו. הלקח — משמעת עצמית."),
      C("Faire confiance à Delilah par amour", "Trust Delilah out of love", "לבטוח בדלילה מתוך אהבה", {torah:-5,emunah:-10,kehila:-5,zikaron:5}, "L'amour aveugle est dangereux. Le Midrash enseigne que la passion non maîtrisée détruit même les plus forts.", "Blind love is dangerous. The Midrash teaches uncontrolled passion destroys even the strongest.", "אהבה עיוורת מסוכנת. המדרש מלמד שתשוקה בלתי מרוסנת הורסת גם את החזקים."),
    ]),
    D("Ruth la Moabite décide de suivre sa belle-mère Naomi en terre d'Israël après la mort de son mari.", "Ruth the Moabite decides to follow her mother-in-law Naomi to Israel after her husband's death.", "רות המואביה מחליטה ללכת אחרי חמותה נעמי לארץ ישראל.", "Ruth 1:16 • Ruth Rabba", [
      C("« Ton peuple est mon peuple, ton Dieu est mon Dieu »", "'Your people are my people, your God is my God'", "״עמך עמי ואלוקיך אלוקי״", {torah:15,emunah:15,kehila:15,zikaron:10}, "Ruth devient l'ancêtre du roi David et donc du Machia'h. Sa conversion est le modèle pour tous les guérim.", "Ruth becomes ancestor of King David and thus the Messiah. Her conversion is the model for all converts.", "רות הופכת לאם המלך דוד ומשיח. גיורה הוא המודל לכל הגרים."),
      C("Retourner à Moab comme Orpah", "Return to Moab like Orpah", "לחזור למואב כמו ערפה", {torah:-5,emunah:-10,kehila:-10,zikaron:-5}, "Orpah retourne aux idoles. Le Midrash dit que de sa lignée naîtra Goliath — l'ennemi d'Israël.", "Orpah returns to idols. The Midrash says from her line Goliath would be born — Israel's enemy.", "ערפה חוזרת לעבודה זרה. המדרש אומר שמשושלתה ייוולד גוליית — אויב ישראל."),
    ]),
    D("Le prophète Shmouel doit oindre un nouveau roi. Hachem l'envoie chez Yishai, à Bethléem.", "The prophet Samuel must anoint a new king. Hashem sends him to Jesse in Bethlehem.", "שמואל הנביא צריך למשוח מלך חדש. ה׳ שולח אותו לישי בבית לחם.", "Shmuel I 16 • Berakhot 58a", [
      C("Choisir David le plus jeune, le berger — comme Hachem l'indique", "Choose David the youngest, the shepherd — as Hashem indicates", "לבחור בדוד הצעיר, הרועה — כפי שה׳ מורה", {torah:15,emunah:15,kehila:5,zikaron:10}, "« L'homme regarde les yeux, Hachem regarde le cœur » (Shmuel I 16:7). David sera le plus grand roi.", "'Man looks at the eyes, Hashem looks at the heart' (I Samuel 16:7). David will be the greatest king.", "״האדם יראה לעיניים וה׳ יראה ללבב.״ דוד יהיה המלך הגדול ביותר."),
      C("Choisir Eliav l'aîné — il a l'apparence d'un roi", "Choose Eliab the eldest — he looks like a king", "לבחור באליאב הבכור — הוא נראה כמו מלך", {torah:0,emunah:-10,kehila:5,zikaron:0}, "Hachem rejette les apparences. Le leadership vient du cœur, pas de la stature.", "Hashem rejects appearances. Leadership comes from the heart, not stature.", "ה׳ דוחה את המראה החיצוני. מנהיגות באה מהלב, לא מהקומה."),
    ]),
  ],

  melakhim: [
    D("Le peuple veut un roi « comme les nations ». Shmouel prévient des dangers.", "The people want a king 'like the nations.' Samuel warns of the dangers.", "העם רוצה מלך ״ככל הגויים.״ שמואל מזהיר.", "Shmuel I 8 • Sanhedrin 20b", [
      C("Accepter et oindre un roi", "Accept and anoint a king", "לקבל ולמשוח מלך", {torah:5,emunah:-5,kehila:10,zikaron:10}, "Le Rambam (Hilkhot Melakhim 1:1) : l'institution du roi est une mitzvah — mais le Talmud débat.", "The Rambam: appointing a king is a mitzvah — but the Talmud debates.", "הרמב״ם: מינוי מלך הוא מצווה — אך התלמוד דן."),
      C("Insister : seul Hachem est Roi", "Insist: only Hashem is King", "לעמוד: רק ה׳ הוא מלך", {torah:10,emunah:15,kehila:-5,zikaron:5}, "Hachem dit à Shmouel : « C'est Moi qu'ils ont rejeté » (Shmuel I 8:7).", "Hashem tells Samuel: 'It is Me they have rejected' (I Samuel 8:7).", "ה׳ אומר לשמואל: ״כי אותי מאסו.״"),
    ]),
    D("Le roi Shlomo doit juger : deux femmes revendiquent le même bébé.", "King Solomon must judge: two women claim the same baby.", "שלמה המלך צריך לשפוט: שתי נשים טוענות לאותו תינוק.", "Melakhim I 3:16-28", [
      C("Menacer de couper l'enfant en deux", "Threaten to cut the child in two", "לאיים לחתוך את הילד לשניים", {torah:15,emunah:5,kehila:10,zikaron:15}, "La vraie mère renonce. Le Midrash dit que cet épisode établit la justice royale.", "The real mother gives up. The Midrash says this established royal justice.", "האם האמיתית ויתרה. המדרש אומר שזה ביסס את הצדק המלכותי."),
      C("Enquêter longuement et chercher des témoins", "Investigate at length and find witnesses", "לחקור ולחפש עדים", {torah:10,emunah:0,kehila:5,zikaron:0}, "Sans témoins le cas est insoluble. La sagesse de Shlomo était un don divin unique.", "Without witnesses the case is unsolvable. Solomon's wisdom was a unique divine gift.", "בלי עדים המקרה בלתי פתיר. חכמת שלמה הייתה מתנה אלוקית."),
    ]),
    D("Eliyahou confronte 450 prophètes de Baal au Mont Carmel. Le peuple hésite entre deux voies.", "Elijah confronts 450 prophets of Baal at Mount Carmel. The people hesitate between two paths.", "אליהו מתעמת עם 450 נביאי הבעל בהר הכרמל. העם מהסס.", "Melakhim I 18 • Berakhot 9b", [
      C("« Jusqu'à quand hésiterez-vous ? Si Hachem est Dieu — suivez-Le ! »", "'How long will you hesitate? If Hashem is God — follow Him!'", "״עד מתי אתם פוסחים על שתי הסעיפים? אם ה׳ הוא האלוקים — לכו אחריו!״", {torah:15,emunah:20,kehila:10,zikaron:10}, "Le feu descend du ciel et consume le sacrifice d'Eliyahou. Le peuple crie : « Hachem, c'est Lui le Dieu ! »", "Fire descends from heaven consuming Elijah's sacrifice. The people cry: 'Hashem, He is God!'", "אש יורדת מהשמים ואוכלת את קרבן אליהו. העם צועק: ״ה׳ הוא האלוקים!״"),
      C("Proposer un compromis religieux avec les prêtres de Baal", "Propose a religious compromise with the Baal priests", "להציע פשרה דתית עם כוהני הבעל", {torah:-10,emunah:-15,kehila:5,zikaron:-5}, "Le monothéisme ne se négocie pas. L'épisode du Carmel prouve qu'il n'y a pas de compromis avec l'idolâtrie.", "Monotheism is non-negotiable. Carmel proves there's no compromise with idolatry.", "האמונה באל אחד אינה ניתנת למשא ומתן. הכרמל מוכיח: אין פשרה עם עבודה זרה."),
    ]),
    D("Le roi Hizkiyahou est malade. Le prophète Yeshayahou lui dit qu'il va mourir.", "King Hezekiah is ill. The prophet Isaiah tells him he will die.", "המלך חזקיהו חולה. ישעיהו הנביא אומר לו שימות.", "Melakhim II 20 • Berakhot 10a", [
      C("Prier avec ferveur — « Même si une épée est sur ton cou, ne cesse pas de prier »", "Pray fervently — 'Even if a sword is on your neck, don't stop praying'", "להתפלל בכל הכוח — ״אפילו חרב חדה על צווארך, אל תמנע מן הרחמים״", {torah:10,emunah:20,kehila:5,zikaron:10}, "Hizkiyahou tourne son visage vers le mur et prie. Hachem lui accorde 15 années de plus.", "Hezekiah turns his face to the wall and prays. Hashem grants him 15 more years.", "חזקיהו מפנה את פניו אל הקיר ומתפלל. ה׳ מוסיף לו 15 שנה."),
      C("Accepter le décret prophétique comme final", "Accept the prophetic decree as final", "לקבל את הגזרה הנבואית כסופית", {torah:5,emunah:0,kehila:0,zikaron:5}, "Le Talmud (Berakhot 10a) enseigne que le décret peut être annulé par la prière sincère.", "The Talmud (Berakhot 10a) teaches the decree can be annulled by sincere prayer.", "התלמוד (ברכות י.) מלמד שהגזרה יכולה להתבטל בתפילה כנה."),
    ]),
    D("Après la mort de Shlomo, Rehavam son fils doit choisir comment régner.", "After Solomon's death, his son Rehoboam must choose how to rule.", "אחרי מות שלמה, רחבעם בנו צריך לבחור איך לשלוט.", "Melakhim I 12 • Sanhedrin 101b", [
      C("Écouter les anciens : alléger la charge du peuple", "Listen to the elders: lighten the people's burden", "לשמוע לזקנים: להקל את עול העם", {torah:15,emunah:5,kehila:15,zikaron:10}, "Les anciens conseillent la sagesse. Malheureusement Rehavam écoute les jeunes — et le royaume se divise.", "The elders advise wisdom. Unfortunately Rehoboam listens to the youth — and the kingdom splits.", "הזקנים מייעצים בחכמה. לצערנו רחבעם שומע לצעירים — והממלכה מתפלגת."),
      C("Montrer sa force — « Mon petit doigt est plus gros que le dos de mon père »", "Show strength — 'My little finger is thicker than my father's waist'", "להראות כוח — ״קטני עבה ממתני אבי״", {torah:-5,emunah:-5,kehila:-15,zikaron:5}, "L'arrogance de Rehavam provoque la division en deux royaumes. La fin de l'unité d'Israël.", "Rehoboam's arrogance causes the split into two kingdoms. The end of Israel's unity.", "יהירותו של רחבעם גורמת לפילוג לשתי ממלכות. סוף אחדות ישראל."),
    ]),
  ],

  galut_bavel: [
    D("Au bord des fleuves de Babylone, les capteurs demandent aux Lévites de chanter les chants du Temple.", "By Babylon's rivers, captors ask the Levites to sing Temple songs.", "על נהרות בבל, השובים מבקשים מהלויים לשיר שירי המקדש.", "Tehillim 137 • Guittin 58a", [
      C("Refuser : « Comment chanter en terre étrangère ? »", "Refuse: 'How can we sing on foreign soil?'", "לסרב: ״איך נשיר על אדמת נכר?״", {torah:10,emunah:15,kehila:5,zikaron:20}, "Les Lévites se coupent les pouces plutôt que de jouer. Ce refus préserve la sainteté.", "The Levites cut off their thumbs rather than play. This refusal preserves holiness.", "הלויים חותכים את אגודליהם. סירוב זה שומר על הקדושה."),
      C("Chanter pour garder la mémoire vivante", "Sing to keep the memory alive", "לשיר כדי לשמור על הזיכרון", {torah:5,emunah:5,kehila:10,zikaron:5}, "Maintenir la tradition est vital, mais le chant sacré dans un banquet païen profane sa sainteté.", "Keeping tradition alive matters, but sacred songs at a pagan banquet profane their holiness.", "שמירה על המסורת חשובה, אבל שירי קודש במשתה פגאני מחללים את קדושתם."),
    ]),
    D("Daniel refuse la nourriture du roi. Ses amis sont jetés dans la fournaise pour refus d'idolâtrie.", "Daniel refuses the king's food. His friends are thrown into the furnace for refusing idolatry.", "דניאל מסרב לאוכל המלך. חבריו מושלכים לכבשן על סירוב לעבודה זרה.", "Daniel 1, 3 • Sanhedrin 93a", [
      C("Résister publiquement — Kiddoush Hachem", "Resist publicly — Kiddush Hashem", "להתנגד בפומבי — קידוש ה׳", {torah:10,emunah:20,kehila:10,zikaron:15}, "Kiddoush Hachem — sanctification du Nom. Ils sortent vivants. Même Nabuchodonosor reconnaît leur Dieu.", "Kiddush Hashem — sanctification of the Name. They emerge alive. Even Nebuchadnezzar acknowledges their God.", "קידוש ה׳. הם יוצאים חיים. אפילו נבוכדנצר מכיר באלוקיהם."),
      C("Résister discrètement pour survivre et enseigner", "Resist quietly to survive and teach", "להתנגד בשקט כדי לשרוד וללמד", {torah:5,emunah:5,kehila:5,zikaron:0}, "Le Rambam distingue : face à l'idolâtrie publique, le martyre est requis.", "The Rambam distinguishes: facing public idolatry, martyrdom is required.", "הרמב״ם מבחין: מול עבודה זרה בפומבי, נדרשת מסירות נפש."),
    ]),
    D("Ezra le scribe organise le retour à Jérusalem. Beaucoup de Juifs préfèrent rester à Babylone.", "Ezra the scribe organizes the return to Jerusalem. Many Jews prefer to stay in Babylon.", "עזרא הסופר מארגן את השיבה לירושלים. יהודים רבים מעדיפים להישאר בבבל.", "Ezra 1-2 • Kiddushin 69b", [
      C("Monter à Jérusalem — reconstruire le Temple", "Go up to Jerusalem — rebuild the Temple", "לעלות לירושלים — לבנות מחדש את המקדש", {torah:15,emunah:15,kehila:10,zikaron:15}, "Seulement 42 360 Juifs montent. Le Talmud regrette que la majorité soit restée en exil.", "Only 42,360 Jews go up. The Talmud regrets that the majority stayed in exile.", "רק 42,360 יהודים עולים. התלמוד מצטער שהרוב נשאר בגלות."),
      C("Rester à Babylone pour maintenir les yeshivot", "Stay in Babylon to maintain the yeshivot", "להישאר בבבל כדי לשמור על הישיבות", {torah:10,emunah:-5,kehila:5,zikaron:-5}, "Les yeshivot de Babylone seront effectivement essentielles (Talmud Bavli). Mais le retour à Sion prime.", "Babylonian yeshivot would indeed be essential (Bavli). But returning to Zion takes priority.", "ישיבות בבל אכן יהיו חיוניות (תלמוד בבלי). אבל השיבה לציון קודמת."),
    ]),
    D("Esther doit révéler sa judéité au roi Ahashvérosh pour sauver son peuple de Haman.", "Esther must reveal her Jewishness to King Ahasuerus to save her people from Haman.", "אסתר צריכה לגלות את יהדותה למלך אחשוורוש כדי להציל את עמה מהמן.", "Esther 4-7 • Meguilah 15a", [
      C("Risquer sa vie et entrer chez le roi sans y être conviée", "Risk her life and approach the king uninvited", "לסכן את חייה ולהיכנס למלך ללא הזמנה", {torah:5,emunah:15,kehila:20,zikaron:15}, "Esther jeûne 3 jours puis entre chez le roi. « Si je péris, je péris » — le courage suprême.", "Esther fasts 3 days then approaches the king. 'If I perish, I perish' — supreme courage.", "אסתר צמה 3 ימים ונכנסת למלך. ״וכאשר אבדתי אבדתי״ — אומץ עליון."),
      C("Agir en secret par des intermédiaires", "Act secretly through intermediaries", "לפעול בסתר דרך מתווכים", {torah:5,emunah:0,kehila:5,zikaron:0}, "Mordekhaï dit : « Si tu te tais, le salut viendra d'ailleurs, mais toi et la maison de ton père périrez. »", "Mordechai says: 'If you stay silent, salvation will come from elsewhere, but you and your father's house will perish.'", "מרדכי אומר: ״אם תחרישי, רווח והצלה יעמוד מאחר, ואת ובית אביך תאבדו.״"),
    ]),
  ],

  bayit_sheni: [
    D("Les Maccabées ont libéré le Temple. Une seule fiole d'huile pour un jour. La Ménorah doit brûler huit jours.", "The Maccabees liberated the Temple. One flask of oil for one day. The Menorah must burn eight days.", "המכבים שחררו את המקדש. פך שמן ליום אחד. המנורה צריכה לדלוק שמונה ימים.", "Shabbat 21b", [
      C("Allumer avec foi — Hachem pourvoira", "Light it with faith — Hashem will provide", "להדליק באמונה — ה׳ ידאג", {torah:5,emunah:20,kehila:10,zikaron:15}, "Le miracle de Hanouka : l'huile brûle 8 jours ! Le premier jour aussi était miraculeux — l'acte de foi.", "The Hanukkah miracle: oil burns 8 days! The first day was also miraculous — the act of faith.", "נס חנוכה: השמן דלק 8 ימים! גם היום הראשון היה נס — מעשה האמונה."),
      C("Rationner l'huile — 1/8 par jour", "Ration the oil — 1/8 per day", "לחסוך בשמן — 1/8 ליום", {torah:10,emunah:-5,kehila:0,zikaron:0}, "Le Beit Yossef pose cette question. Mais la Halakha requiert une flamme pleine. La foi n'est pas du calcul.", "The Beit Yosef asks this question. But Halakhah requires a full flame. Faith is not calculation.", "הבית יוסף שואל. אבל ההלכה דורשת להבה מלאה. אמונה היא לא חישוב."),
    ]),
    D("Hillel et Shammaï débattent : enseigner à tous (Hillel) ou aux méritants (Shammaï) ?", "Hillel and Shammai debate: teach everyone (Hillel) or only the worthy (Shammai)?", "הלל ושמאי מתווכחים: ללמד את כולם (הלל) או רק ראויים (שמאי)?", "Avot 1:12 • Shabbat 31a", [
      C("Hillel : enseigner à tous, avec patience", "Hillel: teach everyone, with patience", "הלל: ללמד את כולם, בסבלנות", {torah:15,emunah:5,kehila:15,zikaron:10}, "La Halakha suit Hillel. « Ce qui t'est haïssable, ne le fais pas à autrui — c'est toute la Torah. »", "Halakhah follows Hillel. 'What is hateful to you, don't do to others — that's the whole Torah.'", "ההלכה כהלל. ״מה ששנוא עליך אל תעשה לחברך — זו כל התורה כולה.״"),
      C("Shammaï : exiger rigueur et mérite", "Shammai: demand rigor and merit", "שמאי: לדרוש קפדנות", {torah:10,emunah:5,kehila:-10,zikaron:5}, "La rigueur a sa place. Les paroles de Shammaï et Hillel sont toutes deux « du Dieu vivant » (Erouvin 13b).", "Rigor has its place. Both Shammai's and Hillel's words are 'of the living God' (Eruvin 13b).", "לקפדנות יש מקום. דברי שמאי והלל הם ״דברי אלוקים חיים״ (עירובין י״ג:)."),
    ]),
    D("Hérode le Grand reconstruit magnifiquement le Temple, mais c'est un roi cruel et illégitime.", "Herod the Great magnificently rebuilds the Temple, but he's a cruel and illegitimate king.", "הורדוס בונה מחדש את המקדש בפאר, אבל הוא מלך אכזרי ולא לגיטימי.", "Bava Batra 4a • Flavius Josèphe", [
      C("Accepter le Temple embelli — l'œuvre dépasse l'homme", "Accept the beautified Temple — the work transcends the man", "לקבל את המקדש המפואר — היצירה גדולה מהאדם", {torah:10,emunah:5,kehila:10,zikaron:10}, "Le Talmud (Bava Batra 4a) : « Celui qui n'a pas vu le Temple d'Hérode n'a pas vu un bel édifice. »", "The Talmud (Bava Batra 4a): 'He who has not seen Herod's Temple has never seen a beautiful building.'", "התלמוד (בבא בתרא ד.): ״מי שלא ראה בניין הורדוס, לא ראה בניין יפה מימיו.״"),
      C("Rejeter l'œuvre d'un tyran usurpateur", "Reject the work of a tyrant usurper", "לדחות את יצירת עריץ ומתחזה", {torah:5,emunah:5,kehila:-5,zikaron:5}, "Position légitime, mais les Sages ont accepté le Temple. La sainteté du lieu transcende le bâtisseur.", "Legitimate position, but the Sages accepted the Temple. The site's holiness transcends the builder.", "עמדה לגיטימית, אבל החכמים קיבלו את המקדש. קדושת המקום גדולה מהבנאי."),
    ]),
    D("La haine gratuite (sinat hinam) ronge la société juive. Kamtsa et Bar Kamtsa — l'humiliation qui mène à la destruction.", "Baseless hatred (sinat chinam) corrodes Jewish society. Kamtza and Bar Kamtza — humiliation leading to destruction.", "שנאת חינם מכרסמת את החברה. קמצא ובר קמצא — השפלה שמובילה לחורבן.", "Guittin 55b-56a • Yoma 9b", [
      C("Intervenir publiquement contre l'humiliation de Bar Kamtsa", "Publicly intervene against Bar Kamtza's humiliation", "להתערב בפומבי נגד השפלת בר קמצא", {torah:15,emunah:5,kehila:20,zikaron:15}, "Le Talmud (Yoma 9b) : le 2e Temple fut détruit à cause de la haine gratuite. Intervenir aurait tout changé.", "The Talmud (Yoma 9b): the 2nd Temple was destroyed because of baseless hatred. Intervening would have changed everything.", "התלמוד (יומא ט:): בית שני חרב בגלל שנאת חינם. להתערב היה משנה הכל."),
      C("Ne pas s'en mêler — c'est une affaire privée", "Don't get involved — it's a private matter", "לא להתערב — זה עניין פרטי", {torah:-5,emunah:0,kehila:-15,zikaron:5}, "Le silence des rabbins présents au banquet a été une faute grave. Le Talmud les blâme explicitement.", "The silence of the rabbis present at the banquet was a grave fault. The Talmud explicitly blames them.", "שתיקת הרבנים שנכחו הייתה חטא חמור. התלמוד מאשים אותם במפורש."),
    ]),
  ],

  mishna_talmud: [
    D("Après la destruction du Temple (70), Rabbi Yohanan ben Zakkaï doit sauver l'essentiel.", "After the Temple's destruction (70 CE), Rabbi Yochanan ben Zakkai must save what matters.", "אחרי חורבן הבית, ר׳ יוחנן בן זכאי צריך להציל את העיקר.", "Guittin 56b", [
      C("« Donne-moi Yavné et ses Sages »", "'Give me Yavneh and its scholars'", "״תן לי יבנה וחכמיה״", {torah:20,emunah:10,kehila:10,zikaron:15}, "Le choix qui a sauvé le judaïsme. La Torah est le Temple portatif en exil.", "The choice that saved Judaism. The Torah is the portable Temple in exile.", "הבחירה שהצילה את היהדות. התורה היא בית המקדש הנייד בגלות."),
      C("Demander la préservation du Temple", "Ask to preserve the Temple", "לבקש לשמור על המקדש", {torah:5,emunah:10,kehila:0,zikaron:5}, "Le Temple est irremplaçable, mais les Romains ne l'auraient pas accordé.", "The Temple is irreplaceable, but the Romans wouldn't have granted it.", "בית המקדש בלתי חליף, אבל הרומאים לא היו מסכימים."),
    ]),
    D("Rabbi Akiva enseigne en secret sous l'occupation romaine, au péril de sa vie.", "Rabbi Akiva teaches in secret under Roman occupation, risking his life.", "רבי עקיבא מלמד בסתר תחת הכיבוש הרומי, תוך סיכון חייו.", "Berakhot 61b", [
      C("Continuer d'enseigner publiquement", "Continue teaching publicly", "להמשיך ללמד בפומבי", {torah:20,emunah:15,kehila:10,zikaron:15}, "Rabbi Akiva : Israël sans Torah est comme un poisson sans eau. Il meurt en récitant le Shéma, sourire aux lèvres.", "Rabbi Akiva: Israel without Torah is like fish without water. He dies reciting the Shema, with a smile.", "רבי עקיבא: ישראל בלי תורה כדג בלי מים. מת בקריאת שמע — עם חיוך."),
      C("Enseigner dans les cavernes pour survivre", "Teach in caves to survive", "ללמד במערות כדי לשרוד", {torah:15,emunah:5,kehila:10,zikaron:5}, "Rabbi Shimon bar Yohaï se cachera 13 ans et composera (selon la tradition) le Zohar.", "Rabbi Shimon bar Yochai will hide 13 years and compose (by tradition) the Zohar.", "ר׳ שמעון בר יוחאי יסתתר 13 שנה ויחבר (לפי המסורת) את הזוהר."),
    ]),
    D("Les 24 000 élèves de Rabbi Akiva meurent pour ne pas s'être respectés mutuellement.", "Rabbi Akiva's 24,000 students die for not respecting each other.", "24,000 תלמידי ר׳ עקיבא מתים כי לא נהגו כבוד זה בזה.", "Yevamot 62b", [
      C("Reconstruire avec 5 nouveaux élèves en insistant sur le respect mutuel", "Rebuild with 5 new students emphasizing mutual respect", "לבנות מחדש עם 5 תלמידים חדשים תוך דגש על כבוד הדדי", {torah:20,emunah:10,kehila:15,zikaron:10}, "Les 5 derniers élèves (dont Rabbi Shimon bar Yohaï et Rabbi Meir) reconstruisent toute la Torah orale.", "The 5 last students (including R. Shimon bar Yochai and R. Meir) rebuild all of Oral Torah.", "5 התלמידים האחרונים (כולל ר׳ שמעון בר יוחאי ור׳ מאיר) בונים מחדש את כל התורה שבעל פה."),
      C("Se retirer de l'enseignement après cette tragédie", "Retire from teaching after this tragedy", "לפרוש מהוראה אחרי טרגדיה זו", {torah:-10,emunah:-5,kehila:-10,zikaron:0}, "Abandonner serait trahir la mission. « Ve-ahavta le-reakha kamokha » — Rabbi Akiva enseigne que c'est le grand principe.", "Giving up would betray the mission. Rabbi Akiva teaches 'Love your neighbor as yourself' is the great principle.", "לוותר יהיה בגידה בשליחות. ר׳ עקיבא מלמד ש״ואהבת לרעך כמוך״ זה כלל גדול."),
    ]),
    D("Rabbi Yehuda HaNassi doit décider : faut-il mettre par écrit la Torah orale (Mishna) ?", "Rabbi Yehuda HaNasi must decide: should the Oral Torah (Mishnah) be written down?", "רבי יהודה הנשיא צריך להחליט: האם לכתוב את התורה שבעל פה?", "Guittin 60b • Temurah 14b", [
      C("Écrire — « Il est temps d'agir pour Hachem » car la Torah risque d'être oubliée", "Write — 'It is time to act for Hashem' because Torah risks being forgotten", "לכתוב — ״עת לעשות לה׳״ כי התורה עלולה להישכח", {torah:20,emunah:10,kehila:15,zikaron:20}, "La Mishna sauve la Torah orale. Le Talmud (Guittin 60b) : « Mieux vaut déraciner une lettre que d'oublier la Torah entière. »", "The Mishnah saves the Oral Torah. The Talmud: 'Better to uproot a letter than forget the entire Torah.'", "המשנה מצילה את התורה שבעל פה. ״מוטב תיעקר אות מן התורה ואל תשתכח תורה מישראל.״"),
      C("Maintenir l'interdiction d'écrire la Torah orale", "Maintain the prohibition on writing the Oral Torah", "לשמור על איסור כתיבת תורה שבעל פה", {torah:10,emunah:5,kehila:-5,zikaron:-10}, "Position traditionnelle valide, mais le risque d'oubli était réel — les persécutions décimaient les Sages.", "A valid traditional position, but the risk of forgetting was real — persecutions decimated the Sages.", "עמדה מסורתית תקפה, אבל הסכנה לשכוח הייתה אמיתית — הרדיפות השמידו חכמים."),
    ]),
  ],

  sefarad: [
    D("Le Rambam écrit le Guide des Égarés, mêlant philosophie et Torah. Certains veulent le brûler.", "Rambam writes the Guide for the Perplexed, blending philosophy and Torah. Some want to burn it.", "הרמב״ם כותב את מורה הנבוכים. חלק רוצים לשרוף.", "Moreh Nevukhim • Igrot", [
      C("Défendre l'œuvre — raison et foi se complètent", "Defend the work — reason and faith complement each other", "להגן — שכל ואמונה משלימים", {torah:15,emunah:5,kehila:-5,zikaron:15}, "Le Rambam : connaître Hachem est le premier commandement. La philosophie renforce la foi.", "The Rambam: knowing Hashem is the first commandment. Philosophy strengthens faith.", "הרמב״ם: לדעת את ה׳ היא המצווה הראשונה. פילוסופיה מחזקת אמונה."),
      C("Privilégier l'étude talmudique pure", "Prioritize pure Talmudic study", "להעדיף לימוד תלמודי טהור", {torah:10,emunah:10,kehila:5,zikaron:0}, "Position du Rashba. Le Rambam reconnaît que le Guide n'est pas pour tous.", "The Rashba's position. The Rambam admits the Guide isn't for everyone.", "עמדת הרשב״א. הרמב״ם מודה שהמורה אינו לכולם."),
    ]),
    D("Rashi doit choisir : commentaire érudit pour les yeshivot ou accessible à tous ?", "Rashi must choose: scholarly commentary for yeshivot or accessible to all?", "רש״י צריך לבחור: פירוש למדני או נגיש לכולם?", "Commentary of Rashi", [
      C("Écrire pour tous — du simple au savant", "Write for everyone — from simple to scholar", "לכתוב לכולם", {torah:20,emunah:5,kehila:15,zikaron:15}, "Le commentaire de Rashi devient LE fondamental, étudié depuis 1000 ans. Clarté au service de la profondeur.", "Rashi's commentary becomes THE fundamental one, studied for 1,000 years. Clarity serving depth.", "פירוש רש״י הופך ליסוד, נלמד כבר 1,000 שנה. בהירות בשירות העומק."),
      C("Écrire pour les yeshivot savantes", "Write for scholarly yeshivot", "לכתוב לישיבות הלמדניות", {torah:15,emunah:5,kehila:-5,zikaron:5}, "Les Tossafot rempliront ce rôle. Sans Rashi accessible, des générations n'auraient pas eu le Pshat.", "The Tosafot would fill this role. Without accessible Rashi, generations wouldn't have Pshat.", "התוספות ימלאו תפקיד זה. בלי רש״י נגיש, דורות לא היו זוכים לפשט."),
    ]),
    D("Yehouda HaLevi, grand poète, quitte l'Espagne pour la Terre d'Israël malgré le danger.", "Yehuda HaLevi, great poet, leaves Spain for the Land of Israel despite the danger.", "יהודה הלוי, משורר גדול, עוזב את ספרד לארץ ישראל למרות הסכנה.", "Le Kouzari • Poèmes de HaLevi", [
      C("Partir — « Mon cœur est en Orient et moi à l'extrême Occident »", "Leave — 'My heart is in the East while I am at the edge of the West'", "לצאת — ״ליבי במזרח ואנוכי בסוף מערב״", {torah:10,emunah:20,kehila:5,zikaron:15}, "HaLevi enseigne dans le Kouzari que la Terre d'Israël a une sainteté unique.", "HaLevi teaches in the Kuzari that the Land of Israel has unique holiness.", "הלוי מלמד בכוזרי שלארץ ישראל קדושה ייחודית."),
      C("Rester en Espagne pour enseigner et écrire", "Stay in Spain to teach and write", "להישאר בספרד כדי ללמד ולכתוב", {torah:10,emunah:0,kehila:10,zikaron:0}, "Rester a sa valeur, mais HaLevi savait que l'exil ne peut remplacer la Terre d'Israël.", "Staying has value, but HaLevi knew exile cannot replace the Land of Israel.", "להישאר יש ערך, אבל הלוי ידע שהגלות לא יכולה להחליף את ארץ ישראל."),
    ]),
    D("Les Tossafistes en France et en Allemagne développent une nouvelle méthode d'étude du Talmud.", "The Tosafists in France and Germany develop a new method of Talmud study.", "בעלי התוספות בצרפת ובגרמניה מפתחים שיטה חדשה ללימוד תלמוד.", "Tossafot • Sefer HaYashar", [
      C("Encourager la dialectique et les questions audacieuses", "Encourage dialectics and bold questioning", "לעודד דיאלקטיקה ושאלות נועזות", {torah:20,emunah:5,kehila:10,zikaron:10}, "Les Tossafot révolutionnent l'étude : chaque contradiction apparente révèle une vérité plus profonde.", "The Tosafot revolutionize study: every apparent contradiction reveals a deeper truth.", "התוספות מחוללים מהפכה: כל סתירה לכאורה חושפת אמת עמוקה יותר."),
      C("Préserver la méthode d'étude simple de Rashi", "Preserve Rashi's simple study method", "לשמור על שיטת הלימוד הפשוטה של רש״י", {torah:10,emunah:5,kehila:5,zikaron:5}, "Rashi reste essentiel, mais les Tossafot ajoutent une couche indispensable de profondeur analytique.", "Rashi remains essential, but the Tosafot add an indispensable layer of analytical depth.", "רש״י נשאר חיוני, אבל התוספות מוסיפים שכבה הכרחית של עומק אנליטי."),
    ]),
  ],

  yemei_beinayim: [
    D("1492 — L'Espagne expulse tous les Juifs. Conversion forcée ou exil ?", "1492 — Spain expels all Jews. Forced conversion or exile?", "1492 — ספרד מגרשת את כל היהודים. המרה או גלות?", "Shulchan Aruch • Chronicles", [
      C("L'exil — partir avec Torah et identité", "Exile — leave with Torah and identity", "גלות — לצאת עם התורה והזהות", {torah:10,emunah:20,kehila:5,zikaron:20}, "200 000 Juifs choisissent l'exil. Rabbi Yossef Karo, expulsé enfant, écrira le Shoulhan Aroukh.", "200,000 Jews choose exile. Rabbi Yosef Karo, expelled as a child, will write the Shulchan Aruch.", "200,000 יהודים בוחרים בגלות. ר׳ יוסף קארו יכתוב את השולחן ערוך."),
      C("Se convertir en apparence (Anoussim)", "Convert outwardly (Anusim)", "להתגייר למראית עין (אנוסים)", {torah:-10,emunah:5,kehila:-10,zikaron:10}, "Le Rambam (Iggueret HaShemad) défend les convertis de force. Certains reviendront des générations plus tard.", "The Rambam defends forced converts. Some returned to Judaism generations later.", "הרמב״ם הגן על האנוסים. חלקם חזרו ליהדות דורות מאוחר יותר."),
    ]),
    D("Rabbi Yossef Karo et le Rema doivent codifier la Halakha. Séfarade ou Ashkénaze ?", "Rabbi Yosef Karo and the Rema must codify Halakhah. Sephardic or Ashkenazi?", "ר׳ יוסף קארו והרמ״א צריכים לקודד את ההלכה. ספרדית או אשכנזית?", "Shulchan Aruch • Mapah", [
      C("Unifier avec le Shoulhan Aroukh + les glosses de la Rema", "Unify with Shulchan Aruch + Rema's glosses", "לאחד עם השולחן ערוך + הגהות הרמ״א", {torah:20,emunah:5,kehila:15,zikaron:15}, "Le génie : un code de base (Karo) avec des annotations pour les coutumes ashkénazes (Rema). Unité dans la diversité.", "The genius: a base code (Karo) with annotations for Ashkenazi customs (Rema). Unity in diversity.", "הגאונות: ספר יסוד (קארו) עם הערות למנהגי אשכנז (רמ״א). אחדות בתוך שונות."),
      C("Chaque communauté garde son propre code séparé", "Each community keeps its own separate code", "כל קהילה שומרת על הקוד שלה בנפרד", {torah:10,emunah:5,kehila:-10,zikaron:5}, "La diversité est précieuse, mais sans code unifié, le peuple aurait perdu sa cohérence halakhique.", "Diversity is precious, but without a unified code, the people would have lost halakhic coherence.", "השונות יקרה, אבל בלי קוד אחיד, העם היה מאבד את הקוהרנטיות ההלכתית."),
    ]),
    D("Le Ari (Rabbi Yitshak Luria) à Safed révèle des secrets kabbalistiques profonds.", "The Ari (Rabbi Yitzhak Luria) in Safed reveals deep Kabbalistic secrets.", "האר״י (ר׳ יצחק לוריא) בצפת חושף סודות קבליים עמוקים.", "Etz Haim • Shaar HaGilgulim", [
      C("Diffuser la Kabbale pour élever les âmes", "Spread Kabbalah to elevate souls", "להפיץ קבלה כדי להעלות נשמות", {torah:15,emunah:15,kehila:5,zikaron:10}, "Le Ari enseigne le Tikoun Olam — la réparation du monde. Ses enseignements transforment le judaïsme.", "The Ari teaches Tikkun Olam — repair of the world. His teachings transform Judaism.", "האר״י מלמד תיקון עולם. לימודיו משנים את היהדות."),
      C("Garder les secrets pour une élite d'initiés", "Keep the secrets for an elite of initiates", "לשמור את הסודות לאליטה של מקובלים", {torah:10,emunah:5,kehila:-5,zikaron:5}, "La Kabbale sans base talmudique est dangereuse. Mais le Ari jugeait que l'époque l'exigeait.", "Kabbalah without Talmudic foundation is dangerous. But the Ari judged the era demanded it.", "קבלה בלי יסוד תלמודי מסוכנת. אבל האר״י שפט שהתקופה דרשה זאת."),
    ]),
  ],

  hassidout: [
    D("Le Baal Shem Tov enseigne qu'un Juif priant avec joie vaut un érudit sans ferveur.", "The Baal Shem Tov teaches a Jew praying with joy equals a scholar without fervor.", "הבעל שם טוב מלמד שיהודי פשוט המתפלל בשמחה שווה ללמדן ללא התלהבות.", "Toledot Yaakov Yosef • Tanya ch.2", [
      C("La joie et la ferveur sont essentielles", "Joy and fervor are essential", "שמחה והתלהבות חיוניות", {torah:5,emunah:20,kehila:10,zikaron:10}, "La Hassidout révolutionne : Hachem est partout, chaque Juif a une âme divine (Tanya ch.2).", "Chassidut revolutionizes: Hashem is everywhere, every Jew has a divine soul (Tanya ch.2).", "החסידות: ה׳ בכל מקום, לכל יהודי נשמה אלוקית (תניא פ״ב)."),
      C("L'étude rigoureuse est la voie royale (Gaon de Vilna)", "Rigorous study is the royal path (Vilna Gaon)", "לימוד קפדני הוא הדרך (הגאון מווילנא)", {torah:20,emunah:5,kehila:0,zikaron:10}, "Le Gaon n'était pas contre la joie mais contre le risque de négliger l'étude. Aujourd'hui les deux coexistent.", "The Gaon wasn't against joy but against neglecting study. Today both coexist.", "הגאון לא נגד שמחה אלא נגד הזנחת הלימוד. כיום שתי הדרכים מתקיימות."),
    ]),
    D("Le Rabbi de Kotzk enseigne : « La vérité absolue, même si elle blesse. » D'autres prônent la douceur.", "The Rebbe of Kotzk teaches: 'Absolute truth, even if it hurts.' Others advocate gentleness.", "הרבי מקוצק מלמד: ״אמת מוחלטת, גם אם כואב.״ אחרים מעדיפים עדינות.", "Enseignements de Kotzk", [
      C("La vérité sans compromis — « Dieu est vérité »", "Truth without compromise — 'God is truth'", "אמת ללא פשרות — ״ה׳ אמת״", {torah:15,emunah:15,kehila:-5,zikaron:10}, "Kotzk : « Si je suis moi parce que je suis moi, alors je suis moi. Mais si je suis moi parce que tu es toi, alors je ne suis pas moi. »", "Kotzk: 'If I am I because I am I, then I am I. But if I am I because you are you, then I am not I.'", "קוצק: ״אם אני אני בגלל שאני אני, אז אני אני. אבל אם אני אני בגלל שאתה אתה, אז אני לא אני.״"),
      C("La douceur et l'empathie du Rabbi de Berditchev", "The gentleness and empathy of the Rebbe of Berditchev", "עדינותו ואמפתיה של הרבי מברדיצ׳ב", {torah:10,emunah:10,kehila:15,zikaron:5}, "Le Berditchever plaidait toujours en faveur du peuple juif. Les deux approches sont nécessaires.", "The Berditchever always advocated for the Jewish people. Both approaches are needed.", "הברדיצ׳בר תמיד הגן על עם ישראל. שתי הגישות נחוצות."),
    ]),
    D("Le Tanya de Rabbi Shneur Zalman de Liadi propose une synthèse entre Hassidout et Talmud.", "The Tanya by Rabbi Shneur Zalman of Liadi proposes a synthesis of Chassidut and Talmud.", "התניא של ר׳ שניאור זלמן מלאדי מציע סינתזה בין חסידות לתלמוד.", "Tanya • Likutei Amarim", [
      C("Accueillir la synthèse — la raison et l'émotion ensemble", "Welcome the synthesis — reason and emotion together", "לקבל את הסינתזה — שכל ורגש יחד", {torah:20,emunah:15,kehila:10,zikaron:10}, "Le Tanya enseigne que chaque Juif a deux âmes — animale et divine — et que la bataille intérieure est la mission.", "The Tanya teaches every Jew has two souls — animal and divine — and the inner battle is the mission.", "התניא מלמד שלכל יהודי שתי נשמות — בהמית ואלוקית — והמלחמה הפנימית היא השליחות."),
      C("Craindre le mélange des genres — mystique et halakha séparées", "Fear mixing genres — mysticism and halakhah separate", "לחשוש מערבוב — מיסטיקה והלכה בנפרד", {torah:10,emunah:5,kehila:0,zikaron:5}, "Crainte légitime, mais le Alter Rebbe avait la stature pour cette synthèse — grand talmudiste ET mystique.", "Legitimate fear, but the Alter Rebbe had the stature for this synthesis — great Talmudist AND mystic.", "חשש לגיטימי, אבל לאדמו״ר הזקן הייתה הקומה לסינתזה — תלמודן גדול וגם מקובל."),
    ]),
  ],

  shoah: [
    D("Dans le ghetto, un rabbin organise un Seder clandestin. Risquer d'être découverts ou préserver les vies ?", "In the ghetto, a rabbi organizes a secret Seder. Risk being discovered or preserve lives?", "בגטו, רב מארגן סדר חשאי. לסכן או לשמור על חיים?", "Yad Vashem • Mimaamakim", [
      C("Célébrer le Seder — la liberté spirituelle ne se détruit pas", "Celebrate the Seder — spiritual freedom cannot be destroyed", "לערוך סדר — חירות רוחנית לא ניתנת להשמדה", {torah:15,emunah:20,kehila:15,zikaron:20}, "Dans les ghettos, des Juifs ont célébré Shabbat et étudié. Rabbi Shapira enseignait dans le ghetto de Varsovie.", "In ghettos, Jews celebrated Shabbat and studied. Rabbi Shapira taught in the Warsaw Ghetto.", "בגטאות, יהודים חגגו שבת ולמדו. הרב שפירא לימד בגטו ורשה."),
      C("Renoncer cette année — Pikouah Nefesh", "Skip this year — Pikuach Nefesh", "לוותר — פיקוח נפש", {torah:5,emunah:5,kehila:10,zikaron:0}, "Pikouah Nefesh permet de transgresser presque toute mitzvah pour sauver une vie.", "Pikuach Nefesh overrides almost every mitzvah to save a life.", "פיקוח נפש דוחה כמעט כל מצווה."),
    ]),
    D("Un Juif dans un camp doit choisir entre garder sa foi ou collaborer pour survivre.", "A Jew in a camp must choose between keeping faith or collaborating to survive.", "יהודי במחנה צריך לבחור בין שמירה על אמונתו לבין שיתוף פעולה כדי לשרוד.", "Témoignages Yad Vashem", [
      C("Garder la foi et encourager les autres — sanctification de la vie", "Keep faith and encourage others — sanctification of life", "לשמור על האמונה ולעודד אחרים — קידוש החיים", {torah:10,emunah:20,kehila:15,zikaron:20}, "Rabbi Kalonymus Kalman Shapira a écrit la Torah de la Shoah — la Hassidout au cœur de l'horreur.", "Rabbi Kalonymus Kalman Shapira wrote Torah during the Shoah — Chassidut at the heart of horror.", "הרב שפירא כתב תורה בזמן השואה — חסידות בלב הזוועה."),
      C("Survivre à tout prix pour témoigner un jour", "Survive at all costs to bear witness someday", "לשרוד בכל מחיר כדי להעיד יום אחד", {torah:5,emunah:5,kehila:5,zikaron:15}, "Survivre pour témoigner est aussi une mission sacrée. Zakhor — le devoir de mémoire.", "Surviving to bear witness is also a sacred mission. Zakhor — the duty to remember.", "לשרוד כדי להעיד היא גם שליחות קדושה. זכור — חובת הזיכרון."),
    ]),
    D("Après la Shoah, beaucoup de rescapés perdent la foi. Comment répondre ?", "After the Shoah, many survivors lose faith. How to respond?", "אחרי השואה, ניצולים רבים מאבדים את האמונה. איך להגיב?", "Responsa • Emil Fackenheim", [
      C("Le 614e commandement : « Tu ne donneras pas à Hitler de victoire posthume »", "The 614th commandment: 'You shall not give Hitler a posthumous victory'", "המצווה ה-614: ״לא תיתן להיטלר ניצחון שלאחר המוות״", {torah:15,emunah:15,kehila:15,zikaron:20}, "Emil Fackenheim : survivre en tant que Juif, avoir des enfants juifs, reconstruire — c'est la réponse.", "Emil Fackenheim: surviving as a Jew, having Jewish children, rebuilding — that is the answer.", "פקנהיים: לשרוד כיהודי, להביא ילדים יהודיים, לבנות מחדש — זו התשובה."),
      C("Accepter que la foi est ébranlée — le silence est aussi une réponse", "Accept that faith is shaken — silence is also a response", "לקבל שהאמונה התערערה — שתיקה היא גם תשובה", {torah:5,emunah:5,kehila:10,zikaron:10}, "Le Talmud montre que même Moché a questionné la justice divine. Le doute sincère n'est pas un péché.", "The Talmud shows even Moses questioned divine justice. Sincere doubt is not a sin.", "התלמוד מראה שגם משה תהה על הצדק האלוקי. ספק כנה אינו חטא."),
    ]),
  ],

  tekumah: [
    D("1948 — Ben Gourion doit déclarer l'indépendance. Les armées arabes menacent.", "1948 — Ben-Gurion must declare independence. Arab armies threaten.", "1948 — בן-גוריון צריך להכריז על עצמאות. צבאות ערב מאיימים.", "Déclaration 5 Iyar 5708", [
      C("Déclarer l'indépendance — Am Yisrael Haï !", "Declare independence — Am Yisrael Chai!", "להכריז על עצמאות — עם ישראל חי!", {torah:5,emunah:15,kehila:20,zikaron:20}, "Le 5 Iyar 5708, après 2000 ans d'exil, le peuple juif retrouve sa souveraineté.", "On 5 Iyar 5708, after 2,000 years of exile, the Jewish people regain sovereignty.", "ב-ה׳ באייר תש״ח, אחרי 2,000 שנות גלות, עם ישראל מחזיר ריבונותו."),
      C("Attendre des conditions plus favorables", "Wait for better conditions", "לחכות לתנאים טובים יותר", {torah:5,emunah:-5,kehila:-5,zikaron:5}, "Le mandat britannique expirait — c'était maintenant ou peut-être jamais.", "The British Mandate was expiring — now or perhaps never.", "המנדט הבריטי פג — עכשיו או אולי אף פעם."),
    ]),
    D("1967 — Les parachutistes libèrent le Kotel (Mur occidental). Faut-il reconstruire le Temple ?", "1967 — Paratroopers liberate the Kotel (Western Wall). Should the Temple be rebuilt?", "1967 — צנחנים משחררים את הכותל. האם לבנות מחדש את המקדש?", "Rav Goren • Rav Kook", [
      C("Prier au Kotel et attendre le moment voulu par Hachem", "Pray at the Kotel and wait for Hashem's timing", "להתפלל בכותל ולחכות לעיתוי של ה׳", {torah:15,emunah:15,kehila:10,zikaron:15}, "La majorité des décisionnaires halakhiques enseigne que la reconstruction attend le Mashia'h.", "Most halakhic authorities teach that reconstruction awaits the Mashiach.", "רוב פוסקי ההלכה מלמדים שהבנייה מחכה למשיח."),
      C("Commencer immédiatement la reconstruction", "Begin reconstruction immediately", "להתחיל מיד בבנייה מחדש", {torah:10,emunah:10,kehila:-10,zikaron:5}, "Position audacieuse mais minoritaire. Le Rav Kook voyait dans le retour à Sion le début de la Guéoula.", "Bold but minority position. Rav Kook saw in the return to Zion the beginning of the Geulah.", "עמדה נועזת אך מיעוטית. הרב קוק ראה בשיבת ציון את ראשית הגאולה."),
    ]),
    D("L'État d'Israël doit accueillir des vagues d'immigration massives (Alyah) de pays divers.", "The State of Israel must absorb massive immigration waves (Aliyah) from diverse countries.", "מדינת ישראל צריכה לקלוט גלי עלייה מסיביים ממדינות שונות.", "Loi du Retour 5710", [
      C("Accueillir tous les Juifs sans distinction — la loi du Retour", "Welcome all Jews without distinction — the Law of Return", "לקבל כל יהודי ללא הבדל — חוק השבות", {torah:10,emunah:10,kehila:20,zikaron:15}, "Le Kibboutz Galuyot (rassemblement des exilés) est une prophétie qui se réalise. Yéménites, Éthiopiens, Russes — tous rentrent.", "The Kibbutz Galuyot (ingathering of exiles) is a prophecy fulfilled. Yemenites, Ethiopians, Russians — all return.", "קיבוץ גלויות הוא נבואה שמתגשמת. תימנים, אתיופים, רוסים — כולם חוזרים."),
      C("Absorber progressivement pour mieux intégrer", "Absorb gradually for better integration", "לקלוט בהדרגה לשילוב טוב יותר", {torah:5,emunah:5,kehila:5,zikaron:5}, "Approche pragmatique, mais David Ben Gourion disait : « Nous n'avons pas le luxe d'attendre. »", "Pragmatic approach, but Ben-Gurion said: 'We don't have the luxury of waiting.'", "גישה פרגמטית, אבל בן-גוריון אמר: ״אין לנו את המותרות לחכות.״"),
    ]),
    D("Le mouvement des Baalei Téchouva (retour à la pratique religieuse) se développe en Israël.", "The Baalei Teshuvah movement (return to religious practice) grows in Israel.", "תנועת בעלי התשובה מתפתחת בישראל.", "Rav Kook • Rav Shakh", [
      C("Accueillir chaque Ba'al Téchouva avec amour et patience", "Welcome each Ba'al Teshuvah with love and patience", "לקבל כל בעל תשובה באהבה ובסבלנות", {torah:15,emunah:15,kehila:15,zikaron:10}, "Le Rambam (Hilkhot Téchouva 7:4) : « Là où se tiennent les Baalei Téchouva, les Tsadikim ne peuvent se tenir. »", "The Rambam: 'Where Baalei Teshuvah stand, even the righteous cannot stand.'", "הרמב״ם: ״במקום שבעלי תשובה עומדים, אין צדיקים גמורים יכולים לעמוד.״"),
      C("Exiger une pratique rigoureuse dès le début", "Demand rigorous practice from the start", "לדרוש הקפדה מלאה מההתחלה", {torah:10,emunah:5,kehila:-5,zikaron:0}, "La rigueur immédiate risque de décourager. Le Talmud enseigne d'attirer avec la main droite (douceur).", "Immediate rigor risks discouraging. The Talmud teaches to draw near with the right hand (gentleness).", "קפדנות מיידית עלולה להרתיע. התלמוד מלמד לקרב בימין (עדינות)."),
    ]),
  ],
};


// ── STUDY CHALLENGES (multilingual) ─────────────────────────
const STUDY_CHALLENGES = [
  { type: "quiz", question: { fr: "Combien de mitzvot contient la Torah selon le Rambam ?", en: "How many mitzvot does the Torah contain according to the Rambam?", he: "כמה מצוות יש בתורה לפי הרמב״ם?" }, options: ["248", "365", "613", "1000"], answer: 2, source: "Rambam, Sefer HaMitzvot • Makot 23b" },
  { type: "quiz", question: { fr: "Qui a compilé la Mishna ?", en: "Who compiled the Mishnah?", he: "מי ערך את המשנה?" }, options: ["Rashi", "Rabbi Yehuda HaNassi", "Hillel", "Rabbi Akiva"], answer: 1, source: "Talmud Bava Metzia 86a" },
  { type: "quiz", question: { fr: "Quel est le premier mot de la Torah ?", en: "What is the first word of the Torah?", he: "מהי המילה הראשונה בתורה?" }, options: ["Shéma", "Bereshit", "Anokhi", "Vayomer"], answer: 1, source: "Bereshit 1:1" },
  { type: "quiz", question: { fr: "Quelle fête célèbre le miracle de l'huile ?", en: "Which holiday celebrates the miracle of the oil?", he: "איזה חג חוגג את נס פח השמן?" }, options: ["Pessah", "Pourim", "Hanouka", "Souccot"], answer: 2, source: "Talmud Shabbat 21b" },
  { type: "quiz", question: { fr: "Quel prophète a confronté les faux prophètes de Baal ?", en: "Which prophet confronted the false prophets of Baal?", he: "איזה נביא עימת את נביאי הבעל?" }, options: ["Yeshayahou", "Eliyahou", "Yirmiyahou", "Yehezkel"], answer: 1, source: "Melakhim I 18" },
  { type: "quiz", question: { fr: "Quelle est la langue principale du Talmud Bavli ?", en: "What is the main language of the Babylonian Talmud?", he: "מהי השפה העיקרית של התלמוד הבבלי?" }, options: [
    { fr: "Hébreu biblique", en: "Biblical Hebrew", he: "עברית מקראית" },
    { fr: "Araméen", en: "Aramaic", he: "ארמית" },
    { fr: "Grec", en: "Greek", he: "יוונית" },
    { fr: "Arabe", en: "Arabic", he: "ערבית" }
  ], answer: 1, source: "Introduction du Rambam au Talmud" },
  { type: "quiz", question: { fr: "Qui était le premier Grand Prêtre ?", en: "Who was the first High Priest?", he: "מי היה הכהן הגדול הראשון?" }, options: ["Moché", "Aharon", "Pinkhas", "Elie"], answer: 1, source: "Shemot 28:1" },
  { type: "quiz", question: { fr: "Où le Rambam a-t-il écrit ses œuvres majeures ?", en: "Where did the Rambam write his major works?", he: "איפה כתב הרמב״ם את יצירותיו העיקריות?" }, options: [
    { fr: "Babylone", en: "Babylon", he: "בבל" },
    { fr: "Jérusalem", en: "Jerusalem", he: "ירושלים" },
    { fr: "Égypte (Fostat)", en: "Egypt (Fustat)", he: "מצרים (פוסטאט)" },
    { fr: "Espagne", en: "Spain", he: "ספרד" }
  ], answer: 2, source: "Igrot HaRambam" },
  { type: "quiz", question: { fr: "Quel texte mystique est attribué à Rabbi Shimon bar Yohaï ?", en: "Which mystical text is attributed to Rabbi Shimon bar Yochai?", he: "איזה טקסט מיסטי מיוחס לרבי שמעון בר יוחאי?" }, options: ["Tanya", "Kuzari", "Zohar", "Moreh Nevukhim"], answer: 2, source: "Kabbalistic tradition" },
  { type: "quiz", question: { fr: "Comment s'appelle la prière centrale récitée 3 fois/jour ?", en: "What is the central prayer recited 3 times a day?", he: "מהי התפילה המרכזית שנאמרת 3 פעמים ביום?" }, options: ["Shéma", "Amidah (Shmoné Esré)", "Hallel", "Kaddish"], answer: 1, source: "Berakhot 26b" },
  { type: "quiz", question: { fr: "Quel roi a construit le Premier Temple ?", en: "Which king built the First Temple?", he: "איזה מלך בנה את בית המקדש הראשון?" }, options: ["David", "Shlomo", "Hizkiyahou", "Yoshiyahou"], answer: 1, source: "Melakhim I 6-8" },
  { type: "match", question: { fr: "Associez chaque texte à son auteur :", en: "Match each text to its author:", he: "התאימו כל טקסט למחברו:" },
    pairs: [
      { left: { fr: "Mishné Torah", en: "Mishneh Torah", he: "משנה תורה" }, right: { fr: "Rambam", en: "Rambam", he: "רמב״ם" } },
      { left: { fr: "Commentaire sur la Torah", en: "Torah Commentary", he: "פירוש על התורה" }, right: { fr: "Rashi", en: "Rashi", he: "רש״י" } },
      { left: { fr: "Tanya", en: "Tanya", he: "תניא" }, right: { fr: "Baal HaTanya", en: "Baal HaTanya", he: "בעל התניא" } },
      { left: { fr: "Shoulhan Aroukh", en: "Shulchan Aruch", he: "שולחן ערוך" }, right: { fr: "R. Yossef Karo", en: "R. Yosef Karo", he: "ר׳ יוסף קארו" } },
    ],
    source: "Jewish literary tradition"
  },
  { type: "chrono", question: { fr: "Classez dans l'ordre chronologique :", en: "Put in chronological order:", he: "סדרו בסדר כרונולוגי:" },
    items: [
      { fr: "Don de la Torah au Sinaï", en: "Giving of the Torah at Sinai", he: "מתן תורה בסיני" },
      { fr: "Construction du 1er Temple", en: "Building of the 1st Temple", he: "בניית בית המקדש הראשון" },
      { fr: "Destruction du 2e Temple", en: "Destruction of the 2nd Temple", he: "חורבן בית שני" },
      { fr: "Compilation de la Mishna", en: "Compilation of the Mishnah", he: "עריכת המשנה" }
    ],
    correctOrder: [0, 1, 2, 3],
    source: "Seder Olam Rabba"
  },
  { type: "chrono", question: { fr: "Classez ces événements :", en: "Order these events:", he: "סדרו אירועים אלה:" },
    items: [
      { fr: "Sortie d'Égypte", en: "Exodus from Egypt", he: "יציאת מצרים" },
      { fr: "Miracle de Hanouka", en: "Hanukkah miracle", he: "נס חנוכה" },
      { fr: "Expulsion d'Espagne", en: "Expulsion from Spain", he: "גירוש ספרד" },
      { fr: "Création de l'État d'Israël", en: "Creation of the State of Israel", he: "הקמת מדינת ישראל" }
    ],
    correctOrder: [0, 1, 2, 3],
    source: "Jewish historical chronology"
  },
];

// ── COLLECTIBLES ────────────────────────────────────────────
const SCROLLS = [
  { id: "torah", name: { fr: "Torah (Houmash)", en: "Torah (Chumash)", he: "תורה (חומש)" }, era: "mitzrayim", icon: "📜", desc: { fr: "Les cinq livres de Moché.", en: "The five books of Moses.", he: "חמישה חומשי תורה." }, source: "Devarim 31:9" },
  { id: "mishna", name: { fr: "Mishna", en: "Mishnah", he: "משנה" }, era: "mishna_talmud", icon: "📖", desc: { fr: "Torah Orale compilée par Rabbi Yehuda HaNassi.", en: "Oral Torah compiled by Rabbi Yehuda HaNasi.", he: "תורה שבעל פה שנערכה על ידי רבי יהודה הנשיא." }, source: "Rambam Introduction" },
  { id: "talmud", name: { fr: "Talmud Bavli", en: "Babylonian Talmud", he: "תלמוד בבלי" }, era: "mishna_talmud", icon: "📚", desc: { fr: "L'océan de sagesse des Amoraïm.", en: "The ocean of wisdom of the Amoraim.", he: "ים החכמה של האמוראים." }, source: "Bava Metzia 86a" },
  { id: "rashi", name: { fr: "Commentaire de Rashi", en: "Rashi Commentary", he: "פירוש רש״י" }, era: "sefarad", icon: "✒️", desc: { fr: "Le commentaire fondamental.", en: "The foundational commentary.", he: "הפירוש היסודי." }, source: "Introduction of Rashi" },
  { id: "rambam", name: { fr: "Mishneh Torah", en: "Mishneh Torah", he: "משנה תורה" }, era: "sefarad", icon: "⚖️", desc: { fr: "Code de loi complet du Rambam.", en: "Rambam's complete legal code.", he: "ספר ההלכה השלם של הרמב״ם." }, source: "Introduction Mishneh Torah" },
  { id: "zohar", name: { fr: "Zohar", en: "Zohar", he: "זוהר" }, era: "yemei_beinayim", icon: "🌟", desc: { fr: "Œuvre maîtresse de la Kabbale.", en: "Masterwork of Kabbalah.", he: "יצירת המופת של הקבלה." }, source: "Kabbalistic tradition" },
  { id: "shulhan", name: { fr: "Shoulhan Aroukh", en: "Shulchan Aruch", he: "שולחן ערוך" }, era: "yemei_beinayim", icon: "📋", desc: { fr: "Code de loi pratique.", en: "Practical legal code.", he: "ספר ההלכה המעשי." }, source: "R. Yosef Karo" },
  { id: "tanya", name: { fr: "Tanya", en: "Tanya", he: "תניא" }, era: "hassidout", icon: "💎", desc: { fr: "Livre fondateur de la Hassidout Habad.", en: "Foundational book of Chabad Chassidut.", he: "ספר היסוד של חסידות חב״ד." }, source: "Tanya title page" },
  { id: "siddur", name: { fr: "Siddour", en: "Siddur", he: "סידור" }, era: "bayit_sheni", icon: "🤲", desc: { fr: "Le livre de prières.", en: "The prayer book.", he: "ספר התפילה." }, source: "Berakhot 33a" },
  { id: "haggada", name: { fr: "Haggada", en: "Haggadah", he: "הגדה" }, era: "mitzrayim", icon: "🍷", desc: { fr: "Récit de la sortie d'Égypte.", en: "Story of the Exodus.", he: "סיפור יציאת מצרים." }, source: "Mishna Pesachim 10" },
];

const FIGURES = [
  { id: "avraham", image: FIG_IMG + "Avraham_Avinou.webp", name: { fr: "Avraham Avinou", en: "Abraham Avinu", he: "אברהם אבינו" }, era: "bereshit", title: { fr: "Père du peuple juif", en: "Father of the Jewish people", he: "אבי העם היהודי" }, icon: "🌟" },
  { id: "moshe", image: FIG_IMG + "Moche_Rabbeinou.webp", name: { fr: "Moché Rabbeinou", en: "Moshe Rabbeinu", he: "משה רבנו" }, era: "mitzrayim", title: { fr: "Le plus grand prophète", en: "The greatest prophet", he: "הנביא הגדול ביותר" }, icon: "⛰️" },
  { id: "devorah", image: FIG_IMG + "Devorah_HaNeviah.webp", name: { fr: "Devorah HaNeviah", en: "Devorah the Prophetess", he: "דבורה הנביאה" }, era: "eretz", title: { fr: "Prophétesse et Juge", en: "Prophetess and Judge", he: "נביאה ושופטת" }, icon: "🌴" },
  { id: "shlomo", image: FIG_IMG + "Shlomo_HaMelekh.webp", name: { fr: "Shlomo HaMelekh", en: "King Solomon", he: "שלמה המלך" }, era: "melakhim", title: { fr: "Roi sage, bâtisseur du Temple", en: "Wise king, Temple builder", he: "מלך חכם, בונה המקדש" }, icon: "👑" },
  { id: "ryobz", image: FIG_IMG + "R_Yohanan_b_Zakkai.webp", name: { fr: "R. Yohanan b. Zakkaï", en: "R. Yochanan b. Zakkai", he: "ר׳ יוחנן בן זכאי" }, era: "mishna_talmud", title: { fr: "Sauveur de la Torah orale", en: "Savior of the Oral Torah", he: "מציל התורה שבעל פה" }, icon: "📜" },
  { id: "akiva", image: FIG_IMG + "Rabbi_Akiva.webp", name: { fr: "Rabbi Akiva", en: "Rabbi Akiva", he: "רבי עקיבא" }, era: "mishna_talmud", title: { fr: "De berger à maître", en: "From shepherd to master", he: "מרועה למורה" }, icon: "🔥" },
  { id: "rashi", image: FIG_IMG + "Rashi.webp", name: { fr: "Rashi", en: "Rashi", he: "רש״י" }, era: "sefarad", title: { fr: "Commentateur universel", en: "Universal commentator", he: "הפרשן האוניברסלי" }, icon: "✒️" },
  { id: "rambam", image: FIG_IMG + "Rambam.webp", name: { fr: "Rambam", en: "Rambam", he: "רמב״ם" }, era: "sefarad", title: { fr: "Aigle de la synagogue", en: "Eagle of the Synagogue", he: "נשר בית הכנסת" }, icon: "🦅" },
  { id: "besht", image: FIG_IMG + "Baal_Shem_Tov.webp", name: { fr: "Baal Shem Tov", en: "Baal Shem Tov", he: "בעל שם טוב" }, era: "hassidout", title: { fr: "Fondateur de la Hassidout", en: "Founder of Chassidut", he: "מייסד החסידות" }, icon: "🕯️" },
];

// ── UTILITY ─────────────────────────────────────────────────
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
const pickRandom = (a, n) => shuffle(a).slice(0, n);
const t = (obj, lang) => (typeof obj === "string" ? obj : obj?.[lang] || obj?.fr || obj?.en || "");

// ── FLOATING PARTICLES COMPONENT ────────────────────────────
const FloatingParticles = ({ count = 20, color = "#C9A96E" }) => {
  const particles = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i, x: Math.random() * 100, y: Math.random() * 100,
    size: 2 + Math.random() * 4, dur: 8 + Math.random() * 16,
    delay: Math.random() * -20, opacity: 0.15 + Math.random() * 0.25,
    char: ["✦", "✧", "·", "✡", "·", "✦"][i % 6],
  })), [count]);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {particles.map((p) => (
        <div key={p.id} style={{
          position: "absolute", left: `${p.x}%`, top: `${p.y}%`,
          fontSize: p.size + 4, color, opacity: p.opacity,
          animation: `floatUp ${p.dur}s linear ${p.delay}s infinite`,
        }}>{p.char}</div>
      ))}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════
export default function ShalshelethGame() {
  const [lang, setLang] = useState(null);
  const [screen, setScreen] = useState("splash"); // splash → lang → title → ...
  const [currentEra, setCurrentEra] = useState(null);
  const [dilemmaIndex, setDilemmaIndex] = useState(0);
  const [showResult, setShowResult] = useState(null);
  const [stats, setStats] = useState({ torah: 0, emunah: 0, kehila: 0, zikaron: 0 });
  const [xp, setXp] = useState(0);
  const [unlockedEras, setUnlockedEras] = useState(["bereshit"]);
  const [unlockedScrolls, setUnlockedScrolls] = useState([]);
  const [unlockedFigures, setUnlockedFigures] = useState([]);
  const [completedEras, setCompletedEras] = useState([]);
  const [studyQuestion, setStudyQuestion] = useState(null);
  const [studyAnswer, setStudyAnswer] = useState(null);
  const [collectionTab, setCollectionTab] = useState("scrolls");
  const [fadeIn, setFadeIn] = useState(true);
  const [dilemmasForEra, setDilemmasForEra] = useState([]);
  const [chronoOrder, setChronoOrder] = useState([]);
  const [chronoValidated, setChronoValidated] = useState(false);
  const [matchSelLeft, setMatchSelLeft] = useState(null);
  const [matchPairs, setMatchPairs] = useState([]);
  const [matchValidated, setMatchValidated] = useState(false);
  const [titleAnim, setTitleAnim] = useState(false);
  const [feedbackFlash, setFeedbackFlash] = useState(null);
  const [quoteIndex] = useState(() => Math.floor(Math.random() * QUOTES.length));
  const [splPhase, setSplPhase] = useState("wait");
  const [scatterPos] = useState(() => Array.from({ length: 8 }, () => ({
    x: (Math.random() - 0.5) * 500,
    y: (Math.random() - 0.5) * 350,
    rot: (Math.random() - 0.5) * 140,
    sc: 0.2 + Math.random() * 0.5,
  }))); // "correct" | "incorrect" | null

  useEffect(() => { setTimeout(() => setTitleAnim(true), 100); }, []);

  // Splash screen timer
  useEffect(() => {
    if (screen !== "splash") return;
    const t0 = setTimeout(() => setSplPhase("converge"), 80);
    const t1 = setTimeout(() => setSplPhase("shimmer"), 1800);
    const t2 = setTimeout(() => setScreen("lang"), 3100);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
  }, [screen]);

  const i = useMemo(() => T[lang] || T.fr, [lang]);
  const dir = i.dir;
  const isRTL = dir === "rtl";

  const RANKS = [
    { min: 0 }, { min: 80 }, { min: 250 }, { min: 500 },
    { min: 850 }, { min: 1300 }, { min: 2000 }, { min: 3000 },
  ];
  const currentRank = useMemo(() => {
    let idx = 0;
    for (let r = 0; r < RANKS.length; r++) { if (xp >= RANKS[r].min) idx = r; }
    return { name: i.ranks?.[idx] || "", idx };
  }, [xp, i]);
  const nextRank = useMemo(() => {
    const nx = currentRank.idx + 1;
    return nx < RANKS.length ? { name: i.ranks?.[nx] || "", min: RANKS[nx].min } : null;
  }, [currentRank, i]);

  // ── FLASH FEEDBACK (like Règne) ───────────────────────────
  const triggerFlash = useCallback((type) => {
    setFeedbackFlash(type);
    setTimeout(() => setFeedbackFlash(null), 900);
  }, []);

  // ── TRANSITION ──────────────────────────────────────────
  const transition = useCallback((target, setup) => {
    setFadeIn(false);
    setTimeout(() => { if (setup) setup(); setScreen(target); setFadeIn(true); }, 300);
  }, []);

  // ── START ERA ───────────────────────────────────────────
  const startEra = useCallback((eraId) => {
    const d = DILEMMAS[eraId] || [];
    const sel = d.length > 6 ? pickRandom(d, 6) : d.length > 5 ? pickRandom(d, 5) : d;
    transition("story", () => {
      setCurrentEra(eraId); setDilemmasForEra(sel);
      setDilemmaIndex(0); setShowResult(null);
    });
  }, [transition]);

  // ── HANDLE CHOICE ───────────────────────────────────────
  const handleChoice = useCallback((choice) => {
    const { effects } = choice;
    setStats((p) => ({
      torah: clamp(p.torah + (effects.torah || 0), 0, 100),
      emunah: clamp(p.emunah + (effects.emunah || 0), 0, 100),
      kehila: clamp(p.kehila + (effects.kehila || 0), 0, 100),
      zikaron: clamp(p.zikaron + (effects.zikaron || 0), 0, 100),
    }));
    const net = Object.values(effects).reduce((s, v) => s + v, 0);
    const isGoodChoice = net > 12;
    if (isGoodChoice) {
      setXp((p) => p + Math.round(net * 1.2));
      triggerFlash("correct");
    } else {
      // Wrong or weak choice: lose XP
      setXp((p) => Math.max(0, p - Math.abs(8 - net)));
      triggerFlash("incorrect");
    }
    setShowResult(choice);
    SCROLLS.filter((s) => s.era === currentEra).forEach((s) =>
      setUnlockedScrolls((p) => p.includes(s.id) ? p : [...p, s.id]));
    FIGURES.filter((f) => f.era === currentEra).forEach((f) => {
      setUnlockedFigures((p) => p.includes(f.id) ? p : [...p, f.id]);
    });
  }, [currentEra, lang]);

  // ── NEXT STEP ───────────────────────────────────────────
  const nextStep = useCallback(() => {
    if (dilemmaIndex + 1 < dilemmasForEra.length) {
      setDilemmaIndex((k) => k + 1); setShowResult(null);
    } else {
      setCompletedEras((p) => p.includes(currentEra) ? p : [...p, currentEra]);
      const idx = ERAS_DATA.findIndex((e) => e.id === currentEra);
      if (idx + 1 < ERAS_DATA.length) {
        const nxt = ERAS_DATA[idx + 1].id;
        setUnlockedEras((p) => p.includes(nxt) ? p : [...p, nxt]);
      }
      // pick a study challenge
      const pool = shuffle(STUDY_CHALLENGES);
      const q = pool[0];
      transition("study", () => {
        setStudyQuestion(q); setStudyAnswer(null);
        setChronoOrder([]); setChronoValidated(false);
        setMatchSelLeft(null); setMatchPairs([]); setMatchValidated(false);
      });
    }
  }, [dilemmaIndex, dilemmasForEra, currentEra, transition]);

  // ── STUDY ANSWER (quiz) ─────────────────────────────────
  const handleStudyAnswer = useCallback((idx) => {
    if (studyAnswer !== null) return;
    setStudyAnswer(idx);
    if (idx === studyQuestion.answer) {
      triggerFlash("correct");
      setXp((p) => p + 25);
      setStats((p) => ({ ...p, torah: clamp(p.torah + 5, 0, 100) }));
    } else {
      triggerFlash("incorrect");
    }
  }, [studyAnswer, studyQuestion]);

  // ── CHRONO MINI-GAME ────────────────────────────────────
  const handleChronoTap = useCallback((idx) => {
    if (chronoValidated) return;
    setChronoOrder((p) => p.includes(idx) ? p.filter((x) => x !== idx) : [...p, idx]);
  }, [chronoValidated]);

  const validateChrono = useCallback(() => {
    setChronoValidated(true);
    const correct = studyQuestion.correctOrder;
    const isCorrect = chronoOrder.length === correct.length && chronoOrder.every((v, i) => v === correct[i]);
    if (isCorrect) {
      triggerFlash("correct");
      setXp((p) => p + 30);
      setStats((p) => ({ ...p, zikaron: clamp(p.zikaron + 8, 0, 100) }));
    } else {
      triggerFlash("incorrect");
    }
  }, [chronoOrder, studyQuestion]);

  // ── MATCH MINI-GAME ─────────────────────────────────────
  const handleMatchTap = useCallback((side, idx) => {
    if (matchValidated) return;
    if (side === "left") {
      setMatchSelLeft((p) => p === idx ? null : idx);
    } else if (matchSelLeft !== null) {
      setMatchPairs((p) => {
        const filtered = p.filter((m) => m.left !== matchSelLeft && m.right !== idx);
        return [...filtered, { left: matchSelLeft, right: idx }];
      });
      setMatchSelLeft(null);
    }
  }, [matchValidated, matchSelLeft]);

  const validateMatch = useCallback(() => {
    setMatchValidated(true);
    const correct = matchPairs.every((m) => m.left === m.right);
    if (correct && matchPairs.length === studyQuestion.pairs.length) {
      triggerFlash("correct");
      setXp((p) => p + 30);
      setStats((p) => ({ ...p, torah: clamp(p.torah + 8, 0, 100) }));
    } else {
      triggerFlash("incorrect");
    }
  }, [matchPairs, studyQuestion]);

  // ── SHARED STYLES ───────────────────────────────────────
  const gold = "#C9A96E";
  const goldLight = "#E8D5A8";
  const accent = "#D4A847";
  const cardBg = "linear-gradient(160deg, rgba(48,38,20,0.92), rgba(36,28,14,0.95))";
  const cardBorder = `1px solid ${gold}18`;

  const containerStyle = {
    minHeight: "100vh",
    background: "linear-gradient(165deg, #1a1408 0%, #2a1f10 30%, #1e1710 60%, #0f0e08 100%)",
    color: goldLight,
    fontFamily: "'Crimson Pro', Georgia, serif",
    fontSize: 18,
    lineHeight: 1.7,
    position: "relative",
    overflow: "hidden",
    maxWidth: 520,
    margin: "0 auto",
    direction: dir,
    WebkitFontSmoothing: "antialiased",
    MozOsxFontSmoothing: "grayscale",
  };
  const opStyle = { opacity: fadeIn ? 1 : 0, transition: "opacity 0.35s ease" };

  const StatBar = ({ label, value, icon, color }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, padding: "4px 0" }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>{icon}</div>
      <span style={{ fontSize: 15, color: "#B8A080", width: 78, fontWeight: 500 }}>{label}</span>
      <div style={{ flex: 1, height: 10, background: "rgba(255,255,255,0.05)", borderRadius: 5, overflow: "hidden", border: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{
          width: `${value}%`, height: "100%",
          background: `linear-gradient(90deg, ${color}55, ${color}cc, ${color})`,
          borderRadius: 5, transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: value > 20 ? `0 0 8px ${color}44` : "none",
        }} />
      </div>
      <span style={{ fontSize: 16, color: gold, width: 30, textAlign: isRTL ? "left" : "right", fontWeight: 700 }}>{value}</span>
    </div>
  );

  const Btn = ({ children, onClick, primary, style: st, ...rest }) => (
    <button onClick={onClick} {...rest} style={{
      background: primary ? `linear-gradient(135deg, ${gold}, #B8923C, ${accent})` : `linear-gradient(135deg, rgba(48,38,20,0.95), rgba(38,30,16,0.95))`,
      color: primary ? "#1a1408" : goldLight,
      border: primary ? "none" : `1px solid ${gold}25`,
      padding: "15px 22px", borderRadius: 14, fontSize: 18, fontWeight: 600,
      cursor: "pointer", letterSpacing: 0.8,
      transition: "transform 0.2s, box-shadow 0.2s",
      boxShadow: primary ? `0 4px 20px rgba(201,169,110,0.25), inset 0 1px 0 rgba(255,255,255,0.2)` : "0 2px 8px rgba(0,0,0,0.2)",
      width: "100%", textAlign: "center", ...st,
    }}>{children}</button>
  );

  // Ornamental divider
  const Ornament = ({ style: st }) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, margin: "16px 0", ...st }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(${isRTL ? "270deg" : "90deg"}, transparent, ${gold}33)` }} />
      <span style={{ color: `${gold}55`, fontSize: 10, letterSpacing: 4 }}>✦ ✦ ✦</span>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(${isRTL ? "90deg" : "270deg"}, transparent, ${gold}33)` }} />
    </div>
  );

  // Feedback flash overlay (like Règne)
  const FeedbackOverlay = () => {
    if (!feedbackFlash) return null;
    const isGood = feedbackFlash === "correct";
    return (
      <div style={{
        position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {/* Color flash */}
        <div style={{
          position: "absolute", inset: 0,
          background: isGood
            ? "radial-gradient(circle at center, rgba(80,180,60,0.45) 0%, rgba(40,120,30,0.15) 60%, transparent 100%)"
            : "radial-gradient(circle at center, rgba(200,50,50,0.4) 0%, rgba(140,30,30,0.12) 60%, transparent 100%)",
          animation: isGood ? "flashGreen 0.9s ease-out forwards" : "flashRed 0.9s ease-out forwards",
        }} />
        {/* Icon pop */}
        <div style={{
          fontSize: 80, animation: isGood ? "correctPop 0.6s ease forwards" : "incorrectShake 0.5s ease 3",
          filter: `drop-shadow(0 0 30px ${isGood ? "rgba(80,200,60,0.6)" : "rgba(220,60,60,0.6)"})`,
        }}>
          {isGood ? "✡" : "✦"}
        </div>
      </div>
    );
  };

  const era = currentEra ? ERAS_DATA.find((e) => e.id === currentEra) : null;
  const dilemma = dilemmasForEra[dilemmaIndex];

  const globalCSS = `
    @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Frank+Ruhl+Libre:wght@300;400;500;700;900&display=swap');
    @keyframes floatUp { 0% { transform: translateY(0) rotate(0deg); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; } }
    @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes pulseGlow { 0%, 100% { filter: drop-shadow(0 0 12px rgba(201,169,110,0.3)); } 50% { filter: drop-shadow(0 0 28px rgba(201,169,110,0.6)); } }
    @keyframes scaleIn { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
    @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
    @keyframes wiggle { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
    @keyframes bounceIn { 0% { opacity:0; transform: scale(0.3); } 50% { transform: scale(1.05); } 70% { transform: scale(0.95); } 100% { opacity:1; transform: scale(1); } }
    @keyframes shakeX { 0%, 100% { transform: translateX(0); } 10%, 30%, 50%, 70%, 90% { transform: translateX(-6px); } 20%, 40%, 60%, 80% { transform: translateX(6px); } }
    @keyframes flashGreen { 0% { opacity: 0.55; } 100% { opacity: 0; } }
    @keyframes flashRed { 0% { opacity: 0.45; } 100% { opacity: 0; } }
    @keyframes correctPop { 0% { transform: scale(0); opacity:0; } 50% { transform: scale(1.3); } 100% { transform: scale(1); opacity:1; } }
    @keyframes incorrectShake { 0%, 100% { transform: translateX(0) rotate(0); } 25% { transform: translateX(-8px) rotate(-2deg); } 75% { transform: translateX(8px) rotate(2deg); } }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Crimson Pro', Georgia, serif; }
    button { font-family: 'Crimson Pro', Georgia, serif; }
    ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: #C9A96E44; border-radius: 4px; }
    @keyframes seyioShimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
    @keyframes seyioPulse { 0% { transform: scale(1); } 50% { transform: scale(1.02); } 100% { transform: scale(1); } }
  `;

  // ── בי"ה MARKER ─────────────────────────────────────────
  const ByhMarker = () => (
    <div style={{
      position: "absolute", top: 12, [isRTL ? "left" : "right"]: 16, zIndex: 10,
      fontFamily: "'Frank Ruhl Libre', serif", fontSize: 14, color: `${gold}55`,
      letterSpacing: 1, direction: "rtl",
    }}>בי״ה</div>
  );

  // ── CROWN placeholder — à remplacer par image IA ────────
  // KeterTorah retiré — image IA à venir

  // ═══════════════════════════════════════════════════════════
  // SEYIO LAB SPLASH SCREEN
  // ═══════════════════════════════════════════════════════════
  if (screen === "splash") {
    const SIGMA_CLR = "#6C6FFF";
    const TXT_CLR = "#F0F0FF";
    const S_LETTERS = [
      { char: "S", x: -2, row: 0, color: TXT_CLR, w: 900, sz: 1 },
      { char: "Σ", x: -1, row: 0, color: SIGMA_CLR, w: 900, sz: 1 },
      { char: "Y", x: 0,  row: 0, color: TXT_CLR, w: 900, sz: 1 },
      { char: "I", x: 1,  row: 0, color: TXT_CLR, w: 900, sz: 1 },
      { char: "O", x: 2,  row: 0, color: TXT_CLR, w: 900, sz: 1 },
      { char: "L", x: -0.7, row: 1, color: "#9090A8", w: 400, sz: 0.5 },
      { char: "A", x: 0,  row: 1, color: "#9090A8", w: 400, sz: 0.5 },
      { char: "B", x: 0.7, row: 1, color: "#9090A8", w: 400, sz: 0.5 },
    ];

    const bSz = 54;
    return (
      <div style={{
        position: "fixed", inset: 0, zIndex: 99999, background: "#0A0B14",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden",
        opacity: splPhase === "done" ? 0 : 1, transition: "opacity 0.5s ease",
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700;900&display=swap');
          @keyframes seyioShimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        `}</style>
        {/* Radial glow */}
        <div style={{
          position: "absolute", width: 380, height: 380, borderRadius: "50%",
          background: `radial-gradient(circle, ${SIGMA_CLR}12 0%, transparent 70%)`,
          opacity: splPhase !== "wait" ? 1 : 0, transition: "opacity 1.5s ease",
        }} />
        {/* Letters */}
        <div style={{ position: "relative", width: 320, height: 110 }}>
          {S_LETTERS.map((L, idx) => {
            const sp = scatterPos[idx];
            const conv = splPhase !== "wait";
            const lSz = bSz * L.sz;
            const fX = L.x * (lSz * 0.82);
            const fY = L.row === 0 ? -18 : 32;
            return (
              <div key={idx} style={{
                position: "absolute", left: "50%", top: "50%",
                transform: conv
                  ? `translate(calc(-50% + ${fX}px), calc(-50% + ${fY}px)) rotate(0deg) scale(1)`
                  : `translate(calc(-50% + ${sp.x}px), calc(-50% + ${sp.y}px)) rotate(${sp.rot}deg) scale(${sp.sc})`,
                transition: conv
                  ? `transform 1.5s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.07}s, opacity 0.6s ease ${idx * 0.05}s`
                  : "none",
                opacity: splPhase === "wait" ? 0 : 1,
                fontSize: lSz, fontWeight: L.w, color: L.color,
                fontFamily: "'Inter', sans-serif",
                letterSpacing: L.row === 1 ? 8 : 3,
                userSelect: "none", whiteSpace: "nowrap",
                ...(splPhase === "shimmer" ? {
                  background: `linear-gradient(90deg, ${L.color} 0%, ${L.color} 30%, #ffffff 50%, ${L.color} 70%, ${L.color} 100%)`,
                  backgroundSize: "200% 100%",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: `seyioShimmer 0.9s ease ${idx * 0.06}s forwards`,
                } : {}),
              }}>
                {L.char}
              </div>
            );
          })}
        </div>
        {/* Bottom accent line */}
        <div style={{
          position: "absolute", bottom: "18%",
          width: splPhase === "shimmer" ? 100 : 0, height: 1,
          background: `linear-gradient(90deg, transparent, ${SIGMA_CLR}55, transparent)`,
          transition: "width 0.8s ease 0.3s",
        }} />
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // LANG SELECT
  // ═══════════════════════════════════════════════════════════
  if (screen === "lang") {
    return (
      <div style={containerStyle}>
        <style>{globalCSS}</style>
        <FloatingParticles count={12} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: 28, position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 80, marginBottom: 16, animation: "pulseGlow 3s ease infinite", filter: "drop-shadow(0 0 24px rgba(201,169,110,0.2))" }}>✡</div>
          <div style={{ fontFamily: "'Frank Ruhl Libre', serif", fontSize: 56, fontWeight: 900, color: gold, letterSpacing: 4, textShadow: "0 3px 28px rgba(201,169,110,0.25)" }}>שלשלת</div>
          <div style={{ textAlign: "center", color: `${gold}30`, fontSize: 11, letterSpacing: 6, margin: "20px 0" }}>✦ ✦ ✦</div>
          <div style={{ fontSize: 16, color: "#8A7A60", marginBottom: 24, fontStyle: "italic" }}>Choose your language / Choisissez / בחרו שפה</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 320 }}>
            {[
              { code: "fr", flag: "🇫🇷", label: "Français" },
              { code: "en", flag: "🇬🇧", label: "English" },
              { code: "he", flag: "🇮🇱", label: "עברית" },
            ].map((l, idx) => (
              <button key={l.code} onClick={() => { setLang(l.code); transition("title"); }} style={{
                background: "linear-gradient(145deg, rgba(50,40,20,0.95), rgba(38,30,16,0.95))",
                border: `1px solid ${gold}22`, borderRadius: 16, padding: "18px 24px",
                color: goldLight, fontSize: 21, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 16, justifyContent: "center",
                animation: `fadeSlideUp 0.5s ease ${idx * 0.15}s both`,
                transition: "all 0.25s ease",
                boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = gold + "55"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 6px 20px rgba(0,0,0,0.2), 0 0 0 1px ${gold}15`; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = gold + "22"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.15)"; }}
              >
                <span style={{ fontSize: 30 }}>{l.flag}</span> {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // TITLE SCREEN
  // ═══════════════════════════════════════════════════════════
  if (screen === "title") {
    return (
      <div style={containerStyle}>
        <style>{globalCSS}</style>
        <FloatingParticles count={20} />
        <ByhMarker />
        <div style={{ ...opStyle, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: 28, textAlign: "center", position: "relative", zIndex: 1 }}>
          {/* Crown image — Keter Torah */}
          <img
            src={IMG + "crown.webp"}
            alt="Keter Torah"
            style={{ width: 220, height: "auto", marginBottom: 10, animation: "fadeSlideUp 0.7s ease 0.05s both, pulseGlow 4s ease 1s infinite", filter: "drop-shadow(0 4px 20px rgba(201,169,110,0.25))" }}
            onError={(ev) => { ev.currentTarget.style.display = "none"; }}
          />
          <div style={{ fontFamily: "'Frank Ruhl Libre', serif", fontSize: 60, fontWeight: 900, color: gold, letterSpacing: 5, textShadow: "0 3px 28px rgba(201,169,110,0.25)", animation: "scaleIn 0.8s ease" }}>{i.title_hebrew}</div>
          <div style={{ fontSize: 28, fontWeight: 300, color: goldLight, letterSpacing: 10, textTransform: "uppercase", marginTop: 6, animation: "fadeSlideUp 0.6s ease 0.2s both" }}>{i.title_latin}</div>
          <div style={{ fontSize: 18, color: "#A89070", fontStyle: "italic", marginTop: 22, maxWidth: 360, lineHeight: 1.75, animation: "fadeSlideUp 0.6s ease 0.4s both" }}>
            {i.subtitle}<br /><span style={{ fontSize: 15, color: "#8A7A60" }}>{i.subtitle2}</span>
          </div>
          {/* Ornamental divider */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, margin: "28px 0", animation: "fadeIn 1s ease 0.6s both" }}>
            <div style={{ width: 60, height: 1, background: `linear-gradient(90deg, transparent, ${gold}66)` }} />
            <span style={{ color: `${gold}44`, fontSize: 10, letterSpacing: 4 }}>✦</span>
            <div style={{ width: 60, height: 1, background: `linear-gradient(270deg, transparent, ${gold}66)` }} />
          </div>
          {/* Rotating quote */}
          <div style={{
            fontSize: 16, color: "#8A7A60", fontStyle: "italic", maxWidth: 360, lineHeight: 1.9,
            marginBottom: 40, animation: "fadeSlideUp 0.6s ease 0.8s both",
            padding: "0 10px",
          }}>
            {t(QUOTES[quoteIndex].text, lang)}<br /><span style={{ fontSize: 13, color: "#6A5A40", fontStyle: "normal" }}>{t(QUOTES[quoteIndex].src, lang)}</span>
          </div>
          <div style={{ animation: "bounceIn 0.6s ease 1s both", width: "100%", maxWidth: 320 }}>
            <Btn primary onClick={() => transition("era_select")}>{i.start}</Btn>
          </div>
          <div style={{ fontSize: 12, color: "#4A3A20", marginTop: 24, letterSpacing: 1 }}>{i.sources_footer}</div>
          <button onClick={() => { setScreen("lang"); }} style={{ marginTop: 14, background: "none", border: "none", color: "#6A5A40", fontSize: 14, cursor: "pointer", opacity: 0.7, transition: "opacity 0.2s" }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
            onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}
          >
            🌐 {lang === "fr" ? "Changer de langue" : lang === "en" ? "Change language" : "שנה שפה"}
          </button>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // ERA SELECT
  // ═══════════════════════════════════════════════════════════
  if (screen === "era_select") {
    return (
      <div style={containerStyle}>
        <style>{globalCSS}</style>
        <div style={{ ...opStyle, padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: gold }}>{i.timeline}</div>
              <div style={{ fontSize: 14, color: "#8A7A60" }}>{currentRank.name} • {xp} XP</div>
            </div>
            <button onClick={() => transition("collection")} style={{ background: cardBg, border: `1px solid ${gold}33`, color: gold, padding: "8px 16px", borderRadius: 8, fontSize: 15, cursor: "pointer", fontFamily: "'Crimson Pro', serif" }}>📜 {i.collection}</button>
          </div>

          <div style={{ background: cardBg, borderRadius: 12, padding: "12px 16px", marginBottom: 18, border: `1px solid ${gold}15` }}>
            <StatBar label={i.stats.torah} value={stats.torah} icon="📖" color="#C9A96E" />
            <StatBar label={i.stats.emunah} value={stats.emunah} icon="🕯️" color="#DAA520" />
            <StatBar label={i.stats.kehila} value={stats.kehila} icon="🤝" color="#8B9E6B" />
            <StatBar label={i.stats.zikaron} value={stats.zikaron} icon="🏛️" color="#8B8BBB" />
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", [isRTL ? "right" : "left"]: 20, top: 0, bottom: 0, width: 2, background: `linear-gradient(to bottom, ${gold}44, ${gold}11)` }} />
            {ERAS_DATA.map((e, idx) => {
              const unlocked = unlockedEras.includes(e.id);
              const done = completedEras.includes(e.id);
              return (
                <div key={e.id} onClick={() => unlocked && startEra(e.id)} style={{
                  display: "flex", alignItems: "flex-start", marginBottom: 12, position: "relative",
                  [isRTL ? "paddingRight" : "paddingLeft"]: 50, opacity: unlocked ? 1 : 0.35,
                  cursor: unlocked ? "pointer" : "default", transition: "opacity 0.3s",
                  animation: `fadeSlideUp 0.4s ease ${idx * 0.06}s both`,
                }}>
                  <div style={{
                    position: "absolute", [isRTL ? "right" : "left"]: 12, top: 14, width: 20, height: 20, borderRadius: "50%",
                    background: done ? gold : unlocked ? `${e.color}88` : "#333",
                    border: `2px solid ${done ? gold : unlocked ? e.color : "#444"}`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, zIndex: 1, color: "#1a1408",
                  }}>{done ? "✓" : ""}</div>
                  <div style={{ flex: 1, background: cardBg, borderRadius: 12, overflow: "hidden", border: `1px solid ${unlocked ? e.color + "40" : "#252520"}`, transition: "border-color 0.2s" }}>

                    {/* Image zone — graceful gradient fallback if image blocked */}
                    {unlocked && (
                      <div style={{ position: "relative", width: "100%", height: 90, overflow: "hidden", flexShrink: 0,
                        background: `linear-gradient(135deg, ${e.color}55 0%, ${e.color}22 50%, rgba(20,14,6,0.95) 100%)`,
                      }}>
                        <img
                          src={e.image} alt=""
                          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }}
                          onError={(ev) => { ev.currentTarget.style.display = "none"; }}
                        />
                        {/* Subtle decorative pattern when no image */}
                        <div style={{ position: "absolute", inset: 0,
                          backgroundImage: `radial-gradient(circle at 20% 50%, ${e.color}22 0%, transparent 60%), radial-gradient(circle at 80% 30%, ${e.color}15 0%, transparent 50%)`,
                        }} />
                        {/* Hebrew era name as watermark */}
                        <div style={{ position: "absolute", right: 12, bottom: 6, fontFamily: "'Frank Ruhl Libre', serif", fontSize: 28, fontWeight: 900, color: `${e.color}25`, letterSpacing: 2 }}>
                          {e.hebrewName}
                        </div>
                        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 30%, rgba(30,22,10,0.7) 100%)" }} />
                      </div>
                    )}

                    {/* Text content — always in normal flow */}
                    <div style={{ padding: "11px 14px 13px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                          <span style={{ fontSize: 18 }}>{e.icon}</span>
                          <span style={{ fontSize: 17, fontWeight: 700, color: unlocked ? goldLight : "#555" }}>{t(e.name, lang)}</span>
                          <span style={{ fontSize: 13, color: `${gold}66`, fontFamily: "'Frank Ruhl Libre', serif" }}>{e.hebrewName}</span>
                        </div>
                        {done && <span style={{ fontSize: 11, color: gold, background: `${gold}15`, padding: "2px 8px", borderRadius: 6, flexShrink: 0, fontWeight: 600 }}>✓ {i.completed}</span>}
                      </div>
                      <div style={{ fontSize: 13, color: "#7A7060", marginTop: 3 }}>{t(e.subtitle, lang)} · {e.period}</div>
                      {unlocked && (
                        <div style={{ fontSize: 13, color: "#6A5A44", marginTop: 6, lineHeight: 1.6 }}>{t(e.description, lang)}</div>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // STORY (DILEMMAS)
  // ═══════════════════════════════════════════════════════════
  if (screen === "story" && era && dilemma) {
    return (
      <div style={containerStyle}>
        <style>{globalCSS}</style>
        <FeedbackOverlay />
        <div style={{ ...opStyle, padding: 18, animation: feedbackFlash === "incorrect" ? "shakeX 0.5s ease" : "none" }}>
          {/* Back button */}
          <button onClick={() => transition("era_select")} style={{
            background: "none", border: `1px solid ${gold}25`, borderRadius: 10,
            color: gold, padding: "7px 12px", cursor: "pointer", fontSize: 15,
            marginBottom: 12, transition: "border-color 0.2s",
          }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = gold + "66"}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = gold + "25"}
          >← {i.back}</button>

          <div style={{ marginBottom: 16, borderRadius: 16, overflow: "hidden", position: "relative", border: `1px solid ${era.color}35`, boxShadow: `0 4px 20px rgba(0,0,0,0.3)` }}>
            {/* Era image with fallback color */}
            <div style={{ width: "100%", height: 110,
              background: `linear-gradient(135deg, ${era.color}50 0%, ${era.color}28 40%, rgba(15,10,4,0.98) 100%)`,
              position: "relative", overflow: "hidden" }}>
              {/* Decorative radial glows */}
              <div style={{ position: "absolute", inset: 0,
                backgroundImage: `radial-gradient(ellipse at 15% 50%, ${era.color}30 0%, transparent 65%), radial-gradient(ellipse at 85% 20%, ${era.color}18 0%, transparent 55%)`,
              }} />
              {/* Hebrew watermark */}
              <div style={{ position: "absolute", right: 14, bottom: 8, fontFamily: "'Frank Ruhl Libre', serif", fontSize: 34, fontWeight: 900, color: `${era.color}20`, letterSpacing: 3 }}>
                {era.hebrewName}
              </div>
              {era.image && (
                <img
                  src={era.image} alt=""
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 25%" }}
                  onError={(ev) => { ev.currentTarget.style.display = "none"; }}
                />
              )}
              {/* Gradient overlay */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(10,8,4,0.15) 0%, rgba(22,16,8,0.6) 55%, rgba(36,28,14,0.97) 100%)" }} />
              {/* Era title overlaid on image */}
              <div style={{ position: "absolute", bottom: 0, inset: "auto 0 0 0", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 22 }}>{era.icon}</span>
                    <span style={{ fontSize: 20, fontWeight: 700, color: goldLight, letterSpacing: 0.5 }}>{t(era.name, lang)}</span>
                    <span style={{ fontSize: 14, color: `${gold}88`, fontFamily: "'Frank Ruhl Libre', serif" }}>{era.hebrewName}</span>
                  </div>
                  <div style={{ fontSize: 13, color: `${gold}77`, marginTop: 1 }}>{t(era.subtitle, lang)} · {era.period}</div>
                </div>
                <div style={{ fontSize: 14, color: gold, background: `rgba(0,0,0,0.5)`, backdropFilter: "blur(4px)", padding: "4px 14px", borderRadius: 20, border: `1px solid ${gold}35`, fontWeight: 700, flexShrink: 0 }}>
                  {i.dilemma_count(dilemmaIndex + 1, dilemmasForEra.length)}
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: cardBg, borderRadius: 14, padding: "14px 18px", marginBottom: 18, border: cardBorder, boxShadow: "0 2px 12px rgba(0,0,0,0.15)" }}>
            <StatBar label={i.stats.torah} value={stats.torah} icon="📖" color="#C9A96E" />
            <StatBar label={i.stats.emunah} value={stats.emunah} icon="🕯️" color="#DAA520" />
            <StatBar label={i.stats.kehila} value={stats.kehila} icon="🤝" color="#8B9E6B" />
            <StatBar label={i.stats.zikaron} value={stats.zikaron} icon="🏛️" color="#8B8BBB" />
          </div>

          {/* Dilemma card with ornamental feel */}
          <div style={{
            background: "linear-gradient(170deg, rgba(55,44,22,0.95), rgba(40,32,16,0.98))",
            borderRadius: 18, padding: "26px 24px", marginBottom: 18,
            border: `1px solid ${gold}22`,
            boxShadow: `0 8px 40px rgba(0,0,0,0.3), inset 0 1px 0 ${gold}10`,
            animation: "scaleIn 0.4s ease",
            position: "relative",
          }}>
            {/* Top ornament */}
            <div style={{ textAlign: "center", color: `${gold}30`, fontSize: 11, letterSpacing: 6, marginBottom: 16 }}>✦ ✦ ✦</div>
            <div style={{ fontSize: 22, lineHeight: 1.85, color: goldLight }}>{t(dilemma.text, lang)}</div>
            {/* Bottom ornament + source */}
            <div style={{ textAlign: "center", color: `${gold}30`, fontSize: 11, letterSpacing: 6, marginTop: 18, marginBottom: 10 }}>· · ·</div>
            <div style={{ fontSize: 14, color: "#7A6A50", fontStyle: "italic", textAlign: "center" }}>📖 {dilemma.source}</div>
          </div>

          {!showResult ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {dilemma.choices.map((ch, ci) => (
                <button key={ci} onClick={() => handleChoice(ch)} style={{
                  background: "linear-gradient(145deg, rgba(50,40,20,0.95), rgba(40,32,16,0.95))",
                  border: `1px solid ${gold}25`, borderRadius: 16, padding: "20px 22px",
                  color: goldLight, fontSize: 20, textAlign: isRTL ? "right" : "left", cursor: "pointer",
                  lineHeight: 1.65, transition: "all 0.25s ease",
                  animation: `fadeSlideUp 0.4s ease ${ci * 0.12}s both`,
                  boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
                  position: "relative", overflow: "hidden",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = gold + "55"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 6px 20px rgba(0,0,0,0.25), 0 0 0 1px ${gold}20`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = gold + "25"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.15)"; }}
                >
                  <span style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: 34, height: 34, borderRadius: 10,
                    background: `${gold}15`, border: `1px solid ${gold}25`,
                    color: gold, fontWeight: 700, marginInlineEnd: 14, fontSize: 18,
                    fontFamily: "'Frank Ruhl Libre', serif", flexShrink: 0, verticalAlign: "top",
                  }}>{ci === 0 ? "א" : "ב"}</span>
                  {t(ch.text, lang)}
                </button>
              ))}
            </div>
          ) : (
            <div style={{ animation: "fadeSlideUp 0.5s ease" }}>
              {/* Verdict banner */}
              {(() => {
                const net = Object.values(showResult.effects).reduce((s, v) => s + v, 0);
                const isGood = net > 12;
                const xpChange = isGood ? Math.round(net * 1.2) : -Math.abs(8 - net);
                return (
                  <div style={{
                    display: "flex", alignItems: "center", gap: 14, padding: "16px 20px",
                    borderRadius: 14, marginBottom: 14,
                    background: isGood
                      ? "linear-gradient(135deg, rgba(80,140,60,0.2), rgba(60,110,40,0.08))"
                      : "linear-gradient(135deg, rgba(180,80,60,0.18), rgba(140,60,40,0.06))",
                    border: `1px solid ${isGood ? "rgba(120,180,80,0.35)" : "rgba(200,100,80,0.3)"}`,
                  }}>
                    <span style={{ fontSize: 32, flexShrink: 0, animation: isGood ? "correctPop 0.5s ease" : "incorrectShake 0.4s ease 2" }}>{isGood ? "✡" : "✦"}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 19, fontWeight: 600, color: isGood ? "#A8CC7A" : "#CC8877", lineHeight: 1.4 }}>
                        {isGood ? i.verdict_good : i.verdict_ok}
                      </div>
                      <div style={{ fontSize: 15, marginTop: 4, color: isGood ? "#8BAA6A" : "#AA7766", fontWeight: 700 }}>
                        {xpChange > 0 ? `+${xpChange}` : xpChange} XP
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div style={{
                background: "linear-gradient(160deg, rgba(50,40,22,0.95), rgba(38,30,16,0.98))",
                borderRadius: 18, padding: "22px 24px",
                border: `1px solid ${gold}18`,
                marginBottom: 16,
                boxShadow: `0 4px 20px rgba(0,0,0,0.2), inset 0 1px 0 ${gold}08`,
              }}>
                <div style={{ fontSize: 13, color: `${gold}88`, fontWeight: 600, marginBottom: 12, letterSpacing: 2, textTransform: "uppercase" }}>📖 {i.teaching}</div>
                <div style={{ fontSize: 20, lineHeight: 1.85, color: goldLight }}>{t(showResult.result, lang)}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18, paddingTop: 16, borderTop: `1px solid ${gold}10` }}>
                  {Object.entries(showResult.effects).map(([key, val]) => {
                    if (!val) return null;
                    const labels = i.stats;
                    const icons = { torah: "📖", emunah: "🕯️", kehila: "🤝", zikaron: "🏛️" };
                    return (
                      <span key={key} style={{ fontSize: 15, padding: "5px 12px", borderRadius: 8, background: val > 0 ? "rgba(100,160,80,0.15)" : "rgba(180,80,80,0.15)", color: val > 0 ? "#9CBB7A" : "#CC8888", animation: "bounceIn 0.4s ease", fontWeight: 600 }}>
                        {icons[key]} {labels[key]} {val > 0 ? `+${val}` : val}
                      </span>
                    );
                  })}
                </div>
              </div>
              <Btn primary onClick={nextStep}>
                {dilemmaIndex + 1 < dilemmasForEra.length ? `${i.next_dilemma} →` : `${i.to_bet_midrash} →`}
              </Btn>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // STUDY SCREEN (BEIT MIDRASH)
  // ═══════════════════════════════════════════════════════════
  if (screen === "study" && studyQuestion) {
    const sq = studyQuestion;
    const isQuiz = sq.type === "quiz";
    const isChrono = sq.type === "chrono";
    const isMatch = sq.type === "match";

    return (
      <div style={containerStyle}>
        <style>{globalCSS}</style>
        <FeedbackOverlay />
        <div style={{ ...opStyle, padding: 18, minHeight: "100vh", display: "flex", flexDirection: "column", animation: feedbackFlash === "incorrect" ? "shakeX 0.5s ease" : "none" }}>
          <div style={{ textAlign: "center", marginBottom: 24, marginTop: 24 }}>
            <div style={{ fontSize: 36, marginBottom: 6, animation: "wiggle 2s ease infinite" }}>📜</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: gold, fontFamily: "'Frank Ruhl Libre', serif" }}>{i.bet_midrash}</div>
            <div style={{ fontSize: 16, color: "#8A7A60", fontStyle: "italic" }}>{i.bet_midrash_sub}</div>
          </div>

          <div style={{ background: cardBg, borderRadius: 16, padding: "22px 20px", border: `1px solid ${gold}20`, flex: 1, animation: "scaleIn 0.4s ease" }}>
            <div style={{ fontSize: 22, lineHeight: 1.8, color: goldLight, marginBottom: 22, textAlign: "center" }}>
              {t(sq.question, lang)}
            </div>

            {/* QUIZ */}
            {isQuiz && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {sq.options.map((opt, oi) => {
                  const optText = typeof opt === "string" ? opt : t(opt, lang);
                  const isCorrect = oi === sq.answer;
                  const isSel = studyAnswer === oi;
                  const done = studyAnswer !== null;
                  let bg = "rgba(42,33,18,0.9)";
                  let bc = gold + "30";
                  if (done && isCorrect) { bg = "rgba(80,140,60,0.3)"; bc = "#6B9E23"; }
                  else if (done && isSel && !isCorrect) { bg = "rgba(160,60,60,0.3)"; bc = "#CC5555"; }
                  return (
                    <button key={oi} onClick={() => handleStudyAnswer(oi)} disabled={done} style={{
                      background: bg, border: `1px solid ${bc}`, borderRadius: 12, padding: "16px 20px",
                      color: goldLight, fontSize: 20, textAlign: isRTL ? "right" : "left",
                      cursor: done ? "default" : "pointer", fontFamily: "'Crimson Pro', serif",
                      transition: "all 0.3s", opacity: done && !isCorrect && !isSel ? 0.45 : 1,
                    }}>
                      {done && isCorrect && "✓ "}{done && isSel && !isCorrect && "✗ "}{optText}
                    </button>
                  );
                })}
                {studyAnswer !== null && (
                  <div style={{ marginTop: 14, animation: "fadeSlideUp 0.4s ease" }}>
                    <div style={{ fontSize: 19, color: studyAnswer === sq.answer ? "#9CBB7A" : "#CC8888", fontWeight: 600 }}>
                      {studyAnswer === sq.answer ? `🎉 ${i.correct} ${i.xp_gained(25)}` : `❌ ${i.incorrect}`}
                    </div>
                    <div style={{ fontSize: 14, color: "#8A7A60", fontStyle: "italic", marginTop: 6 }}>📖 {sq.source}</div>
                  </div>
                )}
              </div>
            )}

            {/* CHRONO */}
            {isChrono && (
              <div>
                <div style={{ fontSize: 16, color: "#8A7A60", textAlign: "center", marginBottom: 14 }}>{i.drag_hint}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {sq.items.map((item, ii) => {
                    const pos = chronoOrder.indexOf(ii);
                    const selected = pos !== -1;
                    const correct = chronoValidated && sq.correctOrder.indexOf(ii) === pos;
                    const wrong = chronoValidated && selected && !correct;
                    return (
                      <button key={ii} onClick={() => handleChronoTap(ii)} style={{
                        background: wrong ? "rgba(160,60,60,0.25)" : correct ? "rgba(80,140,60,0.25)" : selected ? `${gold}20` : "rgba(42,33,18,0.9)",
                        border: `1px solid ${correct ? "#6B9E23" : wrong ? "#CC5555" : selected ? gold : gold + "30"}`,
                        borderRadius: 12, padding: "16px 20px", color: goldLight, fontSize: 19,
                        textAlign: isRTL ? "right" : "left", cursor: chronoValidated ? "default" : "pointer",
                        fontFamily: "'Crimson Pro', serif", display: "flex", alignItems: "center", gap: 12,
                        transition: "all 0.2s",
                      }}>
                        {selected && <span style={{ background: gold, color: "#1a1408", borderRadius: "50%", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, flexShrink: 0 }}>{pos + 1}</span>}
                        {t(item, lang)}
                      </button>
                    );
                  })}
                </div>
                {!chronoValidated && chronoOrder.length === sq.items.length && (
                  <div style={{ marginTop: 14 }}>
                    <Btn primary onClick={validateChrono}>{i.validate}</Btn>
                  </div>
                )}
                {!chronoValidated && chronoOrder.length > 0 && chronoOrder.length < sq.items.length && (
                  <button onClick={() => setChronoOrder([])} style={{ marginTop: 10, background: "none", border: "none", color: "#8A7A60", fontSize: 14, cursor: "pointer", textDecoration: "underline", fontFamily: "'Crimson Pro', serif" }}>↻ {i.reset}</button>
                )}
                {chronoValidated && (
                  <div style={{ marginTop: 14, animation: "fadeSlideUp 0.4s ease" }}>
                    {chronoOrder.every((v, idx2) => v === sq.correctOrder[idx2])
                      ? <div style={{ fontSize: 19, color: "#9CBB7A", fontWeight: 600 }}>🎉 {i.correct} {i.xp_gained(30)}</div>
                      : <div>
                          <div style={{ fontSize: 19, color: "#CC8888", fontWeight: 600, marginBottom: 8 }}>❌ {i.incorrect}</div>
                          <div style={{ fontSize: 16, color: "#8A7A60" }}>{i.correct_order} {sq.correctOrder.map((ci) => t(sq.items[ci], lang)).join(" → ")}</div>
                        </div>
                    }
                    <div style={{ fontSize: 13, color: "#8A7A60", fontStyle: "italic", marginTop: 8 }}>📖 {sq.source}</div>
                  </div>
                )}
              </div>
            )}

            {/* MATCH */}
            {isMatch && (
              <div>
                <div style={{ fontSize: 16, color: "#8A7A60", textAlign: "center", marginBottom: 14 }}>{i.match_hint}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {/* Left column */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {sq.pairs.map((p, pi) => {
                      const paired = matchPairs.find((m) => m.left === pi);
                      const selected = matchSelLeft === pi;
                      const correct = matchValidated && paired && paired.right === pi;
                      const wrong = matchValidated && paired && paired.right !== pi;
                      return (
                        <button key={pi} onClick={() => handleMatchTap("left", pi)} style={{
                          background: wrong ? "rgba(160,60,60,0.25)" : correct ? "rgba(80,140,60,0.25)" : selected ? `${gold}30` : "rgba(42,33,18,0.9)",
                          border: `1px solid ${correct ? "#6B9E23" : wrong ? "#CC5555" : selected ? gold : gold + "30"}`,
                          borderRadius: 10, padding: "14px", color: goldLight, fontSize: 18,
                          cursor: matchValidated ? "default" : "pointer", fontFamily: "'Crimson Pro', serif",
                          transition: "all 0.2s",
                        }}>{t(p.left, lang)}</button>
                      );
                    })}
                  </div>
                  {/* Right column (shuffled) */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {sq.pairs.map((_, ri) => {
                      const paired = matchPairs.find((m) => m.right === ri);
                      const correct = matchValidated && paired && paired.left === ri;
                      const wrong = matchValidated && paired && paired.left !== ri;
                      return (
                        <button key={ri} onClick={() => handleMatchTap("right", ri)} style={{
                          background: wrong ? "rgba(160,60,60,0.25)" : correct ? "rgba(80,140,60,0.25)" : paired ? `${gold}15` : "rgba(42,33,18,0.9)",
                          border: `1px solid ${correct ? "#6B9E23" : wrong ? "#CC5555" : paired ? gold + "55" : gold + "30"}`,
                          borderRadius: 10, padding: "14px", color: goldLight, fontSize: 18,
                          cursor: matchValidated ? "default" : "pointer", fontFamily: "'Crimson Pro', serif",
                          transition: "all 0.2s",
                        }}>{t(sq.pairs[ri].right, lang)}</button>
                      );
                    })}
                  </div>
                </div>
                {!matchValidated && matchPairs.length === sq.pairs.length && (
                  <div style={{ marginTop: 14 }}><Btn primary onClick={validateMatch}>{i.validate}</Btn></div>
                )}
                {!matchValidated && matchPairs.length > 0 && matchPairs.length < sq.pairs.length && (
                  <button onClick={() => { setMatchPairs([]); setMatchSelLeft(null); }} style={{ marginTop: 10, background: "none", border: "none", color: "#8A7A60", fontSize: 14, cursor: "pointer", textDecoration: "underline", fontFamily: "'Crimson Pro', serif" }}>↻ {i.reset}</button>
                )}
                {matchValidated && (
                  <div style={{ marginTop: 14, animation: "fadeSlideUp 0.4s ease" }}>
                    {matchPairs.every((m) => m.left === m.right) && matchPairs.length === sq.pairs.length
                      ? <div style={{ fontSize: 19, color: "#9CBB7A", fontWeight: 600 }}>🎉 {i.correct} {i.xp_gained(30)}</div>
                      : <div style={{ fontSize: 19, color: "#CC8888", fontWeight: 600 }}>❌ {i.incorrect}</div>
                    }
                    <div style={{ fontSize: 13, color: "#8A7A60", fontStyle: "italic", marginTop: 8 }}>📖 {sq.source}</div>
                  </div>
                )}
              </div>
            )}
          </div>

          {((isQuiz && studyAnswer !== null) || (isChrono && chronoValidated) || (isMatch && matchValidated)) && (
            <div style={{ marginTop: 16 }}>
              <Btn primary onClick={() => transition("summary")}>{i.see_summary} →</Btn>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // SUMMARY
  // ═══════════════════════════════════════════════════════════
  if (screen === "summary") {
    const eraObj = ERAS_DATA.find((e) => e.id === currentEra);
    const eraIdx = ERAS_DATA.findIndex((e) => e.id === currentEra);
    const nextEra = eraIdx + 1 < ERAS_DATA.length ? ERAS_DATA[eraIdx + 1] : null;
    const newScrolls = SCROLLS.filter((s) => s.era === currentEra);
    const newFigs = FIGURES.filter((f) => f.era === currentEra);

    return (
      <div style={containerStyle}>
        <style>{globalCSS}</style>
        <FloatingParticles count={12} />
        <div style={{ ...opStyle, padding: 18, textAlign: "center", position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 48, marginTop: 24, marginBottom: 10, animation: "bounceIn 0.6s ease" }}>{eraObj?.icon}</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: gold, animation: "fadeSlideUp 0.5s ease 0.1s both" }}>{i.era_complete(t(eraObj?.name, lang))}</div>
          <div style={{ fontSize: 15, color: "#8A7A60", marginBottom: 24, animation: "fadeSlideUp 0.5s ease 0.2s both" }}>{t(eraObj?.subtitle, lang)}</div>

          <div style={{ background: cardBg, borderRadius: 14, padding: 18, marginBottom: 16, border: `1px solid ${gold}20`, animation: "fadeSlideUp 0.5s ease 0.3s both" }}>
            <div style={{ fontSize: 34, fontWeight: 700, color: gold }}>{xp} XP</div>
            <div style={{ fontSize: 17, color: goldLight, marginTop: 4 }}>{i.rank_label} : {currentRank.name}</div>
            {nextRank && <div style={{ fontSize: 13, color: "#8A7A60", marginTop: 4 }}>{i.next_rank(nextRank.name, nextRank.min - xp)}</div>}
          </div>

          <div style={{ background: cardBg, borderRadius: 14, padding: "14px 18px", marginBottom: 16, border: `1px solid ${gold}15`, animation: "fadeSlideUp 0.5s ease 0.4s both" }}>
            <StatBar label={i.stats.torah} value={stats.torah} icon="📖" color="#C9A96E" />
            <StatBar label={i.stats.emunah} value={stats.emunah} icon="🕯️" color="#DAA520" />
            <StatBar label={i.stats.kehila} value={stats.kehila} icon="🤝" color="#8B9E6B" />
            <StatBar label={i.stats.zikaron} value={stats.zikaron} icon="🏛️" color="#8B8BBB" />
          </div>

          {(newScrolls.length > 0 || newFigs.length > 0) && (
            <div style={{ background: cardBg, borderRadius: 14, padding: "16px 18px", marginBottom: 16, border: `1px solid ${gold}15`, textAlign: isRTL ? "right" : "left", animation: "fadeSlideUp 0.5s ease 0.5s both" }}>
              <div style={{ fontSize: 16, color: gold, fontWeight: 600, marginBottom: 12 }}>🔓 {i.unlocked}</div>
              {newScrolls.map((s) => (
                <div key={s.id} style={{ fontSize: 15, color: goldLight, marginBottom: 8, display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ fontSize: 22 }}>{s.icon}</span>
                  <div><strong>{t(s.name, lang)}</strong> — <span style={{ color: "#8A7A60" }}>{t(s.desc, lang)}</span></div>
                </div>
              ))}
              {newFigs.map((f) => (
                <div key={f.id} style={{ fontSize: 15, color: goldLight, marginBottom: 8, display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ fontSize: 22 }}>{f.icon}</span>
                  <div><strong>{t(f.name, lang)}</strong> — <span style={{ color: "#8A7A60" }}>{t(f.title, lang)}</span></div>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
            {nextEra && unlockedEras.includes(nextEra.id) && (
              <Btn primary onClick={() => startEra(nextEra.id)}>{nextEra.icon} {i.next_era(t(nextEra.name, lang))} →</Btn>
            )}
            <Btn onClick={() => transition("era_select")}>← {i.back_timeline}</Btn>
          </div>
        </div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════
  // COLLECTION
  // ═══════════════════════════════════════════════════════════
  if (screen === "collection") {
    return (
      <div style={containerStyle}>
        <style>{globalCSS}</style>
        <div style={{ ...opStyle, padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: gold }}>{i.collection_title}</div>
              <div style={{ fontSize: 14, color: "#8A7A60" }}>{currentRank.name} • {xp} XP</div>
            </div>
            <Btn onClick={() => transition("era_select")} style={{ width: "auto", padding: "8px 16px", fontSize: 15 }}>← {i.back}</Btn>
          </div>

          <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
            {[
              { key: "scrolls", label: `📜 ${i.tab_scrolls}`, count: `${unlockedScrolls.length}/${SCROLLS.length}` },
              { key: "figures", label: `👤 ${i.tab_figures}`, count: `${unlockedFigures.length}/${FIGURES.length}` },
            ].map((tab) => (
              <button key={tab.key} onClick={() => setCollectionTab(tab.key)} style={{
                flex: 1, background: collectionTab === tab.key ? `${gold}22` : cardBg,
                border: `1px solid ${collectionTab === tab.key ? gold + "55" : gold + "15"}`,
                color: collectionTab === tab.key ? gold : "#8A7A60",
                padding: 12, borderRadius: 10, fontSize: 15, cursor: "pointer",
                fontFamily: "'Crimson Pro', serif", fontWeight: collectionTab === tab.key ? 600 : 400,
              }}>{tab.label} <span style={{ fontSize: 12 }}>({tab.count})</span></button>
            ))}
          </div>

          {collectionTab === "scrolls" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {SCROLLS.map((s, si) => {
                const unlocked = unlockedScrolls.includes(s.id);
                return (
                  <div key={s.id} style={{
                    background: cardBg, borderRadius: 12, padding: 16,
                    border: `1px solid ${unlocked ? gold + "30" : "#333"}`, opacity: unlocked ? 1 : 0.4,
                    animation: `fadeSlideUp 0.3s ease ${si * 0.05}s both`,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: 28 }}>{unlocked ? s.icon : "🔒"}</span>
                      <div>
                        <div style={{ fontSize: 17, fontWeight: 600, color: unlocked ? goldLight : "#666" }}>{t(s.name, lang)}</div>
                        <div style={{ fontSize: 14, color: "#8A7A60" }}>
                          {unlocked ? t(s.desc, lang) : `${i.unlock_hint} « ${t(ERAS_DATA.find((e) => e.id === s.era)?.name, lang)} »`}
                        </div>
                        {unlocked && <div style={{ fontSize: 12, color: "#6A5A40", fontStyle: "italic", marginTop: 4 }}>📖 {s.source}</div>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {collectionTab === "figures" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {FIGURES.map((f, fi) => {
                const unlocked = unlockedFigures.includes(f.id);
                const eraObj = ERAS_DATA.find((e) => e.id === f.era);
                const eraName = t(eraObj?.name, lang);
                return (
                  <div key={f.id} style={{
                    background: cardBg, borderRadius: 12, overflow: "hidden",
                    border: `1px solid ${unlocked ? gold + "30" : gold + "10"}`,
                    opacity: unlocked ? 1 : 0.55,
                    animation: `fadeSlideUp 0.3s ease ${fi * 0.05}s both`,
                  }}>
                    {/* Portrait */}
                    <div style={{ width: "100%", height: 110, overflow: "hidden", position: "relative", background: "#1a1408" }}>
                      {unlocked && f.image
                        ? <img src={f.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} onError={(ev) => { ev.currentTarget.style.display = "none"; }} />
                        : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 }}>{unlocked ? f.icon : "🔒"}</div>
                      }
                      {unlocked && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 50%, rgba(36,28,14,0.8))" }} />}
                    </div>
                    <div style={{ padding: "10px 10px 12px", textAlign: "center" }}>
                      <div style={{ fontSize: 15, fontWeight: 600, color: unlocked ? goldLight : "#8A7A60" }}>{t(f.name, lang)}</div>
                      <div style={{ fontSize: 12, color: unlocked ? "#8A7A60" : "#6A5A40", marginTop: 3 }}>
                        {unlocked ? t(f.title, lang) : `🔓 ${t(eraObj?.name, lang)}`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── FALLBACK ────────────────────────────────────────────
  return (
    <div style={containerStyle}>
      <style>{globalCSS}</style>
      <div style={{ padding: 24, textAlign: "center" }}>
        <p style={{ color: gold, fontSize: 18 }}>{i?.loading || "Loading..."}</p>
        <button onClick={() => setScreen("lang")} style={{ marginTop: 16, color: gold, background: "none", border: `1px solid ${gold}`, padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontSize: 16 }}>{i?.home || "Home"}</button>
      </div>
    </div>
  );
}
