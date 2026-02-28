let button = document.querySelector(".button")
let pop=document.querySelector(".pop")
let ok = document.querySelector(".ok")
button.addEventListener("click",()=>{
    pop.style.display="flex"

})
ok.addEventListener("click",()=>{
    pop.style.display="none"
})