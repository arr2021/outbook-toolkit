const componentToHex = channel => {
  const hex = channel.toString(16);
  return hex.length === 1 ? '0' + hex : hex;
};

export const rgbToHex = item => {
  return (
    '#' +
    componentToHex(item.r) +
    componentToHex(item.g) +
    componentToHex(item.b)
  ).toUpperCase();
};
