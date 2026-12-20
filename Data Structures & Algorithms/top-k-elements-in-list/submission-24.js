class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

    let map = new Map();

    for(let num of nums){
        map.set(num,(map.get(num)||0)+1);
    }

    // console.log(Array.from(map.entries()))

    let map_entries = Array.from(map.entries());

    map_entries.sort((a,b)=>{
        return b[1]-a[1]
    });

    let result=[]
    for(let i=0;i<k;i++){
        result.push(map_entries[[i]][0])
    }
    return result
    }
}
