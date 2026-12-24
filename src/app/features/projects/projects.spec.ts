import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Projects } from './projects';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('filters project groups by category and preserves aria-pressed state', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(
      compiled.querySelectorAll('div[role="group"] button')
    ) as HTMLButtonElement[];

    expect(buttons.map((b) => b.textContent?.trim())).toEqual([
      'All projects',
      'Enterprise platforms',
      'Independent work',
    ]);
    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');
    expect(compiled.querySelectorAll('h3').length).toBe(2);
    expect(compiled.querySelectorAll('h4').length).toBe(9);
    expect(compiled.textContent).toContain('Bhagavad Gita');

    buttons[1].click();
    await fixture.whenStable();
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
    expect(buttons[0].getAttribute('aria-pressed')).toBe('false');
    expect(Array.from(compiled.querySelectorAll('h3')).map((h) => h.textContent?.trim())).toEqual([
      'Enterprise platforms',
    ]);
    expect(compiled.querySelectorAll('h4').length).toBe(3);

    buttons[2].click();
    await fixture.whenStable();
    expect(Array.from(compiled.querySelectorAll('h3')).map((h) => h.textContent?.trim())).toEqual([
      'Independent work',
    ]);
    expect(compiled.querySelectorAll('h4').length).toBe(6);

    buttons[0].click();
    await fixture.whenStable();
    expect(compiled.querySelectorAll('h3').length).toBe(2);
    expect(compiled.querySelectorAll('h4').length).toBe(9);
  });

  it('hides category filters when embedded as h2 section on homepage', async () => {
    fixture.componentRef.setInput('headingLevel', 2);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('div[role="group"]')).toBeNull();
  });
});
