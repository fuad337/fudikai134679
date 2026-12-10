// =====================================================================
//  Fudik AI — чат на 4 языках: русский, English, Azərbaycan, Türkçe
// =====================================================================

const LANGS = ["ru", "en", "az", "tr"];

function browserLang() {
  const l = ((typeof navigator !== "undefined" && navigator.language) || "ru").slice(0, 2).toLowerCase();
  return LANGS.includes(l) ? l : "ru";
}
let uiLang = localStorage.getItem("fudikAILang");
if (!LANGS.includes(uiLang)) uiLang = browserLang();

// ---------------------------------------------------------------------
//  Тексты интерфейса
// ---------------------------------------------------------------------
const UI = {
  ru: {
    nav_newchat: "Новый чат", nav_chat: "Чат", nav_knowledge: "База знаний", nav_plans: "Тарифы",
    side_label: "ВОЗМОЖНОСТИ",
    f1_t: "Умные ответы", f1_s: "Встроенная база знаний",
    f2_t: "Математика", f2_s: "Простые вычисления",
    f3_t: "Локальная память", f3_s: "Имя и история чата",
    f4_s: "В тарифе SUPER",
    status: "Работает без API",
    clear_title: "Очистить чат",
    top_chat: "Личный ИИ-помощник", top_kn: "База знаний", top_code: "Fudik AI Code", top_plans: "Тарифы",
    badge_chat: "NO API", badge_kn: "KNOWLEDGE", badge_code: "SUPER", badge_plans: "PLANS",
    mob_kn: "⌕ База знаний", mob_chat: "✉ Чат", mob_plans: "✧ Тарифы", mob_code: "⌘ Fudik AI Code",
    welcome_over: "ТВОЙ ЛИЧНЫЙ ПОМОЩНИК",
    welcome_h1: "Привет! Я <em>Fudik AI</em>",
    welcome_p: "Я простой бот без API. Спроси меня о чём-нибудь или выбери пример ниже.",
    q1_t: "Поздороваться", q1_s: "Начать разговор", q1_q: "Привет!",
    q2_t: "Твои возможности", q2_s: "Узнать обо мне", q2_q: "Что ты умеешь?",
    q3_t: "Решить пример", q3_s: "Калькулятор", q3_q: "Сколько будет 125 * 8?",
    q4_t: "Интересный факт", q4_s: "Узнать что-то новое", q4_q: "Расскажи факт о космосе",
    kn_over: "ВСТРОЕННЫЕ ДАННЫЕ FUDIK AI",
    kn_h1: "База <em>знаний</em>",
    kn_p: "Все ключи из массива <code>knowledge</code> в твоём JavaScript-файле.",
    kn_ph: "Найти ключ...", kn_empty: "По этому запросу ничего не найдено.",
    kn_show: "Показать ответ", kn_hide: "Скрыть ответ",
    kn_count: (a, b) => `Найдено ключей: ${a} из ${b}`,
    code_over: "SUPER EXCLUSIVE", code_h1: "Fudik AI <em>Code</em>",
    code_p: "Каталог игровых промокодов и примеров кода для сайтов. Выбери категорию или найди нужное.",
    code_ph: "Например: Blox Fruits, HTML, CSS...", code_empty: "Ничего не найдено.",
    code_note: "Игровые промокоды могут устаревать. Автоматически проверить их актуальность нельзя.",
    code_copy: "Копировать код", code_copied: "Скопировано!", code_copyfail: "Не удалось скопировать",
    code_count: (a, b) => `Найдено: ${a} из ${b}`,
    code_locked: "Fudik AI Code доступен только в тарифе SUPER за $13.99. Открой раздел «Тарифы», чтобы посмотреть возможности.",
    plans_over: "ВЫБЕРИ СВОИ ВОЗМОЖНОСТИ", plans_h1: "Тарифы <em>Fudik AI</em>",
    plans_p: "Нажми «Выбрать», напиши мне для оплаты, переведи деньги и получи код активации.",
    plan_free_price: "$0 <small>/ навсегда</small>", plan_pro_price: "$5.99 <small>/ месяц</small>", plan_super_price: "$13.99 <small>/ месяц</small>",
    plan_free_d: "Для повседневных вопросов.", free_1: "Базовая база знаний", free_2: "Калькулятор", free_3: "История чатов",
    plan_pro_d: "Больше знаний и возможностей.", pro_1: "Всё из FREE", pro_2: "Расширенная база знаний", pro_3: "Программирование и технологии", pro_4: "Наука, история и география", pro_5: "Подробные ответы",
    plan_super_d: "Максимальные возможности.", super_1: "Всё из PRO", super_2: "Fudik AI Code", super_3: "Каталог игровых промокодов", super_4: "Примеры HTML, CSS и JavaScript", super_5: "Поиск по каталогу кодов",
    plan_current: t => `Текущий тариф: ${t}`, plan_profile: t => `Тариф: ${t}`, plan_choose: t => `Выбрать ${t}`,
    composer_ph: "Напиши сообщение Fudik AI...", composer_note: "Fudik AI работает без API-ключей и может отвечать ограниченно.",
    send_label: "Отправить",
    m_title: "Подтверждение выбора",
    m_text_paid: (tier, price, hasLink) => `Тариф ${tier} — ${price} в месяц. 1) Нажми «Написать для оплаты» и отправь сообщение. 2) Переведи деньги по реквизитам, которые я пришлю. 3) Получи код активации и введи его ниже.` + (hasLink ? "" : " Контакт для оплаты пока не добавлен — найди владельца сайта в соцсетях."),
    m_text_free: "Переключиться на бесплатный тариф FREE?",
    m_pay: "💬 Написать для оплаты", m_code_ph: "Код активации", m_cancel: "Отмена", m_activate: "Активировать", m_confirm: "Подтвердить",
    m_note: "Код активации приходит после оплаты.",
    e_https: "Проверка кода работает только на сайте с https.", e_empty: "Введи код активации.",
    e_fail: "Не удалось проверить код. Обнови страницу и попробуй ещё раз.",
    e_other: t => `Этот код от тарифа ${t}. Выбери тариф ${t} и введи его там.`,
    e_wrong: t => `Неверный код для тарифа ${t}. Проверь, что нет лишних символов, лучше вставь код копированием.`,
    ok_super: "SUPER активирован! Теперь доступен Fudik AI Code. Спасибо за покупку!",
    ok_pro: "PRO активирован! Спасибо за покупку!", ok_free: "Включён тариф FREE."
  },
  en: {
    nav_newchat: "New chat", nav_chat: "Chat", nav_knowledge: "Knowledge base", nav_plans: "Plans",
    side_label: "FEATURES",
    f1_t: "Smart answers", f1_s: "Built-in knowledge base",
    f2_t: "Math", f2_s: "Simple calculations",
    f3_t: "Local memory", f3_s: "Name and chat history",
    f4_s: "In the SUPER plan",
    status: "Works without API",
    clear_title: "Clear chat",
    top_chat: "Personal AI assistant", top_kn: "Knowledge base", top_code: "Fudik AI Code", top_plans: "Plans",
    badge_chat: "NO API", badge_kn: "KNOWLEDGE", badge_code: "SUPER", badge_plans: "PLANS",
    mob_kn: "⌕ Knowledge base", mob_chat: "✉ Chat", mob_plans: "✧ Plans", mob_code: "⌘ Fudik AI Code",
    welcome_over: "YOUR PERSONAL ASSISTANT",
    welcome_h1: "Hi! I'm <em>Fudik AI</em>",
    welcome_p: "I'm a simple bot without an API. Ask me anything or pick an example below.",
    q1_t: "Say hello", q1_s: "Start a conversation", q1_q: "Hello!",
    q2_t: "Your abilities", q2_s: "Learn about me", q2_q: "What can you do?",
    q3_t: "Solve a problem", q3_s: "Calculator", q3_q: "What is 125 * 8?",
    q4_t: "Interesting fact", q4_s: "Learn something new", q4_q: "Tell me a fact about space",
    kn_over: "FUDIK AI BUILT-IN DATA",
    kn_h1: "Knowledge <em>base</em>",
    kn_p: "All keys from the <code>knowledge</code> array in your JavaScript file.",
    kn_ph: "Find a key...", kn_empty: "Nothing found for this query.",
    kn_show: "Show answer", kn_hide: "Hide answer",
    kn_count: (a, b) => `Keys found: ${a} of ${b}`,
    code_over: "SUPER EXCLUSIVE", code_h1: "Fudik AI <em>Code</em>",
    code_p: "A catalog of game promo codes and code examples for websites. Choose a category or search.",
    code_ph: "For example: Blox Fruits, HTML, CSS...", code_empty: "Nothing found.",
    code_note: "Game promo codes can expire. Their validity can't be checked automatically.",
    code_copy: "Copy code", code_copied: "Copied!", code_copyfail: "Couldn't copy",
    code_count: (a, b) => `Found: ${a} of ${b}`,
    code_locked: "Fudik AI Code is only available in the SUPER plan for $13.99. Open the “Plans” section to see what's included.",
    plans_over: "CHOOSE YOUR FEATURES", plans_h1: "Fudik AI <em>Plans</em>",
    plans_p: "Press “Choose”, message me to pay, send the money and get an activation code.",
    plan_free_price: "$0 <small>/ forever</small>", plan_pro_price: "$5.99 <small>/ month</small>", plan_super_price: "$13.99 <small>/ month</small>",
    plan_free_d: "For everyday questions.", free_1: "Basic knowledge base", free_2: "Calculator", free_3: "Chat history",
    plan_pro_d: "More knowledge and features.", pro_1: "Everything in FREE", pro_2: "Extended knowledge base", pro_3: "Programming and technology", pro_4: "Science, history and geography", pro_5: "Detailed answers",
    plan_super_d: "Maximum features.", super_1: "Everything in PRO", super_2: "Fudik AI Code", super_3: "Game promo code catalog", super_4: "HTML, CSS and JavaScript examples", super_5: "Search in the code catalog",
    plan_current: t => `Current plan: ${t}`, plan_profile: t => `Plan: ${t}`, plan_choose: t => `Choose ${t}`,
    composer_ph: "Write a message to Fudik AI...", composer_note: "Fudik AI works without API keys and may give limited answers.",
    send_label: "Send",
    m_title: "Confirm your choice",
    m_text_paid: (tier, price, hasLink) => `${tier} plan — ${price} per month. 1) Press “Message me to pay” and send a message. 2) Send the money to the details I'll give you. 3) Get an activation code and enter it below.` + (hasLink ? "" : " The payment contact hasn't been added yet — find the site owner on social media."),
    m_text_free: "Switch to the free FREE plan?",
    m_pay: "💬 Message me to pay", m_code_ph: "Activation code", m_cancel: "Cancel", m_activate: "Activate", m_confirm: "Confirm",
    m_note: "The activation code is sent after payment.",
    e_https: "Code verification only works on a site with https.", e_empty: "Enter the activation code.",
    e_fail: "Couldn't verify the code. Refresh the page and try again.",
    e_other: t => `This code is for the ${t} plan. Choose the ${t} plan and enter it there.`,
    e_wrong: t => `Wrong code for the ${t} plan. Check for extra characters; it's best to paste the code.`,
    ok_super: "SUPER activated! Fudik AI Code is now available. Thank you for your purchase!",
    ok_pro: "PRO activated! Thank you for your purchase!", ok_free: "The FREE plan is on."
  },
  az: {
    nav_newchat: "Yeni söhbət", nav_chat: "Söhbət", nav_knowledge: "Bilik bazası", nav_plans: "Tariflər",
    side_label: "İMKANLAR",
    f1_t: "Ağıllı cavablar", f1_s: "Daxili bilik bazası",
    f2_t: "Riyaziyyat", f2_s: "Sadə hesablamalar",
    f3_t: "Lokal yaddaş", f3_s: "Ad və söhbət tarixçəsi",
    f4_s: "SUPER tarifində",
    status: "API-siz işləyir",
    clear_title: "Söhbəti təmizlə",
    top_chat: "Şəxsi Sİ köməkçisi", top_kn: "Bilik bazası", top_code: "Fudik AI Code", top_plans: "Tariflər",
    badge_chat: "NO API", badge_kn: "KNOWLEDGE", badge_code: "SUPER", badge_plans: "PLANS",
    mob_kn: "⌕ Bilik bazası", mob_chat: "✉ Söhbət", mob_plans: "✧ Tariflər", mob_code: "⌘ Fudik AI Code",
    welcome_over: "ŞƏXSİ KÖMƏKÇİNİZ",
    welcome_h1: "Salam! Mən <em>Fudik AI</em>-yam",
    welcome_p: "Mən API-siz sadə botam. Mənə sual ver və ya aşağıdakı nümunələrdən birini seç.",
    q1_t: "Salamlaş", q1_s: "Söhbətə başla", q1_q: "Salam!",
    q2_t: "İmkanların", q2_s: "Mənim haqqımda öyrən", q2_q: "Sən nə edə bilirsən?",
    q3_t: "Nümunə həll et", q3_s: "Kalkulyator", q3_q: "125 * 8 neçə edir?",
    q4_t: "Maraqlı fakt", q4_s: "Yeni bir şey öyrən", q4_q: "Kosmos haqqında maraqlı fakt danış",
    kn_over: "FUDIK AI-NİN DAXİLİ MƏLUMATLARI",
    kn_h1: "Bilik <em>bazası</em>",
    kn_p: "JavaScript faylındakı <code>knowledge</code> massivinin bütün açarları.",
    kn_ph: "Açar tap...", kn_empty: "Bu sorğu üzrə heç nə tapılmadı.",
    kn_show: "Cavabı göstər", kn_hide: "Cavabı gizlət",
    kn_count: (a, b) => `Tapılan açarlar: ${a} / ${b}`,
    code_over: "SUPER EXCLUSIVE", code_h1: "Fudik AI <em>Code</em>",
    code_p: "Oyun promo kodları və saytlar üçün kod nümunələri kataloqu. Kateqoriya seç və ya axtar.",
    code_ph: "Məsələn: Blox Fruits, HTML, CSS...", code_empty: "Heç nə tapılmadı.",
    code_note: "Oyun promo kodlarının vaxtı keçə bilər. Onların aktuallığını avtomatik yoxlamaq mümkün deyil.",
    code_copy: "Kodu kopyala", code_copied: "Kopyalandı!", code_copyfail: "Kopyalamaq mümkün olmadı",
    code_count: (a, b) => `Tapıldı: ${a} / ${b}`,
    code_locked: "Fudik AI Code yalnız $13.99 dəyərində SUPER tarifində mövcuddur. İmkanlara baxmaq üçün «Tariflər» bölməsini aç.",
    plans_over: "İMKANLARINI SEÇ", plans_h1: "Fudik AI <em>tarifləri</em>",
    plans_p: "«Seç» düyməsinə bas, ödəniş üçün mənə yaz, pulu köçür və aktivləşdirmə kodunu al.",
    plan_free_price: "$0 <small>/ həmişəlik</small>", plan_pro_price: "$5.99 <small>/ ay</small>", plan_super_price: "$13.99 <small>/ ay</small>",
    plan_free_d: "Gündəlik suallar üçün.", free_1: "Əsas bilik bazası", free_2: "Kalkulyator", free_3: "Söhbət tarixçəsi",
    plan_pro_d: "Daha çox bilik və imkan.", pro_1: "FREE-dəki hər şey", pro_2: "Genişləndirilmiş bilik bazası", pro_3: "Proqramlaşdırma və texnologiya", pro_4: "Elm, tarix və coğrafiya", pro_5: "Ətraflı cavablar",
    plan_super_d: "Maksimum imkanlar.", super_1: "PRO-dakı hər şey", super_2: "Fudik AI Code", super_3: "Oyun promo kodları kataloqu", super_4: "HTML, CSS və JavaScript nümunələri", super_5: "Kod kataloqunda axtarış",
    plan_current: t => `Cari tarif: ${t}`, plan_profile: t => `Tarif: ${t}`, plan_choose: t => `${t} seç`,
    composer_ph: "Fudik AI-yə mesaj yaz...", composer_note: "Fudik AI API açarları olmadan işləyir və məhdud cavab verə bilər.",
    send_label: "Göndər",
    m_title: "Seçimin təsdiqi",
    m_text_paid: (tier, price, hasLink) => `${tier} tarifi — ayda ${price}. 1) «Ödəniş üçün yaz» düyməsinə bas və mesaj göndər. 2) Pulu mənim göndərəcəyim rekvizitlərə köçür. 3) Aktivləşdirmə kodunu al və aşağıda daxil et.` + (hasLink ? "" : " Ödəniş üçün əlaqə hələ əlavə olunmayıb — sayt sahibini sosial şəbəkələrdə tap."),
    m_text_free: "Pulsuz FREE tarifinə keçilsin?",
    m_pay: "💬 Ödəniş üçün yaz", m_code_ph: "Aktivləşdirmə kodu", m_cancel: "Ləğv et", m_activate: "Aktivləşdir", m_confirm: "Təsdiqlə",
    m_note: "Aktivləşdirmə kodu ödənişdən sonra göndərilir.",
    e_https: "Kodun yoxlanması yalnız https olan saytda işləyir.", e_empty: "Aktivləşdirmə kodunu daxil et.",
    e_fail: "Kodu yoxlamaq mümkün olmadı. Səhifəni yenilə və yenidən cəhd et.",
    e_other: t => `Bu kod ${t} tarifinə aiddir. ${t} tarifini seç və kodu orada daxil et.`,
    e_wrong: t => `${t} tarifi üçün kod yanlışdır. Artıq simvolların olmadığını yoxla, kodu kopyalayıb yapışdırmaq daha yaxşıdır.`,
    ok_super: "SUPER aktivləşdirildi! İndi Fudik AI Code əlçatandır. Alışa görə təşəkkürlər!",
    ok_pro: "PRO aktivləşdirildi! Alışa görə təşəkkürlər!", ok_free: "FREE tarifi aktivdir."
  },
  tr: {
    nav_newchat: "Yeni sohbet", nav_chat: "Sohbet", nav_knowledge: "Bilgi tabanı", nav_plans: "Paketler",
    side_label: "ÖZELLİKLER",
    f1_t: "Akıllı cevaplar", f1_s: "Yerleşik bilgi tabanı",
    f2_t: "Matematik", f2_s: "Basit hesaplamalar",
    f3_t: "Yerel hafıza", f3_s: "İsim ve sohbet geçmişi",
    f4_s: "SUPER pakette",
    status: "API olmadan çalışır",
    clear_title: "Sohbeti temizle",
    top_chat: "Kişisel yapay zeka asistanı", top_kn: "Bilgi tabanı", top_code: "Fudik AI Code", top_plans: "Paketler",
    badge_chat: "NO API", badge_kn: "KNOWLEDGE", badge_code: "SUPER", badge_plans: "PLANS",
    mob_kn: "⌕ Bilgi tabanı", mob_chat: "✉ Sohbet", mob_plans: "✧ Paketler", mob_code: "⌘ Fudik AI Code",
    welcome_over: "KİŞİSEL ASİSTANIN",
    welcome_h1: "Merhaba! Ben <em>Fudik AI</em>",
    welcome_p: "API kullanmayan basit bir botum. Bana bir şey sor ya da aşağıdan bir örnek seç.",
    q1_t: "Selamlaş", q1_s: "Sohbete başla", q1_q: "Merhaba!",
    q2_t: "Yeteneklerin", q2_s: "Beni tanı", q2_q: "Neler yapabilirsin?",
    q3_t: "İşlem çöz", q3_s: "Hesap makinesi", q3_q: "125 * 8 kaç eder?",
    q4_t: "İlginç bilgi", q4_s: "Yeni bir şey öğren", q4_q: "Uzay hakkında ilginç bir bilgi anlat",
    kn_over: "FUDIK AI YERLEŞİK VERİLERİ",
    kn_h1: "Bilgi <em>tabanı</em>",
    kn_p: "JavaScript dosyandaki <code>knowledge</code> dizisinin tüm anahtarları.",
    kn_ph: "Anahtar ara...", kn_empty: "Bu arama için sonuç bulunamadı.",
    kn_show: "Cevabı göster", kn_hide: "Cevabı gizle",
    kn_count: (a, b) => `Bulunan anahtar: ${a} / ${b}`,
    code_over: "SUPER EXCLUSIVE", code_h1: "Fudik AI <em>Code</em>",
    code_p: "Oyun promosyon kodları ve web siteleri için kod örnekleri kataloğu. Bir kategori seç ya da ara.",
    code_ph: "Örneğin: Blox Fruits, HTML, CSS...", code_empty: "Hiçbir şey bulunamadı.",
    code_note: "Oyun promosyon kodlarının süresi dolabilir. Geçerliliği otomatik olarak kontrol edilemez.",
    code_copy: "Kodu kopyala", code_copied: "Kopyalandı!", code_copyfail: "Kopyalanamadı",
    code_count: (a, b) => `Bulundu: ${a} / ${b}`,
    code_locked: "Fudik AI Code yalnızca $13.99 olan SUPER paketinde var. Özellikleri görmek için «Paketler» bölümünü aç.",
    plans_over: "ÖZELLİKLERİNİ SEÇ", plans_h1: "Fudik AI <em>paketleri</em>",
    plans_p: "«Seç» düğmesine bas, ödeme için bana yaz, parayı gönder ve etkinleştirme kodunu al.",
    plan_free_price: "$0 <small>/ süresiz</small>", plan_pro_price: "$5.99 <small>/ ay</small>", plan_super_price: "$13.99 <small>/ ay</small>",
    plan_free_d: "Günlük sorular için.", free_1: "Temel bilgi tabanı", free_2: "Hesap makinesi", free_3: "Sohbet geçmişi",
    plan_pro_d: "Daha fazla bilgi ve özellik.", pro_1: "FREE'deki her şey", pro_2: "Genişletilmiş bilgi tabanı", pro_3: "Programlama ve teknoloji", pro_4: "Bilim, tarih ve coğrafya", pro_5: "Ayrıntılı cevaplar",
    plan_super_d: "Maksimum özellikler.", super_1: "PRO'daki her şey", super_2: "Fudik AI Code", super_3: "Oyun promosyon kodları kataloğu", super_4: "HTML, CSS ve JavaScript örnekleri", super_5: "Kod kataloğunda arama",
    plan_current: t => `Mevcut paket: ${t}`, plan_profile: t => `Paket: ${t}`, plan_choose: t => `${t} seç`,
    composer_ph: "Fudik AI'ye mesaj yaz...", composer_note: "Fudik AI API anahtarı olmadan çalışır ve sınırlı cevap verebilir.",
    send_label: "Gönder",
    m_title: "Seçimi onayla",
    m_text_paid: (tier, price, hasLink) => `${tier} paketi — aylık ${price}. 1) «Ödeme için yaz» düğmesine bas ve mesaj gönder. 2) Parayı sana göndereceğim bilgilere gönder. 3) Etkinleştirme kodunu al ve aşağıya gir.` + (hasLink ? "" : " Ödeme için iletişim henüz eklenmedi — site sahibini sosyal medyada bul."),
    m_text_free: "Ücretsiz FREE paketine geçilsin mi?",
    m_pay: "💬 Ödeme için yaz", m_code_ph: "Etkinleştirme kodu", m_cancel: "İptal", m_activate: "Etkinleştir", m_confirm: "Onayla",
    m_note: "Etkinleştirme kodu ödemeden sonra gönderilir.",
    e_https: "Kod doğrulama yalnızca https olan sitede çalışır.", e_empty: "Etkinleştirme kodunu gir.",
    e_fail: "Kod doğrulanamadı. Sayfayı yenile ve tekrar dene.",
    e_other: t => `Bu kod ${t} paketine ait. ${t} paketini seç ve kodu orada gir.`,
    e_wrong: t => `${t} paketi için kod yanlış. Fazladan karakter olmadığını kontrol et; kodu kopyalayıp yapıştırmak en iyisi.`,
    ok_super: "SUPER etkinleştirildi! Fudik AI Code artık kullanılabilir. Satın aldığın için teşekkürler!",
    ok_pro: "PRO etkinleştirildi! Satın aldığın için teşekkürler!", ok_free: "FREE paketi açıldı."
  }
};

