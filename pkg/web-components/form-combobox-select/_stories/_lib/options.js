import { html } from 'lit';

const countries = [
  { text: 'Afghanistan', value: 'AF' },
  { text: 'Albania', value: 'AL' },
  { text: 'Algeria', value: 'DZ' },
  { text: 'Argentina', value: 'AR' },
  { text: 'Australia', value: 'AU' },
  { text: 'Austria', value: 'AT' },
  { text: 'Belgium', value: 'BE' },
  { text: 'Brazil', value: 'BR' },
  { text: 'Canada', value: 'CA' },
  { text: 'Chile', value: 'CL' },
  { text: 'China', value: 'CN' },
  { text: 'Denmark', value: 'DK' },
  { text: 'Egypt', value: 'EG' },
  { text: 'Finland', value: 'FI' },
  { text: 'France', value: 'FR' },
  { text: 'Germany', value: 'DE' },
  { text: 'Greece', value: 'GR' },
  { text: 'India', value: 'IN' },
  { text: 'Indonesia', value: 'ID' },
  { text: 'Ireland', value: 'IE' },
  { text: 'Italy', value: 'IT' },
  { text: 'Japan', value: 'JP' },
  { text: 'Kenya', value: 'KE' },
  { text: 'Mexico', value: 'MX' },
  { text: 'Netherlands', value: 'NL' },
  { text: 'New Zealand', value: 'NZ' },
  { text: 'Norway', value: 'NO' },
  { text: 'Portugal', value: 'PT' },
  { text: 'Singapore', value: 'SG' },
  { text: 'South Africa', value: 'ZA' },
  { text: 'South Korea', value: 'KR' },
  { text: 'Spain', value: 'ES' },
  { text: 'Sweden', value: 'SE' },
  { text: 'Switzerland', value: 'CH' },
  { text: 'Thailand', value: 'TH' },
  { text: 'Turkey', value: 'TR' },
  { text: 'United Kingdom', value: 'GB' },
  { text: 'United States', value: 'US' },
  { text: 'Vietnam', value: 'VN' }
];

export const optionsDefault = countries.map(item => {
  return {
    content: html`${item.text}`,
    value: item.value,
    selected: false
  };
});

export const optionsShort = [
  { content: html`Option 1`, value: 1 },
  { content: html`Option 2`, value: 2, selected: true }
];
