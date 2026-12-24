import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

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
import { BrandWave } from '@shared/components/brand-wave/brand-wave';
import { IconBadge } from '@shared/components/icon-badge/icon-badge';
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
    BrandWave,
    IconBadge,
    TechOrbit,
  ],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly heroContent: HeroContent = HOME_CONTENT.hero;
  protected readonly heroActions: readonly HeroAction[] = HOME_CONTENT.actions;
  protected readonly socialLinks: readonly SocialLink[] = HOME_CONTENT.socialLinks;
  protected readonly emailHref = `mailto:${PORTFOLIO_LINKS.email}`;
  protected readonly resumeHref = PORTFOLIO_LINKS.resume.path;
  protected readonly resumeFileName = PORTFOLIO_LINKS.resume.fileName;
  protected readonly hasProfileImageError = signal(false);
  protected readonly profileRows: readonly HeroProfileRow[] = HOME_CONTENT.profileRows;
  protected readonly techBadges: readonly TechBadge[] = HOME_CONTENT.techBadges;
  protected readonly heroStats: readonly HeroStat[] = HOME_CONTENT.stats;
  protected readonly techOrbit: readonly HeroTechItem[] = HOME_CONTENT.techOrbit;

  protected onProfileImageError(): void {
    this.hasProfileImageError.set(true);
  }
}
