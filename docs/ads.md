# V3 Advertising & Monetization Contract

The V3 Portal Monetized Wiki uses a **7-file display, rail, and native banner matrix** under `ads/*.html` with mobile ad responsiveness, dark-mode transparency, and zero-blocking Core Web Vitals:

- Every snippet file starts empty in the starter.
- Leaving any file empty emits **zero anchors, zero scripts, and zero network requests** for that slot.
- All active slots mount lazily via `IntersectionObserver` + `matchMedia` viewport guards (zero eager `<iframe>` elements in exported HTML).

## Supported Display & Native Snippet Files

| Format | File | Surfaces & Viewport Rules |
| :--- | :--- | :--- |
| **Desktop Leaderboard `728×90`** | [banner-728x90.html](../ads/banner-728x90.html) | Homepage (2×), Category Hub (2×: below Overview + above Footer), Article bottom below Related Guides (1×). Guarded by `(min-width: 768px)`. |
| **Mobile Leaderboard `320×50`** | [banner-320x50.html](../ads/banner-320x50.html) | Automatically swaps in for every `728×90` slot on mobile `(max-width: 767px)` — zero clipping or overflow. |
| **Medium Rectangle `300×250`** | [banner-300x250.html](../ads/banner-300x250.html) | Homepage mid (after Trending Marquee), Category Hub below guide cards, **Article end right above Related Guides**. |
| **Left Fixed Rail `160×300`** | [sidebar-160x300.html](../ads/sidebar-160x300.html) | Article pages only. Fixed viewport rail at `left: max(12px, calc((100vw - 896px) / 2 - 224px))` on `(min-width: 1280px) and (min-height: 520px)`. |
| **Right Fixed Skyscraper `160×600`** | [sidebar-160x600.html](../ads/sidebar-160x600.html) | Article pages only. Fixed viewport skyscraper at `right: max(12px, calc((100vw - 896px) / 2 - 224px))` on `(min-width: 1280px) and (min-height: 700px)`. |
| **Secondary Footer Banner `468×60`** | [banner-468x60.html](../ads/banner-468x60.html) | Article pages only, stacked below `728×90` on `(min-width: 520px)`. Leave empty for a cleaner single-banner footer. |
| **Top Native Banner (Horizontal)** | [native-banner.html](../ads/native-banner.html) | **First ad slot on all 3 surfaces**: Homepage below Latest Updates + Start Here (keeping Hero & top portal clean), Category Hub right below H1 + intro, and Article right below H1 + lede + meta (above the 16:9 cover image so it stays above the fold on every editorial & `quick-guide` / Codes page). Full-width horizontal fluid container; leave empty to disable. |

## Page Eligibility Rules

- **Homepage (`data-ad-surface="home"`)**: Zero ads in or directly under Hero (Hero + Latest Updates / Start Here stay 100% clean). First ad slot is Native Banner below Latest Updates, followed by `728×90/320×50` below Marquee, `300×250` below What-Is panel, and `728×90/320×50` above Footer.
- **Category Hubs (`data-ad-surface="hub"`)**: Top Native Banner right below H1 + intro, followed by 3 responsive banner positions (`728×90/320×50` below Overview, `300×250` below guide cards, `728×90/320×50` above footer).
- **All Indexable Editorial & Quick-Guide Articles (`data-ad-surface="article"`, excluding `policy` & `evidence`, `>= 1` section & `>= 250` words including FAQs/codes)**: Top Native Banner right below H1 + lede + meta (above cover image) + full 5-display matrix (`160×300` left rail + `160×600` right rail + `300×250` end + `728×90/320×50` post-related + `468×60` footer stack).
- **Policy, Evidence, Noindex, & Template Mode**: Strictly 0 ad slots and 0 ad requests.

## Testing Monetization Combos

- **Display + Rails Only (6 files)**: Fill `banner-728x90.html`, `banner-320x50.html`, `banner-300x250.html`, `banner-468x60.html`, `sidebar-160x300.html`, `sidebar-160x600.html` (keep `native-banner.html` empty).
- **Display + Rails + Native (All 7 files)**: Also paste your Native Banner snippet into `ads/native-banner.html` to test added native RPM on Homepage Hero-below, Article end, and Quick Guides.
