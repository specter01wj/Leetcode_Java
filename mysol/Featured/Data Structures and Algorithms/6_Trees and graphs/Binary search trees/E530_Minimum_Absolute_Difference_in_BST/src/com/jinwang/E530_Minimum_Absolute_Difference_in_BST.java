package com.jinwang;

import java.util.ArrayList;
import java.util.List;

public class E530_Minimum_Absolute_Difference_in_BST {
	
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

    public int getMinimumDifference(TreeNode root) {
        List<Integer> values = new ArrayList<>();
        inorderDfs(root, values);

        int minDiff = Integer.MAX_VALUE;

        for (int i = 1; i < values.size(); i++) {
            minDiff = Math.min(minDiff, values.get(i) - values.get(i - 1));
        }

        return minDiff;
    }

    private void inorderDfs(TreeNode node, List<Integer> values) {
        if (node == null) {
            return;
        }

        inorderDfs(node.left, values);
        values.add(node.val);
        inorderDfs(node.right, values);
    }

	public static void main(String[] args) {
		E530_Minimum_Absolute_Difference_in_BST solution =
                new E530_Minimum_Absolute_Difference_in_BST();

        // Example 1
        TreeNode root1 = new TreeNode(4);
        root1.left = new TreeNode(2);
        root1.right = new TreeNode(6);
        root1.left.left = new TreeNode(1);
        root1.left.right = new TreeNode(3);

        System.out.println("Input: root = [4,2,6,1,3]");
        System.out.println("Output: " + solution.getMinimumDifference(root1));
        System.out.println();

        // Example 2
        TreeNode root2 = new TreeNode(1);
        root2.left = new TreeNode(0);
        root2.right = new TreeNode(48);
        root2.right.left = new TreeNode(12);
        root2.right.right = new TreeNode(49);

        System.out.println("Input: root = [1,0,48,null,null,12,49]");
        System.out.println("Output: " + solution.getMinimumDifference(root2));
	}

}
