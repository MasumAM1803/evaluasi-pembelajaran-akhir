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
const path = require('path');
const { Readable } = require('stream');

function readDirAndWriteFile() {
  fs.opendir(__dirname, (error, dir) => {
    if (error) throw error;
    const listDirName = fs.readdirSync(__dirname).filter((file) => fs.statSync(path.join(__dirname, file)).isDirectory());
    const readable = Readable.from(dir);
    const writable = fs.createWriteStream(path.resolve('out.txt'));

    listDirName.map((val) => {
      writable.write(listDirName[listDirName.length-1] === val ? val : val+',');
    })

    writable.on('finish', () => {
      console.log('selesai')
    });
    writable.end();

  });
}

readDirAndWriteFile();
