package com.jinwang;

public class M1026_Maximum_Difference_Between_Node_and_Ancestor {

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

    public int maxAncestorDiff(TreeNode root) {
        if (root == null) {
            return 0;
        }

        return dfs(root, root.val, root.val);
    }

    private int dfs(TreeNode node, int minSoFar, int maxSoFar) {
        if (node == null) {
            return maxSoFar - minSoFar;
        }

        minSoFar = Math.min(minSoFar, node.val);
        maxSoFar = Math.max(maxSoFar, node.val);

        int left = dfs(node.left, minSoFar, maxSoFar);
        int right = dfs(node.right, minSoFar, maxSoFar);

        return Math.max(left, right);
    }
	
	public static void main(String[] args) {
		M1026_Maximum_Difference_Between_Node_and_Ancestor solution =
                new M1026_Maximum_Difference_Between_Node_and_Ancestor();

        // Example 1
        TreeNode root1 = new TreeNode(8,
                new TreeNode(3,
                        new TreeNode(1),
                        new TreeNode(6,
                                new TreeNode(4),
                                new TreeNode(7))),
                new TreeNode(10,
                        null,
                        new TreeNode(14,
                                new TreeNode(13),
                                null)));

        System.out.println("Input: root = [8,3,10,1,6,null,14,null,null,4,7,13]");
        System.out.println("Output: " + solution.maxAncestorDiff(root1));

        // Example 2
        TreeNode root2 = new TreeNode(1,
                null,
                new TreeNode(2,
                        null,
                        new TreeNode(0,
                                new TreeNode(3),
                                null)));

        System.out.println("Input: root = [1,null,2,null,0,3]");
        System.out.println("Output: " + solution.maxAncestorDiff(root2));

        // Example 3: Two nodes
        TreeNode root3 = new TreeNode(5,
                new TreeNode(1),
                null);

        System.out.println("Input: root = [5,1]");
        System.out.println("Output: " + solution.maxAncestorDiff(root3));

        // Example 4: Equal values
        TreeNode root4 = new TreeNode(5,
                new TreeNode(5),
                new TreeNode(5));

        System.out.println("Input: root = [5,5,5]");
        System.out.println("Output: " + solution.maxAncestorDiff(root4));

        // Example 5: Different subtrees
        TreeNode root5 = new TreeNode(5,
                new TreeNode(1),
                new TreeNode(10));

        System.out.println("Input: root = [5,1,10]");
        System.out.println("Output: " + solution.maxAncestorDiff(root5));
	}

}
