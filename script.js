let decrement = document.querySelector("#dec");
let count = document.querySelector("#count");
let increment = document.querySelector("#inc");

let c = 0;

decrement.addEventListener('click',function(){
    if(c>0){
        c--;
        count.textContent = c;
    }
});

increment.addEventListener('click',function(){
    c++;
    count.textContent = c;
});