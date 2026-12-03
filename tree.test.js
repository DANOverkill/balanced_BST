import Tree from "./tree.js";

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
  expect(tree.height()).toBe(3);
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
