/**
 * 
 * @param {number} rows 
 * @param {number} columns 
 */

let isMouseDown = false;

window.addEventListener("mousedown", () => isMouseDown = true)
window.addEventListener("mouseup", () => isMouseDown = false)
document.addEventListener("dragstart", e => e.preventDefault());

let penColor = document.getElementById("color");


function GenerateGrid(rows, columns){

    let container = document.getElementsByClassName("container")[0];
    for(let i = 0; i < rows; i++){
        let columnDiv = document.createElement("div");
        columnDiv.classList.add(`column`);
        for(let j = 0; j < columns; j++){
            let rowDiv = document.createElement("div");
            rowDiv.classList.add(`row`);
            rowDiv.classList.add("box");

            rowDiv.addEventListener("mouseover", (e) => {
                if(isMouseDown){
                    e.target.style.backgroundColor = penColor.value;
                }
            })

            rowDiv.addEventListener("mousedown", (e) => {
                e.target.style.backgroundColor = penColor.value;
            })

            rowDiv.addEventListener("click", (e) =>{
                e.target.style.backgroundColor = penColor.value;
            })
            
            columnDiv.appendChild(rowDiv);
        }
        container.appendChild(columnDiv);
    }
}

function ResetGrid(){
    let newSize = prompt("Enter new size of grid (Max size 100)");
    while (newSize > 100){
        newSize = prompt("Too big size, maximum is 100. Try again")
    }
    let containers = document.getElementsByClassName("container");
    containers[0].remove();

    let newContainer = document.createElement("div");
    newContainer.classList.add("container");

    let flexWrapper = document.getElementsByClassName("flex-wrapper")[0];
    flexWrapper.appendChild(newContainer);

    GenerateGrid(newSize, newSize);
}

GenerateGrid(16, 16);

