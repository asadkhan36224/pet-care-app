const { spawn } = require('child_process');
const path = require('path');

// Path to the server script
const serverScript = path.join(__dirname, 'server.js');

// Start the server
const server = spawn('node', [serverScript], {
  stdio: 'inherit',
  shell: true
});

// Handle server exit
server.on('close', (code) => {
  console.log(`Server process exited with code ${code}`);
  if (code !== 0) {
    console.log('Server crashed. Restarting in 2 seconds...');
    setTimeout(() => spawn('node', [__filename]), 2000);
  }
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('Stopping server...');
  server.kill('SIGINT');
  process.exit(0);
});

console.log('Server process started. Press Ctrl+C to stop.');
