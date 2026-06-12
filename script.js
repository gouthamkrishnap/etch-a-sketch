const container = document.querySelector('.container');
let noOfSquares = 16;
const btnSelect = document.querySelector('.btnSelect');

btnSelect.addEventListener('click', () => {
    noOfSquares = prompt("Grid size: ","16");
    if (noOfSquares <= 64) {  
        createGrid();
    }
    else {
        alert("Max Grid size is 64");
    }
})

createGrid();

function createGrid() {
    container.textContent = "";
    for(let i=0; i<noOfSquares; i++){
        const containerRow = document.createElement('div');
        containerRow.classList.add("containerRow");
        
        for(let j=0; j<noOfSquares; j++){
            const pixel = document.createElement('div');
            pixel.classList.add(`row${i+1}`,`column${j+1}`,"pixel")
            containerRow.appendChild(pixel);
        }
        container.appendChild(containerRow);
    }

    const pixels = document.querySelectorAll('.pixel');

    pixels.forEach(pixel => {
        pixel.addEventListener("mouseenter",() => {
            pixel.style.backgroundColor = 'gray';
        })
        pixel.addEventListener("mouseleave",() => {
            pixel.style.backgroundColor = '';
        })
    });
}

