class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}
class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }
    insertAtHead(data) {
        let newNode = new Node(data);
        if (!this.head) {
            this.head = this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head = newNode;
        }
        this.size++;
    }
    insertAtTail(data) {
        let newNode = new Node(data);
        if (!this.head) {
            this.head = this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.size++;
    }
    insertAtPosition(data, position) {
        if (position < 0 || position > this.size) {
            console.log("Invalid position");
            return;
        }
        if (position === 0) return this.insertAtHead(data);
        if (position === this.size) return this.insertAtTail(data);
        let newNode = new Node(data);
        let current = this.head;
        for (let i = 0; i < position - 1; i++) {
            current = current.next;
        }
        newNode.next = current.next;
        current.next = newNode;
        this.size++;
    }
    printList() {
        let current = this.head;
        let result = "";
        while (current) {
            result += current.data + "->";
            current = current.next;
        }
        console.log(result + "null");
    }
}
let list = new LinkedList();
list.insertAtHead(10);
list.insertAtTail(20);
list.insertAtPosition(15, 1);
list.printList(); 
 // Output: 10->15->20->null
