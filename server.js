const express = require('express');
const path = require('path');
const { ExpressPeerServer } = require('peer');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const server = app.listen(PORT, () => {
  console.log(`Vit Bay Online server running on port ${PORT}`);
});

const peerServer = ExpressPeerServer(server, {
  path: '/',
  proxied: true
});

app.use('/peerjs', peerServer);