function t(key, ...args) {
  const v = (UI[uiLang] && UI[uiLang][key] !== undefined) ? UI[uiLang][key] : UI.ru[key];
  return typeof v === "function" ? v(...args) : v;
}

// ---------------------------------------------------------------------
//  Тексты бота (ответы на языке вопроса)
// ---------------------------------------------------------------------
const BOT = {
  ru: {
    greet: n => `Привет${n ? ", " + n : ""}! 👋 Рад тебя видеть. Что будем делать?`,
    how: "У меня всё отлично! Я готов отвечать на вопросы. А как у тебя?",
    thanks: "Пожалуйста! 😊 Рад помочь.",
    bye: "До встречи! Возвращайся, когда понадоблюсь. 👋",
    who: "Я Fudik AI — небольшой чат-бот, созданный на HTML, CSS и JavaScript. Я работаю без API-токена, используя встроенные правила, базу знаний и поиск по открытым источникам.",
    can: "Я умею:\n• отвечать на вопросы из встроенной базы знаний;\n• искать в Википедии и открытых сообществах;\n• решать простые математические примеры;\n• запоминать твоё имя;\n• сохранять историю чата в этом браузере;\n• понимать русский, английский, азербайджанский и турецкий языки.\n\nНо я не большая нейросеть и не умею рассуждать как ChatGPT.",
    real: "Я программа-чатбот, а не большая нейросеть. Мои ответы формируются по правилам, из встроенной базы знаний и материалов открытых источников.",
    joke: "Почему программист не любит природу? Там слишком много багов! 😄",
    nameOk: n => `Приятно познакомиться, ${n}! Я постараюсь обращаться к тебе по имени.`,
    nameYes: n => `Тебя зовут ${n}!`,
    nameNo: "Ты ещё не говорил мне своё имя. Напиши, например: «Меня зовут Фуад».",
    answer: "Ответ", calcFail: "Не получилось вычислить пример.", calcCheck: "Проверь запись примера. Например: 25 * (4 + 2)",
    fallback: [
      "Интересный вопрос! Но пока я не знаю, как на него ответить. Моя база знаний ограничена.",
      "Я пока не умею рассуждать как ChatGPT. Попробуй задать вопрос по-другому или спроси: «Что ты умеешь?»",
      "В моей встроенной базе знаний нет точного ответа. Ты можешь научить меня: добавь новый вопрос и ответ в массив knowledge в файле script.js."
    ],
    googleLead: "Но ты можешь поискать ответ в Google:",
    searching: "🔎 Ищу ответ в интернете…",
    src: "📖 Источник: ", found: "Нашёл страницы и обсуждения:", discussionFallback: "Статью нашёл, но автоматический поиск обсуждений ничего не вернул. Ниже — прямые ссылки для поиска.", noResults: "В подключённых источниках подходящего ответа не нашёл.", searchFailed: "Поиск не ответил вовремя или завершился с ошибкой. Попробуй ещё раз; ссылки для поиска ниже.", fileSearchNotice: "Страница открыта как локальный файл. Поиск через Firebase заработает после запуска сайта через HTTP/HTTPS.", lemmySearch: "🔎 Искать обсуждения в Lemmy", hnSearch: "🔎 Искать обсуждения в Hacker News", stackSearch: "🔎 Искать ответы в Stack Exchange", ggl: "🔍 Найти в Google: «", gglEnd: "»",
    proOnly: "Каталог Fudik AI Code доступен в тарифе SUPER за $13.99. Открой раздел «Тарифы», чтобы узнать больше.",
    proNew: "В PRO доступны расширенная база знаний по программированию, технологиям, науке, истории и географии, а также более подробные встроенные ответы."
  },
  en: {
    greet: n => `Hello${n ? ", " + n : ""}! 👋 Nice to see you. What shall we do?`,
    how: "I'm doing great! I'm ready to answer questions. How are you?",
    thanks: "You're welcome! 😊 Glad to help.",
    bye: "See you! Come back when you need me. 👋",
    who: "I'm Fudik AI — a small chatbot built with HTML, CSS and JavaScript. I work without an API token, using built-in rules, a knowledge base and searches across public sources.",
    can: "I can:\n• answer questions from my built-in knowledge base;\n• search Wikipedia and open communities;\n• solve simple math problems;\n• remember your name;\n• keep your chat history in this browser;\n• understand Russian, English, Azerbaijani and Turkish.\n\nBut I'm not a large neural network and I can't reason like ChatGPT.",
    real: "I'm a chatbot program, not a large neural network. My answers come from rules, the built-in knowledge base and open sources.",
    joke: "Why do programmers hate nature? Too many bugs! 😄",
    nameOk: n => `Nice to meet you, ${n}! I'll try to call you by your name.`,
    nameYes: n => `Your name is ${n}!`,
    nameNo: "You haven't told me your name yet. Write, for example: “My name is Fuad”.",
    answer: "Answer", calcFail: "Couldn't calculate that.", calcCheck: "Check how you wrote it. For example: 25 * (4 + 2)",
    fallback: [
      "Interesting question! But I don't know how to answer it yet. My knowledge base is limited.",
      "I can't reason like ChatGPT yet. Try asking in a different way, or ask: “What can you do?”",
      "There's no exact answer in my built-in knowledge base. You can teach me: add a new question and answer to the knowledge array in script.js."
    ],
    googleLead: "But you can search for the answer on Google:",
    searching: "🔎 Searching the internet…",
    src: "📖 Source: ", found: "I found these pages and discussions:", discussionFallback: "I found an article, but the automatic discussion search returned nothing. Use the direct search links below.", noResults: "I couldn't find a suitable result in the connected sources.", searchFailed: "Search timed out or failed. Try again; direct search links are below.", fileSearchNotice: "This page is opened as a local file. Firebase search works after serving the site over HTTP/HTTPS.", lemmySearch: "🔎 Search Lemmy discussions", hnSearch: "🔎 Search Hacker News discussions", stackSearch: "🔎 Search Stack Exchange", ggl: "🔍 Search on Google: “", gglEnd: "”",
    proOnly: "The Fudik AI Code catalog is available in the SUPER plan for $13.99. Open the “Plans” section to learn more.",
    proNew: "PRO includes an extended knowledge base on programming, technology, science, history and geography, plus more detailed built-in answers."
  },
  az: {
    greet: n => `Salam${n ? ", " + n : ""}! 👋 Səni görməyimə şadam. Nə edək?`,
    how: "Mənim hər şeyim əladır! Suallara cavab verməyə hazıram. Səndə necədir?",
    thanks: "Buyur! 😊 Kömək etməyə şadam.",
    bye: "Görüşənədək! Lazım olanda qayıt. 👋",
    who: "Mən Fudik AI-yam — HTML, CSS və JavaScript ilə yaradılmış kiçik çat-botam. API tokeni olmadan, daxili qaydalar, bilik bazası və açıq mənbələrdə axtarışla işləyirəm.",
    can: "Bacardıqlarım:\n• daxili bilik bazasındakı suallara cavab vermək;\n• Vikipediyada və açıq icmalarda axtarış etmək;\n• sadə riyazi nümunələri həll etmək;\n• adını yadda saxlamaq;\n• söhbət tarixçəsini bu brauzerdə saxlamaq;\n• rus, ingilis, Azərbaycan və türk dillərini başa düşmək.\n\nAmma mən böyük neyron şəbəkəsi deyiləm və ChatGPT kimi mühakimə yürütmürəm.",
    real: "Mən çat-bot proqramıyam, böyük neyron şəbəkəsi deyiləm. Cavablarım qaydalar, daxili bilik bazası və açıq mənbələr əsasında formalaşır.",
    joke: "Proqramçılar niyə təbiəti sevmir? Orada çox bug var! 😄",
    nameOk: n => `Tanış olduğumuza şadam, ${n}! Sənə adınla müraciət etməyə çalışacağam.`,
    nameYes: n => `Sənin adın: ${n}!`,
    nameNo: "Sən hələ mənə adını deməmisən. Məsələn yaz: «Mənim adım Fuad».",
    answer: "Cavab", calcFail: "Nümunəni hesablamaq mümkün olmadı.", calcCheck: "Nümunənin yazılışını yoxla. Məsələn: 25 * (4 + 2)",
    fallback: [
      "Maraqlı sualdır! Amma hələ buna necə cavab verməyi bilmirəm. Bilik bazam məhduddur.",
      "Mən hələ ChatGPT kimi mühakimə yürütmürəm. Sualı başqa cür ver və ya soruş: «Sən nə edə bilirsən?»",
      "Daxili bilik bazamda dəqiq cavab yoxdur. Məni öyrədə bilərsən: script.js faylındakı knowledge massivinə yeni sual və cavab əlavə et."
    ],
    googleLead: "Amma cavabı Google-da axtara bilərsən:",
    searching: "🔎 İnternetdə cavab axtarıram…",
    src: "📖 Mənbə: ", found: "Bu səhifə və müzakirələri tapdım:", discussionFallback: "Məqalə tapdım, amma müzakirələrin avtomatik axtarışı nəticə vermədi. Aşağıda birbaşa axtarış keçidləri var.", noResults: "Qoşulmuş mənbələrdə uyğun cavab tapa bilmədim.", searchFailed: "Axtarış vaxtında cavab vermədi və ya xəta baş verdi. Yenidən cəhd et; aşağıda birbaşa keçidlər var.", fileSearchNotice: "Səhifə lokal fayl kimi açılıb. Firebase axtarışı üçün saytı HTTP/HTTPS ilə açmaq lazımdır.", lemmySearch: "🔎 Lemmy-də müzakirə axtar", hnSearch: "🔎 Hacker News-də müzakirə axtar", stackSearch: "🔎 Stack Exchange-də cavab axtar", ggl: "🔍 Google-da axtar: «", gglEnd: "»",
    proOnly: "Fudik AI Code kataloqu $13.99 dəyərində SUPER tarifində mövcuddur. Ətraflı öyrənmək üçün «Tariflər» bölməsini aç.",
    proNew: "PRO-da proqramlaşdırma, texnologiya, elm, tarix və coğrafiya üzrə genişləndirilmiş bilik bazası və daha ətraflı daxili cavablar var."
  },
  tr: {
    greet: n => `Merhaba${n ? ", " + n : ""}! 👋 Seni görmek güzel. Ne yapalım?`,
    how: "Benim her şeyim harika! Sorulara cevap vermeye hazırım. Sende nasıl?",
    thanks: "Rica ederim! 😊 Yardım etmekten memnunum.",
    bye: "Görüşürüz! İhtiyacın olunca geri gel. 👋",
    who: "Ben Fudik AI — HTML, CSS ve JavaScript ile yapılmış küçük bir sohbet botuyum. API anahtarı olmadan; yerleşik kurallar, bilgi tabanı ve açık kaynak aramasıyla çalışırım.",
    can: "Yapabildiklerim:\n• yerleşik bilgi tabanındaki sorulara cevap vermek;\n• Vikipedi'de ve açık topluluklarda arama yapmak;\n• basit matematik işlemlerini çözmek;\n• adını hatırlamak;\n• sohbet geçmişini bu tarayıcıda saklamak;\n• Rusça, İngilizce, Azerbaycan Türkçesi ve Türkçeyi anlamak.\n\nAma büyük bir sinir ağı değilim ve ChatGPT gibi akıl yürütemem.",
    real: "Ben bir sohbet botu programıyım, büyük bir sinir ağı değilim. Cevaplarım kurallardan, yerleşik bilgi tabanından ve açık kaynaklardan gelir.",
    joke: "Programcılar doğayı neden sevmez? Çok fazla böceği (bug) var! 😄",
    nameOk: n => `Tanıştığımıza memnun oldum, ${n}! Sana adınla hitap etmeye çalışacağım.`,
    nameYes: n => `Adın: ${n}!`,
    nameNo: "Bana henüz adını söylemedin. Örneğin yaz: «Benim adım Fuad».",
    answer: "Cevap", calcFail: "İşlem hesaplanamadı.", calcCheck: "İşlemin yazılışını kontrol et. Örneğin: 25 * (4 + 2)",
    fallback: [
      "İlginç bir soru! Ama buna nasıl cevap vereceğimi henüz bilmiyorum. Bilgi tabanım sınırlı.",
      "Henüz ChatGPT gibi akıl yürütemiyorum. Soruyu farklı sor ya da şunu sor: «Neler yapabilirsin?»",
      "Yerleşik bilgi tabanımda tam bir cevap yok. Beni sen eğitebilirsin: script.js dosyasındaki knowledge dizisine yeni bir soru ve cevap ekle."
    ],
    googleLead: "Ama cevabı Google'da arayabilirsin:",
    searching: "🔎 İnternette cevap arıyorum…",
    src: "📖 Kaynak: ", found: "Bu sayfaları ve tartışmaları buldum:", discussionFallback: "Bir makale buldum, ancak otomatik tartışma araması sonuç vermedi. Aşağıda doğrudan arama bağlantıları var.", noResults: "Bağlı kaynaklarda uygun bir sonuç bulamadım.", searchFailed: "Arama zamanında yanıt vermedi veya hata oluştu. Tekrar dene; aşağıda doğrudan bağlantılar var.", fileSearchNotice: "Sayfa yerel dosya olarak açılmış. Firebase araması için siteyi HTTP/HTTPS üzerinden açmalısın.", lemmySearch: "🔎 Lemmy tartışmalarında ara", hnSearch: "🔎 Hacker News tartışmalarında ara", stackSearch: "🔎 Stack Exchange'de yanıt ara", ggl: "🔍 Google'da ara: «", gglEnd: "»",
    proOnly: "Fudik AI Code kataloğu $13.99 olan SUPER paketinde var. Daha fazla bilgi için «Paketler» bölümünü aç.",
    proNew: "PRO'da programlama, teknoloji, bilim, tarih ve coğrafya konusunda genişletilmiş bilgi tabanı ve daha ayrıntılı yerleşik cevaplar var."
  }
};

