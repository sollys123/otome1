const https = require('https');
const data = JSON.stringify({ keyword: '柳爱时' });
const options = {
  hostname: 'api.bgm.tv',
  port: 443,
  path: '/v0/search/characters',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length,
    'User-Agent': 'test/1.0'
  }
};
const req = https.request(options, res => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => console.log(body));
});
req.write(data);
req.end();
