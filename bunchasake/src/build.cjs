#!/usr/bin/env node
/* Bunchasake – dựng website tĩnh.
 *   node bunchasake/src/build.cjs
 * Đọc:  src/home.html (trang chủ, nguồn tiếng Việt + từ điển EN), src/lp.css, content/landing/*.json, content/blog/*.html
 * Ghi:  site/ (thư mục Cloudflare Pages deploy): index.html, vi/, các landing page, blog, sitemap.xml, robots.txt, llms.txt…
 * Cần Playwright (để dựng sẵn trang chủ theo từng ngôn ngữ).
 */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), SITE = path.join(ROOT, "site"), CONTENT = path.join(ROOT, "content");
const ORIGIN = "https://bunchasake.com", MAIL = "hello@bunchasake.com";
const TODAY = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
const PUBLISHED = "2026-11-11";
const pubOf = d => /^\d{4}-\d{2}-\d{2}$/.test(d?.date || "") ? d.date : PUBLISHED;   /* ngày đăng riêng của từng bài: front matter "date: YYYY-MM-DD" */
const maxd = (...a) => a.filter(Boolean).sort().pop();
/* Ngày sửa cuối của từng file nội dung lấy từ git (file đang sửa dở = hôm nay) → dateModified và lastmod đúng thật, không đổi theo ngày dựng */
const SRC_DATE = (() => { const m = {}; try {
  const cp = require("child_process"), root = path.join(__dirname, "..");
  let cur = ""; for (const line of cp.execSync("git log --format=@%cs --name-only -- content src/home.html", { cwd: root, encoding: "utf8", maxBuffer: 64e6 }).split("\n")) { if (line.startsWith("@")) cur = line.slice(1); else if (line && !m[path.basename(line)]) m[path.basename(line)] = cur; }
  for (const line of cp.execSync("git status --porcelain -- content src/home.html", { cwd: root, encoding: "utf8" }).split("\n")) if (line.trim()) m[path.basename(line.slice(3).trim())] = TODAY;
} catch {} return m; })();
const modOf = file => SRC_DATE[file] || TODAY;
const INDEXNOW_KEY = "b7c1e0d94a6f4e2f9d3a58c06e1f72ab";
const LANGS = ["en", "vi"];
const CSS_V = require("crypto").createHash("md5").update(fs.readFileSync(path.join(__dirname, "lp.css"))).digest("hex").slice(0, 8);
const warn = []; const W = m => { warn.push(m); };

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const strip = h => String(h ?? "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const words = h => strip(h).split(/\s+/).filter(Boolean).length;
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const write = (rel, data) => { const f = path.join(SITE, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };

/* ---------- Dữ liệu chung ---------- */
const PROJECTS = {
  "chop-chop": { name: "Chop Chop", en: "Restaurant", vi: "Nhà hàng", img: "chop-chop.jpg", url: "https://www.facebook.com/thaichopchop" },
  "borgo-villa-nemec": { name: "Borgo Villa Nemec", en: "Villa · Italy", vi: "Villa · Ý", img: "borgo-villa-nemec.svg", url: "https://borgovillanemec.it/" },
  "impact-investments": { name: "Impact Investments", en: "Investment · Italy", vi: "Đầu tư · Ý", img: "impact-investments.jpg", url: "https://impactinvestments.it/en/" },
  "viet-my-clean-home": { name: "Viet My Clean Home", en: "Home services · Hanoi", vi: "Dịch vụ gia đình · Hà Nội", img: "viet-my-clean-home.jpg", url: "https://www.facebook.com/Dichvudonnhataihanoi" },
  "bac-si-anh": { name: "Bác Sĩ Ánh", en: "Healthcare · Personal brand", vi: "Y tế · Thương hiệu cá nhân", img: "bac-si-anh.jpg", url: "https://www.facebook.com/profile.php?id=61596245068595" },
  "canasto-de-flores": { name: "Canasto de Flores", en: "Flowers · Landscaping", vi: "Hoa tươi · Cảnh quan", img: "canasto-de-flores.jpg", url: "https://www.instagram.com/canastodeflores/" },
  "lac-hong": { name: "Lạc Hồng", en: "Construction machinery", vi: "Máy xây dựng", img: "lac-hong.jpg", url: "https://www.lachongshop.com/" },
  "talk2thetop": { name: "Talk2TheTop", en: "Podcast", vi: "Podcast", img: "talk2thetop.jpg", url: "https://youtube.com/@Talk2TheTop" },
  "navi-living": { name: "NA-VI Living", en: "Hospitality", vi: "Lưu trú", img: "navi-living.jpg", url: "https://www.naviliving.com/" },
  "vestra-place": { name: "Vestra Place", en: "Coworking", vi: "Coworking", img: "vestra-place.jpg", url: "https://www.instagram.com/vestra_place/" },
  "vina-ktv": { name: "Vina KTV", en: "Audio equipment", vi: "Thiết bị âm thanh", img: "vina-ktv.jpg", url: "https://vinaktv.com/" },
};
const LANDING_ORDER = ["nail-salon-brand-marketing", "restaurant-brand-marketing", "vietnamese-diaspora-brand-marketing", "international-brand-marketing-vietnam", "social-media-automation", "social-media-automation-for-nail-salons", "social-media-automation-for-restaurants"];
const LABEL = {
  "nail-salon-brand-marketing": { en: "Nail salons", vi: "Tiệm nail" },
  "restaurant-brand-marketing": { en: "Restaurants & food", vi: "Nhà hàng & F&B" },
  "vietnamese-diaspora-brand-marketing": { en: "Vietnamese businesses abroad", vi: "Doanh nghiệp Việt ở nước ngoài" },
  "international-brand-marketing-vietnam": { en: "Vietnamese brands going global", vi: "Thương hiệu Việt ra quốc tế" },
  "social-media-automation": { en: "AI social media automation", vi: "AI tự động hoá social media" },
  "social-media-automation-for-nail-salons": { en: "AI automation for nail salons", vi: "AI Automation cho tiệm nail" },
  "social-media-automation-for-restaurants": { en: "AI automation for restaurants", vi: "AI Automation cho nhà hàng" },
};
const T = {
  en: { home: "Home", blog: "Blog", work: "Work", emailUs: "Email us", seeWork: "See our work", fromBlog: "From the blog", faq: "Questions, answered", step: "Step", takeaways: "Key takeaways", updated: "Updated", minRead: "min read", toc: "In this article", all: "All articles", who: "Who we work with", automation: "AI Automation", byMail: "Contact by email", write: "Write an email", copy: "Copy", copied: "Copied", footH: "Tell us <em>what you need.</em>", footP: "Write us a few lines about your business. We read it, prepare our questions and set up a 30-minute online call.", skip: "Skip to content", navNail: "Nail salons", navRest: "Restaurants", tagline: "AI Automation for Marketing", based: "Vietnam · Italy · Online", top: "Back to top ↑", related: "Related service", readGuide: "Read the guide", blogKicker: "Blog", blogH: "Marketing with AI, <em>plain and practical.</em>", blogLead: "Practical guides on marketing with AI, social media, SEO, GEO and real brand stories, for business owners and growing chains.", blogTitle: "Blog: Marketing with AI, SEO & GEO | Bunchasake", blogDesc: "Practical guides on marketing with AI for business owners: social media automation, content, SEO, GEO and real brand stories.", nfTitle: "Page not found | Bunchasake", nfH: "This page is <em>not here.</em>", nfP: "The link may be old or mistyped. These will get you back on track:", moreServices: "Services", by: "By Bunchasake", byEd: "By the Bunchasake team", published: "Published", edNote: "Written by the Bunchasake team, the people who build AI automation systems for marketing, working between Vietnam and Italy. We update this guide when the advice changes.", aboutH: "About Bunchasake", aboutP: "Bunchasake builds AI automation systems for marketing: AI writes and posts social media content in your brand voice, a chatbot answers messages and cares for customers. Your team just approves. Working between Vietnam and Italy, in Vietnamese and English." },
  vi: { home: "Trang chủ", blog: "Blog", work: "Dự án", emailUs: "Gửi email", seeWork: "Xem dự án", fromBlog: "Từ blog", faq: "Câu hỏi thường gặp", step: "Bước", takeaways: "Ý chính", updated: "Cập nhật", minRead: "phút đọc", toc: "Trong bài này", all: "Tất cả bài viết", who: "Dành cho ai", automation: "AI Automation", byMail: "Liên hệ email", write: "Viết email", copy: "Sao chép", copied: "Đã chép", footH: "Hãy nói cho chúng tôi <em>nhu cầu của bạn.</em>", footP: "Viết cho chúng tôi vài dòng về doanh nghiệp của bạn. Chúng tôi đọc, chuẩn bị câu hỏi và hẹn một buổi trò chuyện 30 phút online.", skip: "Bỏ qua, tới nội dung", navNail: "Tiệm nail", navRest: "Nhà hàng", tagline: "AI Automation for Marketing", based: "Việt Nam · Ý · Online", top: "Lên đầu trang ↑", related: "Dịch vụ liên quan", readGuide: "Đọc bài viết", blogKicker: "Blog", blogH: "Marketing bằng AI, <em>dễ hiểu và làm được ngay.</em>", blogLead: "Hướng dẫn thực tế về marketing bằng AI, mạng xã hội, SEO, GEO và câu chuyện thương hiệu có thật, cho chủ doanh nghiệp và chuỗi đang mở rộng.", blogTitle: "Blog: Marketing bằng AI, SEO & GEO | Bunchasake", blogDesc: "Hướng dẫn marketing bằng AI cho chủ doanh nghiệp: tự động hoá mạng xã hội, nội dung, SEO, GEO và câu chuyện thương hiệu có thật.", nfTitle: "Không tìm thấy trang | Bunchasake", nfH: "Trang này <em>không có ở đây.</em>", nfP: "Có thể đường dẫn đã cũ hoặc gõ nhầm. Bạn thử các trang sau:", moreServices: "Dịch vụ", by: "Bunchasake", byEd: "Bởi đội ngũ Bunchasake", published: "Đăng", edNote: "Bài do đội ngũ Bunchasake viết, những người dựng hệ thống AI automation cho marketing, làm việc giữa Việt Nam và Ý. Chúng tôi cập nhật bài khi lời khuyên thay đổi.", aboutH: "Về Bunchasake", aboutP: "Bunchasake dựng hệ thống AI automation cho marketing: AI viết và đăng nội dung mạng xã hội đúng giọng thương hiệu, chatbot trả lời tin nhắn và chăm sóc khách hàng. Đội của bạn chỉ việc duyệt. Làm việc giữa Việt Nam và Ý, bằng tiếng Việt và tiếng Anh." },
};
const HOME = {
  en: { title: "Bunchasake | AI Automation for Marketing", desc: "AI automation for marketing: social media posted for you, an AI chatbot for customer messages and customer care. Setup, Grow or Chain. Your team just approves." },
  vi: { title: "Bunchasake | AI Automation cho marketing", desc: "AI automation cho marketing: tự đăng bài mạng xã hội, chatbot AI trả lời tin nhắn, chăm sóc khách hàng. Gói Setup, Grow, Chain. Đội của bạn chỉ việc duyệt." },
};
const ORG = { "@type": "Organization", "@id": ORIGIN + "/#org", name: "Bunchasake", url: ORIGIN + "/", logo: ORIGIN + "/apple-touch-icon.png", image: ORIGIN + "/og.png", email: MAIL, sameAs: ["https://www.facebook.com/bunchasake/", "https://www.instagram.com/buncha_sake/", "https://www.threads.com/@buncha_sake", "https://www.linkedin.com/in/morapost/"], slogan: "You run the business. We run your marketing.", description: "Bunchasake builds AI automation systems for marketing: social media content created and posted, an AI chatbot for customer messages on Facebook, Instagram and other platforms, customer care and brand community. A team working between Vietnam and Italy, in Vietnamese and English. The client's team just approves.", knowsLanguage: ["vi", "en"], areaServed: ["Vietnam", "Italy", "Worldwide (online)"], parentOrganization: { "@type": "Organization", name: "Impact Investments S.R.L.", vatID: "IT01331310324", address: { "@type": "PostalAddress", streetAddress: "Via Guido Zanetti 1", postalCode: "34133", addressLocality: "Trieste", addressRegion: "TS", addressCountry: "IT" } }, knowsAbout: ["AI marketing automation", "Social media automation", "AI chatbots for customer messages", "Claude AI agents for marketing", "Generative engine optimization (GEO)", "Search engine optimization (SEO)", "Bilingual Vietnamese and English content", "Brand strategy"] };

/* ---------- Đọc nội dung ---------- */
const landing = {}, blog = {};   // key -> { en: {...}, vi: {...} }
for (const f of fs.existsSync(CONTENT + "/landing") ? fs.readdirSync(CONTENT + "/landing") : []) {
  const m = /^(.+)\.(en|vi)\.json$/.exec(f); if (!m) continue;
  try { (landing[m[1]] ||= {})[m[2]] = JSON.parse(fs.readFileSync(`${CONTENT}/landing/${f}`, "utf8")); } catch (e) { W(`landing/${f}: JSON lỗi – ${e.message}`); }
}
for (const f of fs.existsSync(CONTENT + "/blog") ? fs.readdirSync(CONTENT + "/blog") : []) {
  const m = /^(.+)\.(en|vi)\.html$/.exec(f); if (!m) continue;
  const raw = fs.readFileSync(`${CONTENT}/blog/${f}`, "utf8"), fm = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw.trimStart());
  if (!fm) { W(`blog/${f}: thiếu frontmatter`); continue; }
  const d = { takeaways: [], body: fm[2].trim() };
  for (const line of fm[1].split(/\r?\n/)) { const k = /^([a-z0-9_]+):\s*(.*)$/.exec(line); if (!k) continue; if (k[1] === "takeaway") d.takeaways.push(k[2].trim()); else d[k[1]] = k[2].trim().replace(/^"(.*)"$/, "$1"); }
  if (!d.slug || !d.title || !d.h1) { W(`blog/${f}: thiếu slug/title/h1`); continue; }
  (blog[m[1]] ||= {})[m[2]] = d;
}
const landingKeys = [...LANDING_ORDER.filter(k => landing[k]), ...Object.keys(landing).filter(k => !LANDING_ORDER.includes(k))];
const BLOG_ORDER = ["how-to-get-more-nail-clients", "nail-salon-social-media-content-ideas", "nail-salon-instagram-content-ideas", "google-business-profile-for-nail-salons", "how-to-market-a-vietnamese-restaurant", "restaurant-instagram-content-ideas", "how-vietnamese-business-owners-abroad-can-build-a-brand", "bilingual-marketing-for-vietnamese-businesses-abroad", "how-vietnamese-brands-can-enter-european-markets", "ai-content-calendar-for-small-business"];
const postPub = k => pubOf(blog[k].vi || blog[k].en), postMod = k => maxd(postPub(k), ...["en", "vi"].filter(l => blog[k][l]).map(l => modOf(`${k}.${l}.html`)));
const datedKeys = Object.keys(blog).filter(k => postPub(k) > PUBLISHED).sort((a, b) => postPub(b).localeCompare(postPub(a)) || a.localeCompare(b));   /* bài có ngày đăng riêng: mới nhất lên đầu */
const blogKeys = [...datedKeys, ...BLOG_ORDER.filter(k => blog[k] && !datedKeys.includes(k)), ...Object.keys(blog).filter(k => !BLOG_ORDER.includes(k) && !datedKeys.includes(k))];

/* ---------- URL ---------- */
const pre = l => l === "vi" ? "/vi" : "";
const U = {
  home: l => l === "vi" ? "/" : "/en/",   /* trang chủ: tiếng Việt ở gốc, tiếng Anh ở /en/ */
  blogindex: l => pre(l) + "/blog/",
  landing: (k, l) => landing[k]?.[l] ? `${pre(l)}/${landing[k][l].slug}/` : null,
  blog: (k, l) => blog[k]?.[l] ? `${pre(l)}/blog/${blog[k][l].slug}/` : null,
};
const EXT = {   // liên kết ngoài được phép dùng trong bài (chỉ trang chính thức)
  "wiki-glossier": "https://en.wikipedia.org/wiki/Glossier", "retaildive-glossier-sephora": "https://www.retaildive.com/news/glossier-first-wholesale-deal-sephora/628133", "dandad-pizza-turnaround": "https://www.dandad.org/work/d-ad-awards-archive/pizza-turnaround", "dominos-q1-2010": "https://ir.dominos.com/node/9911", "dominos-tweet-emoji": "https://ir.dominos.com/node/11031", "thedrum-ai-ketchup": "https://www.thedrum.com/news/2022/07/28/ad-the-day-what-happens-when-heinz-asks-ai-image-generator-draw-ketchup", "muse-ai-ketchup": "https://musebyclios.com/advertising/asked-to-draw-ketchup-even-a-i-chose-heinz/", "dandad-draw-ketchup": "https://www.dandad.org/work/d-ad-awards-archive/draw-ketchup",
  "pizza4ps-vision": "https://pizza4ps.com/vision", "pizza4ps-news-40": "https://pizza4ps.com/news/4269", "insideretail-4ps-japan": "https://insideretail.asia/2023/12/05/pizza-4ps-opens-its-first-store-in-japan/",
  "vnexpress-cong-seoul": "https://e.vnexpress.net/news/travel-life/vietnam-s-cong-cafe-to-open-first-branch-in-south-korea-3778743.html", "vietcetera-cong-toronto": "https://vietcetera.com/en/cong-ca-phe-brews-beyond-asia-with-north-american-debut-in-toronto", "insideretail-cong-ph": "https://insideretail.asia/2025/01/08/vietnams-cong-ca-phe-to-debut-in-the-philippines/",
  "gbp": "https://business.google.com/", "gbp-help": "https://support.google.com/business/",
  "ig-business": "https://business.instagram.com/", "ig-help": "https://help.instagram.com/",
  "meta-business": "https://www.facebook.com/business/", "tiktok-business": "https://www.tiktok.com/business/",
  "yelp-business": "https://business.yelp.com/", "tripadvisor-owners": "https://www.tripadvisor.com/Owners", "whatsapp-business": "https://business.whatsapp.com/",
  "google-seo-guide": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", "google-helpful-content": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  "eu-access2markets": "https://trade.ec.europa.eu/access-to-markets/", "eu-youreurope": "https://europa.eu/youreurope/business/",
  "euipo": "https://www.euipo.europa.eu/", "wipo-madrid": "https://www.wipo.int/madrid/en/", "vietrade": "https://www.vietrade.gov.vn/",
  "sba": "https://www.sba.gov/", "ftc-business": "https://www.ftc.gov/business-guidance",
  "fda-cosmetics": "https://www.fda.gov/cosmetics", "eu-cosmetics": "https://single-market-economy.ec.europa.eu/sectors/cosmetics_en", "linkedin-help": "https://www.linkedin.com/help/linkedin", "wcag": "https://www.w3.org/WAI/standards-guidelines/wcag/", "pagespeed": "https://pagespeed.web.dev/", "google-ai-guide": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide", "google-ai-features": "https://developers.google.com/search/docs/appearance/ai-features", "google-ai-controls": "https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/", "geo-paper": "https://arxiv.org/abs/2311.09735", "sej-geo-seo": "https://searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/575026", "search-console": "https://search.google.com/search-console/about", "fashionnetwork-uniqlo-google": "https://uk.fashionnetwork.com/news/Fast-Retailing-teams-up-with-Google-to-power-Ariake-project,1015619.html", "fastretailing-ariake": "https://uk.marketscreener.com/quote/stock/FAST-RETAILING-CO-LTD-6491478/news/Fast-Retailing-The-Ariake-Project-Becoming-a-digital-consumer-retailing-company-545KB-36677741/", "aws-fast-retailing": "https://aws.amazon.com/blogs/industries/fast-retailing-part-1-transforming-the-clothes-shopping-experience", "tacobell-tacobot": "https://www.tacobell.com/newsroom/tacobot", "yum-voice-ai-2024": "https://investors.yum.com/news-events/financial-releases/news-details/2024/Yum-Brands-to-Expand-Voice-AI-Technology-to-Hundreds-of-Taco-Bell-U.S.-Drive-Thru-Locations-in-2024-with-a-Future-Vision-to-Bring-the-Technology-to-Its-Brands-Drive-Thrus-Around-the-World/", "nrn-taco-bell-voice-ai": "https://www.nrn.com/quick-service/taco-bell-s-drive-thru-voice-ai-expands-to-nearly-900-restaurants", "sweetgreen-fy2025": "https://www.businesswire.com/news/home/20260226803934/en/Sweetgreen-Inc.-Announces-Fourth-Quarter-and-Fiscal-Year-2025-Financial-Results", "sweetgreen-q3-2025": "https://www.businesswire.com/news/home/20251106418416/en", "mediapost-ulta-glamlab": "https://www.mediapost.com/publications/article/402116/ulta-nvidia-team-for-hair-style-app.html", "chainstoreage-ulta-hair": "https://chainstoreage.com/ulta-beauty-lets-customers-try-out-hair-colors-styles-virtually-generative-ai", "googlecloud-ulta": "https://cloud.google.com/blog/transform/ulta-beauty-reinventing-omnichannel-retail-with-cloud-ai", "retaildive-nike-celect": "https://www.retaildive.com/news/nike-buys-data-analytics-startup-celect-to-boost-dtc-sales/560415/", "cnbc-nike-fit": "https://www.cnbc.com/2019/05/08/nike-is-launching-nike-fit-to-scan-your-feet-tell-you-your-shoe-size.html", "engadget-nike-fit": "https://www.engadget.com/2019-05-09-nike-fit-augmented-reality-right-fit-size-shoes.html", "cnbc-nike-celect": "https://www.cnbc.com/2019/08/06/nike-acquires-ai-platform-celect-hoping-to-predict-shopping-behavior.html", "hubspot-wendys-roast": "https://blog.hubspot.com/marketing/wendys-roast-day-tiktok", "fastcompany-wendys-social": "https://www.fastcompany.com/90330377/behind-wendys-epic-social-strategy", "nrn-wendys-google": "https://www.nrn.com/quick-service/wendy-s-teams-google-test-drive-thru-artificial-intelligence", "wendys-freshai-blog": "https://www.wendys.com/blog/drive-thru-innovation-wendys-freshai", "fortune-wendys-ai": "https://fortune.com/2024/10/15/wendy-google-ai-drive-thru-expansion", "fortune-stitch-fix": "https://fortune.com/longform/stitch-fix-data-algorithm-growth-katrina-lake/", "retailbrew-stitch-fix": "https://www.retailbrew.com/stories/2023/04/03/how-stitch-fix-uses-ai-to-take-personalization-to-the-next-level", "stitchfix-expert-in-the-loop": "https://multithreaded.stitchfix.com/blog/2023/03/06/expert-in-the-loop-generative-ai-at-stitch-fix/", "stitchfix-2025-ai": "https://newsroom.stitchfix.com/blog/stitch-fix-announces-latest-generative-ai-and-styling-enhancements/", "nrn-chipotle-pepper": "https://www.nrn.com/fast-casual/chipotle-mexican-grill-introduces-facebook-concierge-bot-pepper-to-take-orders", "chipotle-2020-digital-release": "https://ir.chipotle.com/2020-06-17-Chipotle-Expands-Digital-Platform-With-Canadian-App-Launch-And-U-S-Ordering-Enhancements", "chipotle-q2-2025": "https://ir.chipotle.com/2025-07-23-CHIPOTLE-ANNOUNCES-SECOND-QUARTER-2025-RESULTS", "restaurantdive-chipotle-rewards": "https://www.restaurantdive.com/news/chipotle-rewards-drives-record-share-loyalty-sales/873236/", "loreal-modiface-release": "https://www.loreal-finance.com/eng/news/loreal-acquires-modiface-further-expanding-its-worldwide-expertise-in-beauty-tech-1247.htm", "marketingdive-modiface": "https://www.marketingdive.com/news/loreal-buys-ar-beauty-tech-startup-modiface/519375/", "loreal-ces-2024": "https://www.loreal.com/en/news/research-innovation/ces/", "loreal-beauty-genius": "https://www.loreal.com/en/articles/science-and-technology/beauty-genius/", "lbb-cadbury-srk": "https://lbbonline.com/news/cadbury-and-shah-rukh-khan-enlist-the-help-of-ai-to-promote-hundreds-of-small-businesses-this-diwali", "afaqs-rephrase-cadbury": "https://www.afaqs.com/news/advertising/meet-rephraseai-the-team-behind-mondelezs-ai-led-notjustacadburyad-that-empowers-small-businesses", "wpp-cadbury-srk": "https://www.wpp.com/en/case-studies/ogilvy-and-wavemaker-notjustacadburyad", "marketingdive-whopper-detour": "https://www.marketingdive.com/news/burger-king-whopper-detour-mobile-marketer-awards/566224/", "mediapost-whopper-detour": "https://www.mediapost.com/publications/article/328871/burger-king-looks-to-detour-folks-on-way-to-mcd.html", "adweek-whopper-detour": "https://www.adweek.com/creativity/whopper-detour-burger-kings-masterpiece-of-trolling-wins-direct-grand-prix-at-cannes/", "ikea-place-launch": "https://ikea.com/global/en/newsroom/innovation/ikea-launches-ikea-place-a-new-app-that-allows-people-to-virtually-place-furniture-in-their-home-170912/", "techcrunch-ikea-place": "https://techcrunch.com/2017/09/12/ikea-place-the-retailers-first-arkit-app-creates-lifelike-pictures-of-furniture-in-your-home/", "ikea-kreativ-launch": "https://www.ikea.com/us/en/newsroom/corporate-news/ikea-launches-new-ai-powered-digital-experience-empowering-customers-to-create-lifelike-room-designs-pub58c94890", "engadget-ikea-kreativ": "https://www.engadget.com/ikea-ar-app-lets-you-preview-its-furniture-in-your-own-house-130004284.html", "spotify-wrapped-decade": "https://newsroom.spotify.com/tag/spotify-wrapped", "techcrunch-wrapped-2025": "https://techcrunch.com/2025/12/04/spotify-says-wrapped-2025-is-its-biggest-yet-with-200m-users-in-its-first-day", "mbw-wrapped-2025": "https://www.musicbusinessworldwide.com/spotify-wrapped-campaign-hit-200m-engaged-users-in-24-hours-a-19-yoy-increase", "lib-home": "https://learnitalianbooks.com/en/", "lib-a1": "https://learnitalianbooks.com/en/italian-course-book-a1/", "lib-b1-citizenship": "https://learnitalianbooks.com/en/italian-b1-citizenship/", "lib-best-books": "https://learnitalianbooks.com/en/best-books-to-learn-italian/", "lib-a1-grammar": "https://learnitalianbooks.com/en/learn/italian-a1/italian-a1-grammar/", "mcdonalds-dynamic-yield": "https://corporate.mcdonalds.com/corpmcd/our-stories/article/dynamic_yield.html", "techcrunch-dynamic-yield": "https://techcrunch.com/2019/03/25/mcdonalds-acquires-dynamic-yield", "mastercard-dynamic-yield": "https://newsroom.mastercard.com/news/press/2021/december/mastercard-to-add-to-services-momentum-with-acquisition-of-dynamic-yield-mcdonald-s-cutting-edge-personalization-platform/", "dezeen-nutella-unica": "https://www.dezeen.com/2017/06/01/algorithm-seven-million-different-jars-nutella-packaging-design/", "fooddive-nutella-unica": "https://www.fooddive.com/news/algorithm-designed-nutella-jars-cause-marketing-buzz-and-buying-frenzy/444372/", "drum-nutella-unica": "https://www.thedrum.com/creative-works/project/ogilvy-italy-nutella-nutella-unica", "coca-cola-real-magic": "https://www.coca-colacompany.com/news/coca-cola-invites-digital-artists-to-create-real-magic-using-new-ai-platform", "marketingdive-real-magic": "https://www.marketingdive.com/news/coca-cola-coke-generative-ai-marketing-art/645465/", "nbc-coca-cola-ai-ad": "https://www.nbcnews.com/news/amp/rcna180665", "techradar-coca-cola-ai": "https://www.techradar.com/ai-platforms-assistants/coca-cola-faces-backlash-again-for-missing-the-spirit-of-the-holidays-with-another-ai-slop-ad", "sephora-virtual-artist-pr": "https://prnewswire.com/news-releases/sephora-launches-virtual-artist-for-the-sephora-to-go-app-300213051.html", "chainstoreage-sephora": "https://chainstoreage.com/news/sephora-adds-new-features-virtual-artist-app", "sephora-messenger-pr": "https://prnewswire.com/news-releases/sephora-debuts-two-new-bot-powered-beauty-tools-for-messenger-300356227.html", "digiday-color-iq": "https://digiday.com/marketing/color-iq-sephoras-shade-matching-skin-care-tool-boosts-brand-loyalty", "diginomica-starbucks-ai": "https://diginomica.com/starbucks-digital-re-invention-progress-report-strong-ai-foundation", "fastcasual-starbucks-ai": "https://www.fastcasual.com/articles/starbucks-goes-all-in-on-ai-enabled-espresso-machines", "starbucks-q4fy25-dashboard": "https://s203.q4cdn.com/326826266/files/doc_financials/2025/q4/Q4-FY25-Digital-IR-Dashboard.pdf", "register-starbucks-ai": "https://www.theregister.com/2025/06/11/starbucks_ai_baristas/", "fortune-green-dot": "https://fortune.com/2025/06/11/starbucks-ai-chatbot-green-dot-assist-turnaround-plan/", "google-faq-changes": "https://developers.google.com/search/blog/2023/08/howto-faq-changes", "claude": "https://claude.ai/", "apify": "https://apify.com/", "morapost": "https://www.morapost.com/", "youtube-8-steps": "https://www.youtube.com/watch?v=NIAJnaZuyxw", "etsy-sellers": "https://www.etsy.com/seller-handbook",
};
const mailto = subj => `mailto:${MAIL}${subj ? "?subject=" + encodeURIComponent(subj) : ""}`;
function resolve(html, l, where) {
  html = String(html ?? "").replace(/href="\{\{\s*ext:([a-z0-9-]+)\s*\}\}"/g, (m, k) => EXT[k] ? `href="${EXT[k]}" target="_blank" rel="noopener"` : (W(`${where}: liên kết ngoài ${m} không có trong danh sách`), 'href="' + U.home(l) + '"'));
  return html.replace(/\{\{\s*([a-z]+)(?::([a-z0-9-]+))?\s*\}\}/g, (m, t, k) => {
    if (t === "home") return U.home(l);
    if (t === "blogindex") return U.blogindex(l);
    if (t === "work") return U.home(l) + "#" + ANCH[l].work;
    if (t === "mail") return mailto();
    if (t === "landing" || t === "blog") { const u = U[t](k, l) || U[t](k, "en"); if (u) return u; W(`${where}: liên kết ${m} không có trang`); return t === "blog" ? U.blogindex(l) : U.home(l); }
    W(`${where}: placeholder lạ ${m}`); return U.home(l);
  });
}
const pages = [];   // { url:{en,vi}, lastmod, priority }
const alt = (urls, xd = "en") => LANGS.filter(l => urls[l]).map(l => `<link rel="alternate" hreflang="${l}" href="${ORIGIN}${urls[l]}">`).join("\n") + (urls[xd] ? `\n<link rel="alternate" hreflang="x-default" href="${ORIGIN}${urls[xd]}">` : "");

/* ---------- Khung trang ---------- */
function head({ l, title, desc, urls, type = "website", ldjson = [], cls = "", image = "/og.png" }) {
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${ORIGIN}${urls[l]}">
${alt(urls)}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Bunchasake">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${ORIGIN}${urls[l]}">
<meta property="og:image" content="${ORIGIN}${image}">
<meta property="og:locale" content="${l === "vi" ? "vi_VN" : "en_US"}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#161615">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600&family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&display=swap">
<link rel="stylesheet" href="/assets/lp.css?v=${CSS_V}">
${ldjson.map(ld).join("\n")}
</head>
<body${cls ? ` class="${cls}"` : ""}>
<a class="skip" href="#main">${T[l].skip}</a>`;
}
function nav(l, urls, current, blogCur) {
  const t = T[l], a = (k, label) => U.landing(k, l) ? `<li><a href="${U.landing(k, l)}"${current === k ? ' aria-current="page"' : ""}>${label}</a></li>` : "";
  const lang = LANGS.map(x => urls[x] ? `<a href="${urls[x]}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="true"' : ""}>${x.toUpperCase()}</a>` : `<span>${x.toUpperCase()}</span>`).join("");
  return `<header class="nav" id="nav">
  <a class="logo" href="${U.home(l)}"><span class="dot" aria-hidden="true"></span><span><span class="lr">Buncha</span>sake</span></a>
  <ul class="cap">${blogCur ? `<li><a href="${U.cat("automation", l)}"${blogCur === "automation" ? ' aria-current="page"' : ""}>${t.automation}</a></li><li><a href="${U.blogindex(l)}"${blogCur !== "automation" ? ' aria-current="page"' : ""}>${t.blog}</a></li>` : `${a("nail-salon-brand-marketing", t.navNail)}${a("restaurant-brand-marketing", t.navRest)}${a("social-media-automation", t.automation)}<li><a href="${U.blogindex(l)}"${current === "blog" ? ' aria-current="page"' : ""}>${t.blog}</a></li>`}</ul>
  <div class="nav-r"><div class="lang" role="group" aria-label="Language">${lang}</div><a class="pill" href="#contact">${t.emailUs} <span aria-hidden="true">↓</span></a></div>
</header>`;
}
const ANCH = { en: { work: "projects", pkg: "packages" }, vi: { work: "du-an", pkg: "goi" } };
function enAnchors(h) {
  for (const [a, b] of [["cach-lam", "how-we-work"], ["du-an", "projects"], ["lien-he", "contact"], ["cau-chuyen", "story"]]) h = h.replace(new RegExp(`(?<![\\w-])${a}(?![\\w-])`, "g"), b);
  return h.replace(/id="goi"/g, 'id="packages"').replace(/#goi\b/g, "#packages").replace(/"goi"/g, '"packages"').replace(/(data-spy="[^"]*?)\bgoi\b/g, "$1packages");
}
function foot(l, cta) {
  const t = T[l], link = (k) => U.landing(k, l) ? `<a href="${U.landing(k, l)}">${esc(LABEL[k]?.[l] || landing[k][l].kicker)}</a>` : "";
  const posts = blogKeys.filter(k => blog[k][l]).slice(0, 4).map(k => `<a href="${U.blog(k, l)}">${esc(blog[k][l].h1)}</a>`).join("");
  return `<footer class="foot" id="contact">
  <div class="foot-top">
    <div><h2>${cta?.h2 ? cta.h2 : t.footH}</h2><p class="sub">${cta?.p ? cta.p : t.footP}</p></div>
    <div class="mail-card">
      <span class="cap">${t.byMail}</span>
      <a class="mail-big" href="${mailto(cta?.subject)}" id="mail">${MAIL}</a>
      <nav class="mail-soc" aria-label="${l === "vi" ? "Mạng xã hội" : "Social media"}"><a href="https://www.facebook.com/bunchasake/" target="_blank" rel="noopener">Facebook</a><a href="https://www.instagram.com/buncha_sake/" target="_blank" rel="noopener">Instagram</a><a href="https://www.threads.com/@buncha_sake" target="_blank" rel="noopener">Threads</a><a href="https://www.linkedin.com/in/morapost/" target="_blank" rel="noopener">LinkedIn</a></nav>
    </div>
  </div>
  <nav class="foot-cols" aria-label="Footer">
    <div><b class="cap">${t.who}</b>${["nail-salon-brand-marketing", "restaurant-brand-marketing", "vietnamese-diaspora-brand-marketing", "international-brand-marketing-vietnam"].map(link).join("")}</div>
    <div><b class="cap">${t.automation}</b>${["social-media-automation", "social-media-automation-for-nail-salons", "social-media-automation-for-restaurants"].map(link).join("")}</div>
    <div><b class="cap">${t.blog}</b>${posts}<a href="${U.blogindex(l)}">${t.all} →</a></div>
    <div><b class="cap">Bunchasake</b><a href="${U.home(l)}">${t.home}</a><a href="${U.home(l)}#${ANCH[l].work}">${t.work}</a><a href="${mailto()}">${MAIL}</a></div>
  </nav>
  <div class="legal">
    <p>© 2026 Bunchasake — Built by Impact Investments S.R.L. · VAT ID IT01331310324 · Via Guido Zanetti 1, 34133 Trieste (TS), Italy</p>
    <p>Operated by Mora AI Business (household business) · Vietnam</p>
    <nav class="legal-links" aria-label="Legal"><a href="${mailto()}">${MAIL}</a><a href="${U.blogindex(l)}">Blog</a><a href="${U.home(l)}#${ANCH[l].pkg}">Pricing</a><a href="/privacy/">Privacy policy</a><a href="/terms/">Terms of service</a><a href="/refund-policy/">Refunds &amp; cancellations</a></nav>
  </div>
</footer>
</body>
</html>
`;
}
const crumbs = (l, items) => `<ol class="crumbs">${items.map(([n, u]) => `<li>${u ? `<a href="${u}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`}</li>`).join("")}</ol>`;
const crumbLd = items => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, ...(u ? { item: ORIGIN + u } : {}) })) });
const faqLd = (qa) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: qa.map(x => ({ "@type": "Question", name: strip(x.q), acceptedAnswer: { "@type": "Answer", text: strip(x.a) } })) });
function clean(html, where) {
  if (/<script|<style|<iframe|\son[a-z]+\s*=|javascript:/i.test(html)) { W(`${where}: có thẻ/thuộc tính không cho phép, đã bỏ`); html = html.replace(/<(script|style|iframe)[\s\S]*?<\/\1>/gi, "").replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, ""); }
  if (/https?:\/\//i.test(html.replace(/https:\/\/bunchasake\.com/g, ""))) W(`${where}: có liên kết ngoài`);
  return html;
}
const relatedList = (l, keys, where) => { const items = (keys || []).filter(k => { if (!blog[k]?.[l]) { if (!blog[k]) W(`${where}: related "${k}" không có bài`); return false; } return true; }); return items.length ? `<div class="links">${items.map(k => `<a href="${U.blog(k, l)}"><span style="color:inherit;transform:none">${esc(blog[k][l].h1)}<small>${esc(blog[k][l].description || "")}</small></span><span aria-hidden="true">→</span></a>`).join("")}</div>` : ""; };

