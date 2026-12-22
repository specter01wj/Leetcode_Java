package com.jinwang;

import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class M841_Keys_and_Rooms {
	
	public boolean canVisitAllRooms(List<List<Integer>> rooms) {
        Set<Integer> seen = new HashSet<>();

        dfs(0, rooms, seen);

        return seen.size() == rooms.size();
    }

    private void dfs(int node, List<List<Integer>> rooms, Set<Integer> seen) {
        seen.add(node);

        for (int neighbor : rooms.get(node)) {
            if (!seen.contains(neighbor)) {
                dfs(neighbor, rooms, seen);
            }
        }
    }

	public static void main(String[] args) {
		M841_Keys_and_Rooms solution = new M841_Keys_and_Rooms();

        // Example 1
        List<List<Integer>> rooms1 = Arrays.asList(
                Arrays.asList(1),
                Arrays.asList(2),
                Arrays.asList(3),
                Arrays.asList()
        );

        System.out.println("Input: " + rooms1);
        System.out.println("Output: " + solution.canVisitAllRooms(rooms1));

        // Example 2
        List<List<Integer>> rooms2 = Arrays.asList(
                Arrays.asList(1, 3),
                Arrays.asList(3, 0, 1),
                Arrays.asList(2),
                Arrays.asList(0)
        );

        System.out.println("Input: " + rooms2);
        System.out.println("Output: " + solution.canVisitAllRooms(rooms2));
	}

}
