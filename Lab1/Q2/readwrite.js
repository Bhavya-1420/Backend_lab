// Import the 'fs' (File System) module
const fs = require('fs');

// Define the name of the file you want to read
// For a 'file not found' error, you can use a file that doesn't exist
const fileName = 'myfile.txt'; // Change this to a non-existent file to see the error handled

// Asynchronously read the file
fs.readFile(fileName, 'utf8', (error, data) => {
  // Check if an error occurred during the file read
  if (error) {
    // Handle the error here
    console.error("Error reading the file!");
    
    // An error object has properties like 'code'
    // 'ENOENT' is the specific code for 'Error NO ENTry' (file not found)
    if (error.code === 'ENOENT') {
      console.error(` The file '${fileName}' was not found. Please check the file path.`);
    } else {
      console.error("Details:", error);
    }
    
    // It's good practice to return after handling the error to prevent further execution
    return;
  }

  // If there is no error, the code below will execute
  console.log(`✅ Successfully read the file '${fileName}'!`);
  console.log("\n--- File Content ---");
  console.log(data);
  console.log("--------------------");
});

console.log("Attempting to read the file... This line runs first because readFile is asynchronous.");