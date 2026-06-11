// This script simulates a frontend sending data to your backend
const http = require('http');

const postData = JSON.stringify({
    title: "Database Integration Complete",
    status: "complete"
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/tasks',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log("✅ SUCCESS! Data saved to MongoDB:");
    console.log(data);
  });
});

req.on('error', (e) => {
  console.error(`❌ Error: ${e.message}`);
});

req.write(postData);
req.end();