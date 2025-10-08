let visitors = [120, 80, 100, 90, 150, 110, 70];
let k = 3;
let sum = 0;
for (let i = 0; i < k; i++) sum += visitors[i];
let minSum = sum;
for (let i = k; i < visitors.length; i++) {
    sum += visitors[i] - visitors[i - k];
    if (sum < minSum) minSum = sum;
}
console.log(minSum);