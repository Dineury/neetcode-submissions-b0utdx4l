class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false 
        const table1 = {}
        const table2 = {}

        for(let char of s) {
            if(!(char in table1)) {
                table1[char] = 1
            } else {
                table1[char]++
            }
        }
        for(let char of t) {
             if(!(char in table2)) {
                table2[char] = 1
            } else {
                table2[char]++
            }
        }
      for(let char in table1) {
        if(!(char in table2) || table1[char] !== table2[char] ) {
            return false
        }
      }
        return true 
    }
}
