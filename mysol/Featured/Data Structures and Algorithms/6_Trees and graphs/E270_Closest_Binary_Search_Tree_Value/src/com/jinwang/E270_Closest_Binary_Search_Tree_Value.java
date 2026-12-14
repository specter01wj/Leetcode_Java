package com.jinwang;

public class E270_Closest_Binary_Search_Tree_Value {
	
	public static class TreeNode {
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

    public int closestValue(TreeNode root, double target) {
        int closest = root.val;

        while (root != null) {
            double currentDiff = Math.abs(root.val - target);
            double closestDiff = Math.abs(closest - target);

            if (currentDiff < closestDiff ||
                (currentDiff == closestDiff && root.val < closest)) {
                closest = root.val;
            }

            if (target < root.val) {
                root = root.left;
            } else {
                root = root.right;
            }
        }

        return closest;
    }

	public static void main(String[] args) {
		E270_Closest_Binary_Search_Tree_Value solution =
                new E270_Closest_Binary_Search_Tree_Value();

        // Example 1
        TreeNode root1 = new TreeNode(4);
        root1.left = new TreeNode(2);
        root1.right = new TreeNode(5);
        root1.left.left = new TreeNode(1);
        root1.left.right = new TreeNode(3);

        System.out.println("Input: root = [4,2,5,1,3], target = 3.714286");
        System.out.println("Output: " + solution.closestValue(root1, 3.714286));
        System.out.println();

        // Example 2
        TreeNode root2 = new TreeNode(1);

        System.out.println("Input: root = [1], target = 4.428571");
        System.out.println("Output: " + solution.closestValue(root2, 4.428571));
        System.out.println();

        // Example 3
        System.out.println("Input: root = [4,2,5,1,3], target = 3.5");
        System.out.println("Output: " + solution.closestValue(root1, 3.5));
        System.out.println();
	}

}
