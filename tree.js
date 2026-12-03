import Node from "./node.js";
import arrayFix from "./arrayFix.js";

class Tree {
  constructor(arr) {
    let array = arrayFix(arr);
    this.root = this.#buildTree(array, 0, array.length - 1);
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
