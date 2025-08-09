// requester.js
// export sendHello(id) yang ngelakuin GET ke http://localhost:3000/hello?id=<id>
// dan balikin JSON respon server

const axios = require('axios');

async function sendHello(id) {
  try {
    const resp = await axios.get('http://localhost:3000/hello', {
      params: { id }
    });
    return resp.data; // return object JSON dari server
  } catch (err) {
    // tangani error supaya index.js ga crash
    return { id, error: err.message || 'request failed' };
  }
}

module.exports = { sendHello };
