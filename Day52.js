class Node {
  constructor(char) {
    this.char = char
    this.next = null
    this.prev = null
  }
}
class DoublyLinkedList {
  constructor() {
    this.head = null
    this.tail = null
  }
  insert(char) {
    const node = new Node(char)
    if (!this.head) {
      this.head = node
      this.tail = node
    } else {
      this.tail.next = node
      node.prev = this.tail
      this.tail = node
    }
  }
  showForward() {
    let curr = this.head
    let result = []
    while (curr) {
      result.push(curr.char)
      curr = curr.next
    }
    console.log("Forward Traversal:", result.join(" -> "))
  }
  showBackward() {
    let curr = this.tail
    let result = []
    while (curr) {
      result.push(curr.char)
      curr = curr.prev
    }
    console.log("Backward Traversal:", result.join(" -> "))
  }
}
const name = "ASIA"
const dll = new DoublyLinkedList()
for (let char of name) dll.insert(char)
dll.showForward()
dll.showBackward()

// Forward Traversal: A -> S -> I -> A
// Backward Traversal: A -> I -> S -> A