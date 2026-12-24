import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { SITE_CONFIG } from '@core/constants/portfolio.constant';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  let service: SeoService;
  let meta: Meta;
  let title: Title;
  let canonicalEl: HTMLLinkElement;

  beforeEach(() => {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);

    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });

    service = TestBed.inject(SeoService);
    meta = TestBed.inject(Meta);
    title = TestBed.inject(Title);
  });

  afterEach(() => {
    canonicalEl.remove();
    TestBed.resetTestingModule();
  });

  it('updates description, Open Graph, Twitter, and canonical metadata for /projects', () => {
    title.setTitle('Selected work | Shubham Deshmukh');
    service.updateForUrl('/projects?ref=home');

    expect(meta.getTag('name="description"')?.content).toContain('Studioforce');
    expect(meta.getTag('property="og:title"')?.content).toBe('Selected work | Shubham Deshmukh');
    expect(meta.getTag('property="og:url"')?.content).toBe(`${SITE_CONFIG.siteUrl}/projects`);
    expect(meta.getTag('property="og:image"')?.content).toBe(
      `${SITE_CONFIG.siteUrl}/assets/images/portfolio-preview.png`
    );
    expect(meta.getTag('name="twitter:title"')?.content).toBe('Selected work | Shubham Deshmukh');
    expect(meta.getTag('name="twitter:image"')?.content).toBe(
      `${SITE_CONFIG.siteUrl}/assets/images/portfolio-preview.png`
    );
    expect(canonicalEl.getAttribute('href')).toBe(`${SITE_CONFIG.siteUrl}/projects`);
  });
});
