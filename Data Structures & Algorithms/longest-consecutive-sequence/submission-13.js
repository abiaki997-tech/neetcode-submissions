class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

    let maxcount=0;
    let obj1={};
    for(let i=0;i<nums.length;i++){
        obj1[nums[i]] = true
    }

    for(let j=0;j<nums.length;j++){
        // let target = nums[j] + 1
        let currentcount = 1;
        if(!obj1[nums[j]-1]){
                    let value = nums[j]
        while(obj1[value+1]){
            currentcount++;
             value ++;
        }
        }


        maxcount = Math.max(maxcount,currentcount)
    }
    return maxcount
    }
}

