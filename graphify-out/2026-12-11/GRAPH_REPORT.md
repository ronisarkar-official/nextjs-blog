# Graph Report - spechype-blog  (2026-12-11)

## Corpus Check
- 137 files · ~56,023 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 781 nodes · 1624 edges · 61 communities (42 shown, 19 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7183250`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cn
- StartupCard.tsx
- dependencies
- package.json
- [slug]/page.tsx
- index.ts
- skiper26.tsx
- app/layout.tsx
- StartupForm.tsx
- lucide-react
- analytics/page.tsx
- components.json
- contact-us/page.tsx
- EditStartupForm.tsx
- compilerOptions
- auth
- Spechype — NextJs blog app
- devDependencies
- client.ts
- [slug]/layout.tsx
- CommentSection.tsx
- manifest.json
- next
- react
- route.js
- OptimizedToastEditor.tsx
- Buy Me a Coffee Sponsorship (ronisarkar)
- update/route.ts
- comments/route.ts
- RedirectManager.tsx
- scripts
- next.config.ts
- edit/page.tsx
- eslint.config.mjs
- proxy.ts
- [id]/page.tsx
- [slug]/route.ts
- overrides
- rules/graphify.md
- terms-and-condition/page.tsx
- data.js
- next-auth.d.ts
- SpecHype Brand Logo (logo.webp)
- SpecHype Default Open Graph Brand Image
- workflows/graphify.md
- Google AdSense ads.txt (pub-3533195027100960)
- _document.js
- robots.ts
- disclaimer/page.tsx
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
8. `Page()` - 18 edges
9. `Input()` - 18 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Page()` --calls--> `Button()`  [EXTRACTED]
  app/(root)/admin/page.tsx → components/ui/button.tsx
- `Home()` --calls--> `FeedClient()`  [EXTRACTED]
  app/(root)/page.tsx → components/FeedClient.tsx
- `Home()` --calls--> `SearchForm()`  [EXTRACTED]
  app/(root)/page.tsx → components/SearchForm.tsx
- `Loading()` --calls--> `Skeleton()`  [EXTRACTED]
  app/(root)/settings/loading.tsx → components/ui/skeleton.tsx
- `SettingsPage()` --calls--> `auth`  [EXTRACTED]
  app/(root)/settings/page.tsx → auth.ts

## Import Cycles
- None detected.

## Communities (61 total, 19 thin omitted)

### Community 0 - "cn"
Cohesion: 0.05
Nodes (51): signOut, Category(), CategoryProps, STARTUP_CATEGORIES, ModeToggle(), handleSignOut(), Navbar(), Session (+43 more)

### Community 1 - "StartupCard.tsx"
Cohesion: 0.05
Nodes (41): Loading(), Loading(), Loading(), FeedClient(), FeedClientProps, builder, fetchStartup(), isStale() (+33 more)

### Community 2 - "dependencies"
Cohesion: 0.05
Nodes (42): dependencies, babel-plugin-react-compiler, class-variance-authority, clsx, dompurify, framer-motion, imagekit, imagekitio-react (+34 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (33): name, packageManager, private, version, babel-plugin-react-compiler, cross-env, dotenv, eslint (+25 more)

### Community 4 - "[slug]/page.tsx"
Cohesion: 0.05
Nodes (42): md, renderMarkdownWithIds(), revalidate, SANITIZE_OPTIONS, slugify(), StartupPost, dynamic, fetchStartupRoutes() (+34 more)

### Community 5 - "index.ts"
Cohesion: 0.14
Nodes (12): dynamic, sanity, sanity-plugin-markdown, @sanity/vision, author, comment, schema, playlist (+4 more)

### Community 6 - "skiper26.tsx"
Cohesion: 0.11
Nodes (21): ANIM, getNextBoundary(), getPart(), Greeting(), scheduleBoundary(), scheduleMinuteTick(), msUntilNextMinute(), Part (+13 more)

### Community 7 - "app/layout.tsx"
Cohesion: 0.15
Nodes (13): AdSense(), AdsenseTypes, metadata, RootLayout(), BackToTopButton(), GtmScripts(), IosAddToHome(), isIos() (+5 more)

### Community 8 - "StartupForm.tsx"
Cohesion: 0.16
Nodes (16): page(), NewsletterSubscribe(), NewsletterSubscribeProps, ErrorsMap, extractCreatedId(), fetchFallback(), ImageUrlPreviewInput, ImageUrlPreviewInputProps (+8 more)

### Community 9 - "lucide-react"
Cohesion: 0.24
Nodes (11): FooterProps, LinkItem, SocialLink, ImageUploadButton(), ImageUploadButtonProps, SettingsForm(), SettingsFormProps, User (+3 more)

### Community 10 - "analytics/page.tsx"
Cohesion: 0.22
Nodes (25): handleSignIn(), Page(), DMCAPage(), metadata, metadata, PrivacyPage(), Page(), dynamic (+17 more)

### Community 11 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 12 - "contact-us/page.tsx"
Cohesion: 0.16
Nodes (14): metadata, SOCIAL, socials, Layout(), metadata, metadataBase, SOCIAL, Footer() (+6 more)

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

### Community 18 - "client.ts"
Cohesion: 0.14
Nodes (13): escapeHtml(), POST(), verifyWebhookSecret(), dynamic, fetchCache, Home(), next-sanity, apiVersion (+5 more)

### Community 19 - "[slug]/layout.tsx"
Cohesion: 0.29
Nodes (14): generateBaseKeywords(), generateKeywords(), generateMetadata(), generatePostMetadata(), getFallbackMetadata(), getSiteConfig(), getStartupData, isGameArticle() (+6 more)

### Community 20 - "CommentSection.tsx"
Cohesion: 0.30
Nodes (11): Comment, CommentSection(), CommentSectionProps, Comment, CommentSection(), CommentSectionProps, Avatar(), AvatarFallback() (+3 more)

### Community 21 - "manifest.json"
Cohesion: 0.14
Nodes (13): background_color, description, dir, display, display_override, icons, lang, name (+5 more)

### Community 22 - "next"
Cohesion: 0.29
Nodes (5): handlers, next, client, AUTHOR_BY_ID_QUERY, writeClient

### Community 23 - "react"
Cohesion: 0.23
Nodes (5): AdBannerTypes, SettingsLayoutProps, SearchForm(), SearchFormReset(), react

### Community 24 - "route.js"
Cohesion: 0.22
Nodes (12): baseUrl, currentYear, dynamic, escapeXml(), fetchRssData(), generateRssXml(), GET(), getSlug() (+4 more)

### Community 25 - "OptimizedToastEditor.tsx"
Cohesion: 0.33
Nodes (4): OptimizedToastEditor(), Props, ToastEditor, next-themes

### Community 28 - "update/route.ts"
Cohesion: 0.60
Nodes (4): ALLOWED_PATCH_FIELDS, isSafeExternalUrl(), POST(), uploadImageFromUrlToSanity()

### Community 29 - "comments/route.ts"
Cohesion: 0.50
Nodes (3): guestCommentWindow, isGuestRateLimited(), POST()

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
Cohesion: 0.39
Nodes (6): extractAuthorId(), extractUserId(), Page(), Props, Startup, ClientAccessDenied()

### Community 35 - "proxy.ts"
Cohesion: 0.67
Nodes (3): config, getRedirects(), proxy()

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
- **298 isolated node(s):** `ANIM`, `SOCIAL`, `metadata`, `socials`, `metadata` (+293 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 355 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `cn`, `StartupCard.tsx`, `package.json`, `[slug]/page.tsx`, `skiper26.tsx`, `app/layout.tsx`, `lucide-react`, `analytics/page.tsx`, `contact-us/page.tsx`, `EditStartupForm.tsx`, `auth`, `client.ts`, `[slug]/layout.tsx`, `react`, `route.js`, `OptimizedToastEditor.tsx`, `update/route.ts`, `comments/route.ts`, `next.config.ts`, `edit/page.tsx`, `proxy.ts`, `[id]/page.tsx`, `[slug]/route.ts`, `terms-and-condition/page.tsx`, `_document.js`, `robots.ts`, `disclaimer/page.tsx`, `create/layout.tsx`?**
  _High betweenness centrality (0.190) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `cn`, `StartupCard.tsx`, `package.json`, `[slug]/page.tsx`, `skiper26.tsx`, `app/layout.tsx`, `StartupForm.tsx`, `lucide-react`, `analytics/page.tsx`, `contact-us/page.tsx`, `EditStartupForm.tsx`, `[slug]/layout.tsx`, `CommentSection.tsx`, `OptimizedToastEditor.tsx`, `RedirectManager.tsx`, `next.config.ts`, `edit/page.tsx`, `[id]/page.tsx`, `terms-and-condition/page.tsx`, `disclaimer/page.tsx`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **What connects `ANIM`, `SOCIAL`, `metadata` to the rest of the system?**
  _298 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.05432595573440644 - nodes in this community are weakly interconnected._
- **Should `StartupCard.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05411764705882353 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._