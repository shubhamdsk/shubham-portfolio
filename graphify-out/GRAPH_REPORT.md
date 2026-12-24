# Graph Report - shubham-portfolio  (2026-12-24)

## Corpus Check
- 67 files · ~19,002 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .jsonc 2, .ico 1)

## Summary
- 455 nodes · 686 edges · 35 communities (24 shown, 11 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 41 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `786214b2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependencies
- Angular App Core & Routing
- UI Constants & Directives
- GitHub Pages Deploy Workflow
- RevealOnScroll
- Angular CLI Build Targets
- Angular Workspace Configuration
- Brand Icons & Social Preview
- Frontend & JS Tech Icons
- Angular Section & Layout Templates
- Shell Layout & Scroll Navigation
- deploy
- Resume & Career Experience
- Cloud & Container Tech Icons
- C# & .NET Tech Icons
- PostgreSQL & Redis Icons
- SD Favicon SVG Assets
- AI & Portfolio Dev Guidelines
- SD Brand Icon Template
- Open Graph Preview Template
- projects.ts
- App Root Outlet Template
- Index HTML & SEO Metadata
- middleware-loader.entry.ts
- deploy-cloudflare.yml
- devDependencies
- scripts
- dev-HeztVd/worker.js
- package.json
- @angular/compiler-cli@^21.2.28
- @tailwindcss/postcss@^4.3.3
- typescript@~5.9.2

## God Nodes (most connected - your core abstractions)
1. `@angular/core` - 33 edges
2. `RevealOnScroll` - 14 edges
3. `ThemeService` - 13 edges
4. `scripts` - 12 edges
5. `@angular/router` - 12 edges
6. `Header` - 12 edges
7. `Shell` - 12 edges
8. `with` - 11 edges
9. `Home` - 11 edges
10. `IconName` - 11 edges

## Surprising Connections (you probably didn't know these)
- `HTML Resume Source` --semantically_similar_to--> `Shubham Deshmukh Resume PDF`  [INFERRED] [semantically similar]
  resume/resume.html → public/assets/documents/Shubham_Deshmukh_Resume.pdf
- `1. Visual Identity & Theme Architecture` --references--> `ThemeService`  [INFERRED]
  docs/design-system.md → src/app/services/theme/theme.service.ts
- `7. Resolved Inconsistencies & Deferred Items` --references--> `Header`  [INFERRED]
  docs/design-system.md → src/app/layout/header/header.ts
- `6. Accessibility Requirements` --references--> `RevealOnScroll`  [INFERRED]
  docs/design-system.md → src/app/core/directives/reveal-on-scroll/reveal-on-scroll.ts
- `7. Resolved Inconsistencies & Deferred Items` --references--> `RevealOnScroll`  [INFERRED]
  docs/design-system.md → src/app/core/directives/reveal-on-scroll/reveal-on-scroll.ts

## Import Cycles
- None detected.

## Communities (35 total, 11 thin omitted)

### Community 0 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @angular/compiler@^21.2.28, @angular/core@^21.2.28, @angular/forms@^21.2.28, @angular/platform-browser@^21.2.28, @angular/router@^21.2.28, rxjs@~7.8.0, tslib@^2.3.0 (+5 more)

### Community 1 - "Angular App Core & Routing"
Cohesion: 0.06
Nodes (17): @angular/common@^21.2.28, @angular/common, @angular/core, @angular/router, App, appConfig, routes, PORTFOLIO_LINKS (+9 more)

### Community 2 - "UI Constants & Directives"
Cohesion: 0.10
Nodes (28): ICON_PATHS, ICON_TONE_CLASSES, ABOUT_CONTENT, CONTACT_CONTENT, HOME_CONTENT, SKILLS_CONTENT, About, Contact (+20 more)

### Community 3 - "GitHub Pages Deploy Workflow"
Cohesion: 0.05
Nodes (39): name, runs-on, steps, concurrency, cancel-in-progress, group, environment, if (+31 more)

### Community 4 - "RevealOnScroll"
Cohesion: 0.06
Nodes (23): 1. Visual Identity & Theme Architecture, 2. Color Tokens, 3. Typography & Font Strategy, 4. Layout, Spacing, Radii & Motion, 5. Component Variants & Interaction States, 6. Accessibility Requirements, 7. Resolved Inconsistencies & Deferred Items, Atmospheric, Shadow & Wave Tokens (+15 more)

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

### Community 11 - "deploy"
Cohesion: 0.06
Nodes (38): concurrency, cancel-in-progress, group, environment, if, name, needs, runs-on (+30 more)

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

### Community 22 - "projects.ts"
Cohesion: 0.27
Nodes (6): PROJECTS_CONTENT, Projects, ProjectGroup, ProjectItem, ProjectLink, ProjectPageContent

### Community 26 - "middleware-loader.entry.ts"
Cohesion: 0.12
Nodes (5): __INTERNAL_WRANGLER_MIDDLEWARE__, __Facade_ScheduledController__, wrapExportedHandler(), dispatcher(), wrapWorkerEntrypoint()

### Community 27 - "deploy-cloudflare.yml"
Cohesion: 0.20
Nodes (10): default, description, required, type, confirm_production, on, push, workflow_dispatch (+2 more)

### Community 28 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, @angular/build@^21.2.18, @angular/cli@^21.2.18, jsdom@^28.0.0, prettier@^3.8.1, tailwindcss@^4.3.3, vitest@^4.0.8, @angular/build (+5 more)

### Community 29 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, build:cloudflare, build:github-pages, deploy:cloudflare, deploy:cloudflare:preview, ng, preview:cloudflare (+4 more)

### Community 30 - "dev-HeztVd/worker.js"
Cohesion: 0.29
Nodes (7): __facade_invoke__(), __facade_invokeChain__(), __facade_register__(), fetch(), reduceError(), wrapExportedHandler(), wrapWorkerEntrypoint()

### Community 31 - "package.json"
Cohesion: 0.22
Nodes (8): postcss@^8.5.30, wrangler@4.177.0, name, packageManager, private, version, postcss, wrangler

## Knowledge Gaps
- **36 isolated node(s):** `HTML Resume Source`, `Shubham Portfolio README`, `Portfolio Index HTML & JSON-LD`, `AI-Assisted SW (Schaeffler)`, `Hare and Turtle AI Solutions (MSIG USA)` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 196 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `Angular App Core & Routing` to `dependencies`, `UI Constants & Directives`, `RevealOnScroll`, `projects.ts`, `package.json`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `RevealOnScroll` (e.g. with `6. Accessibility Requirements` and `7. Resolved Inconsistencies & Deferred Items`) actually correct?**
  _`RevealOnScroll` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `HTML Resume Source`, `Shubham Portfolio README`, `Portfolio Index HTML & JSON-LD` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Angular App Core & Routing` be split into smaller, more focused modules?**
  _Cohesion score 0.06298701298701298 - nodes in this community are weakly interconnected._
- **Why does `RevealOnScroll` connect `RevealOnScroll` to `UI Constants & Directives`, `projects.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `UI Constants & Directives` be split into smaller, more focused modules?**
  _Cohesion score 0.09610389610389611 - nodes in this community are weakly interconnected._
- **Should `GitHub Pages Deploy Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.052564102564102565 - nodes in this community are weakly interconnected._