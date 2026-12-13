# Fix Appliance BC — SEO vəziyyəti (2026-12-13)

Kod `feature/seo-foundation` branch-indədir (23+ commit), `main`-ə birləşdirilməyib. Sayt hələ canlı deyil.
Ətraflı siyahı: Claude Doc "Fix Appliance BC — görülən və qalan SEO işləri"
(https://claude.ai/artifact/Wwgmo6Am294CvZbXmikcey). Kiçik xatırlatmalar `BACKLOG.md`-dədir.

## Görülən işlər

| Sahə | Nə edildi | Nəticə |
| --- | --- | --- |
| Araşdırma | SearchAtlas: rəqib, açar söz, GBP, heatmap, local pack; Master SEO/AEO/GEO plan | 184 açar söz, 16 həftəlik plan |
| SEO təməli | Canonical, sitemap, robots, OG/Twitter, title ≤60, description 110–158, LocalBusiness / Breadcrumb / Service / Article JSON-LD | Rich Results Test: etibarlı |
| Sahibin faktları | Zəmanət 180 gün / 1 il, yalnız OEM, saatlar (B.e.–Şənbə 7–21, Bazar 8–20), lisenziya | Hər yerdə eyni (`src/constants`) |
| İşlər (27) | Şəhərlər invoyslardan; səbəb, əlamətlər, “özün nə edə bilərsən”, əlaqəli linklər | ~372 → ~561 söz |
| Şəhər səhifələri | Towson, Westminster, Owings Mills, Parkville, Severna Park (spec 020) | ~715 söz |
| Xidmət səhifələri | Baltimore County açar söz xəritəsi, uzun bölmələr, FAQ (spec 022) | ~400 → ~881 söz |
| Brend səhifələri | 15 brend unikal mətn; Sub-Zero & Wolf birləşdi; Kenmore əlavə, Miele silindi (spec 021); 15 loqo | InSinkErator loqosu yoxdur |
| Bələdçilər | Baltimore tələbatına görə 11 problem bələdçisi; şablon yazılar silindi (redirect) | 741–1068 söz |
| Ana səhifə | H1 “Reliable Appliance Repair in Baltimore County”, açar sözlər, kart və loqo linkləri | 8/8 açar söz, 1605 söz |
| Rəylər | Uydurma rəylər silindi; Google-dan 6 real rəy hərfi-hərfinə | `src/content/reviews.ts` |
| Sürət | AVIF, hero q50 | Mobil Lighthouse 86–91 → 94–96 |
| Yoxlama | 77 indekslənən səhifə, 0 ölü link, 92/92 açar söz yerində; tsc, lint, build keçir | |

## Qalan işlər (prioritetə görə)

| P | İş | Kim |
| --- | --- | --- |
| 1 | PR `feature/seo-foundation` → `main` → `prod` deploy | RTH |
| 1 | GBP website linki guruforappliances.com → fixappliancebc.com (canlı günü) | Sahib |
| 1 | Search Console + Bing Webmaster, sitemap göndərmək | Claude |
| 1 | Köhnə WordPress URL-lərindən 301; http/www → https non-www | Claude + RTH |
| 2 | GA4 + key event-lər (zəng, WhatsApp, forma) | RTH (ID) + Claude |
| 2 | Google Maps API açarı | RTH |
| 2 | Booking formunun göndərilməsi (`/api/book`) | RTH |
| 2 | Citation düzəlişləri: Yelp telefonu 410-205-6590, Yahoo saatları, MapQuest “was” | Sahib |
| 2 | Yeni profillər: Bing Places, Apple Business Connect, Angi, Nextdoor, Thumbtack | Sahib + Claude |
| 2 | GBP: köhnə postlar, “Washer Repiar” yazı səhvi, həftəlik real iş postu | Sahib |
| 3 | Rəy axını: link/QR, işdən sonra SMS | Sahib + Claude |
| 3 | Gözləyən 7 işin dərci (aşağıda) | Sahib + Claude |
| 3 | Reisterstown, Pikesville, Cockeysville, White Marsh səhifələri (hər birində 3 real iş olanda) | Claude |
| 3 | Yerli backlink-lər (pullu link yox), xəta kodu bələdçiləri, aylıq hesabat | Claude |
| 4 | WhatsApp düyməsinin kontrastı, InSinkErator loqosu | RTH / — |

**Açıq qərar:** guruforappliances.com-a 1.6K spam domendən link gəlir — bütöv 301 etmə.
Domenə giriş olub-olmadığı sahibdən soruşulacaq.

## Sahibdən gözlənilənlər

- [ ] Gözləyən 7 işin təsviri (mesaj aşağıda)
- [ ] About səhifəsi: hekayə, təcrübə, foto
- [ ] Citation-lar: 410-205-6590 kimindir; Yelp/MapQuest girişi
- [ ] GBP website linki (canlı günü)
- [ ] guruforappliances.com domeninə giriş

## Gözləyən 7 iş

| İş | Foto | Fotoda görünən |
| --- | --- | --- |
| job-05 | 4 | Qeyd yoxdur |
| job-12 | 5 | Maytag quruducu: çox lint, yanmış naqil |
| job-21 | 3 | KitchenAid, F1E0 / F2E1 |
| job-23 | 2 | Qeyd yoxdur |
| job-24 | 6 | Frigidaire idarəetmə paneli |
| job-31 | 3 | Samsung soba |
| job-32 | 3 | LG, “Er FF” |

Sahibə mesaj (2026-12-13):

> Hi Fred,
>
> We have 7 jobs on the website that have photos but no notes yet, so we can't publish them. For each one,
> could you send a few lines covering: the town; what the customer's problem was; what you found; what you
> repaired or replaced (part names if you remember); whether the warranty was 180 days or 1 year.
>
> - Job 05 (4 photos): no notes at all. Which appliance and brand was this?
> - Job 12 (5 photos): Maytag dryer. The photos show a lot of lint and a burnt wire. Was the wire the cause, and what did you replace?
> - Job 21 (3 photos): KitchenAid, codes F1E0 / F2E1 on the display. What was the fix?
> - Job 23 (2 photos): no notes at all. Which appliance and brand was this?
> - Job 24 (6 photos): Frigidaire, control panel in the photos. What was wrong, and did you replace the board?
> - Job 31 (3 photos): Samsung oven. What was the problem and the fix?
> - Job 32 (3 photos): LG, code "Er FF" on the display. What did you find, and what did you replace?
>
> Short answers are fine, even voice notes. I'll write each job up from what you tell me. Nothing will be
> added that you didn't say.
>
> Thanks!
