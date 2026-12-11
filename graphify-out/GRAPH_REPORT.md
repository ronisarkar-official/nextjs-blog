# Graph Report - spechype-blog  (2026-12-11)

## Corpus Check
- 159 files · ~62,455 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .map 2, .ico 1)

## Summary
- 951 nodes · 2155 edges · 65 communities (49 shown, 16 thin omitted)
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
- Card
- sitemap.ts
- skiper26.tsx
- app/layout.tsx
- StartupForm.tsx
- Button
- workbox-4754cb34.js
- components.json
- contact-us/page.tsx
- EditStartupForm.tsx
- compilerOptions
- getAdminSession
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
- lucide-react
- scripts
- next.config.ts
- edit/page.tsx
- eslint.config.mjs
- next
- [id]/page.tsx
- [slug]/route.ts
- overrides
- rules/graphify.md
- admin-auth.ts
- data.js
- next-auth.d.ts
- SpecHype Brand Logo (logo.webp)
- SpecHype Default Open Graph Brand Image
- workflows/graphify.md
- Google AdSense ads.txt (pub-3533195027100960)
- [slug]/page.tsx
- auth
- users/page.tsx
- client.ts
- create/layout.tsx
- SpecHype Apple Touch Icon (Rounded Square S Logo)
- SpecHype App Icon
- tailwindcss
- postcss.config.mjs
- { GET, POST }
- ArticleRender.tsx
- comments/page.tsx
- terms-and-condition/page.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 83 edges
2. `cn()` - 73 edges
3. `next` - 66 edges
4. `Button()` - 43 edges
5. `lucide-react` - 40 edges
6. `client` - 36 edges
7. `auth` - 33 edges
8. `Card` - 30 edges
9. `Input()` - 26 edges
10. `s` - 19 edges

## Surprising Connections (you probably didn't know these)
- `AdminCommentsPage()` --calls--> `AdminCommentsTable()`  [EXTRACTED]
  app/admin/(dashboard)/comments/page.tsx → components/admin/AdminCommentsTable.tsx
- `AdminSubscribersPage()` --calls--> `AdminSubscribersTable()`  [EXTRACTED]
  app/admin/(dashboard)/subscribers/page.tsx → components/admin/AdminSubscribersTable.tsx
- `PUT()` --calls--> `requireAdminApi()`  [EXTRACTED]
  app/api/redirects/[id]/route.ts → lib/admin-auth.ts
- `Loading()` --calls--> `Skeleton()`  [EXTRACTED]
  app/(root)/settings/loading.tsx → components/ui/skeleton.tsx
- `SettingsPage()` --calls--> `SettingsDashboard()`  [EXTRACTED]
  app/(root)/settings/page.tsx → components/SettingsDashboard.tsx

## Import Cycles
- None detected.

## Communities (65 total, 16 thin omitted)

### Community 0 - "cn"
Cohesion: 0.06
Nodes (47): handleSignOut(), signOut, Category(), CategoryProps, STARTUP_CATEGORIES, ModeToggle(), handleSignOut(), Navbar() (+39 more)

### Community 1 - "StartupCard.tsx"
Cohesion: 0.05
Nodes (46): dynamic, fetchCache, Home(), Loading(), Loading(), Loading(), FeedClient(), FeedClientProps (+38 more)

