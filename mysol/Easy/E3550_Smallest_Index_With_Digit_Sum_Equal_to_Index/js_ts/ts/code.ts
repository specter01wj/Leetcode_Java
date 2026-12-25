function smallestIndex(nums: number[]): number {
    for (let i = 0; i < nums.length; i++) {
        let num = nums[i];
        let sum = 0;

        while (num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }

        if (sum === i) {
            return i;
        }
    }

    return -1;
}

// Test
(document.getElementById("title") as HTMLElement).innerHTML =
    "3550. Smallest Index With Digit Sum Equal to Index";

let output = "";

// Example 1
const nums1: number[] = [1, 3, 2];

output += `<b>Input:</b> nums = ${JSON.stringify(nums1)}<br>`;
output += `<b>Output:</b> ${smallestIndex(nums1)}<br><br>`;

// Example 2
const nums2: number[] = [1, 10, 11];

output += `<b>Input:</b> nums = ${JSON.stringify(nums2)}<br>`;
output += `<b>Output:</b> ${smallestIndex(nums2)}<br><br>`;

// Example 3
const nums3: number[] = [1, 2, 3];

output += `<b>Input:</b> nums = ${JSON.stringify(nums3)}<br>`;
output += `<b>Output:</b> ${smallestIndex(nums3)}<br><br>`;

(document.getElementById("output") as HTMLElement).innerHTML = output;