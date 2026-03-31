class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const hashMap = new Map()

        for(let num of nums) {

          if(!(hashMap.has(num))) {
            hashMap.set(num, num)
            
          } else {
            return true
          }
        }
        return false
    }
}
