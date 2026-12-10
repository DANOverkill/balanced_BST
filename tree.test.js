import Tree from "./tree.js";
//======== #buildTree method ==========\\
test("check if buildTree returns a balanced array", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13];
  const tree = new Tree(arr);

  expect(tree.root.data).toBe(7);
  expect(tree.root.left.data).toBe(3);
  expect(tree.root.right.data).toBe(11);
});

test("buildTree returns a balanced array when array provided is unordered and has duplicates", () => {
  let arr = [15, 1, 5, 3, 11, 9, 11, 13, 1, 7];
  const tree = new Tree(arr);

  expect(tree.root.data).toBe(7);
  expect(tree.root.left.data).toBe(3);
  expect(tree.root.right.data).toBe(11);
  expect(tree.height(7)).toBe(3);
});
//=====================================\\

//=========== height method ============\\
test("check if height() method returns the correct value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13];
  const tree = new Tree(arr);
  expect(tree.height(7)).toBe(2);
});

test("check if depth() method returns the correct value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.height(7)).toBe(3);
});

test("check if depth() method returns the correct value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.height(13)).toBe(1);
});

test("check if depth() method returns the correct value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.height(11)).toBe(2);
});

test("check if depth() method returns the correct value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.height(5)).toBe(0);
  expect(tree.height(15)).toBe(0);
});

test("check if depth() method returns the correct value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.height(35)).toBe(undefined);
});

test("check if depth() method returns the height of the full tree when called without passing a value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.height()).toBe(3);
});

test("check if depth() method returns -1 if called on an empty tree", () => {
  let arr = [];
  const tree = new Tree(arr);
  expect(tree.height()).toBe(-1);
  expect(tree.height(5)).toBe(-1);
});

test("check if depth() method returns 1 if called on an tree with a root with only one child", () => {
  let arr = [1, 3];
  const tree = new Tree(arr);
  expect(tree.height(1)).toBe(1);
  expect(tree.height()).toBe(1);

  const tree1 = new Tree([3]);
  tree1.insert(1);
  expect(tree1.height(3)).toBe(1);
  expect(tree1.height(1)).toBe(0);
  expect(tree1.height()).toBe(1);
});
//=====================================\\

//=========== depth method ============\\
test("check if depth() method returns the correct value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.depth(7)).toBe(0);
  expect(tree.depth(3)).toBe(1);
  expect(tree.depth(13)).toBe(2);
  expect(tree.depth(15)).toBe(3);
});

test("correctly returns -1 if tree is empty and we call it with a value or no value at all", () => {
  let arr = [];
  const tree = new Tree(arr);
  expect(tree.depth()).toBe(-1);
  expect(tree.depth(13)).toBe(-1);
});

test("check if depth() method returns undefined when we call it with a value that is not available in the tree", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.depth(77)).toBe(undefined);
  expect(tree.depth(0)).toBe(undefined);
});
test("check if depth() method returns the tree's maximum depth when we call it without providing a value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.depth()).toBe(3);
  let arr1 = [1, 3, 5, 7, 9, 11, 13];
  const tree1 = new Tree(arr1);
  expect(tree1.depth()).toBe(2);
});

//====================================\\

//========= includes method ===========\\
test("check if includes method returns true for existing values, otherwise returns false ", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.includes(7)).toBe(true);
  expect(tree.includes(3)).toBe(true);
  expect(tree.includes(15)).toBe(true);
  expect(tree.includes(25)).toBe(false);
  expect(tree.includes(2)).toBe(false);
  expect(tree.includes(0)).toBe(false);
});
//====================================\\

//========= printArray method =========\\
test("printArray returns the values of the Tree obj in stored order", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.printArray()).toEqual([
    7,
    3,
    1,
    null,
    null,
    5,
    null,
    null,
    11,
    9,
    null,
    null,
    13,
    null,
    15,
    null,
    null,
  ]);
});

test("printArray returns the values of the Tree obj in stored order", () => {
  let arr = [10, 16, 45, 7, 8];
  const tree = new Tree(arr);
  expect(tree.printArray()).toEqual([
    10,
    7,
    null,
    8,
    null,
    null,
    16,
    null,
    45,
    null,
    null,
  ]);
});
//====================================\\

//=========== insert method ============\\
test("insert correctly places a new value on the balanced BST", () => {
  let arr = [10, 16, 45, 7, 8];
  const tree = new Tree(arr);
  tree.insert(47);
  expect(tree.printArray()).toEqual([
    10,
    7,
    null,
    8,
    null,
    null,
    16,
    null,
    45,
    null,
    47,
    null,
    null,
  ]);
});

