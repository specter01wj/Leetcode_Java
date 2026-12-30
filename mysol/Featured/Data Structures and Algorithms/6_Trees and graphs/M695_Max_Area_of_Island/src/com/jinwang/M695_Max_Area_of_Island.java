package com.jinwang;

import java.util.Arrays;

public class M695_Max_Area_of_Island {
	
	public int maxAreaOfIsland(int[][] grid) {
        int m = grid.length;
        int n = grid[0].length;
        boolean[][] seen = new boolean[m][n];
        int ans = 0;

        for (int row = 0; row < m; row++) {
            for (int col = 0; col < n; col++) {
                if (grid[row][col] == 1 && !seen[row][col]) {
                    ans = Math.max(ans, dfs(row, col, grid, seen));
                }
            }
        }

        return ans;
    }

    private int dfs(int row, int col, int[][] grid, boolean[][] seen) {
        if (row < 0 || row >= grid.length ||
                col < 0 || col >= grid[0].length ||
                grid[row][col] == 0 || seen[row][col]) {
            return 0;
        }

        seen[row][col] = true;

        int area = 1;

        area += dfs(row - 1, col, grid, seen);
        area += dfs(row + 1, col, grid, seen);
        area += dfs(row, col - 1, grid, seen);
        area += dfs(row, col + 1, grid, seen);

        return area;
    }

	public static void main(String[] args) {
		M695_Max_Area_of_Island solution =
                new M695_Max_Area_of_Island();

        // Example 1
        int[][] grid1 = {
                {0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0},
                {0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0},
                {0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0},
                {0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0},
                {0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0},
                {0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0},
                {0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0},
                {0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0}
        };

        System.out.println("Input: grid = " + Arrays.deepToString(grid1));
        System.out.println("Output: " + solution.maxAreaOfIsland(grid1));
        System.out.println();

        // Example 2
        int[][] grid2 = {{0, 0, 0, 0, 0, 0, 0, 0}};

        System.out.println("Input: grid = " + Arrays.deepToString(grid2));
        System.out.println("Output: " + solution.maxAreaOfIsland(grid2));
	}

}
