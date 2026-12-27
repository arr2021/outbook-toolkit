// router.test.js
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Router } from './router';

describe('Router', () => {
  let router;

  beforeEach(() => {
    // Reset history state before each test
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/');
    }
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('constructor', () => {
    it('should create a router with history mode by default', () => {
      router = new Router();
      expect(router).toBeDefined();
    });

    it('should create a router with explicit history mode', () => {
      router = new Router({ historyMode: true });
      expect(router).toBeDefined();
    });

    it('should create a router with hash mode', () => {
      router = new Router({ historyMode: false });
      expect(router).toBeDefined();
    });
  });

  describe('router get()', () => {
    it('should register a simple route', () => {
      router = new Router();
      const handler = vi.fn();
      const result = router.get('/users', handler);
      expect(result).toHaveProperty('setName');
    });

    it('should register a route with parameters', () => {
      router = new Router();
      const handler = vi.fn();
      router.get('/users/{id}', handler);
      expect(router).toBeDefined();
    });

    it('should allow chaining with setName', () => {
      router = new Router();
      const result = router.get('/users', vi.fn()).setName('users');
      expect(result).toBe(router);
    });
  });

  describe('route matching', () => {
    it('should match simple routes', () => {
      router = new Router({ historyMode: false });
      const handler = vi.fn();
      router.get('/about', handler);

      // Simulate hash-based routing
      window.location.hash = '#/about';
      router.init();

      expect(handler).toHaveBeenCalledWith(
        expect.objectContaining({ param: {} }),
        router
      );
    });

    it('should match routes with parameters', () => {
      router = new Router({ historyMode: false });
      const handler = vi.fn();
      router.get('/users/{id}', handler);

      window.location.hash = '#/users/123';
      router.init();

      expect(handler).toHaveBeenCalledWith(
        expect.objectContaining({
          param: { id: '123' }
        }),
        router
      );
    });

    it('should decode URL-encoded parameters', () => {
      router = new Router({ historyMode: false });
      const handler = vi.fn();
      router.get('/search/{query}', handler);

      window.location.hash = '#/search/hello%20world';
      router.init();

      expect(handler).toHaveBeenCalledWith(
        expect.objectContaining({
          param: { query: 'hello world' }
        }),
        router
      );
    });

    it('should not match non-existent routes', () => {
      router = new Router({ historyMode: false });
      const handler = vi.fn();
      const notFound = vi.fn();

      router.get('/home', handler);
      router.notFoundHandler(notFound);

      window.location.hash = '#/nonexistent';
      router.init();

      expect(handler).not.toHaveBeenCalled();
      expect(notFound).toHaveBeenCalled();
    });

    it('should match multiple parameters', () => {
      router = new Router({ historyMode: false });
      const handler = vi.fn();
      router.get('/users/{userId}/posts/{postId}', handler);

      window.location.hash = '#/users/42/posts/99';
      router.init();

      expect(handler).toHaveBeenCalledWith(
        expect.objectContaining({
          param: { userId: '42', postId: '99' }
        }),
        router
      );
    });
  });

  describe('router goTo()', () => {
    it('should navigate to a route in history mode', () => {
      const pushStateSpy = vi.spyOn(window.history, 'pushState');
      router = new Router({ historyMode: true });
      const handler = vi.fn();

      router.get('/dashboard', handler);
      router.goTo('/dashboard');

      expect(pushStateSpy).toHaveBeenCalledWith(null, '', '/dashboard');
      expect(handler).toHaveBeenCalled();
    });

    it('should handle navigation without history push', () => {
      router = new Router({ historyMode: false });
      const handler = vi.fn();

      router.get('/profile', handler);
      router.goTo('/profile');

      expect(handler).toHaveBeenCalled();
    });
  });

  describe('hashchange after goTo()', () => {
    // Waiting for a specific event also drains those queued by earlier tests
    const changeHash = (hash, change) =>
      new Promise(resolve => {
        const listener = ev => {
          if (new URL(ev.newURL).hash !== hash) return;
          window.removeEventListener('hashchange', listener);
          resolve();
        };
        window.addEventListener('hashchange', listener);
        change();
      });
    const setHash = hash =>
      changeHash(hash, () => (window.location.hash = hash));

    it('runs the handler once, and still reacts to later changes', async () => {
      await setHash('#/start');
      router = new Router({ historyMode: false });
      const handler = vi.fn();
      router.get('/once', handler);
      router.init();

      await changeHash('#/once', () => router.goTo('/once'));
      expect(handler).toHaveBeenCalledTimes(1);

      await setHash('#/other');
      await setHash('#/once');
      expect(handler).toHaveBeenCalledTimes(2);
    });
  });

  describe('router notFoundHandler()', () => {
    it('should call custom not found handler', () => {
      router = new Router({ historyMode: false });
      const notFound = vi.fn();

      router.notFoundHandler(notFound);
      window.location.hash = '#/missing';
      router.init();

      expect(notFound).toHaveBeenCalled();
    });

    it('should use default no-op if not set', () => {
      router = new Router({ historyMode: false });

      // Should not throw when route not found and no handler set
      window.location.hash = '#/missing';
      expect(() => router.init()).not.toThrow();
    });
  });

  describe('router init()', () => {
    it('should add popstate listener in history mode', () => {
      const addEventListenerSpy = vi.spyOn(window, 'addEventListener');
      router = new Router({ historyMode: true });

      router.init();

      expect(addEventListenerSpy).toHaveBeenCalledWith(
        'popstate',
        expect.any(Function)
      );
    });

    it('should add hashchange listener in hash mode', () => {
      const addEventListenerSpy = vi.spyOn(window, 'addEventListener');
      router = new Router({ historyMode: false });

      router.init();

      expect(addEventListenerSpy).toHaveBeenCalledWith(
        'hashchange',
        expect.any(Function)
      );
    });

    it('should handle initial route on init', () => {
      router = new Router({ historyMode: false });
      const handler = vi.fn();

      window.location.hash = '#/initial';
      router.get('/initial', handler);
      router.init();

      expect(handler).toHaveBeenCalled();
    });
  });

  describe('edge cases', () => {
    it('should handle empty path', () => {
      router = new Router({ historyMode: false });
      const handler = vi.fn();

      router.get('/', handler);
      window.location.hash = '#/';
      router.init();

      expect(handler).toHaveBeenCalled();
    });

    it('should handle routes with similar prefixes', () => {
      router = new Router({ historyMode: false });
      const usersHandler = vi.fn();
      const userHandler = vi.fn();

      router.get('/users', usersHandler);
      router.get('/users/{id}', userHandler);

      window.location.hash = '#/users';
      router.init();

      expect(usersHandler).toHaveBeenCalled();
      expect(userHandler).not.toHaveBeenCalled();
    });

    it('should not match partial paths', () => {
      router = new Router({ historyMode: false });
      const handler = vi.fn();

      router.get('/user', handler);
      window.location.hash = '#/users';
      router.init();

      expect(handler).not.toHaveBeenCalled();
    });
  });
});
