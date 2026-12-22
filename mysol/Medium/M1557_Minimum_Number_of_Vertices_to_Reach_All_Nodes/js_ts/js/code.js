/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var findSmallestSetOfVertices = function(n, edges) {
    const indegree = new Array(n).fill(0);

    for (const edge of edges) {
        indegree[edge[1]]++;
    }

    const ans = [];

    for (let i = 0; i < n; i++) {
        if (indegree[i] === 0) {
            ans.push(i);
        }
    }

    return ans;
};

// Test
document.getElementById("title").innerHTML =
    "1557. Minimum Number of Vertices to Reach All Nodes";

let output = "";

// Example 1
const n1 = 6;
const edges1 = [[0, 1], [0, 2], [2, 5], [3, 4], [4, 2]];

output += `<b>Input:</b> n = ${n1}, edges = ${JSON.stringify(edges1)}<br>`;
output += `<b>Output:</b> ${JSON.stringify(findSmallestSetOfVertices(n1, edges1))}<br><br>`;

// Example 2
const n2 = 5;
const edges2 = [[0, 1], [2, 1], [3, 1], [1, 4], [2, 4]];

output += `<b>Input:</b> n = ${n2}, edges = ${JSON.stringify(edges2)}<br>`;
output += `<b>Output:</b> ${JSON.stringify(findSmallestSetOfVertices(n2, edges2))}<br><br>`;

document.getElementById("output").innerHTML = output;