class TaskNode {
  constructor(name) {
    this.name = name
    this.next = null
  }
}
class TaskScheduler {
  constructor() {
    this.head = null
    this.tail = null
  }
  addTaskEnd(name) {
    const node = new TaskNode(name)
    if (!this.head) {
      this.head = node
      this.tail = node
      node.next = this.head
    } else {
      this.tail.next = node
      node.next = this.head
      this.tail = node
    }
  }
  addTaskBeginning(name) {
    const node = new TaskNode(name)
    if (!this.head) {
      this.head = node
      this.tail = node
      node.next = this.head
    } else {
      node.next = this.head
      this.head = node
      this.tail.next = this.head
    }
  }
  displayTasks() {
    if (!this.head) return
    let result = []
    let curr = this.head
    do {
      result.push(curr.name)
      curr = curr.next
    } while (curr !== this.head)
    console.log(result.join(" -> "))
  }
  simulateRound() {
    if (!this.head) return
    let curr = this.head
    do {
      console.log(`Executing: ${curr.name}`)
      curr = curr.next
    } while (curr !== this.head)
  }
}
const scheduler = new TaskScheduler()
scheduler.addTaskEnd("Task1")
scheduler.addTaskEnd("Task2")
scheduler.addTaskBeginning("Task3")
scheduler.displayTasks()
scheduler.simulateRound()

// Task3 -> Task1 -> Task2
// Executing: Task3
// Executing: Task1
// Executing: Task2