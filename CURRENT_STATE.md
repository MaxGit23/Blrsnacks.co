# Current State

## What is Completed
*   **Database Schema**: A comprehensive, production-grade Prisma schema is defined, including Users, Orders, Products, Cart, Categories, and Inventory.
*   **Backend Modularity**: NestJS modules are structured for the core domains: `address`, `admin`, `auth`, `cart`, `categories`, `inventory`, `orders`, `products`, and `users`.
*   **Frontend Framework**: Next.js 14 App Router is set up with initial routing structures for `account`, `admin`, `cart`, `categories`, `login`, `orders`, `products`, and `register`.
*   **Project Documentation**: AI context systems (`PROJECT_CONTEXT.md`, `CURRENT_STATE.md`, `TASKS.md`, `AGENTS.md`) are established to optimize AI agent performance and prevent redundant code scanning.

## What is Currently in Progress
*   Integration of frontend UI components with the respective backend REST APIs.
*   Fleshing out comprehensive e-commerce flows (from Cart to Order confirmation).
*   Admin dashboard implementations for category and product management.

## Known Issues
*   Extensive end-to-end integration testing may be required to verify that Cart-to-Order conversion works seamlessly with the Cash on Delivery (COD) business rule.
*   Need to ensure Inventory reservation logic correctly ties in with the Order lifecycle.

## Recent Changes
*   **SAVE ORDER TO GOOGLE SHEETS FLOW (`frontend/src/app/cart/page.tsx`)**:
    *   Added `frontend/src/app/api/orders/route.ts` (server-only proxy forwarding POST to `process.env.SHEETS_WEBHOOK_URL` with `Content-Type: text/plain;charset=utf-8`, `redirect: 'follow'`, 15s timeout, `response.text()` safe JSON parsing, `500` JSON error when `SHEETS_WEBHOOK_URL` is missing, and auth-wall detection).
    *   Added `frontend/src/lib/save-order-to-sheet.ts`: `generateOrderId()` (`BLR-<8 HEX>` via `crypto.randomUUID` with `getRandomValues` fallback), `validateOrderInput()` (non-empty name, 10–13 digit phone, non-empty valid cart items), and `saveOrderToSheet()` posting to `/api/orders` (keeping the webhook URL completely private).
    *   Restored Header Cart icon (`Header.tsx`) and PDP quantity stepper + `Add to Cart` + mobile sticky bar (`ProductDetailClient.tsx`); fixed clipped `+` icon SVG path (`M12 4.5v15m7.5-7.5h-15`) in `cart/page.tsx`.
    *   Added minimal COD order form directly inside `/cart` Order Summary card: synchronous `submittingRef` double-submit lock + loading state, idempotent `pendingAttemptRef` reusing the same `orderId` across retries of identical drafts, preserves cart on error, clears cart on confirmed save while keeping the confirmation banner (with `orderId` and optional server reference ID) visible above `EmptyState`. Existing `Call to Order: 8892981500` button kept intact.
    *   Added `SHEETS_WEBHOOK_URL` entry to `frontend/.env.example` (gitignored) and `frontend/.env.local`.
