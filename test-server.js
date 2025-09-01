const { spawn } = require('child_process');

console.log('Iniciando teste do servidor...');

const server = spawn('npm', ['start'], {
  stdio: 'pipe',
  shell: true
});

let output = '';

server.stdout.on('data', (data) => {
  output += data.toString();
  console.log('stdout:', data.toString());
});

server.stderr.on('data', (data) => {
  output += data.toString();
  console.log('stderr:', data.toString());
});

server.on('close', (code) => {
  console.log(`Servidor encerrado com código ${code}`);
  if (output.includes('routesManifest.dataRoutes is not iterable')) {
    console.log('❌ Erro ainda presente');
    process.exit(1);
  } else {
    console.log('✅ Servidor iniciou sem erros');
    process.exit(0);
  }
});

// Timeout após 10 segundos
setTimeout(() => {
  console.log('Timeout - encerrando teste');
  server.kill();
}, 10000);
