class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
            let obj1={}

    for(let i=0;i<nums.length;i++){
        obj1[nums[i]] = i
    }

    for( let j=0;j<nums.length;j++){
        const key = target - nums[j]

        if(obj1[key] != undefined && obj1[key] != j){
            return [j,obj1[key]]
        }
    }
    }
}
