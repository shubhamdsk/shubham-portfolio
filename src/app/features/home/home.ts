import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';

import { About } from '@features/about/about';
import { Contact } from '@features/contact/contact';
import { Experience } from '@features/experience/experience';
import { Projects } from '@features/projects/projects';
import { Skills } from '@features/skills/skills';
import { PORTFOLIO_LINKS } from '@core/constants/portfolio.constant';
import { HOME_CONTENT } from '@core/constants/section-content.constant';
import { RevealOnScroll } from '@core/directives/reveal-on-scroll/reveal-on-scroll';
import { HeroAction, HeroContent, HeroProfileRow, HeroStat, HeroTechItem } from '@models/hero.model';
import { SocialLink } from '@models/social-link.model';
import { TechBadge } from '@models/tech-badge.model';
import { ResumeDownload } from '@services/resume-download-service/resume-download';
import { BrandWave } from '@shared/components/brand-wave/brand-wave';
import { IconBadge } from '@shared/components/icon-badge/icon-badge';
import { AppLoader } from '@shared/components/loader/loader';
import { TechOrbit } from '@shared/components/tech-orbit/tech-orbit';

@Component({
  selector: 'app-home',
  imports: [
    NgOptimizedImage,
    RouterLink,
    About,
    Skills,
    Experience,
    Projects,
    Contact,
    RevealOnScroll,
    AppLoader,
    BrandWave,
    IconBadge,
    TechOrbit,
  ],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly resumeDownloadService = inject(ResumeDownload);
  protected readonly isResumeDownloading = this.resumeDownloadService.isDownloading;
  protected readonly resumeButtonLabel = computed(() =>
    this.isResumeDownloading() ? 'Downloading...' : 'Download resume'
  );

  protected readonly heroContent: HeroContent = HOME_CONTENT.hero;
  protected readonly heroActions: readonly HeroAction[] = HOME_CONTENT.actions;
  protected readonly socialLinks: readonly SocialLink[] = HOME_CONTENT.socialLinks;
  protected readonly emailHref = `mailto:${PORTFOLIO_LINKS.email}`;
  protected readonly hasProfileImageError = signal(false);
  protected readonly profileRows: readonly HeroProfileRow[] = HOME_CONTENT.profileRows;
  protected readonly techBadges: readonly TechBadge[] = HOME_CONTENT.techBadges;
  protected readonly heroStats: readonly HeroStat[] = HOME_CONTENT.stats;
  protected readonly techOrbit: readonly HeroTechItem[] = HOME_CONTENT.techOrbit;

  protected async onResumeDownload(): Promise<void> {
    await this.resumeDownloadService.downloadResume();
  }

  protected onProfileImageError(): void {
    this.hasProfileImageError.set(true);
  }
}
