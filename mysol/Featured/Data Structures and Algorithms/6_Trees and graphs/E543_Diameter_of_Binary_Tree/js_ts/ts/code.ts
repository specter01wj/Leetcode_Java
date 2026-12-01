
(document.getElementById("title") as HTMLElement).innerHTML =
    "543. Diameter of Binary Tree";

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

function diameterOfBinaryTree(root: TreeNode | null): number {
    let diameter: number = 0;

    function dfs(node: TreeNode | null): number {
        if (node === null) {
            return 0;
        }

        let left: number = dfs(node.left);
        let right: number = dfs(node.right);

        diameter = Math.max(diameter, left + right);

        return Math.max(left, right) + 1;
    }

    dfs(root);
    return diameter;
}

let output: string = "";

// Example 1
let root1: TreeNode = new TreeNode(1,
    new TreeNode(2,
        new TreeNode(4),
        new TreeNode(5)
    ),
    new TreeNode(3)
);

output += "<b>Input:</b> root = [1,2,3,4,5]<br>";
output += "<b>Output:</b> " + diameterOfBinaryTree(root1) + "<br><br>";

// Example 2
let root2: TreeNode = new TreeNode(1,
    new TreeNode(2),
    null
);

output += "<b>Input:</b> root = [1,2]<br>";
output += "<b>Output:</b> " + diameterOfBinaryTree(root2) + "<br><br>";

// Example 3
let root3: TreeNode = new TreeNode(1);

output += "<b>Input:</b> root = [1]<br>";
output += "<b>Output:</b> " + diameterOfBinaryTree(root3) + "<br><br>";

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
output += "<b>Output:</b> " + diameterOfBinaryTree(root4) + "<br><br>";

// Example 5
let root5: TreeNode = new TreeNode(1,
    new TreeNode(2,
        new TreeNode(3,
            new TreeNode(5),
            null
        ),
        new TreeNode(4,
            null,
            new TreeNode(6)
        )
    ),
    null
);

output += "<b>Input:</b> root = [1,2,null,3,4,5,null,null,6]<br>";
output += "<b>Output:</b> " + diameterOfBinaryTree(root5) + "<br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;
