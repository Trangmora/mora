# Bunchasake content brief (read fully before writing)

You are writing pages for **bunchasake.com**. A build script turns your files into static HTML, so the
file format below must be followed exactly. Write only the files you were assigned, in
`/home/user/mora/bunchasake/content/`. Do not touch any other file. Do not run git.

## 1. Who Bunchasake is (the only facts you may state about the company)

*Updated 25 Nov 2026: Bunchasake now sells AI automation for marketing. Older articles were re-angled to this; write every new page from the facts below.*

- **Bunchasake** builds AI automation systems for marketing ("AI Automation for Marketing"). Voice is always "we" / "chúng tôi" (never "I"). The founder may be named only as "Trang, founder of Mora AI" and only when an article is about one of the published videos on the YouTube channel "Trang AI".
- A team working between **Vietnam and Italy**, online with clients anywhere. Working languages: **Vietnamese and English**.
- Promise: "You run the business. We run your marketing." / "Bạn lo vận hành. AI lo marketing."
- Principle: AI does the heavy work, people approve what matters. The client's team just approves.
- Who we work with: owners of small businesses and growing chains (nail salons, restaurants, shops, spas, service businesses), in Vietnam or abroad.
- **Three machines. All three are available now ("taking clients"). Never write that any of them is "coming soon".**
  1. Social media / Mạng xã hội: AI creates posts, images and videos in the brand voice and publishes them on 6 platforms (Facebook, Instagram, TikTok, YouTube, LinkedIn, X). The client approves posts once a week.
  2. Messages and customer care / Tin nhắn và chăm sóc khách hàng: an AI chatbot answers messages 24/7 on Facebook, Instagram and other platforms, and looks after past customers. The client handles the tricky cases.
  3. Brand community / Cộng đồng thương hiệu: AI and people work together to build and keep the community of regulars. The client approves the offers.
- When we set a client up we also cover posts for the website, SEO optimisation and a weekly blog. Bunchasake itself runs on the same system.
- Tool: **Morapost**, our own platform (built by Mora AI), schedules and publishes posts to social media.
- **How it works, four steps:** (1) a 30-minute online call, (2) we build the system: train the AI in the brand voice, connect image, video and scheduling tools, (3) a 30-day trial: the client reviews, we adjust, (4) monthly operation: the system runs, we monitor and fine-tune.
- **Packages (the only prices you may state):** Setup, a one-time fee quoted after the call: we build a Claude and AI agent system and train the client's team to run it. Grow, 999,000 VND a month: the client's team and the Bunchasake team run it together, 6 platforms, a weekly report. Chain, from 2,500,000 VND a month: we do it all (content, images, video, scheduling, posting), built for multi-branch chains. Monthly packages can be cancelled any time.
- How a project starts: the client tells us what they need (the contact form on the home page or **hello@bunchasake.com**), then the 30-minute call.
- **Real work (11 brands, Vietnam and Italy).** You may name these as brands we have worked with, with their sector only:
  Chop Chop (restaurant), Borgo Villa Nemec (villa, Italy), Impact Investments (investment, Italy), Viet My Clean Home (home services, Hanoi),
  Bác Sĩ Ánh (healthcare, personal brand), Canasto de Flores (flowers, landscaping), Lạc Hồng (construction machinery), Talk2TheTop (podcast),
  NA-VI Living (hospitality), Vestra Place (coworking), Vina KTV (audio equipment).
- Every blog article ends (before the FAQ) with the section `<h2>Bunchasake giúp bạn thế nào</h2>` / `<h2>How Bunchasake helps</h2>`; copy that paragraph from a recent article such as `what-is-ai-marketing-automation` so the wording stays identical.

## 1b. Audience framing for blog articles

Blog articles speak generally to owners ("your salon", "your restaurant", "your brand"). Readers are mostly Vietnamese owners, but titles, H1, descriptions and keywords do not say "Vietnamese", and the body mentions it at most three times where it genuinely helps. See `REVISE-GENERAL.md`. Landing pages keep their current positioning.

## 2. Hard rules (a page that breaks these will be rejected)