/* ---------- Landing ---------- */
function renderLanding(k, l) {
  const d = landing[k][l], t = T[l], where = `landing/${k}.${l}`, R = h => resolve(clean(h, where), l, where);
  const urls = Object.fromEntries(LANGS.map(x => [x, U.landing(k, x)]).filter(x => x[1]));
  const label = LABEL[k]?.[l] || d.kicker, bc = [[t.home, U.home(l)], [label, null]];
  const faq = (d.faq || []).map(x => ({ q: x.q, a: R(x.a) }));
  const work = (d.work?.items || []).filter(id => PROJECTS[id] || (W(`${where}: work "${id}" không có`), false));
  const ldjson = [
    { "@context": "https://schema.org", "@type": "Service", name: strip(d.h1), serviceType: label, description: d.description, url: ORIGIN + urls[l], inLanguage: l, provider: ORG, areaServed: "Worldwide (online)" },
    crumbLd([[t.home, U.home(l)], [label, urls[l]]]),
    ...(faq.length ? [faqLd(faq)] : []),
  ];
  let h = head({ l, title: d.title, desc: d.description, urls, ldjson }) + "\n" + nav(l, urls, k) + `
<main id="main">
  ${crumbs(l, bc)}
  <section class="lp-hero">
    <p class="kicker cap"><span class="dot" aria-hidden="true"></span>${esc(d.kicker)}</p>
    <h1>${R(d.h1)}</h1>
    <p class="lead">${R(d.lead)}</p>
    <div class="hero-cta"><a class="pill" href="#contact">${t.emailUs} <span aria-hidden="true">↓</span></a><a class="pill ghost" href="${U.home(l)}#${ANCH[l].work}">${t.seeWork}</a></div>
  </section>
`;
  if (d.problems?.items?.length) h += `  <section class="sec"><div class="sec-head"><h2>${R(d.problems.title)}</h2></div>
    <div class="pains">${d.problems.items.map(x => `<div class="pain"><q>${R(x.q)}</q><p>${R(x.p)}</p></div>`).join("")}</div></section>
`;
  if (d.services?.items?.length) h += `  <section class="sec"><div class="sec-head"><h2>${R(d.services.title)}</h2>${d.services.intro ? `<p>${R(d.services.intro)}</p>` : ""}</div>
    <div class="svc">${d.services.items.map((x, i) => `<div><span class="n cap">${String(i + 1).padStart(2, "0")}</span><h3>${R(x.t)}</h3><p>${R(x.p)}</p></div>`).join("")}</div></section>
`;
  for (const s of d.sections || []) h += `  <section class="sec block"><div class="split"><h2>${R(s.h2)}</h2><div class="prose">${R(s.html)}</div></div></section>
`;
  if (d.process?.items?.length) h += `  <section class="sec"><div class="sec-head"><h2>${R(d.process.title)}</h2></div>
    <div class="steps4 n${d.process.items.length}">${d.process.items.map((x, i) => `<div><span class="n cap">${t.step} ${i + 1}</span><h3>${R(x.t)}</h3><p>${R(x.p)}</p></div>`).join("")}</div><script>(function(){var g=document.currentScript.previousElementSibling;if(!g||!("IntersectionObserver" in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){var c=e.target.classList;if(e.isIntersecting){c.add("on");c.remove("past")}else{c.remove("on");c.toggle("past",e.boundingClientRect.top<innerHeight/2)}})},{rootMargin:"-49.5% 0px -49.5% 0px"});[].forEach.call(g.children,function(c){io.observe(c)})})()</script></section>
`;
  if (work.length) h += `  <section class="sec"><div class="sec-head"><h2>${R(d.work.title)}</h2>${d.work.intro ? `<p>${R(d.work.intro)}</p>` : ""}</div>
    <div class="work n${Math.min(work.length, 4)}">${work.map(id => { const p = PROJECTS[id]; return `<a class="wcard" href="${p.url}" target="_blank" rel="noopener"><span class="img"><img src="/work/${p.img}" alt="${esc(p.name)}" loading="lazy" width="900" height="675"></span><h3>${esc(p.name)}</h3><p>${esc(p[l])}</p></a>`; }).join("")}</div></section>
`;
  if (faq.length) h += `  <section class="sec"><div class="sec-head"><h2>${t.faq}</h2></div>
    <div class="faq">${faq.map(x => `<details><summary>${esc(strip(x.q))}</summary><p>${x.a}</p></details>`).join("")}</div></section>
`;
  const rel = relatedList(l, d.related, where);
  if (rel) h += `  <section class="sec"><div class="sec-head"><h2>${t.fromBlog}</h2></div>${rel}</section>
`;
  h += `</main>\n` + foot(l, d.cta ? { h2: R(d.cta.h2), p: R(d.cta.p), subject: d.cta.subject } : null);
  write(urls[l] + "index.html", h);
  if (l === "en" || !urls.en) pages.push({ urls, lastmod: maxd(...["en", "vi"].filter(x => landing[k][x]).map(x => modOf(`${k}.${x}.json`))), priority: k.startsWith("social-media-automation-for") ? "0.7" : "0.9" });
  return { title: d.title, desc: d.description, words: words(h.replace(/<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>|<script[\s\S]*?<\/script>/g, "")) };
}

