import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { Header } from './header';

@Component({ template: '' })
class DummyRoute {}

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([
          { path: '', component: DummyRoute },
          { path: 'about', component: DummyRoute },
          { path: 'projects', component: DummyRoute },
        ]),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function getMenuToggle(): HTMLButtonElement {
    return fixture.nativeElement.querySelector(
      'button[aria-controls="primary-navigation"]'
    ) as HTMLButtonElement;
  }

  function getNav(): HTMLElement {
    return fixture.nativeElement.querySelector('#primary-navigation') as HTMLElement;
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens mobile navigation and updates aria-expanded on toggle click', async () => {
    const toggle = getMenuToggle();
    const nav = getNav();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(nav.classList.contains('hidden')).toBe(true);

    toggle.click();
    await fixture.whenStable();

    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList.contains('flex')).toBe(true);
    expect(nav.classList.contains('hidden')).toBe(false);
  });

  it('renders a native anchor for header resume download', () => {
    const resumeLink = (fixture.nativeElement as HTMLElement).querySelector(
      'a[download="Shubham_Deshmukh_Resume.pdf"]'
    ) as HTMLAnchorElement;

    expect(resumeLink).toBeTruthy();
    expect(resumeLink.getAttribute('href')).toBe('assets/documents/Shubham_Deshmukh_Resume.pdf');
    expect(resumeLink.getAttribute('aria-label')).toBeTruthy();
  });

  it('closes open mobile navigation and restores focus to toggle on Escape', async () => {
    const toggle = getMenuToggle();
    toggle.click();
    await fixture.whenStable();

    const firstNavLink = getNav().querySelector('a') as HTMLAnchorElement;
    firstNavLink.focus();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(getNav().classList.contains('hidden')).toBe(true);
    expect(document.activeElement).toBe(toggle);
    expect(document.body.style.overflow).toBe('');
  });

  it('restores focus to toggle and body overflow across repeated Escape open/close cycles', async () => {
    const toggle = getMenuToggle();

    for (let cycle = 0; cycle < 2; cycle++) {
      toggle.click();
      await fixture.whenStable();
      expect(toggle.getAttribute('aria-expanded')).toBe('true');
      expect(document.body.style.overflow).toBe('hidden');

      const navLinks = Array.from(getNav().querySelectorAll('a')) as HTMLAnchorElement[];
      navLinks[cycle === 0 ? 0 : navLinks.length - 1].focus();

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await fixture.whenStable();

      expect(toggle.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(toggle);
      expect(document.body.style.overflow).toBe('');
    }
  });

  it('does nothing on Escape when mobile navigation is already closed', async () => {
    const toggle = getMenuToggle();
    const otherButton = fixture.nativeElement.querySelector(
      'button[aria-label^="Switch to"]'
    ) as HTMLButtonElement;
    otherButton.focus();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(otherButton);
  });

  it('closes open mobile navigation when a navigation link is clicked', async () => {
    const toggle = getMenuToggle();
    toggle.click();
    await fixture.whenStable();

    const firstNavLink = getNav().querySelector('a') as HTMLAnchorElement;
    firstNavLink.click();
    await fixture.whenStable();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(getNav().classList.contains('hidden')).toBe(true);
  });

  it('closes open mobile navigation on external route navigation', async () => {
    const toggle = getMenuToggle();
    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    await router.navigateByUrl('/about');
    await fixture.whenStable();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(getNav().classList.contains('hidden')).toBe(true);
  });

  it('closes open mobile navigation when resizing to desktop width', async () => {
    const toggle = getMenuToggle();
    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    const originalInnerWidth = window.innerWidth;
    Object.defineProperty(window, 'innerWidth', { value: 1280, configurable: true });
    window.dispatchEvent(new Event('resize'));
    await fixture.whenStable();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(getNav().classList.contains('hidden')).toBe(true);

    Object.defineProperty(window, 'innerWidth', { value: originalInnerWidth, configurable: true });
  });

  it('marks only the active standalone route with nav-link-active and aria-current="page"', async () => {
    await router.navigateByUrl('/about');
    await fixture.whenStable();

    const links = Array.from(getNav().querySelectorAll('a')) as HTMLAnchorElement[];
    const homeLink = links.find((link) => link.textContent?.trim() === 'Home');
    const aboutLink = links.find((link) => link.textContent?.trim() === 'About');

    expect(homeLink?.classList.contains('nav-link-active')).toBe(false);
    expect(homeLink?.getAttribute('aria-current')).toBeNull();
    expect(aboutLink?.classList.contains('nav-link-active')).toBe(true);
    expect(aboutLink?.getAttribute('aria-current')).toBe('page');
  });

  it('renders GitHub and LinkedIn links in desktop header and GitHub, LinkedIn, Email in mobile nav', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const mobileLinks = Array.from(getNav().querySelectorAll(':scope > div a')) as HTMLAnchorElement[];
    const desktopLinks = Array.from(
      compiled.querySelectorAll('header > div > div:last-child > a[target="_blank"]')
    ) as HTMLAnchorElement[];

    expect(mobileLinks.map((a) => a.textContent?.trim())).toEqual(['GitHub', 'LinkedIn', 'Email']);
    expect(desktopLinks.map((a) => a.getAttribute('title'))).toEqual(['GitHub', 'LinkedIn']);

    for (const link of desktopLinks) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.getAttribute('aria-label')).toBeTruthy();
    }
  });
});