- **Never invent facts about Bunchasake:** no client results, numbers, percentages, testimonials, prices, timelines, team size, years of experience, awards, offices, or clients in a specific country/industry beyond the list above. We have **no nail salon client** to cite. Do not write "we helped X salons".
- **Services we do NOT sell, so never promise them:** running paid ads, Google Business Profile management, influencer/KOL booking, on-location photo or video shoots. Articles may *teach* the reader how to do these things themselves; landing pages must only offer what section 1 lists.
- **No fabricated statistics or sources.** No "studies show", no "X% of customers". If you need to support a point, use reasoning or a concrete everyday example. Do not cite statistics from, or type URLs of, external websites (see "External links" in section 3 for the only outbound links allowed). The one exception: a fact you have read yourself on a source page that has an `{{ext:KEY}}` entry (a brand story source, a Google guide, a research paper) may be stated with that link, dated, and without exaggeration.
- Advice must be practical, specific and safe: correct for a small-business owner in the US, Canada, Australia or Europe. When platform features may vary or change, say so in plain words rather than guessing details.
- No keyword stuffing. Use the primary keyword in the title, H1, first paragraph and one H2, then write naturally with related phrases.
- Plain, warm, direct language. Short paragraphs. No hype words ("revolutionary", "game-changing", "unlock", "skyrocket"). No emoji. No em dashes; use commas, periods or colons.
- **Vietnamese versions are written natively, not translated line by line.** Natural Vietnamese a salon or restaurant owner abroad would speak, "bạn" for the reader, "chúng tôi" for Bunchasake. Common industry English terms may stay in English (nail, booking, Instagram, Reels, Google Business Profile, content). The VI and EN versions must cover the same sections and facts.
- Every file must be valid for its format (JSON must parse; frontmatter must follow the pattern).

## 3. Internal links

Never write URLs for our own pages. Use these placeholders; the build script resolves them per language:

- `{{home}}` home page, `{{blogindex}}` blog index, `{{work}}` the work section on the home page
- `{{mail}}` the address `mailto:hello@bunchasake.com`
- `{{landing:KEY}}` and `{{blog:KEY}}` with a KEY from the tables below

Example: `<a href="{{landing:nail-salon-brand-marketing}}">brand and marketing for nail salons</a>`.
Use descriptive anchor text (never "click here").

### Landing pages (KEY = English slug)

| KEY | Audience / primary keyword | Vietnamese slug |
|---|---|---|
| `vietnamese-diaspora-brand-marketing` | Vietnamese marketing agency for overseas businesses (pillar page for Vietnamese business owners abroad) | `marketing-doanh-nghiep-viet-o-nuoc-ngoai` |
| `nail-salon-brand-marketing` | Vietnamese marketing agency for nail salons | `marketing-tiem-nail` |
| `restaurant-brand-marketing` | Vietnamese marketing agency for restaurants | `marketing-nha-hang` |
| `international-brand-marketing-vietnam` | Vietnamese brand agency for international markets (Vietnamese brands going global) | `marketing-thuong-hieu-viet-ra-quoc-te` |
| `social-media-automation` | social media automation for small business | `tu-dong-hoa-social-media` |
| `social-media-automation-for-nail-salons` | social media automation for nail salons | `tu-dong-hoa-social-media-tiem-nail` |
| `social-media-automation-for-restaurants` | social media automation for restaurants | `tu-dong-hoa-social-media-nha-hang` |

### Blog articles (KEY = English slug)

