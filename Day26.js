class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}
class LinkedList {
    constructor() {
        this.head = null;
        this.length = 0;
    }
    insertAtHead(data) {
        let newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
        this.length++;
        this.printList();
    }
    insertAtTail(data) {
        let newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
        } else {
            let temp = this.head;
            while (temp.next) {
                temp = temp.next;
            }
            temp.next = newNode;
        }
        this.length++;
        this.printList();
    }
    insertAtPosition(data, pos) {
        if (pos <= 1) {
            this.insertAtHead(data);
            return;
        }
        if (pos === this.length + 1) {
            this.insertAtTail(data);
            return;
        }
        if (pos > this.length + 1) {
            console.log(`⚠️ Position ${pos} is out of range. Cannot insert.`);
            this.printList();
            return;
        }
        let newNode = new Node(data);
        let temp = this.head;
        let count = 1;

        while (count < pos - 1) {
            temp = temp.next;
            count++;
        }
        newNode.next = temp.next;
        temp.next = newNode;
        this.length++;
        this.printList();
    }
    printList() {
        let temp = this.head;
        let result = "";
        while (temp) {
            result += temp.data + " -> ";
            temp = temp.next;
        }
        result += "null";
        console.log(result);
    }
}
let list = new LinkedList();
list.insertAtHead(10);        
list.insertAtTail(20);       
list.insertAtPosition(15, 2); 
list.insertAtPosition(5, 1);  
list.insertAtPosition(30, 10);