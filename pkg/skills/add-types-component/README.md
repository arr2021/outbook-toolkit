# @outbook/skill-add-types-component

Self-installable agent skill that adds TypeScript compatibility to an existing web component by generating a hand-written `<component-name>.d.ts` and wiring it in `package.json`.

## Install

```bash
npm install --save-dev @outbook/skill-add-types-component
```

## Usage

```bash
npx @outbook/skill-add-types-component
```

Manual installation:

```bash
node ./node_modules/@outbook/skill-add-types-component/_bin/install.js
```

The skill will:

1. read the component source (properties, constructor defaults, events, wrapper function)
2. create `<component-name>.d.ts` (props interface, element class, event types, wrapper function, `HTMLElementTagNameMap`)
3. add `types` and `exports["."].types` to `package.json`
4. export the element class from the component source when needed

## License

Apache 2.0
