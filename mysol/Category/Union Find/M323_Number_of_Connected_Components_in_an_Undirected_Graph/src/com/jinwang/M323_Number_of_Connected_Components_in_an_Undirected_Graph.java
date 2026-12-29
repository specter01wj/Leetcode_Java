package com.jinwang;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class M323_Number_of_Connected_Components_in_an_Undirected_Graph {
	
	public int countComponents(int n, int[][] edges) {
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
        int ans = 0;

        for (int i = 0; i < n; i++) {
            if (!seen[i]) {
                ans++;
                seen[i] = true;
                dfs(i, graph, seen);
            }
        }

        return ans;
    }

    private void dfs(int node, List<List<Integer>> graph, boolean[] seen) {
        for (int neighbor : graph.get(node)) {
            if (!seen[neighbor]) {
                seen[neighbor] = true;
                dfs(neighbor, graph, seen);
            }
        }
    }

	public static void main(String[] args) {
		M323_Number_of_Connected_Components_in_an_Undirected_Graph solution =
                new M323_Number_of_Connected_Components_in_an_Undirected_Graph();

        // Example 1
        int n1 = 5;
        int[][] edges1 = {{0, 1}, {1, 2}, {3, 4}};

        System.out.println("Input: n = " + n1 + ", edges = " + Arrays.deepToString(edges1));
        System.out.println("Output: " + solution.countComponents(n1, edges1));
        System.out.println();

        // Example 2
        int n2 = 5;
        int[][] edges2 = {{0, 1}, {1, 2}, {2, 3}, {3, 4}};

        System.out.println("Input: n = " + n2 + ", edges = " + Arrays.deepToString(edges2));
        System.out.println("Output: " + solution.countComponents(n2, edges2));
	}

}
