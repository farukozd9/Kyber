const http = require('http');
const fs = require('fs');
const path = require('path');
const port = process.argv[2] || 3000;
http.createServer((req, res) => {
  const file = req.url === '/' ? '/index.html' : req.url;
  const fp = path.join(__dirname, file);
  const ext = path.extname(fp);
  const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, {'Content-Type': types[ext]||'text/plain','Cache-Control':'no-cache'});
    res.end(data);
  });
}).listen(port, () => console.log(`Kyber dev server running at http://localhost:${port}`));
