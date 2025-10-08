class NetworkNode {
  constructor(name) {
    this.name = name
    this.next = null
  }
}
class TokenRingNetwork {
  constructor() {
    this.head = null
    this.tail = null
  }
  addNode(name) {
    const node = new NetworkNode(name)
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
  showNetwork() {
    if (!this.head) {
      console.log("Network is empty")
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
  passToken(k) {
    if (!this.head) {
      console.log("No nodes in the network")
      return
    }
    let curr = this.head
    for (let i = 0; i < k; i++) {
      console.log(`Token at: ${curr.name}`)
      curr = curr.next
    }
  }
}
const network = new TokenRingNetwork()
network.addNode("ComputerA")
network.addNode("ComputerB")
network.addNode("ComputerC")
network.showNetwork()
network.passToken(6)

// ComputerA -> ComputerB -> ComputerC
// Token at: ComputerA
// Token at: ComputerB
// Token at: ComputerC
// Token at: ComputerA
// Token at: ComputerB
// Token at: ComputerC