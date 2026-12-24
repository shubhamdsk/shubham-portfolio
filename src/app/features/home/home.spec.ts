import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PORTFOLIO_LINKS } from '@core/constants/portfolio.constant';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the hero headline as the single h1', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const h1s = compiled.querySelectorAll('h1');

    expect(h1s.length).toBe(1);
    expect(h1s[0].id).toBe('hero-title');
    expect(h1s[0].textContent).toContain('I build web products');
  });

  it('renders embedded sections in order with h2 primary headings', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const sectionIds = Array.from(compiled.querySelectorAll('section')).map((el) => el.id);

    expect(sectionIds).toEqual(['home', 'about', 'experience', 'projects', 'skills', 'contact']);

    for (const id of ['about-title', 'experience-title', 'projects-title', 'skills-title', 'contact-title']) {
      const heading = compiled.querySelector(`#${id}`);
      expect(heading?.tagName).toBe('H2');
    }
  });

  it('renders primary CTA scrolling to #projects, Explore all projects link, and native resume anchor', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const primaryCta = Array.from(compiled.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('View my work')
    );

    expect(primaryCta?.getAttribute('href')).toBe('/#projects');

    const exploreAllLink = Array.from(compiled.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('Explore all projects')
    );
    expect(exploreAllLink?.getAttribute('href')).toBe('/projects');

    const resumeLink = Array.from(compiled.querySelectorAll('a')).find((a) =>
      a.textContent?.includes('Download resume')
    ) as HTMLAnchorElement;

    expect(resumeLink).toBeTruthy();
    expect(resumeLink.getAttribute('href')).toBe(PORTFOLIO_LINKS.resume.path);
    expect(resumeLink.getAttribute('download')).toBe(PORTFOLIO_LINKS.resume.fileName);
    expect(resumeLink.getAttribute('aria-label')).toBeTruthy();
  });

  it('marks decorative tech orbit icons with empty alt and aria-hidden', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const orbitImages = Array.from(compiled.querySelectorAll('app-tech-orbit img')) as HTMLImageElement[];

    expect(orbitImages.length).toBe(12);
    for (const img of orbitImages) {
      expect(img.getAttribute('alt')).toBe('');
      expect(img.getAttribute('aria-hidden')).toBe('true');
    }
  });

  it('renders the professional availability statement', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Open to Angular, React and Full-Stack Software Engineer opportunities.');
  });

  it('renders external social links with safe attributes and accessible labels', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const socialLinks = Array.from(
      compiled.querySelectorAll('ul[aria-label="Social links"] a')
    ) as HTMLAnchorElement[];

    expect(socialLinks.map((a) => a.getAttribute('href'))).toEqual([
      PORTFOLIO_LINKS.github,
      PORTFOLIO_LINKS.linkedin,
      PORTFOLIO_LINKS.x,
      PORTFOLIO_LINKS.nexoraStudio,
      `mailto:${PORTFOLIO_LINKS.email}`,
    ]);

    for (const link of socialLinks) {
      if (link.getAttribute('href')?.startsWith('https://')) {
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      }
      expect(link.getAttribute('aria-label')).toBeTruthy();
    }
  });

  it('hides decorative hero waves from assistive technology', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const waves = Array.from(compiled.querySelectorAll('app-brand-wave'));

    expect(waves.length).toBeGreaterThan(0);
    for (const wave of waves) {
      expect(wave.getAttribute('aria-hidden')).toBe('true');
    }
  });

  it('renders the hero profile image with alt text and falls back to SD monogram on error', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const img = compiled.querySelector('aside[aria-label="Profile summary"] img') as HTMLImageElement;

    expect(img).toBeTruthy();
    expect(img.getAttribute('alt')).toBe('Shubham Deshmukh, Software Engineer');

    img.dispatchEvent(new Event('error'));
    await fixture.whenStable();

    expect(compiled.querySelector('aside[aria-label="Profile summary"] img')).toBeNull();
    expect(compiled.querySelector('aside[aria-label="Profile summary"]')?.textContent).toContain('SD');
  });
});
