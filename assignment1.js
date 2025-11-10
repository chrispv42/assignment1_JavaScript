// Assignment 1: JavaScript Array
// ==============================

// Step 1: Create student objects
let student1 = {
  name: 'Alice',
  age: 20,
  isEnrolled: true,
};

let student2 = {
  name: 'Bob',
  age: 22,
  isEnrolled: false,
};

let student3 = {
  name: 'Charlie',
  age: 19,
  isEnrolled: true,
};

// Step 2: Store the objects in an array
let students = [student1, student2, student3];

// Step 3: Display information using console.log()
console.log('All Students:', students);
console.log("First student's name:", students[0].name);
console.log("Second student's age:", students[1].age);
console.log('Is the third student enrolled?', students[2].isEnrolled);
