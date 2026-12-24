import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { SITE_CONFIG } from '@core/constants/portfolio.constant';

interface RouteSeoMeta {
  readonly description: string;
  readonly path: string;
}

const DEFAULT_DESCRIPTION =
  'Shubham Deshmukh is a polyglot full-stack software engineer at Hare and Turtle AI Solutions in Pune, building web products end to end with Angular, React, Next.js, .NET and PostgreSQL.';

const ROUTE_SEO_META: Record<string, RouteSeoMeta> = {
  '/': {
    description: DEFAULT_DESCRIPTION,
    path: '/',
  },
  '/about': {
    description:
      'About Shubham Deshmukh: Angular specialist and full-stack software engineer building enterprise UIs and Nexora Studio products.',
    path: '/about',
  },
  '/skills': {
    description:
      'Technical toolkit of Shubham Deshmukh: Angular, React, Next.js, TypeScript, ASP.NET Core, PostgreSQL, Redis, Docker and Cloudflare Workers.',
    path: '/skills',
  },
  '/experience': {
    description:
      'Software engineering experience of Shubham Deshmukh at Hare and Turtle AI Solutions (MSIG USA) and Rabbit and Tortoise Technology Solutions (Amdocs, Schaeffler).',
    path: '/experience',
  },
  '/projects': {
    description:
      'Selected enterprise platforms (Studioforce, AI-Assisted SW, MBD) and independent products built by Shubham Deshmukh and Nexora Studio.',
    path: '/projects',
  },
  '/contact': {
    description:
      'Contact Shubham Deshmukh in Pune, India via email, LinkedIn, GitHub or Nexora Studio.',
    path: '/contact',
  },
};

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe((event) => {
        this.updateForUrl(event.urlAfterRedirects);
      });
  }

  updateForUrl(rawUrl: string): void {
    const cleanPath = rawUrl.split(/[?#]/)[0] || '/';
    const routeMeta = ROUTE_SEO_META[cleanPath] ?? ROUTE_SEO_META['/'];
    const currentTitle = this.title.getTitle();
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${routeMeta.path}`;
    const socialImageUrl = `${SITE_CONFIG.siteUrl}/assets/images/portfolio-preview.png`;

    this.meta.updateTag({ name: 'description', content: routeMeta.description });
    this.meta.updateTag({ property: 'og:title', content: currentTitle });
    this.meta.updateTag({ property: 'og:description', content: routeMeta.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: socialImageUrl });
    this.meta.updateTag({ name: 'twitter:title', content: currentTitle });
    this.meta.updateTag({ name: 'twitter:description', content: routeMeta.description });
    this.meta.updateTag({ name: 'twitter:image', content: socialImageUrl });

    const canonicalLink = this.document.querySelector('link[rel="canonical"]');
    canonicalLink?.setAttribute('href', canonicalUrl);
  }
}
