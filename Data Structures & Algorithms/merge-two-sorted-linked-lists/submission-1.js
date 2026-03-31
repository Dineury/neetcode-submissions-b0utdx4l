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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
    let p1 = list1
    let p2 = list2
    let dummy = new ListNode()
    let tail = dummy
       if(list1 === null) return list2 
       if(list2 === null) return list1
    
       
    while(p1 !== null && p2 !== null) {
        if(p1.val < p2.val) {
            tail.next = p1
            tail = tail.next
            p1 = p1.next

        } else {
            tail.next = p2
            tail = tail.next
            p2 = p2.next
        }
    }
    tail.next = p1 !== null ? p1 : p2
    return dummy.next
    }
}
