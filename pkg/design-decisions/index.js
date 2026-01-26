const baseline = 0.5;

export const getBaselineRem = multiplier => {
  return `${multiplier * baseline}rem`;
};

export const decisions = {
  measures: {
    baseline
  },
  radius: {
    xs: getBaselineRem(0.5),
    s: getBaselineRem(0.75)
  }
};