test("insert correctly places a new value on the balanced BST", () => {
  let arr = [1, 3, 5];
  const tree = new Tree(arr);
  tree.insert(2);
  expect(tree.printArray()).toEqual([3, 1, null, 2, null, null, 5, null, null]);
});

test("insert correctly places a new value on the balanced BST", () => {
  let arr = [1, 3, 5];
  const tree = new Tree(arr);
  tree.insert(4);
  expect(tree.printArray()).toEqual([3, 1, null, null, 5, 4, null, null, null]);
});

test("insert correctly places a new value on the balanced BST", () => {
  let arr = [1, 3, 5];
  const tree = new Tree(arr);
  tree.insert(5);
  expect(tree.printArray()).toEqual([3, 1, null, null, 5, null, null]);
});

test("insert correctly places a new value as the first item if the Tree is empty", () => {
  let arr = [];
  const tree = new Tree(arr);
  tree.insert(5);
  expect(tree.printArray()).toEqual([5, null, null]);
});

test("insert continues to correctly place items to create a tree from an originally empty tree", () => {
  let arr = [];
  const tree = new Tree(arr);
  tree.insert(5);
  expect(tree.printArray()).toEqual([5, null, null]);
  tree.insert(1);
  tree.insert(3);
  tree.insert(2);
  expect(tree.printArray()).toEqual([5, 1, null, 3, 2, null, null, null, null]);
});
//======================================\\

//=========== isLeaf method ============\\
test("check if isLeaf returns undefined if tree is empty", () => {
  let arr = [];
  const tree = new Tree(arr);
  expect(tree.isLeaf(3)).toBe(undefined);
});

test("check isLeaf returns undefined if value does not exist in the Tree", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);

  expect(tree.isLeaf(2)).toBe(undefined);
});

test("check isLeaf returns true for leaf nodes and false for branch nodes", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);

  expect(tree.isLeaf(11)).toBe(false);
  expect(tree.isLeaf(13)).toBe(false);
  expect(tree.isLeaf(15)).toBe(true);
  expect(tree.isLeaf(3)).toBe(false);
  expect(tree.isLeaf(1)).toBe(true);
});
//======================================\\

//========== findNode method ===========\\
test("check if findNode returns the node object of a specific item", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);

  const result = tree.findNode(3);

  expect(result.data).toBe(3);
  expect(result.left.data).toBe(1);
  expect(result.right.data).toBe(5);

  const result2 = tree.findNode(7);

  expect(result2.data).toBe(7);
  expect(result2.left.data).toBe(3);
  expect(result2.right.data).toBe(11);

  const result3 = tree.findNode(15);

  expect(result3.data).toBe(15);
  expect(result3.left).toBe(null);
  expect(result3.right).toBe(null);
});

test("check if findNode returns undefined if searching for a node that does not exist in an tree is empty", () => {
  let arr = [];
  const emptyTree = new Tree(arr);
  expect(emptyTree.findNode(3)).toBe(undefined);
});

test("check if findNode returns undefined if searching for a node that does not exist in the current tree", () => {
  let arr1 = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr1);
  expect(tree.findNode(22)).toBe(undefined);
});
//=======================================\\

//========= findParrent method ==========\\
test("check if findParent returns undefined if searching for a node that does not exist in an tree is empty", () => {
  let arr = [];
  const emptyTree = new Tree(arr);
  expect(emptyTree.findParent(3)).toBe(undefined);
});

test("check if findParent returns undefined if searching for a node that does not exist in the current tree", () => {
  let arr1 = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr1);
  expect(tree.findParent(22)).toBe(undefined);
});

test("check if findParent returns the parent node of the node with a specific value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);

  const result = tree.findParent(3);

  expect(result.data).toBe(7);
  expect(result.left.data).toBe(3);
  expect(result.right.data).toBe(11);

  const result2 = tree.findParent(7);

  expect(result2).toBe(undefined);

  const result3 = tree.findParent(15);

  expect(result3.data).toBe(13);
  expect(result3.left).toBe(null);
  expect(result3.right.data).toBe(15);

  const result4 = tree.findParent(9);

  expect(result4.data).toBe(11);
  expect(result4.left.data).toBe(9);
  expect(result4.right.data).toBe(13);
});
//=========================================\\

//=========== rebalance method ============\\
test("rebalance method correctly accounts for negative numbers and nulls in printArray's output", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  tree.insert(10);
  tree.insert(-7);
  tree.insert(-1);

  expect(tree.printArray()).toEqual([
    7,
    3,
    1,
    -7,
    null,
    -1,
    null,
    null,
    null,
    5,
    null,
    null,
    11,
    9,
    null,
    10,
    null,
    null,
    13,
    null,
    15,
    null,
    null,
  ]);

  tree.rebalance();

  expect(tree.printArray()).toEqual([
    7,
    1,
    -7,
    null,
    -1,
    null,
    null,
    3,
    null,
    5,
    null,
    null,
    11,
    9,
    null,
    10,
    null,
    null,
    13,
    null,
    15,
    null,
    null,
  ]);
});
//==========================================\\

