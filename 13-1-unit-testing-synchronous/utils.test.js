const assert = require('assert');
const { generateRandomStringSync } = require('./utils');
 
describe('generateRandomStringSync function', () => {
  test('when given by invalid type, it should throw an error', () => {
    assert.throws(() => {
      generateRandomStringSync('test')
    });
    // expect(() => generateRandomStringSync('test')).toThrow();
  });

  test('when given argument is number less than equal to 0, it should throw an error', () => {
    assert.throws(() => {
      generateRandomStringSync(0)
    });
    // expect(() => generateRandomStringSync(0)).toThrow();
  });

  test('when given by a valid type, it should return a data object', () => {
    // expect(() => typeof generateRandomStringSync(3).toBe('string'))
    // expect(() => generateRandomStringSync(3).length.toBe(3))
    assert.strictEqual(generateRandomStringSync(3).length, 3);
    assert.strictEqual(typeof generateRandomStringSync(3), 'string');
  });
});