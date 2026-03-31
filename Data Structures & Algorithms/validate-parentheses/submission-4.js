class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
    const opposites = {
    '}' : '{',
    ']' : '[',
    ')' : '('
    }
    const stack = []
 for(let char of s) {
      if(!(char in opposites)) {
   stack.push(char)
       } 
       
       
            
    if((char in opposites)) {
         if(stack.length === 0) return false
         const top = stack[stack.length - 1]
        if(opposites[char] !== top) return false
         stack.pop()
    } 
           
        

     
        }
        if(stack.length === 0)  {
            return true 
        } else {
    return false 

        }
    }
}
