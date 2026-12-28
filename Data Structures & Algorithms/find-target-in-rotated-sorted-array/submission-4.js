class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
            console.log(nums)
    let n = nums.length;

    let left = 0;
    let right = nums.length-1;

    while (left < right){

        // console.log(left,"left",right,"right")

        let middle = Math.floor((left + right)/2)

        console.log(nums[left],"leftvalue")
        console.log(nums[right],"rightvalue")
        console.log(nums[middle],"middlevalue")

        if ( nums[middle] > nums[right]){
            // left move on
            left = middle + 1;
        }else {
            // probably find minimum
            right = middle
        }
    }
    let min_index = left;

    if(min_index == 0){
        left = 0;
        right = n-1
    } else if (target >= nums[0] && target <=  nums[min_index-1]){
        left = 0;
        right = min_index - 1;
    }else {
        left = min_index;
        right = n-1;
    }

    while (left <= right){

        let middle2 = Math.floor((left + right)/2)
        if(nums[middle2] == target ){
            return middle2
        }else if (target > nums[middle2]){ //[1,2,3,4,5,6]
            left = middle2 + 1
        } else {
            right = middle2 -1
        }
    }
    return -1
    }
}
