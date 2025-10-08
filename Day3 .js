let inventory = [
  { id: 101, name: 'Laptop' },
  { id: 102, name: 'Mobile' },
  { id: 103, name: 'laptop' },
  { id: 104, name: 'Tablet' },
  { id: 105, name: 'MOBILE' },
  { id: 106, name: 'Camera' }
];
let set =[];
let results = inventory.filter(item =>{
    let name = item.name.toLowerCase();
    return set.includes(name) ? false: set.push(name);
});
console.log(results)

let transactions = [
  { category: 'Food', amount: 120 },
  { category: 'Transport', amount: 50 },
  { category: 'Food', amount: 80 },
  { category: 'Shopping', amount: 300 },
  { category: 'Transport', amount: 70 },
];
 let result = transactions.reduce((acc,curr)=>{
  if(acc[curr.category]){
    acc[curr.category]+=curr.amount;
  }
  else{
        acc[curr.category]=curr.amount;
  }
  return acc;
 },{})
 console.log(result)