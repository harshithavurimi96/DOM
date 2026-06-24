// Event Listners............
// onClick --> is a event attribute 
// element.addEventListner("click", function); 

const buttonTwo = document.getElementById("btn-2");

function alertBtn(){
    alert('i also love javascript');
}

buttonTwo.addEventListener("click", alertBtn);



const newBackgroundColor = document.querySelector('.box-3');
function changeBgColor(){
    newBackgroundColor.style.backgroundColor = "blue";
}
newBackgroundColor.addEventListener('mouseover', changeBgColor);