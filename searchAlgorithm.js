/**
 * This is the parent class of both search algorithms
 * 
 * @class
 */
class searchAlgorithm {
	/**
   * Constructor function used to initialize private attributes of each searchAlgorithm object
   * @constructor
	 * @param {array} dataSheet - This is the dataset
	 * @param {string} keyword - This is the string being searched for
   */
	constructor(dataSheet, keyword) {
		this.getArray = dataSheet;
		this.keyword = keyword;
	}
	/**
   * 
   * @returns {String} - a fail-safe message that indicates keyword is not in the dataset
   */
	search() {
		return "Not found.";
	}
}

//Comparison of search algorithms is as follows
/*

Linear search works best for small, unsorted lists. It involves examining each item consecutively in a list until the target
is found. Binary Search, on the other hand, works well for any type of sorted list. It involves divides the list in half 
for each step, and operating based on whether the target is greater than or less than the middle value. 

The best case scenario for linear search is that the target element is the first in the list. This would have a Big-Oh notation
of O(1), since it would have a constant run-time regardless of the size of the list. The worst case scenario is that the 
target element is the last in the list. The sorting algorithm would have to check every single element, with a Big-Oh notation
of O(n). The run-time would be linearly dependent on the size of the list.

For binary search, the best case scenario is that the target element is in the middle of the list. This would require only one
step and would be represented by the Big-Oh notation O(1). The worst case scenario is that the target is not in the list or is 
on either end of the list. The algorithm would need to repeatedly divide the list until only one element remains. Even in this
case, however, binary search is more efficient than linear search, with a run-time of O(logn). The list size decreases 
logarithmically, as each step cuts it in half.

In general, linear search is associated with linear time, or O(n), while binary search is associated with logarithmic time, or 
O(log n).

*/