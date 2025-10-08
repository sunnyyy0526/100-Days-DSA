class Node {
  constructor(player) {
    this.player = player
    this.next = null
  }
}
class CircularQueue {
  constructor() {
    this.head = null
    this.tail = null
    this.size = 0
  }
  insertEnd(player) {
    const node = new Node(player)
    if (!this.head) {
      this.head = node
      this.tail = node
      node.next = this.head
    } else {
      this.tail.next = node
      node.next = this.head
      this.tail = node
    }
    this.size++
  }
  insertBeginning(player) {
    const node = new Node(player)
    if (!this.head) {
      this.head = node
      this.tail = node
      node.next = this.head
    } else {
      node.next = this.head
      this.head = node
      this.tail.next = this.head
    }
    this.size++
  }
  traverseForward() {
    if (!this.head) return
    let result = []
    let current = this.head
    do {
      result.push(current.player)
      current = current.next
    } while (current !== this.head)
    console.log(result.join(" → "))
  }
  traverseRounds(k) {
    if (!this.head) return
    let result = []
    let current = this.head
    for (let i = 0; i < k * this.size; i++) {
      result.push(current.player)
      current = current.next
    }
    console.log(result.join(" → "))
  }
}
const game = new CircularQueue()
game.insertEnd("Alice")
game.insertEnd("Bob")
game.insertEnd("Charlie")
game.insertBeginning("Zara")
game.traverseForward()
game.traverseRounds(2)

// Zara → Alice → Bob → Charlie
// Zara → Alice → Bob → Charlie → Zara → Alice → Bob → Charl