| KEY | Primary keyword | Links to landing | Vietnamese slug |
|---|---|---|---|
| `nail-salon-social-media-content-ideas` | nail salon social media content ideas (all platforms, content pillars, weekly rhythm) | nail-salon-brand-marketing | `y-tuong-content-tiem-nail` |
| `nail-salon-instagram-content-ideas` | nail salon Instagram content ideas (Reels, carousels, Stories, highlights, bio) | nail-salon-brand-marketing | `y-tuong-content-instagram-tiem-nail` |
| `how-to-get-more-nail-clients` | how to get more nail clients / more bookings | nail-salon-brand-marketing | `cach-co-nhieu-khach-tiem-nail` |
| `google-business-profile-for-nail-salons` | Google Business Profile for nail salon | nail-salon-brand-marketing | `toi-uu-google-business-profile-tiem-nail` |
| `restaurant-instagram-content-ideas` | restaurant Instagram content ideas | restaurant-brand-marketing | `y-tuong-content-instagram-nha-hang` |
| `how-to-market-a-vietnamese-restaurant` | how to market a Vietnamese restaurant | restaurant-brand-marketing | `cach-marketing-nha-hang-viet-o-nuoc-ngoai` |
| `bilingual-marketing-for-vietnamese-businesses-abroad` | bilingual Vietnamese English marketing | vietnamese-diaspora-brand-marketing | `marketing-song-ngu-cho-doanh-nghiep-viet-o-nuoc-ngoai` |
| `how-vietnamese-business-owners-abroad-can-build-a-brand` | how to market / brand a Vietnamese business abroad | vietnamese-diaspora-brand-marketing | `xay-thuong-hieu-cho-chu-doanh-nghiep-viet-o-nuoc-ngoai` |
| `how-vietnamese-brands-can-enter-european-markets` | how Vietnamese brands can enter European markets | international-brand-marketing-vietnam | `thuong-hieu-viet-vao-thi-truong-chau-au` |
| `ai-content-calendar-for-small-business` | AI content calendar for small business | social-media-automation | `lich-noi-dung-ai-cho-doanh-nghiep-nho` |

### Blog articles, batch 2 (KEY = English slug)

