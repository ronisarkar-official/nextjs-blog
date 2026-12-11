# Graph Report - spechype-blog  (2026-12-11)

## Corpus Check
- 139 files · ~56,793 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .map 2, .ico 1)

## Summary
- 874 nodes · 1848 edges · 62 communities (46 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7183250`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cn
- types.ts
- dependencies
- package.json
- [slug]/page.tsx
- index.ts
- Greeting.tsx
- app/layout.tsx
- StartupForm.tsx
- Button
- workbox-4754cb34.js
- components.json
- contact-us/page.tsx
- EditStartupForm.tsx
- compilerOptions
- auth
- Spechype — NextJs blog app
- devDependencies
- webhook/route.ts
- [slug]/layout.tsx
- CommentSection.tsx
- manifest.json
- auth.ts
- create/page.tsx
- route.js
- Category.tsx
- Buy Me a Coffee Sponsorship (ronisarkar)
- update/route.ts
- comments/route.ts
- react
- scripts
- next.config.ts
- edit/page.tsx
- eslint.config.mjs
- next
- [id]/page.tsx
- [slug]/route.ts
- overrides
- rules/graphify.md
- (root)/page.tsx
- data.js
- next-auth.d.ts
- SpecHype Brand Logo (logo.webp)
- SpecHype Default Open Graph Brand Image
- workflows/graphify.md
- Google AdSense ads.txt (pub-3533195027100960)
- skiper26.tsx
- StartupCard.tsx
- Skeleton
- AdBanner.tsx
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
10. `Input()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `DropdownMenuSubTrigger` --calls--> `cn()`  [EXTRACTED]
  components/ui/dropdown-menu.tsx → lib/utils.ts
- `DropdownMenuSubContent` --calls--> `cn()`  [EXTRACTED]
  components/ui/dropdown-menu.tsx → lib/utils.ts
- `DropdownMenuCheckboxItem` --calls--> `cn()`  [EXTRACTED]
  components/ui/dropdown-menu.tsx → lib/utils.ts
- `DropdownMenuRadioItem` --calls--> `cn()`  [EXTRACTED]
  components/ui/dropdown-menu.tsx → lib/utils.ts
- `DropdownMenuShortcut()` --calls--> `cn()`  [EXTRACTED]
  components/ui/dropdown-menu.tsx → lib/utils.ts

## Import Cycles
- None detected.

## Communities (62 total, 16 thin omitted)

### Community 0 - "cn"
Cohesion: 0.09
Nodes (49): handleSignIn(), Page(), DMCAPage(), metadata, metadata, PrivacyPage(), Page(), dynamic (+41 more)

### Community 1 - "types.ts"
Cohesion: 0.09
Nodes (22): AllSanitySchemaTypes, AuthorReference, Comment, CommentReference, Geopoint, Markdown, Playlist, Redirect (+14 more)

### Community 2 - "dependencies"
Cohesion: 0.05
Nodes (44): dependencies, babel-plugin-react-compiler, class-variance-authority, clsx, dompurify, easymde, framer-motion, imagekit (+36 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (36): name, packageManager, private, version, babel-plugin-react-compiler, cross-env, dotenv, easymde (+28 more)

### Community 4 - "[slug]/page.tsx"
Cohesion: 0.05
Nodes (42): md, renderMarkdownWithIds(), revalidate, SANITIZE_OPTIONS, slugify(), StartupPost, dynamic, fetchStartupRoutes() (+34 more)

### Community 5 - "index.ts"
Cohesion: 0.23
Nodes (8): sanity, author, comment, schema, playlist, redirect, startup, subscriber

### Community 6 - "Greeting.tsx"
Cohesion: 0.19
Nodes (10): ANIM, getNextBoundary(), getPart(), Greeting(), scheduleBoundary(), scheduleMinuteTick(), msUntilNextMinute(), Part (+2 more)

### Community 7 - "app/layout.tsx"
Cohesion: 0.08
Nodes (28): AdSense(), AdsenseTypes, metadata, RootLayout(), signOut, BackToTopButton(), ModeToggle(), GtmScripts() (+20 more)

### Community 8 - "StartupForm.tsx"
Cohesion: 0.17
Nodes (16): OptimizedToastEditor(), Props, ToastEditor, ErrorsMap, extractCreatedId(), fetchFallback(), ImageUrlPreviewInput, ImageUrlPreviewInputProps (+8 more)

### Community 9 - "Button"
Cohesion: 0.19
Nodes (13): FooterProps, LinkItem, SocialLink, ImageUploadButton(), ImageUploadButtonProps, NewsletterSubscribe(), NewsletterSubscribeProps, SettingsForm() (+5 more)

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
Nodes (18): DeletePostButton(), EditStartupForm(), EditStartupFormProps, ErrorsMap, ImageUrlPreviewInput, ImageUrlPreviewInputProps, loadImagePreview(), mapZodFieldErrors() (+10 more)

### Community 14 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 15 - "auth"
Cohesion: 0.12
Nodes (15): ALLOWED_IMAGE_TYPES, POST(), PUT(), POST(), DELETE(), GET(), POST(), POST() (+7 more)

### Community 16 - "Spechype — NextJs blog app"
Cohesion: 0.15
Nodes (12): Contributing, Deployment, Development Best Practices, Editors & Recommendations, Environment Variables, Getting Started, License, Project Overview (+4 more)

### Community 17 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, cross-env, dotenv, eslint, eslint-config-next, @eslint/eslintrc, tailwindcss, @tailwindcss/postcss (+8 more)

### Community 18 - "webhook/route.ts"
Cohesion: 0.17
Nodes (11): escapeHtml(), POST(), verifyWebhookSecret(), dynamic, next-sanity, apiVersion, dataset, projectId (+3 more)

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
Cohesion: 0.30
Nodes (4): handlers, client, AUTHOR_BY_ID_QUERY, writeClient

### Community 23 - "create/page.tsx"
Cohesion: 0.53
Nodes (3): page(), SearchForm(), SearchFormReset()

### Community 24 - "route.js"
Cohesion: 0.22
Nodes (12): baseUrl, currentYear, dynamic, escapeXml(), fetchRssData(), generateRssXml(), GET(), getSlug() (+4 more)

### Community 25 - "Category.tsx"
Cohesion: 0.21
Nodes (11): Category(), CategoryProps, STARTUP_CATEGORIES, SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton (+3 more)

### Community 28 - "update/route.ts"
Cohesion: 0.47
Nodes (4): ALLOWED_PATCH_FIELDS, isSafeExternalUrl(), POST(), uploadImageFromUrlToSanity()

### Community 29 - "comments/route.ts"
Cohesion: 0.40
Nodes (4): guestCommentWindow, isGuestRateLimited(), POST(), STARTUP_ID_BY_SLUG

### Community 30 - "react"
Cohesion: 0.13
Nodes (15): SettingsLayoutProps, Props, BeforeInstallPromptEvent, Redirect, RedirectManager(), SettingsDashboard(), SettingsDashboardProps, User (+7 more)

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
Cohesion: 0.10
Nodes (9): MyDocument, siteUrl, metadata, metadata, siteNameUpper, config, getRedirects(), proxy() (+1 more)

### Community 36 - "[id]/page.tsx"
Cohesion: 0.22
Nodes (10): dynamic, formatDateServer(), Page(), safeImageUrl(), StartupFromSanity, safeImageUrl(), StartupAuthor, StartupItem (+2 more)

### Community 37 - "[slug]/route.ts"
Cohesion: 0.47
Nodes (4): DB_findBySlug(), DB_updateBySlug(), GET(), PUT()

### Community 38 - "overrides"
Cohesion: 0.33
Nodes (6): overrides, next, react, react-dom, @types/react, @types/react-dom

### Community 40 - "(root)/page.tsx"
Cohesion: 0.22
Nodes (9): dynamic, fetchCache, Home(), FeedClient(), FeedClientProps, StartupCardSkeleton(), StartupTypeCard, SanityLive (+1 more)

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

### Community 47 - "skiper26.tsx"
Cohesion: 0.27
Nodes (11): Animation, AnimationStart, AnimationVariant, createAnimation(), generateSVG(), getPositionCoords(), getTransformOrigin(), Options() (+3 more)

### Community 49 - "StartupCard.tsx"
Cohesion: 0.24
Nodes (10): builder, fetchStartup(), isStale(), startupCache, Startupposts(), urlFor(), formatDate(), @sanity/image-url (+2 more)

### Community 50 - "Skeleton"
Cohesion: 0.46
Nodes (4): Loading(), Loading(), Loading(), Skeleton()

### Community 53 - "SpecHype Apple Touch Icon (Rounded Square S Logo)"
Cohesion: 0.67
Nodes (3): Purple-to-Indigo Diagonal Gradient Squircle Background, SpecHype Apple Touch Icon (Rounded Square S Logo), Stylized Bold White Letter S Monogram

### Community 54 - "SpecHype App Icon"
Cohesion: 0.67
Nodes (3): Purple-to-Blue Gradient Rounded Square Background, Stylized White S Monogram, SpecHype App Icon

## Knowledge Gaps
- **302 isolated node(s):** `ANIM`, `SOCIAL`, `metadata`, `socials`, `metadata` (+297 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 374 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `cn`, `package.json`, `[slug]/page.tsx`, `Greeting.tsx`, `app/layout.tsx`, `StartupForm.tsx`, `Button`, `contact-us/page.tsx`, `EditStartupForm.tsx`, `auth`, `webhook/route.ts`, `[slug]/layout.tsx`, `auth.ts`, `create/page.tsx`, `route.js`, `update/route.ts`, `comments/route.ts`, `next.config.ts`, `edit/page.tsx`, `[id]/page.tsx`, `[slug]/route.ts`, `StartupCard.tsx`, `create/layout.tsx`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Why does `react` connect `react` to `cn`, `package.json`, `[slug]/page.tsx`, `Greeting.tsx`, `app/layout.tsx`, `StartupForm.tsx`, `Button`, `contact-us/page.tsx`, `EditStartupForm.tsx`, `[slug]/layout.tsx`, `CommentSection.tsx`, `create/page.tsx`, `Category.tsx`, `next.config.ts`, `edit/page.tsx`, `next`, `[id]/page.tsx`, `(root)/page.tsx`, `skiper26.tsx`, `StartupCard.tsx`, `Skeleton`, `AdBanner.tsx`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **What connects `ANIM`, `SOCIAL`, `metadata` to the rest of the system?**
  _302 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.08509615384615385 - nodes in this community are weakly interconnected._
- **Should `types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.045454545454545456 - nodes in this community are weakly interconnected._