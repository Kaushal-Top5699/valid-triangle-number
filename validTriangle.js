const triangleNumber = (nums) => {
    let numsS = nums.sort((a, b) => a - b)
    let count = 0
    for (let i = numsS.length - 1; i > 0; i--) {
        let left = 0
        let right = i - 1
        while (left < right) {
            if (numsS[left] + numsS[right] > numsS[i]) {
                count += right - left
                right -= 1
            } else left += 1
        }
    }
    return count
}

let n = [4, 2, 3, 4]
console.log(triangleNumber(n))