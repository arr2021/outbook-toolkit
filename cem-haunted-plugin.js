import ts from 'typescript';

const isDefineCall = node =>
  ts.isCallExpression(node) &&
  ts.isPropertyAccessExpression(node.expression) &&
  node.expression.expression.getText() === 'customElements' &&
  node.expression.name.text === 'define';

const isComponentCall = node =>
  ts.isCallExpression(node) &&
  ts.isIdentifier(node.expression) &&
  node.expression.text === 'component';

const stringValue = node =>
  ts.isStringLiteralLike(node) ? node.text : undefined;

const findFunction = (sourceFile, name) => {
  let found;
  const visit = node => {
    if (found) return;
    if (ts.isFunctionDeclaration(node) && node.name?.text === name)
      found = node;
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === name
    )
      found = node.initializer;
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return found;
};

const observedAttributes = options => {
  const prop = options.properties.find(
    p => ts.isPropertyAssignment(p) && p.name.getText() === 'observedAttributes'
  );
  if (!prop || !ts.isArrayLiteralExpression(prop.initializer)) return [];
  return prop.initializer.elements.map(stringValue).filter(Boolean);
};

// Props read in the component body, e.g. `const { text, items } = props;`
const propsFromBody = fn => {
  const names = new Set();
  const visit = node => {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isObjectBindingPattern(node.name) &&
      node.initializer &&
      /^(element\.)?props\b/.test(node.initializer.getText())
    ) {
      node.name.elements.forEach(el => {
        if (ts.isIdentifier(el.name))
          names.add((el.propertyName ?? el.name).getText());
      });
    }
    ts.forEachChild(node, visit);
  };
  if (fn?.body) visit(fn.body);
  return [...names];
};

export function hauntedPlugin() {
  return {
    name: 'haunted-component',
    shouldAnalyze: sourceText =>
      /customElements\.define\s*\(/.test(sourceText) &&
      /\bcomponent\s*\(/.test(sourceText),
    onFile({ sourceFile }) {
      const fragments = {};
      const visit = node => {
        if (isDefineCall(node) && node.arguments.length === 2) {
          const tagName = stringValue(node.arguments[0]);
          const wrapped = node.arguments[1];
          if (
            tagName &&
            isComponentCall(wrapped) &&
            wrapped.arguments.length >= 1
          ) {
            const fnName = wrapped.arguments[0].getText();
            const fn = findFunction(sourceFile, fnName);
            const options = wrapped.arguments[1];
            const attrNames =
              options && ts.isObjectLiteralExpression(options)
                ? observedAttributes(options)
                : [];
            const propNames = propsFromBody(fn);
            fragments[fnName] = {
              name: fnName,
              tagName,
              customElement: true,
              attributes: attrNames.map(name => ({ name })),
              members: propNames.map(name => ({
                name,
                kind: 'field',
                privacy: 'public'
              }))
            };
          }
        }
        ts.forEachChild(node, visit);
      };
      visit(sourceFile);
      return fragments;
    }
  };
}
