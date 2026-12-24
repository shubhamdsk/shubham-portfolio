import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.removeProperty('color-scheme');
    TestBed.resetTestingModule();
  });

  it('applies the stored theme preference in a browser', () => {
    localStorage.setItem('portfolio-theme-preference', 'dark');
    TestBed.configureTestingModule({});

    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.theme()).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });

  it('toggles between light and dark themes and persists the preference', () => {
    localStorage.setItem('portfolio-theme-preference', 'light');
    TestBed.configureTestingModule({});

    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();
    expect(service.theme()).toBe('light');

    service.toggleTheme();
    TestBed.flushEffects();

    expect(service.theme()).toBe('dark');
    expect(service.isDarkTheme()).toBe(true);
    expect(localStorage.getItem('portfolio-theme-preference')).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');

    service.toggleTheme();
    TestBed.flushEffects();

    expect(service.theme()).toBe('light');
    expect(service.isDarkTheme()).toBe(false);
    expect(localStorage.getItem('portfolio-theme-preference')).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  it('follows system preference and responds to live media query changes when no preference is stored', () => {
    let changeListener: ((event: MediaQueryListEvent) => void) | undefined;

    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string): MediaQueryList => ({
        matches: true,
        media: query,
        onchange: null,
        addEventListener: (_event: string, listener: EventListenerOrEventListenerObject) => {
          changeListener = listener as (event: MediaQueryListEvent) => void;
        },
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: () => false,
      })
    );

    TestBed.configureTestingModule({});

    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.theme()).toBe('dark');
    expect(localStorage.getItem('portfolio-theme-preference')).toBeNull();

    changeListener?.({ matches: false } as MediaQueryListEvent);
    TestBed.flushEffects();

    expect(service.theme()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  it('does not access browser APIs or mutate the document on the server', () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem');
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });

    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.theme()).toBe('light');
    expect(getItem).not.toHaveBeenCalled();
    expect(document.documentElement.dataset['theme']).toBeUndefined();
  });
});
