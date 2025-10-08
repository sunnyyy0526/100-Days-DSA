function findMinVisitors(visitors, k) {
  let lowestTotal = Infinity;
  for (let start = 0; start <= visitors.length - k; start++) {
    let currentTotal = 0;
    for (let hour = start; hour < start + k; hour++) {
      currentTotal += visitors[hour];
    }
    if (currentTotal < lowestTotal) {
      lowestTotal = currentTotal;
    }
  }
  return lowestTotal;
}
let visitors = [120, 80, 100, 90, 150, 110, 70];
let k = 3;

console.log(findMinVisitors(visitors, k));
