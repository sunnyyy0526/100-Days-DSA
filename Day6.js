// problem 1
let cart = [101, 102, 103, 104];
cart.push(105);
console.log(cart);

// problem 2
let cart2 = [101, 102, 103, 104];
let updatedCart = cart2.filter(id => id !== 103);
console.log(updatedCart);

// problem 3
let fruits = ["apple", "orange", "grapes"];
fruits.splice(2, 0, "banana");
console.log(fruits);

// problem 4
let students = ["Ali", "Zara", "John"];
students.forEach(name => {
  console.log(`Hello, ${name}!`);
});

// problem 5
let orders = ["order1", "order2", "order3"];
orders.shift();
console.log(orders);