// ---------------------------------------------------------------------
//  Распознавание фраз на разных языках
// ---------------------------------------------------------------------
const NAME_CHARS = "[\\p{L}-]{2,20}";
const NAME_BLACKLIST = new Set(["ne", "nedir", "nedir?", "kimdir", "nece", "kim", "what", "who"]);

const INTENTS = {
  ru: {
    hi: ["привет", "здравствуй", "здравствуйте", "хай", "салам", "добрый день", "доброе утро", "добрый вечер"],
    how: ["как дела", "как ты"],
    thanks: ["спасибо", "благодарю"],
    bye: ["пока", "до свидания"],
    who: ["кто ты", "как тебя зовут"],
    can: ["что ты умеешь", "твои возможности"],
    real: ["ты настоящий ии", "ты нейросеть"],
    joke: ["расскажи шутку", "анекдот"],
    nameAsk: ["как меня зовут", "помнишь мое имя", "помнишь моё имя"],
    nameRe: ["(?:меня зовут|мое имя|моё имя|зови меня)\\s+(NAME)"]
  },
  en: {
    hi: ["hello", "hi", "hey", "hey there", "hello there", "good morning", "good afternoon", "good evening"],
    how: ["how are you", "how are you doing", "how is it going", "how r u", "hows it going", "how's it going"],
    thanks: ["thank you", "thanks", "thx", "thank u"],
    bye: ["bye", "goodbye", "see you", "see ya", "good night"],
    who: ["who are you", "what is your name", "whats your name", "what's your name"],
    can: ["what can you do", "what do you do", "your abilities", "your features", "your capabilities"],
    real: ["are you a real ai", "are you real ai", "are you an ai", "are you a neural network", "are you chatgpt"],
    joke: ["tell me a joke", "joke", "make me laugh"],
    nameAsk: ["what is my name", "whats my name", "what's my name", "do you remember my name", "do you know my name"],
    nameRe: ["(?:my name is|call me|i am called|i'm called)\\s+(NAME)"]
  },
  az: {
    hi: ["salam", "salamlar", "salam aleykum", "salam əleyküm", "hey", "sabahınız xeyir", "axşamınız xeyir", "gününüz xeyir"],
    how: ["necəsən", "necəsiniz", "nə var nə yox", "necə gedir", "necə işlər"],
    thanks: ["təşəkkür", "sağ ol", "sağ olun", "minnətdaram", "çox sağ ol"],
    bye: ["hələlik", "görüşərik", "əlvida", "xudahafiz", "görüşənədək", "sağlıqla"],
    who: ["sən kimsən", "kimsən", "adın nədir", "necə adlanırsan"],
    can: ["nə edə bilirsən", "nələr edə bilirsən", "nə bacarırsan", "imkanların", "bacarıqların"],
    real: ["sən real ai-san", "sən süni intellektsən", "sən neyron şəbəkəsən", "sən həqiqi süni intellektsən"],
    joke: ["zarafat", "lətifə", "bir zarafat danış", "zarafat et"],
    nameAsk: ["mənim adım nədir", "adım nədir", "adımı xatırlayırsan", "adımı bilirsən"],
    nameRe: ["(?:mənim adım|menim adim|adım|adim)\\s+(NAME)", "mənə\\s+(NAME)\\s+de(?:yin)?"]
  },
  tr: {
    hi: ["merhaba", "merhabalar", "selam", "selamlar", "günaydın", "iyi akşamlar", "iyi günler", "hey"],
    how: ["nasılsın", "nasılsınız", "naber", "ne haber", "nasıl gidiyor"],
    thanks: ["teşekkür", "sağ ol", "sağol", "eyvallah", "mersi", "çok teşekkürler"],
    bye: ["hoşça kal", "hoşçakal", "görüşürüz", "güle güle", "bay bay", "iyi geceler"],
    who: ["sen kimsin", "kimsin", "adın ne", "adın nedir", "ismin ne"],
    can: ["neler yapabilirsin", "ne yapabilirsin", "yeteneklerin", "neler yaparsın"],
    real: ["gerçek bir yapay zeka mısın", "sen yapay zeka mısın", "yapay zeka mısın", "sen sinir ağı mısın"],
    joke: ["fıkra", "şaka yap", "bir fıkra anlat", "espri", "bir şaka yap"],
    nameAsk: ["benim adım ne", "adım ne", "adımı hatırlıyor musun", "adımı biliyor musun"],
    nameRe: ["(?:benim adım|benim adim|adım|adim)\\s+(NAME)", "bana\\s+(NAME)\\s+de(?:yin)?", "bana\\s+(NAME)\\s+diye\\s+seslen"]
  }
};

const PROMO_KEYS = ["промокод", "код blox fruits", "fudik ai code", "promo code", "promocode", "blox fruits code", "promokod", "promosyon kodu"];
const PRO_NEW_KEYS = ["что нового в pro", "возможности pro", "what's new in pro", "whats new in pro", "pro features", "pro imkanları", "pro-da nə var", "pro özellikleri", "pro'da neler var"];

// Приведение к «простому» виду: регистр, диакритика, ə→e, ı→i, ё→е.
function fold(text) {
  return String(text)
    .replace(/İ/g, "i")
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/ə/g, "e")
    .replace(/ё/g, "е");
}

function normalize(text) {
  return fold(text).trim().replace(/[?!.,;:]+$/g, "");
}

// Ключ найден в тексте: с начала слова; короткие ключи (до 4 букв) — только целым словом.
function hasKey(q, key) {
  const k = fold(key).trim();
  if (!k) return false;
  if (q === k) return true;
  const esc = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tail = k.length < 5 ? "(?:$|[^\\p{L}\\p{N}])" : "";
  return new RegExp("(?:^|[^\\p{L}\\p{N}])" + esc + tail, "u").test(q);
}

const LANG_WORDS = {
  en: new Set(["the", "is", "are", "what", "who", "how", "why", "when", "where", "you", "your", "hello", "hi", "hey", "my", "name", "me", "tell", "about", "can", "do", "does", "an", "of", "to", "in", "on", "for", "with", "and", "thanks", "thank", "please", "joke", "fact", "space", "calculate", "solve", "much", "this", "that", "it", "i", "am", "call", "bye"]),
  tr: new Set(["nedir", "nasil", "kimdir", "nerede", "neden", "icin", "sen", "ben", "benim", "adim", "bana", "soyle", "anlat", "hakkinda", "merhaba", "merhabalar", "selam", "selamlar", "tesekkur", "tesekkurler", "evet", "hayir", "kac", "eder", "nasilsin", "uzay", "yapay", "zeka", "hesapla", "coz", "goruruz", "gule", "hoscakal", "neler", "yapabilirsin", "kimsin", "sinir", "agi", "bilgi", "fikra", "saka", "espri", "naber", "ilginc", "konusalim", "baskenti", "baskani", "neresi", "kim", "hangisi", "nerde", "kac"]),
  az: new Set(["nedir", "nece", "necesen", "necesiniz", "kimdir", "menim", "adim", "mene", "salam", "salamlar", "sag", "haqqinda", "harada", "edir", "niye", "ucun", "danis", "kosmos", "suni", "intellekt", "kimsen", "hesabla", "bilirsen", "zarafat", "letife", "heleli", "gorusiriks", "tesekkur", "maraqli", "fakt", "neyron", "sebeke", "sebekesi", "bos", "vaxt", "kim", "paytaxti", "prezidenti", "hansidir", "haradadir", "nedir"])
};

// Язык сообщения: кириллица → русский; «ə» → азербайджанский; иначе по словам; иначе — язык интерфейса.
function detectLang(raw) {
  if (/[а-яё]/i.test(raw)) return "ru";
  if (/[əƏ]/.test(raw)) return "az";
  const tokens = fold(raw).split(/[^a-z0-9]+/).filter(Boolean);
  const score = { en: 0, tr: 0, az: 0 };
  for (const w of tokens) for (const l in score) if (LANG_WORDS[l].has(w)) score[l]++;
  const max = Math.max(score.en, score.tr, score.az);
  if (max === 0) return uiLang;
  const tied = Object.keys(score).filter(l => score[l] === max);
  if (tied.includes(uiLang)) return uiLang;
  return tied.includes("tr") ? "tr" : tied[0];
}

// ---------------------------------------------------------------------
//  Чат
// ---------------------------------------------------------------------
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const chatScroll = document.getElementById("chatScroll");
const langSelect = document.getElementById("langSelect");

let chatHistory = JSON.parse(localStorage.getItem("fuadAIHistory") || "[]");
let userName = localStorage.getItem("fuadAIName") || "";

function saveHistory() {
  localStorage.setItem("fuadAIHistory", JSON.stringify(chatHistory.slice(-80)));
}

function googleUrl(query, lang) {
  return "https://www.google.com/search?q=" + encodeURIComponent(query) + "&hl=" + (lang || uiLang);
}

function addMessage(role, text, save = true, search = null, source = null, lang = null) {
  const L = LANGS.includes(lang) ? lang : uiLang;
  welcome.hidden = true;
  const row = document.createElement("div");
  row.className = `message ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "assistant" ? "✦" : (userName ? userName[0].toUpperCase() : "F");
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  const p = document.createElement("p");
  p.textContent = text;
  bubble.appendChild(p);
  const sources = Array.isArray(source) ? source : source ? [source] : [];
  for (const item of sources) {
    if (!item || typeof item.url !== "string" || !item.url.startsWith("https://")) continue;
    const src = document.createElement("a");
    src.className = "google-link source-link";
    src.href = item.url;
    src.target = "_blank";
    src.rel = "noopener noreferrer";
    src.textContent = BOT[L].src + item.title;
    bubble.appendChild(src);
  }
  if (search) {
    const link = document.createElement("a");
    link.className = "google-link";
    link.href = googleUrl(search, L);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = BOT[L].ggl + (search.length > 60 ? search.slice(0, 60) + "…" : search) + BOT[L].gglEnd;
    bubble.appendChild(link);

    const sourceNames = sources.map(item => String(item?.title || ""));
    const technical = isTechnicalQuestion(search);
    const discussionQuestion = isHowWhyQuestion(search);
    const backupLinks = [];
    if ((technical || discussionQuestion) && !sourceNames.some(name => name.startsWith("Lemmy"))) {
      backupLinks.push({ label: BOT[L].lemmySearch, url: "https://lemmy.world/search?q=" + encodeURIComponent(search) });
    }
    if ((technical || discussionQuestion) && !sourceNames.some(name => name.startsWith("Hacker News"))) {
      backupLinks.push({ label: BOT[L].hnSearch, url: "https://hn.algolia.com/?q=" + encodeURIComponent(search) });
    }
    if (technical && !sourceNames.some(name => name.startsWith("Stack Exchange"))) {
      const stackHost = L === "ru" ? "ru.stackoverflow.com" : "stackoverflow.com";
      backupLinks.push({ label: BOT[L].stackSearch, url: `https://${stackHost}/search?q=` + encodeURIComponent(search) });
    }
    for (const backup of backupLinks) {
      const backupLink = document.createElement("a");
      backupLink.className = "google-link source-link";
      backupLink.href = backup.url;
      backupLink.target = "_blank";
      backupLink.rel = "noopener noreferrer";
      backupLink.textContent = backup.label;
      bubble.appendChild(backupLink);
    }
  }
  row.append(avatar, bubble);
  messages.appendChild(row);
  chatScroll.scrollTop = chatScroll.scrollHeight;
  if (save) {
    chatHistory.push({ role, text, search, source: sources.length > 1 ? sources : sources[0] || null, lang: L });
    saveHistory();
  }
  return row;
}

function calculate(expression) {
  const cleaned = expression.replace(/,/g, ".").replace(/\s/g, "");
  if (!/^[0-9+\-*/().%]+$/.test(cleaned) || !/[0-9]/.test(cleaned)) return { err: "check" };
  try {
    // Вычисления разрешены только для математических символов и цифр.
    const result = Function(`"use strict"; return (${cleaned})`)();
    if (typeof result !== "number" || !Number.isFinite(result)) return { err: "fail" };
    return { value: Number.isInteger(result) ? String(result) : String(Number(result.toFixed(8))) };
  } catch {
    return { err: "check" };
  }
}