/* ---------- Blog ---------- */
const CTA_LABEL = { "nail-salon-brand-marketing": { en: "Branding for nail salons", vi: "Thương hiệu cho tiệm nail" }, "restaurant-brand-marketing": { en: "Branding for restaurants", vi: "Thương hiệu cho nhà hàng" }, "vietnamese-diaspora-brand-marketing": { en: "Branding for small businesses", vi: "Thương hiệu cho doanh nghiệp nhỏ" }, "international-brand-marketing-vietnam": { en: "For brands going global", vi: "Cho thương hiệu ra quốc tế" }, "social-media-automation": { en: "AI social media automation", vi: "AI tự động hoá social media" } };
const CAT = { "nail-salon-brand-marketing": { en: "Nail salons", vi: "Tiệm nail" }, "restaurant-brand-marketing": { en: "Restaurants", vi: "Nhà hàng" }, "vietnamese-diaspora-brand-marketing": { en: "Small business", vi: "Doanh nghiệp nhỏ" }, "international-brand-marketing-vietnam": { en: "Going international", vi: "Ra quốc tế" }, "social-media-automation": { en: "Automation", vi: "Automation" } };
const BCATS = [
  { id: "automation", en: "AI Automation", vi: "AI Automation", se: "ai-automation", sv: "ai-automation", de: "Guides on marketing with AI: AI automation, SEO and GEO, content calendars, social media automation, AI assistants and chatbots for growing businesses.", dv: "Hướng dẫn marketing bằng AI: AI automation là gì, SEO và GEO, lịch nội dung AI, tự động hoá mạng xã hội, trợ lý AI và chatbot cho doanh nghiệp đang lớn." },
  { id: "brand-stories", en: "Brand stories", vi: "Câu chuyện thương hiệu", se: "brand-stories", sv: "cau-chuyen-thuong-hieu", de: "Real brand stories: how chains and growing brands built their positioning, identity and community, and what you can learn from them.", dv: "Câu chuyện thương hiệu có thật: các chuỗi và thương hiệu đang mở rộng đã định vị, xây nhận diện và cộng đồng thế nào, và bài học cho bạn." },
  { id: "process", en: "How we work", vi: "Cách làm", se: "how-we-work", sv: "cach-lam", de: "Guides on the foundations of a brand: listening, positioning, identity, reach, community and crisis communication.", dv: "Hướng dẫn về nền tảng của một thương hiệu: lắng nghe, định vị, nhận diện, phủ sóng, cộng đồng và xử lý khủng hoảng." },
  { id: "nail-salons", en: "Nail salons", vi: "Tiệm nail", se: "nail-salons", sv: "tiem-nail", de: "Guides on branding, content, social media and bookings for nail salon owners.", dv: "Hướng dẫn về thương hiệu, content, social media và lượng khách cho chủ tiệm nail." },
  { id: "restaurants", en: "Restaurants", vi: "Nhà hàng", se: "restaurants", sv: "nha-hang", de: "Guides on branding, menus, content and local marketing for restaurants, cafés and food businesses.", dv: "Hướng dẫn về thương hiệu, menu, content và marketing địa phương cho nhà hàng, quán cà phê." },
  { id: "fashion", en: "Fashion", vi: "Thời trang", se: "fashion", sv: "thoi-trang", de: "Guides on identity, storytelling, launches and content for fashion and clothing brands.", dv: "Hướng dẫn về nhận diện, câu chuyện, ra mắt và content cho thương hiệu thời trang." },
  { id: "retail", en: "Retail & e-commerce", vi: "Bán lẻ & TMĐT", se: "retail", sv: "ban-le", de: "Guides on store branding, packaging, online shops and content for retail brands.", dv: "Hướng dẫn về thương hiệu cửa hàng, bao bì, bán hàng online và content cho thương hiệu bán lẻ." },
  { id: "beauty", en: "Beauty & spa", vi: "Làm đẹp & spa", se: "beauty", sv: "lam-dep-spa", de: "Guides on branding and marketing for spas, hair and beauty salons and skincare brands.", dv: "Hướng dẫn về thương hiệu và marketing cho spa, salon tóc, tiệm làm đẹp và thương hiệu mỹ phẩm." },
  { id: "startups", en: "Startups & tech", vi: "Startup & công nghệ", se: "startups", sv: "startup-cong-nghe", de: "Guides on branding, positioning, websites and founder content for startups and tech companies.", dv: "Hướng dẫn về thương hiệu, định vị, website và content của nhà sáng lập cho startup và công ty công nghệ." },
  { id: "small-business", en: "Small business", vi: "Doanh nghiệp nhỏ", se: "small-business", sv: "doanh-nghiep-nho", de: "Guides on building a brand and marketing a small business, at home or abroad.", dv: "Hướng dẫn xây thương hiệu và làm marketing cho doanh nghiệp nhỏ, trong nước hay ở nước ngoài." },
  { id: "international", en: "Going international", vi: "Ra quốc tế", se: "international", sv: "ra-quoc-te", de: "Guides for brands entering new markets: positioning, localization and content.", dv: "Hướng dẫn cho thương hiệu bước vào thị trường mới: định vị, bản địa hoá và content." },
];
const BCAT = Object.fromEntries(BCATS.map(c => [c.id, c]));
const LANDING_CAT = { "nail-salon-brand-marketing": "nail-salons", "restaurant-brand-marketing": "restaurants", "vietnamese-diaspora-brand-marketing": "small-business", "international-brand-marketing-vietnam": "international" };
const catOf = d => (d.category && BCAT[d.category]) ? d.category : (LANDING_CAT[d.landing] || (String(d.landing).startsWith("social-media-automation") ? "automation" : "small-business"));
U.cat = (c, l) => l === "vi" ? `/vi/blog/${BCAT[c].sv}/` : `/blog/${BCAT[c].se}/`;
const usedCats = l => BCATS.filter(c => blogKeys.some(k => blog[k][l] && catOf(blog[k][l]) === c.id));
function catbar(l, current) {
  const t = T[l];
  return `<nav class="catbar" aria-label="${l === "vi" ? "Chủ đề blog" : "Blog topics"}"><div class="catbar-in">${usedCats(l).map(c => `<a href="${U.cat(c.id, l)}"${current === c.id ? ' aria-current="page"' : ""}${c.id === "automation" ? ' class="m-only"' : ""}>${esc(c[l])}</a>`).join("")}</div></nav><script>(function(){var b=document.currentScript.previousElementSibling.firstChild,a=b.querySelector("[aria-current]");if(a&&b.scrollWidth>b.clientWidth)b.scrollLeft=a.offsetLeft-b.offsetLeft-(b.clientWidth-a.offsetWidth)/2;})()</script>`;
}
const BIMG = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, "../content/blog-images.json"), "utf8")); } catch { return {}; } })();
const bimg = k => BIMG[k] && fs.existsSync(path.join(SITE, `img/blog/${k}.jpg`)) ? BIMG[k] : null;
const prow = (k, l, H = "h3") => { const d = blog[k][l]; return `<a class="prow${bimg(k) ? " has-img" : ""}" href="${U.blog(k, l)}">${bimg(k) ? `<img class="pthumb" src="/img/blog/${k}-s.jpg" width="480" height="300" alt="" loading="lazy" decoding="async">` : ""}<span class="ptxt"><${H}>${esc(d.h1)}</${H}><p>${esc(d.description || d.lead || "")}</p><time datetime="${pubOf(d)}">${fmtDate(l, pubOf(d))}</time></span></a>`; };
function renderCategory(c, l) {
  const t = T[l], C = BCAT[c], urls = { en: U.cat(c, "en"), vi: U.cat(c, "vi") }, list = blogKeys.filter(k => blog[k][l] && catOf(blog[k][l]) === c);
  if (!list.length) return;
  const name = C[l], title = l === "vi" ? `${name}: hướng dẫn thương hiệu & marketing | Bunchasake` : `${name}: branding & marketing guides | Bunchasake`;
  const desc = l === "vi" ? C.dv : C.de;
  const svc = [...Object.entries(LANDING_CAT), ["social-media-automation", "automation"]].find(([lk, cc]) => cc === c && U.landing(lk, l))?.[0];
  const ldjson = [{ "@context": "https://schema.org", "@type": "CollectionPage", name: `${name} | Bunchasake Blog`, url: ORIGIN + urls[l], inLanguage: l, description: desc, hasPart: list.map(k => ({ "@type": "BlogPosting", headline: blog[k][l].h1, url: ORIGIN + U.blog(k, l) })) }, crumbLd([[t.home, U.home(l)], [t.blog, U.blogindex(l)], [name, urls[l]]])];
  const h = head({ l, title: title.length > 65 ? `${name} | Bunchasake Blog` : title, desc, urls, ldjson, cls: "blog" }) + "\n" + nav(l, urls, "blog", c) + "\n" + catbar(l, c) + `
<main id="main">
  <div class="blog-wrap">${crumbs(l, [[t.home, U.home(l)], [t.blog, U.blogindex(l)], [name, null]])}<section class="blog-head"><h1>${esc(name)}</h1><p class="lead">${esc(desc)}</p>${svc ? `<p class="cat-svc"><a href="${U.landing(svc, l)}">${t.related}: ${esc(CTA_LABEL[svc]?.[l] || LABEL[svc][l])} <span aria-hidden="true">→</span></a></p>` : ""}</section>
  <section class="plist">${list.map(k => prow(k, l, "h2")).join("")}</section>
  </div>
</main>
` + foot(l, null);
  write(urls[l] + "index.html", h);
  if (l === "en") pages.push({ urls, lastmod: maxd(...list.map(postMod)), priority: "0.6" });
}
const fmtDate = (l, iso) => { const [y, m, d] = iso.split("-").map(Number); return l === "vi" ? `${d}/${m}/${y}` : `${d} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1]} ${y}`; };
function renderPost(k, l) {
  const d = blog[k][l], t = T[l], where = `blog/${k}.${l}`;
  const urls = Object.fromEntries(LANGS.map(x => [x, U.blog(k, x)]).filter(x => x[1]));
  let body = resolve(clean(d.body, where), l, where).replace(/<h1[^>]*>[\s\S]*?<\/h1>/gi, "");
  const toc = []; let n = 0;
  body = body.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (m, a, inner) => { const id = "s" + (++n); toc.push([id, strip(inner)]); return `<h2 id="${id}"${a.replace(/\sid="[^"]*"/, "")}>${inner}</h2>`; });
  body = body.replace(/<table/g, '<div class="table"><table').replace(/<\/table>/g, "</table></div>");
  const faq = [...body.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(m => ({ q: m[1], a: m[2] }));
  body = body.replace(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g, "<h3>$1</h3>$2");
  const lk = d.landing && landing[d.landing]?.[l] ? d.landing : null; if (d.landing && !lk) W(`${where}: landing "${d.landing}" không có`);
  const ck = catOf(d), cat = BCAT[ck][l], wc = words(body), mins = Math.max(3, Math.round(wc / (l === "vi" ? 260 : 220)));
  const bc = [[t.home, U.home(l)], [t.blog, U.blogindex(l)], [cat, U.cat(ck, l)], [d.h1, null]];
  const pub = pubOf(d), mod = maxd(pub, modOf(`${k}.${l}.html`));
  const vid = d.video ? { src: d.video, poster: d.video_poster || (bimg(k) ? `/img/blog/${k}.jpg` : "/og.png"), yt: d.video_youtube || "", dur: d.video_duration || "", date: d.video_date || pub, name: d.video_title || d.h1, desc: d.video_desc || d.description, lang: d.video_lang || l } : null;
  const ldjson = [
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: d.h1, description: d.description, inLanguage: l, datePublished: pub, dateModified: mod, mainEntityOfPage: ORIGIN + urls[l], image: ORIGIN + (bimg(k) ? `/img/blog/${k}.jpg` : "/og.png"), author: { "@type": "Organization", name: "Bunchasake", url: ORIGIN + "/" }, publisher: ORG, keywords: d.keyword, wordCount: wc },
    crumbLd([[t.home, U.home(l)], [t.blog, U.blogindex(l)], [cat, U.cat(ck, l)], [d.h1, urls[l]]]),
    ...(faq.length ? [faqLd(faq)] : []),
    ...(vid ? [{ "@context": "https://schema.org", "@type": "VideoObject", name: vid.name, description: vid.desc, thumbnailUrl: [ORIGIN + vid.poster], uploadDate: vid.date, ...(vid.dur ? { duration: vid.dur } : {}), contentUrl: ORIGIN + vid.src, ...(vid.yt ? { embedUrl: `https://www.youtube.com/embed/${vid.yt}` } : {}), inLanguage: vid.lang, publisher: { "@id": ORIGIN + "/#org" } }] : []),
  ];
  const others = blogKeys.filter(x => x !== k && blog[x][l] && catOf(blog[x][l]) === ck).concat(blogKeys.filter(x => x !== k && blog[x][l] && catOf(blog[x][l]) !== ck)).slice(0, 4);
  const h = head({ l, title: d.title.includes("Bunchasake") ? d.title : d.title, desc: d.description, urls, type: "article", ldjson, cls: "blog", image: bimg(k) ? `/img/blog/${k}.jpg` : "/og.png" }) + "\n" + nav(l, urls, "blog", ck) + "\n" + catbar(l, ck) + `
<main id="main">
  <article class="post-page">
    ${crumbs(l, bc)}
    <header class="post-head">
      <p class="kicker cap"><span class="dot" aria-hidden="true"></span>${esc(cat)}</p>
      <h1>${esc(d.h1)}</h1>
      ${d.lead ? `<p class="lead">${esc(d.lead)}</p>` : ""}
      <p class="byline">${t.byEd} · ${t.published} <time datetime="${pub}">${fmtDate(l, pub)}</time>${mod > pub ? ` · ${t.updated} <time datetime="${mod}">${fmtDate(l, mod)}</time>` : ""} · ${mins} ${t.minRead}</p>
    </header>${vid ? `
    <figure class="post-hero post-video"><video controls preload="none" playsinline poster="${vid.poster}" width="1920" height="1080"><source src="${vid.src}" type="video/mp4"></video>${vid.yt ? `<figcaption>${l === "vi" ? "Video" : "Video (in Vietnamese)"}: <a href="https://www.youtube.com/watch?v=${vid.yt}" target="_blank" rel="noopener">${esc(vid.name)}</a> · YouTube</figcaption>` : ""}</figure>` : bimg(k) ? `
    <figure class="post-hero"><img src="/img/blog/${k}.jpg" width="1600" height="900" alt="${esc(d.h1)}" fetchpriority="high"></figure>` : ""}
    <div class="post-body">
      ${d.takeaways.length ? `<div class="takeaways"><b class="cap">${t.takeaways}</b><ul>${d.takeaways.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
      ${toc.length > 2 ? `<details class="toc"><summary class="cap">${t.toc}</summary><ol>${toc.map(([id, n]) => `<li><a href="#${id}">${esc(n)}</a></li>`).join("")}</ol></details>` : ""}
      <div class="prose">${body}</div>
      <div class="cta-box"><p>${esc(d.cta || t.footP)}</p><div class="cta-row">${lk ? `<a class="btn" href="${U.landing(lk, l)}">${esc(CTA_LABEL[lk]?.[l] || LABEL[lk]?.[l] || t.related)} <span aria-hidden="true">→</span></a>` : ""}<a class="btn line" href="${mailto(d.h1)}">${t.emailUs} <span aria-hidden="true">↗</span></a></div><small>${MAIL}</small></div>
      <div class="author"><p>${t.edNote}</p></div>
      <p class="back"><a href="${U.blogindex(l)}">← ${t.all}</a></p>
    </div>
  </article>
  ${others.length ? `<section class="sec"><div class="sec-head"><h2>${t.fromBlog}</h2></div>${relatedList(l, others, where)}</section>` : ""}
</main>
` + foot(l, null);
  write(urls[l] + "index.html", h);
  if (l === "en" || !urls.en) pages.push({ urls, lastmod: postMod(k), priority: "0.6" });
  return { title: d.title, desc: d.description, words: wc, faq: faq.length, takeaways: d.takeaways.length };
}
function renderBlogIndex(l) {
  const t = T[l], urls = { en: U.blogindex("en"), vi: U.blogindex("vi") }, list = blogKeys.filter(k => blog[k][l]);
  const ldjson = [{ "@context": "https://schema.org", "@type": "Blog", name: "Bunchasake Blog", url: ORIGIN + urls[l], inLanguage: l, publisher: ORG, blogPost: list.map(k => ({ "@type": "BlogPosting", headline: blog[k][l].h1, url: ORIGIN + U.blog(k, l) })) }, crumbLd([[t.home, U.home(l)], [t.blog, urls[l]]])];
  const h = head({ l, title: t.blogTitle, desc: t.blogDesc, urls, ldjson, cls: "blog" }) + "\n" + nav(l, urls, "blog", "index") + "\n" + catbar(l, null) + `
<main id="main">
  <div class="blog-wrap">${crumbs(l, [[t.home, U.home(l)], [t.blog, null]])}<section class="blog-head"><h1>Blog</h1><p class="lead">${t.blogLead}</p></section>
  ${usedCats(l).map(C => { const g = list.filter(k => catOf(blog[k][l]) === C.id); return `<section class="plist" id="${C.se}"><h2><a href="${U.cat(C.id, l)}">${esc(C[l])}</a></h2>${g.slice(0, 6).map(k => prow(k, l)).join("")}${g.length > 6 ? `<a class="more-cat" href="${U.cat(C.id, l)}">${l === "vi" ? `Xem tất cả ${g.length} bài` : `See all ${g.length} articles`} →</a>` : ""}</section>`; }).join("")}
  </div>
  <section class="sec"><div class="sec-head"><h2>${t.moreServices}</h2></div><div class="links">${landingKeys.filter(k => landing[k][l]).map(k => `<a href="${U.landing(k, l)}"><span style="color:inherit;transform:none">${esc(LABEL[k]?.[l] || landing[k][l].kicker)}<small>${esc(landing[k][l].description)}</small></span><span aria-hidden="true">→</span></a>`).join("")}</div></section>
</main>
` + foot(l, null);
  write(urls[l] + "index.html", h);
  if (l === "en") pages.push({ urls, lastmod: maxd(...list.map(postMod)), priority: "0.7" });
}

/* ---------- Trang pháp lý (chỉ tiếng Anh) ---------- */
const COMPANY = "Impact Investments S.R.L., VAT ID IT01331310324, Via Guido Zanetti 1, 34133 Trieste (TS), Italy";
const OPERATOR = "Mora AI Business (household business), Vietnam";
const LEGAL = {
  privacy: { slug: "/privacy/", title: "Privacy policy | Bunchasake", h1: "Privacy policy", desc: "How Bunchasake handles the information you send us: what we collect, why, who processes it and how to ask us to delete it.", body: `
<p>This policy explains how Bunchasake handles personal information when you visit bunchasake.com or write to us.</p>
<h2>Who we are</h2>
<p>Bunchasake is built by ${COMPANY}, and operated by ${OPERATOR}. You can reach us at <a href="mailto:${MAIL}">${MAIL}</a>.</p>
<h2>What we collect</h2>
<ul><li><strong>What you send us.</strong> When you email us, we receive your name, email address and whatever you choose to tell us about your business.</li><li><strong>Technical data.</strong> The website has no contact forms, no advertising trackers and no analytics cookies. Like any website, the servers that deliver it receive technical data such as your IP address and browser type.</li></ul>
<h2>Why we use it</h2>
<ul><li>To reply to you and prepare for a possible project with you.</li><li>To keep the website secure and working.</li></ul>
<p>We do not sell your information or share it with third parties for their own marketing.</p>
<h2>Services that process data for us</h2>
<ul><li><strong>Cloudflare</strong> hosts the website, protects it and forwards emails sent to ${MAIL} to our mailbox.</li><li><strong>Google</strong> provides the mailbox where those emails arrive, and the web fonts used on the site, which means your browser requests the fonts from Google's servers.</li></ul>
<h2>How long we keep it</h2>
<p>We keep emails for as long as we need them to talk with you or to work on your project, and as required by law, for example for invoices.</p>
<h2>Your rights</h2>
<p>You can ask us at any time to see, correct or delete the information we hold about you, or to stop using it. Email <a href="mailto:${MAIL}">${MAIL}</a>. If you live in the European Union, you also have the right to complain to your data protection authority; in Italy that is the Garante per la protezione dei dati personali.</p>
<h2>Changes</h2>
<p>If we change this policy, we update this page and the date below.</p>` },
  terms: { slug: "/terms/", title: "Terms of service | Bunchasake", h1: "Terms of service", desc: "The basic terms for using bunchasake.com and for working with Bunchasake on a brand or automation project.", body: `
<p>These terms apply to bunchasake.com and to how a project with Bunchasake is agreed.</p>
<h2>Who we are</h2>
<p>Bunchasake is built by ${COMPANY}, and operated by ${OPERATOR}. Contact: <a href="mailto:${MAIL}">${MAIL}</a>.</p>
<h2>Using this website</h2>
<p>The articles on this website are general information to help you run and grow your business. They are not legal, tax or financial advice. Questions about laws, permits, trade marks, tax or customs should go to a qualified adviser.</p>
<p>The text, design and images on this website belong to Bunchasake or to the brands shown in our work, and may not be copied for commercial use without permission.</p>
<h2>How a project is agreed</h2>
<p>Every project starts with a conversation. After it, we send a written proposal and quote. The proposal describes the scope, the price, the timeline and the payment and cancellation terms for that project. Work starts only when you accept it, and the accepted proposal is what governs the project.</p>
<h2>Your materials and the work we create</h2>
<p>You keep the rights to everything you give us, such as your name, story, photos and existing logo. The proposal states how the rights to the work we create for you are transferred.</p>
<h2>Liability</h2>
<p>We work with care, but we cannot promise particular results such as a number of customers, followers or sales.</p>
<h2>Changes</h2>
<p>If we change these terms, we update this page and the date below.</p>` },
  refund: { slug: "/refund-policy/", title: "Refunds and cancellations | Bunchasake", h1: "Refunds and cancellations", desc: "How cancellations and refunds work for a Bunchasake project: they follow the written proposal you accept before work starts.", body: `
<p>Each Bunchasake project is quoted individually, so cancellation and refund terms are set out in the written proposal you accept before any work starts.</p>
<h2>Before you accept a proposal</h2>
<p>The first conversation and the proposal are free, and you are under no obligation to go ahead.</p>
<h2>After you accept a proposal</h2>
<p>If you want to pause or cancel a project, email <a href="mailto:${MAIL}">${MAIL}</a>. We will reply, confirm what has been delivered so far and settle the account according to the terms in your accepted proposal.</p>
<h2>Who we are</h2>
<p>Bunchasake is built by ${COMPANY}, and operated by ${OPERATOR}.</p>` },
};
function renderLegal(key) {
  const d = LEGAL[key], l = "en", urls = { en: d.slug }, t = T.en;
  const h = head({ l, title: d.title, desc: d.desc, urls, ldjson: [crumbLd([[t.home, "/"], [d.h1, d.slug]])], cls: "blog" }) + "\n" + nav(l, { en: d.slug }, "") + `
<main id="main">
  <article class="post-page">
    ${crumbs(l, [[t.home, "/"], [d.h1, null]])}
    <header class="post-head"><h1>${d.h1}</h1><p class="byline">Last updated <time datetime="${PUBLISHED}">${fmtDate(l, PUBLISHED)}</time></p></header>
    <div class="post-body"><div class="prose">${d.body}</div></div>
  </article>
</main>
` + foot(l, null);
  write(d.slug + "index.html", h);
  pages.push({ urls, lastmod: PUBLISHED, priority: "0.3" });
}
function render404() {
  const l = "en", t = T.en, urls = { en: "/404.html" };
  const h = head({ l, title: t.nfTitle, desc: "Page not found.", urls }).replace(/<link rel="canonical"[^>]*>\n/, '<meta name="robots" content="noindex">\n').replace(/<link rel="alternate"[^>]*>\n?/g, "") + "\n" + nav(l, { en: "/en/", vi: "/" }, "") + `
<main id="main"><section class="notfound"><p class="kicker cap"><span class="dot" aria-hidden="true"></span>404</p><h1>${t.nfH}</h1><p class="lead">${t.nfP}</p>
<div class="hero-cta"><a class="pill" href="/en/">${t.home}</a><a class="pill ghost" href="/blog/">${t.blog}</a><a class="pill ghost" href="/">Tiếng Việt</a></div></section></main>
` + foot(l, null);
  write("404.html", h);
}

/* ---------- Trang chủ (dựng sẵn bằng trình duyệt) ---------- */
function wrapHome(src) {
  const i = src.indexOf("\n</style>") + "\n</style>".length;
  return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n${src.slice(0, i)}\n</head>\n<body>${src.slice(i)}\n</body>\n</html>\n`;
}
async function renderHome(browser, l) {
  const src = fs.readFileSync(path.join(__dirname, "home.html"), "utf8"), urls = { en: "/en/", vi: "/" };
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; page.on("pageerror", e => errs.push(e.message));
  await page.route("**/*", r => r.request().url() === ORIGIN + "/" ? r.fulfill({ contentType: "text/html; charset=utf-8", body: wrapHome(src) }) : r.abort());
  await page.goto(ORIGIN + "/", { waitUntil: "domcontentloaded" });
  let html = await page.evaluate(lang => {
    setLang(lang);
    const de = document.documentElement; de.lang = lang; de.dataset.lang = lang;
    document.querySelectorAll("a[data-vi]").forEach(a => { if (lang === "vi") a.setAttribute("href", a.dataset.vi); a.removeAttribute("data-vi"); });
    document.querySelector(".lang").innerHTML = ["en", "vi"].map(x => `<a href="${x === "vi" ? "/" : "/en/"}" hreflang="${x}" lang="${x}"${x === lang ? ' aria-current="true"' : ""}>${x.toUpperCase()}</a>`).join("");
    document.getElementById("progress").removeAttribute("style");
    document.getElementById("nav").classList.remove("scrolled"); document.getElementById("mobileCta").classList.remove("show");
    document.querySelectorAll(".nav ul a.active").forEach(a => a.classList.remove("active"));
    return "<!doctype html>\n" + de.outerHTML + "\n";
  }, l);
  await page.close();
  if (errs.length) W(`home.${l}: lỗi JS khi dựng – ${errs.join("; ")}`);
  html = html.replace(/href="https:\/\/bunchasake\.com\//g, 'href="/').replace(/"work\//g, '"/work/').replace(/href="(favicon\.svg|favicon\.ico|apple-touch-icon\.png)"/g, 'href="/$1"');
  const stillMissing = [...html.matchAll(/href="(\/[^"#]*\/)"/g)].map(m => m[1]).filter(u => !["/", "/en/"].includes(u) && !fs.existsSync(path.join(SITE, u, "index.html")));
  [...new Set(stillMissing)].forEach(u => W(`home.${l}: liên kết ${u} chưa có trang`));
  const m = HOME[l];
  const extra = `<link rel="canonical" href="${ORIGIN}${urls[l]}">\n${alt(urls, "vi")}\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Bunchasake">\n<meta property="og:title" content="${esc(m.title)}">\n<meta property="og:description" content="${esc(m.desc)}">\n<meta property="og:url" content="${ORIGIN}${urls[l]}">\n<meta property="og:image" content="${ORIGIN}/og.png">\n<meta property="og:locale" content="${l === "vi" ? "vi_VN" : "en_US"}">\n<meta name="twitter:card" content="summary_large_image">`;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`).replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(m.desc)}">\n${extra}`);
  const services = landingKeys.filter(k => landing[k][l]).map(k => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: LABEL[k]?.[l] || k, url: ORIGIN + U.landing(k, l) } }));
  const vi_ = l === "vi";
  const PK = [["Setup", null, vi_ ? "Trả một lần, báo giá sau buổi trò chuyện: dựng hệ thống Claude và AI agent, đội của bạn tự vận hành" : "One-time fee, quoted after our call: we build a Claude and AI agent system, your team runs it"], ["Grow", 999000, vi_ ? "Đội của bạn và đội Bunchasake cùng vận hành, 6 nền tảng, báo cáo mỗi tuần" : "Your team and the Bunchasake team run it together, 6 platforms, weekly report"], ["Chain", 2500000, vi_ ? "Từ 2.500.000đ/tháng: chúng tôi làm hết, đội của bạn chỉ việc duyệt" : "From 2,500,000 VND a month: we do it all, your team just approves"]];
  const pkgs = PK.map(([n, p, d]) => ({ "@type": "Offer", name: n, description: d, url: ORIGIN + urls[l] + (vi_ ? "#goi" : "#packages"), ...(p ? { priceSpecification: { "@type": "UnitPriceSpecification", price: p, priceCurrency: "VND", unitText: "MONTH", ...(n === "Chain" ? { minPrice: p } : {}) } } : {}), itemOffered: { "@type": "Service", name: (vi_ ? "AI automation cho marketing – gói " : "AI automation for marketing – ") + n, provider: { "@id": ORIGIN + "/#org" } } }));
  const FAQ = [["Bunchasake làm gì?", "Bunchasake xây hệ thống AI automation cho marketing: tự tạo nội dung và đăng lên mạng xã hội, chatbot AI trả lời tin nhắn trên Facebook, Instagram và các nền tảng khác, chăm sóc khách cũ và xây cộng đồng thương hiệu. Đội của bạn chỉ việc duyệt.", "What does Bunchasake do?", "Bunchasake builds AI automation systems for marketing: content created and posted to social media, an AI chatbot that answers messages on Facebook, Instagram and other platforms, care for past customers and a brand community. Your team just approves."], ["Chi phí bao nhiêu?", "Có ba gói. Setup trả một lần, báo giá sau buổi trò chuyện: chúng tôi dựng hệ thống Claude và AI agent, rồi đội của bạn tự vận hành. Grow 999.000đ/tháng: đội của bạn và đội Bunchasake cùng vận hành. Chain từ 2.500.000đ/tháng: chúng tôi làm hết, đội của bạn chỉ việc duyệt. Gói theo tháng hủy bất cứ lúc nào.", "How much does it cost?", "There are three packages. Setup is a one-time fee, quoted after our call: we build a Claude and AI agent system, then your team runs it. Grow is 999,000 VND a month: your team and the Bunchasake team run it together. Chain starts at 2,500,000 VND a month: we do it all and your team just approves. Monthly packages can be cancelled any time."], ["Bunchasake đăng bài lên những nền tảng nào?", "Facebook, Instagram, TikTok, YouTube, LinkedIn và X. Cùng một nội dung được đăng lên tất cả các nền tảng bạn chọn.", "Which platforms do you post to?", "Facebook, Instagram, TikTok, YouTube, LinkedIn and X. The same content goes to every platform you choose."], ["Tôi phải làm gì?", "Bạn kể cho chúng tôi về doanh nghiệp trong một buổi trò chuyện 30 phút online, chọn gói, rồi duyệt nội dung. Phần còn lại tùy gói: tự vận hành, cùng vận hành, hoặc để chúng tôi làm hết.", "What do I have to do?", "You tell us about your business in a 30-minute online call, choose a package, then approve the content. The rest depends on the package: run it yourself, run it together, or let us do it all."], ["Chatbot trả lời tin nhắn đã có chưa?", "Có. Cả ba cỗ máy đều đang nhận khách: mạng xã hội, tin nhắn và chăm sóc khách hàng với chatbot AI trả lời 24/7, và cộng đồng thương hiệu. Bạn có thể bắt đầu với một cỗ máy rồi thêm dần.", "Is the messaging chatbot available yet?", "Yes. All three machines are taking clients: social media, messages and customer care with an AI chatbot that answers 24/7, and brand community. You can start with one machine and add the others later."], ["Bunchasake dùng công cụ AI nào?", "Chúng tôi dùng Claude để viết nội dung theo giọng thương hiệu của bạn, các công cụ tạo ảnh và video bằng AI, và Morapost để lên lịch và đăng bài lên mạng xã hội.", "Which AI tools does Bunchasake use?", "We use Claude to write content in your brand voice, AI image and video tools, and Morapost to schedule and publish posts to social media."], ["Bunchasake làm việc ở đâu, bằng ngôn ngữ nào?", "Đội của chúng tôi làm việc giữa Việt Nam và Ý, online với khách ở mọi nơi, bằng tiếng Việt và tiếng Anh.", "Where is Bunchasake based, and in which languages do you work?", "Our team works between Vietnam and Italy, online with clients anywhere, in Vietnamese and English."]];
  const faqPage = { "@type": "FAQPage", "@id": ORIGIN + urls[l] + "#faq", inLanguage: l, mainEntity: FAQ.map(x => ({ "@type": "Question", name: vi_ ? x[0] : x[2], acceptedAnswer: { "@type": "Answer", text: vi_ ? x[1] : x[3] } })) };
  const graph = { "@context": "https://schema.org", "@graph": [{ ...ORG, hasOfferCatalog: { "@type": "OfferCatalog", name: vi_ ? "Gói AI automation" : "AI automation packages", itemListElement: [...pkgs, ...services] } }, { "@type": "WebSite", "@id": ORIGIN + "/#website", url: ORIGIN + "/", name: "Bunchasake", inLanguage: ["en", "vi"], publisher: { "@id": ORIGIN + "/#org" } }, faqPage] };
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ld(graph));
  html = html.replace(/const EN = \{\n[\s\S]*?\n\};/, "const EN = {};").replace(/const EN_ATTR = \{\n[\s\S]*?\n\};/, "const EN_ATTR = {};");   /* trang dựng sẵn không dùng từ điển: bỏ để HTML nhẹ hơn */
  if (l === "en") html = enAnchors(html);
  write(urls[l] + "index.html", html);
  if (l === "en") pages.unshift({ urls, lastmod: modOf("home.html"), priority: "1.0", xd: "vi" });
}

