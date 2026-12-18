var numIslands = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const seen = Array.from({ length: m }, () => new Array(n).fill(false));
    let ans = 0;

    const dfs = (row, col) => {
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
};

// Test
document.getElementById("title").innerHTML = "200. Number of Islands";

let output = "";

// Example 1
const grid1 = [
    ["1", "1", "1", "1", "0"],
    ["1", "1", "0", "1", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "0", "0", "0"]
];

output += `<b>Input:</b> ${JSON.stringify(grid1)}<br>`;
output += `<b>Output:</b> ${numIslands(grid1)}<br><br>`;

// Example 2
const grid2 = [
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"]
];

output += `<b>Input:</b> ${JSON.stringify(grid2)}<br>`;
output += `<b>Output:</b> ${numIslands(grid2)}<br><br>`;

document.getElementById("output").innerHTML = output;