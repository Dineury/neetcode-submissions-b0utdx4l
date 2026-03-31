class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let duplicate = {}

        for(let num of nums) {
            if( !(num in duplicate)) {
           duplicate[num] = 1
            } else {
                duplicate[num]++
            }
           
        }
        for(let num in duplicate) {
            if(duplicate[num] > 1) {
                return true
            }
        }

        return false
    }
}
