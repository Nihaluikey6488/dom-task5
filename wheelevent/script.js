let body=document.body
let nav=document.querySelector("nav")
body.addEventListener("wheel",function(e){
   if(e.deltaY>0){
    nav.style.transform="translateY(-100px)"

   }
   else{
    nav.style.transform="translateY(0)"

   }


})