const http = require('http');
const fs = require('fs');
const url = require('url');
const server = http.createServer((req, res) => {
  const q = url.parse(req.url, true);
  let filename = "." + q.pathname;
    if (filename === './') {
    filename = './morning.html'; // default page
  }
fs.readFile(filename, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      return res.end("404 Not Found");
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(data);
    return res.end();
  });
});
server.listen(3000, () => {
  console.log('Server is running at http://localhost:3000');
});
