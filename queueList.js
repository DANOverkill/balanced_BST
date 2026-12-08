class ListNode {
  constructor(node) {
    this.node = node;
    this.next = null;
  }
  getValue() {
    return this.node.data;
  }
}

class QueueList {
  constructor(obj) {
    if (obj === undefined || obj === null) return (this.root = null);
    else this.root = new ListNode(obj);
  }

  inQueue(obj) {
    if (this.tail() == null) {
      this.root = new ListNode(obj);
      return;
    } else {
      this.tail().next = new ListNode(obj);
      return;
    }
  }

  deQueue() {
    if (this.root === null) return;
    else {
      let nextInLine = this.root.next;
      if (nextInLine === null) return (this.root = null);
      else return (this.root = nextInLine);
    }
  }

  tail(root = this.root) {
    if (root === null) return;
    if (root.next === null) return root;
    else {
      if (this.root.next) return this.tail(root.next);
    }
  }

  getNode(value, root = this.root) {
    if (root === null) return;
    else {
      if (root.getValue() === value) return root;
      else {
        return this.getNode(value, root.next);
      }
    }
  }
  getRootValue() {
    if (this.root === null) return null;
    else return this.root.node.data;
  }

  print(root = this.root, print = "") {
    if (root === null) return "";
    else {
      if (root.next === null) print = print + `(${root.getValue()}) --> null`;
      else {
        print = print + `(${root.getValue()}) --> `;
        return this.print(root.next, print);
      }
      return print;
    }
  }
}

export { ListNode, QueueList };
