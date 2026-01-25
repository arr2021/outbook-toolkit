const baseline = 0.5;

export const decisions = {
  measures: {
    baseline
  }
};

export const getBaselineRem = multiplier => {
  return `${multiplier * baseline}rem`;
};
