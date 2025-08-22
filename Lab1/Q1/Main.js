// main.js

// Import the module
const myModule = require('./myModule.js');

// Call the connect function from the nested 'database' object
myModule.database.connect();

// Use the calculateSum function from the nested 'utils' object and log the result
const sum = myModule.utils.calculateSum(10, 5);
console.log("The sum is:", sum);

// Use the calculateDifference function and log the result
const difference = myModule.utils.calculateDifference(20, 8);
console.log("The difference is:", difference);