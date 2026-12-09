
document.getElementById("title").innerHTML =
    "199. Binary Tree Right Side View";

function TreeNode(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
}

var rightSideView = function(root) {
    let ans = [];

    if (root === null) {
        return ans;
    }

    let queue = [root];

    while (queue.length > 0) {
        let nextQueue = [];
        let prev = 0;

        for (let node of queue) {
            prev = node.val;

            if (node.left !== null) {
                nextQueue.push(node.left);
            }

            if (node.right !== null) {
                nextQueue.push(node.right);
            }
        }

        ans.push(prev);
        queue = nextQueue;
    }

    return ans;
};

let output = "";

// Example 1
let root1 = new TreeNode(1,
    new TreeNode(2,
        null,
        new TreeNode(5)
    ),
    new TreeNode(3,
        null,
        new TreeNode(4)
    )
);

output += "<b>Input:</b> root = [1,2,3,null,5,null,4]<br>";
output += "<b>Output:</b> " + JSON.stringify(rightSideView(root1)) + "<br><br>";

// Example 2
let root2 = new TreeNode(1,
    new TreeNode(2,
        new TreeNode(4,
            new TreeNode(5),
            null
        ),
        null
    ),
    new TreeNode(3)
);

output += "<b>Input:</b> root = [1,2,3,4,null,null,null,5]<br>";
output += "<b>Output:</b> " + JSON.stringify(rightSideView(root2)) + "<br><br>";

// Example 3
let root3 = new TreeNode(1,
    null,
    new TreeNode(3)
);

output += "<b>Input:</b> root = [1,null,3]<br>";
output += "<b>Output:</b> " + JSON.stringify(rightSideView(root3)) + "<br><br>";

// Example 4
let root4 = null;

output += "<b>Input:</b> root = []<br>";
output += "<b>Output:</b> " + JSON.stringify(rightSideView(root4)) + "<br><br>";

// Example 5
let root5 = new TreeNode(1);

output += "<b>Input:</b> root = [1]<br>";
output += "<b>Output:</b> " + JSON.stringify(rightSideView(root5)) + "<br>";

document.getElementById("output").innerHTML = output;