### Community 2 - "dependencies"
Cohesion: 0.05
Nodes (44): dependencies, babel-plugin-react-compiler, class-variance-authority, clsx, dompurify, easymde, framer-motion, imagekit (+36 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (33): name, packageManager, private, version, babel-plugin-react-compiler, cross-env, dotenv, easymde (+25 more)

### Community 4 - "Card"
Cohesion: 0.16
Nodes (34): AdminOverviewPage(), dynamic, RecentComment, RecentPost, AdminSystemPage(), dynamic, AdminLoginPage(), handleSignIn() (+26 more)

### Community 5 - "sitemap.ts"
Cohesion: 0.28
Nodes (8): dynamic, fetchStartupRoutes(), getStaticRoutes(), revalidate, SanityRoute, sitemap(), sitemapCache, ALL_STARTUP_ROUTES_QUERY

### Community 6 - "skiper26.tsx"
Cohesion: 0.11
Nodes (21): ANIM, getNextBoundary(), getPart(), Greeting(), scheduleBoundary(), scheduleMinuteTick(), msUntilNextMinute(), Part (+13 more)

### Community 7 - "app/layout.tsx"
Cohesion: 0.15
Nodes (13): AdSense(), AdsenseTypes, metadata, RootLayout(), BackToTopButton(), GtmScripts(), IosAddToHome(), isIos() (+5 more)

### Community 8 - "StartupForm.tsx"
Cohesion: 0.16
Nodes (16): OptimizedToastEditor(), Props, ToastEditor, ErrorsMap, extractCreatedId(), fetchFallback(), ImageUrlPreviewInput, ImageUrlPreviewInputProps (+8 more)

### Community 9 - "Button"
Cohesion: 0.14
Nodes (22): AdminPostsPage(), dynamic, AdminCommentItem, AdminCommentsTable(), AdminPostItem, AdminPostsTable(), AdminSubscriberItem, AdminSubscribersTable() (+14 more)

### Community 10 - "workbox-4754cb34.js"
Cohesion: 0.06
Nodes (25): a, b(), constructor(), deleteCacheAndMetadata(), et, F, G, get() (+17 more)

### Community 11 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 12 - "contact-us/page.tsx"
Cohesion: 0.16
Nodes (14): metadata, SOCIAL, socials, Layout(), metadata, metadataBase, SOCIAL, Footer() (+6 more)

### Community 13 - "EditStartupForm.tsx"
Cohesion: 0.12
Nodes (18): DeletePostButton(), Props, EditStartupForm(), EditStartupFormProps, ErrorsMap, ImageUrlPreviewInput, ImageUrlPreviewInputProps, loadImagePreview() (+10 more)

### Community 14 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 15 - "getAdminSession"
Cohesion: 0.27
Nodes (5): POST(), POST(), DELETE(), DELETE(), getAdminSession()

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
Cohesion: 0.26
Nodes (15): generateBaseKeywords(), generateKeywords(), generateMetadata(), generatePostMetadata(), getFallbackMetadata(), getSiteConfig(), getStartupData, isGameArticle() (+7 more)

### Community 20 - "CommentSection.tsx"
Cohesion: 0.30
Nodes (11): Comment, CommentSection(), CommentSectionProps, Comment, CommentSection(), CommentSectionProps, Avatar(), AvatarFallback() (+3 more)

### Community 21 - "manifest.json"
Cohesion: 0.14
Nodes (13): background_color, description, dir, display, display_override, icons, lang, name (+5 more)

### Community 22 - "auth.ts"
Cohesion: 0.18
Nodes (10): guestCommentWindow, isGuestRateLimited(), POST(), handlers, isBootstrapAdmin(), parseEnvList(), AUTHOR_BY_ID_QUERY, COMMENTS_BY_STARTUP_QUERY (+2 more)

### Community 23 - "react"
Cohesion: 0.13
Nodes (10): AdminRedirectsPage(), dynamic, metadata, AdBannerTypes, SettingsLayoutProps, Redirect, RedirectManager(), Props (+2 more)

### Community 24 - "route.js"
Cohesion: 0.22
Nodes (12): baseUrl, currentYear, dynamic, escapeXml(), fetchRssData(), generateRssXml(), GET(), getSlug() (+4 more)

### Community 25 - "View.tsx"
Cohesion: 0.53
Nodes (4): Ping(), View(), addDays(), STARTUP_VIEWS_QUERY

### Community 28 - "update/route.ts"
Cohesion: 0.60
Nodes (4): ALLOWED_PATCH_FIELDS, isSafeExternalUrl(), POST(), uploadImageFromUrlToSanity()

### Community 29 - "queries.ts"
Cohesion: 0.12
Nodes (15): AdminSubscribersPage(), dynamic, ADMIN_OVERVIEW_STATS_QUERY, ADMIN_STARTUPS_QUERY, ADMIN_SUBSCRIBERS_QUERY, ALL_STARTUP_SLUGS, AUTHOR_BY_EMAIL_QUERY, AUTHOR_BY_GITHUB_ID_QUERY (+7 more)

### Community 30 - "lucide-react"
Cohesion: 0.20
Nodes (12): ImageUploadButton(), ImageUploadButtonProps, SettingsDashboard(), SettingsDashboardProps, User, SettingsForm(), SettingsFormProps, User (+4 more)

### Community 31 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, dev, lint, postbuild, prebuild, predev, start (+1 more)

### Community 32 - "next.config.ts"
Cohesion: 0.29
Nodes (4): nextConfig, withPWA, next-pwa, @sentry/nextjs

### Community 33 - "edit/page.tsx"
Cohesion: 0.39
Nodes (6): extractAuthorId(), extractUserId(), Page(), Props, Startup, ClientAccessDenied()

### Community 35 - "next"
Cohesion: 0.20
Nodes (4): MyDocument, siteUrl, metadata, next

### Community 36 - "[id]/page.tsx"
Cohesion: 0.22
Nodes (10): dynamic, formatDateServer(), Page(), safeImageUrl(), StartupFromSanity, safeImageUrl(), StartupAuthor, StartupItem (+2 more)

### Community 37 - "[slug]/route.ts"
Cohesion: 0.47
Nodes (4): DB_findBySlug(), DB_updateBySlug(), GET(), PUT()

### Community 38 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, next, react, react-dom, @types/react, @types/react-dom

### Community 40 - "admin-auth.ts"
Cohesion: 0.19
Nodes (13): GET(), DELETE(), GET(), PATCH(), PATCH(), POST(), DELETE(), GET() (+5 more)

### Community 41 - "data.js"
Cohesion: 0.50
Nodes (3): features, platformTabs, socialProofStats

### Community 42 - "next-auth.d.ts"
Cohesion: 0.33
Nodes (5): JWT, next-auth, next-auth/jwt, Session, UserRole

### Community 43 - "SpecHype Brand Logo (logo.webp)"
Cohesion: 0.67
Nodes (4): SpecHype Brand Logo (logo.webp), Stylized S Monogram Rounded-Square Icon (Magenta-to-Blue Gradient), SpecHype Brand Identity, Two-Tone Uppercase Wordmark (Dark SPEC / Blue HYPE)

### Community 44 - "SpecHype Default Open Graph Brand Image"
Cohesion: 0.50
Nodes (4): SpecHype Default Open Graph Brand Image, Purple-to-Blue Gradient Rounded Square S Monogram Icon, SpecHype Brand Identity, SPECHYPE Two-Tone Dark Navy and Blue Wordmark

### Community 47 - "[slug]/page.tsx"
Cohesion: 0.12
Nodes (15): md, renderMarkdownWithIds(), revalidate, SANITIZE_OPTIONS, slugify(), StartupPost, ShareButton(), HeadingItem (+7 more)

### Community 49 - "auth"
Cohesion: 0.22
Nodes (9): ALLOWED_IMAGE_TYPES, POST(), PUT(), SettingsPage(), page(), auth, createPitch(), parseServerActionResponse() (+1 more)

### Community 50 - "users/page.tsx"
Cohesion: 0.23
Nodes (9): AdminDashboardLayout(), dynamic, AdminUsersPage(), dynamic, AdminShell(), AdminShellProps, navItems, requireAdmin() (+1 more)

### Community 51 - "client.ts"
Cohesion: 0.25
Nodes (6): PROTECTED_PREFIXES, PUT(), config, getRedirects(), proxy(), client

### Community 53 - "SpecHype Apple Touch Icon (Rounded Square S Logo)"
Cohesion: 0.67
Nodes (3): Purple-to-Indigo Diagonal Gradient Squircle Background, SpecHype Apple Touch Icon (Rounded Square S Logo), Stylized Bold White Letter S Monogram

### Community 54 - "SpecHype App Icon"
Cohesion: 0.67
Nodes (3): Purple-to-Blue Gradient Rounded Square Background, Stylized White S Monogram, SpecHype App Icon

### Community 62 - "ArticleRender.tsx"
Cohesion: 0.27
Nodes (6): ArticleCopyHandler(), ArticleRenderer(), Callout(), ExampleUsage(), serverProcessHtml(), dompurify

### Community 63 - "comments/page.tsx"
Cohesion: 0.50
Nodes (3): AdminCommentsPage(), dynamic, ADMIN_COMMENTS_QUERY

## Knowledge Gaps
- **326 isolated node(s):** `ANIM`, `SOCIAL`, `metadata`, `socials`, `metadata` (+321 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 399 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `cn`, `StartupCard.tsx`, `package.json`, `Card`, `skiper26.tsx`, `app/layout.tsx`, `StartupForm.tsx`, `Button`, `contact-us/page.tsx`, `EditStartupForm.tsx`, `[slug]/layout.tsx`, `CommentSection.tsx`, `View.tsx`, `queries.ts`, `lucide-react`, `next.config.ts`, `edit/page.tsx`, `next`, `[id]/page.tsx`, `[slug]/page.tsx`, `auth`, `users/page.tsx`, `ArticleRender.tsx`, `comments/page.tsx`, `terms-and-condition/page.tsx`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Why does `next` connect `next` to `cn`, `StartupCard.tsx`, `package.json`, `Card`, `sitemap.ts`, `skiper26.tsx`, `app/layout.tsx`, `StartupForm.tsx`, `Button`, `contact-us/page.tsx`, `EditStartupForm.tsx`, `getAdminSession`, `index.ts`, `[slug]/layout.tsx`, `auth.ts`, `react`, `route.js`, `View.tsx`, `update/route.ts`, `next.config.ts`, `edit/page.tsx`, `[id]/page.tsx`, `[slug]/route.ts`, `admin-auth.ts`, `[slug]/page.tsx`, `auth`, `users/page.tsx`, `client.ts`, `create/layout.tsx`, `terms-and-condition/page.tsx`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **What connects `ANIM`, `SOCIAL`, `metadata` to the rest of the system?**
  _326 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.05920745920745921 - nodes in this community are weakly interconnected._
- **Should `StartupCard.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05200501253132832 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.045454545454545456 - nodes in this community are weakly interconnected._