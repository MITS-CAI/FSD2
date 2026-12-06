// 2a. Write JavaScript programs demonstrating variables, functions, and objects
// Variables
const name = "Alice";
let age = 22;

// Function
function greet(user) {
  return "Hello, " + user;
}

// Object
const student = {
  name: name,
  age: age,
  introduce() {
    return `${this.name} is ${this.age} years old.`;
  }
};

console.log(greet(name));
console.log(student.introduce());
