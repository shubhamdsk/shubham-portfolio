import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

import { EXPERIENCE_CONTENT } from '@core/constants/section-content.constant';
import { RevealOnScroll } from '@core/directives/reveal-on-scroll/reveal-on-scroll';
import { ExperienceItem, ExperiencePageContent } from '@models/experience.model';
import { SectionHeadingLevel } from '@models/section.model';

@Component({
  selector: 'app-experience',
  imports: [RevealOnScroll],
  templateUrl: './experience.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  readonly headingLevel = input<SectionHeadingLevel>(1);

  protected readonly experienceContent = signal<ExperiencePageContent>(EXPERIENCE_CONTENT.content);
  protected readonly experiences = signal<readonly ExperienceItem[]>(EXPERIENCE_CONTENT.items);
}
