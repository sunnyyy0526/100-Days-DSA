class TabNode {
  constructor(tabName) {
    this.tabName = tabName;
    this.prev = null;
    this.next = null;
  }
}
class BrowserTabs {
  constructor() {
    this.head = null;
    this.tail = null;
    this.currentTab = null;
  }
  openTabEnd(tabName) {
    const newTab = new TabNode(tabName);
    if (!this.head) {
      this.head = this.tail = newTab;
      this.currentTab = newTab;
    } else {
      this.tail.next = newTab;
      newTab.prev = this.tail;
      this.tail = newTab;
    }
  }
  openTabAt(position, tabName) {
    const newTab = new TabNode(tabName);
    if (position === 0) { 
      if (!this.head) {
        this.head = this.tail = newTab;
        this.currentTab = newTab;
      } else {
        newTab.next = this.head;
        this.head.prev = newTab;
        this.head = newTab;
      }
      return;
    }
    let curr = this.head;
    let index = 0;
    while (curr && index < position) {
      curr = curr.next;
      index++;
    }
    if (!curr) { 
      this.openTabEnd(tabName);
    } else {
      newTab.prev = curr.prev;
      newTab.next = curr;
      if (curr.prev) curr.prev.next = newTab;
      curr.prev = newTab;
    }
  }
  closeTabAt(position) {
    if (!this.head) return;
    if (position === 0) {
      if (this.head === this.tail) {
        this.head = this.tail = this.currentTab = null;
      } else {
        if (this.currentTab === this.head) this.currentTab = this.head.next;
        this.head = this.head.next;
        this.head.prev = null;
      }
      return;
    }
    let curr = this.head;
    let index = 0;
    while (curr && index < position) {
      curr = curr.next;
      index++;
    }
    if (!curr) return; 
    if (curr === this.tail) {
      if (this.currentTab === this.tail) this.currentTab = this.tail.prev;
      this.tail = this.tail.prev;
      this.tail.next = null;
    } else {
      if (this.currentTab === curr) this.currentTab = curr.next;
      curr.prev.next = curr.next;
      curr.next.prev = curr.prev;
    }
  }
  moveNext() {
    if (this.currentTab && this.currentTab.next) {
      this.currentTab = this.currentTab.next;
      console.log(this.currentTab.tabName);
    }
  }
  movePrev() {
    if (this.currentTab && this.currentTab.prev) {
      this.currentTab = this.currentTab.prev;
      console.log(this.currentTab.tabName);
    }
  }
  showForward() {
    let curr = this.head;
    let result = [];
    while (curr) {
      result.push(curr.tabName);
      curr = curr.next;
    }
    console.log(result.join(" → "));
  }
  showBackward() {
    let curr = this.tail;
    let result = [];
    while (curr) {
      result.push(curr.tabName);
      curr = curr.prev;
    }
    console.log(result.join(" → "));
  }
}
const browser = new BrowserTabs();
browser.openTabEnd("Google");
browser.openTabEnd("YouTube");
browser.openTabEnd("GitHub");
browser.openTabAt(1, "LinkedIn");
browser.showForward();
browser.closeTabAt(2);
browser.showForward();
browser.moveNext();
browser.movePrev();
browser.showBackward();

// Google → LinkedIn → YouTube → GitHub
// Google → LinkedIn → GitHub
// LinkedIn
// Google
// GitHub → LinkedIn → Google
