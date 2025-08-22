const fs = require('fs');

// Define the file paths for input and output
const inputFile = 'input.txt';
const outputFile = 'output.txt';

// Create a readable stream from input.txt
const readableStream = fs.createReadStream(inputFile);

// Create a writable stream to output.txt
const writableStream = fs.createWriteStream(outputFile);

// Pipe the readable stream to the writable stream
console.log(`Piping data from "${inputFile}" to "${outputFile}"...`);

readableStream.pipe(writableStream);

// Handle events to provide user feedback
readableStream.on('error', (err) => {
  console.error(`❌ Error reading from "${inputFile}":`, err);
});

writableStream.on('finish', () => {
  console.log(`✅ Piping complete! All data has been written to "${outputFile}".`);
});

writableStream.on('error', (err) => {
  console.error(`❌ Error writing to "${outputFile}":`, err);
});