import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { ICON_PATHS } from '@core/constants/icon.constant';
import { IconName } from '@models/icon.model';

@Component({
  selector: 'app-social-icon',
  template: `
    <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
      stroke-linecap="round" stroke-linejoin="round" focusable="false">
      @for (path of paths(); track path) {
        <path [attr.d]="path" />
      }
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'inline-flex shrink-0 items-center justify-center',
    'aria-hidden': 'true',
  },
})
export class SocialIcon {
  readonly icon = input.required<IconName>();

  protected readonly paths = computed(() => ICON_PATHS[this.icon()]);
}
