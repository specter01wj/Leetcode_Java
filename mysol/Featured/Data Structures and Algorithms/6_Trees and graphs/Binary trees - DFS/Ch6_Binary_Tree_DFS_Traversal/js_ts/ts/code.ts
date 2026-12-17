function buildGraph(edges: number[][]): Map<number, number[]> {
    const graph = new Map<number, number[]>();

    for (const [x, y] of edges) {
        if (!graph.has(x)) {
            graph.set(x, []);
        }

        graph.get(x)!.push(y);

        // Uncomment for an undirected graph
        // if (!graph.has(y)) {
        //     graph.set(y, []);
        // }
        // graph.get(y)!.push(x);
    }

    return graph;
}

(document.getElementById("title") as HTMLElement).innerHTML = "Build Graph";

let output: string = "";

const edges: number[][] = [[0, 1], [1, 2], [2, 0], [2, 3]];

output += "<b>Input:</b> " + JSON.stringify(edges) + "<br>";
output += "<b>Output:</b> " + JSON.stringify(Object.fromEntries(buildGraph(edges))) + "<br>";

(document.getElementById("output") as HTMLElement).innerHTML = output;
