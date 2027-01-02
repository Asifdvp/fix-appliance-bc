# Fix Appliance — Backlog / Xatırlatmalar

> SEO vəziyyəti, görülən və qalan işlər, sahibə mesajlar: `docs/seo-status.md` (2026-12-13).

## SEO

- [x] Sahib (2026-12-13): 27 işin şəhərləri invoyslardan verildi — `jobs.ts` `town`, iş səhifəsində Location → Service Area kartına link, title-da şəhər (60 simvola sığanda)
- [x] ~~Sahib (2026-12-13): xidmət zonası yalnız saytdakı şəhərlərdir — yeni şəhər əlavə olunmur~~ (2026-12-23 qərarı ilə əvəz olunub: 20 şəhər, aşağıda)
- [x] Şəhər səhifələri (spec 020): Towson, Westminster, Owings Mills, Parkville, Severna Park (≥3 real iş + ≥50 axtarış/ay)
- [x] Sahib (2026-12-13): bütün brendlər + Kenmore təmir olunur, Miele yox; disposal hər brend. Miele silindi (redirect), Kenmore səhifəsi açıldı
- [x] Brend loqoları (2026-12-13): 9 loqo Margus layihəsindən (eyni boz dəst) — Samsung, LG, Maytag, Kenmore, KitchenAid, Frigidaire, Thermador, Viking, Wolf; zolaq 15 loqo, hər loqo brend səhifəsinə link
- [ ] InSinkErator loqosu (yoxdur; kartda ad yazılır)
- [x] Bələdçi 1: /blog/garbage-disposal-not-working (köhnə disposal-humming şablonu → redirect). Bələdçi 2: dishwasher-not-draining; bələdçi 3: refrigerator-not-cooling. bələdçi 4: washer-not-draining; bələdçi 5: dryer-not-heating. bələdçi 6: washer-not-spinning; bələdçi 7: ice-maker-not-working; sonra oven-not-heating, dryer-vent-cleaning, repair-or-replace (köhnə şablon URL-lər redirect). Bloqda 11 yazılmış məqalə var, şablon qalmayıb
- [x] Dizaynın nümunə rəyləri silindi (real deyildi); rəylər bölməsi Google reytinqi + profil linki göstərir. Reytinq sayı 186 (2026-12-13)
- [x] 6 real Google rəyi saytda (GBP-dən hərfi-hərfinə, Google-dakı ad, 2026-12-13); yeni rəylər üçün `src/content/reviews.ts`
- [x] 5 şablon bloq yazısı silindi (redirect /blog); ana səhifə bələdçiləri real yazılardan
- [x] Xidmət səhifələri ~830–1050 sözə, şəhər səhifələri ~690–750 sözə çatdırıldı; hər səhifənin açar söz xəritəsi (Baltimore County) əhatə olunub (spec 022)
- [x] (2026-12-13) Zəif səhifələr gücləndirildi: iş səhifələri ~372 → ~561 söz (səbəb, əlamətlər, özün nə edə bilərsən, əlaqəli linklər), 5 qısa brend, 4 qısa yazı, /brands, /service-area, /blog hub-ları; bələdçilərin sonunda xidmət/şəhər/brend linkləri; şəkillər AVIF, hero q50 — mobil Lighthouse median 94–96
- [x] Reisterstown səhifəsi: baza şəhəri istisnası, 2 real iş (2026-12-23, `specs/029-reisterstown-page`)
- [x] Pikesville, Cockeysville səhifələri: 20 əsas şəhərdə 2 real iş qaydası (2026-12-23, `specs/030-town-pages-two-jobs`)
- [ ] White Marsh (1 iş): ikinci real işdən sonra səhifə açılır (`specs/030-town-pages-two-jobs`)
- [x] `/appliance-repair-cost` bələdçisi: yalnız $79, qiymət aralığı yoxdur; necə qiymət verildiyi və real işlər (2026-12-23, `specs/032-repair-cost-guide`)
- [x] Bloq: 9 yazıya KD ≤ 40 brend və simptom bölmələri, repair-or-replace 50/50 qaydası ilə (2026-12-23, `specs/033-blog-keyword-sections`)
- [ ] Plandakı yeni bloq yazıları (təqvimə görə): Samsung 5E (2027-02-06), Samsung soyuducu (2027-02-20), cihazların ömrü (2027-03-13), Kenmore model nömrəsi (2027-03-27); LG soyuducu və LG qabyuyan brend × cihaz səhifələri
- [x] `/warranty` səhifəsi: müştərinin 8 bəndi bir yerdə, FAQ ilə; footer-dəki zəmanət sətri ora link verir (2026-12-23, `specs/031-warranty-page`)
- [x] `SITE_URL` = `https://fixappliancebc.com` (`NEXT_PUBLIC_SITE_URL` ilə dəyişir); canonical, `sitemap.ts`, `robots.ts`, OG/Twitter
- [x] JSON-LD: site-wide LocalBusiness (`sameAs` = GBP + sosial), BreadcrumbList, Service, Article — Google Rich Results Test: etibarlı
- [x] Qərarlar (2026-12-23): qiymət olaraq yalnız $79 diaqnostika göstərilir, təmir qiyməti baxışdan sonra təklif olunur (qiymət aralığı yazılmır); xidmətlər yalnız saytdakı 9-dur (microwave, dryer vent cleaning, range hood yox); xidmət ərazisi = sahibin 20 şəhərlik siyahısı (aşağıda); saytda gediş haqqı, əlavə haqq, həftə sonu haqqı barədə heç nə yazılmır (zəngdə deyilir); brendlər: hamısı, Miele yox (2026-12-13)
- [ ] **Sahib (2026-12-23): 20 əsas xidmət ərazisi, sayt və GBP-də eyni olmalıdır** (2026-12-13 "yeni şəhər əlavə olunmur" qərarını əvəz edir): Reisterstown, Owings Mills, Pikesville, Towson, Cockeysville, Lutherville, Timonium, Hunt Valley, Parkville, Perry Hall, White Marsh, Catonsville, Westminster, Eldersburg, Columbia, Ellicott City, Bel Air, Aberdeen, Severna Park, Annapolis. Ümumi ərazi: Baltimore, Carroll, Harford, Howard, Anne Arundel county-lərinin seçilmiş hissələri; yaxın yerlərə də gedirlər. Şəhər səhifələri tədricən, real işlərlə. Sayt: ✅ `SERVICE_TOWNS` 9 → 20 və 61 yerlik siyahı `/service-area`-da (spec 023, 2026-12-23). GBP (sahib yeniləyir, hələ açıq): Rosedale, Woodlawn, Baltimore County çıxır; Lutherville, White Marsh, Ellicott City, Bel Air, Aberdeen, Severna Park, Annapolis əlavə olunur
  - Sahibin tam əhatə siyahısı (2026-12-23, 61 yer; saytda limit yoxdur, GBP-də yalnız yuxarıdakı 20): **Baltimore County:** Reisterstown, Owings Mills, Pikesville, Randallstown, Windsor Mill, Woodlawn, Catonsville, Towson, Lutherville, Timonium, Cockeysville, Hunt Valley, Sparks, Phoenix, Glyndon, Upperco, Hereford, Parkville, Perry Hall, Nottingham, White Marsh, Middle River, Essex, Rosedale, Dundalk, Halethorpe, Arbutus, Kingsville. **Baltimore City:** Baltimore. **Carroll:** Westminster, Finksburg, Hampstead, Manchester, Sykesville, Eldersburg. **Howard:** Columbia, Ellicott City, Elkridge, Marriottsville, Woodstock. **Harford:** Bel Air, Fallston, Forest Hill, Joppa, Abingdon, Edgewood, Aberdeen, Havre de Grace, Belcamp, Churchville, Jarrettsville. **Anne Arundel:** Annapolis, Severna Park, Pasadena, Glen Burnie, Arnold, Millersville, Crownsville, Severn, Odenton, Hanover. Baltimore City xidmət ərazisindədir
