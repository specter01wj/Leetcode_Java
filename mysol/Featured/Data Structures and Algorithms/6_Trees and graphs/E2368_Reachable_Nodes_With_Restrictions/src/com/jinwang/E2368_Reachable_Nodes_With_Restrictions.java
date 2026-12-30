package com.jinwang;

import java.util.ArrayList;
import java.util.List;
import java.util.Arrays;
import java.util.ArrayDeque;
import java.util.Deque;

public class E2368_Reachable_Nodes_With_Restrictions {
	
	public int reachableNodes(int n, int[][] edges, int[] restricted) {
        List<List<Integer>> graph = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        // Build the undirected graph
        for (int[] edge : edges) {
            int x = edge[0];
            int y = edge[1];

            graph.get(x).add(y);
            graph.get(y).add(x);
        }

        boolean[] seen = new boolean[n];

        // Mark restricted nodes as visited
        for (int node : restricted) {
            seen[node] = true;
        }

        // Iterative DFS
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(0);
        seen[0] = true;

        int ans = 0;

        while (!stack.isEmpty()) {
            int node = stack.pop();
            ans++;

            for (int neighbor : graph.get(node)) {
                if (!seen[neighbor]) {
                    seen[neighbor] = true;
                    stack.push(neighbor);
                }
            }
        }

        return ans;
    }

	public static void main(String[] args) {
		E2368_Reachable_Nodes_With_Restrictions solution =
                new E2368_Reachable_Nodes_With_Restrictions();

        // Example 1
        int n1 = 7;
        int[][] edges1 = {{0,1},{1,2},{3,1},{4,0},{0,5},{5,6}};
        int[] restricted1 = {4,5};

        System.out.println("Input: n = " + n1
                + ", edges = " + Arrays.deepToString(edges1)
                + ", restricted = " + Arrays.toString(restricted1));
        System.out.println("Output: "
                + solution.reachableNodes(n1, edges1, restricted1));
        System.out.println();

        // Example 2
        int n2 = 7;
        int[][] edges2 = {{0,1},{0,2},{0,5},{0,4},{3,2},{6,5}};
        int[] restricted2 = {4,2,1};

        System.out.println("Input: n = " + n2
                + ", edges = " + Arrays.deepToString(edges2)
                + ", restricted = " + Arrays.toString(restricted2));
        System.out.println("Output: "
                + solution.reachableNodes(n2, edges2, restricted2));
	}

}