| KEY | Primary keyword and scope | `landing:` value | Vietnamese slug |
|---|---|---|---|
| `how-to-reach-vietnamese-customers-overseas` | how to reach Vietnamese customers overseas / Vietnamese diaspora marketing strategy | vietnamese-diaspora-brand-marketing | `cach-tiep-can-khach-viet-o-nuoc-ngoai` |
| `working-with-a-vietnam-based-marketing-team` | how to work with a Vietnam-based marketing team while running a business abroad (time zones, briefs, approvals) | vietnamese-diaspora-brand-marketing | `lam-viec-voi-doi-marketing-o-viet-nam` |
| `marketing-for-vietnamese-business-owners-in-the-usa` | marketing for Vietnamese business owners in the USA (how to market a salon or shop without hiring a local agency) | vietnamese-diaspora-brand-marketing | `marketing-cho-chu-doanh-nghiep-viet-o-my` |
| `marketing-checklist-for-vietnamese-businesses-in-australia` | marketing checklist for Vietnamese-owned businesses in Australia | vietnamese-diaspora-brand-marketing | `checklist-marketing-doanh-nghiep-viet-o-uc` |
| `marketing-for-vietnamese-businesses-in-europe` | marketing for Vietnamese business owners in Europe incl. Italy (restaurants, shops: Instagram and Google Maps visibility, local language) | vietnamese-diaspora-brand-marketing | `marketing-doanh-nghiep-viet-o-chau-au` |
| `nail-salon-tiktok-content-ideas` | nail salon TikTok content ideas (and turning views into bookings) | nail-salon-brand-marketing | `y-tuong-video-tiktok-tiem-nail` |
| `nail-salon-content-calendar` | nail salon content calendar (a monthly plan the reader can copy) | social-media-automation-for-nail-salons | `lich-dang-bai-tiem-nail` |
| `before-and-after-nail-content` | before and after nail content that turns viewers into bookings | nail-salon-brand-marketing | `content-truoc-va-sau-tiem-nail` |
| `nail-salon-review-response-examples` | nail salon review response examples (templates for every kind of review) | nail-salon-brand-marketing | `mau-tra-loi-review-tiem-nail` |
| `nail-salon-advertising-ideas` | nail salon advertising ideas (do-it-yourself: local, low-cost, when paid ads make sense) | nail-salon-brand-marketing | `y-tuong-quang-cao-tiem-nail` |
| `nail-salon-marketing-budget` | nail salon marketing budget (how to plan it: what to spend on first, no invented benchmarks) | nail-salon-brand-marketing | `ngan-sach-marketing-tiem-nail` |
| `nail-salon-logo-and-branding` | nail salon logo and branding (name, logo, colours, menu, signage) | nail-salon-brand-marketing | `logo-va-thuong-hieu-tiem-nail` |
| `how-to-photograph-nails` | how to take nail photos with a phone (chụp ảnh nail đẹp) | nail-salon-brand-marketing | `cach-chup-anh-nail-dep` |
| `restaurant-tiktok-content-ideas` | restaurant TikTok content ideas (for Vietnamese and Asian restaurants) | restaurant-brand-marketing | `y-tuong-content-tiktok-nha-hang` |
| `restaurant-content-calendar` | restaurant content calendar (a monthly plan the reader can copy) | social-media-automation-for-restaurants | `lich-noi-dung-nha-hang` |
| `restaurant-menu-photography-tips` | restaurant menu photography tips and short videos with a phone (chụp ảnh món ăn) | restaurant-brand-marketing | `cach-chup-anh-mon-an` |
| `google-business-profile-for-restaurants` | restaurant Google Business Profile optimization / Google Maps for Vietnamese restaurants | restaurant-brand-marketing | `toi-uu-google-maps-nha-hang` |
| `restaurant-local-seo-checklist` | restaurant local SEO checklist (do-it-yourself) | restaurant-brand-marketing | `checklist-local-seo-nha-hang` |
| `local-ads-for-vietnamese-restaurants` | how to run local ads for a Vietnamese restaurant (do-it-yourself basics, when it is worth it) | restaurant-brand-marketing | `quang-cao-nha-hang-viet-o-nuoc-ngoai` |
| `restaurant-branding-guide` | restaurant branding: name, story, menu, signage (xây thương hiệu nhà hàng) | restaurant-brand-marketing | `xay-thuong-hieu-nha-hang` |
| `how-vietnamese-brands-can-enter-the-us-market` | how Vietnamese brands can enter the US market (brand and content side only) | international-brand-marketing-vietnam | `thuong-hieu-viet-vao-thi-truong-my` |
| `cross-border-marketing-localization-checklist` | cross-border marketing: what Vietnamese companies must localize before going global | international-brand-marketing-vietnam | `checklist-ban-dia-hoa-khi-ra-quoc-te` |
| `english-content-strategy-for-vietnamese-brands` | English content strategy for Vietnamese SaaS and e-commerce brands | international-brand-marketing-vietnam | `chien-luoc-content-tieng-anh-cho-thuong-hieu-viet` |
| `how-to-choose-a-vietnam-agency-for-international-marketing` | how to choose a Vietnam-based agency for international marketing (honest criteria, questions to ask) | international-brand-marketing-vietnam | `cach-chon-agency-viet-nam-lam-marketing-quoc-te` |
| `b2b-content-marketing-for-vietnamese-companies` | B2B content marketing and lead generation for Vietnamese companies targeting Europe and North America (do-it-yourself) | international-brand-marketing-vietnam | `content-b2b-cho-doanh-nghiep-viet` |
| `social-media-automation-for-brands-expanding-overseas` | social media automation for Vietnamese brands expanding overseas | social-media-automation | `tu-dong-hoa-social-media-khi-ra-nuoc-ngoai` |
| `social-media-inbox-automation` | social media inbox automation for small business (what to automate, what never to) | social-media-automation | `tu-dong-tra-loi-inbox` |
| `multichannel-social-media-posting` | Facebook Instagram TikTok automation: multichannel posting from one plan | social-media-automation | `dang-bai-da-kenh-facebook-instagram-tiktok` |
| `ai-marketing-assistant-for-small-business` | AI marketing assistant for small business (what it can and cannot do, how to brief it) | social-media-automation | `tro-ly-ai-marketing-cho-doanh-nghiep-nho` |

Batch 2 rules: every article must be clearly different from the batch 1 articles and from its neighbours (link to them instead of repeating them). Articles about ads, SEO, Google Business Profile, photography or budgets are **do-it-yourself guides**: say once, plainly, that Bunchasake does not sell that service, and never invent prices, benchmarks or percentages (teach the method for deciding instead). Legal, tax, customs and certification questions are outside every guide; tell the reader to ask a qualified adviser.

### Blog articles, batch 3 (new industries)