- [ ] **Qərar (sahib): küçə ünvanı.** Hazırda sayt GBP ilə eyni tam ünvanı göstərir: footer, Contact və JSON-LD `streetAddress` (`CONTACT.address`, 2026-12-23). Müştərilər ünvana gəlmirsə, GBP-də ünvan gizlədilir (service-area business), "wheelchair" və "parking" atributları silinir; saytda yalnız Reisterstown, MD 21136 qalır (`CONTACT.street`-i JSON-LD-dən, footer və Contact-dan çıxar)
- [x] Şablon bloqlar əvvəl `noindex` idi, sonra yenidən yazıldı və ya silindi (2026-12-13); xidmət səhifələrindəki 27 ölü bələdçi linki silindi
- [x] Next.js 16.4.6, `npm audit` 0
- [x] Sahib (2026-12-12): zəmanət 180 gün standart, seçilmiş təmirlərdə 1 il (90 gün yalnız istehsalçı məhdudiyyətində, əvvəlcədən danışılır); yalnız original OEM hissələr — saytda tətbiq edildi (`WARRANTY`, `PARTS`). GBP-ni sahib özü yeniləyir
- [x] Sahib (2026-12-12): iş saatları B.e.–Şənbə 7:00–21:00, Bazar 8:00–20:00 (GBP ilə eyni) — `HOURS` və JSON-LD yeniləndi
- [x] Küçə ünvanı: GBP-yə toxunmuruq (2026-12-13); saytda yalnız şəhər/ZIP
- [x] Ana səhifə (2026-12-13): H1 "Reliable Appliance Repair in Baltimore County", 8/8 açar söz, 1260 söz; xidmət kartlarının başlığı xidmət səhifəsinə link
- [x] "Licensed & Insured": lisenziya var, qalır (RTH, 2026-12-13)
- [x] 27 işin şəhərləri sahibdən gəldi (2026-12-13)
- [ ] Sahibdən: işlərin tarixləri (istəyə bağlı; Article/`datePublished` üçün)
- [x] (2026-12-28: 11 yazı açılış gününə çəkildi) **Açılışdan əvvəl: bloq tarixləri.** Yazılarda indi 17 noyabr – 22 dekabr 2026 tarixləri var (sahibin istəyi, 2026-12-24), sayt isə hələ yayımda deyil. Google-a görə görünən tarix və `datePublished` səhifənin real yayım və ya yenilənmə günü olmalıdır, gələcək tarix olmaz. Açılış günü hər yazının `date`-i açılış gününə (və ya ondan sonrakı real yayım gününə) çəkilir; sonra yeni yazılar real günü ilə, hər 1–2 həftədən bir
- [x] Brend səhifələri (spec 021): hamısı unikal mətn; Wolf → Sub-Zero & Wolf; Kenmore əlavə, Miele silindi
- [ ] GA4 ID və key event-lər (telefon, WhatsApp, forma)
- [ ] **Canlı Google reytinqi (2026-12-24):** kod hazırdır (`src/shared/lib/google-rating.ts`, SerpApi `google_maps`, `data_cid`). Hosting-də `SERPAPI_API_KEY` mühit dəyişəni verilməlidir (kodda və çatda yox). Səhifələr gündə ən çox bir dəfə yenilənir (`revalidate = 86400`, ayda ~30 sorğu, pulsuz plan 250). Açar yoxdursa və ya sorğu alınmırsa sayt `RATING`-dəki yoxlanmış rəqəmi göstərir və server logunda `[google-rating]` xəbərdarlığı çıxır. Real açarla yoxlandı (2026-12-24): `data_cid` işləyir, cavab 5.0 / 193. Ofis şəbəkəsində Node SerpApi-yə qoşula bilmir (HTTPS "Offices_Decryption_CERT" ilə yoxlanır), ona görə lokal dev ehtiyat rəqəmi göstərə bilər; hosting-də bu problem yoxdur
- [x] **Deploy öncəsi audit (2026-12-27):**
  - Təhlükəsizlik header-ləri (`next.config.ts`): CSP, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy; `X-Powered-By` söndürüldü. 83 səhifədə CSP heç nəyi bloklamır. HSTS nginx-də olacaq.
  - Brend səhifələri: title-dakı cihazın kartı (LG quruducu, Whirlpool soyuducu və s.) birinci gəlir, xidmət səhifəsinə link verir. Xidmət səhifələrində "Brands we repair" altında "Plus every other major brand, except Miele".
  - Xidmət səhifələri, /services və /about başlıq altında hər səhifəyə ayrıca yazılmış giriş cümləsi ilə açılır (kim, harada, real iş, $79). Təkrarlanan $79 cümləsi xidmət bələdçilərindən silindi.
  - Bloq: görünən breadcrumb JSON-LD ilə eynidir (Home > Blog > yazının adı); Article schema-da author və publisher ad və loqo ilə.
  - Öz işi olmayan brendlər (Bosch, KitchenAid, Frigidaire, Kenmore, Amana, Thermador, InSinkErator): başqa brendlərin 4 iş kartı çıxarıldı; Amana, Thermador, Bosch və InSinkErator-a brendə aid mətn əlavə olundu (model nömrəsi, E15, Star burner, Badger/Evolution).
  - Fakt düzəlişləri: dryer thermal fuse (Whirlpool tipli elektrik dryer-lərdə fuse mühərriki kəsir, dryer işə düşmür; istilik olmaması = element, thermal cutoff, thermostat), Samsung izahı (buz fresh food evaporator-undadır), `legal.ts` "our team" → "us", job-13 və job-26 yalnız fotoda görünənə endirildi.
  - Hamısı `specs/027-keyword-titles` "Follow-up" bölməsində.
