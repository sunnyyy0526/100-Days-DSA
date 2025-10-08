function coloredFlags(color){
    let counts = {orange: 0, white: 0, green: 0};
    let left = 0;
    let minLength = Infinity;
    for(let right = 0; right < color.length; right++) {
        if(counts.hasOwnProperty(color[right])) {
            counts[color[right]]++;
        }
        while(counts.orange > 0 && counts.white > 0 && counts.green > 0) {
            minLength = Math.min(minLength, right - left + 1);

            if(counts.hasOwnProperty(color[left])) {
                counts[color[left]]--;
            }
            left++;
        }
    }
    return minLength === Infinity ? -1 : minLength;
}
console.log(coloredFlags(["blue", "orange", "white", "blue", "green", "orange"]));
// Expected output: 3
