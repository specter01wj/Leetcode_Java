package com.jinwang;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Stack;

public class E1971_Find_if_Path_Exists_in_Graph {
	
	public boolean validPath(int n, int[][] edges, int source, int destination) {
        List<List<Integer>> graph = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        for (int[] edge : edges) {
            int x = edge[0], y = edge[1];
            graph.get(x).add(y);
            graph.get(y).add(x);
        }

        boolean[] seen = new boolean[n];
        Stack<Integer> stack = new Stack<>();

        stack.push(source);
        seen[source] = true;

        while (!stack.isEmpty()) {
            int node = stack.pop();

            if (node == destination) {
                return true;
            }

            for (int neighbor : graph.get(node)) {
                if (!seen[neighbor]) {
                    seen[neighbor] = true;
                    stack.push(neighbor);
                }
            }
        }

        return false;
    }

	public static void main(String[] args) {
		E1971_Find_if_Path_Exists_in_Graph solution =
                new E1971_Find_if_Path_Exists_in_Graph();

        // Example 1
        int n1 = 3;
        int[][] edges1 = {{0, 1}, {1, 2}, {2, 0}};
        int source1 = 0;
        int destination1 = 2;

        System.out.println("Input: n = " + n1
                + ", edges = " + Arrays.deepToString(edges1)
                + ", source = " + source1
                + ", destination = " + destination1);
        System.out.println("Output: "
                + solution.validPath(n1, edges1, source1, destination1));
        System.out.println();

        // Example 2
        int n2 = 6;
        int[][] edges2 = {{0, 1}, {0, 2}, {3, 5}, {5, 4}, {4, 3}};
        int source2 = 0;
        int destination2 = 5;

        System.out.println("Input: n = " + n2
                + ", edges = " + Arrays.deepToString(edges2)
                + ", source = " + source2
                + ", destination = " + destination2);
        System.out.println("Output: "
                + solution.validPath(n2, edges2, source2, destination2));
	}

}