// Пример: «сколько будет 2+2», «what is 2+2», «2+2 neçə edir», «2+2 kaç eder».
function tryMath(q) {
  let s = q
    .replace(/^(сколько будет|посчитай|вычисли|реши пример|реши|what is|what's|whats|how much is|calculate|compute|solve|hesabla|hesapla|coz)\s*/, "")
    .replace(/\s*(nece edir|necedir|kac eder|kactir|kac ediyor|ne kadar eder)\s*$/, "")
    .replace(/[?=]/g, "")
    .replace(/(\d)\s*[x×]\s*(?=[\d(])/g, "$1*")
    .replace(/÷/g, "/")
    .trim();
  if (/^[\d\s()+\-*/.,%]+$/.test(s) && /[+\-*/%]/.test(s)) return calculate(s);
  return null;
}

// ---------------------------------------------------------------------
//  База знаний (ru / en / az / tr). Формат: kb([ключи, ответ] на каждом языке)
// ---------------------------------------------------------------------
const kb = (ru, en, az, tr) => ({
  keys: { ru: ru[0], en: en[0], az: az[0], tr: tr[0] },
  answer: { ru: ru[1], en: en[1], az: az[1], tr: tr[1] }
});

const knowledge = [
  kb([["что такое html", "html"], "HTML — язык разметки. С его помощью создают структуру веб-страницы: заголовки, текст, изображения, кнопки и другие элементы."],
     [["what is html", "html"], "HTML is a markup language used to build the structure of a web page: headings, text, images, buttons and other elements."],
     [["html nədir", "html"], "HTML işarələmə dilidir. Onun köməyi ilə veb səhifənin strukturu yaradılır: başlıqlar, mətn, şəkillər, düymələr və digər elementlər."],
     [["html nedir", "html"], "HTML bir işaretleme dilidir. Web sayfasının yapısını oluşturmak için kullanılır: başlıklar, metin, görseller, düğmeler ve diğer öğeler."]),
  kb([["что такое css", "css"], "CSS отвечает за внешний вид сайта: цвета, размеры, шрифты, расположение элементов, анимации и адаптацию под телефон."],
     [["what is css", "css"], "CSS controls how a website looks: colors, sizes, fonts, layout, animations and adapting to phones."],
     [["css nədir", "css"], "CSS saytın görünüşünə cavabdehdir: rənglər, ölçülər, şriftlər, elementlərin yerləşməsi, animasiyalar və telefona uyğunlaşma."],
     [["css nedir", "css"], "CSS bir sitenin görünümünden sorumludur: renkler, boyutlar, yazı tipleri, öğelerin yerleşimi, animasyonlar ve telefona uyum."]),
  kb([["что такое javascript", "javascript", "js"], "JavaScript — язык программирования, который добавляет сайту интерактивность: обработку нажатий, вычисления, динамические элементы и многое другое."],
     [["what is javascript", "javascript", "js"], "JavaScript is a programming language that makes websites interactive: handling clicks, calculations, dynamic elements and much more."],
     [["javascript nədir", "javascript", "js"], "JavaScript saytlara interaktivlik əlavə edən proqramlaşdırma dilidir: kliklərin emalı, hesablamalar, dinamik elementlər və daha çox şey."],
     [["javascript nedir", "javascript", "js"], "JavaScript, web sitelerine etkileşim katan bir programlama dilidir: tıklamaları işleme, hesaplamalar, dinamik öğeler ve çok daha fazlası."]),
  kb([["что такое ии", "что такое искусственный интеллект", "искусственный интеллект"], "Искусственный интеллект (ИИ) — технологии, которые позволяют компьютерным системам выполнять задачи, обычно требующие человеческих способностей: распознавать речь, находить закономерности и создавать тексты."],
     [["what is ai", "what is artificial intelligence", "artificial intelligence"], "Artificial intelligence (AI) is technology that lets computer systems perform tasks that usually require human abilities: recognizing speech, finding patterns and creating text."],
     [["süni intellekt nədir", "süni intellekt", "ai nədir"], "Süni intellekt (Sİ) kompüter sistemlərinə adətən insan qabiliyyəti tələb edən işləri görməyə imkan verən texnologiyalardır: nitqi tanımaq, qanunauyğunluqları tapmaq və mətn yaratmaq."],
     [["yapay zeka nedir", "yapay zeka"], "Yapay zeka (YZ), bilgisayar sistemlerinin normalde insan yeteneği gerektiren işleri yapmasını sağlayan teknolojilerdir: konuşmayı tanımak, örüntüleri bulmak ve metin oluşturmak."]),
  kb([["что такое интернет", "интернет"], "Интернет — глобальная сеть, которая соединяет устройства и позволяет обмениваться информацией, открывать сайты и пользоваться онлайн-сервисами."],
     [["what is the internet", "what is internet", "internet"], "The internet is a global network that connects devices and lets you exchange information, open websites and use online services."],
     [["internet nədir", "internet"], "İnternet cihazları birləşdirən qlobal şəbəkədir. O, məlumat mübadiləsinə, saytları açmağa və onlayn xidmətlərdən istifadəyə imkan verir."],
     [["internet nedir", "internet"], "İnternet, cihazları birbirine bağlayan küresel bir ağdır. Bilgi alışverişi yapmanı, siteleri açmanı ve çevrimiçi hizmetleri kullanmanı sağlar."]),
  kb([["кто такой альберт эйнштейн", "эйнштейн"], "Альберт Эйнштейн — физик-теоретик, известный теорией относительности и вкладом в развитие современной физики."],
     [["who is albert einstein", "who was albert einstein", "albert einstein", "einstein"], "Albert Einstein was a theoretical physicist, known for the theory of relativity and his contribution to modern physics."],
     [["albert eynşteyn kimdir", "eynşteyn kimdir", "albert eynşteyn", "eynşteyn", "einstein"], "Albert Eynşteyn nəzəri fizikdir, nisbilik nəzəriyyəsi və müasir fizikanın inkişafına verdiyi töhfə ilə tanınır."],
     [["albert einstein kimdir", "einstein kimdir", "albert einstein", "einstein"], "Albert Einstein, görelilik kuramıyla ve modern fiziğin gelişimine katkılarıyla tanınan kuramsal bir fizikçidir."]),
  kb([["столица азербайджана", "столица азербайджана какая"], "Столица Азербайджана — Баку."],
     [["capital of azerbaijan", "what is the capital of azerbaijan"], "The capital of Azerbaijan is Baku."],
     [["azərbaycanın paytaxtı", "azərbaycanın paytaxtı hansıdır"], "Azərbaycanın paytaxtı Bakıdır."],
     [["azerbaycan'ın başkenti", "azerbaycanın başkenti", "azerbaycan başkenti"], "Azerbaycan'ın başkenti Bakü'dür."]),
  kb([["сколько планет в солнечной системе", "планеты солнечной системы"], "В Солнечной системе восемь планет: Меркурий, Венера, Земля, Марс, Юпитер, Сатурн, Уран и Нептун."],
     [["how many planets are in the solar system", "planets of the solar system", "how many planets"], "There are eight planets in the Solar System: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune."],
     [["günəş sistemində neçə planet var", "günəş sistemi planetləri", "neçə planet"], "Günəş sistemində səkkiz planet var: Merkuri, Venera, Yer, Mars, Yupiter, Saturn, Uran və Neptun."],
     [["güneş sisteminde kaç gezegen var", "güneş sistemi gezegenleri", "kaç gezegen"], "Güneş Sistemi'nde sekiz gezegen vardır: Merkür, Venüs, Dünya, Mars, Jüpiter, Satürn, Uranüs ve Neptün."]),
  kb([["интересный факт о космосе", "факт о космосе", "расскажи факт"], "Интересный факт: свет от Солнца до Земли летит примерно 8 минут 20 секунд. Поэтому мы видим Солнце таким, каким оно было чуть больше восьми минут назад."],
     [["fun fact about space", "fact about space", "tell me a fact", "space fact"], "Fun fact: sunlight takes about 8 minutes and 20 seconds to reach Earth. So we see the Sun as it was a little over eight minutes ago."],
     [["kosmos haqqında maraqlı fakt", "kosmos haqqında fakt", "maraqlı fakt", "kosmos faktı"], "Maraqlı fakt: Günəşdən Yerə işıq təxminən 8 dəqiqə 20 saniyəyə çatır. Buna görə Günəşi səkkiz dəqiqədən bir az əvvəlki halda görürük."],
     [["uzay hakkında ilginç bir bilgi", "uzay hakkında bilgi", "ilginç bir bilgi", "uzay bilgisi"], "İlginç bilgi: Güneş'ten Dünya'ya ışık yaklaşık 8 dakika 20 saniyede ulaşır. Bu yüzden Güneş'i sekiz dakikadan biraz önceki haliyle görürüz."]),
  kb([["что такое python", "язык python", "python"], "Python — популярный язык программирования с понятным синтаксисом. Его используют для автоматизации, веб-разработки, анализа данных и машинного обучения."],
     [["what is python", "python language", "python"], "Python is a popular programming language with clear syntax. It's used for automation, web development, data analysis and machine learning."],
     [["python nədir", "python dili", "python"], "Python sadə sintaksisi olan məşhur proqramlaşdırma dilidir. O, avtomatlaşdırma, veb-inkişaf, məlumat təhlili və maşın öyrənməsində istifadə olunur."],
     [["python nedir", "python dili", "python"], "Python, anlaşılır söz dizimine sahip popüler bir programlama dilidir. Otomasyon, web geliştirme, veri analizi ve makine öğrenmesinde kullanılır."]),
  kb([["что такое робот", "робот"], "Робот — программируемое устройство, которое может выполнять действия в физическом мире. Обычно у него есть механизмы, датчики и программа управления."],
     [["what is a robot", "robot"], "A robot is a programmable device that can perform actions in the physical world. It usually has mechanisms, sensors and a control program."],
     [["robot nədir", "robot"], "Robot fiziki dünyada əməliyyatlar yerinə yetirə bilən proqramlaşdırıla bilən qurğudur. Adətən onun mexanizmləri, sensorları və idarəetmə proqramı olur."],
     [["robot nedir", "robot"], "Robot, fiziksel dünyada eylemler gerçekleştirebilen programlanabilir bir cihazdır. Genellikle mekanizmaları, sensörleri ve bir kontrol programı vardır."]),
  kb([["что такое формула 1", "формула 1", "f1"], "Формула 1 — высший международный класс соревнований по кольцевым автогонкам. Команды разрабатывают болиды, а пилоты соревнуются на трассах по всему миру."],
     [["what is formula 1", "formula 1", "f1"], "Formula 1 is the highest international class of circuit car racing. Teams build the cars and drivers compete on tracks around the world."],
     [["formula 1 nədir", "formula 1", "f1"], "Formula 1 dairəvi avtomobil yarışlarının ən yüksək beynəlxalq sinfidir. Komandalar bolidlər hazırlayır, pilotlar isə dünyanın müxtəlif trasslarında yarışır."],
     [["formula 1 nedir", "formula 1", "f1"], "Formula 1, pist otomobil yarışlarının en üst uluslararası sınıfıdır. Takımlar araçlar geliştirir, pilotlar ise dünyanın dört bir yanındaki pistlerde yarışır."]),
  kb([["о чём можно поговорить", "о чём поговорить", "что обсудить"], "Мы можем обсудить технологии, науку, программирование, космос, интересные факты или просто поболтать. Попробуй задать вопрос или тему!"],
     [["what can we talk about", "what should we talk about", "what to discuss"], "We can talk about technology, science, programming, space, interesting facts or just chat. Try asking a question or a topic!"],
     [["nə haqqında danışa bilərik", "nə danışaq", "nə müzakirə edək"], "Texnologiya, elm, proqramlaşdırma, kosmos, maraqlı faktlar haqqında danışa və ya sadəcə söhbət edə bilərik. Sual ver və ya mövzu yaz!"],
     [["ne hakkında konuşabiliriz", "ne konuşalım", "neyi tartışalım"], "Teknoloji, bilim, programlama, uzay, ilginç bilgiler hakkında konuşabilir ya da sadece sohbet edebiliriz. Bir soru ya da konu dene!"]),
  kb([["что такое чат-бот", "чат-бот"], "Чат-бот — программа, которая имитирует общение с пользователем. Она может отвечать на вопросы, выполнять команды и помогать с задачами."],
     [["what is a chatbot", "chatbot"], "A chatbot is a program that imitates conversation with a user. It can answer questions, run commands and help with tasks."],
     [["çat-bot nədir", "chatbot nədir", "çat-bot", "chatbot"], "Çat-bot istifadəçi ilə ünsiyyəti təqlid edən proqramdır. O, suallara cavab verə, əmrləri icra edə və işlərdə kömək edə bilər."],
     [["sohbet botu nedir", "chatbot nedir", "sohbet botu", "chatbot"], "Sohbet botu, kullanıcıyla konuşmayı taklit eden bir programdır. Soruları yanıtlayabilir, komutları çalıştırabilir ve işlerde yardımcı olabilir."]),
  kb([["что такое нейросеть", "нейросеть"], "Нейросеть — модель, вдохновлённая работой человеческого мозга. Она состоит из узлов (нейронов), которые обрабатывают информацию и могут обучаться на данных для распознавания образов, текста и других задач."],
     [["what is a neural network", "neural network"], "A neural network is a model inspired by the human brain. It consists of nodes (neurons) that process information and can learn from data to recognize images, text and other things."],
     [["neyron şəbəkə nədir", "neyron şəbəkə"], "Neyron şəbəkəsi insan beyninin işindən ilhamlanmış modeldir. O, məlumatı emal edən düyünlərdən (neyronlardan) ibarətdir və təsvirləri, mətni və digər şeyləri tanımaq üçün məlumatlardan öyrənə bilir."],
     [["sinir ağı nedir", "yapay sinir ağı", "sinir ağı"], "Sinir ağı, insan beyninin çalışmasından esinlenen bir modeldir. Bilgiyi işleyen düğümlerden (nöronlardan) oluşur ve görselleri, metni ve diğer şeyleri tanımak için verilerden öğrenebilir."]),
  kb([["чем можно заняться в свободное время", "чем заняться", "свободное время"], "В свободное время ты можешь читать книги, смотреть фильмы, заниматься спортом, учиться новому, гулять на свежем воздухе, играть в настольные игры или общаться с друзьями."],
     [["what can i do in my free time", "what to do in free time", "free time"], "In your free time you can read books, watch movies, play sports, learn something new, walk outdoors, play board games or hang out with friends."],
     [["boş vaxtda nə etmək olar", "boş vaxt"], "Boş vaxtında kitab oxuya, film izləyə, idmanla məşğul ola, yeni şey öyrənə, təmiz havada gəzə, stolüstü oyunlar oynaya və ya dostlarınla ünsiyyət qura bilərsən."],
     [["boş zamanda ne yapılır", "boş zamanımda ne yapabilirim", "boş zaman"], "Boş zamanında kitap okuyabilir, film izleyebilir, spor yapabilir, yeni bir şey öğrenebilir, açık havada yürüyebilir, masa oyunları oynayabilir veya arkadaşlarınla vakit geçirebilirsin."])
];

const proKnowledge = [
  kb([["что такое алгоритм", "алгоритм"], "Алгоритм — точная последовательность шагов для решения задачи. Он может быть записан словами, блок-схемой или программным кодом."],
     [["what is an algorithm", "algorithm"], "An algorithm is a precise sequence of steps for solving a task. It can be written in words, as a flowchart or as program code."],
     [["alqoritm nədir", "alqoritm"], "Alqoritm məsələni həll etmək üçün addımların dəqiq ardıcıllığıdır. O, sözlərlə, blok-sxemlə və ya proqram kodu ilə yazıla bilər."],
     [["algoritma nedir", "algoritma"], "Algoritma, bir problemi çözmek için adımların kesin bir sıralamasıdır. Kelimelerle, akış şemasıyla veya program koduyla yazılabilir."]),
  kb([["что такое переменная", "переменная"], "Переменная — именованное место для хранения значения. В JavaScript: let score = 10;"],
     [["what is a variable", "variable"], "A variable is a named place for storing a value. In JavaScript: let score = 10;"],
     [["dəyişən nədir", "dəyişən"], "Dəyişən qiymətin saxlanması üçün adlandırılmış yerdir. JavaScript-də: let score = 10;"],
     [["değişken nedir", "değişken"], "Değişken, bir değeri saklamak için adlandırılmış bir yerdir. JavaScript'te: let score = 10;"]),
  kb([["что такое массив", "массив"], "Массив хранит несколько значений в одном списке. Пример JavaScript: const fruits = ['яблоко', 'банан'];"],
     [["what is an array", "array"], "An array stores several values in one list. JavaScript example: const fruits = ['apple', 'banana'];"],
     [["massiv nədir", "massiv"], "Massiv bir neçə qiyməti bir siyahıda saxlayır. JavaScript nümunəsi: const fruits = ['alma', 'banan'];"],
     [["dizi nedir", "array nedir", "dizi"], "Dizi (array), birden fazla değeri tek bir listede saklar. JavaScript örneği: const fruits = ['elma', 'muz'];"]),
  kb([["что такое функция", "функция"], "Функция — блок кода, который можно вызывать много раз. Пример: function hello() { return 'Привет!'; }"],
     [["what is a function", "function"], "A function is a block of code you can call many times. Example: function hello() { return 'Hello!'; }"],
     [["funksiya nədir", "funksiya"], "Funksiya dəfələrlə çağırıla bilən kod blokudur. Nümunə: function hello() { return 'Salam!'; }"],
     [["fonksiyon nedir", "fonksiyon"], "Fonksiyon, defalarca çağrılabilen bir kod bloğudur. Örnek: function hello() { return 'Merhaba!'; }"]),
  kb([["что такое база данных", "база данных"], "База данных — организованное хранилище информации, в котором данные можно добавлять, искать, изменять и удалять."],
     [["what is a database", "database"], "A database is an organized store of information where data can be added, searched, changed and deleted."],
     [["verilənlər bazası nədir", "verilənlər bazası", "baza nədir"], "Verilənlər bazası məlumatların təşkil olunmuş saxlanma yeridir; burada məlumat əlavə etmək, axtarmaq, dəyişmək və silmək olar."],
     [["veritabanı nedir", "veri tabanı nedir", "veritabanı"], "Veritabanı, verilerin düzenli saklandığı bir depodur; verileri ekleyebilir, arayabilir, değiştirebilir ve silebilirsin."]),
  kb([["что такое api", "api"], "API — интерфейс, через который программы взаимодействуют друг с другом, например сайт обращается к серверу за данными."],
     [["what is an api", "api"], "An API is an interface through which programs interact with each other, for example a website asking a server for data."],
     [["api nədir", "api"], "API proqramların bir-biri ilə əlaqə qurduğu interfeysdir, məsələn, sayt məlumat üçün serverə müraciət edir."],
     [["api nedir", "api"], "API, programların birbiriyle etkileşime girdiği arayüzdür; örneğin bir site veri için sunucuya başvurur."]),
  kb([["что такое git", "git"], "Git — система контроля версий. Она помогает сохранять историю изменений проекта, создавать ветки и возвращаться к прошлым версиям."],
     [["what is git", "git"], "Git is a version control system. It helps you keep the history of changes in a project, create branches and go back to earlier versions."],
     [["git nədir", "git"], "Git versiyalara nəzarət sistemidir. Layihədə dəyişikliklərin tarixçəsini saxlamağa, budaqlar yaratmağa və əvvəlki versiyalara qayıtmağa kömək edir."],
     [["git nedir", "git"], "Git bir sürüm kontrol sistemidir. Projedeki değişikliklerin geçmişini saklamana, dallar oluşturmana ve önceki sürümlere dönmene yardım eder."]),
  kb([["что такое github", "github"], "GitHub — платформа для хранения Git-репозиториев и совместной разработки программ."],
     [["what is github", "github"], "GitHub is a platform for hosting Git repositories and developing programs together."],
     [["github nədir", "github"], "GitHub Git repozitoriyalarını saxlamaq və proqramları birgə hazırlamaq üçün platformadır."],
     [["github nedir", "github"], "GitHub, Git depolarını barındırmak ve programları birlikte geliştirmek için bir platformdur."]),
  kb([["что такое искусственная нейросеть", "обучение нейросети"], "Нейросеть обучается на примерах, постепенно настраивая внутренние параметры так, чтобы лучше выполнять заданную задачу."],
     [["what is an artificial neural network", "neural network training", "how a neural network learns"], "A neural network learns from examples, gradually tuning its internal parameters to perform a given task better."],
     [["süni neyron şəbəkə nədir", "neyron şəbəkənin öyrədilməsi"], "Neyron şəbəkəsi nümunələrdən öyrənir, verilmiş işi daha yaxşı yerinə yetirmək üçün daxili parametrlərini tədricən tənzimləyir."],
     [["yapay sinir ağı nedir", "sinir ağı eğitimi", "sinir ağı nasıl öğrenir"], "Sinir ağı örneklerden öğrenir; verilen görevi daha iyi yapmak için iç parametrelerini yavaş yavaş ayarlar."]),
  kb([["что такое гравитация", "гравитация"], "Гравитация — фундаментальное взаимодействие, из-за которого тела с массой притягиваются друг к другу."],
     [["what is gravity", "gravity"], "Gravity is a fundamental interaction that makes bodies with mass attract each other."],
     [["cazibə qüvvəsi nədir", "cazibə qüvvəsi", "qravitasiya"], "Cazibə qüvvəsi kütləsi olan cisimlərin bir-birini cəzb etməsinə səbəb olan fundamental qarşılıqlı təsirdir."],
     [["yerçekimi nedir", "yerçekimi", "kütleçekimi", "kütle çekimi"], "Yerçekimi (kütleçekimi), kütleli cisimlerin birbirini çekmesine neden olan temel bir etkileşimdir."]),
  kb([["что такое фотосинтез", "фотосинтез"], "Фотосинтез — процесс, при котором растения используют энергию света, воду и углекислый газ для образования органических веществ и выделения кислорода."],
     [["what is photosynthesis", "photosynthesis"], "Photosynthesis is the process in which plants use light energy, water and carbon dioxide to make organic substances and release oxygen."],
     [["fotosintez nədir", "fotosintez"], "Fotosintez bitkilərin işıq enerjisindən, sudan və karbon qazından istifadə edərək üzvi maddələr əmələ gətirdiyi və oksigen ayırdığı prosesdir."],
     [["fotosentez nedir", "fotosentez"], "Fotosentez, bitkilerin ışık enerjisi, su ve karbondioksit kullanarak organik madde oluşturduğu ve oksijen saldığı süreçtir."]),
  kb([["что такое первая мировая война", "первая мировая война"], "Первая мировая война продолжалась с 1914 по 1918 год. В ней участвовали многие государства Европы и других регионов мира."],
     [["what was world war 1", "what was the first world war", "world war 1", "first world war"], "World War I lasted from 1914 to 1918. Many states of Europe and other regions of the world took part."],
     [["birinci dünya müharibəsi nədir", "birinci dünya müharibəsi"], "Birinci Dünya Müharibəsi 1914-cü ildən 1918-ci ilədək davam etdi. Avropanın və dünyanın digər bölgələrinin bir çox dövləti onda iştirak edirdi."],
     [["birinci dünya savaşı nedir", "birinci dünya savaşı"], "Birinci Dünya Savaşı 1914'ten 1918'e kadar sürdü. Avrupa'nın ve dünyanın diğer bölgelerinin birçok devleti savaşa katıldı."]),
  kb([["что такое солнечная система", "солнечная система"], "Солнечная система включает Солнце, восемь планет, их спутники, карликовые планеты, астероиды и кометы."],
     [["what is the solar system", "solar system"], "The Solar System includes the Sun, eight planets, their moons, dwarf planets, asteroids and comets."],
     [["günəş sistemi nədir", "günəş sistemi"], "Günəş sistemi Günəşi, səkkiz planeti, onların peyklərini, cırtdan planetləri, asteroidləri və kometləri əhatə edir."],
     [["güneş sistemi nedir", "güneş sistemi"], "Güneş Sistemi; Güneş'i, sekiz gezegeni, uydularını, cüce gezegenleri, asteroitleri ve kuyruklu yıldızları kapsar."]),
  kb([["что такое css flexbox", "flexbox"], "Flexbox — технология CSS для расположения элементов в строке или столбце и управления расстояниями, выравниванием и переносом."],
     [["what is css flexbox", "flexbox"], "Flexbox is a CSS technology for placing elements in a row or column and controlling spacing, alignment and wrapping."],
     [["css flexbox nədir", "flexbox"], "Flexbox elementləri sətir və ya sütunda yerləşdirmək, məsafələri, düzləndirməni və sətirə keçidi idarə etmək üçün CSS texnologiyasıdır."],
     [["css flexbox nedir", "flexbox"], "Flexbox, öğeleri satır veya sütun halinde yerleştirmek; boşlukları, hizalamayı ve satır kaydırmayı kontrol etmek için bir CSS teknolojisidir."]),
  kb([["что такое sql", "sql"], "SQL — язык запросов для работы с реляционными базами данных. С его помощью выбирают, добавляют, изменяют и удаляют записи."],
     [["what is sql", "sql"], "SQL is a query language for working with relational databases. It lets you select, add, change and delete records."],
     [["sql nədir", "sql"], "SQL relyasiyalı verilənlər bazaları ilə işləmək üçün sorğu dilidir. Onun köməyi ilə qeydləri seçmək, əlavə etmək, dəyişmək və silmək olar."],
     [["sql nedir", "sql"], "SQL, ilişkisel veritabanlarıyla çalışmak için bir sorgu dilidir. Kayıtları seçmeni, eklemeni, değiştirmeni ve silmeni sağlar."]),
  kb([["что такое unreal engine", "unreal engine"], "Unreal Engine — игровой движок для создания 3D- и 2D-игр, интерактивных приложений и визуализаций."],
     [["what is unreal engine", "unreal engine"], "Unreal Engine is a game engine for making 3D and 2D games, interactive applications and visualizations."],
     [["unreal engine nədir", "unreal engine"], "Unreal Engine 3D və 2D oyunlar, interaktiv tətbiqlər və vizuallaşdırmalar yaratmaq üçün oyun mühərrikidir."],
     [["unreal engine nedir", "unreal engine"], "Unreal Engine, 3D ve 2D oyunlar, etkileşimli uygulamalar ve görselleştirmeler yapmak için bir oyun motorudur."]),
  kb([["что такое unity", "unity"], "Unity — игровой движок, который используют для разработки игр на компьютеры, консоли, мобильные устройства и другие платформы."],
     [["what is unity", "unity"], "Unity is a game engine used to develop games for computers, consoles, mobile devices and other platforms."],
     [["unity nədir", "unity"], "Unity kompüterlər, konsollar, mobil cihazlar və digər platformalar üçün oyun hazırlamaqda istifadə olunan oyun mühərrikidir."],
     [["unity nedir", "unity"], "Unity, bilgisayarlar, konsollar, mobil cihazlar ve diğer platformlar için oyun geliştirmekte kullanılan bir oyun motorudur."]),
  kb([["что такое кибербезопасность", "кибербезопасность"], "Кибербезопасность — защита устройств, сетей и данных от взлома, вредоносных программ и несанкционированного доступа."],
     [["what is cybersecurity", "cybersecurity", "cyber security"], "Cybersecurity is the protection of devices, networks and data from hacking, malware and unauthorized access."],
     [["kibertəhlükəsizlik nədir", "kibertəhlükəsizlik"], "Kibertəhlükəsizlik cihazların, şəbəkələrin və məlumatların hakerlik, zərərli proqramlar və icazəsiz girişdən qorunmasıdır."],
     [["siber güvenlik nedir", "siber güvenlik"], "Siber güvenlik; cihazların, ağların ve verilerin saldırılara, zararlı yazılımlara ve yetkisiz erişime karşı korunmasıdır."])
];

// Самое длинное совпавшее ключевое слово среди всех языков (чтобы «планеты солнечной системы» не путалось с «солнечная система»).
function findKnowledge(q) {
  const pools = currentTier === "free" ? [knowledge] : [knowledge, proKnowledge];
  let best = null, bestLen = 0;
  for (const pool of pools) {
    for (const item of pool) {
      for (const l of LANGS) {
        for (const key of item.keys[l]) {
          const len = fold(key).length;
          if (len > bestLen && hasKey(q, key)) { best = item; bestLen = len; }
        }
      }
    }
  }
  return best;
}

function capitalize(name) {
  return name.charAt(0).toLocaleUpperCase() + name.slice(1);
}

// Возвращает { text, lang } или { text, lang, search } — если ответа нет и нужен поиск.
function answerQuestion(raw) {
  const lang = detectLang(raw);
  const B = BOT[lang];
  const I = INTENTS[lang];
  const q = normalize(raw);
  const out = text => ({ text, lang });

  // Платные разделы на бесплатном тарифе
  if (currentTier === "free" && PROMO_KEYS.some(k => hasKey(q, k))) return out(B.proOnly);

  // Имя пользователя
  for (const pattern of I.nameRe) {
    const m = raw.match(new RegExp(pattern.replace("NAME", NAME_CHARS), "iu"));
    if (m && !NAME_BLACKLIST.has(fold(m[1]))) {
      userName = capitalize(m[1]);
      localStorage.setItem("fuadAIName", userName);
      return out(B.nameOk(userName));
    }
  }
  if (I.nameAsk.some(k => hasKey(q, k))) return out(userName ? B.nameYes(userName) : B.nameNo);

  // Калькулятор
  const math = tryMath(q);
  if (math) {
    if (math.value !== undefined) return out(`${B.answer}: ${math.value}`);
    return out(math.err === "fail" ? B.calcFail : B.calcCheck);
  }

  // Приветствие, благодарность и т. д.
  if (I.hi.some(k => fold(k) === q)) return out(B.greet(userName));
  if (I.how.some(k => hasKey(q, k))) return out(B.how);
  if (I.thanks.some(k => hasKey(q, k))) return out(B.thanks);
  if (I.bye.some(k => hasKey(q, k))) return out(B.bye);
  if (I.who.some(k => hasKey(q, k))) return out(B.who);
  if (I.can.some(k => hasKey(q, k))) return out(B.can);
  if (I.real.some(k => hasKey(q, k))) return out(B.real);
  if (I.joke.some(k => hasKey(q, k))) return out(B.joke);

  if (currentTier !== "free" && PRO_NEW_KEYS.some(k => hasKey(q, k))) return out(B.proNew);

  const found = findKnowledge(q);
  if (found) return out(found.answer[lang] || found.answer.ru);

  return { text: B.fallback[Math.floor(Math.random() * B.fallback.length)] + "\n\n" + B.googleLead, lang, search: raw.trim() };
}

// ---------------------------------------------------------------------
//  Поиск по открытым API: Википедия, Lemmy, Hacker News и Stack Exchange
// ---------------------------------------------------------------------
const CUT = {
  ru: { pre: /^(что такое|кто такой|кто такая|что значит|расскажи про|расскажи о)\s+/i },
  en: { pre: /^(what is|what are|what's|who is|who was|who are|tell me about|explain)\s+(an?\s+|the\s+)?/i },
  az: { suf: /\s+(nədir|nedir|kimdir|nə deməkdir|haqqında danış|haqqında məlumat ver)$/i },
  tr: { suf: /\s+(nedir|kimdir|ne demek|hakkında bilgi ver|hakkında bilgi|hakkında anlat)$/i }
};

async function fetchSearchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function searchText(value, maxLength = 260) {
  const decoder = document.createElement("textarea");
  decoder.innerHTML = String(value || "").replace(/<[^>]*>/g, " ");
  return decoder.value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function isTechnicalQuestion(query) {
  const common = /\b(code|coding|programming|software|website|browser|computer|windows|roblox|javascript|typescript|html|css|python|server|database|app|application|script|error|bug|api|linux|android|ios|firebase|react|node|git|chrome|gpu)\b/i;
  const localized = /(код|программ|сайт|браузер|компьютер|виндовс|роблокс|сервер|баз\w* данн|приложен|ошибк|настройк|компьютер|кодировка|kod|proqram|vebsayt|kompüter|tətbiq|xəta|kodlama|programlama|yazılım|web sitesi|bilgisayar|uygulama|hata)/i;
  return common.test(query) || localized.test(query);
}

function isHowWhyQuestion(query) {
  const q = query.trim();
  return /^(how|why|what should|what to do|can anyone|how can|how do)\b/i.test(q)
    || /^(как|почему|зачем|что делать|как сделать|как можно|можно ли|necə|niyə|nə üçün|nə etməli|nasıl|neden|niçin|ne yapmalı)(?=\s|$|[,:?!])/i.test(q);
}

function cleanWikiQuery(query, lang) {
  let q = query.replace(/[?!.]+$/, "").trim();
  const cut = CUT[lang];
  if (cut?.pre) q = q.replace(cut.pre, "");
  if (cut?.suf) q = q.replace(cut.suf, "");
  return q.trim() || query;
}

function broadenSearchQuery(query) {
  const q = query.trim().replace(/[?!.]+$/, "")
    .replace(/^(?:how\s+(?:do|does|did|can|could|to)\s+|how\s+|why\s+(?:(?:do|does|did|is|are|can)\s+)?|what\s+(?:is|are|should|to do)\s+|как\s+(?:сделать\s+|можно\s+)?|почему\s+|зачем\s+|что\s+делать\s+|можно\s+ли\s+|necə\s+|niyə\s+|nə\s+üçün\s+|nasıl\s+|neden\s+|niçin\s+)/i, "")
    .replace(/^(?:i|you|we|they|he|she|it)\s+/i, "")
    .trim();
  return q.length >= 2 ? q : query.trim();
}

async function searchWikipedia(query, lang) {
  const q = cleanWikiQuery(query, lang);
  const url = `https://${lang}.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=0&gsrsearch=`
    + encodeURIComponent(q) + "&gsrlimit=1&prop=extracts&exintro=1&explaintext=1&exsentences=3&redirects=1";
  const data = await fetchSearchJson(url);
  const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
  return pages.map(page => {
    const title = searchText(page.title, 120);
    return {
      title: `Wikipedia — ${title}`,
      url: `https://${lang}.wikipedia.org/?curid=${page.pageid}`,
      excerpt: searchText(page.extract) || title
    };
  }).filter(page => page.url.includes("curid=") && page.title !== "Wikipedia — ");
}

async function searchLemmy(query) {
  const url = "https://lemmy.world/api/v4/search?search_term=" + encodeURIComponent(query)
    + "&type_=posts&listing_type=all&limit=3";
  const data = await fetchSearchJson(url);
  return (data?.posts || []).slice(0, 3).map(item => {
    const post = item.post || item;
    if (!post.name || !post.id) return null;
    const community = item.community?.name ? ` · c/${item.community.name}` : "";
    const scoreValue = item.counts?.score ?? post.score;
    const score = Number.isFinite(scoreValue) && scoreValue ? ` · ${scoreValue} votes` : "";
    return {
      title: `Lemmy${community} — ${searchText(post.name, 120)}${score}`,
      url: `https://lemmy.world/post/${post.id}`,
      excerpt: searchText(post.body || post.name)
    };
  }).filter(Boolean);
}

async function searchHackerNews(query) {
  const url = "https://hn.algolia.com/api/v1/search?tags=comment&hitsPerPage=3&query=" + encodeURIComponent(query);
  const data = await fetchSearchJson(url);
  return (data?.hits || []).slice(0, 3).map(hit => {
    const title = hit.story_title || hit.title;
    const id = hit.story_id || hit.objectID;
    if (!title || !id) return null;
    return {
      title: `Hacker News — ${searchText(title, 120)}`,
      url: `https://news.ycombinator.com/item?id=${encodeURIComponent(id)}`,
      excerpt: searchText(hit.comment_text || hit.story_text || title)
    };
  }).filter(Boolean);
}

async function searchStackExchange(query, lang) {
  const site = lang === "ru" ? "ru.stackoverflow" : "stackoverflow";
  const url = "https://api.stackexchange.com/2.3/search/excerpts?order=desc&sort=relevance&pagesize=3&site="
    + encodeURIComponent(site) + "&q=" + encodeURIComponent(query);
  const data = await fetchSearchJson(url);
  return (data?.items || []).slice(0, 3).map(item => {
    if (!item.link || !item.title) return null;
    const score = Number.isFinite(item.score) ? ` · ${item.score} votes` : "";
    return {
      title: `Stack Exchange — ${searchText(item.title, 120)}${score}`,
      url: item.link,
      excerpt: searchText(item.excerpt || item.title)
    };
  }).filter(Boolean);
}

function formatSearchResults(results, lang, query, maxResults = 6) {
  const seen = new Set();
  const unique = results.filter(item => {
    if (!item?.url || seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
  if (!unique.length) return null;

  const wikipedia = unique.filter(item => item.title.startsWith("Wikipedia"));
  const discussions = unique.filter(item => !item.title.startsWith("Wikipedia"));
  const ordered = isHowWhyQuestion(query) ? [...discussions, ...wikipedia] : [...wikipedia, ...discussions];
  const selected = ordered.slice(0, maxResults);
  const heading = discussions.length ? BOT[lang].found : BOT[lang].discussionFallback;
  const text = `${heading}\n\n` + selected.map((item, index) =>
    `${index + 1}. ${item.title}\n${item.excerpt}`
  ).join("\n\n");
  return { text, sources: selected.map(({ title, url }) => ({ title, url })) };
}

async function searchWeb(query, lang) {
  const L = LANGS.includes(lang) ? lang : uiLang;
  let proxy = null;
  if (location.protocol === "http:" || location.protocol === "https:") {
    const params = new URLSearchParams({ q: query, lang: L });
    proxy = await fetchSearchJson(`/api/search?${params.toString()}`);
  }
  if (Array.isArray(proxy?.results) && proxy.results.length) {
    const formatted = formatSearchResults(proxy.results, L, query);
    if (formatted) return formatted;
  }

  const technical = isTechnicalQuestion(query);
  const howWhy = isHowWhyQuestion(query);
  const searchSources = async searchQuery => {
    const jobs = [searchWikipedia(searchQuery, L), searchLemmy(searchQuery)];
    if (technical) jobs.push(searchStackExchange(searchQuery, L));
    if (technical || howWhy) jobs.push(searchHackerNews(searchQuery));
    const settled = await Promise.allSettled(jobs);
    return settled.flatMap(item => item.status === "fulfilled" ? item.value : []);
  };
  let results = await searchSources(query);
  let formatted = formatSearchResults(results, L, query);
  if (formatted) return formatted;

  const broaderQuery = broadenSearchQuery(query);
  if (broaderQuery.toLowerCase() !== query.trim().toLowerCase()) {
    results = await searchSources(broaderQuery);
    formatted = formatSearchResults(results, L, query, 1);
  }
  return formatted;
}

const SEARCH_TIMEOUT_MS = 18000;
async function searchWebWithTimeout(query, lang) {
  let timer;
  let timedOut = false;
  const timeout = new Promise(resolve => {
    timer = setTimeout(() => {
      timedOut = true;
      resolve(null);
    }, SEARCH_TIMEOUT_MS);
  });
  try {
    const result = await Promise.race([searchWeb(query, lang), timeout]);
    return { result, timedOut };
  } finally {
    clearTimeout(timer);
  }
}

async function submitMessage(text) {
  const value = text.trim();
  if (!value) return;
  const requestCost = estimateUsage(value);
  const gate = checkUsage(requestCost);
  if (!gate.allowed) {
    addMessage("assistant", usageText("blocked", gate), true, null, null, uiLang);
    showAppTab("usage");
    return;
  }
  addMessage("user", value, true, null, null, uiLang);
  const reply = answerQuestion(value);
  let finalText = reply.text;
  if (reply.search) {
    const loading = addMessage("assistant", BOT[reply.lang].searching, false, null, null, reply.lang);
    let web = null;
    let searchFailed = false;
    try {
      const result = await searchWebWithTimeout(reply.search, reply.lang);
      web = result.result;
      searchFailed = result.timedOut;
    } catch {
      searchFailed = true;
    } finally {
      loading.remove();
    }
    if (web) {
      finalText = web.text;
      addMessage("assistant", web.text, true, reply.search, web.sources, reply.lang);
    } else if (searchFailed) {
      const localFileNote = location.protocol === "file:" ? `${BOT[reply.lang].fileSearchNotice}\n\n` : "";
      finalText = `${localFileNote}${BOT[reply.lang].searchFailed}\n\n${BOT[reply.lang].googleLead}`;
      addMessage("assistant", finalText, true, reply.search, null, reply.lang);
    } else {
      const localFileNote = location.protocol === "file:" ? `${BOT[reply.lang].fileSearchNotice}\n\n` : "";
      finalText = `${localFileNote}${BOT[reply.lang].noResults}\n\n${BOT[reply.lang].googleLead}`;
      addMessage("assistant", finalText, true, reply.search, null, reply.lang);
    }
  } else {
    addMessage("assistant", reply.text, true, null, null, reply.lang);
  }
  recordUsage(requestCost + estimateUsage(finalText));
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const value = input.value;
  input.value = "";
  input.style.height = "auto";
  submitMessage(value);
  input.focus();
});

input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});
input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 130)}px`;
});

function clearChat() {
  chatHistory = [];
  saveHistory();
  messages.replaceChildren();
  welcome.hidden = false;
  input.focus();
}
document.getElementById("newChat").addEventListener("click", clearChat);
document.getElementById("clearChat").addEventListener("click", clearChat);

document.querySelectorAll(".quick").forEach(button => {
  button.addEventListener("click", () => submitMessage(button.dataset.question));
});

// Восстановление переписки после перезагрузки страницы.
if (chatHistory.length) {
  welcome.hidden = true;
  for (const item of chatHistory) addMessage(item.role, item.text, false, item.search, item.source, item.lang);
}

// ---------------------------------------------------------------------
//  Вкладки: чат, база знаний, Fudik AI Code, тарифы
// ---------------------------------------------------------------------
const chatTab = document.getElementById("chatTab");
const knowledgeTab = document.getElementById("knowledgeTab");
const mobileTab = document.getElementById("mobileTab");
const chatView = document.getElementById("chatScroll");
const knowledgePage = document.getElementById("knowledgePage");
const composerArea = document.querySelector(".composer-area");
const knowledgeSearch = document.getElementById("knowledgeSearch");
const knowledgeList = document.getElementById("knowledgeList");
const knowledgeCount = document.getElementById("knowledgeCount");
const knowledgeEmpty = document.getElementById("knowledgeEmpty");
const topTitle = document.getElementById("topTitle");

const codeTab = document.getElementById("codeTab");
const plansTab = document.getElementById("plansTab");
const usageTab = document.getElementById("usageTab");
const imageTab = document.getElementById("imageTab");
const imagePage = document.getElementById("imagePage");
const usagePage = document.getElementById("usagePage");
const codePage = document.getElementById("codePage");
const plansPage = document.getElementById("plansPage");
const codeSearch = document.getElementById("codeSearch");
const codeList = document.getElementById("codeList");
const codeCount = document.getElementById("codeCount");
const codeEmpty = document.getElementById("codeEmpty");
const currentPlan = document.getElementById("currentPlan");
let currentTier = localStorage.getItem("fudikAITier") || "free";
let currentTab = "chat";

// Локальный учёт нагрузки: значения приблизительные, не являются реальным биллингом токенов.
const USAGE_KEY = "fudikAIUsageV1";
const USAGE_LIMITS = {
  free: { session: 12000, week: 40000 },
  pro: { session: 60000, week: 200000 },
  super: { session: 120000, week: 400000 }
};
const SESSION_MS = 5 * 60 * 60 * 1000;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
function readUsage() {
  let data;
  try { data = JSON.parse(localStorage.getItem(USAGE_KEY) || "null"); } catch { data = null; }
  const now = Date.now();
  if (!data || typeof data !== "object") data = { sessionStart: now, weekStart: now, sessionUsed: 0, weekUsed: 0 };
  if (!Number.isFinite(data.sessionStart) || now - data.sessionStart >= SESSION_MS) { data.sessionStart = now; data.sessionUsed = 0; }
  if (!Number.isFinite(data.weekStart) || now - data.weekStart >= WEEK_MS) { data.weekStart = now; data.weekUsed = 0; }
  data.sessionUsed = Math.max(0, Number(data.sessionUsed) || 0);
  data.weekUsed = Math.max(0, Number(data.weekUsed) || 0);
  return data;
}
function saveUsage(data) { localStorage.setItem(USAGE_KEY, JSON.stringify(data)); }
function estimateUsage(text) {
  const chars = String(text || "").length;
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  const base = Math.max(1, Math.ceil(chars / 4));
  const complexity = /\b(code|код|программ|разработ|analy[sz]|анализ|объясни подробно|подробно|создай сайт|build|debug|исправ|сравни|compare)\b/i.test(text) ? 1.7 : 1;
  return Math.max(1, Math.ceil((base + words * 0.35) * complexity));
}
function checkUsage(cost) {
  const data = readUsage(); saveUsage(data);
  const limits = USAGE_LIMITS[currentTier] || USAGE_LIMITS.free;
  return { allowed: data.sessionUsed + cost <= limits.session && data.weekUsed + cost <= limits.week, data, limits,
    sessionBlocked: data.sessionUsed + cost > limits.session, weekBlocked: data.weekUsed + cost > limits.week };
}
function recordUsage(cost) {
  const data = readUsage();
  data.sessionUsed += cost; data.weekUsed += cost;
  saveUsage(data); renderUsage();
}
function fmtUsage(n) { return Math.round(n).toLocaleString(uiLang === "en" ? "en-US" : uiLang === "tr" ? "tr-TR" : uiLang === "az" ? "az-AZ" : "ru-RU"); }
function timeLeft(ms) {
  const total = Math.max(0, Math.ceil(ms / 60000));
  const h = Math.floor(total / 60), m = total % 60;
  return uiLang === "en" ? `${h}h ${m}m` : uiLang === "az" ? `${h}s ${m}dəq` : uiLang === "tr" ? `${h}s ${m}dk` : `${h} ч ${m} мин`;
}
const USAGE_TEXT = {
  ru: { nav:"Использование", eyebrow:"АККАУНТ", title:"Использование", intro:"Отслеживай расход лимита в текущей сессии и за неделю.", session:"ТЕКУЩАЯ СЕССИЯ", weekly:"НЕДЕЛЬНОЕ ИСПОЛЬЗОВАНИЕ", reset:"Сброс через", weekReset:"Недельный сброс через", plan:"Текущий тариф", unit:"Единица учёта", tokens:"Оценочные токены", disclaimer:"Расход приблизительно оценивается по длине запроса и ответа, а также сложности текста. Данные хранятся только в этом браузере. Их можно сбросить или изменить, поэтому это не защищённый платёжный лимит.", blockedSession:"Лимит текущей 5-часовой сессии исчерпан. Попробуй позже — сброс через ", blockedWeek:"Недельный лимит исчерпан. Он восстановится через " },
  en: { nav:"Usage", eyebrow:"ACCOUNT", title:"Usage", intro:"Track your usage in the current session and this week.", session:"CURRENT SESSION", weekly:"WEEKLY USAGE", reset:"Resets in", weekReset:"Weekly reset in", plan:"Current plan", unit:"Usage unit", tokens:"Estimated tokens", disclaimer:"Usage is estimated from prompt and reply length and text complexity. Data is stored only in this browser and can be reset or edited, so this is not a secure payment quota.", blockedSession:"Your current 5-hour session limit is reached. Try again in ", blockedWeek:"Your weekly limit is reached. It resets in " },
  az: { nav:"İstifadə", eyebrow:"HESAB", title:"İstifadə", intro:"Cari sessiya və həftəlik limit istifadəsini izlə.", session:"CARİ SESSİYA", weekly:"HƏFTƏLİK İSTİFADƏ", reset:"Sıfırlanma", weekReset:"Həftəlik sıfırlanma", plan:"Cari tarif", unit:"Ölçü vahidi", tokens:"Təxmini tokenlər", disclaimer:"İstifadə sorğu və cavabın uzunluğuna, həmçinin mətnin mürəkkəbliyinə görə təxmin edilir. Məlumat yalnız bu brauzerdə saxlanılır və dəyişdirilə bilər; bu, qorunan ödəniş limiti deyil.", blockedSession:"5 saatlıq sessiya limiti bitib. Yenidən cəhd et: ", blockedWeek:"Həftəlik limit bitib. Sıfırlanma vaxtı: " },
  tr: { nav:"Kullanım", eyebrow:"HESAP", title:"Kullanım", intro:"Mevcut oturum ve haftalık kullanımını takip et.", session:"MEVCUT OTURUM", weekly:"HAFTALIK KULLANIM", reset:"Sıfırlanma", weekReset:"Haftalık sıfırlanma", plan:"Mevcut paket", unit:"Ölçü birimi", tokens:"Tahmini token", disclaimer:"Kullanım, istem ve yanıt uzunluğu ile metin karmaşıklığına göre tahmin edilir. Veriler yalnızca bu tarayıcıda saklanır ve değiştirilebilir; güvenli bir ödeme kotası değildir.", blockedSession:"5 saatlik oturum limitin doldu. Tekrar dene: ", blockedWeek:"Haftalık limitin doldu. Sıfırlanmaya kalan süre: " }
};
function usageText(kind, gate) {
  const x = USAGE_TEXT[uiLang] || USAGE_TEXT.ru;
  if (kind === "blocked") return gate.weekBlocked ? x.blockedWeek + timeLeft(WEEK_MS - (Date.now() - gate.data.weekStart)) : x.blockedSession + timeLeft(SESSION_MS - (Date.now() - gate.data.sessionStart));
  return x[kind];
}
function renderUsage() {
  if (!usagePage) return;
  const data = readUsage(); saveUsage(data);
  const limits = USAGE_LIMITS[currentTier] || USAGE_LIMITS.free;
  const x = USAGE_TEXT[uiLang] || USAGE_TEXT.ru;
  const sessionPct = Math.min(100, data.sessionUsed / limits.session * 100);
  const weekPct = Math.min(100, data.weekUsed / limits.week * 100);
  document.getElementById("usageNavLabel").textContent = x.nav;
  document.getElementById("usageEyebrow").textContent = x.eyebrow;
  document.getElementById("usageTitle").innerHTML = `${x.title} <em>Fudik AI</em>`;
  document.getElementById("usageIntro").textContent = x.intro;
  document.getElementById("sessionLabel").textContent = x.session;
  document.getElementById("weeklyLabel").textContent = x.weekly;
  document.getElementById("sessionUsage").textContent = `${fmtUsage(data.sessionUsed)} / ${fmtUsage(limits.session)}`;
  document.getElementById("weeklyUsage").textContent = `${fmtUsage(data.weekUsed)} / ${fmtUsage(limits.week)}`;
  document.getElementById("sessionPercent").textContent = `${Math.round(sessionPct)}%`;
  document.getElementById("weeklyPercent").textContent = `${Math.round(weekPct)}%`;
  document.getElementById("sessionBar").style.width = `${sessionPct}%`;
  document.getElementById("weeklyBar").style.width = `${weekPct}%`;
  document.getElementById("sessionResetLabel").textContent = x.reset;
  document.getElementById("weeklyResetLabel").textContent = x.weekReset;
  document.getElementById("sessionReset").textContent = timeLeft(SESSION_MS - (Date.now() - data.sessionStart));
  document.getElementById("weeklyReset").textContent = timeLeft(WEEK_MS - (Date.now() - data.weekStart));
  document.getElementById("usagePlanLabel").textContent = x.plan;
  document.getElementById("usagePlan").textContent = tierName(currentTier);
  document.getElementById("usageUnitLabel").textContent = x.unit;
  document.getElementById("usageUnit").textContent = x.tokens;
  document.getElementById("usageDisclaimer").textContent = x.disclaimer;
}


function getAllKnowledge() {
  return currentTier === "free" ? knowledge : [...knowledge, ...proKnowledge];
}

function renderKnowledge(searchText = "") {
  const query = normalize(searchText);
  knowledgeList.replaceChildren();
  const allKeys = getAllKnowledge().flatMap(item => item.keys[uiLang].map(key => ({ key, answer: item.answer[uiLang] })));
  const filtered = allKeys.filter(item => !query || normalize(item.key).includes(query));

  filtered.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "knowledge-card";
    const number = document.createElement("span");
    number.className = "knowledge-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const content = document.createElement("div");
    content.className = "knowledge-card-content";
    const keyText = document.createElement("div");
    keyText.className = "knowledge-key";
    keyText.textContent = item.key;
    const toggle = document.createElement("button");
    toggle.className = "knowledge-show";
    toggle.type = "button";
    toggle.textContent = t("kn_show");
    toggle.setAttribute("aria-expanded", "false");
    const answer = document.createElement("p");
    answer.className = "knowledge-answer";
    answer.textContent = item.answer;
    answer.hidden = true;
    toggle.addEventListener("click", () => {
      answer.hidden = !answer.hidden;
      toggle.textContent = answer.hidden ? t("kn_show") : t("kn_hide");
      toggle.setAttribute("aria-expanded", String(!answer.hidden));
    });
    content.append(keyText, toggle, answer);
    card.append(number, content);
    knowledgeList.appendChild(card);
  });

  knowledgeCount.textContent = t("kn_count", filtered.length, allKeys.length);
  knowledgeEmpty.hidden = filtered.length !== 0;
}

// Каталог кода: текст названий на 4 языках.
const cl = (ru, en, az, tr) => ({ ru, en, az, tr });
const codeCatalog = [
  { name: cl("HTML — базовая страница", "HTML — basic page", "HTML — əsas səhifə", "HTML — temel sayfa"),
    category: cl("Сайты · HTML", "Websites · HTML", "Saytlar · HTML", "Web siteleri · HTML"),
    description: cl("Минимальная структура HTML-документа.", "The minimal structure of an HTML document.", "HTML sənədinin minimal strukturu.", "Bir HTML belgesinin minimum yapısı."),
    code: cl(
      `<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <title>Мой сайт</title>\n</head>\n<body>\n  <h1>Привет, мир!</h1>\n</body>\n</html>`,
      `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>My website</title>\n</head>\n<body>\n  <h1>Hello, world!</h1>\n</body>\n</html>`,
      `<!DOCTYPE html>\n<html lang="az">\n<head>\n  <meta charset="UTF-8">\n  <title>Mənim saytım</title>\n</head>\n<body>\n  <h1>Salam, dünya!</h1>\n</body>\n</html>`,
      `<!DOCTYPE html>\n<html lang="tr">\n<head>\n  <meta charset="UTF-8">\n  <title>Benim sitem</title>\n</head>\n<body>\n  <h1>Merhaba, dünya!</h1>\n</body>\n</html>`) },
  { name: cl("CSS — центрирование", "CSS — centering", "CSS — mərkəzləşdirmə", "CSS — ortalama"),
    category: cl("Сайты · CSS", "Websites · CSS", "Saytlar · CSS", "Web siteleri · CSS"),
    description: cl("Разместить блок по центру экрана.", "Place a block in the center of the screen.", "Bloku ekranın mərkəzinə yerləşdirmək.", "Bir bloğu ekranın ortasına yerleştirmek."),
    code: ".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}" },
  { name: cl("JavaScript — кнопка", "JavaScript — button", "JavaScript — düymə", "JavaScript — düğme"),
    category: cl("Сайты · JavaScript", "Websites · JavaScript", "Saytlar · JavaScript", "Web siteleri · JavaScript"),
    description: cl("Обработчик нажатия кнопки.", "A button click handler.", "Düymə kliki işləyicisi.", "Düğme tıklama işleyicisi."),
    code: cl(
      "document.querySelector('button').addEventListener('click', () => {\n  alert('Привет!');\n});",
      "document.querySelector('button').addEventListener('click', () => {\n  alert('Hello!');\n});",
      "document.querySelector('button').addEventListener('click', () => {\n  alert('Salam!');\n});",
      "document.querySelector('button').addEventListener('click', () => {\n  alert('Merhaba!');\n});") },
  { name: cl("Python — простой калькулятор", "Python — simple calculator", "Python — sadə kalkulyator", "Python — basit hesap makinesi"),
    category: cl("Программирование · Python", "Programming · Python", "Proqramlaşdırma · Python", "Programlama · Python"),
    description: cl("Сложение двух чисел.", "Adding two numbers.", "İki ədədin toplanması.", "İki sayıyı toplama."),
    code: cl(
      "a = float(input('Первое число: '))\nb = float(input('Второе число: '))\nprint('Сумма:', a + b)",
      "a = float(input('First number: '))\nb = float(input('Second number: '))\nprint('Sum:', a + b)",
      "a = float(input('Birinci ədəd: '))\nb = float(input('İkinci ədəd: '))\nprint('Cəm:', a + b)",
      "a = float(input('Birinci sayı: '))\nb = float(input('İkinci sayı: '))\nprint('Toplam:', a + b)") },
  { name: cl("Roblox — получение игрока", "Roblox — getting a player", "Roblox — oyunçunu əldə etmək", "Roblox — oyuncuyu alma"),
    category: cl("Игры · Roblox Lua", "Games · Roblox Lua", "Oyunlar · Roblox Lua", "Oyunlar · Roblox Lua"),
    description: cl("Пример серверного скрипта Roblox.", "An example of a Roblox server script.", "Roblox server skriptinə nümunə.", "Bir Roblox sunucu betiği örneği."),
    code: "local Players = game:GetService('Players')\n\nPlayers.PlayerAdded:Connect(function(player)\n    print(player.Name .. ' joined the game!')\nend)" },
  { name: cl("Blox Fruits — промокоды", "Blox Fruits — promo codes", "Blox Fruits — promo kodlar", "Blox Fruits — promosyon kodları"),
    category: cl("Игры · Roblox", "Games · Roblox", "Oyunlar · Roblox", "Oyunlar · Roblox"),
    description: cl("Категория для поиска промокодов Blox Fruits. Актуальные коды требуют проверки в игре или у разработчиков.",
      "A category for finding Blox Fruits promo codes. Current codes need to be checked in the game or with the developers.",
      "Blox Fruits promo kodlarını axtarmaq üçün kateqoriya. Aktual kodlar oyunda və ya tərtibatçılarda yoxlanmalıdır.",
      "Blox Fruits promosyon kodlarını aramak için bir kategori. Güncel kodlar oyunda veya geliştiricilerde kontrol edilmelidir."),
    code: cl(
      "Проверяй официальные источники Blox Fruits. Не вводи пароль Roblox на сторонних сайтах.\n\nСтатус кодов: не проверены в каталоге.",
      "Check the official Blox Fruits sources. Never enter your Roblox password on third-party sites.\n\nCode status: not verified in this catalog.",
      "Rəsmi Blox Fruits mənbələrini yoxla. Roblox parolunu üçüncü tərəf saytlarında daxil etmə.\n\nKodların statusu: bu kataloqda yoxlanılmayıb.",
      "Resmi Blox Fruits kaynaklarını kontrol et. Roblox şifreni üçüncü taraf sitelerine girme.\n\nKod durumu: bu katalogda doğrulanmadı.") },
  { name: cl("Roblox — безопасный пример", "Roblox — a safe example", "Roblox — təhlükəsiz nümunə", "Roblox — güvenli örnek"),
    category: cl("Игры · Roblox", "Games · Roblox", "Oyunlar · Roblox", "Oyunlar · Roblox"),
    description: cl("Пример вывода сообщения игроку через серверный скрипт.", "An example of showing a message to a player from a server script.", "Server skripti ilə oyunçuya mesaj göstərmə nümunəsi.", "Sunucu betiğiyle oyuncuya mesaj gösterme örneği."),
    code: cl(
      "game:GetService('Players').PlayerAdded:Connect(function(player)\n    player:WaitForChild('PlayerGui')\n    print('Добро пожаловать, ' .. player.Name)\nend)",
      "game:GetService('Players').PlayerAdded:Connect(function(player)\n    player:WaitForChild('PlayerGui')\n    print('Welcome, ' .. player.Name)\nend)",
      "game:GetService('Players').PlayerAdded:Connect(function(player)\n    player:WaitForChild('PlayerGui')\n    print('Xoş gəldin, ' .. player.Name)\nend)",
      "game:GetService('Players').PlayerAdded:Connect(function(player)\n    player:WaitForChild('PlayerGui')\n    print('Hoş geldin, ' .. player.Name)\nend)") },
  { name: cl("Сайт — адаптация под телефон", "Website — mobile adaptation", "Sayt — telefona uyğunlaşma", "Web sitesi — telefona uyum"),
    category: cl("Сайты · CSS", "Websites · CSS", "Saytlar · CSS", "Web siteleri · CSS"),
    description: cl("Пример медиазапроса для мобильных экранов.", "A media query example for mobile screens.", "Mobil ekranlar üçün media sorğusu nümunəsi.", "Mobil ekranlar için bir medya sorgusu örneği."),
    code: "@media (max-width: 600px) {\n  .container {\n    padding: 12px;\n    flex-direction: column;\n  }\n}" }
];
const L10 = (v) => (typeof v === "string" ? v : (v[uiLang] !== undefined ? v[uiLang] : v.ru));

function tierName(tier) { return ({ free: "FREE", pro: "PRO", super: "SUPER" })[tier] || "FREE"; }

function updateTierUI() {
  currentPlan.textContent = t("plan_current", tierName(currentTier));
  const profilePlan = document.getElementById("profilePlan");
  if (profilePlan) profilePlan.textContent = t("plan_profile", tierName(currentTier));
  document.querySelectorAll("[data-plan]").forEach(button => {
    button.textContent = button.dataset.plan === currentTier ? t("plan_current", tierName(currentTier)) : t("plan_choose", tierName(button.dataset.plan));
  });
  codeTab.disabled = currentTier !== "super";
  codeTab.title = currentTier === "super" ? "Fudik AI Code" : t("f4_s");
  renderUsage();
}

function renderCode(searchText = "") {
  const q = normalize(searchText);
  const items = codeCatalog.filter(item => normalize(L10(item.name) + " " + L10(item.category) + " " + L10(item.description)).includes(q));
  codeList.replaceChildren();
  items.forEach(item => {
    const card = document.createElement("article"); card.className = "knowledge-card";
    const content = document.createElement("div"); content.className = "knowledge-card-content";
    const category = document.createElement("div"); category.className = "code-category"; category.textContent = L10(item.category);
    const name = document.createElement("div"); name.className = "knowledge-key"; name.textContent = L10(item.name);
    const desc = document.createElement("p"); desc.className = "knowledge-answer"; desc.textContent = L10(item.description);
    const pre = document.createElement("code"); pre.className = "code-snippet"; pre.textContent = L10(item.code);
    const copy = document.createElement("button"); copy.className = "code-copy"; copy.textContent = t("code_copy");
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(L10(item.code)); copy.textContent = t("code_copied"); }
      catch { copy.textContent = t("code_copyfail"); }
    });
    content.append(category, name, desc, pre, copy); card.append(content); codeList.append(card);
  });
  codeCount.textContent = t("code_count", items.length, codeCatalog.length);
  codeEmpty.hidden = items.length !== 0;
}

const TAB_KEY = { chat: "chat", knowledge: "kn", code: "code", plans: "plans", usage: "plans", image: "image" };
const MOB_KEY = { chat: "mob_chat", knowledge: "mob_kn", code: "mob_code", plans: "mob_plans", usage: "mob_chat", image: "mob_chat" };

// Куда ведёт кнопка в шапке на телефоне: чат → база знаний → тарифы → (код) → чат.
function nextTabFrom(tab) {
  if (tab === "chat") return "knowledge";
  if (tab === "knowledge") return "plans";
  if (tab === "plans") return "usage";
  if (tab === "usage") return currentTier === "super" ? "code" : "image";
  if (tab === "image") return "chat";
  return "chat";
}

function setTabTexts() {
  const key = TAB_KEY[currentTab];
  mobileTab.textContent = currentTab === "plans" ? usageText("nav") : t(MOB_KEY[nextTabFrom(currentTab)]);
  if (currentTab === "usage") {
    const labels = { ru: "Использование", en: "Usage", az: "İstifadə", tr: "Kullanım" };
    const badges = { ru: "ЛИМИТЫ", en: "USAGE", az: "İSTİFADƏ", tr: "KULLANIM" };
    topTitle.innerHTML = `${labels[uiLang] || labels.ru} <span>${badges[uiLang] || badges.ru}</span>`;
  } else if (currentTab === "image") {
    topTitle.innerHTML = `Image Studio <span>LOCAL GPU</span>`;
  } else {
    topTitle.innerHTML = `${t("top_" + key)} <span>${t("badge_" + key)}</span>`;
  }
}

function showAppTab(tab) {
  const showChat = tab === "chat", showKnowledge = tab === "knowledge", showCode = tab === "code", showPlans = tab === "plans", showUsage = tab === "usage", showImage = tab === "image";
  if (showCode && currentTier !== "super") { addMessage("assistant", t("code_locked"), true, null, null, uiLang); return; }
  currentTab = tab;
  chatView.hidden = !showChat; knowledgePage.hidden = !showKnowledge; codePage.hidden = !showCode; plansPage.hidden = !showPlans; usagePage.hidden = !showUsage; imagePage.hidden = !showImage;
  composerArea.hidden = !showChat;
  chatTab.classList.toggle("active", showChat); knowledgeTab.classList.toggle("active", showKnowledge);
  codeTab.classList.toggle("active", showCode); plansTab.classList.toggle("active", showPlans); usageTab.classList.toggle("active", showUsage); imageTab.classList.toggle("active", showImage);
  setTabTexts();
  if (showKnowledge) renderKnowledge(knowledgeSearch.value);
  if (showCode) renderCode(codeSearch.value);
  if (showPlans) updateTierUI();
  if (showUsage) renderUsage();
}

chatTab.addEventListener("click", () => showAppTab("chat"));
knowledgeTab.addEventListener("click", () => showAppTab("knowledge"));
codeTab.addEventListener("click", () => showAppTab("code"));
plansTab.addEventListener("click", () => showAppTab("plans"));
usageTab.addEventListener("click", () => showAppTab("usage"));
imageTab.addEventListener("click", () => showAppTab("image"));
mobileTab.addEventListener("click", () => showAppTab(nextTabFrom(currentTab)));
knowledgeSearch.addEventListener("input", () => renderKnowledge(knowledgeSearch.value));

codeSearch.addEventListener("input", () => renderCode(codeSearch.value));

// ---------------------------------------------------------------------
// Fudik AI Code — переключение игрового и веб-конструкторов
// ---------------------------------------------------------------------
const gameBuilderTab = document.getElementById("gameBuilderTab");
const websiteBuilderTab = document.getElementById("websiteBuilderTab");
const gameBuilderPanel = document.getElementById("gameBuilderPanel");
const websiteBuilderPanel = document.getElementById("websiteBuilderPanel");
function switchCodeBuilder(mode) {
  const website = mode === "website";
  gameBuilderPanel.hidden = website;
  websiteBuilderPanel.hidden = !website;
  gameBuilderTab.classList.toggle("active", !website);
  websiteBuilderTab.classList.toggle("active", website);
  gameBuilderTab.setAttribute("aria-selected", String(!website));
  websiteBuilderTab.setAttribute("aria-selected", String(website));
  if (website) renderWebsiteBuilder();
}
 gameBuilderTab.addEventListener("click", () => switchCodeBuilder("game"));
websiteBuilderTab.addEventListener("click", () => switchCodeBuilder("website"));

// Website Builder: HTML elements, properties, live preview and source export.
const websiteWorkspace = document.getElementById("websiteWorkspace");
const websiteProperties = document.getElementById("websiteProperties");
const websitePreview = document.getElementById("websitePreview");
const websiteCode = document.getElementById("websiteCode");
const websiteElementCount = document.getElementById("websiteElementCount");
const websiteStatus = document.getElementById("websiteStatus");
let websiteElements = [];
let websiteSelectedId = null;
let websiteNextId = 0;
let websiteCodeMode = "html";
const WEBSITE_TYPES = {
  link: { title: "Ссылка", content: "Открыть сайт", href: "https://example.com" },
  heading: { title: "Заголовок", content: "Мой новый сайт" },
  text: { title: "Текст", content: "Добро пожаловать на мой сайт! Здесь можно написать что угодно." },
  image: { title: "Изображение", src: "https://placehold.co/600x300", alt: "Изображение" },
  button: { title: "Кнопка", content: "Нажми меня" },
  list: { title: "Список", content: "Первый пункт\nВторой пункт\nТретий пункт" },
  input: { title: "Поле ввода", content: "Введи текст..." },
  divider: { title: "Разделитель" },
  container: { title: "Блок страницы", content: "Содержимое блока" }
};
const webEscape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
function addWebsiteElement(type) {
  const preset = WEBSITE_TYPES[type];
  if (!preset) return;
  const element = { id: ++websiteNextId, type, ...structuredClone(preset), color: "#263248", background: type === "button" ? "#725cff" : "transparent", fontSize: type === "heading" ? "28" : "16", width: "100%" };
  websiteElements.push(element);
  websiteSelectedId = element.id;
  renderWebsiteBuilder();
  websiteStatus.textContent = "Элемент добавлен. Настрой его свойства справа.";
}
function websiteMarkup(element, index) {
  const cls = `web-item web-item-${index}`;
  const style = `color:${element.color || "#263248"};background:${element.background || "transparent"};font-size:${Math.max(8, Math.min(72, Number(element.fontSize) || 16))}px;width:${/^\d{1,3}%$/.test(element.width || "") ? element.width : "100%"};`;
  const content = webEscape(element.content || "");
  if (element.type === "heading") return `<h2 class="${cls}" style="${style}">${content}</h2>`;
  if (element.type === "text") return `<p class="${cls}" style="${style}">${content.replace(/\n/g,"<br>")}</p>`;
  if (element.type === "link") return `<a class="${cls}" style="${style}" href="${webEscape(element.href || "#")}" target="_blank" rel="noopener noreferrer">${content}</a>`;
  if (element.type === "image") return `<img class="${cls}" style="${style}max-width:100%;height:auto;" src="${webEscape(element.src || "")}" alt="${webEscape(element.alt || "")}">`;
  if (element.type === "button") return `<button class="${cls} web-button" style="${style}" type="button" data-web-action="button">${content}</button>`;
  if (element.type === "list") return `<ul class="${cls}" style="${style}">${String(element.content || "").split("\n").map(item => `<li>${webEscape(item)}</li>`).join("")}</ul>`;
  if (element.type === "input") return `<input class="${cls}" style="${style}" type="text" placeholder="${content}" aria-label="Поле ввода">`;
  if (element.type === "divider") return `<hr class="${cls}" style="border:0;border-top:1px solid ${element.color || "#cbd5e1"};width:100%;">`;
  return `<div class="${cls} web-container" style="${style}padding:18px;border-radius:10px;border:1px solid #dbe2ee;">${content.replace(/\n/g,"<br>")}</div>`;
}
function websiteSources() {
  const body = websiteElements.map(websiteMarkup).join("\n  ");
  const html = `<!doctype html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Мой сайт — Fudik AI</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <main class="page">\n  ${body}\n  </main>\n  <script src="script.js"></script>\n</body>\n</html>`;
  const css = `*{box-sizing:border-box}body{margin:0;padding:32px;font-family:Arial,sans-serif;background:#f5f7fb;color:#263248}.page{max-width:1000px;margin:0 auto;display:flex;flex-direction:column;align-items:flex-start;gap:18px}.web-item{margin:0;max-width:100%;overflow-wrap:anywhere}.web-button{border:0;border-radius:8px;padding:11px 20px;color:#fff;cursor:pointer}.web-container{align-self:stretch}.web-item a{color:inherit}@media(max-width:600px){body{padding:16px}}`;
  const js = `document.querySelectorAll('[data-web-action="button"]').forEach(button=>{button.addEventListener('click',()=>{alert(button.textContent || 'Кнопка нажата!')})});`;
  return { html, css, js };
}
function renderWebsiteBuilder() {
  websiteWorkspace.replaceChildren();
  if (!websiteElements.length) {
    const empty = document.createElement("div"); empty.className = "website-empty";
    empty.innerHTML = "<span>🧱</span><b>Страница пока пустая</b><small>Добавь элементы из каталога слева.</small>";
    websiteWorkspace.append(empty);
  }
  websiteElements.forEach((element, index) => {
    const node = document.createElement("div"); node.className = "website-node" + (element.id === websiteSelectedId ? " selected" : "");
    const main = document.createElement("div"); main.className = "website-node-main";
    const name = document.createElement("b"); name.textContent = `${index + 1}. ${WEBSITE_TYPES[element.type].title}`;
    const detail = document.createElement("small"); detail.textContent = element.content || element.href || element.src || WEBSITE_TYPES[element.type].title;
    main.append(name, detail); node.append(main);
    const actions = document.createElement("div"); actions.className = "website-node-actions";
    [["↑","Вверх",-1],["↓","Вниз",1],["×","Удалить",0]].forEach(([label,title,delta]) => {
      const btn = document.createElement("button"); btn.type = "button"; btn.textContent = label; btn.title = title;
      btn.addEventListener("click", event => { event.stopPropagation(); if (delta === 0) { websiteElements = websiteElements.filter(item => item.id !== element.id); if (websiteSelectedId === element.id) websiteSelectedId = websiteElements[0]?.id ?? null; } else { const next = index + delta; if (next >= 0 && next < websiteElements.length) [websiteElements[index], websiteElements[next]] = [websiteElements[next], websiteElements[index]]; } renderWebsiteBuilder(); });
      actions.append(btn);
    });
    node.append(actions); node.addEventListener("click", () => { websiteSelectedId = element.id; renderWebsiteBuilder(); });
    websiteWorkspace.append(node);
  });
  websiteElementCount.textContent = `${websiteElements.length} элементов`;
  renderWebsiteProperties();
  updateWebsitePreview();
  updateWebsiteCode();
}
function renderWebsiteProperties() {
  websiteProperties.replaceChildren();
  const element = websiteElements.find(item => item.id === websiteSelectedId);
  if (!element) { const p = document.createElement("p"); p.textContent = "Выбери элемент на странице, чтобы изменить его свойства."; websiteProperties.append(p); return; }
  const fields = [{key:"content",label:"Текст / содержимое",type:"textarea",show:["heading","text","link","button","list","container"].includes(element.type)}, {key:"href",label:"Адрес ссылки",show:element.type === "link"}, {key:"src",label:"URL изображения",show:element.type === "image"}, {key:"alt",label:"Описание изображения",show:element.type === "image"}, {key:"color",label:"Цвет текста / линии",type:"color",show:element.type !== "image" && element.type !== "input"}, {key:"background",label:"Цвет фона (transparent или #hex)",type:"text",show:["heading","text","link","button","container"].includes(element.type)}, {key:"fontSize",label:"Размер текста (px)",type:"number",show:!["divider","image","input"].includes(element.type)}, {key:"width",label:"Ширина (например 100% или 80%)",show:!["divider"].includes(element.type)}];
  fields.filter(field => field.show).forEach(field => {
    const wrap = document.createElement("div"); wrap.className = "website-field";
    const label = document.createElement("label"); label.textContent = field.label;
    const input = field.type === "textarea" ? document.createElement("textarea") : document.createElement("input");
    input.type = field.type === "color" ? "color" : field.type === "number" ? "number" : "text";
    input.value = element[field.key] ?? ""; input.addEventListener("input", () => { element[field.key] = input.value; updateWebsitePreview(); updateWebsiteCode(); const node = [...websiteWorkspace.children].find((_, i) => websiteElements[i]?.id === element.id); if (node) node.querySelector("small").textContent = element.content || element.href || element.src || WEBSITE_TYPES[element.type].title; });
    wrap.append(label,input); websiteProperties.append(wrap);
  });
}
function updateWebsitePreview() {
  const {html,css,js} = websiteSources();
  websitePreview.srcdoc = html.replace('<link rel="stylesheet" href="style.css">', `<style>${css}</style>`).replace('<script src="script.js"></script>', `<script>${js.replace(/<\/script/gi,"<\\/script")}<\/script>`);
}
function updateWebsiteCode() { const sources = websiteSources(); websiteCode.value = sources[websiteCodeMode]; }
document.querySelectorAll(".website-element").forEach(button => button.addEventListener("click", () => addWebsiteElement(button.dataset.webElement)));
document.querySelectorAll("[data-web-code]").forEach(button => button.addEventListener("click", () => { websiteCodeMode = button.dataset.webCode; document.querySelectorAll("[data-web-code]").forEach(item => item.classList.toggle("active", item === button)); updateWebsiteCode(); }));
document.getElementById("websiteRefresh").addEventListener("click", () => { updateWebsitePreview(); websiteStatus.textContent = "Предпросмотр сайта обновлён."; });
document.getElementById("websiteClear").addEventListener("click", () => { websiteElements = []; websiteSelectedId = null; renderWebsiteBuilder(); websiteStatus.textContent = "Страница очищена."; });
document.getElementById("websiteCopy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(websiteCode.value); websiteStatus.textContent = `${websiteCodeMode.toUpperCase()} скопирован.`; } catch { websiteStatus.textContent = "Не удалось скопировать. Выдели код вручную."; } });
document.getElementById("websiteDownload").addEventListener("click", () => { const ext = websiteCodeMode === "js" ? "js" : websiteCodeMode; const blob = new Blob([websiteCode.value], {type:"text/plain;charset=utf-8"}); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = `fudik-site.${ext}`; link.click(); URL.revokeObjectURL(url); websiteStatus.textContent = `Файл fudik-site.${ext} подготовлен.`; });
renderWebsiteBuilder();

// ---------------------------------------------------------------------
// Fudik AI Code — визуальное программирование блоками и предпросмотр
// ---------------------------------------------------------------------
const builderWorkspace = document.getElementById("builderWorkspace");
const builderCode = document.getElementById("builderCode");
const builderBlockCount = document.getElementById("builderBlockCount");
const builderStatus = document.getElementById("builderStatus");
const builderPreview = document.getElementById("builderPreview");
let visualProgram = [];
let visualBlockId = 0;

const BLOCK_INFO = {
  start: { title: "При запуске", kind: "event", defaults: {} },
  move: { title: "Двигаться на", kind: "motion", defaults: { steps: 60 } },
  turn: { title: "Повернуть на", kind: "motion", defaults: { degrees: 90 } },
  say: { title: "Сказать", kind: "looks", defaults: { message: "Привет, мир!" } },
  repeat: { title: "Повторить", kind: "control", defaults: { times: 3 } },
  score: { title: "Изменить счёт на", kind: "data", defaults: { amount: 1 } },
  wait: { title: "Ждать секунд", kind: "control", defaults: { seconds: 1 } }
};

function addVisualBlock(type) {
  const info = BLOCK_INFO[type];
  if (!info) return;
  visualProgram.push({ id: ++visualBlockId, type, ...structuredClone(info.defaults) });
  renderVisualProgram();
  builderStatus.textContent = "Блок добавлен. Можно изменить его параметры.";
}

function makeBlockInput(block, field, value, wide = false) {
  const inputEl = document.createElement("input");
  inputEl.type = field === "message" ? "text" : "number";
  inputEl.value = value;
  inputEl.dataset.field = field;
  inputEl.setAttribute("aria-label", field);
  if (wide) inputEl.classList.add("wide");
  if (field !== "message") {
    inputEl.step = field === "seconds" ? "0.1" : "1";
    inputEl.min = field === "seconds" ? "0" : "-360";
    inputEl.max = field === "seconds" ? "10" : "1000";
  }
  inputEl.addEventListener("input", () => {
    block[field] = field === "message" ? inputEl.value : Number(inputEl.value || 0);
    updateGeneratedCode();
  });
  return inputEl;
}

function renderVisualProgram() {
  builderWorkspace.replaceChildren();
  if (!visualProgram.length) {
    const empty = document.createElement("div");
    empty.className = "builder-empty";
    empty.innerHTML = "<span>🧩</span><b>Здесь пока пусто</b><small>Добавь блоки слева, чтобы собрать программу.</small>";
    builderWorkspace.append(empty);
  }
  visualProgram.forEach((block, index) => {
    const info = BLOCK_INFO[block.type];
    const row = document.createElement("div");
    row.className = `program-block ${info.kind}`;
    const title = document.createElement("strong");
    title.textContent = info.title;
    row.append(title);
    if (block.type === "move") row.append(makeBlockInput(block, "steps", block.steps));
    if (block.type === "turn") row.append(makeBlockInput(block, "degrees", block.degrees));
    if (block.type === "say") row.append(makeBlockInput(block, "message", block.message, true));
    if (block.type === "repeat") row.append(makeBlockInput(block, "times", block.times));
    if (block.type === "score") row.append(makeBlockInput(block, "amount", block.amount));
    if (block.type === "wait") row.append(makeBlockInput(block, "seconds", block.seconds));
    const up = document.createElement("button");
    up.type = "button"; up.className = "block-move"; up.textContent = "↑"; up.title = "Переместить выше"; up.disabled = index === 0;
    up.addEventListener("click", () => { [visualProgram[index - 1], visualProgram[index]] = [visualProgram[index], visualProgram[index - 1]]; renderVisualProgram(); });
    const down = document.createElement("button");
    down.type = "button"; down.className = "block-move"; down.textContent = "↓"; down.title = "Переместить ниже"; down.disabled = index === visualProgram.length - 1;
    down.addEventListener("click", () => { [visualProgram[index + 1], visualProgram[index]] = [visualProgram[index], visualProgram[index + 1]]; renderVisualProgram(); });
    const remove = document.createElement("button");
    remove.type = "button"; remove.className = "block-remove"; remove.textContent = "✕"; remove.title = "Удалить блок";
    remove.addEventListener("click", () => { visualProgram = visualProgram.filter(item => item.id !== block.id); renderVisualProgram(); });
    row.append(up, down, remove);
    builderWorkspace.append(row);
  });
  builderBlockCount.textContent = `${visualProgram.length} блоков`;
  updateGeneratedCode();
}

function expandedVisualSteps(blocks) {
  const result = [];
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type === "repeat") {
      const count = Math.max(0, Math.min(10, Number(block.times) || 0));
      const nested = blocks.slice(i + 1, i + 3).filter(item => item.type !== "start" && item.type !== "repeat");
      for (let n = 0; n < count; n++) result.push(...nested);
      i += 2;
    } else if (block.type !== "start") result.push(block);
  }
  return result;
}

function generatedVisualCode() {
  const lines = [
    "// Создано в Fudik AI Code — визуальный конструктор",
    "// Запусти этот файл в браузере: он сам создаст игровое поле.",
    "const canvas = document.createElement('canvas');",
    "canvas.width = 500; canvas.height = 300;",
    "canvas.style.cssText = 'display:block;background:#101d32;border:1px solid #293650;border-radius:10px;max-width:100%';",
    "document.body.append(canvas);",
    "const ctx = canvas.getContext('2d');",
    "const output = document.createElement('p'); document.body.append(output);",
    "let x = 250, y = 150, angle = -Math.PI / 2, score = 0;",
    "const pause = ms => new Promise(resolve => setTimeout(resolve, ms));",
    "function draw() { ctx.clearRect(0,0,500,300); ctx.strokeStyle='#243653'; for(let gx=0;gx<=500;gx+=25){ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,300);ctx.stroke();} for(let gy=0;gy<=300;gy+=25){ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(500,gy);ctx.stroke();} ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.fillStyle='#54c8e8';ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(-11,-10);ctx.lineTo(-7,0);ctx.lineTo(-11,10);ctx.fill();ctx.restore();output.textContent='Счёт: '+score; }",
    "async function move(distance) { const frames=Math.max(1,Math.ceil(Math.abs(distance)/4)); for(let i=0;i<frames;i++){x=Math.max(15,Math.min(485,x+Math.cos(angle)*distance/frames));y=Math.max(15,Math.min(285,y+Math.sin(angle)*distance/frames));draw();await pause(22);} }",
    "async function turn(degrees) { angle += degrees*Math.PI/180; draw(); await pause(180); }",
    "function say(message) { output.textContent = String(message) + ' | Счёт: ' + score; }",
    "function changeScore(amount) { score += amount; draw(); }",
    "const wait = seconds => pause(Math.max(0,Math.min(10,seconds))*1000);",
    "draw();",
    "async function runProgram() {"
  ];
  for (let i = 0; i < visualProgram.length; i++) {
    const block = visualProgram[i];
    if (block.type === "start") lines.push("  // При запуске программы");
    if (block.type === "move") lines.push(`  await move(${Number(block.steps) || 0});`);
    if (block.type === "turn") lines.push(`  await turn(${Number(block.degrees) || 0});`);
    if (block.type === "say") lines.push(`  say(${JSON.stringify(String(block.message || ""))});`);
    if (block.type === "score") lines.push(`  changeScore(${Number(block.amount) || 0});`);
    if (block.type === "wait") lines.push(`  await wait(${Math.max(0, Math.min(10, Number(block.seconds) || 0))});`);
    if (block.type === "repeat") {
      const count = Math.max(0, Math.min(10, Number(block.times) || 0));
      lines.push(`  for (let i = 0; i < ${count}; i++) {`);
      for (const nested of visualProgram.slice(i + 1, i + 3)) {
        if (nested.type === "move") lines.push(`    await move(${Number(nested.steps) || 0});`);
        if (nested.type === "turn") lines.push(`    await turn(${Number(nested.degrees) || 0});`);
        if (nested.type === "say") lines.push(`    say(${JSON.stringify(String(nested.message || ""))});`);
        if (nested.type === "score") lines.push(`    changeScore(${Number(nested.amount) || 0});`);
        if (nested.type === "wait") lines.push(`    await wait(${Math.max(0, Math.min(10, Number(nested.seconds) || 0))});`);
      }
      lines.push("  }");
      i += 2;
    }
  }
  lines.push("}", "runProgram();");
  return lines.join("\n");
}

function updateGeneratedCode() {
  builderCode.value = generatedVisualCode();
}

function runVisualProgram() {
  if (!visualProgram.length) {
    builderStatus.textContent = "Сначала добавь хотя бы один блок.";
    return;
  }
  const steps = expandedVisualSteps(visualProgram).map(block => ({
    type: block.type,
    steps: Number(block.steps) || 0,
    degrees: Number(block.degrees) || 0,
    message: String(block.message || "").slice(0, 100),
    amount: Number(block.amount) || 0,
    seconds: Math.max(0, Math.min(10, Number(block.seconds) || 0))
  }));
  const payload = JSON.stringify(steps).replace(/</g, "\\u003c");
  builderPreview.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;background:#0b1322;color:#e9efff;font:12px Arial,sans-serif;padding:10px}canvas{width:100%;height:auto;display:block;border:1px solid #293650;border-radius:9px;background:#101d32}.stats{display:flex;justify-content:space-between;margin:8px 2px;color:#aab8d3;font-size:11px}.bubble{min-height:28px;margin-top:7px;padding:7px 9px;background:#1b2b45;border-radius:7px;color:#fff;overflow-wrap:anywhere}</style></head><body><canvas id="stage" width="500" height="300"></canvas><div class="stats"><span id="score">Счёт: 0</span><span id="state">Выполняется…</span></div><div class="bubble" id="bubble">Программа запущена</div><script>
const steps=${payload};const c=document.getElementById('stage'),ctx=c.getContext('2d'),scoreEl=document.getElementById('score'),stateEl=document.getElementById('state'),bubble=document.getElementById('bubble');let x=250,y=150,angle=-Math.PI/2,score=0;
function draw(){ctx.clearRect(0,0,500,300);ctx.strokeStyle='#243653';ctx.lineWidth=1;for(let gx=0;gx<=500;gx+=25){ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,300);ctx.stroke()}for(let gy=0;gy<=300;gy+=25){ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(500,gy);ctx.stroke()}ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.fillStyle='#54c8e8';ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(-11,-10);ctx.lineTo(-7,0);ctx.lineTo(-11,10);ctx.closePath();ctx.fill();ctx.restore();ctx.fillStyle='#d9e7ff';ctx.font='11px Arial';ctx.fillText('Fudik Bot',x-23,y+25);scoreEl.textContent='Счёт: '+score}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));async function run(){draw();for(const s of steps){if(s.type==='move'){let distance=s.steps;let frames=Math.max(1,Math.ceil(Math.abs(distance)/4));for(let i=0;i<frames;i++){x+=Math.cos(angle)*distance/frames;y+=Math.sin(angle)*distance/frames;x=Math.max(15,Math.min(485,x));y=Math.max(15,Math.min(285,y));draw();await sleep(22)}}else if(s.type==='turn'){angle+=s.degrees*Math.PI/180;draw();await sleep(180)}else if(s.type==='say'){bubble.textContent=s.message;await sleep(550)}else if(s.type==='score'){score+=s.amount;draw();await sleep(180)}else if(s.type==='wait'){await sleep(s.seconds*1000)}}stateEl.textContent='Готово ✓'}run();
<\/script></body></html>`;
  builderStatus.textContent = "Программа запущена в окне предпросмотра.";
}

document.querySelectorAll(".palette-block").forEach(button => button.addEventListener("click", () => addVisualBlock(button.dataset.block)));
document.getElementById("builderClear").addEventListener("click", () => { visualProgram = []; renderVisualProgram(); builderPreview.srcdoc = ""; builderStatus.textContent = "Рабочая область очищена."; });
document.getElementById("builderRun").addEventListener("click", runVisualProgram);
document.getElementById("builderCopy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(builderCode.value); builderStatus.textContent = "Код скопирован."; }
  catch { builderStatus.textContent = "Не удалось скопировать. Выдели код вручную."; }
});
document.getElementById("builderDownload").addEventListener("click", () => {
  const blob = new Blob([builderCode.value], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob); const link = document.createElement("a");
  link.href = url; link.download = "fudik-ai-project.js"; link.click(); URL.revokeObjectURL(url);
  builderStatus.textContent = "Файл JavaScript подготовлен к скачиванию.";
});
renderVisualProgram();

// ===== Оплата без API: ссылка на оплату + код активации =====
// 1) Вставь ссылку на свой Telegram или Instagram, куда людям писать для оплаты, например "https://t.me/твой_ник". Пока пусто — кнопка скрыта.
const PAYMENT_LINKS = { pro: "https://t.me/Fudik_Ai", super: "https://t.me/Fudik_Ai" };
// 2) Здесь хранятся только хеши кодов (SHA-256), сами коды в файле не видны.
const ACTIVATION_HASHES = {
  pro: [
    "ec25d17ea7987de1559a426cda91cebf62b3a2fbaaf2ad829f0a8227b415ad48",
    "506e1b54d285de8c97888393da8a82a83c4fb06effc8b6c654e3f4fe1ee6dc33",
    "e5a9ae31dee32e1f24406d28fe0c341e6ebe7f2a6fc9d1dc30eadcc61ffab72c",
    "6566e7958fc79692f7e3e0753d1d3052d10f731e11d5d65dab57acbf9a0e71fb",
    "458cbbc1ef174a0bde897bdc5b0cc68152371374b7ddeb56c9298f9322870b4e",
    "0f7f20353bb74e9cb7f575b1d7c2cd7dcaac754b9e37f2c558a18caa99213c76",
    "a8624dd249d0748aaa034ff7a98664a8fd389ce7adc9efe068d1c4dd669cc464",
    "6938c830f1bcd0bb31afb6286c0fcf4622386e6f0ec847b09fd87bbe32e2c66f",
    "dff1ec2c2ec24b6028df1babe81673e799ba68e3c0ac51cda4960a456a053187",
    "28f73e128b1ceca752d215efcdd8850b3a8ebabbc61ec5035fefb46631c0170d"
  ],
  super: [
    "bd382335ccbfa2a0a69846de88f230d21b011016a299cf1f1b9de05324d1b66f",
    "0e0b7f5cbad26946d670719f82fa1b481ed85c24713c19b88d92a0d969e914a8",
    "fe3f22a5e0651b0eea9d64afd576440183bf5d72656cf68149e42a952a5fd7b2",
    "ec39bfdaa28379c868e616b52a38024d20602c7f4e2ebc78df695d0abbab6521",
    "a567bfa68b67aa2ea3741491b349345a554e3c2444b21a26880f2868592935c3",
    "3075293c7d2e0a9566b541d6b5adddbcc251d95028a3fe63c8de719642be3df8",
    "7cb196a61ebf97de2b5d69902187af24727179313905fd7861a654722c236e4a",
    "12bcaf4382d9b6220ff005840bbe38c1f9a2b2ff3bab4182ff7a84593765fa6c",
    "55a79be802534692f7a4b4254e8ed578c1297ebf45c8bcc3eb3812ba6159c7d6",
    "cfcb5c1298c932d20d077c695407e4059d90113468cbc24797d3d15de0659449"
  ]
};

const purchaseModal = document.getElementById("purchaseModal");
const purchaseText = document.getElementById("purchaseText");
const purchaseNote = document.getElementById("purchaseNote");
const confirmPurchase = document.getElementById("confirmPurchase");
const cancelPurchase = document.getElementById("cancelPurchase");
const payLink = document.getElementById("payLink");
const activationCode = document.getElementById("activationCode");
const codeError = document.getElementById("codeError");
let pendingTier = null;

function normalizeCode(code) {
  const clean = code.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const m = clean.match(/^FUDIK(PRO|SUP)([A-Z0-9]{4})([A-Z0-9]{4})$/);
  return m ? `FUDIK-${m[1]}-${m[2]}-${m[3]}` : clean;
}
async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}
async function isValidCode(tier, code) {
  const hashes = ACTIVATION_HASHES[tier];
  if (!hashes || !code) return false;
  return hashes.includes(await sha256Hex(normalizeCode(code)));
}
function showCodeError(text) { codeError.textContent = text; codeError.hidden = false; }

function closePurchaseModal() {
  purchaseModal.hidden = true;
  pendingTier = null;
}
document.querySelectorAll("[data-plan]").forEach(button => button.addEventListener("click", () => {
  const selectedTier = button.dataset.plan;
  if (selectedTier === currentTier) return;
  pendingTier = selectedTier;
  const paid = selectedTier !== "free";
  const price = selectedTier === "pro" ? "$5.99" : "$13.99";
  const hasLink = Boolean(PAYMENT_LINKS[selectedTier]);
  purchaseText.textContent = paid ? t("m_text_paid", tierName(selectedTier), price, hasLink) : t("m_text_free");
  payLink.hidden = !paid || !hasLink;
  payLink.href = hasLink ? PAYMENT_LINKS[selectedTier] : "#";
  activationCode.hidden = !paid;
  activationCode.value = "";
  codeError.hidden = true;
  purchaseNote.hidden = !paid;
  confirmPurchase.textContent = paid ? t("m_activate") : t("m_confirm");
  purchaseModal.hidden = false;
  if (paid) activationCode.focus();
}));
cancelPurchase.addEventListener("click", closePurchaseModal);
document.querySelector("[data-close-purchase]").addEventListener("click", closePurchaseModal);
activationCode.addEventListener("keydown", event => { if (event.key === "Enter") confirmPurchase.click(); });

confirmPurchase.addEventListener("click", async () => {
  if (!pendingTier) return;
  const tier = pendingTier;
  if (tier !== "free") {
    if (!window.crypto || !crypto.subtle) { showCodeError(t("e_https")); return; }
    if (!activationCode.value.trim()) { showCodeError(t("e_empty")); return; }
    let ok = false, otherTier = null;
    try {
      ok = await isValidCode(tier, activationCode.value);
      if (!ok) {
        const other = tier === "pro" ? "super" : "pro";
        if (await isValidCode(other, activationCode.value)) otherTier = other;
      }
    } catch (e) { showCodeError(t("e_fail")); return; }
    if (!ok) {
      showCodeError(otherTier ? t("e_other", tierName(otherTier)) : t("e_wrong", tierName(tier)));
      return;
    }
    localStorage.setItem("fudikAICode", normalizeCode(activationCode.value));
  } else {
    localStorage.removeItem("fudikAICode");
  }
  currentTier = tier;
  localStorage.setItem("fudikAITier", currentTier);
  closePurchaseModal();
  updateTierUI();
  renderKnowledge(knowledgeSearch.value);
  addMessage("assistant", tier === "super" ? t("ok_super") : tier === "pro" ? t("ok_pro") : t("ok_free"), true, null, null, uiLang);
});

// При загрузке проверяем сохранённый код: просто правка localStorage тариф не включит.
(async () => {
  if (currentTier === "free") return;
  let ok = false;
  try { ok = await isValidCode(currentTier, localStorage.getItem("fudikAICode") || ""); } catch {}
  if (!ok) {
    currentTier = "free";
    localStorage.setItem("fudikAITier", "free");
    localStorage.removeItem("fudikAICode");
    updateTierUI();
    renderKnowledge(knowledgeSearch.value);
    setTabTexts();
  }
})();

// ---------------------------------------------------------------------
//  Переключение языка интерфейса
// ---------------------------------------------------------------------
function applyLang() {
  document.documentElement.lang = uiLang;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-qkey]").forEach(el => { el.dataset.question = t(el.dataset.qkey); });
  if (langSelect) langSelect.value = uiLang;
  updateTierUI();
  setTabTexts();
  renderKnowledge(knowledgeSearch.value);
  renderCode(codeSearch.value);
}

if (langSelect) {
  langSelect.addEventListener("change", () => {
    uiLang = LANGS.includes(langSelect.value) ? langSelect.value : "ru";
    localStorage.setItem("fudikAILang", uiLang);
    renderUsage();
    applyLang();
  });
}

applyLang();

// Обновляем индикаторы при открытии и при переходе на вкладку.
renderUsage();
setInterval(() => { if (currentTab === "usage") renderUsage(); }, 60000);
