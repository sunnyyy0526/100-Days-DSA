function mergeBusySchedules(userA, userB) {
  const combined = [...userA, ...userB].sort((a, b) => a[0] - b[0]);
  const merged = [combined[0]];

  for (let i = 1; i < combined.length; i++) {
    let last = merged[merged.length - 1];
    let current = combined[i];

    if (current[0] <= last[1]) {
      last[1] = Math.max(last[1], current[1]);
    } else {
      merged.push(current);
    }
  }

  return merged;
}

const userA = [[9, 11], [13, 15], [18, 20]];
const userB = [[10, 12], [14, 16], [17, 18]];

console.log(mergeBusySchedules(userA, userB));