- [ ] Sahibdən təsdiq (istəyə bağlı): job-13 (Whirlpool dryer, "isitmirdi") və job-26 (Severna Park, kabinetdə lint) — mətn fotolara əsaslanır
- [x] Müştərinin rəyi (2026-12-23), zəmanət və şərtlər (spec 025): 180 gün / 1 il, hissə və iş əhatə olunur, əlaqəsiz sonrakı nasazlıqlar, tıxanmadan sonra təkrar tıxanma və sui-istifadə əhatə olunmur, müraciətə 3 iş günü ərzində baxılır, müddət invoysda yazılır, müştərinin gətirdiyi hissə taxılmır, $79 təsdiqdə çıxılır, imtinada yalnız $79 ödənilir — `WARRANTY`, `PARTS`, `FEE_TERMS` (constants) → Terms, About, Home FAQ

Bütün səhifələr hazırdır (`specs/001`–`018`). Aşağıdakılar hələlik `#`, stub və ya default dəyərlə qalıb.

## Real Recent Jobs (2026-12-12, `specs/018-real-recent-jobs`)
- [x] 27 real iş: müştəri qeydləri + foto (WebP, `public/images/jobs/<slug>/`); SEO mətnləri `seo-content-writer` agentləri ilə yazıldı, qeydlərlə fakt-fakt yoxlandı
- [x] Hər iş: h1, title, 135–160 simvolluq description, OpenGraph, qalereya (mərhələ teqi + alt mətn), problem → diaqnoz → təmir, hissələr, ev sahibinə məsləhət
- [x] `/jobs`-da cihaz filtri; Home, servis və brend səhifələri real işləri göstərir; dizayn nümunə işləri, `RECENT_JOBS` və istifadəsiz fotolar silindi
- [x] Hər işin şəhəri sahibdən gəldi (2026-12-13); tarixlər hələ gizlidir (`date` sahəsi hazırdır)
- [ ] **Müştəri (mesaj göndərildi 2026-12-13, mətn `docs/seo-status.md`-də):** gözləyən 7 iş — job-05, job-23 (qeyd yoxdur); job-12 (Maytag quruducu, lint + yanmış naqil), job-21 (KitchenAid F1E0/F2E1), job-24 (Frigidaire panel), job-31 (Samsung soba), job-32 (LG Er FF) — nə təmir olunub? Fotolar `public/images/jobs/job-XX/`-dadır
- [ ] **Təsdiq:** job-34 (Samsung FlexWash) öz qeydi yoxdur — mətn job-29-un "drain filter blockages" qeydinə və fotolara əsaslanır; job-15, job-22 təmiri fotodan götürülüb (buz təmizləndi; yeni klapan qutuda)
- [ ] Domen gələndə: iş səhifələrinə canonical, OG şəkil (cover), BreadcrumbList JSON-LD

