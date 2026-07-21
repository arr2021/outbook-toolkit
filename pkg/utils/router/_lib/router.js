export class Router {
  #routes;
  #historyMode;
  #namedRoutes;
  #notFound = () => {};

  constructor({ historyMode = true } = {}) {
    this.#routes = [];
    this.#namedRoutes = new Map();
    this.#historyMode = historyMode;
  }

  get(path, handler) {
    const { regex, keys } = this.#pathToRegex(path);
    const route = { path, handler, keys, regex };
    this.#routes.push(route);
    return {
      setName: name => {
        this.#namedRoutes.set(name, route);
        return this;
      }
    };
  }

  #pathToRegex(path) {
    const keys = [];
    const pattern = path
      .replace(/{([^}]+)}/g, (_, key) => {
        keys.push(key);
        return '([^\\/]+)';
      })
      .replace(/\//g, '\\/');
    const regex = new RegExp(`^${pattern}$`);
    return { regex, keys };
  }

  #extractParams(route, match) {
    const params = {};
    route.keys.forEach((key, i) => {
      params[key] = decodeURIComponent(match[i + 1]);
    });
    return params;
  }

  #matchRoute(url) {
    for (const route of this.#routes) {
      const match = url.match(route.regex);
      if (match) {
        const param = this.#extractParams(route, match);
        return { route, param };
      }
    }
    return null;
  }

  goTo(url) {
    if (this.#historyMode) {
      history.pushState(null, '', url);
    } else {
      location.hash = `#${url}`;
    }
    this.#handleRoute();
  }

  #handleRoute() {
    const path = this.#historyMode ? location.pathname : location.hash.slice(1);
    const match = this.#matchRoute(path);
    if (match) {
      const req = { param: match.param };
      match.route.handler(req, this);
    } else {
      this.#notFound();
    }
  }

  notFoundHandler(callback) {
    this.#notFound = callback;
  }

  init() {
    window.addEventListener(this.#historyMode ? 'popstate' : 'hashchange', () =>
      this.#handleRoute()
    );
    this.#handleRoute();
  }
}
