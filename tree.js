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
  depth() {
    let counterLeft = 0;
    let counterRight = 0;
    const checkDepth = (node) => {
      if (node.data === null) return;
      else if (checkDepth(node.left) === null) return counterLeft++;
      else if (checkDepth(node.right) === null) return counterRight++;
    };
    checkDepth(this.root);
    //return the final counter.
    let counter = counterRight > counterLeft ? counterRight : counterLeft;
    return counter;
  }

  printTree(treeObj) {
    let treeDepth = treeObj.depth();
    if (treeObj.data === null) return;
    let visual = `()`;
  }
}

export default Tree;
