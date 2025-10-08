
let items = [
  { name: "Pen", qty: 3, price: 10 },
  { name: "Notebook", qty: 2, price: 50 },
  { name: "Bag", qty: 1, price: 400 }
];

let invoiceReport = items.map(item => ({
  name: item.name,
  total: item.qty * item.price
}));
console.log(invoiceReport);



let users = ['Ali', 'Sara', 'Zoya', 'Ali', 'Zara', 'Sara'];

let duplicates = users.filter((name, index, arr) =>
  arr.indexOf(name) !== index
);

let uniqueDuplicates = [...new Set(duplicates)];


console.log(uniqueDuplicates);



let orders = [
  { product: 'Pen', qty: 10 },
  { product: 'Notebook', qty: 5 },
  { product: 'Pen', qty: 15 },
  { product: 'Bag', qty: 1 },
  { product: 'Notebook', qty: 10 }
];

let frequencyMap = orders.reduce((acc, { product, qty }) => {
  acc[product] = (acc[product] || 0) + qty;
  return acc;
}, {});

let mostSoldProduct = Object.keys(frequencyMap).reduce((max, product) =>
  frequencyMap[product] > frequencyMap[max] ? product : max
);

console.log(mostSoldProduct);