class SongNode {
  constructor(song) {
    this.song = song
    this.next = null
    this.prev = null
  }
}
class Playlist {
  constructor() {
    this.head = null
    this.tail = null
  }
  addAtHead(song) {
    const newNode = new SongNode(song)
    if (!this.head) {
      this.head = this.tail = newNode
      return
    }
    newNode.next = this.head
    this.head.prev = newNode
    this.head = newNode
  }
  addAtTail(song) {
    const newNode = new SongNode(song)
    if (!this.tail) {
      this.head = this.tail = newNode
      return
    }
    this.tail.next = newNode
    newNode.prev = this.tail
    this.tail = newNode
  }
  addAtIndex(index, song) {
    if (index === 0) {
      this.addAtHead(song)
      return
    }
    let temp = this.head
    let count = 0
    while (temp && count < index) {
      temp = temp.next
      count++
    }
    if (!temp) {
      this.addAtTail(song)
      return
    }
    const newNode = new SongNode(song)
    newNode.prev = temp.prev
    newNode.next = temp
    temp.prev.next = newNode
    temp.prev = newNode
  }
  showForward() {
    let temp = this.head
    let result = []
    while (temp) {
      result.push(temp.song)
      temp = temp.next
    }
    console.log(result.join(" → "))
  }
  showBackward() {
    let temp = this.tail
    let result = []
    while (temp) {
      result.push(temp.song)
      temp = temp.prev
    }
    console.log(result.join(" → "))
  }
}
const playlist = new Playlist()
playlist.addAtHead("SongA")
playlist.addAtTail("SongB")
playlist.addAtTail("SongC")
playlist.addAtIndex(1, "SongX")
playlist.showForward()
playlist.showBackward()
