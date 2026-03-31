class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let anaTable = {}
        for(let char of s) {
           if(!(anaTable[char])) {
            anaTable[char] = 1 
           } else {
            anaTable[char]++
           }
        }

    for(let char of t) {
        if(anaTable[char] < 0) return false 
        if((anaTable[char])) {
          anaTable[char]--
        } else return false
    }
    for(let char in anaTable) {
        if(anaTable[char] !== 0) return false
    }
    return true 
    }
}
