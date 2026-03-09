import { filterOptions } from './filter-options.js';

export function getIndexByLetter(options, filter, startIndex = 0) {
  const orderedOptions = [
    ...options.slice(startIndex),
    ...options.slice(0, startIndex)
  ];
  const firstMatch = filterOptions(orderedOptions, filter)[0];

  if (firstMatch) {
    return options.indexOf(firstMatch);
  }

  const allSameLetter = filter.split('').every(l => l === filter[0]);
  if (allSameLetter) {
    const matches = filterOptions(orderedOptions, filter[0]);
    return matches.length > 0 ? options.indexOf(matches[0]) : -1;
  }

  return -1;
}
