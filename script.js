const container = document.querySelector('.container');
let noOfSquares = 16;
const btnSelect = document.querySelector('.btnSelect');
let setcolor = "gray";
let isDrawing = false;
const btnBlack = document.querySelector('.btnBlack');
const btnRandomize = document.querySelector('.btnRandomize');
const btnRainbow = document.querySelector('.btnRainbow');
const btnEraser = document.querySelector('.btnEraser');
const btnClear = document.querySelector('.btnClear');

btnSelect.addEventListener('click', () => {
    noOfSquares = prompt("Grid size: ","16");
    if (noOfSquares <= 100) {  
        createGrid();
    }
    else {
        alert("Max Grid size is 100");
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
            if(isDrawing){
                if(setcolor === "rainbow"){
                    pixel.style.backgroundColor = randomize();
                }
                else{
                    pixel.style.backgroundColor = setcolor;
                }
            }
            else{
                pixel.classList.add('pointer')
            }
        })
        pixel.addEventListener("mouseleave",() => {
            if(!isDrawing){
                pixel.classList.remove('pointer');
            }
        })
    });
}

document.addEventListener('mousedown', () => isDrawing = true);
document.addEventListener('mouseup', () => isDrawing = false);

btnBlack.addEventListener('click', () => {
    setcolor = "black";
}); 

function randomize(){
    const r =Math.floor(Math.random() * 256);
    const g =Math.floor(Math.random() * 256);
    const b =Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}

btnRandomize.addEventListener('click', () => {
    setcolor = randomize();
})

btnRainbow.addEventListener('click', () => {
    setcolor = "rainbow";
})

btnEraser.addEventListener('click', () => {
    setcolor = "";
})

btnClear.addEventListener('click', () => {
    createGrid();
})