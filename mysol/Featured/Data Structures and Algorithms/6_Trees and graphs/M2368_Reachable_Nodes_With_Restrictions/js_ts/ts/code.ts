function reachableNodes(n: number, edges: number[][], restricted: number[]): number {
    const graph: number[][] = Array.from({ length: n }, () => []);

    // Build the undirected graph
    for (const [x, y] of edges) {
        graph[x].push(y);
        graph[y].push(x);
    }

    const seen: boolean[] = new Array(n).fill(false);

    // Mark restricted nodes as visited
    for (const node of restricted) {
        seen[node] = true;
    }

    // Iterative DFS
    const stack: number[] = [0];
    seen[0] = true;

    let ans = 0;

    while (stack.length > 0) {
        const node = stack.pop()!;
        ans++;

        for (const neighbor of graph[node]) {
            if (!seen[neighbor]) {
                seen[neighbor] = true;
                stack.push(neighbor);
            }
        }
    }

    return ans;
}

// Test
(document.getElementById("title") as HTMLElement).innerHTML =
    "2368. Reachable Nodes With Restrictions";

let output = "";

// Example 1
const n1: number = 7;
const edges1: number[][] = [[0,1],[1,2],[3,1],[4,0],[0,5],[5,6]];
const restricted1: number[] = [4,5];

output += `<b>Input:</b> n = ${n1}, edges = ${JSON.stringify(edges1)}, restricted = ${JSON.stringify(restricted1)}<br>`;
output += `<b>Output:</b> ${reachableNodes(n1, edges1, restricted1)}<br><br>`;

// Example 2
const n2: number = 7;
const edges2: number[][] = [[0,1],[0,2],[0,5],[0,4],[3,2],[6,5]];
const restricted2: number[] = [4,2,1];

output += `<b>Input:</b> n = ${n2}, edges = ${JSON.stringify(edges2)}, restricted = ${JSON.stringify(restricted2)}<br>`;
output += `<b>Output:</b> ${reachableNodes(n2, edges2, restricted2)}<br><br>`;

(document.getElementById("output") as HTMLElement).innerHTML = output;