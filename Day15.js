function hasUniqueWindow(pages, k) {
  for (let start = 0; start <= pages.length - k; start++) {
    let seenPages = [];
    for (let i = start; i < start + k; i++) {
      if (seenPages.includes(pages[i])) {
        break;
      }
      seenPages.push(pages[i]);
    }
    if (seenPages.length === k) {
      return true;
    }
  }
  return false;
}
let pages = ["home", "about", "products", "home", "cart", "checkout"];
let k = 3;
console.log(hasUniqueWindow(pages, k));
