import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Injectable,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';

type ThemeMode = 'light' | 'dark';
type ThemePreference = ThemeMode | 'system';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly storageKey = 'portfolio-theme-preference';
  private readonly mediaQuery = this.isBrowser
    ? this.document.defaultView?.matchMedia('(prefers-color-scheme: dark)') ?? null
    : null;

  private readonly systemTheme = signal<ThemeMode>(this.getSystemTheme());
  private readonly preference = signal<ThemePreference>(this.getStoredPreference());

  readonly theme = computed<ThemeMode>(() =>
    this.preference() === 'system' ? this.systemTheme() : (this.preference() as ThemeMode)
  );

  readonly isDarkTheme = computed(() => this.theme() === 'dark');

  constructor() {
    this.mediaQuery?.addEventListener('change', this.onSystemThemeChange);
    this.destroyRef.onDestroy(() => {
      this.mediaQuery?.removeEventListener('change', this.onSystemThemeChange);
    });

    effect(() => {
      if (!this.isBrowser) {
        return;
      }

      const preference = this.preference();
      const theme = this.theme();

      this.persistPreference(preference);
      this.applyTheme(theme);
    });
  }

  toggleTheme(): void {
    this.preference.set(this.isDarkTheme() ? 'light' : 'dark');
  }

  private readonly onSystemThemeChange = (event: MediaQueryListEvent): void => {
    this.systemTheme.set(event.matches ? 'dark' : 'light');
  };

  private getSystemTheme(): ThemeMode {
    return this.mediaQuery?.matches ? 'dark' : 'light';
  }

  private getStoredPreference(): ThemePreference {
    if (!this.isBrowser) {
      return 'system';
    }

    const storedPreference = this.document.defaultView?.localStorage.getItem(this.storageKey);

    if (storedPreference === 'light' || storedPreference === 'dark') {
      return storedPreference;
    }

    return 'system';
  }

  private persistPreference(preference: ThemePreference): void {
    const storage = this.document.defaultView?.localStorage;

    if (!this.isBrowser || !storage) {
      return;
    }

    if (preference === 'system') {
      storage.removeItem(this.storageKey);

      return;
    }

    storage.setItem(this.storageKey, preference);
  }

  private applyTheme(theme: ThemeMode): void {
    if (!this.isBrowser) {
      return;
    }

    const root = this.document.documentElement;
    const themeColorMeta = this.document.querySelector('meta[name="theme-color"]');
    const resolvedThemeColor = theme === 'dark' ? '#0a0e14' : '#f4f8f9';

    root.dataset['theme'] = theme;
    root.style.colorScheme = theme;

    themeColorMeta?.setAttribute('content', resolvedThemeColor);
  }
}
