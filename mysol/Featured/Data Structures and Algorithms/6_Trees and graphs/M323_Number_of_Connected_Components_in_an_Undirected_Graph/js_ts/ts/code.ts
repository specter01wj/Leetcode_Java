function countComponents(n: number, edges: number[][]): number {
    const graph: number[][] = Array.from({ length: n }, () => []);

    for (const [x, y] of edges) {
        graph[x].push(y);
        graph[y].push(x);
    }

    const seen: boolean[] = new Array(n).fill(false);
    let ans = 0;

    function dfs(node: number): void {
        for (const neighbor of graph[node]) {
            if (!seen[neighbor]) {
                seen[neighbor] = true;
                dfs(neighbor);
            }
        }
    }

    for (let i = 0; i < n; i++) {
        if (!seen[i]) {
            ans++;
            seen[i] = true;
            dfs(i);
        }
    }

    return ans;
}

// Test
(document.getElementById("title") as HTMLElement).innerHTML =
    "323. Number of Connected Components in an Undirected Graph";

let output = "";

// Example 1
const n1: number = 5;
const edges1: number[][] = [[0, 1], [1, 2], [3, 4]];

output += `<b>Input:</b> n = ${n1}, edges = ${JSON.stringify(edges1)}<br>`;
output += `<b>Output:</b> ${countComponents(n1, edges1)}<br><br>`;

// Example 2
const n2: number = 5;
const edges2: number[][] = [[0, 1], [1, 2], [2, 3], [3, 4]];

output += `<b>Input:</b> n = ${n2}, edges = ${JSON.stringify(edges2)}<br>`;
output += `<b>Output:</b> ${countComponents(n2, edges2)}<br><br>`;

(document.getElementById("output") as HTMLElement).innerHTML = output;