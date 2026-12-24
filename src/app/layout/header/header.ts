import { filter, map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, output, signal, viewChild } from '@angular/core';

import { NavigationItem } from '@models/navigation.model';
import { ResumeDownload } from '@services/resume-download-service/resume-download';
import { ThemeService } from '@services/theme/theme.service';
import { AppLoader } from '@shared/components/loader/loader';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, AppLoader],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscapeKey()',
  },
})
export class Header {
  private readonly router = inject(Router);
  private readonly resumeDownloadService = inject(ResumeDownload);
  private readonly themeService = inject(ThemeService);

  readonly sectionNavigation = output<string>();

  private readonly menuToggleButton = viewChild<ElementRef<HTMLButtonElement>>('menuToggleButton');

  protected readonly isMenuOpen = signal(false);
  protected readonly activeSectionId = signal('home');
  protected readonly isResumeDownloading = this.resumeDownloadService.isDownloading;
  protected readonly isDarkTheme = this.themeService.isDarkTheme;

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );

  protected readonly isHomeRoute = computed(() => this.currentUrl().split(/[?#]/)[0] === '/');
  protected readonly resumeButtonLabel = computed(() =>
    this.isResumeDownloading() ? 'Downloading...' : 'Resume'
  );
  protected readonly themeToggleLabel = computed(() =>
    this.isDarkTheme() ? 'Switch to light theme' : 'Switch to dark theme'
  );

  protected readonly navigationItems: readonly NavigationItem[] = [
    {
      label: 'Home',
      path: '/',
      sectionId: 'home',
      exact: true,
      ariaLabel: 'Go to home section',
    },
    {
      label: 'About',
      path: '/about',
      sectionId: 'about',
      ariaLabel: 'Go to about section',
    },
    {
      label: 'Experience',
      path: '/experience',
      sectionId: 'experience',
      ariaLabel: 'Go to experience section',
    },
    {
      label: 'Work',
      path: '/projects',
      sectionId: 'projects',
      ariaLabel: 'Go to selected work section',
    },
    {
      label: 'Toolkit',
      path: '/skills',
      sectionId: 'skills',
      ariaLabel: 'Go to toolkit section',
    },
    {
      label: 'Contact',
      path: '/contact',
      sectionId: 'contact',
      ariaLabel: 'Go to contact section',
    },
  ];

  setActiveSection(sectionId: string): void {
    this.activeSectionId.set(sectionId);
  }

  protected onMenuToggle(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected onEscapeKey(): void {
    if (!this.isMenuOpen()) {
      return;
    }

    this.isMenuOpen.set(false);
    this.menuToggleButton()?.nativeElement.focus();
  }

  protected onNavigationClick(item: NavigationItem, event: MouseEvent): void {
    this.isMenuOpen.set(false);

    if (this.isHomeRoute() && item.sectionId) {
      event.preventDefault();
      this.sectionNavigation.emit(item.sectionId);
    }
  }

  protected async onResumeDownload(): Promise<void> {
    await this.resumeDownloadService.downloadResume();
  }

  protected onThemeToggle(): void {
    this.themeService.toggleTheme();
  }
}
