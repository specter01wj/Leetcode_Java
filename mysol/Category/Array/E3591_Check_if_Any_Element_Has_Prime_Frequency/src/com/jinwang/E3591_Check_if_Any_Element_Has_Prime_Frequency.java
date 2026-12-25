package com.jinwang;

import java.util.Arrays;

public class E3591_Check_if_Any_Element_Has_Prime_Frequency {
	
	public boolean checkPrimeFrequency(int[] nums) {
		int[] freq = new int[101];
		
		for (int num : nums) {
			freq[num]++;
		}
		
		for (int count : freq) {
			if (isPrime(count)) {
				return true;
			}
		}
		
		return false;
	}
	
	private boolean isPrime(int n) {
        if (n < 2) {
            return false;
        }

        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                return false;
            }
        }

        return true;
    }

	public static void main(String[] args) {
		E3591_Check_if_Any_Element_Has_Prime_Frequency sol =
                new E3591_Check_if_Any_Element_Has_Prime_Frequency();

        // Example 1
        int[] nums1 = {1, 2, 3, 4, 5, 4};
        System.out.println("Input: nums = " + Arrays.toString(nums1));
        System.out.println("Output: " + sol.checkPrimeFrequency(nums1));

        // Example 2
        int[] nums2 = {1, 2, 3, 4, 5};
        System.out.println("Input: nums = " + Arrays.toString(nums2));
        System.out.println("Output: " + sol.checkPrimeFrequency(nums2));

        // Example 3
        int[] nums3 = {2, 2, 2, 4, 4};
        System.out.println("Input: nums = " + Arrays.toString(nums3));
        System.out.println("Output: " + sol.checkPrimeFrequency(nums3));
	}

}
