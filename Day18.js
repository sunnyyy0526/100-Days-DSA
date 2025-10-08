let nums = [4, 2, 1, 7, 8, 1, 2, 8, 1];
let k = 8;
let start = 0;
let sum = 0;
let maxLen = 0;
for (let end = 0; end < nums.length; end++) {
    sum += nums[end];
    while (sum > k) {
        sum -= nums[start];
        start++;
    }
    maxLen = Math.max(maxLen, end - start + 1);
}
console.log(maxLen);
