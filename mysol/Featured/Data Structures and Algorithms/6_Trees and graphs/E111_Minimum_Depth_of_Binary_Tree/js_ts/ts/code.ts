
(document.getElementById("title") as HTMLElement).innerHTML =
    "111. Minimum Depth of Binary Tree";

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

function minDepth(root: TreeNode | null): number {
    if (root === null) {
        return 0;
    }

    if (root.left === null) {
        return minDepth(root.right) + 1;
    }

    if (root.right === null) {
        return minDepth(root.left) + 1;
    }

    let left: number = minDepth(root.left);
    let right: number = minDepth(root.right);

    return Math.min(left, right) + 1;
}

let output: string = "";

// Example 1
let root1: TreeNode = new TreeNode(3,
    new TreeNode(9),
    new TreeNode(20,
        new TreeNode(15),
        new TreeNode(7)
    )
);

output += "<b>Input:</b> root = [3,9,20,null,null,15,7]<br>";
output += "<b>Output:</b> " + minDepth(root1) + "<br><br>";

// Example 2
let root2: TreeNode = new TreeNode(2,
    null,
    new TreeNode(3,
        null,
        new TreeNode(4,
            null,
            new TreeNode(5,
                null,
                new TreeNode(6)
            )
        )
    )
);

output += "<b>Input:</b> root = [2,null,3,null,4,null,5,null,6]<br>";
output += "<b>Output:</b> " + minDepth(root2) + "<br><br>";

// Example 3
let root3: TreeNode | null = null;

output += "<b>Input:</b> root = []<br>";
output += "<b>Output:</b> " + minDepth(root3) + "<br><br>";

// Example 4
let root4: TreeNode = new TreeNode(1);

output += "<b>Input:</b> root = [1]<br>";
output += "<b>Output:</b> " + minDepth(root4) + "<br><br>";

// Example 5
let root5: TreeNode = new TreeNode(1,
    new TreeNode(2,
        new TreeNode(3),
        null
    ),
    null
);

output += "<b>Input:</b> root = [1,2,null,3]<br>";
output += "<b>Output:</b> " + minDepth(root5) + "<br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;
