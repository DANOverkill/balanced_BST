import Node from "./node.js";

class Tree {
  constructor(array) {
    this.root = this.buildTree(array, 0, array.length - 1);
  }

  buildTree(arr, start, end) {
    if (start > end) return null;
    let mid = Math.floor((end + start) / 2);
    let root = new Node(arr[mid]);

    //divide the array
    root.left = this.buildTree(arr, start, mid - 1);
    root.right = this.buildTree(arr, mid + 1, end);

    return root;
  }

  height() {
    if (this.root === null) return -1;

    const checkHeight = (node) => {
      if (node === null) return -1;
      console.log(node);
      let leftHeight = checkHeight(node.left) + 1;
      let rightHeight = checkHeight(node.right) + 1;

      return rightHeight >= leftHeight ? rightHeight : leftHeight;
    };

    //return the final counter.

    return checkHeight(this.root) + 1;
  }

  height() {
    if (this.root === null) return -1;

    const checkHeight = (node) => {
      if (node === null) return -1;
      console.log(node);
      let leftHeight = checkHeight(node.left) + 1;
      let rightHeight = checkHeight(node.right) + 1;

      return rightHeight >= leftHeight ? rightHeight : leftHeight;
    };

    return checkHeight(this.root);
  }

  printTree(treeObj) {
    let treeDepth = treeObj.depth();
    if (treeObj.data === null) return;
    let visual = `()`;
  }
}

export default Tree;
