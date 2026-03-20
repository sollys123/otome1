const https = require('https');
https.get('https://bangumi.github.io/api/dist.json', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const json = JSON.parse(data);
    console.log(Object.keys(json.paths).filter(p => p.includes('search')));
  });
});
