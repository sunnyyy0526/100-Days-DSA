class TabNode {
  constructor(tab) {
    this.tab = tab;
    this.prev = null;
    this.next = null;
  }
}
class BrowserTabs {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  openTabEnd(tab) {
    const newNode = new TabNode(tab);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
  }
  openTabBeginning(tab) {
    const newNode = new TabNode(tab);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
  }
  closeTab(tab) {
    if (!this.head) return false;
    if (this.head.tab === tab) {
      this.head = this.head.next;
      if (this.head) this.head.prev = null;
      else this.tail = null;
      return true;
    }
    let temp = this.head;
    while (temp && temp.tab !== tab) temp = temp.next;
    if (!temp) return false;
    if (temp.next) temp.next.prev = temp.prev;
    else this.tail = temp.prev;
    if (temp.prev) temp.prev.next = temp.next;
    return true;
  }
  viewForward() {
    let result = "Forward: ";
    let temp = this.head;
    while (temp) {
      result += temp.tab;
      if (temp.next) result += " → ";
      temp = temp.next;
    }
    console.log(result);
  }
  viewBackward() {
    let result = "Backward: ";
    let temp = this.tail;
    while (temp) {
      result += temp.tab;
      if (temp.prev) result += " → ";
      temp = temp.prev;
    }
    console.log(result);
  }
}
const browser = new BrowserTabs();
browser.openTabEnd("Google");
browser.openTabEnd("YouTube");
browser.openTabBeginning("Facebook");
browser.viewForward();
browser.viewBackward();
browser.closeTab("YouTube");
browser.viewForward();
