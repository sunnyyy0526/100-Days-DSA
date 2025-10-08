class Node {
    constructor(task) {
        this.task = task
        this.next = null
    }
}
class TaskManager {
    constructor() {
        this.head = null
    }
    addTaskAtEnd(task) {
        const newNode = new Node(task)
        if (!this.head) {
            this.head = newNode
            return
        }
        let temp = this.head
        while (temp.next) temp = temp.next
        temp.next = newNode
    }
    addTaskAtBeginning(task) {
        const newNode = new Node(task)
        newNode.next = this.head
        this.head = newNode
    }
    deleteTaskByName(task) {
        if (!this.head) return
        if (this.head.task === task) {
            this.head = this.head.next
            return
        }
        let temp = this.head
        while (temp.next && temp.next.task !== task) {
            temp = temp.next
        }
        if (temp.next) temp.next = temp.next.next
    }
    deleteTaskByPosition(pos) {
        if (!this.head || pos < 1) return
        if (pos === 1) {
            this.head = this.head.next
            return
        }
        let temp = this.head
        let count = 1
        while (temp.next && count < pos - 1) {
            temp = temp.next
            count++
        }
        if (temp.next) temp.next = temp.next.next
    }
    showTasks() {
        let temp = this.head
        let result = []
        while (temp) {
            result.push(temp.task)
            temp = temp.next
        }
        console.log(result.join(" → "))
    }
}
const tm = new TaskManager()
tm.addTaskAtEnd("Finish Homework")
tm.addTaskAtEnd("Buy Groceries")
tm.addTaskAtBeginning("Morning Workout")
tm.showTasks()
tm.deleteTaskByName("Buy Groceries")
tm.showTasks()
tm.deleteTaskByPosition(2)
tm.showTasks()