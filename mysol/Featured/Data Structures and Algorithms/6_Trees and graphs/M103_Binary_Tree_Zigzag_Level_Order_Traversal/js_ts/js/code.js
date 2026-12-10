
document.getElementById("title").innerHTML =
    "103. Binary Tree Zigzag Level Order Traversal";

function TreeNode(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
}

var zigzagLevelOrder = function(root) {
    let ans = [];

    if (root === null) {
        return ans;
    }

    let queue = [root];
    let leftToRight = true;

    while (queue.length > 0) {
        let nextQueue = [];
        let currentLevel = [];

        for (let node of queue) {
            currentLevel.push(node.val);

            if (node.left !== null) {
                nextQueue.push(node.left);
            }

            if (node.right !== null) {
                nextQueue.push(node.right);
            }
        }

        if (!leftToRight) {
            currentLevel.reverse();
        }

        ans.push(currentLevel);
        leftToRight = !leftToRight;
        queue = nextQueue;
    }

    return ans;
};

let output = "";

// Example 1
let root1 = new TreeNode(3,
    new TreeNode(9),
    new TreeNode(20,
        new TreeNode(15),
        new TreeNode(7)
    )
);

output += "<b>Input:</b> root = [3,9,20,null,null,15,7]<br>";
output += "<b>Output:</b> " + JSON.stringify(zigzagLevelOrder(root1)) + "<br><br>";

// Example 2
let root2 = new TreeNode(1);

output += "<b>Input:</b> root = [1]<br>";
output += "<b>Output:</b> " + JSON.stringify(zigzagLevelOrder(root2)) + "<br><br>";

// Example 3
let root3 = null;

output += "<b>Input:</b> root = []<br>";
output += "<b>Output:</b> " + JSON.stringify(zigzagLevelOrder(root3)) + "<br><br>";

// Example 4
let root4 = new TreeNode(1,
    new TreeNode(2,
        new TreeNode(4),
        new TreeNode(5)
    ),
    new TreeNode(3,
        new TreeNode(6),
        new TreeNode(7)
    )
);

output += "<b>Input:</b> root = [1,2,3,4,5,6,7]<br>";
output += "<b>Output:</b> " + JSON.stringify(zigzagLevelOrder(root4)) + "<br><br>";

// Example 5
let root5 = new TreeNode(1,
    null,
    new TreeNode(2,
        null,
        new TreeNode(3,
            null,
            new TreeNode(4)
        )
    )
);

output += "<b>Input:</b> root = [1,null,2,null,3,null,4]<br>";
output += "<b>Output:</b> " + JSON.stringify(zigzagLevelOrder(root5)) + "<br>";

document.getElementById("output").innerHTML = output;
