import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevealOnScroll } from './reveal-on-scroll';

@Component({
  imports: [RevealOnScroll],
  template: `<div appRevealOnScroll [delay]="80">Observed content</div>`,
})
class TestHost {}

describe('RevealOnScroll', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    TestBed.resetTestingModule();
  });

  it('reveals content immediately when IntersectionObserver is unavailable', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);

    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    const fixture: ComponentFixture<TestHost> = TestBed.createComponent(TestHost);
    await fixture.whenStable();

    const hostElement = fixture.nativeElement.querySelector('[appRevealOnScroll]') as HTMLElement;
    expect(hostElement.classList.contains('reveal')).toBe(true);
    expect(hostElement.classList.contains('reveal--visible')).toBe(true);
  });

  it('reveals content when IntersectionObserver reports intersection and disconnects on destroy', async () => {
    let observerCallback: IntersectionObserverCallback | undefined;
    const observe = vi.fn();
    const disconnect = vi.fn();

    class MockIntersectionObserver {
      constructor(callback: IntersectionObserverCallback) {
        observerCallback = callback;
      }

      observe = observe;
      disconnect = disconnect;
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      root = null;
      rootMargin = '';
      thresholds = [];
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    const fixture: ComponentFixture<TestHost> = TestBed.createComponent(TestHost);
    await fixture.whenStable();

    const hostElement = fixture.nativeElement.querySelector('[appRevealOnScroll]') as HTMLElement;
    expect(observe).toHaveBeenCalledWith(hostElement);
    expect(hostElement.classList.contains('reveal--visible')).toBe(false);

    observerCallback?.(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      {} as IntersectionObserver
    );
    await fixture.whenStable();

    expect(hostElement.classList.contains('reveal--visible')).toBe(true);
    expect(disconnect).toHaveBeenCalledTimes(1);

    fixture.destroy();
    expect(disconnect).toHaveBeenCalledTimes(2);
  });
});