## Service Area səhifəsi (2026-11-30, `specs/017-service-area-page`)
- [x] `/service-area`: hero, şəhər kartları (ZIP, county, kart booking-i açır), 9 xidmət linki, "Don’t See Your Town?", FAQ
- [x] Header, footer və Home bölməsindəki "View Full Service Area" bura aparır
- [x] SEO: title, 158 simvolluq description, OpenGraph, LocalBusiness JSON-LD (9 şəhər + 5 county `areaServed`, küçə ünvanı yoxdur), h1 → h2 → h3
- [x] Export-dakı nümunə şəhərlər və köhnə faktlar ("90-Day Warranty", "$79 generally") götürülmədi
- [ ] ZIP-lər USPS-in şəhər ZIP-ləridir; müştəri dəqiq ZIP siyahısı versə yenilənəcək
- [ ] SEO (agent review): hər şəhər üçün bir real yerli detal (müştəridən) — indi 8 kartda eyni şablon cümlə var
- [x] SEO: servis səhifələrinin mətnində `/service-area`-ya bir kontekst linki ("…across our service area")
- [x] SEO: Home title-ı template ilə uyğunlaşdırmaq (`src/app/page.tsx`); domen gələndə LocalBusiness JSON-LD-ni layout/Home-a köçürmək, `sameAs` = Google Business Profile
- [x] Domen gələndə: canonical, OG URL/şəkil, `sitemap.ts`, `robots.ts`, BreadcrumbList və JSON-LD-də `url` / `@id`

