function countAnagrams(txt, pat) {
  let count = 0;
  let k = pat.length;
  let sortedPat = pat.split('').sort().join('');
  for (let i = 0; i <= txt.length - k; i++) {
    let window = txt.slice(i, i + k);
    if (window.split('').sort().join('') === sortedPat) {
      count++;
    }
  }
  return count;
}
let txt = "forxxorfxdofr";
let pat = "for";
console.log(countAnagrams(txt, pat));
