package com.jinwang;

import java.util.Arrays;

public class E3550_Smallest_Index_With_Digit_Sum_Equal_to_Index {
	
	public int smallestIndex(int[] nums) {
		for (int i = 0; i < nums.length; i++) {
			int num = nums[i];
			int sum = 0;
			
			while (num > 0) {
				sum += num % 10;
				num /= 10;
			}
			
			if (sum == i) {
				return i;
			}
		}
		
		return -1;
	}

	public static void main(String[] args) {
		E3550_Smallest_Index_With_Digit_Sum_Equal_to_Index solution =
                new E3550_Smallest_Index_With_Digit_Sum_Equal_to_Index();

        // Example 1
        int[] nums1 = {1, 3, 2};

        System.out.println("Input: nums = " + Arrays.toString(nums1));
        System.out.println("Output: " + solution.smallestIndex(nums1));
        System.out.println();

        // Example 2
        int[] nums2 = {1, 10, 11};

        System.out.println("Input: nums = " + Arrays.toString(nums2));
        System.out.println("Output: " + solution.smallestIndex(nums2));
        System.out.println();

        // Example 3
        int[] nums3 = {1, 2, 3};

        System.out.println("Input: nums = " + Arrays.toString(nums3));
        System.out.println("Output: " + solution.smallestIndex(nums3));
	}

}