## Home — Service Area + Google xəritə (2026-11-30, `specs/016-home-service-area-map`)
- [x] Yeni export-lar köhnələrlə sətir-sətir müqayisə olundu: yalnız Service Area bölməsi, header və footer dəyişib
- [x] Bir kart: mətn + şəhərlər solda, Google xəritə sağda (mobildə yuxarıda); ZIP yoxlama kartı silindi
- [x] Xəritə: `@vis.gl/react-google-maps` — hər şəhərə marker, Reisterstown-a böyük pin; skript yalnız bölməyə yaxınlaşanda yüklənir
- [x] Header-də "Service Area" linki (`lg`–`xl` arası telefon düyməsi gizlənir, nömrə top bar-da qalır)
- [x] ~~**Google Maps API açarı**~~ və ~~**Google/Leaflet qərarı**~~ — 2026-12-24: hələlik pulsuz variant seçildi (istifadəçi qərarı). Xəritə Leaflet + OpenStreetMap-dir: açar və kart lazım deyil, 20 şəhərə nöqtə, Reisterstown-a böyük pin, siyahıdan şəhərə basanda xəritə ora uçur və şəhərin kartı açılır (səhifəsi olan şəhərdə səhifəyə link). `@vis.gl/react-google-maps` və `NEXT_PUBLIC_GOOGLE_MAPS_*` silindi. Google xəritəsinə qayıtmaq lazım olsa: Maps JavaScript API açarı + Map ID, ayda 10,000 yüklənmə pulsuz, billing hesabı (kart) tələb olunur
- [ ] OpenStreetMap kafel siyasəti: kiçik sayt üçün pulsuzdur, amma zəmanət (SLA) yoxdur və kredit yazısı xəritədə görünməlidir (görünür). Trafik çox artsa, pulsuz limitli kafel provayderinə keçmək (MapTiler, Stadia) — kodda yalnız `TILES` dəyişir
- [ ] **Google Business Profile linki** → `GOOGLE_PROFILE_HREF`; hələlik çip Google Maps-də biznes adını axtarır. Profil ünvan göstərirmi, yoxsa yalnız xidmət ərazisi?
- [x] **Service Area səhifəsi:** export gəldi, quruldu (`specs/017`); "View Full Service Area" geri qaytarıldı
- [ ] Export-dakı nümunə şəhərlər (Randallstown, Catonsville, Lutherville-Timonium) götürülmədi — müştərinin siyahısı qaldı

