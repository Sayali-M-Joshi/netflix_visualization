/**
 * This is the class used to perform a binary search.
 * It inherits attributes from the searchAlgorithm class 
 *
 * @class
 */
class binarySearch extends searchAlgorithm {
	/**
   * Constructor function used to initialize private attributes of each binarySearch object.
   * @constructor
   * @param {array} dataSheet - This is the dataset
	 * @param {string} keyword - This is the string being searched for
	 * @param {integer} min - This is the minimum index value
	 * @param {integer} max - This is the maximum index value
   */
	constructor(dataSheet, keyword, min, max) {
		//uses super to inherit these private attributes from searchAlgorithm
		super(dataSheet, keyword);
		this.min = min;
		this.max = max;
		this.mid = Math.floor((this.min+this.max)/2);
	}
	
	/**
   * Performs the search and returns the index value of the desired item.
   *
   * @returns {integer} - the index value that corresponds with the item.
   */
	search() {
		if (this.getArray.includes(this.keyword) == false) {
			return "Not found";
		}
		if (this.getArray[this.mid] == this.keyword) {
			return this.mid;
		}
		else if (this.getArray[this.mid] < this.keyword) {
			let tempObj = new binarySearch(this.getArray, this.keyword, this.mid, this.max).search();
			return tempObj;
		}
		else if (this.getArray[this.mid] > this.keyword) {
			let tempObj = new binarySearch(this.getArray, this.keyword, this.min, this.mid).search();
			return tempObj;
		}
		else {
			return "Something went wrong.";
		}
	}
}