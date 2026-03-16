/**
 * This is the parent class of both sort algorithms
 * 
 * @class
 */
class sortAlgorithm {
	/**
   * Constructor function used to initialize private attributes of each searchAlgorithm object
   * @constructor
	 * @param {array} arr - This is the array to be sorted.
   */
	constructor(arr) {
		this.getArr = arr;
	}
	/**
   * 
   * @returns {String} - a fail-safe message that indicates the array cannot be sorted
   */
	sort() {
		return "Not found.";
	}
}

//Comparison of sorting algorithms is as follows
/*

Bubble sort works best for small lists. It involves comparing two items in a list and swapping them to ensure they are in 
the proper order. This process is repeated until the list is sorted. The best case scenario for this type of algorithm is 
that the list is already sorted, in which case the algorithm will only iterate through the whole list once. This is
represented with a Big-Oh notation of O(n), since the run-time would be proportional to the size of the array. In the worst
case scenario however, the algorithm will need to complete many more iterations. This is represented by O(n^2). It is easy
to see why when examining the code; the algorithm involves a nested for loop that iterates through the whole array.

Merge sort is similar to binary search in its recursive nature. It works well for larger lists and is more efficient than 
bubble sort. For both its best and worst case scenarios, it is represented by a Big-Oh notation of O(nlogn). The algorithm
involves dividing a list into two halves and, using recursion, repeating this for each half until each divided array has 
1 element. After a division, the divided arrays are sorted and merged. Through this process, two halves can be sorted
individually before being put together. 

*/