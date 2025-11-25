function createGrid(size) {
    const container = document.querySelector(".container");
    for (let i = 0; i < size; ++i) {
        const row = document.createElement("div");
        row.classList.add("row");
        container.appendChild(row);
        for (let j = 0; j < size; ++j) {
            const box = document.createElement("div");
            box.classList.add("box");
            box.style.flexBasis = `${1 / size * 100}%` 
            row.appendChild(box);
            box.addEventListener("mouseenter", () => {
                box.style.backgroundColor = getRandomColor();    
            });
        }
    }
}

function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

const button = document.querySelector("button");
button.addEventListener("click", () => {
    let size;
    do {
        size = prompt("Enter grid size:");
        console.log(typeof size);
    } while (size > 100);
    const body = document.querySelector("body");
    const oldContainer = document.querySelector(".container");
    const newContainer = document.createElement("div");
    newContainer.classList.add("container");
    body.replaceChild(newContainer, oldContainer);
    createGrid(size);
});
createGrid(16);
