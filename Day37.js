class SongNode {
  constructor(song) {
    this.song = song;
    this.prev = null;
    this.next = null;
  }
}
class Playlist {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  addAtHead(song) {
    const node = new SongNode(song);
    if (!this.head) {
      this.head = this.tail = node;
      return;
    }
    node.next = this.head;
    this.head.prev = node;
    this.head = node;
  }
  addAtTail(song) {
    const node = new SongNode(song);
    if (!this.tail) {
      this.head = this.tail = node;
      return;
    }
    this.tail.next = node;
    node.prev = this.tail;
    this.tail = node;
  }
  addAtIndex(index, song) {
    if (index === 0) return this.addAtHead(song);
    let curr = this.head;
    let i = 0;
    while (curr && i < index - 1) {
      curr = curr.next;
      i++;
    }
    if (!curr) return;
    if (!curr.next) return this.addAtTail(song);
    const node = new SongNode(song);
    node.next = curr.next;
    node.prev = curr;
    curr.next.prev = node;
    curr.next = node;
  }
  deleteAtHead() {
    if (!this.head) return;
    if (this.head === this.tail) {
      this.head = this.tail = null;
      return;
    }
    this.head = this.head.next;
    this.head.prev = null;
  }
  deleteAtTail() {
    if (!this.tail) return;
    if (this.head === this.tail) {
      this.head = this.tail = null;
      return;
    }
    this.tail = this.tail.prev;
    this.tail.next = null;
  }
  deleteAtIndex(index) {
    if (index === 0) return this.deleteAtHead();
    let curr = this.head;
    let i = 0;
    while (curr && i < index) {
      curr = curr.next;
      i++;
    }
    if (!curr) return;
    if (curr === this.tail) return this.deleteAtTail();
    curr.prev.next = curr.next;
    curr.next.prev = curr.prev;
  }
  showForward() {
    let res = [];
    let curr = this.head;
    while (curr) {
      res.push(curr.song);
      curr = curr.next;
    }
    console.log(res.join(" → "));
  }
  showBackward() {
    let res = [];
    let curr = this.tail;
    while (curr) {
      res.push(curr.song);
      curr = curr.prev;
    }
    console.log(res.join(" → "));
  }
}
const playlist = new Playlist();
playlist.addAtHead("SongA");
playlist.addAtTail("SongB");
playlist.addAtTail("SongC");
playlist.addAtIndex(1, "SongX");
playlist.showForward();
playlist.deleteAtIndex(2);
playlist.showForward();
playlist.showBackward();
playlist.deleteAtHead();
playlist.deleteAtTail();
playlist.showForward();

// SongA → SongX → SongB → SongC
// SongA → SongX → SongC
// SongC → SongX → SongA
// SongX
