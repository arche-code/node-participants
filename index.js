// index.js
// import getParticipants dan sendHello, lalu kirim request untuk semua ID.
// tunjukin dua cara write file:
// 1) sync write (fs.writeFileSync) -> blocking
// 2) async append (fs.appendFile) -> non-blocking

const { getParticipants } = require('./reader');
const { sendHello } = require('./requester');
const fs = require('fs');
const fsp = require('fs').promises;

async function mainSyncWrite() {
  // 1. ambil participants
  const ids = await getParticipants();

  const results = [];
  for (const id of ids) {
    const r = await sendHello(id); // sequential request
    results.push(r);
    console.log('resp', r);
  }

  // 2. tulis hasil secara sync (blocking) -> contoh:
  fs.writeFileSync('results.log', JSON.stringify(results, null, 2), 'utf-8');
  // writeFileSync akan *block* event loop sampai selesai menulis file.
  console.log('Hasil disimpan (sync) ke results.log');
}

async function mainAsyncAppend() {
  const ids = await getParticipants();

  // Clear file terlebih dahulu (async non-blocking)
  await fsp.writeFile('results.log', '', 'utf-8');

  for (const id of ids) {
    const r = await sendHello(id); // menunggu response, tapi file write berikut non-blocking
    // append file tanpa men-block event loop (callback style)
    fs.appendFile('results.log', JSON.stringify(r) + '\n', (err) => {
      if (err) console.error('append error', err);
    });
    console.log('dikirim & di-append:', id);
  }

  console.log('Selesai (async append). Lihat results.log');
}

// pilih mode lewat arg: node index.js sync || node index.js async
const mode = process.argv[2] || 'async';

if (mode === 'sync') {
  mainSyncWrite().catch(err => console.error(err));
} else {
  mainAsyncAppend().catch(err => console.error(err));
}
