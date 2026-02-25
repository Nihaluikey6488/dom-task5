let body=document.body

let nav=document.querySelector("nav")
let cursor=document.querySelector(".cursor")
let allCards=document.querySelectorAll(".cards")

body.addEventListener("wheel",function(e){
    if(e.deltaY>0){
        nav.style.transform="translateY(-100px)"
    }
    else{
        nav.style.transform="translateY(0px)"
    }
})

body.addEventListener("mousemove",function(e){
    cursor.style.left=e.clientX+"px"
    cursor.style.top=e.clientY+"px"
})


allCards.forEach(function(elem){
    elem.childNodes[3].addEventListener("click",function(){
        if(elem.childNodes[3].textContent=="Add to Cart"){
            elem.childNodes[3].textContent="Added"
        }
        else{
            elem.childNodes[3].textContent="Add to Cart"
        }
    })
})