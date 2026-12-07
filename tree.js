import Node from "./node.js";
import arrayFix from "./arrayFix.js";

class Tree {
  constructor(arr) {
    if (arr.length === 0) this.root = null;
    else {
      let array = arrayFix(arr);
      this.root = this.#buildTree(array, 0, array.length - 1);
    }
  }

  #buildTree(arr, start, end) {
    if (start > end) return null;
    let mid = Math.floor((end + start) / 2);
    let root = new Node(arr[mid]);

    //divide the array
    root.left = this.#buildTree(arr, start, mid - 1);
    root.right = this.#buildTree(arr, mid + 1, end);

    return root;
  }

  rebalance() {
    let currentTreeArr = arrayFix(this.printArray());
    let newArr = currentTreeArr.filter((item) => item != null);
    if (newArr.length === 0) this.root = null;
    else {
      this.root = this.#buildTree(newArr, 0, newArr.length - 1);
    }
  }

  includes(value, node = this.root) {
    if (node === null) return false;
    if (node.data === value) return true;
    else if (
      this.includes(value, node.left) === true ||
      this.includes(value, node.right) === true
    ) {
      return true;
    } else {
      return false;
    }
  }

  insert(value, node = this.root) {
    if (this.includes(value)) return;
    else if (node === null) return (this.root = new Node(value));
    else {
      if (node.left === null && node.data > value)
        return (node.left = new Node(value));
      if (node.right === null && node.data < value)
        return (node.right = new Node(value));
      else if (node.data > value) this.insert(value, node.left);
      else if (node.data < value) this.insert(value, node.right);
    }
  }

  printArray(node = this.root, result = []) {
    if (node === null) {
      result.push(null);
      return;
    } else {
      result.push(node.data);
      this.printArray(node.left, result);
      this.printArray(node.right, result);
    }
    return result;
  }

  deleteItem(value) {
    if (!this.includes(value)) return;
    else {
      if (this.isLeaf(value)) {
        return this.deleteLeaf(value);
      } else {
        let node = this.findNode(value);
        if ((node.left && !node.right) || (!node.left && node.right)) {
          return this.deleteNodeWithSingleChild(value, node);
        } else if (node.left && node.right) {
          let node = this.findNode(value);
          let parent = this.findParent(value);
          if (parent === null) {
            let successor = node.righ.left;
            console.log(successor);
            this.findNode(value).data = successor.data;
            this.deleteItem(findNode(node.right.data).left);
          } else {
            // if (node.data > parent.data) {
            //   let successor = this.findSuccessor(value);
            //   this.findNode(value).data = successor.data;
            //   if (successor.left && successor.right)
            //     return this.deleteItem(successor.data);
            // } else {
            //   let predeccessor = this.findPredeccessor(value);
            //   this.findNode(value).data = predeccessor.data;
            //   if (predeccessor.left && predeccessor.right)
            //     return this.deleteItem(predeccessor.data);
            // }
          }
        }
      }
    }
  }

  deleteLeaf(value) {
    let parent = this.findParent(value);
    if (parent.left && parent.left.data === value) parent.left = null;
    else parent.right = null;
  }
  deleteNodeWithSingleChild(value, node) {
    let parent = this.findParent(value);
    if (parent.data < value) {
      if (node.right && !node.left) this.findParent(value).right = node.right;
      else this.findParent(value).right = node.left;
    } else {
      if (node.right && !node.left) this.findParent(value).left = node.right;
      else this.findParent(value).left = node.left;
    }
  }
  findSuccessor(value) {
    if (this.findNode(value).left === null) return this.findNode(value);
    else {
      this.findSuccessor(this.findNode(value).left);
    }
  }
  findPredeccessor(value) {
    if (this.findNode(value).right === null) return this.findNode(value);
    else {
      this.findPredeccessor(this.findNode(value).right);
    }
  }

  findParent(value, node = this.root) {
    if (node === null) return;
    else if (
      (node.left !== null && node.left.data === value) ||
      (node.right !== null && node.right.data === value)
    )
      return node;
    else {
      if (node.data > value) {
        let parent = this.findParent(value, node.left);
        if (parent) return parent;
      } else if (node.data < value) {
        let parent = this.findParent(value, node.right);
        if (parent) return parent;
      }
    }
  }

  findNode(value, node = this.root) {
    if (node === null) return;
    else {
      if (node.data === value) return node;
      else {
        let leftNode = this.findNode(value, node.left);
        if (leftNode) return leftNode;
        else {
          let rightNode = this.findNode(value, node.right);
          if (rightNode) return rightNode;
        }
      }
    }
  }

  isLeaf(value, node = this.root) {
    if (node === null) return;
    else if (node.data === value) {
      if (node.left === null && node.right === null) return true;
      else return false;
    } else {
      let leftResult = this.isLeaf(value, node.left);
      if (leftResult !== undefined) return leftResult;
      else {
        let rightResult = this.isLeaf(value, node.right);
        return rightResult;
      }
    }
  }

  height() {
    if (this.root === null) return -1;

    const checkHeight = (node) => {
      if (node === null) return -1;

      let leftHeight = checkHeight(node.left) + 1;
      let rightHeight = checkHeight(node.right) + 1;

      return Math.max(leftHeight, rightHeight);
    };

    //return the final counter.

    return checkHeight(this.root);
  }
}

export default Tree;
