const fs = require('fs');

// Define the file path and the data to write
const filePath = 'output.txt';
const data = 'Hello, Node.js!';

// Create a Writable stream to the file
// The 'a' flag would append, but the default 'w' flag will overwrite the file.
const writableStream = fs.createWriteStream(filePath, { flags: 'w' });

// Write the data to the stream
console.log(`📝 Writing "${data}" to the file...`);
writableStream.write(data, 'utf8', (err) => {
  if (err) {
    console.error('❌ An error occurred while writing:', err);
    return;
  }
  console.log('✅ Data successfully written to the stream.');
});

// The 'close' event is emitted when the stream is finished
writableStream.on('close', () => {
  console.log('✅ Writable stream closed. The file is ready.');
});

// Handle any errors that might occur during the stream process
writableStream.on('error', (streamErr) => {
  console.error('❌ An error occurred during the stream:', streamErr);
});

// End the stream to signal that no more data will be written
writableStream.end();