Each batch 3 article has an extra frontmatter line `category: <value>` placed right after `landing:`. All batch 3 articles use `landing: vietnamese-diaspora-brand-marketing` (the general brand-building service page). Write for owners in general, following section 1b (no "Vietnamese" in title, h1, description, keyword; at most 3 light mentions in the body).

| category | KEY | Primary keyword and scope | Vietnamese slug |
|---|---|---|---|
| fashion | `fashion-brand-identity` | how to build a fashion brand identity (name, logo, colours, type, look of the photos, labels and tags) | `nhan-dien-thuong-hieu-thoi-trang` |
| fashion | `clothing-brand-instagram-content-ideas` | clothing brand Instagram content ideas (drops, styling, behind the scenes, fit and fabric) | `y-tuong-content-instagram-thuong-hieu-thoi-trang` |
| fashion | `how-to-launch-a-clothing-brand` | how to launch a clothing brand, brand side only (positioning, story, first collection message, launch content); production, legal and tax go to advisers | `cach-ra-mat-thuong-hieu-quan-ao` |
| fashion | `fashion-brand-storytelling` | fashion brand storytelling (why people buy the story behind a garment, how to tell it on labels, site and social) | `ke-chuyen-thuong-hieu-thoi-trang` |
| retail | `retail-store-branding` | retail store branding (signage, window, interior, staff, bags and receipts) | `xay-thuong-hieu-cua-hang-ban-le` |
| retail | `ecommerce-brand-building` | how to build an e-commerce brand, not just an online store (positioning, product pages, unboxing, reviews, email) | `xay-thuong-hieu-thuong-mai-dien-tu` |
| retail | `packaging-design-for-small-brands` | packaging design tips for small brands (what the pack must say, materials, unboxing, consistency); legal labelling goes to advisers | `thiet-ke-bao-bi-cho-thuong-hieu-nho` |
| retail | `retail-social-media-content-ideas` | social media content ideas for retail stores and small shops | `y-tuong-content-cho-cua-hang-ban-le` |
| beauty | `spa-branding-guide` | spa branding (name, mood, treatment menu, rooms, voice, booking experience) | `xay-thuong-hieu-spa` |
| beauty | `hair-salon-social-media-content-ideas` | hair salon social media content ideas (transformations, education, stylists, booking) | `y-tuong-content-salon-toc` |
| beauty | `how-to-market-a-skincare-brand` | how to market a skincare brand (positioning, ingredients story, honest claims, content, community); product claims and regulations go to advisers | `cach-marketing-thuong-hieu-my-pham` |
| beauty | `beauty-salon-marketing-ideas` | beauty salon marketing ideas (lash, brow, waxing, makeup studios): local, low-cost, do-it-yourself | `y-tuong-marketing-tiem-lam-dep` |
| startups | `startup-branding-guide` | startup branding: what to do before your first launch (name check, positioning, minimum brand kit, landing page, voice) | `xay-thuong-hieu-cho-startup` |
| startups | `how-to-position-a-saas-product` | how to position a SaaS or software product (category, who it is for, alternatives, the one-line pitch, homepage message) | `dinh-vi-san-pham-saas` |
| startups | `startup-website-checklist` | startup website checklist (pages, message, proof, pricing page basics, speed, accessibility) | `checklist-website-startup` |
| startups | `founder-led-content-on-linkedin` | founder-led content on LinkedIn (post types, voice, rhythm, turning posts into conversations) | `content-nha-sang-lap-tren-linkedin` |

Extra outbound link keys for batch 3 (use like the others, `{{ext:KEY}}`): `fda-cosmetics` (U.S. FDA cosmetics guidance), `eu-cosmetics` (European Commission cosmetics rules), `linkedin-help` (LinkedIn Help), `wcag` (W3C Web Content Accessibility Guidelines), `pagespeed` (Google PageSpeed Insights), `etsy-sellers` (Etsy Seller Handbook), Only the keys listed in this file are valid.

### Blog articles, AI marketing (KEY = English slug)

