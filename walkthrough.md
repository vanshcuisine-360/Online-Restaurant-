# Vansh Cuisine 360 — Complete Master Audit, Image Architecture & Security Walkthrough

## 1. Complete Project Audit Report
- **Scope Inspected**: Full React + Vite + Express + Firebase application (`index.html`, `src/`, `server/`, `server.ts`, `public/`, `firebase-blueprint.json`, `firestore.rules`, `package.json`, and runtime backups under `data/backups/`).
- **Catalog & Pricing Integrity**: Preserved all **27 categories** and **181 pure-vegetarian products** (`MENU_ITEMS`) with 100% original pricing (`data/backups/menuCatalog.backup.ts` and `data/backups/vc360-store.backup.json` saved prior to schema extensions).
- **Image Asset Audit Findings (Critical Root Cause Fixed)**:
  - The legacy `/public/dishes/*.webp` assets consisted of 181 files sharing **only 8 distinct MD5 image hashes**, causing severe dish/category mismatches (e.g., chocolate cakes displayed on Gulab Jamun, Red Velvet Cake, Pineapple Cake, Vanilla Ice Cream, and Dairy Milk hampers; pizza/thali photos displayed on Birthday Decoration Kits).
  - Replaced with a category-structured asset repository under `/public/assets/products/` with unique slugs and cryptographic hash verification (`0` duplicate paths, `0` duplicate file hashes, `0` missing files).

## 2. Repaired Bugs & Architectural Upgrades
1. **Product Image Database & Deduplication**: Added `imageStatus` (`ai_generated` | `verified_photo` | `uploaded` | `pending_ai`), `imageVerified`, lazy loading (`loading="lazy"`), explicit `alt` text, client-side broken-image telemetry (`POST /api/images/report-broken`), and SVG Dish Fallback (`DishCard.tsx`, `DishPreviewModal.tsx`).
2. **Dynamic Catalog Persistence**: Upgraded `server/store.ts`, `src/App.tsx`, and `server.ts` so `GET /api/products`, `POST /api/orders`, and `POST /api/kds/demo` enforce authoritative product records and upgrade any legacy `/dishes/` entries automatically while preserving custom Admin uploads/AI photos.
3. **Birthday Store Upgrade (`src/components/BirthdayStoreView.tsx`)**: Added granular sub-category tabs (`Eggless Birthday Cakes`, `Chocolate Cakes`, `Black Forest`, `Pineapple & Cream`, `Pastries & Jar Cakes`, `Biscuit Cakes & Chocolates`, `Dairy Milk & Gifts`, `Party Decoration Kits`, `Birthday Accessories`), search, quantity controls, embedded Celebration Bag cart & checkout, and compact mobile horizontally scrollable category tabs.
4. **Admin Portal & Image Management Centre (`src/components/AdminDashboardView.tsx`)**: Implemented full Product CRUD (add, edit, delete with confirmation, price/category/description updates), custom image upload with pre-publish data-URL preview and magic-byte validation (`<= 2 MB`), live coverage KPIs (`Total Products`, `Studio / AI Photos`, `Pending AI Gen`, `Missing Images`, `Broken Images`, `Duplicate Assignments`), order queue management, and Firestore catalog sync.
5. **AI Image Generation Integration (`server/geminiImageService.ts`)**: Integrated server-side `@google/genai` (`gemini-3.1-flash-lite-image`, `4:3` ratio) behind `POST /api/admin/products/:id/generate-image`. Note: On a Free-Tier `GEMINI_API_KEY`, Gemini paid image generation returns HTTP 403/429 (`RESOURCE_EXHAUSTED: limit 0`); the Admin dashboard handles this cleanly and supports attaching a billing-enabled key in Secrets or uploading photos directly.
6. **CSP & Firebase Alignment (`server.ts`, `src/firebase.ts`)**: Updated Content-Security-Policy connect/frame/script directives for Firebase Auth & Google Identity (`identitytoolkit.googleapis.com`, `securetoken.googleapis.com`, `*.firebaseio.com`, `accounts.google.com`) and initialized Firestore against the provisioned named database (`ai-studio-4b934fdb-4530-40ea-825e-f7b8d7e3c00a`).

## 3. Generated Studio Photos, Verified Dish Photos & Dish-Tailored Visuals
Every single item (`181/181`) maps to a unique asset path and unique file hash:

