
(document.getElementById("title") as HTMLElement).innerHTML =
    "1302. Deepest Leaves Sum";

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

function deepestLeavesSum(root: TreeNode | null): number {
    if (root === null) {
        return 0;
    }

    let queue: TreeNode[] = [root];
    let sum: number = 0;

    while (queue.length > 0) {
        let nextQueue: TreeNode[] = [];
        sum = 0;

        for (let node of queue) {
            sum += node.val;

            if (node.left !== null) {
                nextQueue.push(node.left);
            }

            if (node.right !== null) {
                nextQueue.push(node.right);
            }
        }

        queue = nextQueue;
    }

    return sum;
}

let output: string = "";

// Example 1
let root1: TreeNode = new TreeNode(1,
    new TreeNode(2,
        new TreeNode(4,
            new TreeNode(7),
            null
        ),
        new TreeNode(5)
    ),
    new TreeNode(3,
        null,
        new TreeNode(6,
            null,
            new TreeNode(8)
        )
    )
);

output += "<b>Input:</b> root = [1,2,3,4,5,null,6,7,null,null,null,null,8]<br>";
output += "<b>Output:</b> " + deepestLeavesSum(root1) + "<br><br>";

// Example 2
let root2: TreeNode = new TreeNode(6,
    new TreeNode(7,
        new TreeNode(2,
            new TreeNode(9),
            null
        ),
        new TreeNode(7,
            new TreeNode(1),
            new TreeNode(4)
        )
    ),
    new TreeNode(8,
        new TreeNode(1),
        new TreeNode(3,
            null,
            new TreeNode(5)
        )
    )
);

output += "<b>Input:</b> root = [6,7,8,2,7,1,3,9,null,1,4,null,null,null,5]<br>";
output += "<b>Output:</b> " + deepestLeavesSum(root2) + "<br><br>";

// Example 3
let root3: TreeNode = new TreeNode(1);

output += "<b>Input:</b> root = [1]<br>";
output += "<b>Output:</b> " + deepestLeavesSum(root3) + "<br><br>";

// Example 4
let root4: TreeNode = new TreeNode(1,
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
output += "<b>Output:</b> " + deepestLeavesSum(root4) + "<br><br>";

// Example 5
let root5: TreeNode = new TreeNode(1,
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
output += "<b>Output:</b> " + deepestLeavesSum(root5) + "<br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;