| KEY | Primary keyword and scope | Vietnamese slug |
|---|---|---|
| `what-is-ai-marketing-automation` | what is AI marketing automation (pillar: definition, parts of the system, three machines, cost, 30-day start) | `ai-automation-cho-marketing-la-gi` |
| `generative-engine-optimization-for-small-business` | what is GEO (generative engine optimization): Google's guidance, the GEO paper, 7 things to do, self-check | `geo-la-gi` |
| `marketing-with-ai-8-steps` | marketing with AI in 8 steps (written version of the Trang AI video, with the monthly cost table) | `8-buoc-lam-marketing-bang-ai` |
| `ai-chatbot-for-customer-messages` | AI chatbot for customer messages (how it works, the knowledge document, 20 test questions, handover) | `chatbot-ai-tra-loi-tin-nhan-khach-hang` |
| `ai-customer-care-for-returning-customers` | AI customer care for past customers (6 kinds of message, permission first, who does what) | `cham-soc-khach-hang-cu-bang-ai` |
| `brand-voice-guide-for-ai` | teach AI your brand voice (one-page voice document in 7 parts, filled-in example, first ten drafts) | `day-ai-viet-dung-giong-thuong-hieu` |
| `marketing-for-multi-location-chains` | marketing for multi-location chains (two-layer model, branch profiles, approval flow, one source of truth) | `marketing-cho-chuoi-nhieu-chi-nhanh` |
| `agency-vs-in-house-vs-ai-automation` | agency vs in-house vs AI automation (comparison table, kinds of cost, 8 questions before signing) | `thue-agency-tuyen-nhan-vien-hay-ai-automation` |
| `social-media-metrics-for-small-business` | 5 social media metrics to check weekly (where to find them, review table, simple A/B test) | `chi-so-mang-xa-hoi-nen-xem-moi-tuan` |
| `learn-italian-books-brand-story` | brand story of Learn Italian Books (another project by the founder of Mora AI, always disclosed) | `cau-chuyen-thuong-hieu-learn-italian-books` |
| `marketing-for-language-teachers-with-ai` | marketing for language teachers and schools with AI | `marketing-cho-giao-vien-trung-tam-ngoai-ngu-bang-ai` |
| `doing-business-in-italy-language` | doing business in Italy as a foreigner: Italian as the first marketing step, B1 for citizenship | `kinh-doanh-o-y-tieng-y-la-buoc-marketing-dau-tien` |
| `holiday-content-plan-with-ai` | holiday content plan (Christmas, New Year, Tet 2027: 11-week calendar, what AI drafts, notice templates) | `ke-hoach-noi-dung-giang-sinh-nam-moi-tet-bang-ai` |
| `how-to-write-a-faq-page-for-small-business` | how to write an FAQ page (where questions come from, 6 groups, 30-question template, one source) | `cach-viet-trang-hoi-dap-faq` |
| `ai-marketing-rules-for-small-business` | rules for using AI in marketing (7 rules, pre-publish checklist, one-page team policy, when AI is wrong) | `nguyen-tac-dung-ai-trong-marketing` |
| `dominos-brand-story`, `heinz-brand-story`, `glossier-brand-story`, `pizza-4ps-brand-story`, `cong-ca-phe-brand-story` | real brand stories (category `brand-stories`), each with sourced facts | see the files |

Each page should link to its related landing page and to 2 or 3 genuinely related articles or pages from these tables.

### External links (blog articles only)

Each blog article should include **2 to 4 outbound links to official resources**, placed where the reader would actually want the source (for example, when you tell them to claim their Google Business Profile, link the words "Google Business Profile" to it). Never type an external URL. Use only these placeholders, written as `<a href="{{ext:KEY}}">descriptive anchor text</a>`; the build adds the real URL and opens it in a new tab:

