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

function rangeSumBST(root: TreeNode | null, low: number, high: number): number {
    if (root === null) {
        return 0;
    }

    let sum = 0;

    if (low <= root.val && root.val <= high) {
        sum += root.val;
    }

    if (low < root.val) {
        sum += rangeSumBST(root.left, low, high);
    }

    if (root.val < high) {
        sum += rangeSumBST(root.right, low, high);
    }

    return sum;
};

(document.getElementById("title") as HTMLElement).innerHTML = "938. Range Sum of BST";

let output = "";

// Example 1
let root1 = new TreeNode(10);
root1.left = new TreeNode(5);
root1.right = new TreeNode(15);
root1.left.left = new TreeNode(3);
root1.left.right = new TreeNode(7);
root1.right.right = new TreeNode(18);

output += "<b>Input:</b> root = [10,5,15,3,7,null,18], low = 7, high = 15<br>";
output += "<b>Output:</b> " + rangeSumBST(root1, 7, 15) + "<br><br>";

// Example 2
let root2 = new TreeNode(10);
root2.left = new TreeNode(5);
root2.right = new TreeNode(15);
root2.left.left = new TreeNode(3);
root2.left.right = new TreeNode(7);
root2.right.left = new TreeNode(13);
root2.right.right = new TreeNode(18);
root2.left.left.left = new TreeNode(1);
root2.left.right.left = new TreeNode(6);

output += "<b>Input:</b> root = [10,5,15,3,7,13,18,1,null,6], low = 6, high = 10<br>";
output += "<b>Output:</b> " + rangeSumBST(root2, 6, 10) + "<br><br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;