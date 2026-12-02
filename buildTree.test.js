import buildTree from "./buildTree.js";

test("check if buildTree returns a balanced array", () => {
  const root = buildTree([1, 3, 5, 7, 9, 11, 13]);

  expect(root.data).toBe(7);
  expect(root.left.data).toBe(3);
  expect(root.right.data).toBe(11);
});
