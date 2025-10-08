class Node {
  constructor(val) {
    this.val = val
    this.next = null
  }
}
function insert(head, insertVal) {
  const newNode = new Node(insertVal)
  if (!head) {
    newNode.next = newNode
    return newNode
  }
  let curr = head
  while (true) {
    if (curr.val <= insertVal && insertVal <= curr.next.val) {
      break
    }
    if (curr.val > curr.next.val) {
      if (insertVal >= curr.val || insertVal <= curr.next.val) {
        break
      }
    }
    curr = curr.next
    if (curr === head) break
  }
  newNode.next = curr.next
  curr.next = newNode
  return head
}
function traverse(head) {
  if (!head) return
  let result = []
  let curr = head
  do {
    result.push(curr.val)
    curr = curr.next
  } while (curr !== head)
  console.log(result.join(" → "))
}
let n1 = new Node(1)
let n2 = new Node(3)
let n3 = new Node(4)
n1.next = n2
n2.next = n3
n3.next = n1
let head = n1
head = insert(head, 2)
traverse(head)

// 1 → 2 → 3 → 4
