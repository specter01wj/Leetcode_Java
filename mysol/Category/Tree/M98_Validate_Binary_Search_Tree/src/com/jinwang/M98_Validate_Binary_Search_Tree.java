package com.jinwang;

public class M98_Validate_Binary_Search_Tree {
	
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

    public boolean isValidBST(TreeNode root) {
        return dfs(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean dfs(TreeNode node, long small, long large) {
        if (node == null) {
            return true;
        }

        if (small >= node.val || node.val >= large) {
            return false;
        }

        boolean left = dfs(node.left, small, node.val);
        boolean right = dfs(node.right, node.val, large);

        return left && right;
    }

	public static void main(String[] args) {
		M98_Validate_Binary_Search_Tree solution =
                new M98_Validate_Binary_Search_Tree();

        // Example 1
        TreeNode root1 = new TreeNode(2);
        root1.left = new TreeNode(1);
        root1.right = new TreeNode(3);

        System.out.println("Input: root = [2,1,3]");
        System.out.println("Output: " + solution.isValidBST(root1));
        System.out.println();

        // Example 2
        TreeNode root2 = new TreeNode(5);
        root2.left = new TreeNode(1);
        root2.right = new TreeNode(4);
        root2.right.left = new TreeNode(3);
        root2.right.right = new TreeNode(6);

        System.out.println("Input: root = [5,1,4,null,null,3,6]");
        System.out.println("Output: " + solution.isValidBST(root2));
	}

}
