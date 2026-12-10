import Tree from "./tree.js";
import prettyPrint from "./prettyPrint.js";
//function to generate random arr
//take a value as parameter that determins the leght
function generateArr(length) {
  let arr = [];
  for (let i = 1; i <= length; i++) {
    arr.push(Math.floor(Math.random() * 100) + 1);
  }
  return arr;
}

//generate the array and log it
let arr = generateArr(11);
console.log(
  "generate random array with length 11 and values between 1 and 100",
);
console.log(arr);

//console log vidual of the tree
let tree = new Tree(arr);
console.log("visual of Binary search tree");
prettyPrint(tree.root);

//check if tree is balanced
console.log(`is tree balanced? answer: ${tree.isBalanced()}`);

//define array and callback function for traversions
let traverseArr = [];
let pushFunction = (node) => {
  traverseArr.push(node.data);
};
//execute all 3 traversions
console.log("||=== Print all traversals ===||");
console.log("traverse the tree in pre-order");
tree.preOrderForEach(pushFunction);
console.log(traverseArr);
traverseArr = [];
console.log("traverse the tree in post-order");
tree.postOrderForEach(pushFunction);
console.log(traverseArr);
traverseArr = [];
console.log("traverse the tree in in-order");
tree.inOrderForEach(pushFunction);
console.log(traverseArr);
traverseArr = [];
console.log("traverse the tree in breadth-first-order");
tree.levelOrderForEach(pushFunction);
console.log(traverseArr);
traverseArr = [];

//add extra node to imbalance the tree
tree.insert(102);
tree.insert(103);
tree.insert(104);
console.log("insert 3 new nodes with values 102, 103 and 104");

//console log new tree for visual aid
//check if it's balanced
prettyPrint(tree.root);
console.log(`is tree balanced? answer: ${tree.isBalanced()}`);

//re-balance tree, then re-print and re-check balance
tree.rebalance();
prettyPrint(tree.root);
console.log(`is tree balanced? answer: ${tree.isBalanced()}`);

console.log("||=== Print all traversals after rebalance===||");
console.log("traverse the tree in pre-order");
tree.preOrderForEach(pushFunction);
console.log(traverseArr);
traverseArr = [];
console.log("traverse the tree in post-order");
tree.postOrderForEach(pushFunction);
console.log(traverseArr);
traverseArr = [];
console.log("traverse the tree in in-order");
tree.inOrderForEach(pushFunction);
console.log(traverseArr);
traverseArr = [];
console.log("traverse the tree in breadth-first-order");
tree.levelOrderForEach(pushFunction);
console.log(traverseArr);
traverseArr = [];

console.log("|| ====== Thanks for checking my code! ======||");
