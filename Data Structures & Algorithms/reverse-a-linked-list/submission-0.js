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
     * @return {ListNode}
     */
    reverseList(head) {
        let curr = head
        if(curr === null) return null
        let next = head.next
        let prev = null
   
   while(curr !== null) {
    next = curr.next
    curr.next = prev
    prev = curr
    curr = next
    
    }
   

    return prev
    }
}
