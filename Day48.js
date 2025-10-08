class Participant {
  constructor(name) {
    this.name = name
    this.next = null
  }
}
class RoundTable {
  constructor() {
    this.head = null
    this.tail = null
    this.current = null 
  }
  addParticipant(name) {
    const node = new Participant(name)
    if (!this.head) {
      this.head = node
      this.tail = node
      node.next = this.head
      this.current = this.head
    } else {
      this.tail.next = node
      node.next = this.head
      this.tail = node
    }
  }
  removeParticipant(name) {
    if (!this.head) return
    let curr = this.head
    let prev = this.tail
      if (this.head.name === name) {
      if (this.head === this.tail) {
        this.head = null
        this.tail = null
        this.current = null
        return
      }
      prev.next = this.head.next
      this.head = this.head.next
      if (this.current.name === name) this.current = this.head
      return
    }
    do {
      if (curr.name === name) {
        prev.next = curr.next
        if (curr === this.tail) this.tail = prev
        if (this.current.name === name) this.current = curr.next
        return
      }
      prev = curr
      curr = curr.next
    } while (curr !== this.head)
  }
  showParticipants() {
    if (!this.head) {
      console.log("No participants")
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
  skipAndSelect(k) {
    if (!this.current) {
      console.log("No participants")
      return
    }
    for (let i = 0; i < k; i++) {
      this.current = this.current.next
    }
    console.log(`Selected: ${this.current.name}`)
  }
}
const meeting = new RoundTable()
meeting.addParticipant("Alice")
meeting.addParticipant("Bob")
meeting.addParticipant("Charlie")
meeting.addParticipant("Diana")
meeting.showParticipants()   
meeting.skipAndSelect(3)    
meeting.removeParticipant("Charlie")
meeting.showParticipants()  
meeting.skipAndSelect(4)    

// Alice -> Bob -> Charlie -> Diana
// Selected: Diana
// Alice -> Bob -> Diana
// Selected: Alice