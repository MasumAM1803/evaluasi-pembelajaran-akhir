const { generateRandomStringSync } = require('./utils');
 
describe('generateRandomStringSync function', () => {
  test('when given by invalid type, it should throw an error', () => {
    expect(() => generateRandomStringSync('test')).toThrow();
  });

  test('when given argument is number less than equal to 0, it should throw an error', () => {
    expect(() => generateRandomStringSync(0)).toThrow();
  });

  test('when given by a valid type, it should return a data object', () => {
    expect(() => generateRandomStringSync(3).length.toBe(3))
  });
});