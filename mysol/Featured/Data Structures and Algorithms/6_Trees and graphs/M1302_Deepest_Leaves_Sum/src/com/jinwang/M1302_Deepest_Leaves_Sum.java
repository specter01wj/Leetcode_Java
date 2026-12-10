package com.jinwang;

import java.util.LinkedList;
import java.util.Queue;

public class M1302_Deepest_Leaves_Sum {
	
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

    public int deepestLeavesSum(TreeNode root) {
        if (root == null) {
            return 0;
        }

        Queue<TreeNode> queue = new LinkedList<>();
        queue.add(root);

        int sum = 0;

        while (!queue.isEmpty()) {
            int currentLength = queue.size();
            sum = 0;

            for (int i = 0; i < currentLength; i++) {
                TreeNode node = queue.remove();
                sum += node.val;

                if (node.left != null) {
                    queue.add(node.left);
                }

                if (node.right != null) {
                    queue.add(node.right);
                }
            }
        }

        return sum;
    }

	public static void main(String[] args) {
		M1302_Deepest_Leaves_Sum solution =
                new M1302_Deepest_Leaves_Sum();

        // Example 1
        TreeNode root1 = new TreeNode(1,
                new TreeNode(2,
                        new TreeNode(4,
                                new TreeNode(7),
                                null),
                        new TreeNode(5)),
                new TreeNode(3,
                        null,
                        new TreeNode(6,
                                null,
                                new TreeNode(8))));

        System.out.println("Input: root = [1,2,3,4,5,null,6,7,null,null,null,null,8]");
        System.out.println("Output: " + solution.deepestLeavesSum(root1));

        // Example 2
        TreeNode root2 = new TreeNode(6,
                new TreeNode(7,
                        new TreeNode(2,
                                new TreeNode(9),
                                null),
                        new TreeNode(7,
                                new TreeNode(1),
                                new TreeNode(4))),
                new TreeNode(8,
                        new TreeNode(1),
                        new TreeNode(3,
                                null,
                                new TreeNode(5))));

        System.out.println("Input: root = [6,7,8,2,7,1,3,9,null,1,4,null,null,null,5]");
        System.out.println("Output: " + solution.deepestLeavesSum(root2));

        // Example 3: Single node
        TreeNode root3 = new TreeNode(1);

        System.out.println("Input: root = [1]");
        System.out.println("Output: " + solution.deepestLeavesSum(root3));

        // Example 4: Right-skewed tree
        TreeNode root4 = new TreeNode(1,
                null,
                new TreeNode(2,
                        null,
                        new TreeNode(3,
                                null,
                                new TreeNode(4))));

        System.out.println("Input: root = [1,null,2,null,3,null,4]");
        System.out.println("Output: " + solution.deepestLeavesSum(root4));

        // Example 5: Perfect binary tree
        TreeNode root5 = new TreeNode(1,
                new TreeNode(2,
                        new TreeNode(4),
                        new TreeNode(5)),
                new TreeNode(3,
                        new TreeNode(6),
                        new TreeNode(7)));

        System.out.println("Input: root = [1,2,3,4,5,6,7]");
        System.out.println("Output: " + solution.deepestLeavesSum(root5));
	}

}
