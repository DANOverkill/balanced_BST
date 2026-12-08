import { ListNode, QueueList } from "./queueList.js";
import Tree from "./tree.js";

test("ListNode creates the correct obj", () => {
  let tree = new Tree([1, 2, 3, 4, 5]);
  let listNode = new ListNode(tree.findNode(3).left);

  expect(listNode.getValue()).toBe(1);
  expect(listNode.node.left).toBe(null);
  expect(listNode.node.right.data).toBe(2);
  expect(listNode.next).toBe(null);
});

test("QueueList creates list with root node", () => {
  let tree = new Tree([1, 2, 3, 4, 5]);
  let queueList = new QueueList(tree.findNode(3));

  expect(queueList.getNode(3).getValue()).toBe(3);
  expect(queueList.getNode(3).next).toBe(null);
});

test("QueueList creates list with null root node when calling with no obj being passed", () => {
  let queueList = new QueueList();

  expect(queueList.tail()).toBe(undefined);
  expect(queueList.print()).toBe("");
});

test("QueueList inQueues a new obj at the tail of the list", () => {
  let tree = new Tree([1, 2, 3, 4, 5]);
  let queueList = new QueueList(tree.findNode(3));
  console.log(queueList.print());

  queueList.inQueue(tree.findNode(1));
  queueList.inQueue(tree.findNode(4));
  queueList.inQueue(tree.findNode(2));
  queueList.inQueue(tree.findNode(5));
  console.log(queueList.print());

  expect(queueList.print()).toBe(
    "(3) --> (1) --> (4) --> (2) --> (5) --> null",
  );
});
