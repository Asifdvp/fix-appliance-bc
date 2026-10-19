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
- [ ] Services, Service Detail, Brands, Brand, About, Recent Jobs, Job Detail, Blog, Blog Post, Contact, Privacy, Terms
      (home-dakı bütün linklər artıq bu route-lara yönəlir; hazır olana qədər brendli 404 səhifəsi görünür)

## Dizayn / məzmun
- [ ] Recent Jobs foto-ları 440×240-dir — retina üçün daha böyük orijinallar olsa yaxşı olar
- [ ] Thermador loqosu yoxdur (GE istifadə olunur)

## Deploy
- [x] `deploy.yml`: server yolu `/var/www/fix-appliance`, pm2 adı `fix-appliance`
- [ ] Server və GitHub secrets yeni layihə üçün qurulmalıdır
