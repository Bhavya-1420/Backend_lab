// Import the necessary modules
const http = require('http');
const fs = require('fs');

// Define the file you want to serve
const filePath = 'Server.txt';

// Create the server
const server = http.createServer((req, res) => {
  // Read the file asynchronously
  fs.readFile(filePath, 'utf8', (err, data) => {
    // If there's an error (e.g., the file is not found)
    if (err) {
      console.error('Error reading the file:', err);
      // Respond with a "404 Not Found" status
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('File not found!');
      return;
    }

    // If the file is read successfully
    // Respond with a "200 OK" status and set the content type
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    // Send the file's data to the client
    res.end(data);
  });
});

// Set the server to listen on port 3000
const port = 3000;
server.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});