const http = require('http');

const PORT = 3000;

const VERSION = "v1.0.1-hotfix";

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end(`Hotfix Demo Application - ${VERSION}\n`);
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