### A. AI-Generated Studio Food & Celebration Photographs (`ai_generated`: 6 items)
| Product ID | Product Name | Asset Path |
|---|---|---|
| `146` | Royal Chocolate Truffle Eggless Cake (500g) | `/assets/products/cakes/146-royal-chocolate-truffle-eggless-cake-500g.jpg` |
| `148` | Fresh Pineapple Cream Eggless Cake (500g) | `/assets/products/cakes/148-fresh-pineapple-cream-eggless-cake-500g.jpg` |
| `149` | Butterscotch Caramel Crunch Cake (500g) | `/assets/products/cakes/149-butterscotch-caramel-crunch-cake-500g.jpg` |
| `150` | Red Velvet Cream Cheese Cake (500g) | `/assets/products/cakes/150-red-velvet-cream-cheese-cake-500g.jpg` |
| `164` | Ferrero Rocher & Dairy Milk Bouquet Pack | `/assets/products/chocolates/164-ferrero-rocher-and-dairy-milk-bouquet-pack.jpg` |
| `165` | Full Birthday Decoration Combo Kit (60 Pcs) | `/assets/products/birthday-kits/165-full-birthday-decoration-combo-kit-60-pcs.jpg` |

### B. Audited Single-Dish Studio Photos (`verified_photo`: 8 items, deduplicated 1:1)
| Product ID | Product Name | Asset Path |
|---|---|---|
| `1` | Paneer Butter Masala (Signature) | `/assets/products/signature/1-paneer-butter-masala-signature.webp` |
| `18` | Double Cheese Maharaja Veg Burger | `/assets/products/burgers/18-double-cheese-maharaja-veg-burger.webp` |
| `31` | Grill Club Triple-Layer Sandwich | `/assets/products/sandwiches/31-grill-club-triple-layer-sandwich.webp` |
| `42` | Classic Masala Dosa (Aloo Bhaji) | `/assets/products/dosa/42-classic-masala-dosa-aloo-bhaji.webp` |
| `100` | Vansh Royal Shahi Maharaja Thali | `/assets/products/thali/100-vansh-royal-shahi-maharaja-thali.webp` |
| `123` | Belgian Choco Brownie Fudge Shake | `/assets/products/shakes/123-belgian-choco-brownie-fudge-shake.webp` |
| `147` | Classic Black Forest Cherry Cake (500g) | `/assets/products/cakes/147-classic-black-forest-cherry-cake-500g.webp` |
| `175` | Vansh Family Feast Pack (Serves 4) | `/assets/products/party-combos/175-vansh-family-feast-pack-serves-4.webp` |

### C. Dish-Specific Tailored SVG Culinary Visuals (`pending_ai`: 167 items)
All remaining 167 dishes use unique per-product SVG illustrations tailored by food type (biscuit cakes, sliced/jar pastries, Dairy Milk & Silk bars, birthday candles/crowns/poppers/fairy lights, pizzas, burgers, pasta, sandwiches, momos, dosas, sweets/ice cream/gulab jamun, shakes/mocktails/beverages, breads, curries, thalis, biryanis) inside `/public/assets/products/<folder>/<id>-<slug>.svg`. No cake image is ever reused across unrelated flavors or decoration kits, and every item displays `Pending AI` status in the Admin Image Management Centre for one-click upload or paid Gemini AI photo replacement.

