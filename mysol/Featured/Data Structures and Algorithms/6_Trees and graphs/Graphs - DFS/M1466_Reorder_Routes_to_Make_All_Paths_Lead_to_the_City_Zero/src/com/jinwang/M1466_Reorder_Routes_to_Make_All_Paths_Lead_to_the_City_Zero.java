package com.jinwang;

import java.util.*;

public class M1466_Reorder_Routes_to_Make_All_Paths_Lead_to_the_City_Zero {
	
	public int minReorder(int n, int[][] connections) {
        Map<Integer, List<int[]>> graph = new HashMap<>();

        for (int i = 0; i < n; i++) {
            graph.put(i, new ArrayList<>());
        }

        for (int[] connection : connections) {
            int x = connection[0];
            int y = connection[1];

            graph.get(x).add(new int[]{y, 1});
            graph.get(y).add(new int[]{x, 0});
        }

        boolean[] seen = new boolean[n];

        return dfs(0, graph, seen);
    }

    private int dfs(int node, Map<Integer, List<int[]>> graph, boolean[] seen) {
        seen[node] = true;
        int ans = 0;

        for (int[] edge : graph.get(node)) {
            int neighbor = edge[0];
            int cost = edge[1];

            if (!seen[neighbor]) {
                ans += cost;
                ans += dfs(neighbor, graph, seen);
            }
        }

        return ans;
    }

	public static void main(String[] args) {
		M1466_Reorder_Routes_to_Make_All_Paths_Lead_to_the_City_Zero solution =
                new M1466_Reorder_Routes_to_Make_All_Paths_Lead_to_the_City_Zero();

        // Example 1
        int n1 = 6;
        int[][] connections1 = {
                {0, 1}, {1, 3}, {2, 3}, {4, 0}, {4, 5}
        };

        System.out.println("Input: n = " + n1 + ", connections = " + Arrays.deepToString(connections1));
        System.out.println("Output: " + solution.minReorder(n1, connections1));

        // Example 2
        int n2 = 5;
        int[][] connections2 = {
                {1, 0}, {1, 2}, {3, 2}, {3, 4}
        };

        System.out.println("Input: n = " + n2 + ", connections = " + Arrays.deepToString(connections2));
        System.out.println("Output: " + solution.minReorder(n2, connections2));

        // Example 3
        int n3 = 3;
        int[][] connections3 = {
                {1, 0}, {2, 0}
        };

        System.out.println("Input: n = " + n3 + ", connections = " + Arrays.deepToString(connections3));
        System.out.println("Output: " + solution.minReorder(n3, connections3));
	}

}
