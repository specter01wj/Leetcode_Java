package com.jinwang;

import java.util.ArrayList;
import java.util.List;

public class M1557_Minimum_Number_of_Vertices_to_Reach_All_Nodes {
	
	public List<Integer> findSmallestSetOfVertices(int n, List<List<Integer>> edges) {
        int[] indegree = new int[n];

        for (List<Integer> edge : edges) {
            indegree[edge.get(1)]++;
        }

        List<Integer> ans = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) {
                ans.add(i);
            }
        }

        return ans;
    }

	public static void main(String[] args) {
		M1557_Minimum_Number_of_Vertices_to_Reach_All_Nodes solution =
                new M1557_Minimum_Number_of_Vertices_to_Reach_All_Nodes();

        // Example 1
        int n1 = 6;
        List<List<Integer>> edges1 = List.of(
                List.of(0, 1),
                List.of(0, 2),
                List.of(2, 5),
                List.of(3, 4),
                List.of(4, 2)
        );

        System.out.println("Input: n = " + n1 + ", edges = " + edges1);
        System.out.println("Output: " + solution.findSmallestSetOfVertices(n1, edges1));
        System.out.println();

        // Example 2
        int n2 = 5;
        List<List<Integer>> edges2 = List.of(
                List.of(0, 1),
                List.of(2, 1),
                List.of(3, 1),
                List.of(1, 4),
                List.of(2, 4)
        );

        System.out.println("Input: n = " + n2 + ", edges = " + edges2);
        System.out.println("Output: " + solution.findSmallestSetOfVertices(n2, edges2));
	}

}
