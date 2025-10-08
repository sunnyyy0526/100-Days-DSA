class Node {
  constructor(val) {
    this.val = val
    this.next = null
  }
}
class CircularList {
  constructor() {
    this.head = null
  }
  insert(value) {
    const newNode = new Node(value)
    if (!this.head) {
      newNode.next = newNode
      this.head = newNode
      return
    }
    let curr = this.head
    if (value <= this.head.val) {
      while (curr.next !== this.head) {
        curr = curr.next
      }
      curr.next = newNode
      newNode.next = this.head
      this.head = newNode
      return
    }
    while (curr.next !== this.head && curr.next.val < value) {
      curr = curr.next
    }
    newNode.next = curr.next
    curr.next = newNode
  }
  delete(value) {
    if (!this.head) return
    let curr = this.head
    let prev = null
    if (this.head.val === value) {
      if (this.head.next === this.head) {
        this.head = null
        return
      }
      while (curr.next !== this.head) {
        curr = curr.next
      }
      curr.next = this.head.next
      this.head = this.head.next
      return
    }
    prev = this.head
    curr = this.head.next
    while (curr !== this.head) {
      if (curr.val === value) {
        prev.next = curr.next
        return
      }
      prev = curr
      curr = curr.next
    }
  }
  traverse() {
    if (!this.head) {
      console.log("[]")
      return
    }
    let result = []
    let curr = this.head
    do {
      result.push(curr.val)
      curr = curr.next
    } while (curr !== this.head)
    console.log(`[${result.join(", ")}]`)
  }
}
const scheduler = new CircularList()
scheduler.insert(3)
scheduler.insert(1)
scheduler.insert(2)
scheduler.traverse() 
scheduler.insert(0)
scheduler.traverse() 
scheduler.delete(2)
scheduler.traverse() 
scheduler.delete(5)
scheduler.traverse() 

// [1, 2, 3]
// [0, 1, 2, 3]
// [0, 1, 3]
// [0, 1, 3]