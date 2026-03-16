/**
 * This is the class used to perform a linear search.
 * It inherits attributes from the searchAlgorithm class 
 *
 * @class
 */
class linearSearch extends searchAlgorithm {
	/**
   * Constructor function used to initialize private attributes of each linearSearch object.
   * @constructor
   * @param {array} dataSheet - This is the dataset
	 * @param {string} keyword - This is the string being searched for
   */
	constructor(dataSheet, keyword) {
		//uses super to inherit these private attributes from searchAlgorithm
		super(dataSheet, keyword);
	}
	
	/**
   * Performs the search and returns an array of all the index values corresponding with the keyword
   *
   * @returns {array} - the index value array
   */
	search() {
		let itemArr = []
		//iterates through this.getArray and to find all the index values corresponding with the keyword
		for (let i=0; i<this.getArray.length; i++) {
			let tempItem = this.getArray[i];
			if (tempItem == this.keyword) {
				itemArr.push(i);
			}
		}
		
		if (itemArr.length>0) {
			return itemArr;
		}
		else {
			return "Not found";
		}		
	}
}