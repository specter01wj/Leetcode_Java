
(document.getElementById("title") as HTMLElement).innerHTML =
    "1026. Maximum Difference Between Node and Ancestor";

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

function maxAncestorDiff(root: TreeNode | null): number {
    if (root === null) {
        return 0;
    }

    function dfs(node: TreeNode | null, minSoFar: number, maxSoFar: number): number {
        if (node === null) {
            return maxSoFar - minSoFar;
        }

        minSoFar = Math.min(minSoFar, node.val);
        maxSoFar = Math.max(maxSoFar, node.val);

        let left: number = dfs(node.left, minSoFar, maxSoFar);
        let right: number = dfs(node.right, minSoFar, maxSoFar);

        return Math.max(left, right);
    }

    return dfs(root, root.val, root.val);
}

let output: string = "";

// Example 1
let root1: TreeNode = new TreeNode(8,
    new TreeNode(3,
        new TreeNode(1),
        new TreeNode(6,
            new TreeNode(4),
            new TreeNode(7)
        )
    ),
    new TreeNode(10,
        null,
        new TreeNode(14,
            new TreeNode(13),
            null
        )
    )
);

output += "<b>Input:</b> root = [8,3,10,1,6,null,14,null,null,4,7,13]<br>";
output += "<b>Output:</b> " + maxAncestorDiff(root1) + "<br><br>";

// Example 2
let root2: TreeNode = new TreeNode(1,
    null,
    new TreeNode(2,
        null,
        new TreeNode(0,
            new TreeNode(3),
            null
        )
    )
);

output += "<b>Input:</b> root = [1,null,2,null,0,3]<br>";
output += "<b>Output:</b> " + maxAncestorDiff(root2) + "<br><br>";

// Example 3
let root3: TreeNode = new TreeNode(5,
    new TreeNode(1),
    null
);

output += "<b>Input:</b> root = [5,1]<br>";
output += "<b>Output:</b> " + maxAncestorDiff(root3) + "<br><br>";

// Example 4
let root4: TreeNode = new TreeNode(5,
    new TreeNode(5),
    new TreeNode(5)
);

output += "<b>Input:</b> root = [5,5,5]<br>";
output += "<b>Output:</b> " + maxAncestorDiff(root4) + "<br><br>";

// Example 5
let root5: TreeNode = new TreeNode(5,
    new TreeNode(1),
    new TreeNode(10)
);

output += "<b>Input:</b> root = [5,1,10]<br>";
output += "<b>Output:</b> " + maxAncestorDiff(root5) + "<br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;
