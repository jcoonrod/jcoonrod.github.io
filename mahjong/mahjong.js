//similar to cards but with tiles (.tile defined in index for now)
const board = document.getElementById("board");
const deck = shuffle(); //
var turtle = deal(deck);
const tiles = makeTiles(); // array of unicode mahjong tiles
const backup = [...deck]; // used for a replay
var myHTML = buildHTML(turtle, tiles);
repaint(myHTML);

board.addEventListener('click', function (event) { // impure click handler
	if (typeof clicked === 'undefined') {
		window.clicked = -1; // Explicitly attaches to global scope
	}
	let moved = false;
	const span = event.target.closest('span');
	moved = tryMove(turtle, span.id);
	if (moved) repaint(buildHTML(turtle,tiles));
});
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('Service Worker registered with scope:', registration.scope);
        })
        .catch((error) => {
          console.error('Service Worker registration failed:', error);
        });
    });
  }
function tryMove(turtle,x) {
	console.log("span id", x);
	const i = parseInt(x.substring(1, 2)); // row 0-7
	const j = parseInt(x.substring(3)); // column 0-13
	const m = turtle[i].length; // how long is this row?
	console.log("i", i, "j", j);
	let j0 = 0;
	while (turtle[i][j0] == -1 && j0 < m) j0++; // find first visible tile
	let m0 = m - 1;
	while (turtle[i][m0] == -1 && m0 > 0) m0--;
	console.log("j0", j0, "m0", m0);
	if (j == j0 || j == m0) {
		turtle[i][j] = -1;
		return true;
	}
	return false;
}

function repaint(x) {
	board.innerHTML = x;
}

function makeTiles() {
	const start = 0x1F000; // 🀀 (East Wind)
	const end = 0x1F02B;   // 🀫 (Mahjong Tile Back - last assigned character)
	let mytiles = [];
	for (let codePoint = start; codePoint <= end; codePoint++) {
		mytiles.push(String.fromCodePoint(codePoint));
	}
	console.log("mytiles", mytiles);
	return mytiles;
}
function deal(deck) { // 4 layers and 4 special positions
	const bases = [[12, 8, 10, 12, 12, 10, 8, 12], [6, 6, 6, 6, 6, 6], [4, 4, 4, 4], [2, 2]]; // plus 4 specials
	let myturtle=[[], [], [], [], [], [], [], [],[],[]]; // start with one layer of 8 rows
	let k = 0;
	for (let i = 0; i < 8; i++){//generate the rows
		for (let j = 0; j < bases[0][i]; j++){
			myturtle[i][j] = deck[k];
			k++;
		}
	}
	return myturtle;
}

function shuffle(){
	let deck=[];
	for (let i=0; i<144; i++) deck[i]=i;
	for (let i=0; i<144; i++) { // do lots random interchanges
		const j=Math.floor(Math.random() * 52);
		[deck[i],deck[j]]=[deck[j],deck[i]];
    }
	return deck;
}

function buildHTML(turtle,tiles) { // turn the turtule array into html
	const bases = [[12, 8, 10, 12, 12, 10, 8, 12], [6, 6, 6, 6, 6, 6], [4, 4, 4, 4], [2, 2]]; // plus 4 specials
	let myHTML = ""; // do the bottom layer
	for (let i = 0; i < 8; i++) {//generate the rows
		for (let j = 0; j < bases[0][i]; j++) {
			myHTML += buildTile(turtle, tiles, i, j,0); // new parameter for layer
		}
	}
	for (let i = 0; i < 6; i++) {
		for (let j = 0; j < 6; j++) {
			myHTML += buildTile(turtle, tiles, i, j, 1);
		}
	}
	for (let i = 0; i < 4; i++) {
		for (let j = 0; j < 4; j++) {
			myHTML += buildTile(turtle, tiles, i, j, 2);
		}
	}
	return myHTML;
}
function buildSpecials(turtle, tiles) {
//	const div1 =  "<div style='position absolute;top:";
}
function buildTile(turtle, tiles, i, j, layer) {
	const offsets = [1, 3, 2, 1, 1, 2, 3, 1];
	const colors = ['lightblue', 'lightgreen', 'white'];
	let offset = offsets[i] * 7;
	if (layer == 1) offset = 29;
	if (layer == 2) offset = 37;
	const id = "i" + i + "j" + j + "l" + layer; // defines the position
	const tile = turtle[i][j];
	if (tile == -1) return "<div></div>";
	const div = "<span id=" + id + " style='background-color:" + colors[layer] + "; position:absolute;top:" + String((i+layer) * 9 + 5 + layer) + "cqi;left:" +
		String(offset + j * 7) + "cqi;'>" + tiles[turtle[i][j]%44]+"</span>";
	return div;
}

function replay(myHTML) {
	repaint();
}