*   **GOOGLE SEO, CHATGPT/GEO VISIBILITY & COLLECTION ARCHITECTURE (`blrsnacks.com`)**:
    *   Added `stripTrackingAndQueryParams()` in `frontend/src/lib/seo.ts` to strip `srsltid`, `utm_*`, `fbclid`, `gclid`, sort/filter params, and hash fragments from canonicals, `og:url`, JSON-LD URLs, and `sitemap.xml`.
    *   Added `frontend/src/lib/product-specs.ts` (SKU, oil/cooking medium, ingredient-derived allergens + shared-kitchen notice, shelf life, spice level, INR pack prices, COD/delivery window, and matching gift-box combos).
    *   Added `/faq` (`frontend/src/app/faq/page.tsx`) with Quick Facts HTML table and `/guides/monsoon-storage-and-crispness` (`frontend/src/app/guides/monsoon-storage-and-crispness/page.tsx`) with Shelf Life & Humidity Storage table (both with matching `FAQPage` + `BreadcrumbList` JSON-LD).
    *   Upgraded `/categories/[slug]/page.tsx` with a Quick-Reference HTML table (linked SKUs, pack sizes/INR prices, oil/medium, spice) and links to `/faq`, `/guides/monsoon-storage-and-crispness`, `/guides/palm-oil-free-south-indian-snacks`, and `/gift-boxes`.
    *   Upgraded `/products/[slug]` (`page.tsx` + `ProductDetailClient.tsx`): added extractable plain-text **Product Specifications** table (SKU, INR price, net weights, oil/medium, ingredients, allergens, shelf life, spice, COD, Bengaluru delivery window) and **Available in Curated Gift Boxes** cross-links; enabled matching `Product` + `Offer` JSON-LD (`sku`, `INR`, `InStock`, `NewCondition`, `Cash`, `OfferShippingDetails` for `IN-KA`) with `SHOW_PUBLIC_PRICES` defaulting to `true` (`NEXT_PUBLIC_SHOW_PRICES=false` disables both). Kept Cart icon & `Add to Tasting Vault` commented out.
    *   Updated `robots.ts` to explicitly list AI search/answer crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`) with identical allow/disallow rules; synced `sitemap.ts` (`59` URLs) and `Footer.tsx`.
    *   Verified: `npx --prefix frontend tsc --noEmit -p frontend/tsconfig.json` clean, `CLEAN_MOTION_CHECK`, `npm --prefix frontend run build` passing (`75/75` static pages).
*   **SEO, INDEXING & DOMAIN MIGRATION AUDIT (`blrsnacks.com`)**:
    *   Added `frontend/src/lib/seo-catalog.ts` (2.5s `AbortSignal.timeout` + `revalidate: 3600` + safe fallback to `DEMO_PRODUCTS`) so `sitemap.ts` and `/products/[slug]/page.tsx` dynamically fetch active NestJS products when `NEXT_PUBLIC_API_URL` is configured without failing builds if the backend is slow/offline.
    *   Updated `frontend/src/app/sitemap.ts` (`revalidate = 3600`, deduplicated slugs, `lastModified`, strictly `https://blrsnacks.com/...`) and `frontend/src/app/robots.ts` (`allow: ['/', '/products']`, explicit `disallow` for `/api/`, `/checkout/`, `/cart/`, `/account/`, `/admin/`, `/orders/`, `/login`, `/register`, sitemap `https://blrsnacks.com/sitemap.xml`).
    *   Upgraded `frontend/src/lib/seo.ts`: added `CANONICAL_SITE_URL` + production guard against legacy `blrsnacks-co.vercel.app` / `http://` overrides; upgraded global JSON-LD to `@graph` (`Organization` + `['LocalBusiness', 'FoodEstablishment']` for Bengaluru); added `Offer` (`INR`, `InStock`, `url`, `seller`) to `buildProductJsonLd` gated on `NEXT_PUBLIC_SHOW_PRICES === 'true'` so hidden prices don't trigger Google structured-data mismatch penalties.
    *   Added Server Component `layout.tsx` metadata with self-referencing canonicals for `/products` and `/categories` (avoided putting `canonical: '/'` in root `layout.tsx`, which would mis-canonicalize child routes); widened `ProductDetailClient` `initialProduct` prop so live API products also SSR cleanly without skeletons.
    *   Added `308` host redirect in `frontend/next.config.ts` (`blrsnacks-co.vercel.app` → `https://blrsnacks.com/:path*`).
    *   Cleaned leftover `blrsnacks.co` URLs in `.env.example`, `backend/.env.example`, `docker-compose.yml`, and `backend/src/main.ts` Swagger description.
    *   Verified: `npx --prefix frontend tsc --noEmit -p frontend/tsconfig.json` clean, `npm --prefix frontend run build` compiled `73/73` static pages cleanly.
