function numIslands(grid: string[][]): number {
    const m: number = grid.length;
    const n: number = grid[0].length;
    const seen: boolean[][] = Array.from(
        { length: m }, () => new Array(n).fill(false)
    );
    let ans: number = 0;

    const dfs = (row: number, col: number): void => {
        if (row < 0 || row >= m ||
            col < 0 || col >= n ||
            grid[row][col] === '0' || seen[row][col]) {
            return;
        }

        seen[row][col] = true;

        dfs(row - 1, col);
        dfs(row + 1, col);
        dfs(row, col - 1);
        dfs(row, col + 1);
    };

    for (let row = 0; row < m; row++) {
        for (let col = 0; col < n; col++) {
            if (grid[row][col] === '1' && !seen[row][col]) {
                ans++;
                dfs(row, col);
            }
        }
    }

    return ans;
}

// Test
(document.getElementById("title") as HTMLElement).innerHTML =
    "200. Number of Islands";

let output: string = "";

// Example 1
const grid1: string[][] = [
    ["1", "1", "1", "1", "0"],
    ["1", "1", "0", "1", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "0", "0", "0"]
];

output += `<b>Input:</b> ${JSON.stringify(grid1)}<br>`;
output += `<b>Output:</b> ${numIslands(grid1)}<br><br>`;

// Example 2
const grid2: string[][] = [
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"]
];

output += `<b>Input:</b> ${JSON.stringify(grid2)}<br>`;
output += `<b>Output:</b> ${numIslands(grid2)}<br><br>`;

(document.getElementById("output") as HTMLElement).innerHTML = output;