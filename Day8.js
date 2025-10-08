// problem-1
function countPairsWithSum(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let count = 0;
  while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === target) {
      count++;
      left++;
      right--;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return count;
}
console.log(countPairsWithSum([1, 2, 3, 4, 5, 6, 7], 8)); 

// problem-2
function moveZeroesToEnd(arr) {
  let insertPos = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[insertPos] = arr[i];
      insertPos++;
    }
  }
  while (insertPos < arr.length) {
    arr[insertPos] = 0;
    insertPos++;
  }
  return arr;
}
console.log(moveZeroesToEnd([0, 1, 0, 3, 12]));
