# Graph Report - shubham-portfolio  (2026-12-24)

## Corpus Check
- 72 files · ~21,394 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .jsonc 2, .ico 1)

## Summary
- 460 nodes · 755 edges · 30 communities (21 shown, 9 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 41 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `abf3f9df`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- section-content.constant.ts
- scripts
- contact.ts
- deploy.yml
- Header
- Angular CLI Build Targets
- Angular Workspace Configuration
- Brand Icons & Social Preview
- Frontend & JS Tech Icons
- Angular Section & Layout Templates
- home.ts
- deploy
- Resume & Career Experience
- Cloud & Container Tech Icons
- C# & .NET Tech Icons
- PostgreSQL & Redis Icons
- SD Favicon SVG Assets
- AI & Portfolio Dev Guidelines
- SD Brand Icon Template
- Open Graph Preview Template
- Shell
- App Root Outlet Template
- Index HTML & SEO Metadata
- middleware-loader.entry.ts
- ThemeService
- package.json
- dev-HeztVd/worker.js

## God Nodes (most connected - your core abstractions)
1. `@angular/core` - 36 edges
2. `@angular/router` - 16 edges
3. `Header` - 14 edges
4. `RevealOnScroll` - 14 edges
5. `IconName` - 14 edges
6. `ThemeService` - 13 edges
7. `Shell` - 12 edges
8. `scripts` - 12 edges
9. `Home` - 11 edges
10. `IconTone` - 11 edges

## Surprising Connections (you probably didn't know these)
- `HTML Resume Source` --semantically_similar_to--> `Shubham Deshmukh Resume PDF`  [INFERRED] [semantically similar]
  resume/resume.html → public/assets/documents/Shubham_Deshmukh_Resume.pdf
- `1. Visual Identity & Theme Architecture` --references--> `ThemeService`  [INFERRED]
  docs/design-system.md → src/app/services/theme/theme.service.ts
- `6. Accessibility Requirements` --references--> `RevealOnScroll`  [INFERRED]
  docs/design-system.md → src/app/core/directives/reveal-on-scroll/reveal-on-scroll.ts
- `7. Resolved Inconsistencies & Deferred Items` --references--> `RevealOnScroll`  [INFERRED]
  docs/design-system.md → src/app/core/directives/reveal-on-scroll/reveal-on-scroll.ts
- `7. Resolved Inconsistencies & Deferred Items` --references--> `Header`  [INFERRED]
  docs/design-system.md → src/app/layout/header/header.ts

## Import Cycles
- None detected.

## Communities (30 total, 9 thin omitted)

### Community 0 - "section-content.constant.ts"
Cohesion: 0.11
Nodes (24): SOCIAL_LINKS, ABOUT_CONTENT, CONTACT_CONTENT, EXPERIENCE_CONTENT, HOME_CONTENT, PROJECTS_CONTENT, SKILLS_CONTENT, Experience (+16 more)

### Community 1 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, build:cloudflare, deploy:cloudflare, deploy:cloudflare:preview, ng, preview:cloudflare, start (+4 more)

### Community 2 - "contact.ts"
Cohesion: 0.09
Nodes (19): ICON_PATHS, ICON_TONE_CLASSES, RevealOnScroll, MockIntersectionObserver, TestHost, About, Contact, Skills (+11 more)

### Community 3 - "deploy.yml"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, jobs, validate, name, on, pull_request (+15 more)

### Community 4 - "Header"
Cohesion: 0.08
Nodes (18): 1. Visual Identity & Theme Architecture, 2. Color Tokens, 3. Typography & Font Strategy, 4. Layout, Spacing, Radii & Motion, 5. Component Variants & Interaction States, 6. Accessibility Requirements, 7. Resolved Inconsistencies & Deferred Items, Atmospheric, Shadow & Wave Tokens (+10 more)

### Community 5 - "Angular CLI Build Targets"
Cohesion: 0.07
Nodes (29): build, serve, test, builder, configurations, defaultConfiguration, options, development (+21 more)

### Community 6 - "Angular Workspace Configuration"
Cohesion: 0.12
Nodes (15): cli, analytics, packageManager, newProjectRoot, projects, shubham-portfolio, $schema, style (+7 more)

### Community 7 - "Brand Icons & Social Preview"
Cohesion: 0.20
Nodes (12): Apple Touch Icon (SD Monogram), Full-Bleed Gradient SD Monogram, Favicon 32x32 (SD Squircle), PWA Icon 192x192 (SD Squircle), PWA Icon 512x512 (SD Squircle), Maskable PWA Icon 512x512 (SD Monogram), SD Squircle Badge and Cyan-Violet-Orange Brand Gradient Wave, Shubham Deshmukh - Polyglot Full-Stack Engineer (+4 more)

### Community 8 - "Frontend & JS Tech Icons"
Cohesion: 0.18
Nodes (12): Angular Framework, Angular Tech Icon SVG, Next.js Framework, Next.js Tech Icon SVG, Node.js Runtime, Node.js Tech Icon SVG, React Library, React Tech Icon SVG (+4 more)

### Community 9 - "Angular Section & Layout Templates"
Cohesion: 0.20
Nodes (10): About Section Template, Contact Section Template, Experience Section Template, Home Page Template, Projects Section Template, Skills Section Template, Footer Template, Header Template (+2 more)

### Community 10 - "home.ts"
Cohesion: 0.08
Nodes (22): @angular/common, @angular/core, @angular/platform-browser, @angular/router, rxjs, App, appConfig, routes (+14 more)

### Community 11 - "deploy"
Cohesion: 0.04
Nodes (48): concurrency, cancel-in-progress, group, default, description, required, type, environment (+40 more)

### Community 12 - "Resume & Career Experience"
Cohesion: 0.25
Nodes (8): AI-Assisted SW (Schaeffler), Hare and Turtle AI Solutions (MSIG USA), MBD - Model-Based Design (Schaeffler), Nexora Studio, Rabbit and Tortoise Technology Solutions (Amdocs & Schaeffler), Shubham Deshmukh Resume PDF, Studioforce (Amdocs), HTML Resume Source

### Community 13 - "Cloud & Container Tech Icons"
Cohesion: 0.50
Nodes (4): Cloudflare Platform, Cloudflare Tech Icon SVG, Docker Containerization, Docker Tech Icon SVG

### Community 14 - "C# & .NET Tech Icons"
Cohesion: 0.50
Nodes (4): C# Programming Language, C# Tech Icon SVG, .NET Framework, .NET Tech Icon SVG

### Community 15 - "PostgreSQL & Redis Icons"
Cohesion: 0.50
Nodes (4): PostgreSQL Database, PostgreSQL Tech Icon SVG, Redis In-Memory Data Store, Redis Tech Icon SVG

### Community 16 - "SD Favicon SVG Assets"
Cohesion: 0.50
Nodes (4): Brand Linear Gradient (sd-brand), SD Monogram Text, Tile Linear Gradient (sd-tile), SD Portfolio Favicon SVG

### Community 17 - "AI & Portfolio Dev Guidelines"
Cohesion: 0.67
Nodes (3): Copilot Angular Guidelines, Angular Portfolio Development Guidelines, Tailwind CSS v4 Theme Tokens

### Community 26 - "middleware-loader.entry.ts"
Cohesion: 0.12
Nodes (5): __INTERNAL_WRANGLER_MIDDLEWARE__, __Facade_ScheduledController__, wrapExportedHandler(), dispatcher(), wrapWorkerEntrypoint()

### Community 28 - "package.json"
Cohesion: 0.07
Nodes (39): dependencies, @angular/common@^21.2.28, @angular/compiler@^21.2.28, @angular/core@^21.2.28, @angular/forms@^21.2.28, @angular/platform-browser@^21.2.28, @angular/router@^21.2.28, rxjs@~7.8.0 (+31 more)

### Community 30 - "dev-HeztVd/worker.js"
Cohesion: 0.29
Nodes (7): __facade_invoke__(), __facade_invokeChain__(), __facade_register__(), fetch(), reduceError(), wrapExportedHandler(), wrapWorkerEntrypoint()

## Knowledge Gaps
- **36 isolated node(s):** `HTML Resume Source`, `Portfolio Index HTML & JSON-LD`, `Shubham Portfolio README`, `AI-Assisted SW (Schaeffler)`, `Hare and Turtle AI Solutions (MSIG USA)` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 193 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `home.ts` to `section-content.constant.ts`, `contact.ts`, `package.json`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `RevealOnScroll` (e.g. with `6. Accessibility Requirements` and `7. Resolved Inconsistencies & Deferred Items`) actually correct?**
  _`RevealOnScroll` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `HTML Resume Source`, `Portfolio Index HTML & JSON-LD`, `Shubham Portfolio README` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `section-content.constant.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11341463414634147 - nodes in this community are weakly interconnected._
- **Why does `RevealOnScroll` connect `contact.ts` to `section-content.constant.ts`, `Header`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `contact.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08880666049953746 - nodes in this community are weakly interconnected._
- **Should `deploy.yml` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._