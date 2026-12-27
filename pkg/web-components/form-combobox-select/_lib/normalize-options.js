export function normalizeOptions(options = []) {
  return options
    .map((option, index) => {
      if (typeof option === 'string') {
        return {
          value: option,
          label: option,
          content: option,
          key: `option-${index}`
        };
      }

      if (option && typeof option === 'object') {
        const label =
          typeof option.label === 'string'
            ? option.label
            : typeof option.value === 'string' ||
                typeof option.value === 'number'
              ? String(option.value)
              : `Option ${index + 1}`;

        return {
          value: option.value,
          label,
          content: option.content ?? option.label ?? option.value ?? label,
          selected: Boolean(option.selected),
          key:
            option.key ??
            (option.value !== undefined
              ? `option-${String(option.value)}`
              : `option-${index}`)
        };
      }

      return {
        value: index,
        label: `Option ${index + 1}`,
        content: `Option ${index + 1}`,
        key: `option-${index}`
      };
    })
    .filter(Boolean);
}
