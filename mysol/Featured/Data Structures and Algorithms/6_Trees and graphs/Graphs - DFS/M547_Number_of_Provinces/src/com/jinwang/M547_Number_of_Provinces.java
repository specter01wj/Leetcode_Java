package com.jinwang;

import java.util.Arrays;

public class M547_Number_of_Provinces {
	
	public int findCircleNum(int[][] isConnected) {
        int n = isConnected.length;
        boolean[] seen = new boolean[n];
        int ans = 0;

        for (int i = 0; i < n; i++) {
            if (!seen[i]) {
                ans++;
                dfs(i, isConnected, seen);
            }
        }

        return ans;
    }

    private void dfs(int node, int[][] isConnected, boolean[] seen) {
        seen[node] = true;

        for (int neighbor = 0; neighbor < isConnected.length; neighbor++) {
            if (isConnected[node][neighbor] == 1 && !seen[neighbor]) {
                dfs(neighbor, isConnected, seen);
            }
        }
    }

	public static void main(String[] args) {
		M547_Number_of_Provinces solution =
                new M547_Number_of_Provinces();

        // Example 1
        int[][] isConnected1 = {
                {1, 1, 0},
                {1, 1, 0},
                {0, 0, 1}
        };

        System.out.println("Input: " + Arrays.deepToString(isConnected1));
        System.out.println("Output: " + solution.findCircleNum(isConnected1));

        // Example 2
        int[][] isConnected2 = {
                {1, 0, 0},
                {0, 1, 0},
                {0, 0, 1}
        };

        System.out.println("Input: " + Arrays.deepToString(isConnected2));
        System.out.println("Output: " + solution.findCircleNum(isConnected2));
	}

}
