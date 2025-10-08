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
    exists(data) {
        let temp = this.head;
        while (temp) {
            if (temp.data === data) return true;
            temp = temp.next;
        }
        return false;
    }
    insertAtPosition(data, pos) {
        // Rule 1: Duplicate Check
        if (this.exists(data)) {
            console.log("Duplicate Entry Not Allowed");
            this.printList();
            return;
        }
        if (pos < 1 || pos > this.length + 1) {
            console.log("Invalid Position");
            this.printList();
            return;
        }
        let newNode = new Node(data);
        if (pos === 1) {
            newNode.next = this.head;
            this.head = newNode;
            this.length++;
            this.printList();
            return;
        }
        if (pos === this.length + 1) {
            let temp = this.head;
            if (!temp) {
                this.head = newNode;
            } else {
                while (temp.next) {
                    temp = temp.next;
                }
                temp.next = newNode;
            }
            this.length++;
            this.printList();
            return;
        }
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
list.insertAtPosition(1, 1);  
list.insertAtPosition(2, 2);  
list.insertAtPosition(4, 3);  
list.insertAtPosition(5, 4);  
list.insertAtPosition(3, 3);  
list.insertAtPosition(2, 2);  
list.insertAtPosition(10, 8); 