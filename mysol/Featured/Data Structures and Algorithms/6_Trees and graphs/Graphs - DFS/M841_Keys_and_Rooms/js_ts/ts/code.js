"use strict";
function canVisitAllRooms(rooms) {
    const seen = new Set();
    const dfs = (node) => {
        seen.add(node);
        for (const neighbor of rooms[node]) {
            if (!seen.has(neighbor)) {
                dfs(neighbor);
            }
        }
    };
    dfs(0);
    return seen.size === rooms.length;
}
// Test
document.getElementById("title").innerHTML =
    "841. Keys and Rooms";
let output = "";
// Example 1
const rooms1 = [[1], [2], [3], []];
output += `<b>Input:</b> ${JSON.stringify(rooms1)}<br>`;
output += `<b>Output:</b> ${canVisitAllRooms(rooms1)}<br><br>`;
// Example 2
const rooms2 = [[1, 3], [3, 0, 1], [2], [0]];
output += `<b>Input:</b> ${JSON.stringify(rooms2)}<br>`;
output += `<b>Output:</b> ${canVisitAllRooms(rooms2)}<br><br>`;
document.getElementById("output").innerHTML = output;
