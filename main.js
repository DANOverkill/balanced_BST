import Tree from "./tree.js";
import prettyPrint from "./prettyPrint.js";

let arr = [1, 3, 5, 7, 9, 11, 13, 15];
let tree = new Tree(arr);

console.log(prettyPrint(tree.root));
