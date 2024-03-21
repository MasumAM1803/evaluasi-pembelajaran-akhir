const { generateRandomString } = require('./utils');
 
describe('generateRandomString function', () => {
  test('when given by invalid type, it should throw an error', (done) => {
    generateRandomString('test', (error) => {
      expect(error).not.toBeNull();
      done();
    })
  });

  test('when given argument is number less than equal to 0, it should throw an error', (done) => {
    generateRandomString(0, (error) => {
      expect(error).not.toBeNull();
      done();
    });
  });

  test('when given by a valid type, it should return a data object', (done) => {
    generateRandomString(3, (error, data) => {
      expect(error).toBeNull();
      expect(typeof data).toBe('string')
      expect(data.length).toBe(3)
      done();
    });
  });
});