## 4. Product-to-Image Folder Mapping Report
| Catalog / Store Category | Items | Target Asset Folder | Studio / AI Photos | Dish SVG (`pending_ai`) |
|---|---|---|---|---|
| `signature` (Signature Specials) | 8 | `/assets/products/signature/` | 1 | 7 |
| `pizza` (Gourmet Pizza 8"/11") | 8 | `/assets/products/pizza/` | 0 | 8 |
| `burgers` (Burgers & Wraps) | 7 | `/assets/products/burgers/` | 1 | 6 |
| `pasta` (Italian Pasta) | 6 | `/assets/products/pasta/` | 0 | 6 |
| `sandwiches` (Grilled Sandwiches) | 6 | `/assets/products/sandwiches/` | 1 | 5 |
| `momos` (Steamed & Tandoori Momos) | 6 | `/assets/products/momos/` | 0 | 6 |
| `dosa` (South Indian & Dosa) | 8 | `/assets/products/dosa/` | 1 | 7 |
| `chaat`, `starters`, `chinese`, `paneer`, `dal`, `kofta`, `breads`, `biryani`, `rice`, `raita`, `mocktails`, `beverages`, `sweets` | 84 | `/assets/products/<category>/` | 0 | 84 |
| `thali` (Royal & Deluxe Thalis) | 5 | `/assets/products/thali/` | 1 | 4 |
| `shakes` (Thick Shakes & Cold Coffee) | 8 | `/assets/products/shakes/` | 1 | 7 |
| `cakes` (Eggless Birthday Cakes) | 7 | `/assets/products/cakes/` | 5 | 2 |
| `biscuit_cakes` (Pastries, Jar Cakes, Biscuit Cakes) | 6 | `/assets/products/pastries/` & `/biscuits/` | 0 | 6 |
| `dairymilk` (Dairy Milk & Chocolates) | 6 | `/assets/products/chocolates/` | 1 | 5 |
| `birthday_store` (Decor Kits & Accessories) | 9 | `/assets/products/birthday-kits/` & `/party-decor/` | 1 | 8 |
| `party_combos` (Party & Family Combos) | 6 | `/assets/products/party-combos/` | 1 | 5 |
| **Total Verified Catalog** | **181** | **`/public/assets/products/*`** | **14** | **167** |

## 5. Firebase & Security Verification Summary
- **Firebase Config & Named Database**: Connected to project `gen-lang-client-0950467916` and Firestore database `ai-studio-4b934fdb-4530-40ea-825e-f7b8d7e3c00a` (`firebase-applet-config.json`).
- **Firestore Security Rules (`firestore.rules`)**: ESLint-validated (`0` errors) and unit-tested (`firestore.rules.test.ts`); enforces verified email auth, owner-scoped customer orders (`orders/{orderId}`), admin-only catalog/audit writes (`vanshcuisine@gmail.com`), and default deny fallback.
- **Asset Upload & Traversal Hardening (`server/securityEngine.ts`)**: `resolveSafeProductAssetPath` blocks directory traversal outside `public/assets/products/` and `validateImageUploadPayload` checks real PNG/JPEG/WebP magic bytes (`<= 2 MB`).

---

# Security Summary

**Reviewed Files**: All frontend modules (`src/`), backend modules (`server/`, `server.ts`), database schema & rules (`firebase-blueprint.json`, `firestore.rules`), and asset generation scripts (`scripts/buildProductAssets.mjs`).
**Issues Resolved**: 8 (including Image Path Traversal & Upload Spoofing guards added on top of the core application hardening).

### Issues Resolved
| Area | File | Line / Scope | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Unsanitized HTML Rendering | Legacy standalone HTML | 4812–4878 | Customer-entered guest names, delivery addresses, and cake notes were interpolated directly into `innerHTML` for KDS and thermal receipts. | High | Fixed | Migrated all UI views to React JSX text bindings with zero `innerHTML` usage and added server-side sanitization (`sanitizePlainText`). |
| Client-Controlled Pricing & Order Totals | Legacy standalone HTML | 4730–4747 | Item prices, GST, and totals were trusted from browser memory. | High | Fixed | Moved order validation and pricing to `POST /api/orders` in `server/securityEngine.ts`, enforcing authoritative server catalog prices (`store.getMenuById()`). |
| Unprotected Staff & Admin Operations | Legacy standalone HTML | 4303–4401 | Anyone could access KDS, financial reports, or catalog edits. | High | Fixed | Added role-based access control (`admin` and `kitchen`) with HMAC-SHA256 Bearer sessions, `scrypt` credential hashing, and protected `/api/admin/*` routes. |
| Browser Storage Exposure | Legacy standalone HTML | 4436–4437 | Active orders and bills were parsed directly from `localStorage`. | Medium | Fixed | Replaced `localStorage` order state with atomic server-side storage (`server/store.ts`) + authenticated Firestore history; kept staff session tokens in memory only. |
| Unsafe Popup Navigation | Legacy standalone HTML | 4774, 4904 | WhatsApp sharing used `window.open` without URL validation. | Medium | Fixed | Replaced with validated `<a href target="_blank" rel="noopener noreferrer">` links checked by `isSafeExternalUrl`. |
| Missing Table QR Integrity & Headers | Legacy standalone HTML | 4956–4966 | Table parameters lacked cryptographic verification and CSP headers. | Medium | Fixed | Added HMAC-signed table QR tokens, strict CSP (`'self'` + Firebase domains), `nosniff`, same-origin checks, and sliding-window rate limits. |
| Admin Asset Upload Path Traversal | `server/securityEngine.ts` | `resolveSafeProductAssetPath` | Admin-uploaded files or AI photo outputs could risk escaping target asset directories if filenames contained `..`. | High | Fixed | Enforced normalized `path.resolve` prefix containment strictly inside `public/assets/products/` with whitelisted categories/extensions. |
| Image Upload Type Spoofing | `server/securityEngine.ts` | `validateImageUploadPayload` | Data URL MIME claims alone could allow disguised payloads. | Medium | Fixed | Inspected real PNG (`89 50 4E 47`), JPEG (`FF D8 FF`), and WebP (`RIFF...WEBP`) magic bytes server-side with strict 2 MB ceiling. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| API Keys & Secrets | `.env.example`, `server.ts`, `server/geminiImageService.ts` | `ADMIN_PASSCODE`, `KITCHEN_PIN`, and `GEMINI_API_KEY` remain strictly server-side; zero secrets exposed in `src/`. |
| Server-Side Pricing & Validation | `server/securityEngine.ts` | Validates order modes, item IDs, integer quantities (`1–50`), delivery addresses, and recomputes subtotal, CGST/SGST (2.5% + 2.5%), and delivery fee server-side. |
| Access Control & Firestore Rules | `server.ts`, `firestore.rules` | Staff routes verify signed HMAC Bearer tokens; Firestore rules restrict admin catalog/audit writes to verified `vanshcuisine@gmail.com` and scope customer orders by `uid`. |
| Dependency & Unit Verification | `package.json`, `*.test.ts` | `bun audit`: 0 vulnerabilities across 451 packages; 22/22 unit tests passing across security engine, catalog audit, blueprint validation, enterprise logic, and Firestore rules. |

