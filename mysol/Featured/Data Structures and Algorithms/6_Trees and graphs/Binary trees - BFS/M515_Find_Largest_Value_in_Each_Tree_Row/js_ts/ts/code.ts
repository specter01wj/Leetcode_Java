
(document.getElementById("title") as HTMLElement).innerHTML =
    "515. Find Largest Value in Each Tree Row";

class TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;

    constructor(
        val: number = 0,
        left: TreeNode | null = null,
        right: TreeNode | null = null
    ) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function largestValues(root: TreeNode | null): number[] {
    let ans: number[] = [];

    if (root === null) {
        return ans;
    }

    let queue: TreeNode[] = [root];

    while (queue.length > 0) {
        let nextQueue: TreeNode[] = [];
        let currMax: number = -Infinity;

        for (let node of queue) {
            currMax = Math.max(currMax, node.val);

            if (node.left !== null) {
                nextQueue.push(node.left);
            }

            if (node.right !== null) {
                nextQueue.push(node.right);
            }
        }

        ans.push(currMax);
        queue = nextQueue;
    }

    return ans;
}

let output: string = "";

// Example 1
let root1: TreeNode = new TreeNode(1,
    new TreeNode(3,
        new TreeNode(5),
        new TreeNode(3)
    ),
    new TreeNode(2,
        null,
        new TreeNode(9)
    )
);

output += "<b>Input:</b> root = [1,3,2,5,3,null,9]<br>";
output += "<b>Output:</b> " + JSON.stringify(largestValues(root1)) + "<br><br>";

// Example 2
let root2: TreeNode = new TreeNode(1,
    new TreeNode(2),
    new TreeNode(3)
);

output += "<b>Input:</b> root = [1,2,3]<br>";
output += "<b>Output:</b> " + JSON.stringify(largestValues(root2)) + "<br><br>";

// Example 3
let root3: TreeNode | null = null;

output += "<b>Input:</b> root = []<br>";
output += "<b>Output:</b> " + JSON.stringify(largestValues(root3)) + "<br><br>";

// Example 4
let root4: TreeNode = new TreeNode(1);

output += "<b>Input:</b> root = [1]<br>";
output += "<b>Output:</b> " + JSON.stringify(largestValues(root4)) + "<br><br>";

// Example 5
let root5: TreeNode = new TreeNode(-1,
    new TreeNode(-2,
        new TreeNode(-4),
        new TreeNode(-5)
    ),
    new TreeNode(-3,
        null,
        new TreeNode(-6)
    )
);

output += "<b>Input:</b> root = [-1,-2,-3,-4,-5,null,-6]<br>";
output += "<b>Output:</b> " + JSON.stringify(largestValues(root5)) + "<br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;
