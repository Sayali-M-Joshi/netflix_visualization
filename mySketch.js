/*
  Name:        Netflix Movies/Shows Visualization
  Purpose:     Allows user to search for a specific title or director and see a brief description.

  Author:      Sayali Joshi
  Created:     02-May-2025
  Updated:     26-May-2025
*/

/**
   * Preload function ensures dataset is loaded before the rest of the program runs.
   */
function preload() {
	spreadsheet = loadTable("netflix_titles_final.csv", "csv", "header");
}

/**
   * Setup function initializes the two input bars used in the program.
   */
function setup() {
	//initializing canvas size and background colour
	createCanvas(windowWidth, windowHeight);
	background(10000);
	
	//creating title input bar
	inputBar = createInput();
  inputBar.position(100, 750);
	
	//title search button
	button = createButton("Search by title");
	button.position(100, 770);
	button.mousePressed(titleSearch);
	
	//director search input bar
	directorBar = createInput();
  directorBar.position(100, 800);
	
	//director search button
	directorButton = createButton("Search by director");
	directorButton.position(100, 820);
	directorButton.mousePressed(directorSearch);
}

/**
   * This function runs when the user searches for a title.
   * It creates an instance of the binarySearch class to search for the title, and displays details with a display___ (ie displayMovie) class.
   */
function titleSearch() {
	background(10000);
	document.getElementById("display").innerHTML = "";
	document.getElementById("displayTwo").innerHTML = "";
	document.getElementById("warning").innerHTML = "";
	//initializing the spreadsheet column and input bar value
	let column = spreadsheet.getColumn("title");
	let keyword = inputBar.value();
	
	//prints the syllables of the keyword using RiTa
	let syllables = RiTa.syllables(keyword);
	print(keyword + " has the following syllables: " + syllables);
	
	//creates instance of the binarySearch class to search for the title and obtain an index value
	let arrayVal = new binarySearch(column, keyword, 0, column.length).search();

	//proceeds with display based on arrayVal
	if (arrayVal == "Not found") {
		document.getElementById("synopsis").innerHTML = "Title not found.";
	}
	else {
		//displays summary
		let summary = spreadsheet.getColumn("description")[arrayVal];
		document.getElementById("synopsis").innerHTML = summary;
		
		//determines type and rating of title
		let type = spreadsheet.getColumn("type")[arrayVal];
		let rating = spreadsheet.getColumn("rating")[arrayVal];

		//displays based on type, then rating
		if (type == "Movie") {
			if (rating == "R") {
				//creates instance of the displayMovieR class to display an R-rated movie
				let currItem = new displayMovieR(spreadsheet, arrayVal);
				currItem.display();
			}
			else {
				//creates instance of the displayMovie class to display any other rated movie
				let currItem = new displayMovie(spreadsheet, arrayVal);
				currItem.display();
			}
		}
		else if (type == "TV Show") {
			//creates instance of the displayTVShow class to display a tv show
			let currItem = new displayTVShow(spreadsheet, arrayVal);
			currItem.display();
		}
		else {
			//fail safe in case an error occurs
			print("Oh no. An error has occured.");
		} 
		
		//creates instance of drawFractal class to draw a fractal based on release date
		let releaseDate = spreadsheet.getColumn("release_year")[arrayVal];
		let difference = 2025-releaseDate;
		let fractal = new drawFractal(difference).create();
	}
}

/**
   * This function runs when the user searches for a director.
   * It creates an instance of the linearSearch class to search for director, and displays each of the director's projects.
   */
function directorSearch() {
	//initializing specific columns, and the value of the director search input bar
	let column = spreadsheet.getColumn("director");
	let titles = spreadsheet.getColumn("title");
	let keyword = directorBar.value();
	
	//creating an array of all the index values of movies affiliated with the director
	let indexValArr = new linearSearch(column, keyword).search();
	
	//display depending on indexValArr
	if (indexValArr == "Not found") {
		document.getElementById("titles").innerHTML = "Director not found.";
	}
	else {
		//displays each of the director's projects by title
		let itemArr = [];

		for(let i=0; i<indexValArr.length; i++) {
			let currTitle = titles[indexValArr[i]];
			itemArr.push(currTitle);
		}
	
		//randomize element order in list
		let max = itemArr.length;
		let randomArr = [];
		while (itemArr.length>0) {
			let randNum = Math.floor(Math.random()*itemArr.length);
			let currItem = itemArr[randNum];
			randomArr.push(currItem);
			itemArr.splice(randNum, 1);
		}
		
		//display all the items
		let itemString = randomArr.join(", ");
		document.getElementById("titles").innerHTML = itemString;
		
		//sort titles alphabetically button
		alphaButton = createButton("Arrange Alphabetically");
		alphaButton.position(100, 920);
		alphaButton.mousePressed(() =>alphaArrange(randomArr));
		
		//sort titles in reverse alphabetical order button
		reverseButton= createButton("Reverse Arrange");
		reverseButton.position(100, 950);
		reverseButton.mousePressed(() =>reverseArrange(randomArr));
		
	}
}

/**
   * This function runs when the user wants to sort the string of titles in aphabetical order.
   * It creates an instance of the mergeSort class to sort the array, and displays each of the director's projects.
   */
function alphaArrange(randomArr) {
		//sort items alphabetically using mergeSort and display
		let alphaOrder = new mergeSort(randomArr).sort();
		let alphaString = alphaOrder.join(", ");
		document.getElementById("titles").innerHTML = alphaString;
}

/**
   * This function runs when the user wants to sort the string of titles in reverse aphabetical order.
   * It creates an instance of the bubbleSort class to sort the array, and displays each of the director's projects.
   */
function reverseArrange(randomArr) {
		//sort items in reverse alphabetical order using bubbleSort, and display
		let reverseOrder = new bubbleSort(randomArr).sort();
		let reverseString = reverseOrder.join(", ");
		document.getElementById("titles").innerHTML = reverseString;
}