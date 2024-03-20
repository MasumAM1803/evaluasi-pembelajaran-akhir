/**
 * @TODO:
 * 1. Baca semua nama folder yang ada di dalam direktori ini
 * 2. Tulis semua nama folder yang ada di dalam direktori ini ke dalam file `out.txt`
 * 3. Pastikan direktori yang ditulis pada `out.txt` diurutkan secara ascending (A-Z).
 *
 * Contoh:
 * Jika dalam direktori ini terdapat folder `aaa`, `bbb`, dan `ccc`,
 * maka file `out.txt` akan berisi -> aaa,bbb,ccc
 *
 * Catatan:
 * - Anda bisa men-generate kembali folder-folder dengan menjalankan berkas `generate-folders.js`
 * - Hindari untuk mengubah kode yang sudah ada sebelumnya
 */

const fs = require('fs');
const { Readable } = require('stream');
// const { Transform, pipeline } = require('stream');
const path = require('path');

// function createTransformUpperCase() {
//   return new Transform({
//     transform(chunk, encoding, callback) {
//       this.push(chunk.toString().toUpperCase());
//       callback();
//     }
//   });
// }

function readDirAndWriteFile() {
  fs.opendir(__dirname, (error, dir) => {
    if (error) throw error;

    const files = []
    const readable = Readable.from(dir);
    const writable = fs.createWriteStream(path.resolve('out.txt'));

    readable.on('data', (file) => {
      console.log(file)
      const editedChunk = file.name + ','
      files.push(editedChunk)
      writable.write(editedChunk);
    });

    readable.on('end', () => {
      writable.end();
      console.log('fs.opendir + Readable:', files.sort());
    });

    writable.on('finish', () => {
      console.log('selesai')
    })
  });
}

readDirAndWriteFile();
