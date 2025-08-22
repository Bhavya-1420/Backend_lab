const fs = require('fs');
const path = require('path');

// Define the file path
const filePath = path.join(__dirname, 'data.txt');

// Check if the file exists before creating the stream
fs.access(filePath, fs.constants.F_OK, (err) => {
  if (err) {
    // Handle the error if the file doesn't exist
    console.error(`❌ Error: The file at "${filePath}" does not exist.`);
    console.error('Please create the file and add some content.');
    return;
  }

  // If the file exists, create a Readable stream
  console.log(`✅ File "${path.basename(filePath)}" found. Creating a readable stream...`);
  const readableStream = fs.createReadStream(filePath, 'utf8');

  // Listen for the 'data' event to get chunks of data
  readableStream.on('data', (chunk) => {
    console.log('\n--- Received a chunk of data ---');
    console.log(chunk);
  });

  // Listen for the 'end' event when the file has been fully read
  readableStream.on('end', () => {
    console.log('\n--- Finished reading the file. ---');
  });

  // Handle any errors that occur during the stream process
  readableStream.on('error', (streamErr) => {
    console.error('\n❌ An error occurred during the stream:', streamErr);
  });
});