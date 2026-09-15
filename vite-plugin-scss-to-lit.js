import { scssToJs as _scssToJs } from '@arr2019/scss-to-js';

export function scssToJs(options = {}) {
  const {
    entryPattern = 'pkg/**/*.style.scss',
    watchPattern = 'pkg/**/*.scss',
    style = 'expanded',
    linter = 'oxlint'
  } = options;

  let devWatcher;

  return {
    name: 'vite-plugin-scss-to-lit',

    async buildStart() {
      await _scssToJs({ entryPattern, watchPattern, style, linter });
    },

    async configureServer(server) {
      if (devWatcher) return;

      server.watcher.add([watchPattern]);
      devWatcher = await _scssToJs({
        watch: true,
        entryPattern,
        watchPattern,
        style,
        linter
      });
    }
  };
}
