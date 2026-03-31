class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let cleanString = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()
        let reversedStr = cleanString.split('').reverse().join('')
    
    if(reversedStr === cleanString) return true 
    
  
return false 
    }
}
