package com.jinwang;

import java.util.Arrays;

public class M200_Number_of_Islands {
	
	public int numIslands(char[][] grid) {
        int m = grid.length;
        int n = grid[0].length;
        boolean[][] seen = new boolean[m][n];
        int ans = 0;

        for (int row = 0; row < m; row++) {
            for (int col = 0; col < n; col++) {
                if (grid[row][col] == '1' && !seen[row][col]) {
                    ans++;
                    dfs(row, col, grid, seen);
                }
            }
        }

        return ans;
    }

    private void dfs(int row, int col, char[][] grid, boolean[][] seen) {
        if (row < 0 || row >= grid.length ||
                col < 0 || col >= grid[0].length ||
                grid[row][col] == '0' || seen[row][col]) {
            return;
        }

        seen[row][col] = true;

        dfs(row - 1, col, grid, seen);
        dfs(row + 1, col, grid, seen);
        dfs(row, col - 1, grid, seen);
        dfs(row, col + 1, grid, seen);
    }

	public static void main(String[] args) {
		M200_Number_of_Islands solution =
                new M200_Number_of_Islands();

        // Example 1
        char[][] grid1 = {
                {'1', '1', '1', '1', '0'},
                {'1', '1', '0', '1', '0'},
                {'1', '1', '0', '0', '0'},
                {'0', '0', '0', '0', '0'}
        };

        System.out.println("Input: " + Arrays.deepToString(grid1));
        System.out.println("Output: " + solution.numIslands(grid1));

        // Example 2
        char[][] grid2 = {
                {'1', '1', '0', '0', '0'},
                {'1', '1', '0', '0', '0'},
                {'0', '0', '1', '0', '0'},
                {'0', '0', '0', '1', '1'}
        };

        System.out.println("Input: " + Arrays.deepToString(grid2));
        System.out.println("Output: " + solution.numIslands(grid2));
	}

}
