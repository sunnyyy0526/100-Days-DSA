class Node {
  constructor(value) {
    this.value = value
    this.next = null
  }
}
class LinkedList {
  constructor() {
    this.head = null
  }
  add(value) {
    const node = new Node(value)
    if (!this.head) {
      this.head = node
      return
    }
    let curr = this.head
    while (curr.next) curr = curr.next
    curr.next = node
  }
  reverseLinkedList() {
    let prev = null
    let curr = this.head
    while (curr) {
      let nextNode = curr.next
      curr.next = prev
      prev = curr
      curr = nextNode
    }
    this.head = prev
  }
  showList() {
    let result = []
    let curr = this.head
    while (curr) {
      result.push(curr.value)
      curr = curr.next
    }
    console.log(result.join(" -> "))
  }
}
const list = new LinkedList()
list.add(1)
list.add(2)
list.add(3)
list.add(4)
list.add(5)

console.log("Original Linked List:")
list.showList()
list.reverseLinkedList()
console.log("Reversed Linked List:")
list.showList()

// Original Linked List:
// 1 -> 2 -> 3 -> 4 -> 5
// Reversed Linked List:
// 5 -> 4 -> 3 -> 2 -> 1