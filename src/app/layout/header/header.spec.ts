import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();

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
});
