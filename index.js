const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(
    "Hello, World! Haseeb ur Rehman HERE HAVING MEDAL OF JHANDU OF THE YEAR.... 21-12-2026s\n",
  );
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
