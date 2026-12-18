function findCircleNum(isConnected: number[][]): number {
    const n: number = isConnected.length;
    const seen: boolean[] = new Array(n).fill(false);
    let ans: number = 0;

    const dfs = (node: number): void => {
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
(document.getElementById("title") as HTMLElement).innerHTML =
    "547. Number of Provinces";

let output: string = "";

// Example 1
const isConnected1: number[][] = [[1, 1, 0], [1, 1, 0], [0, 0, 1]];

output += `<b>Input:</b> ${JSON.stringify(isConnected1)}<br>`;
output += `<b>Output:</b> ${findCircleNum(isConnected1)}<br><br>`;

// Example 2
const isConnected2: number[][] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

output += `<b>Input:</b> ${JSON.stringify(isConnected2)}<br>`;
output += `<b>Output:</b> ${findCircleNum(isConnected2)}<br><br>`;

(document.getElementById("output") as HTMLElement).innerHTML = output;