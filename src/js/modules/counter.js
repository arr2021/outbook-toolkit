export function setupCounter(element) {
  let counter = 0;
  const setCounter = count => {
    counter = count;
    element.setAttribute('text', `count is ${counter}`);
  };
  const addToCounter = () => {
    setCounter(counter + 1);
  };
  element.addEventListener('button-interaction', addToCounter);
  setCounter(0);
}
