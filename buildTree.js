import Node from "./node.js";
import Tree from "./tree.js";

function buildTree(arr, start, end) {
  if (start > end) return null;
  let mid = Math.floor(start + (end + start) / 2);
  let root = new Node(arr[mid]);

  //divide the array
  root.left = buildTree(arr, start, mid - 1);
  root.right = buildTree(arr, mid + 1, end);

  return root;
}

//build the Tree Obj
function createTreeObj(arr) {
  return (tree = new Tree(arr));
}

export default buildTree;
