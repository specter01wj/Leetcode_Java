class TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;

    constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
        this.val = (val === undefined ? 0 : val);
        this.left = (left === undefined ? null : left);
        this.right = (right === undefined ? null : right);
    }
}

function isValidBST(root: TreeNode | null): boolean {
    return dfs(root, -Infinity, Infinity);
};

function dfs(node: TreeNode | null, small: number, large: number): boolean {
    if (node === null) {
        return true;
    }

    if (small >= node.val || node.val >= large) {
        return false;
    }

    let left = dfs(node.left, small, node.val);
    let right = dfs(node.right, node.val, large);

    return left && right;
}

(document.getElementById("title") as HTMLElement).innerHTML = "98. Validate Binary Search Tree";

let output = "";

// Example 1
let root1 = new TreeNode(2);
root1.left = new TreeNode(1);
root1.right = new TreeNode(3);

output += "<b>Input:</b> root = [2,1,3]<br>";
output += "<b>Output:</b> " + isValidBST(root1) + "<br><br>";

// Example 2
let root2 = new TreeNode(5);
root2.left = new TreeNode(1);
root2.right = new TreeNode(4);
root2.right.left = new TreeNode(3);
root2.right.right = new TreeNode(6);

output += "<b>Input:</b> root = [5,1,4,null,null,3,6]<br>";
output += "<b>Output:</b> " + isValidBST(root2) + "<br><br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;