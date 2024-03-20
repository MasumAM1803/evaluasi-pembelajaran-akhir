/**
 * @TODO
 * Buatlah fungsi `createBase64TransformStream` yang mengonversi data yang masuk menjadi base64.
 */
const { scrypt } = require('crypto');
const { Transform } = require('stream');

function createBase64TransformStream() {
  return new Transform({
    transform(chunk, encoding, callback) {
      const data = chunk.toString('base64');
      callback(null, data);
    }
  });
}


const transform = createBase64TransformStream();

transform.on('data', (data) => {
  console.log(data);
});

transform.on('error', (error) => {
  console.error('error ditangkap', error);
});

transform.write('Dicoding');
transform.write('JavaScript');
transform.write('Node.js');
transform.end('akhir dari penulisan data');