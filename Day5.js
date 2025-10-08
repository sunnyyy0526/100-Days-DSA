// problem-1
const phoneNumbers = [
  "+919876543210",
  "+14085551234",
  "+918888777666",
  "+12345678901",
  "+917654321098"
];

let indianNumbers = phoneNumbers.filter(num => num.startsWith("+91"));
let usNumbers = phoneNumbers.filter(num => num.startsWith("+1"));

let result = { indianNumbers, usNumbers };
console.log(result);

// problem-2
let cart = [101, 102, 104];
let newProduct = 103;

cart.splice(1, 0, newProduct);
console.log(cart);

// problem-3s
let waitingList = ["Ali", "John", "Sara"];
let newStudent = "Aarav";

waitingList.push(newStudent);
console.log(waitingList);


