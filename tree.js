import Node from "./node.js";
import arrayFix from "./arrayFix.js";
import { QueueList } from "./queueList.js";

class Tree {
  constructor(arr) {
    // constructor that calls buildTree
    if (arr.length === 0) this.root = null;
    else {
      let array = arrayFix(arr);
      this.root = this.#buildTree(array, 0, array.length - 1);
    }
  }
  // private method to build tree
  #buildTree(arr, start, end) {
    if (start > end) return null;
    let mid = Math.floor((end + start) / 2);
    let root = new Node(arr[mid]);

    //divide the array
    root.left = this.#buildTree(arr, start, mid - 1);
    root.right = this.#buildTree(arr, mid + 1, end);

    return root;
  }
  // ====================== main methods =======================\\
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
  // Dwidja's sugestions on how toma make code more redable.
  // I left my old implementation commented out so I can compare
  insert(value, node = this.root) {
    if (this.includes(value)) return;
    if (node === null) {
      this.root = new Node(value);
      return;
    }

    if (node.data === value)
      throw new Error("Should never be equals. No Duplicates allowed");

    if (node.data > value) {
      if (node.left === null) {
        node.left = new Node(value);
      } else {
        this.insert(value, node.left);
      }
    } else {
      /// must be (node.data < value)
      if (node.right === null) {
        node.right = new Node(value);
      } else {
        this.insert(value, node.right);
      }
    }
    // if (this.includes(value)) return;
    // if (node === null) {
    //   this.root = new Node(value);
    //   return;
    // }

    // if (node.left === null && node.data > value) {
    //   node.left = new Node(value);
    //   return;
    // }
    // if (node.right === null && node.data < value) {
    //   node.right = new Node(value);
    //   return;
    // }

    // if (node.data > value) {
    //   return this.insert(value, node.left);
    // }
    // if (node.data < value) {
    //   return this.insert(value, node.right);
    // }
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

  levelOrderForEach(callback, root = this.root) {
    if (typeof callback !== "function") {
      throw new Error("Callback is required");
    }
    let lineup = new QueueList(root);
    const append = (lineup) => {
      if (lineup.root.node) callback(lineup.root.node);
      if (lineup.root.node.left) lineup.inQueue(lineup.root.node.left);
      if (lineup.root.node.right) lineup.inQueue(lineup.root.node.right);
      lineup.deQueue();
    };

    while (lineup.getRootValue() !== null) {
      append(lineup);
    }
  }

  inOrderForEach(callback, root = this.root) {
    if (typeof callback !== "function") {
      throw new Error("Callback is required");
    } else {
      if (root === null) return;
      else {
        this.inOrderForEach(callback, root.left);
        callback(root);
        this.inOrderForEach(callback, root.right);
      }
    }
  }
  preOrderForEach(callback, root = this.root) {
    if (typeof callback !== "function") {
      throw new Error("Callback is required");
    } else {
      if (root === null) return;
      else {
        callback(root);
        this.preOrderForEach(callback, root.left);
        this.preOrderForEach(callback, root.right);
      }
    }
  }
  postOrderForEach(callback, root = this.root) {
    if (typeof callback !== "function") {
      throw new Error("Callback is required");
    } else {
      if (root === null) return;
      else {
        this.postOrderForEach(callback, root.left);
        this.postOrderForEach(callback, root.right);
        callback(root);
      }
    }
  }

  height(value) {
    if (value === undefined) {
      if (this.root === null) return -1;
      else {
        return this.checkHeight(this.root);
      }
    } else {
      if (this.root === null) return -1;
      if (!this.includes(value)) return;
      let root = this.findNode(value);
      return this.checkHeight(root);
    }
  }

  depth(value, node = this.root) {
    if (value === undefined) {
      if (this.root === null) return -1;
      else {
        return this.height();
      }
    } else {
      if (this.root === null) return -1;
      if (!this.includes(value)) return;
      return this.checkDepth(value, node);
    }
  }

  isBalanced() {
    // let treeHeight = this.height();
    let node = this.root;
    if (node === null) return;
    else {
      return this.compareHeight(node);
    }
  }

  // ====================== Helper Methods =======================\\
  compareHeight(node, balanced = true) {
    if (!balanced) return balanced;
    if (node === null) return (balanced = true);
    else {
      let leftHeight = this.checkHeight(node.left);
      let rightHeight = this.checkHeight(node.right);
      if (Math.abs(leftHeight - rightHeight) > 1) {
        return (balanced = false);
      } else {
        balanced = this.compareHeight(node.left, balanced);
        balanced = this.compareHeight(node.right, balanced);
        return balanced;
      }
    }
  }

  checkHeight(node) {
    if (node === null) return -1;
    let leftHeight = this.checkHeight(node.left) + 1;
    let rightHeight = this.checkHeight(node.right) + 1;
    return Math.max(leftHeight, rightHeight);
  }

  checkDepth(value, node, depth = 0) {
    if (node === null) return -1;
    else {
      if (node.data === value) return depth;
      else {
        if (node.data > value) {
          depth++;
          return this.checkDepth(value, node.left, depth);
        } else {
          if (node.data < value) {
            depth++;
            return this.checkDepth(value, node.right, depth);
          }
        }
      }
    }
  }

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
