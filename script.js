const container = document.querySelector('.container');

for(let i=0; i<16; i++){
    const containerRow = document.createElement('div');
    containerRow.classList.add("containerRow");
    
    for(let j=0; j<16; j++){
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
