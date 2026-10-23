# Fix Appliance — Backlog / Xatırlatmalar

Home page hazırdır (`specs/001-home-page`). Aşağıdakılar hələlik `#` və ya default dəyərlə qalıb.

## Placeholder kimi qalanlar (`#`) — `src/constants/index.ts`
- [ ] Sosial şəbəkə linkləri (footer) — `SOCIAL_LINKS`
- [ ] Domen (`fixappliance.com`?) — `SITE_URL` (indi `http://localhost:3000`)
- [ ] Google rəylər səhifəsi — `REVIEWS_HREF` ("View All Reviews")
- [ ] Booking formu — `src/shared/components/booking/submitBooking.ts` hələ sorğunu heç yerə göndərmir.
      Telegram üçün yeni bot token + chat ID lazımdır (`/api/book` route yazılacaq).
      Qeyd: `.env.local`-da köhnə Margus açarları qalıb (SerpApi, Telegram) — yeniləri ilə əvəz edilməlidir.
- [ ] "Watch (1 min)" videosu — video faylı və ya linki yoxdur (indi About şəklinə scroll edir)
- [ ] ZIP yoxlaması — xidmət ZIP siyahısı yoxdur (indi istənilən 5 rəqəmli ZIP booking-ə keçir)
- [ ] Google reytinqi (5.0 / 115+) — statikdir; SerpApi ilə canlı data (Place ID) istəsən qoşularıq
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
- [ ] Brands, Brand, Recent Jobs, Job Detail, Contact, Privacy, Terms
      (home-dakı bütün linklər artıq bu route-lara yönəlir; hazır olana qədər brendli 404 səhifəsi görünür)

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

## Dizayn / məzmun
- [ ] Recent Jobs foto-ları 440×240-dir — retina üçün daha böyük orijinallar olsa yaxşı olar
- [ ] Thermador loqosu yoxdur (GE istifadə olunur)

## Deploy
- [x] `deploy.yml`: server yolu `/var/www/fix-appliance`, pm2 adı `fix-appliance`
- [ ] Server və GitHub secrets yeni layihə üçün qurulmalıdır
