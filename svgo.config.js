// svgo.config.js
export default {
  multipass: true, // boolean. false by default
  js2svg: {
    indent: 2, // string with spaces or number of spaces. 4 by default
    pretty: true // boolean, false by default
  },
  plugins: [
    // set of built-in plugins enabled by default
    {
      name: 'preset-default',
      params: {
        overrides: {
          // disable specific plugins here if they break your SVGs
          // removeViewBox: false
        }
      }
    }
  ]
};