//=========== deleteItem method ============\\
test("deleteItem deletes the correct value if value is part of a leaf node and mantain the structrue of the balanced BST", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);

  tree.deleteItem(1);
  expect(tree.printArray()).toEqual([
    7,
    3,
    null,
    5,
    null,
    null,
    11,
    9,
    null,
    null,
    13,
    null,
    15,
    null,
    null,
  ]);

  tree.deleteItem(15);
  expect(tree.printArray()).toEqual([
    7,
    3,
    null,
    5,
    null,
    null,
    11,
    9,
    null,
    null,
    13,
    null,
    null,
  ]);
});

test("deleteItem correctly keeps the balanced BST structur when item being deleted is to the right of its parent and has only one child.", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  tree.deleteItem(13);
  expect(tree.printArray()).toEqual([
    7,
    3,
    1,
    null,
    null,
    5,
    null,
    null,
    11,
    9,
    null,
    null,
    15,
    null,
    null,
  ]);
});

test("deleteItem correctly keeps the balanced BST structur when item being deletes is to the left of its parent abd has only one child.", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13];
  const tree = new Tree(arr);
  tree.insert(2);
  tree.deleteItem(1);
  expect(tree.printArray()).toEqual([
    7,
    3,
    2,
    null,
    null,
    5,
    null,
    null,
    11,
    9,
    null,
    null,
    13,
    null,
    null,
  ]);
});

test("deleteItem correctly keeps the balanced BST structur when item being deleted is to the right of its parent and has only one child.", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  tree.insert(4);
  tree.deleteItem(5);
  expect(tree.printArray()).toEqual([
    7,
    3,
    1,
    null,
    null,
    4,
    null,
    null,
    11,
    9,
    null,
    null,
    13,
    null,
    15,
    null,
    null,
  ]);
});

test("deleteItem correctly handles a root with only a right child", () => {
  let arr = [1, 3];
  const tree = new Tree(arr);
  tree.deleteItem(1);
  expect(tree.printArray()).toEqual([3, null, null]);
});
test("deleteItem correctly handles a root with only a left child", () => {
  let arr = [1, 3];
  const tree = new Tree(arr);

  tree.deleteItem(3);
  tree.insert(-1);
  tree.deleteItem(1);
  expect(tree.printArray()).toEqual([-1, null, null]);
});

test("deleteItem correctly manages deletion of root nodes with 2 children when successor is a leaf node", () => {
  let arr = [20, 30, 40, 50, 60, 70, 80];
  const tree = new Tree(arr);
  tree.deleteItem(50);
  expect(tree.printArray()).toEqual([
    60,
    30,
    20,
    null,
    null,
    40,
    null,
    null,
    70,
    null,
    80,
    null,
    null,
  ]);
});
test("deleteItem correctly manages deletion of root nodes with 2 children when the successor has a single child to the right and is itself a left child of a node", () => {
  let arr = [20, 30, 40, 50, 60, 70, 80];
  const tree = new Tree(arr);
  tree.insert(65);
  tree.deleteItem(50);
  expect(tree.printArray()).toEqual([
    60,
    30,
    20,
    null,
    null,
    40,
    null,
    null,
    70,
    65,
    null,
    null,
    80,
    null,
    null,
  ]);
});

test("deleteItem correctly manages deletion of root nodes with 2 children when the successor is a child to the right and is itself the child of the root", () => {
  let arr = [30, 50, 60, 70];
  const tree = new Tree(arr);
  tree.deleteItem(50);
  expect(tree.printArray()).toEqual([60, 30, null, null, 70, null, null]);
});

test("deleteItem keeps balanced BST structur when deleting parrent of 2 children that is not root", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  tree.deleteItem(11);
  expect(tree.printArray()).toEqual([
    7,
    3,
    1,
    null,
    null,
    5,
    null,
    null,
    13,
    9,
    null,
    null,
    15,
    null,
    null,
  ]);

  let arr1 = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree1 = new Tree(arr1);
  tree1.deleteItem(3);

  expect(tree1.printArray()).toEqual([
    7,
    5,
    1,
    null,
    null,
    null,
    11,
    9,
    null,
    null,
    13,
    null,
    15,
    null,
    null,
  ]);
});

test("deleteItem returns null when tree has a single item and we delete it", () => {
  const tree = new Tree([10]);
  tree.deleteItem(10);

  expect(tree.root).toBe(null);
});
//================================================\\

