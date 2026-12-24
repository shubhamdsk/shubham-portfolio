import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PORTFOLIO_LINKS } from '@core/constants/portfolio.constant';
import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders GitHub, LinkedIn, and Email links with accessible labels', () => {
    const links = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('ul[aria-label="Footer social links"] a')
    ) as HTMLAnchorElement[];

    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      PORTFOLIO_LINKS.github,
      PORTFOLIO_LINKS.linkedin,
      `mailto:${PORTFOLIO_LINKS.email}`,
    ]);
    expect(links[0].getAttribute('target')).toBe('_blank');
    expect(links[0].getAttribute('rel')).toBe('noopener noreferrer');
    expect(links[1].getAttribute('target')).toBe('_blank');
    expect(links[1].getAttribute('rel')).toBe('noopener noreferrer');
    expect(links[2].getAttribute('target')).toBeNull();

    for (const link of links) {
      expect(link.getAttribute('aria-label')).toBeTruthy();
    }
  });
});
