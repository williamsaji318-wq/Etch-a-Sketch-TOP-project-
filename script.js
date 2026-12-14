const container = document.querySelector('#container');
const gridSize = document.querySelector('#gridSize');
createGrid(16);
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
        row.append(div);
    }  
    }
    squareColoring();
}

function squareColoring() {
    const square = document.querySelectorAll('.square')
    square.forEach( item => item.addEventListener('mouseenter',() => item.classList.add('marker')));
}

function resetGrid() {
    const reset = document.querySelector('#reset');
    reset.addEventListener('click', () => {
        const temp = document.querySelectorAll('.square')
        temp.forEach(item => item.classList.remove('marker'))
    })
}

resetGrid();