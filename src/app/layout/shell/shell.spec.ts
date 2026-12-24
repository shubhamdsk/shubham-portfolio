import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { routes } from '../../app.routes';
import { Shell } from './shell';

describe('Shell', () => {
  let component: Shell;
  let fixture: ComponentFixture<Shell>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shell],
      providers: [provideRouter(routes)],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(Shell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a single header, main landmark, footer, and skip-to-content link around routed content', () => {
    const host = fixture.nativeElement as HTMLElement;
    const skipLink = host.querySelector('a[href="#main-content"]');
    const main = host.querySelector('main#main-content');

    expect(skipLink?.textContent?.trim()).toBe('Skip to main content');
    expect(host.querySelectorAll('app-header').length).toBe(1);
    expect(host.querySelectorAll('main').length).toBe(1);
    expect(main?.getAttribute('tabindex')).toBe('-1');
    expect(main?.classList.contains('overflow-y-auto')).toBe(false);
    expect(host.querySelectorAll('app-footer').length).toBe(1);
    expect(host.querySelector('main router-outlet')).not.toBeNull();
  });

  it('scrolls the window to top when Scroll to top button is clicked', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const scrollTopButton = (fixture.nativeElement as HTMLElement).querySelector(
      'button[aria-label="Scroll to top"]'
    ) as HTMLButtonElement;

    scrollTopButton.click();
    expect(scrollToSpy).toHaveBeenCalledWith(expect.objectContaining({ top: 0, left: 0 }));
    scrollToSpy.mockRestore();
  });

  it('renders exactly one primary h1 and five h2 section headings on the homepage', async () => {
    await router.navigateByUrl('/');
    await fixture.whenStable();

    const main = (fixture.nativeElement as HTMLElement).querySelector('main') as HTMLElement;
    const h1s = main.querySelectorAll('h1');
    const sectionH2s = main.querySelectorAll('#about-title, #experience-title, #projects-title, #skills-title, #contact-title');

    expect(h1s.length).toBe(1);
    expect(h1s[0].id).toBe('hero-title');
    expect(sectionH2s.length).toBe(5);
    for (const heading of Array.from(sectionH2s)) {
      expect(heading.tagName).toBe('H2');
    }
  });

  it.each([
    ['/about', 'about-title'],
    ['/skills', 'skills-title'],
    ['/experience', 'experience-title'],
    ['/projects', 'projects-title'],
    ['/contact', 'contact-title'],
  ])('renders exactly one h1 (%s) on standalone route %s', async (path, expectedHeadingId) => {
    await router.navigateByUrl(path);
    await fixture.whenStable();

    const main = (fixture.nativeElement as HTMLElement).querySelector('main') as HTMLElement;
    const h1s = main.querySelectorAll('h1');

    expect(h1s.length).toBe(1);
    expect(h1s[0].id).toBe(expectedHeadingId);
  });
});