*   **REVERT TO DEPLOYED `7467b92` + AI-VISIBILITY / SEO PAGES (`ZVA5-6EXS` GAP PLAN)**:
    *   Reverted all uncommitted local redesign experiments back to deployed commit `7467b92` first per user request (`git checkout -- .`, deleted untracked 3D/grid/scroll/reactbits files).
    *   **Technical SEO & Structured Data**: Centralized `SITE_URL`, `BUSINESS_INFO`, and JSON-LD builders in `frontend/src/lib/seo.ts`; fixed `generateProductSeo` relative image URLs; added XSS-safe `JsonLd.tsx`; added `sitemap.ts` (all static + 4 categories + 44 product routes) and `robots.ts` (disallowing `/admin`, `/account`, `/orders`, `/cart`, `/login`, `/register`); mounted global `FoodEstablishment` JSON-LD in `layout.tsx`.
    *   **New AI-Citability & Conversion Landing Pages** (strictly verified repo facts; zero fabricated cut-off times, pan-India promises, prices, or reviews):
        *   `/same-day-delivery-bangalore` (Q1): same-day Bangalore delivery overview, quick-facts strip, 3-step dispatch flow, category links, `FAQPage` + `BreadcrumbList` JSON-LD.
        *   `/gift-boxes` (Q7 + Q8): shared `CURATED_BUNDLES` from `frontend/src/lib/curated-bundles.ts`, featured `#vault-grand` (`Grand Festive Connoisseur Trunk`) brass-kadai/pure-cow-ghee festive section, Karnataka & Kerala flavour boxes & SKU links, bulk inquiry CTA, `ItemList` + `FAQPage` + `BreadcrumbList` JSON-LD.
        *   `/guides/palm-oil-free-south-indian-snacks` (Q2): clean-label buying guide with Reject vs. BLR Standard comparison, 6 linked cold-pressed picks, `FAQPage` + `BreadcrumbList` JSON-LD.
    *   **Existing Page Upgrades**:
        *   Converted `/products/[slug]/page.tsx` into a **Server Component wrapper** (`generateStaticParams` + `generateProductSeo` + `Product` & `BreadcrumbList` JSON-LD) rendering `ProductDetailClient.tsx` immediately with SSR HTML (no skeleton-only HTML for AI crawlers) while keeping live API override/fallback, commented-out price/cart/add-to-vault, and visible clean-label copy (`No Artificial Colours`).
        *   Upgraded `/categories/[slug]/page.tsx` (Q5) with `generateCategorySeo`, category-specific intro, explicit COD/phone ordering bar, and `BreadcrumbList` + `ItemList` JSON-LD.
        *   Updated `CuratedVaults.tsx` (imports shared `CURATED_BUNDLES`, links to `/gift-boxes#${bundle.id}`), `Footer.tsx` (`Same-Day Delivery`, `Gift Boxes`, `Palm-Oil-Free Guide`), `about/page.tsx` (`BreadcrumbList` JSON-LD + links), and `page.tsx` (quiet `How It Works` link to `/same-day-delivery-bangalore`).
    *   **Domain switched to `https://blrsnacks.com`**: updated `SITE_URL` default in `frontend/src/lib/seo.ts`, `frontend/.env.example`, `frontend/src/app/privacy/page.tsx`, and added `**.blrsnacks.com` in `frontend/next.config.ts`.
    *   Verified: `npx --prefix frontend tsc --noEmit -p frontend/tsconfig.json` clean, `npm --prefix frontend run build` compiled `73/73` static pages cleanly.
*   **COMPREHENSIVE CODEBASE, ASSET & PERFORMANCE OPTIMIZATION**:
    *   **Deleted dead assets (`~498 KB`)**: removed unreferenced `public/hero-product.jpg` (`257 KB`), `public/banana-chips.jpg` (`82 KB`), unused `MabryPro-Regular.{woff,woff2}` (`159 KB`), and `src/.DS_Store`.
    *   **Compressed oversized images (`~994 KB` saved)**: resized 9 heavy catalog JPEGs (`crushed-peanut-chikki`, `omapodi-mixture`, `tomato-murukku`, `wheel-chips-spicy`, `tapioca-chips-scaled-salted`, `wheel-chips-salted`, `peanut-chikki`, `ribbion-mixture`, `salted-potato-chips`) to `900px` q=78; restored `avalakki.jpg` (`245 KB`, original was smaller); quantized `icon-512.png` (`274 KB → 50 KB`). Total `frontend/public` is now `5.6 MB` for all 44 products + hero + fonts + favicons.
    *   **Pruned `globals.css`**: removed **269 lines** (`713 → 444`, **-38%**) of dead rules/keyframes (`Mabry Pro`, `fadeInDown`, `float`, `float-delayed`, `glow-pulse`, `marquee`, `card-premium`, `text-gradient*`, `section-divider`, `surface-popover`, `search-panel`, `hero-stagger`, `heroWipe*/heroWord*/heroMedia*`, `reveal-delay-5/6`).
    *   **Bundle & config optimizations**: lazy-loaded `CartDrawer` off the initial bundle via `next/dynamic` (`ssr: false`) inside `providers.tsx`; added `outputFileTracingRoot` (silences multi-lockfile warning), `compress: true`, and 1-year `immutable` `Cache-Control` headers for `/fonts/*`, `/hero/*`, and `/blr-snacks-logo.webp` in `next.config.ts`.
    *   **Final `transition-all` cleanup**: replaced the last 3 instances in `login/page.tsx`, `register/page.tsx`, and `account/page.tsx`.
    *   Verified: `ZERO_TRANSITION_ALL`, `npx tsc --noEmit` clean, `next build --webpack` passing (24/24 routes).
*   **BRAND FAVICON & MOBILE SHORTCUT ICONS**:
    *   Replaced default Next.js `frontend/src/app/favicon.ico` with a multi-size ICO (`16×16`, `32×32`, `48×48`, 32bpp RGBA) generated from the high-res BLR Snacks crest logo.
    *   Generated transparent tab/bookmark PNGs (`favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`) and warm-cream (`#FFFBFA`) backed mobile shortcut icons (`apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png`) in `frontend/public/`.
    *   Added `frontend/src/app/manifest.ts` (`/manifest.webmanifest`, `theme_color: #7F1D1D`, `background_color: #FFFBFA`, `any` + `maskable` icons) and wired explicit `icons` + `viewport.themeColor` in `frontend/src/app/layout.tsx`.
