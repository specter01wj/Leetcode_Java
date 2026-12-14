package com.jinwang;

import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;

public class M701_Insert_Into_A_Binary_Search_Tree {
	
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

    public TreeNode insertIntoBST(TreeNode root, int val) {
        if (root == null) {
            return new TreeNode(val);
        }

        if (val < root.val) {
            root.left = insertIntoBST(root.left, val);
        } else {
            root.right = insertIntoBST(root.right, val);
        }

        return root;
    }
    
    public List<Integer> treeToList(TreeNode root) {
        List<Integer> result = new ArrayList<>();

        if (root == null) {
            return result;
        }

        Queue<TreeNode> queue = new LinkedList<>();
        queue.add(root);

        while (!queue.isEmpty()) {
            TreeNode node = queue.remove();

            if (node == null) {
                result.add(null);
            } else {
                result.add(node.val);
                queue.add(node.left);
                queue.add(node.right);
            }
        }

        while (!result.isEmpty() && result.get(result.size() - 1) == null) {
            result.remove(result.size() - 1);
        }

        return result;
    }

	public static void main(String[] args) {
		M701_Insert_Into_A_Binary_Search_Tree solution =
                new M701_Insert_Into_A_Binary_Search_Tree();

        // Example 1
        TreeNode root1 = new TreeNode(4);
        root1.left = new TreeNode(2);
        root1.right = new TreeNode(7);
        root1.left.left = new TreeNode(1);
        root1.left.right = new TreeNode(3);

        System.out.println("Input: root = [4,2,7,1,3], val = 5");
        System.out.println("Output: " +
                solution.treeToList(solution.insertIntoBST(root1, 5)));
        System.out.println();

        // Example 2
        TreeNode root2 = new TreeNode(40);
        root2.left = new TreeNode(20);
        root2.right = new TreeNode(60);
        root2.left.left = new TreeNode(10);
        root2.left.right = new TreeNode(30);
        root2.right.left = new TreeNode(50);
        root2.right.right = new TreeNode(70);

        System.out.println("Input: root = [40,20,60,10,30,50,70], val = 25");
        System.out.println("Output: " +
                solution.treeToList(solution.insertIntoBST(root2, 25)));
        System.out.println();

        // Example 3
        TreeNode root3 = new TreeNode(4);
        root3.left = new TreeNode(2);
        root3.right = new TreeNode(7);
        root3.left.left = new TreeNode(1);
        root3.left.right = new TreeNode(3);

        System.out.println("Input: root = [4,2,7,1,3,null,null,null,null,null,null], val = 5");
        System.out.println("Output: " +
                solution.treeToList(solution.insertIntoBST(root3, 5)));
        System.out.println();

        // Example 4: Empty tree
        TreeNode root4 = null;

        System.out.println("Input: root = [], val = 5");
        System.out.println("Output: " +
                solution.treeToList(solution.insertIntoBST(root4, 5)));
	}

}
