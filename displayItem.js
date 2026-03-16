/**
 * This is the parent class of each display class
 * 
 * @class
 */
class displayItem {
	/**
   * Constructor function used to initialize private attributes of each displayItem object.
   * @constructor
	 * @param {array} dataSheet - The dataset
	 * @param {integer} indexVal - The index value of the item-to-be-displayed within the dataset
   */
	constructor(dataSheet, indexVal) {
		this.dataSheet = dataSheet;
		this.indexVal = indexVal;
	}
	/**
   * 
   * @returns {String} - a fail-safe message that indicates the item cannot be displayed
   */
	display() {
		return "Not found.";
	}
}