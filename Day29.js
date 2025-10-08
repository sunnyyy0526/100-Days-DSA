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
    insertAtPosition(data, pos) {
        if (pos < 1 || pos > this.length + 1) {
            console.log("Invalid Position");
            return;
        }

        let newNode = new Node(data);
        if (pos === 1) {
            newNode.next = this.head;
            this.head = newNode;
        } else {
            let temp = this.head;
            let count = 1;
            while (count < pos - 1) {
                temp = temp.next;
                count++;
            }
            newNode.next = temp.next;
            temp.next = newNode;
        }
        this.length++;
    }
    deleteAtPosition(pos) {
        if (pos < 1 || pos > this.length) {
            console.log("Invalid Position");
            return;
        }
        if (pos === 1) {
            this.head = this.head.next; 
              } else {
            let temp = this.head;
            let count = 1;
            while (count < pos - 1) {
                temp = temp.next;
                count++;
            }
            temp.next = temp.next.next; 
        }
        this.length--;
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
list.insertAtPosition(10, 1);
list.insertAtPosition(20, 2);
list.insertAtPosition(30, 2);
list.deleteAtPosition(1);    
list.printList();            
