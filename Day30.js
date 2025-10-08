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
    insertAtEnd(data) {
        let newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let temp = this.head;
        while (temp.next) temp = temp.next;
        temp.next = newNode;
    }
    insertAtBeginning(data) {
        let newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
    }
    deleteFromBeginning() {
        if (!this.head) return;
        this.head = this.head.next;
    }
    deleteFromEnd() {
        if (!this.head) return;
        if (!this.head.next) {
            this.head = null;
            return;
        }
        let temp = this.head;
        while (temp.next.next) temp = temp.next;
        temp.next = null;
    }
    printList() {
        let temp = this.head;
        let result = "";
        while (temp) {
            result += temp.data + " -> ";
            temp = temp.next;
        }
        result = result ? result + "null" : "Empty List";
        console.log(result);
    }
}
let list = new LinkedList();
list.insertAtEnd(10);
list.insertAtEnd(20);
list.insertAtBeginning(5);
list.deleteFromEnd();
list.deleteFromBeginning();
list.printList();