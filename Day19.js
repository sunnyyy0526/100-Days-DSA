let pages = ["home", "about", "products", "home", "cart", "checkout"];
let k = 3;
let set = new Set();
let start = 0;
for (let end = 0; end < pages.length; end++) {
    while (set.has(pages[end])) {
        set.delete(pages[start]);
        start++;
    }
    set.add(pages[end]);
    if (end - start + 1 === k) {
        console.log(true);
        return;
    }
}
console.log(false);
