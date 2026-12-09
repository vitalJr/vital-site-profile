import { vi } from "vitest";

/** App Router stand-in (jsdom has no Next router). Assert navigation with `routerMock.push`. */
export const routerMock = { push: vi.fn(), replace: vi.fn(), refresh: vi.fn(), back: vi.fn(), prefetch: vi.fn() };

/** Controllable IntersectionObserver for jsdom (which has none). */
export class MockIntersectionObserver implements IntersectionObserver {
  static instances: MockIntersectionObserver[] = [];
  static reset() {
    MockIntersectionObserver.instances = [];
  }

  readonly root = null;
  readonly rootMargin: string;
  readonly thresholds: readonly number[] = [];
  readonly scrollMargin = "0px";
  observed = new Set<Element>();
  disconnected = false;

  constructor(
    private readonly callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit,
  ) {
    this.rootMargin = options?.rootMargin ?? "0px";
    MockIntersectionObserver.instances.push(this);
  }

  observe = (el: Element) => void this.observed.add(el);
  unobserve = (el: Element) => void this.observed.delete(el);
  disconnect = () => {
    this.disconnected = true;
    this.observed.clear();
  };
  takeRecords = () => [];

  /** Simulate `el` entering (or leaving) the viewport. */
  trigger(el: Element, isIntersecting = true) {
    const entry = { target: el, isIntersecting } as IntersectionObserverEntry;
    this.callback([entry], this);
  }
}
