const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5001,
  path: '/api/test',
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

const req = http.request(options, (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  console.log('Headers:', JSON.stringify(res.headers, null, 2));
  
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      console.log('Response:', json);
    } catch (e) {
      console.log('Response (not JSON):', data);
    }
  });
});

req.on('error', (error) => {
  console.error('Error:', error);
});

req.end();
