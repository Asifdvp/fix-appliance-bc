# Fix Appliance — Backlog / Xatırlatmalar

Bütün səhifələr hazırdır (`specs/001`–`012`). Aşağıdakılar hələlik `#`, stub və ya default dəyərlə qalıb.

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
- [ ] Foto-lar üçün müştəriyə Telegram/email ünvanı verilməli
### Növbəti (dizayn / material / qərar)
- [ ] Mobil loqo böyüdülməsi; xidmət kartlarında şəkil böyüdülməsi + nişan yerinin götürülməsi (dizayn)
- [ ] Loyalty və "Support Our Veterans" üçün ayrıca bölmə (dizayn)
- [ ] Recent Jobs: nümunə işlər və stok foto-lar çıxarılmalı (Home, /jobs, brend, servis səhifələri) — qərar gözlənilir
- [ ] Range üçün ayrıca şəkil yoxdur (Oven ilə eyni `oven-range.png`)
- [x] Google reytinqi/rəy sayı — GBP-dən təsdiqləndi: 5.0 / 167 rəy
- [ ] Rəy mətnləri (Jessica M., David R., Sarah T.) — GBP-dəki real rəylərlə əvəz olunmalı
- [ ] Sahibkar adı/foto-su, real email, ZIP siyahısı, real foto-lar

## Placeholder kimi qalanlar (`#`) — `src/constants/index.ts`
- [ ] Sosial şəbəkə linkləri (footer) — `SOCIAL_LINKS`
- [ ] Domen (`fixappliance.com`?) — `SITE_URL` (indi `http://localhost:3000`)
- [ ] Google rəylər səhifəsi — `REVIEWS_HREF` ("View All Reviews")
- [ ] Contact səhifəsindəki rəy (feedback) formu — `src/sections/contact/submitFeedback.ts` stub-dır, heç yerə göndərmir (booking ilə eyni backend-ə qoşulacaq)
- [ ] Booking formu — `src/shared/components/booking/submitBooking.ts` hələ sorğunu heç yerə göndərmir.
      Telegram üçün yeni bot token + chat ID lazımdır (`/api/book` route yazılacaq).
      Qeyd: `.env.local`-da köhnə Margus açarları qalıb (SerpApi, Telegram) — yeniləri ilə əvəz edilməlidir.
- [ ] "Watch (1 min)" videosu — video faylı və ya linki yoxdur (indi About şəklinə scroll edir)
- [ ] ZIP yoxlaması — xidmət ZIP siyahısı yoxdur (indi istənilən 5 rəqəmli ZIP booking-ə keçir)
- [ ] Google reytinqi (5.0 / 167) — statikdir, yeni rəy gəldikcə əl ilə yenilənməlidir; SerpApi ilə canlı data (Place ID) istəsən qoşularıq
- [ ] Analytics (GA4 / GTM) — ID lazımdır

## SEO (bütün səhifələr hazır olandan sonra)
- [ ] Hər səhifədə self-referential canonical
- [ ] `sitemap.ts`, `robots.ts`
- [ ] JSON-LD schema: LocalBusiness, AggregateRating, Service
- [ ] OpenGraph / Twitter metadata, OG şəkilləri
- [ ] Hər səhifədə tək H1, meta description 140–160 simvol, bütün şəkillərdə alt (home-da artıq var)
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

## About səhifəsi — sahibkar təsdiqləməlidir (`src/content/about.ts`)
- [ ] Lisenziya / sertifikat nömrələri: EPA 608 `#608-UNV-44217`, EPA 609 `#609-MD-30981`, MD HVACR `#HVACR-71452`
- [ ] BBB A+ (2014-dən), $2M sığorta, "5 brand programs", "12,400+ repairs", "92% first visit", 2011/2015/2019/2024 tarixçəsi
- [ ] Komanda: adlar, vəzifələr, təcrübə illəri və **foto-lar** (hazırda inisiallı placeholder; 4:5 portret lazımdır)
- [ ] "$25 off" gecikmə zəmanəti, "$0 return visit" şərtləri