| KEY | What it is |
|---|---|
| `gbp` | Google Business Profile (where owners claim and manage their listing) |
| `gbp-help` | Google Business Profile Help Center |
| `ig-business` | Instagram for Business |
| `ig-help` | Instagram Help Center |
| `meta-business` | Meta for Business (Facebook and Instagram business tools) |
| `tiktok-business` | TikTok for Business |
| `yelp-business` | Yelp for Business |
| `tripadvisor-owners` | Tripadvisor for owners |
| `whatsapp-business` | WhatsApp Business |
| `google-seo-guide` | Google Search Central: SEO Starter Guide |
| `google-helpful-content` | Google Search Central: creating helpful, reliable, people-first content |
| `eu-access2markets` | European Commission Access2Markets portal (rules and requirements for products entering the EU) |
| `eu-youreurope` | Your Europe Business portal (official EU guide to doing business in Europe) |
| `euipo` | EU Intellectual Property Office (EU trade marks) |
| `wipo-madrid` | WIPO Madrid System (international trade mark registration) |
| `vietrade` | Vietnam Trade Promotion Agency (VIETRADE) |
| `sba` | U.S. Small Business Administration |
| `ftc-business` | U.S. Federal Trade Commission business guidance (advertising and reviews rules) |

Do not attribute specific facts, numbers or quotes to these sources; link them as "the official place to do or read about this". Only use a link where it is genuinely relevant to the article.

