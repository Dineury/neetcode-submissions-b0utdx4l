/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head) {
     let p1 = head 
     let tail = head
  
     while(tail !== null && tail.next !== null) {
        p1 = p1.next
        tail = tail.next.next
        if(p1 === tail) return true
        
     }
        return false
    }
}
