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
  findMiddle() {
    if (!this.head) {
      console.log("List is empty")
      return
    }
    let slow = this.head
    let fast = this.head
    while (fast && fast.next) {
      slow = slow.next
      fast = fast.next.next
    }
    console.log("Middle Node:", slow.value)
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
const list1 = new LinkedList()
list1.add(1)
list1.add(2)
list1.add(3)
list1.add(4)
list1.add(5)
list1.showList()
list1.findMiddle()
const list2 = new LinkedList()
list2.add(10)
list2.add(20)
list2.add(30)
list2.add(40)
list2.add(50)
list2.add(60)
list2.showList()
list2.findMiddle()

// 1 -> 2 -> 3 -> 4 -> 5
// Middle Node: 3
// 10 -> 20 -> 30 -> 40 -> 50 -> 60
// Middle Node: 40