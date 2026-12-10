package com.jinwang;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;

public class M103_Binary_Tree_Zigzag_Level_Order_Traversal {
	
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

    public List<List<Integer>> zigzagLevelOrder(TreeNode root) {
        List<List<Integer>> ans = new ArrayList<>();

        if (root == null) {
            return ans;
        }

        Queue<TreeNode> queue = new LinkedList<>();
        queue.add(root);

        boolean leftToRight = true;

        while (!queue.isEmpty()) {
            int currentLength = queue.size();
            List<Integer> currentLevel = new ArrayList<>();

            for (int i = 0; i < currentLength; i++) {
                TreeNode node = queue.remove();
                currentLevel.add(node.val);

                if (node.left != null) {
                    queue.add(node.left);
                }

                if (node.right != null) {
                    queue.add(node.right);
                }
            }

            if (!leftToRight) {
                Collections.reverse(currentLevel);
            }

            ans.add(currentLevel);
            leftToRight = !leftToRight;
        }

        return ans;
    }

	public static void main(String[] args) {
		M103_Binary_Tree_Zigzag_Level_Order_Traversal solution =
                new M103_Binary_Tree_Zigzag_Level_Order_Traversal();

        // Example 1
        TreeNode root1 = new TreeNode(3,
                new TreeNode(9),
                new TreeNode(20,
                        new TreeNode(15),
                        new TreeNode(7)));

        System.out.println("Input: root = [3,9,20,null,null,15,7]");
        System.out.println("Output: " + solution.zigzagLevelOrder(root1));

        // Example 2
        TreeNode root2 = new TreeNode(1);

        System.out.println("Input: root = [1]");
        System.out.println("Output: " + solution.zigzagLevelOrder(root2));

        // Example 3
        TreeNode root3 = null;

        System.out.println("Input: root = []");
        System.out.println("Output: " + solution.zigzagLevelOrder(root3));

        // Example 4: Perfect binary tree
        TreeNode root4 = new TreeNode(1,
                new TreeNode(2,
                        new TreeNode(4),
                        new TreeNode(5)),
                new TreeNode(3,
                        new TreeNode(6),
                        new TreeNode(7)));

        System.out.println("Input: root = [1,2,3,4,5,6,7]");
        System.out.println("Output: " + solution.zigzagLevelOrder(root4));

        // Example 5: Right-skewed tree
        TreeNode root5 = new TreeNode(1,
                null,
                new TreeNode(2,
                        null,
                        new TreeNode(3,
                                null,
                                new TreeNode(4))));

        System.out.println("Input: root = [1,null,2,null,3,null,4]");
        System.out.println("Output: " + solution.zigzagLevelOrder(root5));
	}

}
