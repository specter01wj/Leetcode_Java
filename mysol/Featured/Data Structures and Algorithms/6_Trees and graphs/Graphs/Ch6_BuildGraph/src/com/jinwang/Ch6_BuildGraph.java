package com.jinwang;

import java.util.*;

public class Ch6_BuildGraph {
	
	public Map<Integer, List<Integer>> buildGraph(int[][] edges) {
        Map<Integer, List<Integer>> graph = new HashMap<>();

        for (int[] edge : edges) {
            int x = edge[0], y = edge[1];

            if (!graph.containsKey(x)) {
                graph.put(x, new ArrayList<>());
            }

            graph.get(x).add(y);

            // Uncomment for an undirected graph
            // if (!graph.containsKey(y)) {
            //     graph.put(y, new ArrayList<>());
            // }
            // graph.get(y).add(x);
        }

        return graph;
    }

	public static void main(String[] args) {
		Ch6_BuildGraph solution = new Ch6_BuildGraph();

        int[][] edges = {{0, 1}, {1, 2}, {2, 0}, {2, 3}};

        System.out.println("Input: " + Arrays.deepToString(edges));
        System.out.println("Output: " + solution.buildGraph(edges));
	}

}
