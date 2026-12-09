
document.getElementById("title").innerHTML =
    "515. Find Largest Value in Each Tree Row";

function TreeNode(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
}

var largestValues = function(root) {
    let ans = [];

    if (root === null) {
        return ans;
    }

    let queue = [root];

    while (queue.length > 0) {
        let nextQueue = [];
        let currMax = -Infinity;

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
};

let output = "";

// Example 1
let root1 = new TreeNode(1,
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
let root2 = new TreeNode(1,
    new TreeNode(2),
    new TreeNode(3)
);

output += "<b>Input:</b> root = [1,2,3]<br>";
output += "<b>Output:</b> " + JSON.stringify(largestValues(root2)) + "<br><br>";

// Example 3
let root3 = null;

output += "<b>Input:</b> root = []<br>";
output += "<b>Output:</b> " + JSON.stringify(largestValues(root3)) + "<br><br>";

// Example 4
let root4 = new TreeNode(1);

output += "<b>Input:</b> root = [1]<br>";
output += "<b>Output:</b> " + JSON.stringify(largestValues(root4)) + "<br><br>";

// Example 5
let root5 = new TreeNode(-1,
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

document.getElementById("output").innerHTML = output;
