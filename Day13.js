function longestProductiveStreak(days, k) {
  let maxLength = 0;
  for (let i = 0; i < days.length; i++) {
    let flips = 0;
    let length = 0;
    for (let j = i; j < days.length; j++) {
      if (days[j] === 0) {
        flips++;
      }
      if (flips > k) {
        break;
      }
      length++;
    }
    if (length > maxLength) {
      maxLength = length;
    }
  }
  return maxLength;
}

let days = [1, 0, 1, 1, 0, 0, 1, 1, 1, 0];
let k = 2;
console.log(longestProductiveStreak(days, k));
