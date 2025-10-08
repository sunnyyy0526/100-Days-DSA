// Node structure
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}
class LinkedList {
    constructor() {
        this.head = null;
    }
    insertAtEnd(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let temp = this.head;
        while (temp.next) {
            temp = temp.next;
        }
        temp.next = newNode;
    }
    insertAtBeginning(value) {
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
    }
    deleteByValue(value) {
        if (!this.head) return;
        if (this.head.data === value) {
            this.head = this.head.next;
            return;
        }
        let temp = this.head;
        while (temp.next && temp.next.data !== value) {
            temp = temp.next;
        }
        if (temp.next) {
            temp.next = temp.next.next;
        }
    }
    deleteAtPosition(pos) {
        if (!this.head || pos <= 0) return;

        // If deleting the first node
        if (pos === 1) {
            this.head = this.head.next;
            return;
        }
        let temp = this.head;
        for (let i = 1; temp && i < pos - 1; i++) {
            temp = temp.next;
        }
        if (temp && temp.next) {
            temp.next = temp.next.next;
        }
    }
    printList() {
        let temp = this.head;
        let result = "";
        while (temp) {
            result += temp.data + " -> ";
            temp = temp.next;
        }
        result += "NULL";
        console.log(result);
    }
}
const list = new LinkedList();

list.insertAtEnd(10);
list.insertAtEnd(20);
list.insertAtEnd(30);
list.insertAtBeginning(5);
list.printList();
list.deleteByValue(20);
list.printList();
list.deleteAtPosition(2);
list.printList();