/* ---------- Tệp cho máy tìm kiếm & AI ---------- */
function writeMeta() {
  const sm = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` + pages.flatMap(p => LANGS.filter(l => p.urls[l]).map(l => `  <url><loc>${ORIGIN}${p.urls[l]}</loc><lastmod>${p.lastmod}</lastmod><priority>${p.priority}</priority>${LANGS.filter(x => p.urls[x]).map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${ORIGIN}${p.urls[x]}"/>`).join("")}${p.urls[p.xd || "en"] ? `<xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${p.urls[p.xd || "en"]}"/>` : ""}</url>`)).join("\n") + `\n</urlset>\n`;
  write("sitemap.xml", sm);
  const bots = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "DuckDuckBot", "Amazonbot", "meta-externalagent", "CCBot", "Bravebot"];
  write("admin/index.html", fs.readFileSync(path.join(__dirname, "admin.html"), "utf8"));
  write("robots.txt", `# bunchasake.com – mọi công cụ tìm kiếm và trợ lý AI đều được đọc toàn bộ website (trừ /admin/)\nUser-agent: *\nAllow: /\nDisallow: /admin/\n\n${bots.map(b => `User-agent: ${b}`).join("\n")}\nAllow: /\nDisallow: /admin/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  const L = k => landing[k]?.en ? `- [${LABEL[k]?.en || k}](${ORIGIN}${U.landing(k, "en")}): ${landing[k].en.description}` : "";
  write("llms.txt", `# Bunchasake

> Bunchasake builds AI automation systems for marketing. We set up the AI that runs social media, answers customer messages and cares for loyal customers, for chains and growing companies. The client's team just approves. A team working between Vietnam and Italy, online with clients anywhere, in Vietnamese and English. Contact: ${MAIL}

Promise: "You run the business. We run your marketing."

## The three machines
- Social media (taking clients now): content created with AI in the brand voice, scheduled and posted to Facebook, Instagram, TikTok, YouTube, LinkedIn and X.
- Messages and customer care (taking clients now): an AI chatbot that answers messages 24/7 on Facebook, Instagram and other platforms, and follows up with past customers.
- Brand community (taking clients now): AI plus people, building a loyal community around the brand.

## Packages (prices in VND)
- Setup: one-time fee, quoted after a 30-minute call. We build a Claude and AI agent system for the business, train the AI in the brand voice, connect image, video and scheduling tools, and train the client's team to run it.
- Grow: 999,000 VND per month. "Your team + Bunchasake team": the two teams run it together; we monitor and fine-tune content and AI every month; 6 platforms; weekly report.
- Chain: from 2,500,000 VND per month. "We do all for you": content, images, video, scheduling and posting; built for multi-branch chains with content for each branch; the client's team just approves.
Monthly packages can be cancelled any time.

## How it works
Four steps: a 30-minute call, we build the system, a 30-day trial run, then monthly operation.

## Tools we use
Claude for writing in the brand voice, AI image and video tools, and Morapost for scheduling and publishing to social media.

## Proof
Bunchasake runs on its own system: social media posts every day across several platforms, and three SEO blog posts every week on bunchasake.com/blog.

## Services
${landingKeys.map(L).filter(Boolean).join("\n")}

## Guides
${blogKeys.filter(k => blog[k].en).map(k => `- [${blog[k].en.h1}](${ORIGIN}${U.blog(k, "en")}): ${blog[k].en.description}`).join("\n")}

## Tiếng Việt
- [Trang chủ tiếng Việt](${ORIGIN}/vi/)
${landingKeys.filter(k => landing[k].vi).map(k => `- [${LABEL[k]?.vi || k}](${ORIGIN}${U.landing(k, "vi")})`).join("\n")}
- [Blog tiếng Việt](${ORIGIN}/vi/blog/)

## Work
Brands we have worked with: ${Object.values(PROJECTS).map(p => `${p.name} (${p.en})`).join(", ")}.
`);
  write("_headers", `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/work/*\n  Cache-Control: public, max-age=604800\n/assets/*\n  Cache-Control: public, max-age=300, must-revalidate\n`);
  write("_redirects", ["/index-3d", "/index-3d.html", "/page", "/page.html", "/vi", "/vi/"].map(p => `${p} / 301`).join("\n") + "\n");   /* /vi/ là trang chủ tiếng Việt cũ; /admin là trang quản trị thật nên không chuyển hướng */
  write(INDEXNOW_KEY + ".txt", INDEXNOW_KEY + "\n");
}

