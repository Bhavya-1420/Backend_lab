// myModule.js

// Exporting a nested object named 'database'
exports.database = {
  connect: function() {
    console.log("Database connected successfully! ");
  },
  disconnect: function() {
    console.log("Database disconnected. ");
  }
};

// Exporting a nested function named 'utils'
exports.utils = {
  calculateSum: function(a, b) {
    return a + b;
  },
  calculateDifference: function(a, b) {
    return a - b;
  }
};