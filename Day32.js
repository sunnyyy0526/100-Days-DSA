class Node {
  constructor(url) {
    this.url = url;
    this.next = null;
  }
}
class BrowserHistory {
  constructor() {
    this.head = null;
    this.current = null;
  }
  visit(url) {
    const newNode = new Node(url);
    if (this.head === null) {
      this.head = newNode;
      this.current = newNode;
    } else {
      let temp = this.head;
      while (temp.next !== null) {
        temp = temp.next;
      }
      temp.next = newNode;
      this.current = newNode;
    }
    console.log(this.current.url);
  }
  back() {
    if (this.current === this.head) {
      console.log(this.current.url);
      return;
    }
    let temp = this.head;
    while (temp.next !== this.current) {
      temp = temp.next;
    }
    this.current = temp;
    console.log(this.current.url);
  }
  forward() {
    if (this.current && this.current.next) {
      this.current = this.current.next;
    }
    console.log(this.current.url);
  }
  showCurrentPage() {
    if (this.current) {
      console.log(this.current.url);
    } else {
      console.log("No pages visited yet");
    }
  }
}
const browser = new BrowserHistory();
browser.visit("google.com");
browser.visit("github.com");
browser.visit("linkedin.com");
browser.back();
browser.forward();
browser.visit("stackoverflow.com");
browser.showCurrentPage();