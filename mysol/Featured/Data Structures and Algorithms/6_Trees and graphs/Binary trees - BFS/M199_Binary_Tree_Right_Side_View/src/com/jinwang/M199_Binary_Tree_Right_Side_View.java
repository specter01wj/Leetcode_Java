package com.jinwang;

import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;

public class M199_Binary_Tree_Right_Side_View {
	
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

    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> ans = new ArrayList<>();

        if (root == null) {
            return ans;
        }

        Queue<TreeNode> queue = new LinkedList<>();
        queue.add(root);

        while (!queue.isEmpty()) {
            int currentLength = queue.size();
            int prev = 0;

            for (int i = 0; i < currentLength; i++) {
                TreeNode node = queue.remove();
                prev = node.val;

                if (node.left != null) {
                    queue.add(node.left);
                }

                if (node.right != null) {
                    queue.add(node.right);
                }
            }

            ans.add(prev);
        }

        return ans;
    }

	public static void main(String[] args) {
		M199_Binary_Tree_Right_Side_View solution =
                new M199_Binary_Tree_Right_Side_View();

        // Example 1
        TreeNode root1 = new TreeNode(1,
                new TreeNode(2,
                        null,
                        new TreeNode(5)),
                new TreeNode(3,
                        null,
                        new TreeNode(4)));

        System.out.println("Input: root = [1,2,3,null,5,null,4]");
        System.out.println("Output: " + solution.rightSideView(root1));

        // Example 2
        TreeNode root2 = new TreeNode(1,
                new TreeNode(2,
                        new TreeNode(4,
                                new TreeNode(5),
                                null),
                        null),
                new TreeNode(3));

        System.out.println("Input: root = [1,2,3,4,null,null,null,5]");
        System.out.println("Output: " + solution.rightSideView(root2));

        // Example 3
        TreeNode root3 = new TreeNode(1,
                null,
                new TreeNode(3));

        System.out.println("Input: root = [1,null,3]");
        System.out.println("Output: " + solution.rightSideView(root3));

        // Example 4
        TreeNode root4 = null;

        System.out.println("Input: root = []");
        System.out.println("Output: " + solution.rightSideView(root4));

        // Example 5: Single node
        TreeNode root5 = new TreeNode(1);

        System.out.println("Input: root = [1]");
        System.out.println("Output: " + solution.rightSideView(root5));
	}

}
