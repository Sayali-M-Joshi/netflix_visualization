/**
 * This is the class used to display an R-rated movie.
 * It inherits attributes from the displayMovie class 
 *
 * @class
 */
class displayMovieR extends displayMovie {
	/**
   * Constructor function used to initialize private attributes of each displayMovieR object.
   * @constructor
   * @param {array} dataSheet - The dataset
	 * @param {integer} indexVal - The index value of the item-to-be-displayed within the dataset
   */
	constructor(dataSheet, indexVal) {
		//uses super to inherit these private attributes from displayMovie
		super(dataSheet, indexVal);		
	}
	
	/**
   * Displays the movie's title, duration, and genres.
	 * Also displays a warning for the rating
   *
   * @returns {null}
   */
	display() {
		let title = this.dataSheet.getColumn("title")[this.indexVal];
		let duration = this.dataSheet.getColumn("duration")[this.indexVal];
		let genres = this.dataSheet.getColumn("listed_in")[this.indexVal];
		document.getElementById("display").innerHTML = "Duration: " + duration;
		document.getElementById("displayTwo").innerHTML = "Genre(s): " + genres;
		
		//display rating warning
		document.getElementById("warning").innerHTML = "WARNING: " + title + " is rated R.";
		fill(500);
		circle(windowWidth-500, 200, 200);
		fill(255, 0, 0);
		textSize(50);
		text("R", windowWidth-520, 220);
		
		return null;
	}
}