var minReorder = function(n, connections) {
    const graph = new Map();

    for (let i = 0; i < n; i++) {
        graph.set(i, []);
    }

    for (const [x, y] of connections) {
        graph.get(x).push([y, 1]);
        graph.get(y).push([x, 0]);
    }

    const seen = new Array(n).fill(false);

    const dfs = (node) => {
        seen[node] = true;
        let ans = 0;

        for (const [neighbor, cost] of graph.get(node)) {
            if (!seen[neighbor]) {
                ans += cost;
                ans += dfs(neighbor);
            }
        }

        return ans;
    };

    return dfs(0);
};

// Test
document.getElementById("title").innerHTML =
    "1466. Reorder Routes to Make All Paths Lead to the City Zero";

let output = "";

// Example 1
const n1 = 6;
const connections1 = [[0, 1], [1, 3], [2, 3], [4, 0], [4, 5]];

output += `<b>Input:</b> n = ${n1}, connections = ${JSON.stringify(connections1)}<br>`;
output += `<b>Output:</b> ${minReorder(n1, connections1)}<br><br>`;

// Example 2
const n2 = 5;
const connections2 = [[1, 0], [1, 2], [3, 2], [3, 4]];

output += `<b>Input:</b> n = ${n2}, connections = ${JSON.stringify(connections2)}<br>`;
output += `<b>Output:</b> ${minReorder(n2, connections2)}<br><br>`;

// Example 3
const n3 = 3;
const connections3 = [[1, 0], [2, 0]];

output += `<b>Input:</b> n = ${n3}, connections = ${JSON.stringify(connections3)}<br>`;
output += `<b>Output:</b> ${minReorder(n3, connections3)}<br><br>`;

document.getElementById("output").innerHTML = output;