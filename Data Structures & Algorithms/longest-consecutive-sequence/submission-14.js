class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

    let maxcount  =0 ;

    let seen = new Set(nums)

    for(let num of seen){

        let currentcount=1;
        let currentvalue= num
        if(!seen.has(currentvalue-1)){
            while(seen.has(currentvalue+1)){
                currentcount++;
                currentvalue++
            }
        }

        maxcount = Math.max(maxcount,currentcount)
    }
    return maxcount;
    }
}

