import { formatTest } from './format-test.js';

export function mediaFeatures({ testSamples = {} }) {
  return new Promise(resolve => {
    const tests = Object.keys(testSamples).map(key => {
      return new Promise(formatTest({ format: key, sample: testSamples[key] }));
    });
    Promise.all(tests).then(testResults => {
      let results = {};
      testResults.forEach(item => {
        results = { ...results, ...item };
      });
      resolve(results);
    });
  });
}
