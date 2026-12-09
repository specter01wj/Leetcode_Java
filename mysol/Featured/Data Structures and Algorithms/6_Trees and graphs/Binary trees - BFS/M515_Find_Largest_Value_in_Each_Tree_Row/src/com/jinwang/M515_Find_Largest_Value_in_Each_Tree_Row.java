package com.jinwang;

import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;

public class M515_Find_Largest_Value_in_Each_Tree_Row {
	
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

    public List<Integer> largestValues(TreeNode root) {
        List<Integer> ans = new ArrayList<>();

        if (root == null) {
            return ans;
        }

        Queue<TreeNode> queue = new LinkedList<>();
        queue.add(root);

        while (!queue.isEmpty()) {
            int currentLength = queue.size();
            int currMax = Integer.MIN_VALUE;

            for (int i = 0; i < currentLength; i++) {
                TreeNode node = queue.remove();
                currMax = Math.max(currMax, node.val);

                if (node.left != null) {
                    queue.add(node.left);
                }

                if (node.right != null) {
                    queue.add(node.right);
                }
            }

            ans.add(currMax);
        }

        return ans;
    }

	public static void main(String[] args) {
		M515_Find_Largest_Value_in_Each_Tree_Row solution =
                new M515_Find_Largest_Value_in_Each_Tree_Row();

        // Example 1
        TreeNode root1 = new TreeNode(1,
                new TreeNode(3,
                        new TreeNode(5),
                        new TreeNode(3)),
                new TreeNode(2,
                        null,
                        new TreeNode(9)));

        System.out.println("Input: root = [1,3,2,5,3,null,9]");
        System.out.println("Output: " + solution.largestValues(root1));

        // Example 2
        TreeNode root2 = new TreeNode(1,
                new TreeNode(2),
                new TreeNode(3));

        System.out.println("Input: root = [1,2,3]");
        System.out.println("Output: " + solution.largestValues(root2));

        // Example 3: Empty tree
        TreeNode root3 = null;

        System.out.println("Input: root = []");
        System.out.println("Output: " + solution.largestValues(root3));

        // Example 4: Single node
        TreeNode root4 = new TreeNode(1);

        System.out.println("Input: root = [1]");
        System.out.println("Output: " + solution.largestValues(root4));

        // Example 5: Negative values
        TreeNode root5 = new TreeNode(-1,
                new TreeNode(-2,
                        new TreeNode(-4),
                        new TreeNode(-5)),
                new TreeNode(-3,
                        null,
                        new TreeNode(-6)));

        System.out.println("Input: root = [-1,-2,-3,-4,-5,null,-6]");
        System.out.println("Output: " + solution.largestValues(root5));
	}

}
