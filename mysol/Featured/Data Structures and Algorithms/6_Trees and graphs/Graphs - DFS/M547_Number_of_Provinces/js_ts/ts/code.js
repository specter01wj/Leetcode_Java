"use strict";
function findCircleNum(isConnected) {
    const n = isConnected.length;
    const seen = new Array(n).fill(false);
    let ans = 0;
    const dfs = (node) => {
        seen[node] = true;
        for (let neighbor = 0; neighbor < n; neighbor++) {
            if (isConnected[node][neighbor] === 1 && !seen[neighbor]) {
                dfs(neighbor);
            }
        }
    };
    for (let i = 0; i < n; i++) {
        if (!seen[i]) {
            ans++;
            dfs(i);
        }
    }
    return ans;
}
// Test
document.getElementById("title").innerHTML =
    "547. Number of Provinces";
let output = "";
// Example 1
const isConnected1 = [[1, 1, 0], [1, 1, 0], [0, 0, 1]];
output += `<b>Input:</b> ${JSON.stringify(isConnected1)}<br>`;
output += `<b>Output:</b> ${findCircleNum(isConnected1)}<br><br>`;
// Example 2
const isConnected2 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
output += `<b>Input:</b> ${JSON.stringify(isConnected2)}<br>`;
output += `<b>Output:</b> ${findCircleNum(isConnected2)}<br><br>`;
document.getElementById("output").innerHTML = output;
