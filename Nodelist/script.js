let allCards=document.querySelectorAll(".card")

allCards.forEach(function(elem){
  elem.childNodes[7].addEventListener("click",function(){
    if(elem.childNodes[7].innerHTML==`<i class="ri-user-add-fill"> </i>Add`){
         elem.childNodes[7].innerHTML=`<i class="ri-check-fill"> </i>Added`
          elem.childNodes[7].style.color="green"
         
  }
  else
  {
     elem.childNodes[7].innerHTML=`<i class="ri-user-add-fill"> </i>Add`
     elem.childNodes[7].style.color="black"
  }
  
  })

})