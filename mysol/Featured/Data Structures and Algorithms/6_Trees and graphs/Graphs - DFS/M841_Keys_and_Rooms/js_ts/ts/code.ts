function minReorder(n: number, connections: number[][]): number {
    const graph = new Map<number, number[][]>();

    for (let i = 0; i < n; i++) {
        graph.set(i, []);
    }

    for (const [x, y] of connections) {
        graph.get(x)!.push([y, 1]);
        graph.get(y)!.push([x, 0]);
    }

    const seen: boolean[] = new Array(n).fill(false);

    const dfs = (node: number): number => {
        seen[node] = true;
        let ans: number = 0;

        for (const [neighbor, cost] of graph.get(node)!) {
            if (!seen[neighbor]) {
                ans += cost;
                ans += dfs(neighbor);
            }
        }

        return ans;
    };

    return dfs(0);
}

// Test
(document.getElementById("title") as HTMLElement).innerHTML =
    "1466. Reorder Routes to Make All Paths Lead to the City Zero";

let output: string = "";

// Example 1
const n1: number = 6;
const connections1: number[][] = [[0, 1], [1, 3], [2, 3], [4, 0], [4, 5]];

output += `<b>Input:</b> n = ${n1}, connections = ${JSON.stringify(connections1)}<br>`;
output += `<b>Output:</b> ${minReorder(n1, connections1)}<br><br>`;

// Example 2
const n2: number = 5;
const connections2: number[][] = [[1, 0], [1, 2], [3, 2], [3, 4]];

output += `<b>Input:</b> n = ${n2}, connections = ${JSON.stringify(connections2)}<br>`;
output += `<b>Output:</b> ${minReorder(n2, connections2)}<br><br>`;

// Example 3
const n3: number = 3;
const connections3: number[][] = [[1, 0], [2, 0]];

output += `<b>Input:</b> n = ${n3}, connections = ${JSON.stringify(connections3)}<br>`;
output += `<b>Output:</b> ${minReorder(n3, connections3)}<br><br>`;

(document.getElementById("output") as HTMLElement).innerHTML = output;