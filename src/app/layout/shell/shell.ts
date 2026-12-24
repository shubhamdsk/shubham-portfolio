import { DOCUMENT } from '@angular/common';
import { filter, fromEvent, map, throttleTime } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterOutlet } from '@angular/router';
import { AfterViewInit, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';

import { Footer } from '../footer/footer';
import { Header } from '../header/header';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './shell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'grid min-h-dvh w-full grid-rows-[auto_1fr_auto]',
  },
})
export class Shell implements AfterViewInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);

  private readonly mainContent = viewChild<ElementRef<HTMLElement>>('mainContent');
  private readonly header = viewChild<Header>('appHeader');

  protected readonly isScrollTopVisible = signal(false);
  private scrollHideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.scrollHideTimer !== null) {
        clearTimeout(this.scrollHideTimer);
      }
      this.document.documentElement.classList.remove('scroll-active');
    });
  }

  ngAfterViewInit(): void {
    const win = this.document.defaultView;
    const mainContentElement = this.mainContent()?.nativeElement;

    if (win) {
      fromEvent(win, 'scroll')
        .pipe(
          throttleTime(120),
          map(() => win.scrollY || this.document.documentElement.scrollTop || 0),
          takeUntilDestroyed(this.destroyRef)
        )
        .subscribe((scrollTop) => {
          this.isScrollTopVisible.set(scrollTop > 240);
          this.showScrollbarTemporarily();
          this.updateActiveSection();
        });
    }

    this.updateActiveSection();

    if (mainContentElement) {
      fromEvent<PointerEvent>(mainContentElement, 'pointermove')
        .pipe(
          filter((event) => event.pointerType === 'mouse'),
          takeUntilDestroyed(this.destroyRef)
        )
        .subscribe((event) => this.updateCardSpotlight(event));
    }
  }

  protected onSectionNavigation(sectionId: string): void {
    const targetElement = this.document.getElementById(sectionId);
    if (!targetElement) {
      return;
    }

    if (typeof targetElement.scrollIntoView === 'function') {
      targetElement.scrollIntoView({
        behavior: this.preferredScrollBehavior(),
        block: 'start',
      });
    }
  }

  protected onScrollTop(): void {
    const win = this.document.defaultView;
    if (win && typeof win.scrollTo === 'function') {
      win.scrollTo({
        top: 0,
        left: 0,
        behavior: this.preferredScrollBehavior(),
      });
      return;
    }

    this.document.documentElement.scrollTop = 0;
  }

  private preferredScrollBehavior(): ScrollBehavior {
    const win = this.document.defaultView;
    if (win && typeof win.matchMedia === 'function' && win.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'auto';
    }

    return 'smooth';
  }

  private showScrollbarTemporarily(): void {
    this.document.documentElement.classList.add('scroll-active');

    if (this.scrollHideTimer !== null) {
      clearTimeout(this.scrollHideTimer);
    }

    this.scrollHideTimer = setTimeout(() => {
      this.document.documentElement.classList.remove('scroll-active');
      this.scrollHideTimer = null;
    }, 900);
  }

  private updateCardSpotlight(event: PointerEvent): void {
    const card = (event.target as Element | null)?.closest<HTMLElement>('.card-hover');

    if (!card) {
      return;
    }

    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  }

  private updateActiveSection(): void {
    if (this.router.url.split(/[?#]/)[0] !== '/') {
      return;
    }

    const sectionIds = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
    let activeSectionId = 'home';

    for (let index = sectionIds.length - 1; index >= 0; index--) {
      const sectionId = sectionIds[index];
      const sectionElement = this.document.getElementById(sectionId);

      if (!sectionElement) {
        continue;
      }

      if (sectionElement.getBoundingClientRect().top <= 180) {
        activeSectionId = sectionId;
        break;
      }
    }

    this.header()?.setActiveSection(activeSectionId);
  }
}
