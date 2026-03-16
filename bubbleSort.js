/**
 * This is the class used to perform a bubble sort.
 * It inherits attributes from the sortAlgorithm class 
 *
 * @class
 */
class bubbleSort extends sortAlgorithm {
	/**
   * Constructor function used to initialize private attributes of each bubbleSort object.
   * @constructor
   * @param {array} arr - This is the array to be sorted
   */
	constructor(arr) {
		//uses super to inherit these private attributes from sortAlgorithm
		super(arr);
	}
	
	/**
   * Performs the sort and returns the sorted array.
   *
   * @returns {array} - the sorted array.
   */
	sort() {
		let returnArr = this.getArr;
		
		for(let i=0; i<returnArr.length; i++) {
			for (let j=0; j<returnArr.length-1; j++) {
				if (returnArr[j] < returnArr[j+1]) {
					let tempVal = returnArr[j];
					returnArr[j] = returnArr[j+1];
					returnArr[j+1] = tempVal;
				}
			}
		}
		
		return returnArr;
	}
}