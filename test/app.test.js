const { add, subtract, multiply } = require('../index');

describe('Calculator unit tests', () => {

  test('add function works correctly', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('subtract function works correctly', () => {
    expect(subtract(5, 2)).toBe(3);
  });

  test('multiply function works correctly', () => {
    expect(multiply(2, 4)).toBe(8);
  });

  test('add throws error for invalid input', () => {
    expect(() => add(2, '3')).toThrow('Both inputs must be numbers');
  });

});