## Müştəri düzəlişləri — noyabr (2026-11-08, `specs/015-client-revisions-nov`)
- [x] Hero və About: "Licensed & Insured" — "Locally Owned"-dan sonra (müştəri məcburi istədi)
- [x] Yeni xidmət şəkilləri: fonu şəffaf edildi, 640px; Range və Oven fərqli şəkil; Ice Maker — soyuducudakı buz qurğusu
- [x] 27 problem etiketi və soyuducu sətri: "Residential Refrigerator & Freezer Diagnostics and Repair"
- [x] "$79 Service Call Fee — Fully Credited Toward Your Repair When Approved" (booking pəncərəsi, Home perk, FAQ/Terms/About)
- [x] Rəylərdə stok avatarlar silindi, yerinə baş hərflər
- [x] "Our Technicians", "Our Team" və bənzər korporativ ifadələr bütün saytdan çıxarıldı (2026-11-30); qayda dizayn sisteminin Voice bölməsinə yazıldı. Yalnız nümunə rəydə ("The technician was on time") qalır — real Google rəyləri ilə əvəzlənəcək
- [ ] **Dizayner:** mobil xidmət kartında şəkli böyütmək, boşluğu azaltmaq (#2)
- [ ] **Dizayner:** "Special Discount Available for Online Bookings — Call Us for Details!" — "Book a Repair" yanında (#6)
- [x] **Dizayner:** xəritə bölməsinin görünüşü (#4) — gəldi, quruldu (2026-11-30)
- [ ] **Dizayner:** Recent Jobs şəkil layout-u və retuş (#5)
- [x] Real Google rəyləri + GBP linki (`reviews.ts`, `REVIEWS_HREF`, 2026-12-13) (#3)
- [x] Real Google xəritə (#4) — `specs/016`; açar və profil linki yuxarıda
- [ ] **Müştəri:** iş şəkilləri (Google Drive / Dropbox qovluğu, orijinal keyfiyyət) (#5); yeni üsluba uyğun garbage disposal şəkli

## About dizayn yeniləməsi (2026-11-06, `specs/014-about-design-update`)
- [x] Yeni sıra: hero, statistika, hekayə, dəyərlər, sertifikat, zəmanət, proqramlar, rəylər, FAQ
- [x] Yeni: tünd dəyərlər bölməsi, Veterans + Loyalty bölməsi (`/about#giving-back`), kompakt rəylər (inisiallarla)
- [x] Silindi: "How we work" timeline, müqayisə/Mission bölmələri, $79 statistikası (mətndə qalır)
- [x] Export-dakı "Licensed & Insured", "90 days", "115+" götürülmədi — müştərinin son email-i əsasdır
- [ ] **Sahibkar:** ad, foto, bir neçə cümlə → `OWNER` (`src/content/about.ts`). Boş olanda kart gizlidir, yerində şirkət şəkli var
- [ ] **Foto:** xidmət maşını + alətlər → `STORY.gallery`. Boş olanda görünmür
- [ ] Dizayndakı "Reliability — We show up when we say we will" götürülmədi (dəqiq gəliş vədi); müştəri istəsə əlavə olunar
- [ ] Müştəri təsdiqləməli: "zəng edəndə birbaşa təmir edən adamla danışırsınız" ifadəsi; zəmanət (dizayn 90 gün, email 90 gün – 1 il). Licensed & Insured — müştəri geri qaytarmağı istədi (2026-11-08), edildi

## Home dizayn yeniləməsi (2026-11-05, `specs/013-home-design-update`)
- [x] Yeni export-lar (`fix-appliance/home/`) köhnə export-larla və canlı səhifə ilə müqayisə olundu (1440 / 768 / 390)
- [x] Şəkillər: export-dakı 29 + 25 faylın hamısı `public/images`-dəkilərlə eynidir — yeni şəkil yoxdur
- [x] Xidmət kartları: nişan sırası tam götürüldü (şəkil kartın ilk elementidir)
- [x] Yeni "Support Our Veterans" + "Customer Loyalty Program" bölməsi (About-dan sonra, About səhifəsinə link)
- [x] Recent Jobs (desktop): "View Job Details" götürüldü (mobildə qalır, `/jobs` səhifəsində dəyişməyib)
- [x] Footer: sosial ikonlar, "How It Works", "Built with ♥" götürüldü; 9 xidmət; düymə "Call to Schedule a Repair"; 4 bərabər sütun; link addımı 26px
- [x] A11y: About statistika qeydlərinin kontrastı düzəldildi (4.37 → 7:1)
- [ ] Header: yeni export-da "Services" dropdown oxu yoxdur — dropdown saxlanıldı, müştəri ilə dəqiqləşdirilməli
- [x] Loqo və header böyüdüldü (2026-11-06): header 84px / `sm`-dən 100px, loqo 113×76 / 137×92, yuxarı-aşağı 4px boşluq
- [ ] Kart şəkilləri: mobil böyütmə dizaynerə verildi (bax noyabr düzəlişləri, #2)
- [ ] WhatsApp düyməsi: ağ mətn `#25d366` üzərində 1.98:1 kontrast (WCAG 1.4.3) — dizayn rəngidir, müştəri ilə razılaşdırılmalı
- [ ] Mobil export bölməni Recent Jobs-dan sonra qoyur, desktop isə About-dan sonra — desktop qaydası tətbiq olundu

## Müştəri düzəlişləri (2026-10-30)
### Mətn düzəlişləri
- [x] Şirkət adı: `SITE_NAME` = "Fix Appliance Baltimore County" (title, footer, legal)
- [x] Hero: yerli şirkət, dürüst xidmət, "Same-day appointments when available", 5 county
- [x] EPA 609, "Universal", "Master", "factory-trained", "OEM" iddiaları bütün saytdan silindi; yalnız EPA 608 (Type I & II)
- [x] Zəmanət hər yerdə vahid: `WARRANTY` (constants) — Home, About, Services, servis FAQ-ları, booking, FAQ, Footer, Terms
- [x] 4 addım: müştərinin mətnləri; ETA/30 dəq/1 il/"like new" vədləri silindi
- [x] Xidmətlər: 9 xidmət, Microwave silindi (səhifə, booking, brend, iş, bloq yazısı), Range və Oven ayrıldı (`/services/range` yeni), Ice Maker yalnız soyuducuya daxili
- [x] "Most Requested", "Same Day Fix" nişanları datadan silindi
- [x] About: uydurma rəqəmlər, tarixçə, komanda, lisenziya nömrələri, BBB, sığorta məbləği silindi; yeni başlıq, mətn, dəyərlər, 3 real sertifikat
- [x] $79 diagnostika haqqı (FAQ, About, booking, Terms); qaz sızması xəbərdarlığı (Contact, FAQ, Terms, Range səhifəsi)
- [x] Loyalty və Veterans proqramları — FAQ və About-da mətn kimi (ayrıca bölmə dizayn mərhələsində)
- [x] Xidmət ərazisi: 5 county, prioritet şəhərlər; ZIP mətni "instant"/"15 dəqiqə" vədsiz
- [x] `info@fixappliance.com` silindi (footer, contact, legal)
- [x] "Verified reviews" silindi; "View All Reviews" GBP linki gələnə qədər gizlidir
- [x] Bloq müəllifləri və iş qeydlərindəki uydurma texnik adları → "Fix Appliance" komandası
### Müştəri email-i (2026-10-30, ikinci tur)
- [x] About: isti, şəxsi ton — yeni hero lead, Our Story (4 abzas), "How we work", Mission ("pul deyil, müştəri məmnuniyyəti")
- [x] "What Sets Us Apart": rəqib müqayisə cədvəli silindi → 5 dəyər kartı (dürüst tövsiyə, şəffaf qiymət, hörmətli ünsiyyət, keyfiyyət, zəmanət)
- [x] Sertifikat: yalnız EPA 608 — "Licensed & Insured" bütün saytdan silindi (trust chip-lər, perks, FAQ, metadata)
- [x] Zəmanət: "90-Day to 1-Year Warranty" + zəmanət təmiri pulsuzdur (hər yerdə `WARRANTY`)
- [x] $79: təsdiqlənən təmirdə tam çıxılır, əlavə ödəniş deyil — "Free diagnostics with repair"
- [x] Sealed-system təmiri soyuducu səhifəsində, kartda və FAQ-da açıq yazıldı
- [ ] Blog kateqoriya filtri (cihaz növünə görə) — müştəri təklifi, istəyə bağlı
- [x] Fotolar booking formunda yüklənir (3-ə qədər, hər biri ≤ 3 MB, brauzerdə kiçildilir) və sorğu ilə Telegram-a gedir (spec 026; 2026-12-27: 5 → 3 foto, server gələn baytları sayır, booking ≤ 10 MB, feedback ≤ 64 KB)
### Növbəti (dizayn / material / qərar)
- [ ] Xidmət kartlarında şəkil böyüdülməsi (yuxarıdakı Home dizayn yeniləməsinə bax)
- [x] Xidmət kartlarında nişan yerinin götürülməsi (2026-11-05)
- [x] Loyalty və "Support Our Veterans" üçün ayrıca bölmə — Home-da (2026-11-05)
- [ ] Recent Jobs: nümunə işlər və stok foto-lar çıxarılmalı (Home, /jobs, brend, servis səhifələri) — qərar gözlənilir
- [ ] Range üçün ayrıca şəkil yoxdur (Oven ilə eyni `oven-range.png`)
- [x] Google reytinqi/rəy sayı — GBP-dən təsdiqləndi: 5.0 / 167 rəy
- [x] Nümunə rəylər silindi, 6 real Google rəyi (2026-12-13)
- [ ] Sahibkar adı/foto-su, real email, ZIP siyahısı, real foto-lar

## Placeholder kimi qalanlar (`#`) — `src/constants/index.ts`
- [x] Sosial şəbəkə linkləri — yeni footer dizaynında sosial sıra yoxdur, `SOCIAL_LINKS` silindi (real profillər olsa geri əlavə oluna bilər)
- [x] Domen: `SITE_URL` = `https://fixappliancebc.com` (2026-12-12)
- [x] Google rəylər səhifəsi — `REVIEWS_HREF` = GBP linki (2026-12-13)
- [x] Contact səhifəsindəki rəy (feedback) formu → `/api/feedback` → Telegram (spec 026)
- [x] Booking formu → `/api/book` → Telegram: mesaj + fotolar reply kimi; honeypot, IP üzrə limit (10 dəq-də 5), server yoxlaması (spec 026)
- [ ] **Deploy:** hosting-də `TELEGRAM_BOT_TOKEN` və `TELEGRAM_CHAT_ID` (`.env.example`-da təlimat). Onlarsız production-da forma xəta göstərir və sorğu server log-una yazılır
- [ ] **Deploy:** saytın qarşısında proxy (nginx, Vercel və s.) `X-Forwarded-For`-a ziyarətçinin IP-sini əlavə etməlidir: formaların limiti (10 dəqiqədə 5 sorğu) sonuncu girişə baxır. Proxy olmadan limit etibarlı işləmir
      Qeyd: `.env.local`-da köhnə Margus açarları qalıb (SerpApi, Telegram) — yeniləri ilə əvəz edilməlidir.
- [ ] "Watch (1 min)" videosu — video faylı və ya linki yoxdur (indi About şəklinə scroll edir)
- [x] ZIP yoxlaması — yeni dizaynda kart silindi (2026-11-30); ZIP yalnız booking formunda soruşulur
- [ ] Google reytinqi (5.0 / 167) — statikdir, yeni rəy gəldikcə əl ilə yenilənməlidir; SerpApi ilə canlı data (Place ID) istəsən qoşularıq
- [ ] Analytics (GA4 / GTM) — ID lazımdır

## SEO (bütün səhifələr hazır olandan sonra)
- [x] Hər səhifədə self-referential canonical
- [x] `sitemap.ts`, `robots.ts`
- [x] JSON-LD schema: LocalBusiness, Service, BreadcrumbList, Article (2026-12-12)
- [x] OpenGraph / Twitter metadata, OG şəkilləri
- [x] Hər səhifədə tək H1, description 110–158 simvol, şəkillərdə alt — crawl audit 77 səhifə (2026-12-13)
- [ ] http/www → https non-www 301 redirect

## Digər səhifələr (hər biri ayrıca spec-kit feature)
- [x] About (`specs/002-about-page`)
- [x] Services (`specs/003-services-page`)
- [x] Service Detail — 9 səhifə `/services/<slug>` (`specs/004-service-detail`)
- [x] Blog — 14 yazı `/blog` (`specs/005-blog-page`)
- [x] Blog Post — 14 məqalə `/blog/<slug>` (`specs/006-blog-post`)
- [x] Brands — 16 brend `/brands` (`specs/007-brands-page`)
- [x] Brand Detail — 16 səhifə `/brands/<slug>` (`specs/008-brand-detail`)
- [x] Recent Jobs — 12 iş `/jobs` (`specs/009-recent-jobs`)
- [x] Job Detail — 12 səhifə `/jobs/<slug>` (`specs/010-job-detail`)
- [x] Contact `/contact` (`specs/011-contact-page`)
- [x] Privacy Policy + Terms of Service (`specs/012-legal-pages`) — dizayn yox idi, design system ilə quruldu
- [x] Service Area `/service-area` (`specs/017-service-area-page`)

## Service Detail — məzmun (`src/content/service-details.ts`)
- [ ] İş və bələdçi fotoları dizaynda bütün xidmətlər üçün eyni 8 placeholder-dir (məs. soyuducu işində qabyuyan foto) — hər cihaz üçün real before/after foto lazımdır
- [x] İş nümunələri real işlərlə əvəz olundu (`getServiceJobs`, 2026-12-12); Cooktop-un öz işi yoxdur — "Related Repair Jobs" (range) göstərir

## Blog — məzmun (`src/content/blog.ts`)
- [x] Şablon yazılar yenidən yazıldı və ya silindi — 11 tam məqalə (2026-12-13)
- [x] Ölü bələdçi linkləri silindi; 0 ölü link (2026-12-13)
- [ ] Bloq örtük şəkilləri 440×240 / 512×286-dır — məqalə hero-sunda (1280px) bulanıq görünür; ən azı 1600px genişlikdə orijinallar lazımdır
- [x] ~~Müəlliflər (Michael Carter, James Whitaker, Daniel Brooks)~~: saytda yoxdur, yazılar "Fix Appliance" adı ilə (`BYLINE`); Fred-in adı və təcrübəsi gələndə müəllif bloku ona keçə bilər

## Brands — məzmun (`src/content/brands.ts`, `brand-problems.ts`, `jobs.ts`)
- [x] 15 loqo var, yalnız InSinkErator yoxdur (2026-12-13). Köhnə qeyd: loqo yalnız 6 brend üçün var (GE, Bosch, Electrolux, Amana, Whirlpool, Sub-Zero); Thermador, Wolf, Viking, Miele, Samsung, LG, KitchenAid, Maytag, Frigidaire, InSinkErator yazı (wordmark) kimi görünür — rəsmi loqolar (icazə ilə) lazımdır
- [ ] "Factory-trained", "Genuine OEM Parts", hər brend üçün mətnlər və problem/“Same day” siyahısı sahibkar tərəfindən təsdiqlənməlidir
- [x] Brend səhifələri real işləri göstərir (2026-12-12); Thermador, Bosch, Wolf, Miele, KitchenAid, Frigidaire, Amana, InSinkErator üçün hələ dərc olunmuş iş yoxdur (boş vəziyyət)

## Recent Jobs / Job Detail — məzmun (`src/content/jobs.ts`)
- [x] Dizayn nümunə işləri real işlərlə əvəz olundu (`specs/018`)
- [x] Real iş fotoları (tam ölçü WebP)
- [x] Home kartları `JOB_LOG`-un ilk 3 işini göstərir (`RECENT_JOBS` silindi)

## Contact / Legal
- [x] (2026-12-28: sahib təsdiqlədi) Privacy Policy və Terms of Service mətnləri **qaralamadır** (`src/content/legal.ts`) — sahibkar və ya hüquqşünas yoxlamalıdır (diagnostika haqqı, zəmanət şərtləri, ləğv qaydası)
- [x] ~~"We reply within 2 business hours", "Warranty Issues Resolved Free", diagnostika haqqının kreditə sayılması — sahibkar təsdiqləməlidir~~ (müştərinin 2026-12-23 rəyi: zəmanət təmiri pulsuz, $79 təsdiqdə çıxılır; "2 business hours" saytda yoxdur)

## Dizayn / məzmun
- [ ] Recent Jobs foto-ları 440×240-dir — retina üçün daha böyük orijinallar olsa yaxşı olar
- [ ] Thermador loqosu yoxdur (GE istifadə olunur)

## Deploy
- [x] `deploy.yml`: server yolu `/var/www/fix-appliance`, pm2 adı `fix-appliance`
- [ ] Server və GitHub secrets yeni layihə üçün qurulmalıdır
- [ ] **Resend (spec 034):** `fixappliancebc.com` Resend-də təsdiqlənməlidir (DNS Cloudflare-də), GitHub secrets: `RESEND_API_KEY`, `NOTIFY_EMAIL`. Onlarsız sorğular yalnız Telegram-a gedir
- [ ] GitHub secrets: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `SERPAPI_API_KEY` (`deploy.yml`: SerpApi açarı həm build-ə, həm serverin `.env.local`-ına gedir). Google Maps secrets artıq lazım deyil (2026-12-24)
- [x] Next.js 16.4.6-ya yeniləndi, `npm audit` 0 (2026-12-12)
