const http = require('http');
const { execFile } = require('child_process');
const url = require('url');
const allowed = {
  dir: ['/c', 'dir'],
  date: ['/c', 'date /T']
};

const server = http.createServer((req, res) => {
  const q = url.parse(req.url, true).query;
  const cmd = q.cmd || '';

  if (!Object.prototype.hasOwnProperty.call(allowed, cmd)) {
    res.writeHead(400, {'Content-Type': 'text/plain'});
    res.end('Command not allowed!');
    return;
  }

  const args = allowed[cmd];
  execFile('cmd', args, (err, stdout, stderr) => {
    if (err) {
      res.writeHead(500, {'Content-Type': 'text/plain'});
      res.end(String(stderr || err));
      return;
    }
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end(stdout);
  });
});

server.listen(3001, () => console.log('Safe server running at http://localhost:3000'));
