package com.jinwang;

public class E543_Diameter_of_Binary_Tree {

	static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;

        TreeNode() {}

        TreeNode(int val) {
            this.val = val;
        }

        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    private int diameter;

    public int diameterOfBinaryTree(TreeNode root) {
        diameter = 0;
        dfs(root);
        return diameter;
    }

    private int dfs(TreeNode node) {
        if (node == null) {
            return 0;
        }

        int left = dfs(node.left);
        int right = dfs(node.right);

        diameter = Math.max(diameter, left + right);

        return Math.max(left, right) + 1;
    }
	
	public static void main(String[] args) {
		E543_Diameter_of_Binary_Tree solution =
                new E543_Diameter_of_Binary_Tree();

        // Example 1
        TreeNode root1 = new TreeNode(1,
                new TreeNode(2,
                        new TreeNode(4),
                        new TreeNode(5)),
                new TreeNode(3));

        System.out.println("Input: root = [1,2,3,4,5]");
        System.out.println("Output: " + solution.diameterOfBinaryTree(root1));

        // Example 2
        TreeNode root2 = new TreeNode(1,
                new TreeNode(2),
                null);

        System.out.println("Input: root = [1,2]");
        System.out.println("Output: " + solution.diameterOfBinaryTree(root2));

        // Example 3: Single node
        TreeNode root3 = new TreeNode(1);

        System.out.println("Input: root = [1]");
        System.out.println("Output: " + solution.diameterOfBinaryTree(root3));

        // Example 4: Right-skewed tree
        TreeNode root4 = new TreeNode(1,
                null,
                new TreeNode(2,
                        null,
                        new TreeNode(3,
                                null,
                                new TreeNode(4))));

        System.out.println("Input: root = [1,null,2,null,3,null,4]");
        System.out.println("Output: " + solution.diameterOfBinaryTree(root4));

        // Example 5: Diameter does not pass through the root
        TreeNode root5 = new TreeNode(1,
                new TreeNode(2,
                        new TreeNode(3,
                                new TreeNode(5),
                                null),
                        new TreeNode(4,
                                null,
                                new TreeNode(6))),
                null);

        System.out.println("Input: root = [1,2,null,3,4,5,null,null,6]");
        System.out.println("Output: " + solution.diameterOfBinaryTree(root5));
	}

}