*   **CUSTOMER-FACING EXPERIENCE ENHANCEMENTS (frontend-only, zero backend changes)**:
    *   Added **`Signature Classics`** real-product carousel on the homepage (`page.tsx`), reusing `<ProductCarousel />` across 6 verified snacks (`spicy-nendran-chips`, `benne-butter-murukku`, `kerala-spicy-mixture`, `kodubale`, `coconut-barfi`, `till-ke-laddu`) so visitors discover real snacks immediately without leaving `/`.
    *   Added heritage **`/about` page** (`frontend/src/app/about/page.tsx`) grounded strictly in verified facts (`ESTD 1999`, Kammanahalli/Bangalore, cold-pressed oils, small morning batches, COD inspection, 30-day crispness guarantee, real phone/email) and linked in `Footer.tsx` (`Our Story (ESTD 1999)`).
    *   Added client-side **`RecentlyViewed`** shelf (`frontend/src/components/products/RecentlyViewed.tsx`, `localStorage`, zero PII, renders nothing when empty) wired on `/products/[slug]`.
    *   Added thumb-friendly mobile sticky Call-to-Order bar (`lg:hidden`) on `/products/[slug]` (keeps cart/add-to-vault buttons commented out per user instruction).
    *   Compressed remaining heavy catalog photos: `kodubale.jpeg` (`768K → 143K`), `moong-dal.jpg` (`616K → 144K`), `ribbion-mixture.jpeg` (`472K → 196K`).
    *   Verified: `npx tsc --noEmit` clean and `next build --webpack` compiled cleanly.