/* ---------- Chạy ---------- */
(async () => {
  // dọn các trang đã dựng lần trước (giữ work/, favicon, og.png)
  for (const e of fs.readdirSync(SITE, { withFileTypes: true })) if (e.isDirectory() && !["work", "img", "video"].includes(e.name)) fs.rmSync(path.join(SITE, e.name), { recursive: true });
  fs.mkdirSync(SITE + "/assets", { recursive: true });
  fs.copyFileSync(path.join(__dirname, "lp.css"), SITE + "/assets/lp.css");
  const report = [];
  for (const k of landingKeys) for (const l of LANGS) if (landing[k][l]) report.push([`landing ${k}.${l}`, renderLanding(k, l)]);
  for (const k of blogKeys) for (const l of LANGS) if (blog[k][l]) report.push([`blog ${k}.${l}`, renderPost(k, l)]);
  for (const l of LANGS) renderBlogIndex(l);
  for (const c of BCATS) for (const l of LANGS) renderCategory(c.id, l);
  render404();
  for (const k of Object.keys(LEGAL)) renderLegal(k);
  const { chromium } = require("playwright"); const browser = await chromium.launch();
  for (const l of LANGS) await renderHome(browser, l);
  await browser.close();
  writeMeta();
  for (const [n, r] of report) { const bad = []; if (r.title.length > 62) bad.push(`title ${r.title.length} ký tự`); if (r.desc.length > 160) bad.push(`description ${r.desc.length} ký tự`); console.log(`${n.padEnd(78)} ${String(r.words).padStart(5)} từ${bad.length ? "  ⚠ " + bad.join(", ") : ""}`); }
  console.log(`\n${pages.reduce((n, p) => n + LANGS.filter(l => p.urls[l]).length, 0)} URL trong sitemap · ${landingKeys.length} landing · ${blogKeys.length} bài`);
  if (warn.length) { console.log(`\n${warn.length} cảnh báo:`); [...new Set(warn)].forEach(w => console.log(" - " + w)); process.exitCode = 2; }
})();
