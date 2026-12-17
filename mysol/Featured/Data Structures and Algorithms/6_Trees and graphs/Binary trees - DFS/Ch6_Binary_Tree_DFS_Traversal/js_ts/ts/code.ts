class TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;

    constructor(
        val: number,
        left: TreeNode | null = null,
        right: TreeNode | null = null
    ) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

// Preorder: Root -> Left -> Right
function preorderDfs(node: TreeNode | null): number[] {
    if (node === null) {
        return [];
    }

    return [
        node.val,
        ...preorderDfs(node.left),
        ...preorderDfs(node.right)
    ];
}

// Inorder: Left -> Root -> Right
function inorderDfs(node: TreeNode | null): number[] {
    if (node === null) {
        return [];
    }

    return [
        ...inorderDfs(node.left),
        node.val,
        ...inorderDfs(node.right)
    ];
}

// Postorder: Left -> Right -> Root
function postorderDfs(node: TreeNode | null): number[] {
    if (node === null) {
        return [];
    }

    return [
        ...postorderDfs(node.left),
        ...postorderDfs(node.right),
        node.val
    ];
}

(document.getElementById("title") as HTMLElement).innerHTML = "Binary Tree DFS Traversal";

let output: string = "";

/*
          0
         / \
        1   2
       / \   \
      3   4   5
           \
            6
*/

const root1: TreeNode = new TreeNode(0);
root1.left = new TreeNode(1);
root1.right = new TreeNode(2);
root1.left.left = new TreeNode(3);
root1.left.right = new TreeNode(4);
root1.left.right.right = new TreeNode(6);
root1.right.right = new TreeNode(5);

output += "<b>Example 1:</b> [0,1,2,3,4,null,5,null,null,null,6]<br>";
output += "<b>Preorder:</b> " + preorderDfs(root1).join(" ") + "<br>";
output += "<b>Inorder:</b> " + inorderDfs(root1).join(" ") + "<br>";
output += "<b>Postorder:</b> " + postorderDfs(root1).join(" ") + "<br><br>";

/*
          0
         / \
        1   2
*/

const root2: TreeNode = new TreeNode(0);
root2.left = new TreeNode(1);
root2.right = new TreeNode(2);

output += "<b>Example 2:</b> [0,1,2]<br>";
output += "<b>Preorder:</b> " + preorderDfs(root2).join(" ") + "<br>";
output += "<b>Inorder:</b> " + inorderDfs(root2).join(" ") + "<br>";
output += "<b>Postorder:</b> " + postorderDfs(root2).join(" ") + "<br><br>";

// Example 3: Single node
const root3: TreeNode = new TreeNode(1);

output += "<b>Example 3:</b> [1]<br>";
output += "<b>Preorder:</b> " + preorderDfs(root3).join(" ") + "<br>";
output += "<b>Inorder:</b> " + inorderDfs(root3).join(" ") + "<br>";
output += "<b>Postorder:</b> " + postorderDfs(root3).join(" ") + "<br><br>";

// Example 4: Empty tree
const root4: TreeNode | null = null;

output += "<b>Example 4:</b> []<br>";
output += "<b>Preorder:</b> " + preorderDfs(root4).join(" ") + "<br>";
output += "<b>Inorder:</b> " + inorderDfs(root4).join(" ") + "<br>";
output += "<b>Postorder:</b> " + postorderDfs(root4).join(" ") + "<br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;
