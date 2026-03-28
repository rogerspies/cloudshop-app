const http = require('http');
const os = require('os');

const PORT = process.env.PORT || 3000;
const CLOUD = process.env.CLOUD || 'unknown';
const REGION = process.env.REGION || 'unknown';

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'healthy' }));
    return;
  }

  const response = {
    message: 'Hello from CloudShop!',
    cloud: CLOUD,
    region: REGION,
    pod: os.hostname(),
    timestamp: new Date().toISOString()
  };

  res.writeHead(200, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  });
  res.end(JSON.stringify(response, null, 2));
});

server.listen(PORT, () => {
  console.log(`CloudShop running on port ${PORT} | Cloud: ${CLOUD} | Region: ${REGION}`);
});
