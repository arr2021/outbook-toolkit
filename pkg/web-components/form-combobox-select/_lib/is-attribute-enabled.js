export function isAttributeEnabled(value) {
  return (
    value === true || value === '' || value === 'true' || value === 'disabled'
  );
}
