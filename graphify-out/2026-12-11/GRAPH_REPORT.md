# Graph Report - spechype-blog  (2026-12-11)

## Corpus Check
- 139 files · ~56,793 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .map 2, .ico 1)

## Summary
- 873 nodes · 1833 edges · 57 communities (42 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b529607`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cn
- StartupCard.tsx
- dependencies
- package.json
- [slug]/page.tsx
- sitemap.ts
- skiper26.tsx
- app/layout.tsx
- StartupForm.tsx
- lucide-react
- workbox-4754cb34.js
- components.json
- contact-us/page.tsx
- EditStartupForm.tsx
- compilerOptions
- auth
- Spechype — NextJs blog app
- devDependencies
- index.ts
- [slug]/layout.tsx
- CommentSection.tsx
- manifest.json
- auth.ts
- react
- route.js
- View.tsx
- Buy Me a Coffee Sponsorship (ronisarkar)
- update/route.ts
- queries.ts
- RedirectManager.tsx
- scripts
- next.config.ts
- edit/page.tsx
- eslint.config.mjs
- next
- [id]/page.tsx
- [slug]/route.ts
- overrides
- rules/graphify.md
- data.js
- next-auth.d.ts
- SpecHype Brand Logo (logo.webp)
- SpecHype Default Open Graph Brand Image
- workflows/graphify.md
- Google AdSense ads.txt (pub-3533195027100960)
- create/layout.tsx
- SpecHype Apple Touch Icon (Rounded Square S Logo)
- SpecHype App Icon
- tailwindcss
- postcss.config.mjs
- { GET, POST }

## God Nodes (most connected - your core abstractions)
1. `cn()` - 71 edges
2. `react` - 67 edges
3. `next` - 54 edges
4. `auth` - 43 edges
5. `lucide-react` - 31 edges
6. `Button()` - 27 edges
7. `client` - 27 edges
8. `s` - 19 edges
9. `Page()` - 18 edges
10. `a` - 18 edges

## Surprising Connections (you probably didn't know these)
- `Layout()` --calls--> `Footer()`  [EXTRACTED]
  app/(root)/layout.tsx → components/footer.tsx
- `Page()` --calls--> `auth`  [EXTRACTED]
  app/(root)/startups/[slug]/edit/page.tsx → auth.ts
- `Page()` --calls--> `ClientAccessDenied()`  [EXTRACTED]
  app/(root)/startups/[slug]/edit/page.tsx → components/ClientAccessDenied.tsx
- `Page()` --calls--> `EditStartupForm()`  [EXTRACTED]
  app/(root)/startups/[slug]/edit/page.tsx → components/EditStartupForm.tsx
- `Page()` --calls--> `auth`  [EXTRACTED]
  app/(root)/startups/[slug]/page.tsx → auth.ts

## Import Cycles
- None detected.

## Communities (57 total, 15 thin omitted)

### Community 0 - "cn"
Cohesion: 0.05
Nodes (52): signOut, Category(), CategoryProps, STARTUP_CATEGORIES, ModeToggle(), handleSignOut(), Navbar(), Session (+44 more)

### Community 1 - "StartupCard.tsx"
Cohesion: 0.05
Nodes (43): dynamic, fetchCache, Home(), Loading(), Loading(), Loading(), FeedClient(), FeedClientProps (+35 more)

### Community 2 - "dependencies"
Cohesion: 0.05
Nodes (44): dependencies, babel-plugin-react-compiler, class-variance-authority, clsx, dompurify, easymde, framer-motion, imagekit (+36 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (32): name, packageManager, private, version, babel-plugin-react-compiler, cross-env, dotenv, easymde (+24 more)

### Community 4 - "[slug]/page.tsx"
Cohesion: 0.09
Nodes (42): handleSignIn(), Page(), DMCAPage(), metadata, metadata, PrivacyPage(), md, Page() (+34 more)

### Community 5 - "sitemap.ts"
Cohesion: 0.28
Nodes (8): dynamic, fetchStartupRoutes(), getStaticRoutes(), revalidate, SanityRoute, sitemap(), sitemapCache, ALL_STARTUP_ROUTES_QUERY

### Community 6 - "skiper26.tsx"
Cohesion: 0.11
Nodes (21): ANIM, getNextBoundary(), getPart(), Greeting(), scheduleBoundary(), scheduleMinuteTick(), msUntilNextMinute(), Part (+13 more)

### Community 7 - "app/layout.tsx"
Cohesion: 0.12
Nodes (14): AdSense(), AdsenseTypes, metadata, RootLayout(), BackToTopButton(), GtmScripts(), IosAddToHome(), isIos() (+6 more)

### Community 8 - "StartupForm.tsx"
Cohesion: 0.19
Nodes (15): OptimizedToastEditor(), Props, ToastEditor, ErrorsMap, extractCreatedId(), fetchFallback(), ImageUrlPreviewInput, ImageUrlPreviewInputProps (+7 more)

### Community 9 - "lucide-react"
Cohesion: 0.17
Nodes (15): Footer(), FooterProps, LinkItem, SocialLink, ImageUploadButton(), ImageUploadButtonProps, NewsletterSubscribe(), NewsletterSubscribeProps (+7 more)

### Community 10 - "workbox-4754cb34.js"
Cohesion: 0.06
Nodes (25): a, b(), constructor(), deleteCacheAndMetadata(), et, F, G, get() (+17 more)

### Community 11 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 12 - "contact-us/page.tsx"
Cohesion: 0.18
Nodes (13): metadata, SOCIAL, socials, Layout(), metadata, metadataBase, SOCIAL, Facebook() (+5 more)

### Community 13 - "EditStartupForm.tsx"
Cohesion: 0.11
Nodes (19): DeletePostButton(), Props, EditStartupForm(), EditStartupFormProps, ErrorsMap, ImageUrlPreviewInput, ImageUrlPreviewInputProps, loadImagePreview() (+11 more)

### Community 14 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 15 - "auth"
Cohesion: 0.13
Nodes (14): ALLOWED_IMAGE_TYPES, POST(), PUT(), POST(), DELETE(), GET(), POST(), POST() (+6 more)

### Community 16 - "Spechype — NextJs blog app"
Cohesion: 0.15
Nodes (12): Contributing, Deployment, Development Best Practices, Editors & Recommendations, Environment Variables, Getting Started, License, Project Overview (+4 more)

### Community 17 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, cross-env, dotenv, eslint, eslint-config-next, @eslint/eslintrc, tailwindcss, @tailwindcss/postcss (+8 more)

### Community 18 - "index.ts"
Cohesion: 0.08
Nodes (21): escapeHtml(), POST(), verifyWebhookSecret(), dynamic, next-sanity, sanity, sanity-plugin-markdown, @sanity/vision (+13 more)

### Community 19 - "[slug]/layout.tsx"
Cohesion: 0.29
Nodes (14): generateBaseKeywords(), generateKeywords(), generateMetadata(), generatePostMetadata(), getFallbackMetadata(), getSiteConfig(), getStartupData, isGameArticle() (+6 more)

### Community 20 - "CommentSection.tsx"
Cohesion: 0.30
Nodes (11): Comment, CommentSection(), CommentSectionProps, Comment, CommentSection(), CommentSectionProps, Avatar(), AvatarFallback() (+3 more)

### Community 21 - "manifest.json"
Cohesion: 0.14
Nodes (13): background_color, description, dir, display, display_override, icons, lang, name (+5 more)

### Community 22 - "auth.ts"
Cohesion: 0.36
Nodes (4): handlers, client, AUTHOR_BY_ID_QUERY, writeClient

### Community 23 - "react"
Cohesion: 0.12
Nodes (9): AdBannerTypes, metadata, SettingsLayoutProps, page(), metadata, siteNameUpper, SearchForm(), SearchFormReset() (+1 more)

### Community 24 - "route.js"
Cohesion: 0.22
Nodes (12): baseUrl, currentYear, dynamic, escapeXml(), fetchRssData(), generateRssXml(), GET(), getSlug() (+4 more)

### Community 25 - "View.tsx"
Cohesion: 0.53
Nodes (4): Ping(), View(), addDays(), STARTUP_VIEWS_QUERY

### Community 28 - "update/route.ts"
Cohesion: 0.47
Nodes (4): ALLOWED_PATCH_FIELDS, isSafeExternalUrl(), POST(), uploadImageFromUrlToSanity()

### Community 29 - "queries.ts"
Cohesion: 0.10
Nodes (19): guestCommentWindow, isGuestRateLimited(), POST(), StartupTypeCard, ALL_STARTUP_SLUGS, AUTHOR_BY_EMAIL_QUERY, AUTHOR_BY_GITHUB_ID_QUERY, COMMENT_COUNT_BY_STARTUP_QUERY (+11 more)

### Community 30 - "RedirectManager.tsx"
Cohesion: 0.18
Nodes (11): SettingsPage(), Redirect, RedirectManager(), SettingsDashboard(), SettingsDashboardProps, User, navigationItems, SettingsSidebar() (+3 more)

### Community 31 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, dev, lint, postbuild, prebuild, predev, start (+1 more)

### Community 32 - "next.config.ts"
Cohesion: 0.29
Nodes (4): nextConfig, withPWA, next-pwa, @sentry/nextjs

### Community 33 - "edit/page.tsx"
Cohesion: 0.31
Nodes (7): extractAuthorId(), extractUserId(), Page(), Props, Startup, ClientAccessDenied(), STARTUP_BY_SLUG_QUERY

### Community 35 - "next"
Cohesion: 0.17
Nodes (6): MyDocument, siteUrl, config, getRedirects(), proxy(), next

### Community 36 - "[id]/page.tsx"
Cohesion: 0.22
Nodes (10): dynamic, formatDateServer(), Page(), safeImageUrl(), StartupFromSanity, safeImageUrl(), StartupAuthor, StartupItem (+2 more)

### Community 37 - "[slug]/route.ts"
Cohesion: 0.47
Nodes (4): DB_findBySlug(), DB_updateBySlug(), GET(), PUT()

### Community 38 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, next, react, react-dom, @types/react, @types/react-dom

### Community 41 - "data.js"
Cohesion: 0.50
Nodes (3): features, platformTabs, socialProofStats

### Community 42 - "next-auth.d.ts"
Cohesion: 0.50
Nodes (3): jwt, next-auth, Session

### Community 43 - "SpecHype Brand Logo (logo.webp)"
Cohesion: 0.67
Nodes (4): SpecHype Brand Logo (logo.webp), Stylized S Monogram Rounded-Square Icon (Magenta-to-Blue Gradient), SpecHype Brand Identity, Two-Tone Uppercase Wordmark (Dark SPEC / Blue HYPE)

### Community 44 - "SpecHype Default Open Graph Brand Image"
Cohesion: 0.50
Nodes (4): SpecHype Default Open Graph Brand Image, Purple-to-Blue Gradient Rounded Square S Monogram Icon, SpecHype Brand Identity, SPECHYPE Two-Tone Dark Navy and Blue Wordmark

### Community 53 - "SpecHype Apple Touch Icon (Rounded Square S Logo)"
Cohesion: 0.67
Nodes (3): Purple-to-Indigo Diagonal Gradient Squircle Background, SpecHype Apple Touch Icon (Rounded Square S Logo), Stylized Bold White Letter S Monogram

### Community 54 - "SpecHype App Icon"
Cohesion: 0.67
Nodes (3): Purple-to-Blue Gradient Rounded Square Background, Stylized White S Monogram, SpecHype App Icon

## Knowledge Gaps
- **302 isolated node(s):** `graphify`, `Workflow: graphify`, `SOCIAL`, `metadata`, `socials` (+297 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 374 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `next.config.ts`, `StartupCard.tsx`, `cn`, `edit/page.tsx`, `[slug]/page.tsx`, `[id]/page.tsx`, `skiper26.tsx`, `app/layout.tsx`, `StartupForm.tsx`, `lucide-react`, `package.json`, `contact-us/page.tsx`, `EditStartupForm.tsx`, `[slug]/layout.tsx`, `CommentSection.tsx`, `View.tsx`, `queries.ts`, `RedirectManager.tsx`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `cn`, `StartupCard.tsx`, `package.json`, `[slug]/page.tsx`, `sitemap.ts`, `skiper26.tsx`, `app/layout.tsx`, `StartupForm.tsx`, `lucide-react`, `contact-us/page.tsx`, `EditStartupForm.tsx`, `auth`, `index.ts`, `[slug]/layout.tsx`, `auth.ts`, `react`, `route.js`, `View.tsx`, `update/route.ts`, `queries.ts`, `next.config.ts`, `edit/page.tsx`, `[id]/page.tsx`, `[slug]/route.ts`, `create/layout.tsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **What connects `graphify`, `Workflow: graphify`, `SOCIAL` to the rest of the system?**
  _302 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.053208137715179966 - nodes in this community are weakly interconnected._
- **Should `StartupCard.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05429864253393665 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.045454545454545456 - nodes in this community are weakly interconnected._