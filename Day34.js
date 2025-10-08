class SongNode {
  constructor(song) {
    this.song = song;
    this.next = null;
  }
}
class Playlist {
  constructor() {
    this.head = null;
  }
  addSongAtEnd(song) {
    const newNode = new SongNode(song);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let temp = this.head;
    while (temp.next) temp = temp.next;
    temp.next = newNode;
  }
  addSongAtBeginning(song) {
    const newNode = new SongNode(song);
    newNode.next = this.head;
    this.head = newNode;
  }
  deleteSongByName(song) {
    if (!this.head) return false;
    if (this.head.song === song) {
      this.head = this.head.next;
      return true;
    }
    let temp = this.head;
    while (temp.next && temp.next.song !== song) {
      temp = temp.next;
    }
    if (temp.next) {
      temp.next = temp.next.next;
      return true;
    }
    return false;
  }
  deleteSongByPosition(pos) {
    if (!this.head || pos < 1) return false;
    if (pos === 1) {
      this.head = this.head.next;
      return true;
    }
    let temp = this.head;
    let count = 1;
    while (temp.next && count < pos - 1) {
      temp = temp.next;
      count++;
    }
    if (!temp.next) return false;
    temp.next = temp.next.next;
    return true;
  }
  showPlaylist() {
    if (!this.head) {
      console.log("Playlist is empty");
      return;
    }
    const songs = [];
    let temp = this.head;
    while (temp) {
      songs.push(temp.song);
      temp = temp.next;
    }
    console.log(songs.join(" → "));
  }
}
const pl = new Playlist();
pl.addSongAtEnd("Shape of You");
pl.addSongAtEnd("Believer");
pl.addSongAtBeginning("Perfect");
pl.showPlaylist();
pl.deleteSongByName("Believer");
pl.showPlaylist();
pl.deleteSongByPosition(2);
pl.showPlaylist();
