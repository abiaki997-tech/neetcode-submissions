class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {

    let left = 0;
    let right = nums.length-1;

    while (left < right){

        // console.log(left,"left",right,"right")

        let middle = Math.floor((left + right)/2)

        // console.log(middle,"middlevalue")

        if ( nums[middle] > nums[right]){
            // left move on
            left = middle + 1;
        }else {
            // probably find minimum
            right = middle
        }
    }
    return nums[left]
    }
}
