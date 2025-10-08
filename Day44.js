class SongNode {
  constructor(name) {
    this.name = name
    this.next = null
  }
}
class MusicPlaylist {
  constructor() {
    this.head = null
    this.tail = null
  }
  addSongEnd(name) {
    const node = new SongNode(name)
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
  addSongBeginning(name) {
    const node = new SongNode(name)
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
  showPlaylist() {
    if (!this.head) {
      console.log("Playlist is empty")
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
  playSongs(k) {
    if (!this.head) {
      console.log("Playlist is empty")
      return
    }
    let curr = this.head
    for (let i = 0; i < k; i++) {
      console.log(`Playing: ${curr.name}`)
      curr = curr.next
    }
  }
}
const playlist = new MusicPlaylist()
playlist.addSongEnd("Shape of You")
playlist.addSongEnd("Believer")
playlist.addSongBeginning("Senorita")
playlist.showPlaylist()
playlist.playSongs(5)

// Senorita -> Shape of You -> Believer
// Playing: Senorita
// Playing: Shape of You
// Playing: Believer
// Playing: Senorita
// Playing: Shape of You