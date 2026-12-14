(document.getElementById("title") as HTMLElement).innerHTML =
    "270. Closest Binary Search Tree Value";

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

function closestValue(root: TreeNode | null, target: number): number {
    let closest: number = root!.val;

    while (root !== null) {
        const currentDiff = Math.abs(root.val - target);
        const closestDiff = Math.abs(closest - target);

        if (currentDiff < closestDiff ||
            (currentDiff === closestDiff && root.val < closest)) {
            closest = root.val;
        }

        if (target < root.val) {
            root = root.left;
        } else {
            root = root.right;
        }
    }

    return closest;
}

let output: string = "";

// Example 1
const root1: TreeNode = new TreeNode(4);
root1.left = new TreeNode(2);
root1.right = new TreeNode(5);
root1.left.left = new TreeNode(1);
root1.left.right = new TreeNode(3);

output += "<b>Input:</b> root = [4,2,5,1,3], target = 3.714286<br>";
output += "<b>Output:</b> " + closestValue(root1, 3.714286) + "<br><br>";

// Example 2
const root2: TreeNode = new TreeNode(1);

output += "<b>Input:</b> root = [1], target = 4.428571<br>";
output += "<b>Output:</b> " + closestValue(root2, 4.428571) + "<br><br>";

// Example 3
output += "<b>Input:</b> root = [4,2,5,1,3], target = 3.5<br>";
output += "<b>Output:</b> " + closestValue(root1, 3.5) + "<br><br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;