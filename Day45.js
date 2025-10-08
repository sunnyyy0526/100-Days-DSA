class PrinterNode {
  constructor(name) {
    this.name = name
    this.next = null
  }
}
class PrinterQueue {
  constructor() {
    this.head = null
    this.tail = null
  }
  addPrinter(name) {
    const node = new PrinterNode(name)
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
  showPrinters() {
    if (!this.head) {
      console.log("No printers available")
      return
    }
    let result = []
    let curr = this.head
    do {
      result.push(curr.name)
      curr = curr.next
    } while (curr !== this.head)
    console.log(result.join(" -> "))
  }
  assignJobs(k) {
    if (!this.head) {
      console.log("No printers available for job assignment")
      return
    }
    let curr = this.head
    for (let i = 0; i < k; i++) {
      console.log(`Job assigned to: ${curr.name}`)
      curr = curr.next
    }
  }
}
const queue = new PrinterQueue()
queue.addPrinter("Printer1")
queue.addPrinter("Printer2")
queue.addPrinter("Printer3")
queue.showPrinters()
queue.assignJobs(7)

// Printer1 -> Printer2 -> Printer3
// Job assigned to: Printer1
// Job assigned to: Printer2
// Job assigned to: Printer3
// Job assigned to: Printer1
// Job assigned to: Printer2
// Job assigned to: Printer3
// Job assigned to: Printer1