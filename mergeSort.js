/**
 * This is the class used to perform a merge sort.
 * It inherits attributes from the sortAlgorithm class 
 *
 * @class
 */
class mergeSort extends sortAlgorithm {
	/**
   * Constructor function used to initialize private attributes of each mergeSort object.
   * @constructor
   * @param {array} arr - This is the array to be sorted.
   */
	constructor(arr) {
		//uses super to inherit these private attributes from sortAlgorithm.
		super(arr);
	}
	
	/**
   * Performs the sort and returns the sorted array.
   *
   * @returns {array} - the sorted array.
   */
	sort() {
		//return array if it is has one or no elements
		if (this.getArr.length <= 1) {
			return this.getArr;		
		} 
		
		//divide array
		let mid = Math.floor(this.getArr.length/2);
		let left = new mergeSort(this.getArr.slice(0, mid)).sort();
		let right = new mergeSort(this.getArr.slice(mid)).sort();
		
		//merge array
		let returnArr = [];
		let leftCount = 0;
		let rightCount = 0;
		
		//compare left and right side, merge based on alphabetical/numerical order
		while (leftCount < left.length && rightCount < right.length) {
			if (left[leftCount] < right[rightCount]) {
				returnArr.push(left[leftCount]);
				leftCount ++;
			}
			else {
				returnArr.push(right[rightCount]);
				rightCount++;
			}
		}
		
		//add any left-over values
		returnArr = returnArr.concat(left.slice(leftCount));
		returnArr = returnArr.concat(right.slice(rightCount));
		
		//return merged array
		return returnArr;
		
	}
}