"use strict";

const { onRequest } = require("firebase-functions/v2/https");
const { GoogleAuth } = require("google-auth-library");

const googleAuth = new GoogleAuth({ scopes: ["https://www.googleapis.com/auth/cloud-platform"] });

const LANGS = new Set(["ru", "en", "az", "tr"]);
const CUT = {
  ru: { pre: /^(что такое|кто такой|кто такая|что значит|расскажи про|расскажи о)\s+/i },
  en: { pre: /^(what is|what are|what's|who is|who was|who are|tell me about|explain)\s+(an?\s+|the\s+)?/i },
  az: { suf: /\s+(nədir|nedir|kimdir|nə deməkdir|haqqında danış|haqqında məlumat ver)$/i },
  tr: { suf: /\s+(nedir|kimdir|ne demek|hakkında bilgi ver|hakkında bilgi|hakkında anlat)$/i }
};

function cleanText(value, limit = 260) {
  return String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, limit);
}

function isTechnicalQuestion(query) {
  return /\b(code|coding|programming|software|website|browser|computer|windows|roblox|javascript|typescript|html|css|python|server|database|app|application|script|error|bug|api|linux|android|ios|firebase|react|node|git|chrome|gpu)\b/i.test(query)
    || /(код|программ|сайт|браузер|компьютер|виндовс|роблокс|сервер|баз\w* данн|приложен|ошибк|настройк|кодировка|kod|proqram|vebsayt|kompüter|tətbiq|xəta|kodlama|programlama|yazılım|web sitesi|bilgisayar|uygulama|hata)/i.test(query);
}

function isHowWhyQuestion(query) {
  const q = query.trim();
  return /^(how|why|what should|what to do|can anyone|how can|how do)\b/i.test(q)
    || /^(как|почему|зачем|что делать|как сделать|как можно|можно ли|necə|niyə|nə üçün|nə etməli|nasıl|neden|niçin|ne yapmalı)(?=\s|$|[,:?!])/i.test(q);
}

async function fetchJson(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(4500), headers: { Accept: "application/json" } });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

async function translateTexts(texts, target, source) {
  if (!texts.length) return [];
  const authClient = await googleAuth.getClient();
  const body = { q: texts, target, format: "text" };
  if (source) body.source = source;
  const response = await authClient.request({
    url: "https://translation.googleapis.com/language/translate/v2",
    method: "POST",
    data: body,
    timeout: 6000
  });
  const translations = response.data?.data?.translations;
  if (!Array.isArray(translations) || translations.length !== texts.length) {
    throw new Error("translation_response_invalid");
  }
  return translations;
}