Keys added for AI marketing, SEO and GEO articles (facts from these may be stated with the link, see section 2): `google-ai-guide` (Google Search Central, May 2026: optimizing your website for generative AI features on Google Search), `google-ai-features` (Google Search Central: AI features and your website), `google-ai-controls` (Google blog, June 2026: new controls and insights for website owners), `geo-paper` (the research paper "GEO: Generative Engine Optimization", KDD 2024), `sej-geo-seo` (Search Engine Journal on Google's guide), `search-console` (Google Search Console), `pagespeed`, `claude` (Claude), `apify` (Apify), `morapost` (Morapost), `youtube-8-steps` (the 8-step video on the Trang AI channel), `google-faq-changes` (Google Search Central blog, August 2023: changes to HowTo and FAQ rich results). Learn Italian Books pages (another project by the founder of Mora AI; say so in the sentence that links): `lib-home`, `lib-a1`, `lib-b1-citizenship`, `lib-best-books`, `lib-a1-grammar`. A new source needs a new entry in `EXT` in `src/build.cjs` first.

## 4. Format A: landing page

Two files per page: `content/landing/KEY.en.json` and `content/landing/KEY.vi.json`. Strict JSON, UTF-8, this shape:

```json
{
  "slug": "nail-salon-brand-marketing",
  "title": "Max 60 characters, primary keyword near the front, ends with | Bunchasake",
  "description": "Max 155 characters. What we do, for whom, in plain words.",
  "kicker": "Short label above the headline, e.g. For Vietnamese-owned nail salons",
  "h1": "Headline with the keyword idea. One part may be wrapped in <em>…</em> for the italic accent.",
  "lead": "One or two sentences under the headline.",
  "problems": { "title": "H2", "items": [ { "q": "A short line the owner would say out loud", "p": "One or two sentences that show we understand." } ] },
  "services": { "title": "H2", "intro": "One sentence.", "items": [ { "t": "Service name", "p": "One or two sentences. Only things from section 1." } ] },
  "sections": [ { "h2": "H2 with a related keyword phrase", "html": "<p>…</p><ul><li>…</li></ul>" } ],
  "process": { "title": "H2", "items": [ { "t": "Listening", "p": "What this step means for this audience." } ] },
  "work": { "title": "H2", "intro": "One honest sentence.", "items": ["chop-chop", "navi-living"] },
  "faq": [ { "q": "Question a real owner would ask", "a": "Direct answer, 1 to 3 sentences. May contain <a href=\"{{…}}\">links</a>." } ],
  "cta": { "h2": "Closing headline", "p": "One sentence.", "subject": "Email subject line" },
  "related": ["blog-key-1", "blog-key-2", "blog-key-3"]
}
```

- In the `.vi.json` file, `slug` is the Vietnamese slug from the table. All other keys stay in English, values in Vietnamese.
- `problems.items`: exactly 3. `services.items`: 4 to 6. `process.items`: exactly 6 (the six steps, named Listening/Positioning/Identity/Reach/Community/Crisis communication or Lắng nghe/Định vị/Nhận diện/Phủ sóng/Cộng đồng/Xử lý khủng hoảng). `faq`: 5 or 6. `related`: 2 to 4 blog KEYs.
- `sections`: 2 or 3 blocks of real explanatory copy, 120 to 220 words each, HTML limited to `<p> <ul> <ol> <li> <strong> <em> <a>`. This is where the page earns its ranking: explain how it works for this audience, what bilingual content means in practice, what the owner gets.
- `work.items`: 2 to 4 ids from: `chop-chop`, `borgo-villa-nemec`, `impact-investments`, `viet-my-clean-home`, `bac-si-anh`, `canasto-de-flores`, `lac-hong`, `talk2thetop`, `navi-living`, `vestra-place`, `vina-ktv`. Pick the closest sectors and say honestly in `intro` what they are (do not imply they are nail salons etc.).
- Whole page: roughly 650 to 950 words per language.
- Good FAQ topics: how working with a team in another time zone works, whether content is in English and Vietnamese, who posts (the owner's team, using the system we build), what it costs (a quote after the first conversation), what the owner needs to prepare, whether an existing logo can be kept (Refresh).

## 5. Format B: blog article

Two files per article: `content/blog/KEY.en.html` and `content/blog/KEY.vi.html`. Frontmatter between `---` lines, one `key: value` per line (no quotes needed, no line breaks inside a value), then the HTML body:

```
---
slug: nail-salon-social-media-content-ideas
title: Max 60 characters with the primary keyword
description: Max 155 characters, says what the reader will get
h1: Article headline (may differ slightly from title)
lead: One or two sentence standfirst that answers the search intent directly
keyword: the primary keyword
landing: nail-salon-brand-marketing
cta: One line inviting the reader to the related service, e.g. Want a 30-day content calendar built for your salon?
takeaway: First key point, one sentence
takeaway: Second key point
takeaway: Third key point
---
<p>Opening paragraph…</p>
<h2>…</h2>
…
<section class="faq">
<h2>Frequently asked questions</h2>
<details><summary>Question?</summary><p>Answer.</p></details>
</section>
```

- In the `.vi.html` file, `slug` is the Vietnamese slug; `landing` stays the English KEY.
- Add `category: <id>` right after `landing:` (ids: automation, brand-stories, process, nail-salons, restaurants, fashion, retail, beauty, startups, small-business, international) and `date: YYYY-MM-DD` (the day the article is first published). Dated articles are listed newest first; "last updated" dates come from git, so never type them.
- Use `landing: social-media-automation` (or the nail salon or restaurant variant) for new articles.
- An article built around a video adds `video: /video/FILE.mp4`, `video_poster:`, `video_youtube: <YouTube id>`, `video_duration: PT5M21S`, `video_date:`, `video_lang:`, `video_title:`, `video_desc:`; the template then shows the player in place of the hero image and adds VideoObject data. See `marketing-with-ai-8-steps`.
- 3 to 5 `takeaway:` lines. They are shown as a "Key takeaways" box and should be quotable, self-contained sentences.
- Body: **1,300 to 1,900 words** (per language). Allowed tags: `<p> <h2> <h3> <ul> <ol> <li> <strong> <em> <a> <table> <thead> <tbody> <tr> <th> <td> <blockquote>`, plus the FAQ `<section class="faq">` with `<details><summary>…</summary><p>…</p></details>` (4 to 6 questions, each answer one `<p>`). No `<h1>`, no images, no inline styles, no scripts.
- Structure that works: a direct answer in the first paragraph; H2 sections that each answer one question; numbered or bulleted ideas with a concrete example each (what to film, what to write in the caption, in English and, where it helps, in Vietnamese); one table or checklist the reader can copy; a short "common mistakes" section; the FAQ. A reader should be able to act on the article the same day.
- Write for the owner, not for marketers. Examples should feel real: a salon with four technicians in a strip mall, a family phở restaurant with a lunch crowd, a furniture maker in Bình Dương selling to Germany.
- Mention Bunchasake at most twice in the body, naturally, with a `{{landing:…}}` link. The template adds the CTA box and the "key takeaways" box, so do not write those in the body.

## 6. Before you finish

Re-read each file and check: format valid, lengths within range, no forbidden claims (section 2), all links are placeholders with valid KEYs, VI reads like native Vietnamese. Then reply with a short list of the files you wrote and their word counts. Nothing else is needed.
