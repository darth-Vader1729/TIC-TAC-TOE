// Event delegation — fast and requires only one listener
const container = document.querySelector('.container');


// initialization
const starter = Math.trunc(Math.random()*10);
let turn = starter > 5 ? 'X' : 'O'; // initial turn set at random
const turnElement = document.getElementById("turn");
turnElement.textContent = turn;
// state matrix initialization
let state = [['_','_','_'],['_','_','_'],['_','_','_']];

function on(winner) {
  let verdict = `Winner is : ${winner}`;
  const verdictText = document.getElementById("verdictText");
  verdictText.textContent = verdict;
  document.getElementById("overlay").style.display = "block";
}

function check() {
    let win=false, winner='';
    // vertical markings
    for(let i=0; i<3; i++) {
        let x=0, o=0;
        for(let j=0; j<3; j++) {
            if(state[i][j]=='X') x++; 
            if(state[i][j]=='O') o++;
        }
        if(x==3) { win=true; winner='X'; break;}
        if(o==3) { win=true; winner='O'; break;}
    }
    // horizontal markings
    for(let j=0; !win && j<3; j++) {
        let x=0, o=0;
        for(let i=0; i<3; i++) {
            if(state[i][j]=='X') x++; 
            if(state[i][j]=='O') o++;
        }
        if(x==3) { win=true; winner='X'; break;}
        if(o==3) { win=true; winner='O'; break;}
    }
    if(state[0][0]==='X' && state[1][1]==='X' && state[2][2]==='X') { win=true; winner='X';}
    if(state[0][2]==='X' && state[1][1]==='X' && state[2][0]==='X') { win=true; winner='X';}
    if(state[0][0]==='O' && state[1][1]==='O' && state[2][2]==='O') { win=true; winner='O';}
    if(state[0][2]==='O' && state[1][1]==='O' && state[2][0]==='O') { win=true; winner='O';}
    // if(x+o==9) { win=true; winner = 'draw';}
    if(win) {
        on(winner)
    }
}

/* GAME-PLAY */



// onclick :-
container.addEventListener('click', (event) => {
  const cell = event.target.closest('.container > div');
  if (!cell) return; // clicked outside a cell
  console.log('clicked id:', cell.id);
  

  // to prevent appending/overwritting of textContent
  if(cell.textContent==='') {

    const cellText = document.createElement("span");
    console.log(cell.textContent);
    cellText.textContent = turn;
    cell.appendChild(cellText);
  

    // mark current state   
    let row = Math.floor(cell.id/3);
    let col = Math.floor(cell.id%3);
    console.log(cell.id+" "+row+" "+col);
    state[row][col] = turn;
    console.log(cell.id+" "+row+" "+col+" "+state[row][col]);
    
    check(); // check for win!

    const turnElement = document.getElementById("turn");
    
    // Change the text content
    turnElement.textContent = (turn==='X')?'O':'X';
    turn = (turn==='X')?'O':'X';
  }
});
