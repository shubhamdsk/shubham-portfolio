import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SeoService } from '@services/seo/seo.service';
import { ThemeService } from '@services/theme/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block h-full w-full',
  },
})
export class App {
  private readonly themeService = inject(ThemeService);
  private readonly seoService = inject(SeoService);

  protected readonly title = signal('shubham-portfolio');
}