//=========== levelOrderForEach method ============\\
test("levelOrderForEach correctly returns an error if you do not correctly provide a callback function", () => {
  const tree = new Tree([10]);
  expect(() => tree.levelOrderForEach("hello")).toThrow();
  expect(() => tree.levelOrderForEach()).toThrow();
});

test("levelOrderForEach correctly returns results that cycle trhough each of the items in the tree", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  let treeRoot = tree.root;
  let arr = [];
  const findLeftValues = (value) => {
    if (value.data < treeRoot.data) arr.push(value.data);
  };
  tree.levelOrderForEach(findLeftValues);
  expect(arr).toEqual([3, 1, 5]);
});

test("levelOrderForEach correctly returns results that cycle trhough each of the items in the tree", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  let treeRoot = tree.root;
  let arr = [];
  const findLeftValues = (value) => {
    arr.push(value.data * 2);
  };
  tree.levelOrderForEach(findLeftValues);
  expect(arr).toEqual([14, 6, 22, 2, 10, 18, 26, 30]);
});

test("levelOrderForEach visits nodes in breadth-first order", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  let arr = [];

  tree.levelOrderForEach((node) => {
    arr.push(node.data);
  });

  expect(arr).toEqual([7, 3, 11, 1, 5, 9, 13, 15]);
});

test("levelOrderForEach handles an empty tree", () => {
  const tree = new Tree([]);
  let arr = [];

  tree.levelOrderForEach((node) => {
    arr.push(node.data);
  });

  expect(arr).toEqual([]);
});

test("levelOrderForEach handles a tree with only one node", () => {
  const tree = new Tree([10]);
  let arr = [];

  tree.levelOrderForEach((node) => {
    arr.push(node.data);
  });

  expect(arr).toEqual([10]);
});

test("levelOrderForEach correctly handles zero as a node value", () => {
  const tree = new Tree([0, 1, 2, 3, 4]);
  let arr = [];

  tree.levelOrderForEach((node) => {
    arr.push(node.data);
  });

  expect(arr).toEqual([2, 0, 3, 1, 4]);
});

test("levelOrderForEach allows callback to modify node values", () => {
  const tree = new Tree([1, 3, 5, 7, 9]);

  tree.levelOrderForEach((node) => {
    node.data *= 2;
  });

  expect(tree.root.data).toBe(10);
});
//=======================================================\\

//=========== pre/in/post/OrderForEach method ============\\
test("preOrderForEach correctly visits each node in the expected order", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  let arr = [];

  tree.preOrderForEach((node) => {
    arr.push(node.data);
  });

  expect(arr).toEqual([7, 3, 1, 5, 11, 9, 13, 15]);
});

test("inOrderForEach correctly visits each node in the expected order", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  let arr = [];

  tree.inOrderForEach((node) => {
    arr.push(node.data * 2);
  });

  expect(arr).toEqual([2, 6, 10, 14, 18, 22, 26, 30]);
});

test("inOrderForEach correctly visits each node in the expected order", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  let arr = [];

  tree.postOrderForEach((node) => {
    arr.push(node.data);
  });

  expect(arr).toEqual([1, 5, 3, 9, 15, 13, 11, 7]);
});
//=========================================\\

//=========== isBalanced method ============\\
test("is balanced returns true if a tree is balanced", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  expect(tree.isBalanced()).toBe(true);
});

test("is balanced returns true if a tree is balanced", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  tree.insert(4);
  expect(tree.isBalanced()).toBe(true);
});

test("is balanced returns true if a tree is balanced", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  tree.insert(6);
  expect(tree.isBalanced()).toBe(true);
});

test("is balanced returns false if a tree is not balanced", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13, 15]);
  tree.insert(17);

  expect(tree.isBalanced()).toBe(false);
});

test("chat GPT sugestion test to expose logic issue ", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13]);
  tree.insert(15);
  tree.insert(17);

  expect(tree.isBalanced()).toBe(false);
});

test("isBalanced detects an imbalance in the right subtree", () => {
  const tree = new Tree([1, 3, 5, 7, 9, 11, 13]);

  tree.insert(0);
  tree.insert(15);
  tree.insert(17);

  expect(tree.isBalanced()).toBe(false);
});

test("isBalanced detects an imbalance in tree when (height - depth) returns <= 1 in all leaf branches", () => {
  const tree = new Tree([4, 8, 12]);

  tree.insert(2);
  tree.insert(1);
  tree.insert(14);
  tree.insert(15);

  expect(tree.isBalanced()).toBe(false);
});

test("isBalanced detects an imbalance when both root children exist", () => {
  const tree = new Tree([8]);

  [4, 12, 2, 6, 1, 3, 5, 7].forEach((value) => {
    tree.insert(value);
  });

  expect(tree.isBalanced()).toBe(false);
});
