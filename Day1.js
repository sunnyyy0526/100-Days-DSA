let products = ['Laptop', 'Mobile', 'Tablet', 'Camera', 'Watch'];
products.splice(2,2);
console.log(products);

let students = [`Ali`, `Sara`, `Zoya`];
students.splice(1,0,`Nina`, `Omar`);
console.log(students)

let scores = ['Zainab', 'Ali', 'Farhan', 'Nida', 'Ayaan'];
let topPerformers = scores.slice(0, 3);
console.log(topPerformers); 

let sales = [220, 300, 280, 150, 400, 390, 310];
let last2Days = sales.slice(5);
console.log(last2Days);

let users = [
  {name: 'Ahmed', active: true},
  {name: 'Mira', active: false},
  {name: 'John', active: true},
];
let activeUsers = users.filter(user => user.active);
console.log(activeUsers);

let phoneNumbers = ['1234567890', '12345', '9876543210', '678901234'];
let validNumbers = phoneNumbers.filter(num => num.length === 10);
console.log(validNumbers);

let prices = [100, 200, 300];
let withTax = prices.map(p => p * 1.18);
console.log(withTax);

let sites = ['google', 'amazon', 'microsoft'];
let domains = sites.map(site => site + '.com');
console.log(domains);

let cart = [499, 1299, 299, 799];
let total = cart.reduce((sum, price) => sum + price);
console.log(total);

let votes = ['A', 'B', 'A', 'C', 'B', 'A'];
let count = votes.reduce((acc, val) => {
  acc[val] = (acc[val] || 0) + 1;
  return acc;
}, {});
console.log(count);