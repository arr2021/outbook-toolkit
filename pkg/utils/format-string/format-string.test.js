import { describe, test, expect } from 'vitest';
import { formatString } from './format-string.js';

const params = {
  receiver: 'Alice',
  count: '2',
  sender: 'Bob'
};

const testArrayLiteral = 'Hello [0], you have [1] new messages from [2]';
const testNameLiteral =
  'Hello {receiver}, you have {count} new messages from {sender}';
const testAllLiteral = 'Hello [0], you have {count} new messages from {sender}';

const testResult = `Hello ${params.receiver}, you have ${params.count} new messages from ${params.sender}`;

describe('format string', () => {
  test('only array', () => {
    expect(
      formatString(testArrayLiteral, [
        params.receiver,
        params.count,
        params.sender
      ])
    ).toEqual(testResult);
  });
  test('only named', () => {
    expect(formatString(testNameLiteral, [], params)).toEqual(testResult);
  });
  test('array and named', () => {
    expect(formatString(testAllLiteral, [params.receiver], params)).toEqual(
      testResult
    );
  });
});
