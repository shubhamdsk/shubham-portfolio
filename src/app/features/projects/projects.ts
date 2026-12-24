import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PROJECTS_CONTENT } from '@core/constants/section-content.constant';
import { RevealOnScroll } from '@core/directives/reveal-on-scroll/reveal-on-scroll';
import { ProjectGroup, ProjectPageContent } from '@models/project.model';
import { SectionHeadingLevel } from '@models/section.model';

@Component({
  selector: 'app-projects',
  imports: [RevealOnScroll, RouterLink],
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  readonly headingLevel = input<SectionHeadingLevel>(1);

  protected readonly projectsContent = signal<ProjectPageContent>(PROJECTS_CONTENT.content);
  protected readonly projectGroups = signal<readonly ProjectGroup[]>(PROJECTS_CONTENT.groups);
  protected readonly selectedFilter = signal<string>('All projects');

  protected readonly filterOptions = computed<readonly string[]>(() => [
    'All projects',
    ...this.projectGroups().map((group) => group.title),
  ]);

  protected readonly filteredGroups = computed<readonly ProjectGroup[]>(() => {
    const activeFilter = this.selectedFilter();
    const groups = this.projectGroups();

    if (activeFilter === 'All projects') {
      return groups;
    }

    return groups.filter((group) => group.title === activeFilter);
  });

  protected onSelectFilter(filter: string): void {
    this.selectedFilter.set(filter);
  }
}
