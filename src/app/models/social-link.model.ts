import { IconName } from '@models/icon.model';

export interface SocialLink {
  readonly label: string;
  readonly url: string;
  readonly ariaLabel: string;
}

export interface SocialChannelLink {
  readonly id: 'github' | 'linkedin' | 'email';
  readonly label: string;
  readonly url: string;
  readonly icon: IconName;
  readonly external: boolean;
  readonly ariaLabel: string;
}
