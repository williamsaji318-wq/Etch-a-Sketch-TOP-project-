const container = document.querySelector('#container');

function createGrid() {
    
    for (let i = 0 ; i < 16 ; i++) {
        const row = document.createElement('div');
        row.id = 'row'
        container.append(row);
        
        for (let i = 0 ; i < 16 ; i++) {
        const div = document.createElement('div');
        div.classList.add('square');
        row.append(div);
    }  
    }
  
}
createGrid();

function squareColoring() {
    const square = document.querySelectorAll('.square')
    square.forEach( item => item.addEventListener('mouseover',() => item.classList.toggle('marker')));
}
squareColoring();

function resetGrid() {
    const reset = document.querySelector('button');
    reset.addEventListener('click', () => {
        const temp = document.querySelectorAll('.square')
        temp.forEach(item => item.classList.remove('marker'))
    })
}

resetGrid();