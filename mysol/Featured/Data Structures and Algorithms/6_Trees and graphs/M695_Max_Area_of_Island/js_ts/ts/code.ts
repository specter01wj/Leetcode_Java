function maxAreaOfIsland(grid: number[][]): number {
    const m = grid.length;
    const n = grid[0].length;
    const seen: boolean[][] = Array.from({ length: m }, () => new Array(n).fill(false));
    let ans = 0;

    function dfs(row: number, col: number): number {
        if (row < 0 || row >= m ||
            col < 0 || col >= n ||
            grid[row][col] === 0 || seen[row][col]) {
            return 0;
        }

        seen[row][col] = true;

        let area = 1;

        area += dfs(row - 1, col);
        area += dfs(row + 1, col);
        area += dfs(row, col - 1);
        area += dfs(row, col + 1);

        return area;
    }

    for (let row = 0; row < m; row++) {
        for (let col = 0; col < n; col++) {
            if (grid[row][col] === 1 && !seen[row][col]) {
                ans = Math.max(ans, dfs(row, col));
            }
        }
    }

    return ans;
}

// Test
(document.getElementById("title") as HTMLElement).innerHTML =
    "695. Max Area of Island";

let output = "";

// Example 1
const grid1: number[][] = [
    [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
    [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0],
    [0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0]
];

output += `<b>Input:</b> grid = ${JSON.stringify(grid1)}<br>`;
output += `<b>Output:</b> ${maxAreaOfIsland(grid1)}<br><br>`;

// Example 2
const grid2: number[][] = [[0, 0, 0, 0, 0, 0, 0, 0]];

output += `<b>Input:</b> grid = ${JSON.stringify(grid2)}<br>`;
output += `<b>Output:</b> ${maxAreaOfIsland(grid2)}<br><br>`;

(document.getElementById("output") as HTMLElement).innerHTML = output;