function minWindowDeliveries(deliveries, required) {
    let need = new Set(required);
    let count = new Map();      
    let have = 0, left = 0, minLen = Infinity;
    for (let right = 0; right < deliveries.length; right++) {
        let ing = deliveries[right];
        count.set(ing, (count.get(ing) || 0) + 1);
        if (need.has(ing) && count.get(ing) === 1) {
            have++;
        }
        while (have === need.size) {
            minLen = Math.min(minLen, right - left + 1);

            let leftIng = deliveries[left];
            count.set(leftIng, count.get(leftIng) - 1);

            if (need.has(leftIng) && count.get(leftIng) === 0) {
                have--;
            }
            left++;
        }
    }
    return minLen === Infinity ? -1 : minLen;
}
console.log(
  minWindowDeliveries(
    ["tomato", "onion", "bread", "lettuce", "tomato", "cheese", "onion"],
    ["tomato", "cheese", "onion"]
  )
); 
// Output: 3