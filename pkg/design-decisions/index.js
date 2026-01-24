/* eslint-disable prettier/prettier */
import { css } from 'lit';

const baseline = 0.5;

export const decisions = {
  measures: {
    baseline
  }
};

export const getBaselineRem = multiplier => {
  return `${multiplier * baseline}rem`;
};
