package com.jinwang;

public class E111_Minimum_Depth_of_Binary_Tree {
	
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

    public int minDepth(TreeNode root) {
        if (root == null) {
            return 0;
        }

        if (root.left == null) {
            return minDepth(root.right) + 1;
        }

        if (root.right == null) {
            return minDepth(root.left) + 1;
        }

        int left = minDepth(root.left);
        int right = minDepth(root.right);

        return Math.min(left, right) + 1;
    }

	public static void main(String[] args) {
		E111_Minimum_Depth_of_Binary_Tree solution =
                new E111_Minimum_Depth_of_Binary_Tree();

        // Example 1
        TreeNode root1 = new TreeNode(3,
                new TreeNode(9),
                new TreeNode(20,
                        new TreeNode(15),
                        new TreeNode(7)));

        System.out.println("Input: root = [3,9,20,null,null,15,7]");
        System.out.println("Output: " + solution.minDepth(root1));

        // Example 2
        TreeNode root2 = new TreeNode(2,
                null,
                new TreeNode(3,
                        null,
                        new TreeNode(4,
                                null,
                                new TreeNode(5,
                                        null,
                                        new TreeNode(6)))));

        System.out.println("Input: root = [2,null,3,null,4,null,5,null,6]");
        System.out.println("Output: " + solution.minDepth(root2));

        // Example 3: Empty tree
        TreeNode root3 = null;

        System.out.println("Input: root = []");
        System.out.println("Output: " + solution.minDepth(root3));

        // Example 4: Single node
        TreeNode root4 = new TreeNode(1);

        System.out.println("Input: root = [1]");
        System.out.println("Output: " + solution.minDepth(root4));

        // Example 5: Left-skewed tree
        TreeNode root5 = new TreeNode(1,
                new TreeNode(2,
                        new TreeNode(3),
                        null),
                null);

        System.out.println("Input: root = [1,2,null,3]");
        System.out.println("Output: " + solution.minDepth(root5));
	}

}
