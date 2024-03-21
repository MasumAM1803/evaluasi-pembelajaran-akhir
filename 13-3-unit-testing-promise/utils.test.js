const { generateRandomStringProm } = require('./utils');
 
describe('generateRandomStringProm function', () => {
  test('when given by invalid type, it should throw an error', async () => {
    await expect(generateRandomStringProm('test')).rejects.toThrow();
  });

  test('when given argument is number less than equal to 0, it should throw an error', async () => {
    await expect(generateRandomStringProm(0)).rejects.toThrow();
  });

  test('when given by a valid type, it should return a data object', async () => {
    generateRandomStringProm(3).then((data) => {
      expect(typeof data).toBe("string");
    })
    await expect(generateRandomStringProm(3)).resolves.toHaveLength(3);
  });
});