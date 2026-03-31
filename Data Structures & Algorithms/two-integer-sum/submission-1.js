class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const result = []
    const hash = {}
        for(let i = 0; i < nums.length; i++) {
           let difference = target - nums[i]
           if(!(difference in hash)) {
            hash[nums[i]] = i
           } else {
                result.push(hash[difference], i)
               break 
           }
        
        }
       
    return result
    }
}