*   **GA4 ECOMMERCE ANALYTICS & SEARCH CONSOLE FOUNDATION (env-gated, zero new packages)**:
    *   Added `frontend/src/lib/analytics.ts` (typed GA4 helpers: `page_view`, `view_item`, `add_to_cart`, `remove_from_cart`, `begin_checkout`, `generate_lead` phone intent, and strictly deduplicated `purchase` guarded by memory `Set` + `localStorage` keyed on `transaction_id`; zero PII; numeric INR values; disabled by default unless `NEXT_PUBLIC_GA_MEASUREMENT_ID` matches `/^G-[A-Z0-9]+$/`).
    *   Added `frontend/src/components/analytics/GoogleAnalytics.tsx` (loads `gtag.js` via `afterInteractive`, `send_page_view: false`, manual App Router `RouteTracker`, disables Google Signals & ad personalization).
    *   Mounted `<GoogleAnalytics />` and env-gated `verification.google` (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) in `layout.tsx`.
    *   Wired `view_item` (once per loaded product via ref, Rules-of-Hooks safe) in `products/[slug]/page.tsx`, `add_to_cart`/`remove_from_cart` in `cart-context.tsx`, and `generate_lead` (`phone_order_intent`, never `purchase`) on `/cart` Call-to-Order button.
    *   Documented env vars in `frontend/.env.example`. Flagged `privacy/page.tsx` wording conflict as a pre-enable blocker before turning on `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
    *   Verified: Automated Node test suite (`ALL_ANALYTICS_TESTS_PASSED: 8 events verified`), `npx tsc --noEmit` clean, `next build --webpack` compiled 22/22 routes in `2.4s`.
*   **UX, UI & CONSUMER PSYCHOLOGY AUDIT (surgical fixes only)**:
    *   Fixed invisible Next arrow icon in `ProductCarousel.tsx` (missing `stroke="currentColor"`).
    *   Fixed `/products` URL category sync (`selectedCategory`), added mobile horizontal category pill strip, clear-search button, result count, `aria-pressed`, and `lg:sticky lg:top-28` header clearance.
    *   Fixed `/cart`: replaced dead `/checkout` 404 link with `tel:8892981500` Call-to-Order CTA, aligned free delivery threshold to `₹750` (matching header/PDP), fixed blank summary/promo copy, replaced raw emojis (`🎁`, `🍌`).
    *   Fixed PDP (`/products/[slug]`): `lg:sticky lg:top-28` (stops mobile overlap), `flex-wrap` breadcrumb, thumbnail `aria-label` + alt text + explicit transition props, accordion `aria-expanded`, aligned payment copy to COD-only rule, softened pack-size subtitle while prices are hidden.
    *   Fixed `ProductCard.tsx`: replaced empty gray footer strip with pack weights + `View →` affordance (kept `PRICE HIDDEN`).
    *   Removed raw emojis from `categories/[slug]/page.tsx` `<h1>` and replaced `transition-all` in `categories/page.tsx`.
    *   Surfaced confirmed **`ESTD 1999` (25+ years heritage)** in `CraftShowcaseHero.tsx`, `ScrollManifesto.tsx`, and `Footer.tsx`; scaled up transparent crest logo (`blr-snacks-logo.webp`) and kept cart/add-to-vault buttons commented out per user instructions.
    *   Verified: `npx tsc --noEmit` clean and `next build --webpack` compiled 22/22 routes in `2.4s`.
*   **TACTILE MOTION & FILM-GRAIN UPGRADE PASS (0 new packages)**:
    *   Added `ScrollProgressRail.tsx` mounted under `Header`: razor-thin `2px` GPU `scaleX` reading progress rail driven by direct `ref` updates in a passive `rAF` scroll listener (zero React re-renders).
    *   Added `CraftMarquee.tsx` below the hero: seamless CSS GPU `translate3d` craft-standards ticker that pauses on fine-pointer hover and freezes cleanly under `prefers-reduced-motion`.
    *   Upgraded `CraftShowcaseHero.tsx`: damped 3D pointer tilt (`perspective(1100px) rotateX/Y`, mouse-only) + radial specular light sheen on the framed snack card, scroll-linked `0.2×` parallax on the giant background display word, hover-pausable autoplay progress fill pill (`scaleX`, `4500ms linear`), and subtle SVG film grain overlay.
    *   Added `.grain-overlay` to `ScrollManifesto.tsx` so solid dark surfaces feel tactile like warm studio print.
    *   Fixed ungated `group-hover:scale-105` in `ProductCard.tsx` (now uses `.card-media-zoom` pointer-gated hover zoom) and added `prefers-reduced-motion` instant final-value handling in `useCountUp.ts`.
    *   Commented out Partner Tasting Points block in `PhysicalPresenceWidget.tsx` per user request.
    *   Verified: `npx tsc --noEmit` clean and `next build --webpack` compiled 22/22 routes in `2.5s`.
*   **HERO SPEED OPTIMIZATION & BROKEN BANANA ASSET FIX**:
    *   **Root cause for broken banana image**: No `banana.png` exists or is referenced anywhere in the repo, and `frontend/public/banana-chips.jpg` was actually a corrupted iPhone screenshot of an S3 `AccessDenied` error page (`1170×2532`). Replaced `banana-chips.jpg` with a clean resized JPEG from `banana-chips-extra.jpg` (`82 KB`), and compressed `banana-chips-extra.jpg` from `1.3 MB` (`4928×3264`) down to `132 KB` (`1200px`).
    *   **Optimized hero & homepage WebPs** (`frontend/public/hero/`): generated crisp resized WebP files — `chips.webp` (`24 KB`), `mixtures.webp` (`80 KB`), `murukku.webp` (`43 KB`), `sweets.webp` (`46 KB`), `special-mixture.webp` (`90 KB`), `till-ke-laddu.webp` (`43 KB`). Total hero slider payload dropped from ~`1.8 MB` to `193 KB`.
    *   **Eliminated render-blocking duplicate fonts**: moved `Playfair_Display_SC` to `next/font/google` in `layout.tsx` alongside `Karla` (`--font-playfair`, `--font-karla`); removed duplicate external `<link>` in `layout.tsx` and `@import url(...)` in `globals.css`.
    *   **Instant slider rendering & switching**: kept all 4 hero `<img>` layers persistently mounted & decoded in `CraftShowcaseHero.tsx` (`fetchPriority="high"` + `decoding="sync"` on slide 0, `loading="eager"` + `decoding="async"` on slides 1–3) with GPU `opacity`/`transform` transitions instead of remounting via `key`. Removed initial `animate-fade-in` wrapper from `page.tsx`; added `loading="lazy"` + `decoding="async"` to below-the-fold cards.
    *   **Fixed broken bundle ID**: `CuratedVaults.tsx` referenced non-existent `demo-product-classic-banana-chips` → fixed to `demo-product-spicy-banana-chips`.
    *   Verified: `npx tsc --noEmit` clean and `next build --webpack` compiled 22/22 routes in `3.0s`.
*   **FULL-SITE BUG FIX & REDESIGN POLISH PASS**:
    *   `CraftShowcaseHero.tsx`: Fixed slider visibility below the fold on laptop screens by sizing hero to `lg:h-[calc(100svh-96px)] lg:min-h-[540px] lg:max-h-[760px]`; added flanking clickable **prev/next peeking slide cards**, pill **category tabs**, bottom **Prev/Next + dot progress bar** always pinned above the fold, and global `ArrowLeft`/`ArrowRight` keyboard support.
    *   `Header.tsx`: Replaced globe icon with clean geometric BLR mark; sleek obsidian single-line announcement bar; restored **Cart trigger button** wired to `openCart()` with live badge (fixes dead `addItem()` flow); fixed `transition-all` → explicit properties.
    *   `Footer.tsx`: Fixed desktop grid wrapping bug (`lg:grid-cols-4` with 5 units → `lg:grid-cols-5`); replaced globe icon; fixed `transition-all`; unified obsidian `#14110F` styling.
    *   `CartDrawer.tsx`: Fixed broken shipping copy (`Add  more for Free Express Shipping`), removed raw emojis in favor of inline SVGs, switched progress bar from layout-animating `width` to GPU-only `transform: scaleX(...)`.
    *   `CuratedVaults.tsx`: Switched from `bg-stone-950` (colliding under `ScrollManifesto`'s dark band) to warm light `#FFFBFA` cards with real local snack photos; wired `openCart()` on vault add.
    *   `PhysicalPresenceWidget.tsx`: Removed raw emojis (`📍`, `🕒`), replaced with inline SVGs and tightened typography/spacing.
    *   `useScrollReveal.ts`: Fixed invisible `.reveal` edge cases on tall viewports/fast scroll with initial viewport check, lower threshold (`0.04`), and `prefers-reduced-motion` instant reveal.
    *   Verified: `npx tsc --noEmit` clean and `next build --webpack` compiled 22/22 routes in `2.4s`.
*   **HOMEPAGE REDESIGN (MotionSites Track A — lean, zero new packages/skills installed)**:
    *   Added `frontend/src/components/home/CraftShowcaseHero.tsx`: full-bleed spice-toned category slider inspired by MotionSites' *Smoothie Slider* (`Chips`, `Mixtures`, `Murukku`, `Sweets`) with giant display word layered behind real local snack photography, GPU-only `clip-path` panel wipe + parallax, sliding tab underline, touch swipe, keyboard `ArrowLeft`/`ArrowRight`, gentle visibility-aware autoplay, and `prefers-reduced-motion` support.
    *   Added `frontend/src/components/home/ScrollManifesto.tsx`: dark obsidian manifesto band (`#14110F`) inspired by MotionSites' *Orvante Agency* with scroll-linked word-by-word opacity fill and clean hairline **What We Reject vs. The BLR Standard** contrast columns.
    *   Updated `frontend/src/app/page.tsx`: replaced generic split hero & floating decorative loops; fixed missing category image paths (`/mixtures.jpg`, `/murukku.jpg`, `/sweets.jpg` → real local assets `/special-mixture.webp`, `/yellow-masala-murukku.jpg`, `/till-ke-laddu.jpg`) inside photo-led **Shop by Craft** cards; shifted **Why Bangalore Trusts BLR Snacks** to a warm cream contrast band (`bg-stone-50`) to eliminate back-to-back dark sections.
    *   Updated `frontend/src/app/globals.css`: added `html, body` background rule to prevent white flash and GPU-only hero wipe/parallax keyframes built on existing `--ease-out` / `--ease-in-out` tokens.
    *   Verified: `npx tsc --noEmit` clean and `next build --webpack` compiled 22/22 static routes.
*   **MOTION AI KIT INSTALLED**: Configured Motion AI Kit (`motion` animation skill & hosted MCP servers `motion` and `motion-plus`) for project agents (.agents, .gemini, .claude, .codex).
*   **PREMIUM BRAND REFACTOR — COMPLETE (All 4 CRO Pillars & Phases 1-6)**:
    *   **Pillar 1: Brand Messaging & Anti-Positioning (Phase 1)**:
        *   Hero rewrite: "Not Another Snack Store." + "Small-batch South Indian craft."
        *   Anti-positioning section ("The BLR Standard"): Direct contrast of mass-market factory practices (Palm oil, chemical preservatives, stale batches) vs. the BLR Standard (Cold-pressed groundnut oil, wood-fired batches, natural spice colours).
        *   Artisanal trust badges, announcement bar with ₹750 free express shipping threshold, and outlet route `/batch-specials`.
    *   **Pillar 2: Product-Level CRO Architecture (Phase 2)**:
        *   Enriched `DemoProduct` with `artisanTags`, `ingredients`, `shelfLife`, `certifications`, `pairingTip`, `storageTip`, and `spiceLevel`.
        *   Added `SpiceLevelIndicator` and `EfficacyBadges` components (`Zero Trans-Fat`, `100% Cold-Pressed Oil`, `No Artificial Colours`, `FSSAI Certified`).
        *   PDP overhauled with Direct-from-Kitchen price, unit economics (`₹X.XX / 100g`), pack size selector (`200g`, `400g`, `500g`) with "Best Value" highlight, clean-label ingredients accordion, "Peak Crunch" storage card, and sensory coffee/tea pairing notes.
        *   Product cards updated with starting price, weight pill selection, and 1-click "Add to Tasting Vault".
    *   **Pillar 3: AOV Expansion & Cart Architecture (Phase 3 & 4)**:
        *   Built `CartDrawer` with Emil Kowalski cubic bezier motion curve (`--ease-drawer`, 280ms duration, symmetric enter/exit).
        *   Dynamic AOV free express shipping progress bar scaling up to ₹750 threshold.
        *   "Complete The Tasting" 1-click upsell recommendations embedded directly in the drawer.
        *   High-ticket curated tasting vaults (`CuratedVaults` on homepage): "The Bangalore Heritage Box" (₹699, save 15%), "Evening Kaapi & Chai Vault" (₹499, save 12%), and "Grand Festive Connoisseur Trunk" (₹999, save 18%).
    *   **Pillar 4: Social Proof & Retention (Phase 5 & 6)**:
        *   Physical Presence Authority widget (`PhysicalPresenceWidget`): 4 authentic Bangalore tasting locations (Indiranagar, Lavelle Road, Koramangala, Malleshwaram).
        *   Verifiable customer reviews with badges: "Verified Bangalore Resident", "Filter Coffee Purist", "3rd-Gen Food Purist".
        *   `CrispnessGuideModal`: 4-step craft care instructions on preserving crunch and the 2-minute monsoon crispness revival.
        *   All animations follow design engineering guidelines; zero `transition: all`, press feedback on active states, hover effects gated behind fine pointers. Webpack build compiles 22/22 routes in 2.4s.

## Next Recommended Steps
*   **Production Deployment to Vercel**: Deploy the completed 4-pillar refactor to production with `vercel --prod` from `frontend/`.
*   **Restore Supabase Backend**: When the cloud project is restored, wire the `ProductVariant` schema into Prisma and database migrations.
*   **Checkout & COD Validation**: Hook up order confirmation with the new multi-pack variant order items.
*   **LAWS OF UX APPLIED** (`f419b01`): Detail pages gained a related-products section (Peak-End/Goal-Gradient) and delivery info now sits in one bounded card (Common Region). Header search matches word-by-word in any order (Postel's Law). Announcement bar is one message on all breakpoints (Hick's/Cognitive Load). Nav reordered strongest-first/last (Serial Position). Footer links + pagination got bigger hit targets (Fitts's Law). Dead `/terms` footer link removed (Jakob's Law/trust).
*   **CATALOGUE AT 44 PRODUCTS**: Added 29 more products (`dd95ad3`) — new **Chips** category (10: potato/tapioca/wheel/onion-ring), 7 mixtures, White Chakli (murukku), 11 sweets/bakery items (barfi, chikkis, laddu, cookies/biscuits, rusk). Renamed uploads to web-safe names; fixed `avalakki.jpg` mislabeled webp-as-jpg; compressed oversized images. Homepage category strip still shows the original 6 featured cards; full list incl. Chips lives on /categories sidebar. Banana Chips category was merged into Chips (`8ab9c30`).
*   **DESIGN SYSTEM REDESIGN (emilkowalski/skills)**: Installed Emil Kowalski design-engineering skills to `.agents/skills/` and applied them site-wide — strong custom easing tokens (`--ease-out/in-out/drawer`), global press feedback (`scale(0.97)`, 160ms), hover lifts/zooms gated behind `(hover:hover) and (pointer:fine)`, all `transition-all` replaced with named properties, mobile menu rewritten as mounted panel with symmetric enter/exit transitions, scroll reveal retuned (500ms/16px/40ms stagger), removed decorative loops (badge shine, animated gradient, ungated icon scales), negative tracking on display headings. Verified tsc + build clean; live on production.
*   **PRODUCTION DEPLOYED**: Frontend live at https://blrsnacks-co.vercel.app (Vercel project `blrsnacks-co`, CLI-deployed from `frontend/`). Root cause of earlier 404s: Vercel Framework Preset was "Other" so no serverless functions were wired; fixed via `frontend/vercel.json` pinning `"framework": "nextjs"` (commit `28d3e88`). NOTE: dashboard project still shows Framework=Other + Root Directory=`.` — set Root Directory to `frontend` in the dashboard for future Git-based deploys.
*   **CODEBASE CLEANUP (production pass)**:
    *   Deleted dead files: `components/ui/{shadcn-button,get-started-button,demo,footer-column}.tsx`, `lib/utils.ts`, `lib/supabase-storage.ts`, `lib/api/{users,inventory}.ts`, `src/middleware.ts` (no-op), `src/utils/` (Supabase clients), `src/app/todos/` (Supabase demo page), unused public SVGs (next/vercel/globe/window/file), stale `.vercel/output`.
    *   Stripped all `STATIC SITE MODE` commented-out blocks from api-client, auth/cart contexts, Header, product pages — implementations are now clean.
    *   Removed unused exports: `format.ts` (formatDateTime/truncate/slugify/pluralize), `images.ts` (getImageSrcSet), homepage dead `stats` const + Button/Image imports.
    *   Uninstalled 7 unused packages: @supabase/ssr, @supabase/supabase-js, lucide-react, @radix-ui/react-slot, class-variance-authority, clsx, tailwind-merge.
    *   Fixed: conditional `useId()` hook violation in `ui/Input.tsx`; eslint now ignores `.vercel/**`.
    *   Verified: `tsc --noEmit` clean, `next build` succeeds (14/15 routes static), all routes + demo image serve 200.
    *   Known pre-existing lint errors (NOT touched — refactoring would change behavior): `react-hooks/set-state-in-effect` in fetch-on-mount patterns (products page, admin pages, both contexts, useCountUp); `no-img-element` warnings throughout.
*   **FULL STATIC MODE**: Frontend runs with zero backend/cloud calls. REST layer throws `ApiClientDisabledError`; cart persists to localStorage; auth is local-only; pages fall back to demo catalogue (`src/lib/mock-products.ts`) with "Demo preview" banner.
*   **Weight variants**: Demo product "Classic Banana Chips" (image: local `/banana-chips.jpg`) has variants 200g=₹20, 400g=₹40, 500g=₹45. Cards render a weight dropdown; detail page renders pill buttons with per-100g price + "Best value" badge. No add-to-cart CTAs anywhere (browse-only site).
*   **DEMO CATALOGUE EXPANDED**: Added 3 new static products with local images — **Benne Butter Murukku** (200g/₹35, 400g/₹65), **Bakarwadi** (200g/₹40, 400g/₹75), **Spicy Nendran Chips** (200g/₹25, 400g/₹48, 500g/₹55). Renamed uploaded images to web-safe filenames (`benne-murukku.jpg`, `bakarwadi.jpeg`, `banana-chips-extra.jpg`). Classic Banana Chips now has a second gallery image (`banana-chips-extra.jpg`) showing as thumbnails on its detail page. Total: 4 products across 3 categories.
*   **DEMO CATALOGUE EXPANDED (2nd batch)**: Added 11 more static products with local images — **Masala Moong Dal**, **Kerala Spicy Mixture**, **Plain Moong Dal**, **Fried Peanuts**, **Ribbon Mixture**, **Special Mixture** (Mixtures); **Yellow Masala Murukku**, **Kodubale** (Murukku); **Congress Kadlekai**, **Masala Peanuts**, **Kara Boondi** (Mixtures). All with 200g/400g weight variants and web-safe filenames. Total: 15 products across 3 categories (Banana Chips, Mixtures, Murukku).
*   Backend currently NOT runnable — Supabase project `bqxnllqfjcukvfpcocfh` appears paused/deleted ("tenant not found"). Backend source left intact for future restore. Frontend runs standalone on port 3002.
*   **ALL PRICES COMMENTED OUT**: Every `formatPrice()` render and price-related JSX across the entire frontend has been wrapped in `{/* PRICE HIDDEN … */}` comments. Affected files: `ProductCard.tsx`, `[slug]/page.tsx` (PDP), `CuratedVaults.tsx`, `CartDrawer.tsx`, `cart/page.tsx`, `account/page.tsx`, `orders/page.tsx`, `admin/page.tsx`, `admin/orders/page.tsx`, `admin/products/page.tsx`, `admin/inventory/page.tsx`, `lib/seo.ts`. Data model, `formatPrice` utility, and `mock-products.ts` prices are **unchanged** — only the JSX rendering is suppressed. Search for `PRICE HIDDEN` to find and restore all locations. `tsc --noEmit` passes clean.

## Next Recommended Steps
*   **Premium Refactor Phase 2**: Enrich `DemoProduct` type with `artisanTags`, `ingredients`, `shelfLife`, `certifications`, `pairingTip`, `storageTip`, `spiceLevel`. Un-comment weight selector + price on ProductCard and PDP. Add efficacy badges and storage/pairing cards.
*   **Premium Refactor Phase 3**: Build slide-out CartDrawer with AOV progress bar (₹750 threshold). Re-enable add-to-cart flow.
*   **Premium Refactor Phase 4**: Create curated bundles ("Bangalore Tasting Vault") and bundle cards on homepage/PDP.
*   **Premium Refactor Phase 5**: Social proof system — EfficacyBadge component, StockistFinder widget, FreshnessGuarantee card.
*   **Premium Refactor Phase 6**: Post-purchase onboarding — WelcomeModal, PairingGuideModal, re-order/referral preview.
*   Restore the paused Supabase project to bring the backend back online; then re-introduce the API layer and design the real `ProductVariant` Prisma model matching the demo shape (`{ label, weightGrams, price }`).
