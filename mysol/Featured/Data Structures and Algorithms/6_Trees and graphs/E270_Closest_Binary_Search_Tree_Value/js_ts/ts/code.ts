(document.getElementById("title") as HTMLElement).innerHTML =
    "701. Insert into a Binary Search Tree";

class TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;

    constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
        this.val = val === undefined ? 0 : val;
        this.left = left === undefined ? null : left;
        this.right = right === undefined ? null : right;
    }
}

function insertIntoBST(root: TreeNode | null, val: number): TreeNode | null {
    if (root === null) {
        return new TreeNode(val);
    }

    if (val < root.val) {
        root.left = insertIntoBST(root.left, val);
    } else {
        root.right = insertIntoBST(root.right, val);
    }

    return root;
}

function treeToList(root: TreeNode | null): (number | null)[] {
    const result: (number | null)[] = [];

    if (root === null) {
        return result;
    }

    const queue: (TreeNode | null)[] = [root];
    let index: number = 0;

    while (index < queue.length) {
        const node = queue[index++];

        if (node === null) {
            result.push(null);
        } else {
            result.push(node.val);
            queue.push(node.left);
            queue.push(node.right);
        }
    }

    while (result.length > 0 && result[result.length - 1] === null) {
        result.pop();
    }

    return result;
}

let output: string = "";

// Example 1
const root1: TreeNode = new TreeNode(4);
root1.left = new TreeNode(2);
root1.right = new TreeNode(7);
root1.left.left = new TreeNode(1);
root1.left.right = new TreeNode(3);

output += "<b>Input:</b> root = [4,2,7,1,3], val = 5<br>";
output += "<b>Output:</b> " +
    JSON.stringify(treeToList(insertIntoBST(root1, 5))) + "<br><br>";

// Example 2
const root2: TreeNode = new TreeNode(40);
root2.left = new TreeNode(20);
root2.right = new TreeNode(60);
root2.left.left = new TreeNode(10);
root2.left.right = new TreeNode(30);
root2.right.left = new TreeNode(50);
root2.right.right = new TreeNode(70);

output += "<b>Input:</b> root = [40,20,60,10,30,50,70], val = 25<br>";
output += "<b>Output:</b> " +
    JSON.stringify(treeToList(insertIntoBST(root2, 25))) + "<br><br>";

// Example 3
const root3: TreeNode = new TreeNode(4);
root3.left = new TreeNode(2);
root3.right = new TreeNode(7);
root3.left.left = new TreeNode(1);
root3.left.right = new TreeNode(3);

output += "<b>Input:</b> root = [4,2,7,1,3,null,null,null,null,null,null], val = 5<br>";
output += "<b>Output:</b> " +
    JSON.stringify(treeToList(insertIntoBST(root3, 5))) + "<br><br>";

// Example 4
const root4: TreeNode | null = null;

output += "<b>Input:</b> root = [], val = 5<br>";
output += "<b>Output:</b> " +
    JSON.stringify(treeToList(insertIntoBST(root4, 5))) + "<br><br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;