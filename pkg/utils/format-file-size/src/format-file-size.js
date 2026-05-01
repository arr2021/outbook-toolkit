export function formatFileSize({ size }) {
  const sizeNumber = Number(size);
  if (isNaN(sizeNumber) || sizeNumber < 0) {
    return '0 B';
  }

  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let index = 0;
  let value = sizeNumber;

  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index++;
  }

  // Remove trailing zeros after decimal
  const formatted = value % 1 === 0 ? value.toFixed(0) : value.toFixed(2);

  return `${formatted} ${units[index]}`;
}
