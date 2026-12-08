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

  queueList.inQueue(tree.findNode(1));
  queueList.inQueue(tree.findNode(4));
  queueList.inQueue(tree.findNode(2));
  queueList.inQueue(tree.findNode(5));

  expect(queueList.print()).toBe(
    "(3) --> (1) --> (4) --> (2) --> (5) --> null",
  );
});

test("QueueList deQueues correctly removes the root and replaces with the next item in the queue", () => {
  let tree = new Tree([1, 2, 3, 4, 5]);
  let queueList = new QueueList(tree.findNode(3));

  queueList.inQueue(tree.findNode(1));
  queueList.inQueue(tree.findNode(4));
  queueList.inQueue(tree.findNode(2));
  queueList.inQueue(tree.findNode(5));

  expect(queueList.print()).toBe(
    "(3) --> (1) --> (4) --> (2) --> (5) --> null",
  );

  queueList.deQueue();
  expect(queueList.print()).toBe("(1) --> (4) --> (2) --> (5) --> null");

  queueList.deQueue();
  expect(queueList.print()).toBe("(4) --> (2) --> (5) --> null");
});

test("QueueList deQueues correctly removes the root if it's the only item in the queue and leaves root = null", () => {
  let tree = new Tree([1, 2, 3, 4, 5]);
  let queueList = new QueueList(tree.findNode(3));

  queueList.deQueue();

  expect(queueList.print()).toBe("");
  expect(queueList.root).toBe(null);
});

test("QueueList deQueues returns undefined when root = null", () => {
  let queueList = new QueueList();

  expect(queueList.deQueue()).toBe(undefined);
});

test("QueueList creats a list with root = null if you pass it with null as an argument", () => {
  let queueList = new QueueList(null);
  expect(queueList.root).toBe(null);
});

test("getRootValue returns a root node value or null if the list is empty", () => {
  let tree = new Tree([1, 2, 3, 4, 5]);
  let queueList = new QueueList(tree.findNode(3));

  expect(queueList.getRootValue()).toBe(3);
  queueList.deQueue();
  expect(queueList.getRootValue()).toBe(null);
});