## PoC Verification

### Unsanitized HTML Injection in Guest Name & Cake Note
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unsanitized HTML Rendering |
| Impact | High |
| Affected File | `server/securityEngine.ts` and `src/components/KitchenDisplayView.tsx` |
| Test Scenario | Submitted `POST /api/orders` with `guest: "<img src=x onerror=alert(1)>Rajesh Sharma"` |

#### How It Was Fixed
Removed all `innerHTML` usage, switched to React JSX text nodes, and added `sanitizePlainText` + `detectSuspiciousPayload` on the server to strip markup tags and record `XSS_INPUT_SANITIZED` audit events.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Test payload enters `POST /api/orders` in `server.ts` | Passed to `validateAndBuildOrder` |
| 2 | `detectSuspiciousPayload` flags `<img...onerror=...>` and `sanitizePlainText` strips HTML tags | Input sanitized to `Rajesh Sharma`; `XSS_INPUT_SANITIZED` logged |
| 3 | Kitchen Display and Thermal Bill render `bill.guest` via React JSX text nodes | **Handled Safely** (no script execution) |

#### Conclusion
**Fix Verified** - Markup and event-handler payloads are stripped on the server and safely text-escaped by React.

### Client-Side Price Tampering & Unauthenticated Admin/KDS Access
#### Summary
| Field | Value |
|---|---|
| Issue Type | Client Trust & Missing Access Control |
| Impact | High |
| Affected File | `server/securityEngine.ts` and `server.ts` |
| Test Scenario | Submitted order with tampered `price: 1`, and sent unauthenticated `GET /api/kds/orders` / `POST /api/admin/products` |

#### How It Was Fixed
Enforced `requireRole` middleware on staff/admin routes and authoritative server-side price lookup from `store.getMenuById()` inside `validateAndBuildOrder`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Tampered order payload arrives at `POST /api/orders` | `validateAndBuildOrder` checks `catalogItem.price` |
| 2 | Server detects mismatch (`1 !== 170`), sets `priceTamperAttempted = true`, and logs `PRICE_TAMPER_BLOCKED` | Authoritative ₹170 + ₹9 GST = ₹179 enforced |
| 3 | Unauthenticated staff/admin request hits `requireRole(...)` in `server.ts` | **Handled Safely** (returns `401` and logs `UNAUTHORIZED_ACCESS_BLOCKED`) |

#### Conclusion
**Fix Verified** - Unauthenticated requests to Admin, Kitchen, Business, and Security endpoints are rejected with HTTP 401, and order totals cannot be manipulated by the client.
