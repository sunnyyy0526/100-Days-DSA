let nums = [2, 1, 5, 1, 3, 2];
let k = 8;
let maxLength = 0;
for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
        sum += nums[j];
        if (sum <= k) {
            if (j - i + 1 > maxLength) {
                maxLength = j - i + 1;
            }
        }
    }
}
console.log(maxLength);