async function translateSearchResponse(sourceLang, rawResults, usedBroaderQuery, howWhy) {
  const results = rawResults;
  const seen = new Set();
  const unique = results.filter(item => {
    if (!item?.url || seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
  const wikipedia = unique.filter(item => item.title.startsWith("Wikipedia"));
  const discussions = unique.filter(item => !item.title.startsWith("Wikipedia"));
  const ordered = howWhy ? [...discussions, ...wikipedia] : [...wikipedia, ...discussions];
  const selected = ordered.slice(0, usedBroaderQuery ? 1 : 6);

  const sourceHeading = discussions.length
    ? "I found these pages and discussions:"
    : "I found this page, but no discussion result was available:";
  const englishTexts = selected.length
    ? [sourceHeading, ...selected.flatMap(item => [item.title, item.excerpt])]
    : ["I couldn't find a suitable result in the connected sources."];
  const translatedTexts = sourceLang.toLowerCase().split("-")[0] === "en"
    ? englishTexts
    : (await translateTexts(englishTexts, sourceLang, "en")).map(item => cleanText(item.translatedText));

  const heading = translatedTexts[0];
  const translatedResults = selected.map((item, index) => ({
    title: sourceLang.toLowerCase().split("-")[0] === "en" ? item.title : translatedTexts[1 + index * 2],
    excerpt: sourceLang.toLowerCase().split("-")[0] === "en" ? item.excerpt : translatedTexts[2 + index * 2],
    url: item.url
  }));
  const text = selected.length
    ? `${heading}\n\n` + translatedResults.map((item, index) =>
      `${index + 1}. ${item.title}\n${item.excerpt}`
    ).join("\n\n")
    : heading;

  return {
    translationReady: true,
    language: sourceLang,
    text,
    sources: translatedResults.map(({ title, url }) => ({ title, url }))
  };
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
  const url = new URL(`https://${lang}.wikipedia.org/w/api.php`);
  Object.entries({
    action: "query",
    format: "json",
    origin: "*",
    generator: "search",
    gsrnamespace: "0",
    gsrsearch: cleanWikiQuery(query, lang),
    gsrlimit: "1",
    prop: "extracts",
    exintro: "1",
    explaintext: "1",
    exsentences: "3",
    redirects: "1"
  }).forEach(([key, value]) => url.searchParams.set(key, value));
  const data = await fetchJson(url.toString());
  const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
  return pages.map(page => {
    const title = cleanText(page.title, 120);
    return {
      title: `Wikipedia — ${title}`,
      url: `https://${lang}.wikipedia.org/?curid=${page.pageid}`,
      excerpt: cleanText(page.extract) || title
    };
  }).filter(page => page.url.includes("curid=") && page.title !== "Wikipedia — ");
}

async function searchLemmy(query) {
  const url = "https://lemmy.world/api/v4/search?search_term=" + encodeURIComponent(query)
    + "&type_=posts&listing_type=all&limit=3";
  const data = await fetchJson(url);
  return (Array.isArray(data?.posts) ? data.posts : []).slice(0, 3).map(item => {
    const post = item.post || item;
    if (!post.name || !post.id) return null;
    const community = item.community?.name ? ` · c/${item.community.name}` : "";
    const scoreValue = item.counts?.score ?? post.score;
    const score = Number.isFinite(scoreValue) && scoreValue ? ` · ${scoreValue} votes` : "";
    return {
      title: `Lemmy${community} — ${cleanText(post.name, 120)}${score}`,
      url: `https://lemmy.world/post/${post.id}`,
      excerpt: cleanText(post.body || post.name)
    };
  }).filter(Boolean);
}

async function searchHackerNews(query) {
  const url = "https://hn.algolia.com/api/v1/search?tags=comment&hitsPerPage=3&query=" + encodeURIComponent(query);
  const data = await fetchJson(url);
  return (data?.hits || []).slice(0, 3).map(hit => {
    const title = hit.story_title || hit.title;
    const id = hit.story_id || hit.objectID;
    if (!title || !id) return null;
    return {
      title: `Hacker News — ${cleanText(title, 120)}`,
      url: `https://news.ycombinator.com/item?id=${encodeURIComponent(id)}`,
      excerpt: cleanText(hit.comment_text || hit.story_text || title)
    };
  }).filter(Boolean);
}

async function searchStackExchange(query, lang) {
  const site = lang === "ru" ? "ru.stackoverflow" : "stackoverflow";
  const url = "https://api.stackexchange.com/2.3/search/excerpts?order=desc&sort=relevance&pagesize=3&site="
    + encodeURIComponent(site) + "&q=" + encodeURIComponent(query);
  const data = await fetchJson(url);
  return (data?.items || []).slice(0, 3).map(item => {
    if (!item.link || !item.title) return null;
    const score = Number.isFinite(item.score) ? ` · ${item.score} votes` : "";
    return {
      title: `Stack Exchange — ${cleanText(item.title, 120)}${score}`,
      url: item.link,
      excerpt: cleanText(item.excerpt || item.title)
    };
  }).filter(Boolean);
}

async function searchSources(query, lang, technical, howWhy) {
  const jobs = [searchWikipedia(query, lang), searchLemmy(query)];
  if (technical) jobs.push(searchStackExchange(query, lang));
  if (technical || howWhy) jobs.push(searchHackerNews(query));
  const settled = await Promise.allSettled(jobs);
  return settled.flatMap(result => result.status === "fulfilled" ? result.value : []);
}

exports.search = onRequest({
  region: "europe-west1",
  timeoutSeconds: 25,
  maxInstances: 3
}, async (req, res) => {
  if (req.method !== "GET") {
    res.set("Allow", "GET").status(405).json({ error: "method_not_allowed" });
    return;
  }

  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const uiLang = LANGS.has(req.query.lang) ? req.query.lang : "en";
  if (query.length < 2 || query.length > 300) {
    res.status(400).json({ error: "query_length_invalid" });
    return;
  }

  try {
    const queryTranslation = (await translateTexts([query], "en"))[0];
    const detectedLangValue = String(queryTranslation.detectedSourceLanguage || uiLang);
    const detectedLang = detectedLangValue === "und" ? uiLang : detectedLangValue;
    const sourceLang = detectedLang.toLowerCase().split("-")[0] === "en" ? "en" : detectedLang;
    const englishQuery = sourceLang === "en" ? query : cleanText(queryTranslation.translatedText, 300);
    if (!englishQuery) throw new Error("query_translation_empty");
    const technical = isTechnicalQuestion(query) || isTechnicalQuestion(englishQuery);
    const howWhy = isHowWhyQuestion(query) || isHowWhyQuestion(englishQuery);
    let results = await searchSources(englishQuery, "en", technical, howWhy);
    let usedBroaderQuery = false;
    if (!results.length) {
      const broaderQuery = broadenSearchQuery(englishQuery);
      if (broaderQuery.toLowerCase() !== englishQuery.toLowerCase()) {
        results = await searchSources(broaderQuery, "en", technical, howWhy);
        usedBroaderQuery = results.length > 0;
      }
    }

    const response = await translateSearchResponse(sourceLang, results, usedBroaderQuery, howWhy);
    res.set("Cache-Control", "no-store");
    res.status(200).json(response);
  } catch {
    res.set("Cache-Control", "no-store");
    res.status(503).json({ error: "translation_unavailable" });
  }
});

