function validPath(n: number, edges: number[][], source: number, destination: number): boolean {
    const graph: number[][] = Array.from({ length: n }, () => []);

    for (const [x, y] of edges) {
        graph[x].push(y);
        graph[y].push(x);
    }

    const seen: boolean[] = new Array(n).fill(false);
    const stack: number[] = [source];

    seen[source] = true;

    while (stack.length > 0) {
        const node = stack.pop()!;

        if (node === destination) {
            return true;
        }

        for (const neighbor of graph[node]) {
            if (!seen[neighbor]) {
                seen[neighbor] = true;
                stack.push(neighbor);
            }
        }
    }

    return false;
}

// Test
(document.getElementById("title") as HTMLElement).innerHTML =
    "1971. Find if Path Exists in Graph";

let output = "";

// Example 1
const n1: number = 3;
const edges1: number[][] = [[0, 1], [1, 2], [2, 0]];
const source1: number = 0;
const destination1: number = 2;

output += `<b>Input:</b> n = ${n1}, edges = ${JSON.stringify(edges1)}, source = ${source1}, destination = ${destination1}<br>`;
output += `<b>Output:</b> ${validPath(n1, edges1, source1, destination1)}<br><br>`;

// Example 2
const n2: number = 6;
const edges2: number[][] = [[0, 1], [0, 2], [3, 5], [5, 4], [4, 3]];
const source2: number = 0;
const destination2: number = 5;

output += `<b>Input:</b> n = ${n2}, edges = ${JSON.stringify(edges2)}, source = ${source2}, destination = ${destination2}<br>`;
output += `<b>Output:</b> ${validPath(n2, edges2, source2, destination2)}<br><br>`;

(document.getElementById("output") as HTMLElement).innerHTML = output;