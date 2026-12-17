const container = document.querySelector('#container');

createGrid(16);
gridScale();
resetGrid();


function gridScale() {
const gridSize = document.querySelector('#gridSize');
gridSize.addEventListener('click',() => {
    while (true) {
        const scale = +prompt('enter the no of squares you want on each side');
        if (scale <= 50) {
            container.replaceChildren();
            createGrid(scale);
            break;
        } else {
            alert('please enter a no that does not exceed 50');
        }
    }
})
}

function createGrid(scale) {
    
    for (let i = 0 ; i < scale ; i++) {
        const row = document.createElement('div');
        row.id = 'row'
        container.append(row);
        
        for (let j = 0 ; j < scale ; j++) {
        const div = document.createElement('div');
        div.classList.add('square');
        div.style.width = `${500/scale}px`;
        div.style.height = `${500/scale}px`;
        div.style.opacity = 1
        squareColoring(div);
        squareDarkening(div);
        row.append(div);
    }  
    }
}

function squareColoring(square) {
    square.addEventListener('mouseenter',()=> {
    const red = Math.floor((Math.random() * 256))
    const green = Math.floor((Math.random() * 256))
    const blue = Math.floor((Math.random() * 256))
    square.style.backgroundColor = `rgb(${red},${green},${blue})`;
    })
}

function resetGrid() {
    const reset = document.querySelector('#reset');
    reset.addEventListener('click', () => {
        const temp = document.querySelectorAll('.square');
        temp.forEach(item => item.style.backgroundColor = "");
        temp.forEach(item => item.style.opacity = 1);
    })
}

function squareDarkening(square) {
    square.addEventListener('mouseenter',() =>  square.style.opacity = Number(square.style.opacity) - 0.1);
}
    