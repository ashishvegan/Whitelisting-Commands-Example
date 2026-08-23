
const http = require('http');
const { exec } = require('child_process');
const url = require('url');

const server = http.createServer((req, res) => {
  const q = url.parse(req.url, true).query;
  const cmd = q.cmd || '';
  if (cmd === 'del') {
    res.writeHead(400, {'Content-Type': 'text/plain'});
    res.end('Command not allowed!');
    return;
  }
  exec('cmd /c ' + cmd, (err, stdout, stderr) => {
    if (err) {
      res.writeHead(500, {'Content-Type': 'text/plain'});
      res.end(String(stderr || err));
      return;
    }
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end(stdout);
  });
});

server.listen(3000, () => console.log('Bad server running at http://localhost:3000'));
