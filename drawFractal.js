/**
 * This is the class used to display fractal visualizations of each item's release date.
 * Displays one line for each year it was released before 2025
 * 
 * @class
 */
class drawFractal {
	/**
   * Constructor function used to initialize private attributes of each drawFractal object
   * @constructor
	 * @param {integer} difference - This is the difference between the item's release date and the year 2025
   */
	constructor(difference) {
		this.difference = difference;
	}
	
	/**
   * Displays the fractal.
   *
   * @returns {null}
   */
	create() {
		
		let x1 = 600;
		let y1 = 200;
		let length = 100;
		let angle = Math.floor(Math.random()*361);
		let angleRad = radians(angle);
		let x2 = x1 + cos(angleRad)*length;
		let y2 = y1 + sin(angleRad)*length;
		
		stroke(0);
		line(x1, y1, x2, y2);
		
		let newDifference = this.difference-1;
		if (newDifference != 0) {
			let tempFractal = new drawFractal(newDifference).create();
		}
		else {
			return null;
		}
	}
}