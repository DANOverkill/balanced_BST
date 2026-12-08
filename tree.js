import Node from "./node.js";
import arrayFix from "./arrayFix.js";

class Tree {
  constructor(arr) {
    // constructor that calls buildTree
    if (arr.length === 0) this.root = null;
    else {
      let array = arrayFix(arr);
      this.root = this.#buildTree(array, 0, array.length - 1);
    }
  }
  // private function to build tree
  #buildTree(arr, start, end) {
    if (start > end) return null;
    let mid = Math.floor((end + start) / 2);
    let root = new Node(arr[mid]);

    //divide the array
    root.left = this.#buildTree(arr, start, mid - 1);
    root.right = this.#buildTree(arr, mid + 1, end);

    return root;
  }
  //main methods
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
          if (parent === undefined) {
            //checks if the root is also the trees root
            let successor = this.findSuccessor(node.right);
            let successorParent = this.findParent(successor.data);
            node.data = successor.data;
            if (node.right === successor) node.right = successor.right;
            else successorParent.left = successor.right;
          } else if (parent) {
            // operantions when the node is not the root
            let successor = this.findSuccessor(node.right);
            let successorParent = this.findParent(successor.data);
            node.data = successor.data;
            if (node.right === successor) node.right = successor.right;
            else successorParent.left = successor.right;
          }
        }
      }
    }
  }

  //   deleteItem(x, root = this.root) {
  //     if (root === null) return root;

  //     if (root.data > x) root.left = this.deleteItem(x, root.left);
  //     else if (root.data < x) root.right = this.deleteItem(x, root.right);
  //     else {
  //       if (root.left === null) return root.right;
  //       if (root.right === null) return root.left;

  //       const successor = this.findSuccessor(x);
  //       root.data = successor.data;
  //       root.right = this.deleteItem(successor.data, root.right);
  //     }
  //     return root;
  //   }

  height() {
    if (this.root === null) return -1;

    const checkHeight = (node) => {
      if (node === null) return -1;

      let leftHeight = checkHeight(node.left) + 1;
      let rightHeight = checkHeight(node.right) + 1;

      return Math.max(leftHeight, rightHeight);
    };

    return checkHeight(this.root);
  }

  //helper methods
  deleteLeaf(value) {
    let parent = this.findParent(value);
    if (!this.root.left && !this.root.right && this.root.data === value)
      return (this.root = null);
    if (parent.left && parent.left.data === value) parent.left = null;
    else parent.right = null;
  }
  deleteNodeWithSingleChild(value, node) {
    //node.data is the value being passed in deleteItem
    //to find the node we want to delete
    let parent = this.findParent(value);
    if (parent === undefined) {
      if (node.right && !node.left) this.root = node.right;
      else this.root = node.left;
    } else {
      if (parent.data < value) {
        if (node.right && !node.left) parent.right = node.right;
        else parent.right = node.left;
      } else {
        if (node.right && !node.left) parent.left = node.right;
        else parent.left = node.left;
      }
    }
  }

  findSuccessor(node) {
    if (this.findNode(node.data).left == null) return this.findNode(node.data);
    else {
      return this.findSuccessor(this.findNode(node.data).left);
    }
  }
  //   findPredeccessor(value) {
  //     if (this.findNode(value).right === null) return this.findNode(value);
  //     else {
  //       this.findPredeccessor(this.findNode(value).right);
  //     }
  //   }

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
}

export default Tree;
