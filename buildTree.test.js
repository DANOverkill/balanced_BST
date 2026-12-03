import buildTree from "./buildTree.js";
import Tree from "./tree.js";

test("check if buildTree returns a balanced array", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13];
  const tree = new Tree(arr);

  expect(tree.root.data).toBe(7);
  expect(tree.root.left.data).toBe(3);
  expect(tree.root.right.data).toBe(11);
});

test("check if depth() method returns the correct value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13];
  const tree = new Tree(arr);
  expect(tree.height()).toBe(2);
});

test("check if depth() method returns the correct value", () => {
  let arr = [1, 3, 5, 7, 9, 11, 13, 15];
  const tree = new Tree(arr);
  expect(tree.height()).toBe(3);
});
