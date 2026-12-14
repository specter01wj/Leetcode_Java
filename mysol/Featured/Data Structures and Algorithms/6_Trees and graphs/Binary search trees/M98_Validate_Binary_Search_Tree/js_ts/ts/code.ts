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

function getMinimumDifference(root: TreeNode | null): number {
    let values: number[] = [];
    inorderDfs(root, values);

    let minDiff = Infinity;

    for (let i = 1; i < values.length; i++) {
        minDiff = Math.min(minDiff, values[i] - values[i - 1]);
    }

    return minDiff;
};

function inorderDfs(node: TreeNode | null, values: number[]): void {
    if (node === null) {
        return;
    }

    inorderDfs(node.left, values);
    values.push(node.val);
    inorderDfs(node.right, values);
}

(document.getElementById("title") as HTMLElement).innerHTML = "530. Minimum Absolute Difference in BST";

let output = "";

// Example 1
let root1 = new TreeNode(4);
root1.left = new TreeNode(2);
root1.right = new TreeNode(6);
root1.left.left = new TreeNode(1);
root1.left.right = new TreeNode(3);

output += "<b>Input:</b> root = [4,2,6,1,3]<br>";
output += "<b>Output:</b> " + getMinimumDifference(root1) + "<br><br>";

// Example 2
let root2 = new TreeNode(1);
root2.left = new TreeNode(0);
root2.right = new TreeNode(48);
root2.right.left = new TreeNode(12);
root2.right.right = new TreeNode(49);

output += "<b>Input:</b> root = [1,0,48,null,null,12,49]<br>";
output += "<b>Output:</b> " + getMinimumDifference(root2) + "<br><br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;