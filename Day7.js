// problem-1
let orders = [
  { orderId: 1, deliveryTime: "12:00" },
  { orderId: 2, deliveryTime: "12:30" }
];

let newOrder = { orderId: 3, deliveryTime: "12:15" };

let index = orders.findIndex(order => order.deliveryTime > newOrder.deliveryTime);
if (index === -1) {
  orders.push(newOrder);
} else {
  orders.splice(index, 0, newOrder);
}
console.log(orders);


// problem-2
let users = [
  { username: "ali", isActive: true },
  { username: "sara", isActive: false },
  { username: "john", isActive: true }
];

let activeUsers = users.filter(user => user.isActive);
console.log(activeUsers);


// problem-3
function movieDurations(arr, targetTime) {
  arr.sort((a, b) => a - b);
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let finalTime = arr[left] + arr[right];

    if (finalTime === targetTime) {
      return "Pair Found: " + arr[left] + " & " + arr[right];
    } else if (finalTime < targetTime) {
      left++;
    } else {
      right--;
    }
  }
  return "No Exact Pair";
}
console.log(movieDurations([90, 85, 75, 60, 120, 150, 125], 250));

