class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const  myMap = new Map()
    for(let i = 0; i < nums.length; i++) {
        let currentIndex = i
        let currentVal = nums[i]
 if(myMap.has(target - currentVal)) {
        const otherIndex = myMap.get(target - currentVal);
        return [otherIndex, currentIndex]
    }
    myMap.set(currentVal, currentIndex);
    }
    
   
   
    }
}