## Service Detail — məzmun (`src/content/service-details.ts`)
- [ ] İş və bələdçi fotoları dizaynda bütün xidmətlər üçün eyni 8 placeholder-dir (məs. soyuducu işində qabyuyan foto) — hər cihaz üçün real before/after foto lazımdır
- [ ] İş nümunələri (brend, şəhər, təsvir) real işlərlə əvəz olunmalıdır

## Blog — məzmun (`src/content/blog.ts`)
- [ ] 14 yazıdan yalnız `fridge-running-constantly` dizaynda tam məqalədir; qalan 13-ü ümumi 3 bölməli şablondur — real mətnlər yazılmalıdır
- [ ] Service Detail-dəki 27 bələdçi kartı (hər xidmətdə 3) blog yazıları deyil, `/blog/<slug>` 404 verir — ya bloga əlavə olunmalı, ya da linklər mövcud yazılara yönəldilməlidir
- [ ] Bloq örtük şəkilləri 440×240 / 512×286-dır — məqalə hero-sunda (1280px) bulanıq görünür; ən azı 1600px genişlikdə orijinallar lazımdır
- [ ] Müəlliflər (Michael Carter, James Whitaker, Daniel Brooks) About komandası ilə birlikdə təsdiqlənməlidir

## Brands — məzmun (`src/content/brands.ts`, `brand-problems.ts`, `jobs.ts`)
- [ ] Loqo yalnız 6 brend üçün var (GE, Bosch, Electrolux, Amana, Whirlpool, Sub-Zero); Thermador, Wolf, Viking, Miele, Samsung, LG, KitchenAid, Maytag, Frigidaire, InSinkErator yazı (wordmark) kimi görünür — rəsmi loqolar (icazə ilə) lazımdır
- [ ] "Factory-trained", "Genuine OEM Parts", hər brend üçün mətnlər və problem/“Same day” siyahısı sahibkar tərəfindən təsdiqlənməlidir
- [ ] Brend səhifələrindəki 12 iş (`JOB_LOG`) dizayndan götürülüb, foto-lar ümumi placeholder-dir; Wolf, Viking, Miele, LG, KitchenAid, Frigidaire üçün iş yoxdur (boş vəziyyət göstərilir)

## Recent Jobs / Job Detail — məzmun (`src/content/jobs.ts`)
- [ ] 12 işin hamısı dizayn nümunəsidir (tarix, şəhər, texnik, hissələr) — real işlərlə əvəz olunmalıdır
- [ ] Foto-lar ümumi placeholder-dir (bir neçə iş eyni şəkli paylaşır, 440×240 — hero-da bulanıq); Microwave və Disposal işlərinin fotosu yoxdur
- [ ] Home "Recent Jobs" kartları öz before/after şəkillərini saxlayır (`RECENT_JOBS`), detal səhifəsindəki qalereya isə `JOB_LOG` foto-larını göstərir — real foto-lar gələndə birləşdiriləcək

## Contact / Legal
- [ ] Privacy Policy və Terms of Service mətnləri **qaralamadır** (`src/content/legal.ts`) — sahibkar və ya hüquqşünas yoxlamalıdır (diagnostika haqqı, zəmanət şərtləri, ləğv qaydası)
- [ ] "We reply within 2 business hours", "Warranty Issues Resolved Free", diagnostika haqqının kreditə sayılması — sahibkar təsdiqləməlidir

## Dizayn / məzmun
- [ ] Recent Jobs foto-ları 440×240-dir — retina üçün daha böyük orijinallar olsa yaxşı olar
- [ ] Thermador loqosu yoxdur (GE istifadə olunur)

## Deploy
- [x] `deploy.yml`: server yolu `/var/www/fix-appliance`, pm2 adı `fix-appliance`
- [ ] Server və GitHub secrets yeni layihə üçün qurulmalıdır
