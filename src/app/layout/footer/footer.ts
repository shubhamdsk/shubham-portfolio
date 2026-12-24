import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PRIMARY_SOCIAL_LINKS } from '@core/constants/portfolio.constant';
import { SocialChannelLink } from '@models/social-link.model';
import { SocialIcon } from '@shared/components/social-icon/social-icon';

@Component({
  selector: 'app-footer',
  imports: [SocialIcon],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
  protected readonly socialLinks: readonly SocialChannelLink[] = PRIMARY_SOCIAL_LINKS;
}
