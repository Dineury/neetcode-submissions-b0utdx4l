class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
   let result = []
const wordMap = new Map()
let currentWord
  for(let word of strs) {
    currentWord = word.split('').sort().join('')
   

    if(wordMap.has(currentWord)) {
      wordMap.get(currentWord).push(word)
    } else {
      wordMap.set(currentWord, [word])
    }
  
  }

  wordMap.forEach(group => {
    result.push(group)
  })
  
 
  
  return result
}
    }



