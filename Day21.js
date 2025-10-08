let days = [1, 0, 1, 1, 0, 0, 1, 1, 1, 0];
let k = 2;
let left = 0, zeros = 0, maxLen = 0;
for (let right = 0; right < days.length; right++) {
    if (days[right] === 0) zeros++;
    while (zeros > k) {
        if (days[left] === 0) zeros--;
        left++;
    }
    maxLen = Math.max(maxLen, right - left + 1);
}
console.log(maxLen);
