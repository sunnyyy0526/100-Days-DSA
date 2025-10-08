class Node {
  constructor(tweet) {
    this.tweet = tweet;
    this.prev = null;
    this.next = null;
  }
}
class TwitterFeed {
  constructor() {
    this.head = null;
    this.tail = null;
  }
  postTweet(tweet) {
    const newNode = new Node(tweet);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
  }
  deleteOldest() {
    if (!this.tail) return;
    if (this.head === this.tail) {
      this.head = this.tail = null;
    } else {
      this.tail = this.tail.prev;
      this.tail.next = null;
    }
  }
  deleteAtIndex(index) {
    if (index < 0 || !this.head) return;
    let current = this.head, i = 0;
    while (current && i < index) {
      current = current.next;
      i++;
    }
    if (!current) return;
    if (current === this.head && current === this.tail) {
      this.head = this.tail = null;
    } else if (current === this.head) {
      this.head = this.head.next;
      this.head.prev = null;
    } else if (current === this.tail) {
      this.tail = this.tail.prev;
      this.tail.next = null;
    } else {
      current.prev.next = current.next;
      current.next.prev = current.prev;
    }
  }
  showFeedForward() {
    let result = [], current = this.head;
    while (current) {
      result.push(current.tweet);
      current = current.next;
    }
    console.log(result.join(" → "));
  }
  showFeedBackward() {
    let result = [], current = this.tail;
    while (current) {
      result.push(current.tweet);
      current = current.prev;
    }
    console.log(result.join(" → "));
  }
}
const feed = new TwitterFeed();
feed.postTweet("Hello");
feed.postTweet("DSA Day 40");
feed.postTweet("Linked Lists are fun!");
feed.showFeedForward();
feed.deleteAtIndex(1);
feed.showFeedForward();
feed.deleteOldest();
feed.showFeedForward();
feed.showFeedBackward();

// Linked Lists are fun! → DSA Day 40 → Hello
// Linked Lists are fun! → Hello
// Linked Lists are fun!
// Linked Lists are fun!