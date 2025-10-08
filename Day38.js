class ActionNode {
  constructor(action) {
    this.action = action;
    this.prev = null;
    this.next = null;
  }
}
class TextEditor {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null;
  }
  insertAction(action) {
    if (this.current && this.current !== this.tail) {
      let node = this.current.next;
      while (node) {
        let next = node.next;
        node.prev = node.next = null;
        node = next;
      }
      this.current.next = null;
      this.tail = this.current;
    }
    const node = new ActionNode(action);
    if (!this.head) {
      this.head = this.tail = this.current = node;
    } else {
      this.tail.next = node;
      node.prev = this.tail;
      this.tail = node;
      this.current = node;
    }
  }
  undo() {
    if (this.current && this.current.prev) {
      this.current = this.current.prev;
      console.log(this.current.action);
    }
  }
  redo() {
    if (this.current && this.current.next) {
      this.current = this.current.next;
      console.log(this.current.action);
    }
  }
  deleteLastAction() {
    if (!this.tail) return;
    if (this.head === this.tail) {
      this.head = this.tail = this.current = null;
      return;
    }
    if (this.current === this.tail) {
      this.current = this.tail.prev;
    }
    this.tail = this.tail.prev;
    this.tail.next = null;
  }
  showHistoryForward() {
    let res = [];
    let curr = this.head;
    while (curr) {
      res.push(curr.action);
      curr = curr.next;
    }
    console.log(res.join(" → "));
  }
  showHistoryBackward() {
    let res = [];
    let curr = this.tail;
    while (curr) {
      res.push(curr.action);
      curr = curr.prev;
    }
    console.log(res.join(" → "));
  }
}
const editor = new TextEditor();
editor.insertAction("Type A");
editor.insertAction("Type B");
editor.insertAction("Type C");
editor.undo();
editor.redo();
editor.deleteLastAction();
editor.showHistoryForward();
editor.showHistoryBackward();


// Type B
// Type C
// Type A → Type B
// Type B → Type A
