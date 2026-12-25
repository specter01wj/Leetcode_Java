function checkPrimeFrequency(nums: number[]): boolean {
    const freq: number[] = new Array(101).fill(0);

    for (const num of nums) {
        freq[num]++;
    }

    for (const count of freq) {
        if (isPrime(count)) {
            return true;
        }
    }

    return false;
}

function isPrime(n: number): boolean {
    if (n < 2) {
        return false;
    }

    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

// Test
document.getElementById("title")!.innerHTML =
    "3591. Check if Any Element Has Prime Frequency";

let output: string = "";

// Example 1
const nums1: number[] = [1, 2, 3, 4, 5, 4];

output += `<b>Input:</b> nums = ${JSON.stringify(nums1)}<br>`;
output += `<b>Output:</b> ${checkPrimeFrequency(nums1)}<br><br>`;

// Example 2
const nums2: number[] = [1, 2, 3, 4, 5];

output += `<b>Input:</b> nums = ${JSON.stringify(nums2)}<br>`;
output += `<b>Output:</b> ${checkPrimeFrequency(nums2)}<br><br>`;

// Example 3
const nums3: number[] = [2, 2, 2, 4, 4];

output += `<b>Input:</b> nums = ${JSON.stringify(nums3)}<br>`;
output += `<b>Output:</b> ${checkPrimeFrequency(nums3)}<br><br>`;

document.getElementById("output")!.innerHTML = output;