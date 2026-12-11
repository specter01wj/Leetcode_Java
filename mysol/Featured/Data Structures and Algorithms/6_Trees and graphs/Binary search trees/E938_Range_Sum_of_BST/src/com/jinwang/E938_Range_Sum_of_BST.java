package com.jinwang;

public class E938_Range_Sum_of_BST {
	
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

    public int rangeSumBST(TreeNode root, int low, int high) {
        if (root == null) {
            return 0;
        }

        int sum = 0;

        if (low <= root.val && root.val <= high) {
            sum += root.val;
        }

        if (low < root.val) {
            sum += rangeSumBST(root.left, low, high);
        }

        if (root.val < high) {
            sum += rangeSumBST(root.right, low, high);
        }

        return sum;
    }

	public static void main(String[] args) {
		E938_Range_Sum_of_BST solution = new E938_Range_Sum_of_BST();

        // Example 1
        TreeNode root1 = new TreeNode(10);
        root1.left = new TreeNode(5);
        root1.right = new TreeNode(15);
        root1.left.left = new TreeNode(3);
        root1.left.right = new TreeNode(7);
        root1.right.right = new TreeNode(18);

        System.out.println("Input: root = [10,5,15,3,7,null,18], low = 7, high = 15");
        System.out.println("Output: " + solution.rangeSumBST(root1, 7, 15));
        System.out.println();

        // Example 2
        TreeNode root2 = new TreeNode(10);
        root2.left = new TreeNode(5);
        root2.right = new TreeNode(15);
        root2.left.left = new TreeNode(3);
        root2.left.right = new TreeNode(7);
        root2.right.left = new TreeNode(13);
        root2.right.right = new TreeNode(18);
        root2.left.left.left = new TreeNode(1);
        root2.left.right.left = new TreeNode(6);

        System.out.println("Input: root = [10,5,15,3,7,13,18,1,null,6], low = 6, high = 10");
        System.out.println("Output: " + solution.rangeSumBST(root2, 6, 10));
	}

}
