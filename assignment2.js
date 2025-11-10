// Assignment 2: JavaScript Function
// ==============================

// Step 1: Create the function
function calculateAverage(name, score1, score2) {
  let average = (score1 + score2) / 2;
  let message = `${name}'s average score is ${average}`;
  return message;
}

// Step 2: Call the function with different arguments
let studentA = calculateAverage('Alice', 85, 90);
let studentB = calculateAverage('Bob', 70, 80);
let studentC = calculateAverage('Charlie', 95, 88);

// Step 3: Display results
console.log(studentA);
console.log(studentB);
console.log(studentC);
