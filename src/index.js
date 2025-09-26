'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = process.env.PORT || 3000;
const quotesPath = path.join(__dirname, '..', 'data', 'quotes.json');

let quotes = [];
try {
  const data = fs.readFileSync(quotesPath, 'utf8');
  quotes = JSON.parse(data);
  if (!Array.isArray(quotes)) throw new Error('quotes.json must be an array');
} catch (err) {
  console.error('Failed to load quotes.json:', err);
  process.exit(1);
}

function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'GET' && req.url === '/quote') {
    res.writeHead(200);
    res.end(JSON.stringify(getRandomQuote()));
    return;
  }

  if (req.method === 'GET' && req.url === '/quotes') {
    res.writeHead(200);
    res.end(JSON.stringify(quotes));
    return;
  }

  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`Random Quotes server listening on http://localhost:${PORT}`);
});
